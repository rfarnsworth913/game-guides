import { canonicalWikiUrl } from "@lib/constants/wiki-domains";
import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { ContentReviewData, ContentReviewRow } from "@lib/types/content-review.type";

type Registry = { games: Array<{ gameId: string; name: string; sources: Array<{ url: string; system: string; kind: string; ignoredSections?: Array<string> }> }> };
type Scan = { updatedAt: string; results: Array<{ gameId: string; url: string; status: string; title?: string; finishedAt: string; error?: string; links?: number; tables?: number }> };
type Capture = { data: { tables: Array<{ heading: string; sectionPath?: Array<string>; rows: Array<Array<{ text: string; links: Array<{ text: string; url: string }> }>> }> } };
const root = fileURLToPath(new URL("../../../../../", import.meta.url));
const hash = (value: string) => createHash("sha256").update(value).digest("hex").slice(0, 24);
const sectionName = (heading: string) => heading.replace(/\[\s*(?:edit)?\s*\]/gi, "").trim().replace(/\s+/g, " ").toLowerCase();

/** Serve summaries only; raw HTML and local filesystem paths never leave the server. */
export class ContentReviewRepository {
    private cached?: { stamp: string; data: Promise<ContentReviewData> };
    constructor(private readonly directory = join(root, "tmp/delta-indexing/2026-12-02"), private readonly registryPath = join(root, "docs/work-plans/reference-data/delta-indexing-sources.json")) {}

    async read(): Promise<ContentReviewData> {
        const reportPath = join(this.directory, "report.json");
        const stamp = (await Promise.all([reportPath, this.registryPath].map(path => stat(path).then(info => String(info.mtimeMs)).catch(() => "missing")))).join("/");
        if (this.cached?.stamp !== stamp) { this.cached = { stamp, data: this.load(reportPath) }; }
        try { return await this.cached.data; }
        catch (error) { this.cached = globalThis.undefined; throw error; }
    }

    private async load(reportPath: string): Promise<ContentReviewData> {
        const registry = JSON.parse(await readFile(this.registryPath, "utf8")) as Registry;
        let scan: Scan;
        try { scan = JSON.parse(await readFile(reportPath, "utf8")) as Scan; }
        catch (error) {
            if ((error as NodeJS.ErrnoException).code !== "ENOENT") { throw error; }
            scan = { updatedAt: "", results: [] };
        }
        const data: ContentReviewData = { scannedAt: scan.updatedAt, available: !!scan.updatedAt, games: registry.games.map(game => ({ id: game.gameId, name: game.name })), sources: [], items: [] };
        const seen = new Set<string>();
        for (const game of registry.games) {
            if (!/^[a-z][a-z0-9-]*$/.test(game.gameId)) { continue; }
            for (const source of game.sources) {
                const canonical = canonicalWikiUrl(source.url);
                if (canonical !== source.url) {
                    source.url = canonical;
                    source.system = new URL(canonical).hostname.endsWith(".wiki.gg") ? "wiki-gg" : source.system;
                }
                const result = scan.results.find(item => item.gameId === game.gameId && item.url === source.url);
                const row: ContentReviewRow = { id: hash(`${game.gameId}/${source.url}`), gameId: game.gameId, gameName: game.name, title: result?.title ?? decodeURI(new URL(source.url).pathname).replaceAll("_", " "), url: source.url, sourceUrl: source.url, system: source.system, category: source.kind === "channel" ? "Video channel" : source.kind === "search" ? "Discovery search" : "Mixed content", status: !result ? "pending" : result.status === "captured" ? "needs-review" : "failed", capturedAt: result?.finishedAt ?? "", detail: result?.error ? "Capture failed. Source needs another attempt or manual review." : result ? `${result.tables ?? 0} tables / ${result.links ?? 0} links. Validate relevance and coverage.` : "Not captured yet." };
                data.sources.push(row);
                if (row.status !== "needs-review") { continue; }
                const pageUrl = new URL(source.url); pageUrl.hash = "";
                const gf2Events = game.gameId === "gf2" && pageUrl.href === "https://iopwiki.com/wiki/GFL2_Events";
                const file = join(this.directory, game.gameId, `page-${pageUrl.hostname.replace(/[^a-z0-9.-]/gi, "-")}-${hash(pageUrl.href)}.json`);
                let capture: Capture;
                try { capture = JSON.parse(await readFile(file, "utf8")) as Capture; }
                catch { row.status = "failed"; row.detail = "Capture file is unavailable or unreadable."; continue; }
                const ignoredSections = new Set((source.ignoredSections ?? []).map(sectionName));
                const sections = (table: Capture["data"]["tables"][number]) => [table.heading, ...table.sectionPath ?? []].map(sectionName);
                // Navigation tables can repeat the same album links on a soundtrack page.
                const albumUrls = new Set(capture.data.tables.filter(table => sections(table).includes("albums"))
                    .flatMap(table => table.rows.flatMap(row => row.flatMap(cell => cell.links.map(link => link.url)))));
                for (const table of capture.data.tables) {
                    const headings = sections(table);
                    if (headings.includes("albums") || headings.some(heading => ignoredSections.has(heading))) { continue; }
                    for (const cells of table.rows) {
                        const link = cells.flatMap(cell => cell.links).find(item =>
                            item.text.trim() && !(gf2Events && (/^\[\d+\]$/.test(item.text.trim()) ||
                                item.url === 'https://iopwiki.com/wiki/Sakura_(GFL2)')) &&
                            /^https?:\/\//.test(item.url) && !/(?:\/wiki\/)(?:File|Category|Template|Special):/i.test(item.url));
                        if (!link || (headings.includes("navigation") && albumUrls.has(link.url))) { continue; }
                        const id = hash(`${game.gameId}/${link.url}`);
                        if (seen.has(id)) { continue; } seen.add(id);
                        data.items.push({ ...row, id, title: link.text.trim(), url: link.url, category: table.heading.trim() || "Unclassified", status: "needs-comparison", detail: cells.map(cell => cell.text).join(" / ").slice(0, 500) });
                    }
                }
            }
        }
        return data;
    }
}

/** Weekly checks are independent of the cached discovery crawl. */
export async function withSourceHealth(data: ContentReviewData, directory = join(root, "tmp/parser-sync/source-health")): Promise<ContentReviewData> {
    const rows = await Promise.all([...data.games, {id: "global"}].map(async game => {
        if (!/^[a-z][a-z0-9-]*$/.test(game.id)) { return []; }
        const raw = await readFile(join(directory, game.id + ".json"), "utf8").catch((error: NodeJS.ErrnoException) => {
            if (error.code !== "ENOENT") { throw error; }
            return "";
        });
        return raw ? (JSON.parse(raw) as { issues: ContentReviewRow[] }).issues : [];
    }));
    const issues = rows.flat();
    return { ...data, available: data.available || !!issues.length, sources: [...issues, ...data.sources] };
}

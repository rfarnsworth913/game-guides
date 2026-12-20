import { canonicalWikiUrl } from "@lib/constants/wiki-domains";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import puppeteer from "puppeteer";
import { BrowserSource } from "./browser-source";
import { SourceArchive } from "./source-archive";

type Source = { url: string; system: string; kind: string };
type Registry = { games: Array<{ gameId: string; name: string; sources: Array<Source> }> };
type Result = Source & { gameId: string; status: "captured" | "failed"; finishedAt: string; title?: string; links?: number; tables?: number; error?: string };
type Report = { startedAt: string; updatedAt: string; complete: boolean; total: number; results: Array<Result> };

/** Discovery only: no catalog writes, recursive crawling, or automatic missing-content claims.
 * Run with: npx tsx projects/data-parser/src/sync/index-sources.ts <output-directory>
 * Reusing the output directory resumes unfinished sources. Failed attempts remain recorded.
 * YouTube captures include only the rendered initial listing; they are not full channel inventories.
 */
async function main (): Promise<void> {
    const directory = resolve(process.argv[2] ?? "tmp/delta-indexing/2026-12-02");
    const registry = JSON.parse(await readFile("docs/work-plans/reference-data/delta-indexing-sources.json", "utf8")) as Registry;
    const reportPath = resolve(directory, "report.json");
    let report: Report;
    try { report = JSON.parse(await readFile(reportPath, "utf8")) as Report; }
    catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") { throw error; }
        report = { startedAt: new Date().toISOString(), updatedAt: "", complete: false, total: 0, results: [] };
    }
    report.total = registry.games.reduce((sum, game) => sum + game.sources.length, 0);
    report.complete = false;
    const checkpoint = async () => {
        report.updatedAt = new Date().toISOString();
        await mkdir(dirname(reportPath), { recursive: true });
        await writeFile(`${reportPath}.next`, JSON.stringify(report, null, 2), "utf8");
        await rename(`${reportPath}.next`, reportPath);
    };
    const browser = new BrowserSource(false, 45_000, {
        executablePath: await puppeteer.executablePath(),
        navigationDelay: { min: 30_000, max: 60_000 },
        diagnosticsDirectory: resolve(directory, "browser-errors"),
    });
    let interrupted = false;
    const stop = () => { interrupted = true; };
    process.once("SIGINT", stop);
    process.once("SIGTERM", stop);
    await checkpoint();
    try {
        for (const game of registry.games) {
            const archive = new SourceArchive(directory, game.gameId, false, {
                read: browser.read.bind(browser),
                json: () => Promise.reject(new Error("This indexing pass reads browser pages only.")),
            });
            for (const source of game.sources) {
                const canonical = canonicalWikiUrl(source.url);
                if (canonical !== source.url) {
                    source.url = canonical;
                    source.system = new URL(canonical).hostname.endsWith(".wiki.gg") ? "wiki-gg" : source.system;
                }
                if (interrupted) { break; }
                if (report.results.some(item => item.gameId === game.gameId && item.url === source.url)) { continue; }
                let result: Result;
                try {
                    // Keep section anchors in the registry/report, but fetch shared pages once.
                    const pageUrl = new URL(source.url);
                    pageUrl.hash = "";
                    const page = await archive.read(pageUrl.href);
                    result = { ...source, gameId: game.gameId, status: "captured", finishedAt: new Date().toISOString(), title: page.title, links: page.links.length, tables: page.tables.length };
                } catch (error) {
                    result = { ...source, gameId: game.gameId, status: "failed", finishedAt: new Date().toISOString(), error: error instanceof Error ? error.message : String(error) };
                }
                report.results.push(result);
                await checkpoint();
                console.log(`${report.results.length}/${report.total} ${game.gameId} ${result.status}: ${source.url}`);
            }
            if (interrupted) { break; }
        }
        report.complete = !interrupted;
        await checkpoint();
    } finally {
        process.removeListener("SIGINT", stop);
        process.removeListener("SIGTERM", stop);
        await browser.close();
    }
    if (interrupted || report.results.some(item => item.status === "failed")) { process.exitCode = 1; }
}

main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });

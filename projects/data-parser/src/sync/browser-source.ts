import { checkDestination } from "./source-health";
import { createHash, randomInt } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { type Browser, type Response, chromium } from "playwright";
import type { SourcePage, YouTubeListingScan, Link } from "./types";
import { excludedYouTubeFormat, includesYouTubeShorts } from "@common/quests/youtube-review-policy";
import { youtubeVideoId } from "@common/quests/youtube-video";
import { YOUTUBE_STORY_SOURCES } from "./youtube-sources";
import { extractInfobox } from './infobox';
import { RateLimited, type RetryQueue } from './retry-queue';

export type SourceCapture = (page: SourcePage, html: string) => Promise<void>;

type BrowserOptions = {
    retryQueue?: RetryQueue;
    navigationDelay?: { min: number; max: number };
    paginationDelay?: { min: number; max: number };
    diagnosticsDirectory?: string;
    snapshotsDirectory?: string;
    executablePath?: string;
    /** Injectable wait keeps fixture tests fast while exercising production pacing. */
    pause?: (milliseconds: number) => Promise<void>;
};

/** One isolated browser for a job; each source gets its own page and a bounded timeout. */
export class BrowserSource {
    private browser?: Browser;
    private navigated = false;
    private readonly cache: Map<string, SourcePage> = new Map();
    private readonly capturedHtml = new Map<string, string>();
    private readonly pause: (milliseconds: number) => Promise<void>;
    constructor (private readonly headless = true, private readonly timeout = 45_000, private readonly options: BrowserOptions = {}) {
        const range = options.navigationDelay;
        if (range && (!Number.isInteger(range.min) || !Number.isInteger(range.max) || range.min < 0 || range.max < range.min)) {
            throw new Error("Invalid browser navigation delay range.");
        }
        this.pause = options.pause ?? (async milliseconds => {await delay(milliseconds);});
    }
    async read (url: string, capture?: SourceCapture, listing?: YouTubeListingScan): Promise<SourcePage> {
        const saved = listing ? globalThis.undefined : this.cache.get(url);
        if (saved && (!capture || this.capturedHtml.has(url))) {
            if (capture) {await capture(saved, this.capturedHtml.get(url)!);}
            return saved;
        }
        const navigate = () => this.navigate(url, capture, listing);
        return this.options.retryQueue ? this.options.retryQueue.request(url, navigate) : navigate();
    }

    private async navigate(url: string, capture?: SourceCapture, listing?: YouTubeListingScan): Promise<SourcePage> {
        if (this.navigated) {
            const range = this.options.navigationDelay ?? { min: 10_000, max: 30_000 };
            await this.pause(randomInt(range.min, range.max + 1));
        }
        this.browser ??= await chromium.launch({ headless: this.headless, executablePath: this.options.executablePath });
        const context = await this.browser.newContext();
        try {
            // tsx preserves function names using this helper inside serialized callbacks.
            await context.addInitScript("globalThis.__name = (value) => value;");
            const page = await context.newPage();
            let response: Response | null = null;
            page.on("response", incoming => {
                if (incoming.request().isNavigationRequest() && incoming.frame() === page.mainFrame()) {response = incoming;}
            });
            this.navigated = true;
            response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: this.timeout });
            // Wait even for an initial error response: the page can subsequently navigate.
            await this.pause(10_000);
            checkDestination(url, page.url());
            if (!response?.ok()) {
                if (response?.status() === 429 && this.options.retryQueue) {
                    throw new RateLimited(url, response.headers()['retry-after']);
                }
                const title = await page.title();
                const body = (await page.locator("body").innerText({timeout: this.timeout}).catch(() => "")).replace(/\s+/g, " ").slice(0, 400);
                let diagnostic = "";
                if (this.options.diagnosticsDirectory) {
                    try {
                        await mkdir(this.options.diagnosticsDirectory, {recursive: true});
                        const name = `${new URL(url).hostname}-${createHash("sha256").update(url).digest("hex").slice(0, 12)}`;
                        const path = join(this.options.diagnosticsDirectory, name);
                        await page.screenshot({path: `${path}.png`});
                        await writeFile(`${path}.html`, await page.content());
                        diagnostic = ` Diagnostics: ${path}.png and .html.`;
                    } catch (error) {diagnostic = ` Diagnostic capture failed: ${String(error)}.`;}
                }
                throw new Error(`HTTP ${response?.status() ?? "unknown"} at ${page.url()} after the 10-second page wait. Title: ${title}. ${body}${diagnostic}`);
            }
            await page.waitForFunction(() => document.body?.innerText.trim().length > 50, null, { timeout: this.timeout });
            const listingLinks = new Map<string, Link>();
            let youtubeListing: SourcePage["youtubeListing"];
            if (listing) {
                const target = new URL(url);
                if (target.hostname !== "www.youtube.com" || !YOUTUBE_STORY_SOURCES.some(source => `${source.url}/videos` === url || includesYouTubeShorts(source.url) && `${source.url}/shorts` === url)) {
                    throw new Error("History pagination is restricted to configured video listings.");
                }
                const known = new Set(listing.knownVideoIds);
                let stalled = 0;
                for (let iteration = 0; iteration < 500; iteration++) {
                    const current = await page.evaluate(() => {
                        const root = document.querySelector('ytd-browse[page-subtype="channels"]') ?? document.querySelector("main") ?? document.body;
                        const links = [...root.querySelectorAll<HTMLAnchorElement>("a[href]")].map(link => ({ url: link.href, title: link.title || link.getAttribute("aria-label") || "", text: link.textContent?.trim() ?? "" }));
                        const continuation = [...root.querySelectorAll("ytd-continuation-item-renderer, yt-continuation-item-view-model")].some(node => node.getClientRects().length > 0);
                        return { links, continuation };
                    });
                    const before = listingLinks.size;
                    for (const link of current.links) {
                        const id = youtubeVideoId(link.url);
                        if (id && !excludedYouTubeFormat(link.url, url.replace(/\/(videos|shorts)$/, "")) && (link.title || link.text).trim()) { listingLinks.set(id, link); }
                    }
                    console.log(`YouTube ${listing.mode}: ${target.pathname}, ${listingLinks.size} video IDs collected (page ${iteration + 1}).`);
                    if (listing.baselineOnly && listingLinks.size) {
                        youtubeListing = { mode: listing.mode, reachedEnd: false, stoppedAtKnown: false };
                        break;
                    }
                    const stoppedAtKnown = listing.mode === "incremental" && current.links.some(link => known.has(youtubeVideoId(link.url) ?? ""));
                    if (stoppedAtKnown) { youtubeListing = { mode: listing.mode, reachedEnd: false, stoppedAtKnown: true }; break; }
                    if (iteration > 0 && listingLinks.size === before && !current.continuation) {
                        youtubeListing = { mode: listing.mode, reachedEnd: true, stoppedAtKnown: false }; break;
                    }
                    stalled = listingLinks.size === before ? stalled + 1 : 0;
                    if (stalled >= 3) { throw new Error(`YouTube pagination stalled with a continuation present at ${url}; history was not marked complete.`); }
                    await page.evaluate(() => { window.scrollTo(0, Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)); });
                    const range = this.options.paginationDelay ?? this.options.navigationDelay ?? { min: 30_000, max: 60_000 };
                    await this.pause(randomInt(range.min, range.max + 1));
                }
                if (!youtubeListing) { throw new Error("YouTube pagination safety limit reached; previous comparison retained."); }
            }
            const data = await page.evaluate(() => {
                const root = location.hostname === "game8.co"
                    ? document.querySelector("#archive-style-wrapper, .archive-style-wrapper") ?? document.body
                    : document.querySelector(".mw-parser-output, .archive-style-wrapper") ?? document.querySelector("main") ?? document.querySelector("article") ?? document.body;
                const links = (element: Element) => [...element.querySelectorAll<HTMLAnchorElement>("a[href]:not(.image)")]
                    .map(link => ({ text: link.textContent?.trim() ?? "", title: link.title, url: link.href }));
                const headings = [...root.querySelectorAll("h1,h2,h3,h4")];
                const tableHeadings = [...root.querySelectorAll("h1,h2,h3,h4,h5,h6")];
                const tables = [...root.querySelectorAll("table")].map((table) => {
                    const ancestors: Array<Element> = [];
                    for (const item of tableHeadings) {
                        if (!item.contains(table) && item.compareDocumentPosition(table) !== Node.DOCUMENT_POSITION_FOLLOWING) { continue; }
                        while (ancestors.length && ancestors.at(-1)!.tagName >= item.tagName) { ancestors.pop(); }
                        ancestors.push(item);
                    }
                    const sectionPath = ancestors.map(item => item.textContent?.trim() ?? "");
                    const heading = headings.filter(item => item.compareDocumentPosition(table) % 8 >= Node.DOCUMENT_POSITION_FOLLOWING).at(-1)?.textContent ?? "";
                    let headers: Array<string> = [];
                    const headerLinks = [...table.querySelectorAll("th")].filter(cell => cell.closest("table") === table).flatMap(links);
                    let period = "";
                    const periods: Array<string> = [];
                    const rows: Array<Array<{ text: string; links: Array<{ text: string; title: string; url: string }> }>> = [];
                    const spans: Map<number, { remaining: number; cell: { text: string; links: Array<{ text: string; title: string; url: string }> } }> = new Map();
                    for (const row of [...table.rows]) {
                        if (row.closest("table") !== table) { continue; }
                        if (row.cells.length === 1 && row.cells[0].tagName === "TH" && row.cells[0].colSpan > 1) {
                            const text = row.cells[0].textContent?.trim() ?? "";
                            if ((/\b20\d{2}[-/]|January|February|March|April|May|June|July|August|September|October|November|December/i).test(text)) {
                                period = text;
                            }
                            continue;
                        }
                        if ([...row.cells].every(cell => cell.tagName === "TH") && row.cells.length > 1) {
                            headers = [...row.cells].flatMap(cell => Array.from({ length: cell.colSpan }, () => cell.textContent?.trim() ?? "")); continue;
                        }
                        const values: Array<{ text: string; links: Array<{ text: string; title: string; url: string }> }> = [];
                        let column = 0;
                        const carry = () => {
                            while (spans.has(column)) {
                                const span = spans.get(column)!;
                                values.push(span.cell); span.remaining--; if (!span.remaining) { spans.delete(column); }column++;
                            }
                        };
                        for (const cell of [...row.cells]) {
                            carry();
                            const images = [...cell.querySelectorAll<HTMLImageElement>("img")].map(image => {
                                const src = image.getAttribute("data-src") || image.currentSrc || image.src;
                                const tier = image.closest("[data-tier]")?.getAttribute("data-tier") ?? /--rarity-(\d)-color/.exec(cell.innerHTML)?.[1];
                                return { url: src ? new URL(src, location.href).href : "", alt: image.alt,
                                    ...(tier && /^\d$/.test(tier) ? { rarity: Number(tier) } : {}) };
                            });
                            const value = { text: cell.innerText.trim(), links: links(cell), images };
                            for (let i = 0; i < cell.colSpan; i++) {
                                values.push(value);
                                if (cell.rowSpan > 1) { spans.set(column, { remaining: cell.rowSpan - 1, cell: value }); }
                                column++;
                            }
                        }
                        carry();
                        if (values.length) { rows.push(values); periods.push(period); }
                    }
                    return { heading, headers, headerLinks, rows, periods, sectionPath };
                });
                const unlinkedTitles = (element: Element) => [...element.querySelectorAll(".redlink-removed, a.new")].map(node => node.textContent?.trim() ?? "").filter(Boolean);
                const sections = headings.map(heading => {
                    const anchor = heading.parentElement?.classList.contains("mw-heading") ? heading.parentElement : heading;
                    const text: Array<string> = [];
                    const sectionLinks = links(heading);
                    const listLinks: Array<{ text: string; title: string; url: string }> = [];
                    const missingTitles = unlinkedTitles(heading);
                    for (let sibling = anchor.nextElementSibling; sibling; sibling = sibling.nextElementSibling) {
                        if (sibling.matches("h1,h2,h3,h4,.mw-heading") || sibling.querySelector("h1,h2,h3,h4")) {break;}
                        text.push((sibling as HTMLElement).innerText ?? sibling.textContent ?? "");
                        sectionLinks.push(...links(sibling));
                        if (sibling.matches("ul,ol")) { listLinks.push(...links(sibling)); }
                        missingTitles.push(...unlinkedTitles(sibling));
                    }
                    return {heading: heading.textContent?.trim() ?? "", level: Number(heading.tagName.slice(1)),
                        anchor: heading.id || heading.querySelector("[id]")?.id || "",
                        text: text.join("\n"), links: sectionLinks, listLinks, unlinkedTitles: [...new Set(missingTitles)]};
                });
                const infobox = [...root.querySelectorAll(".pi-data")].map(field => ({
                    label: field.querySelector(".pi-data-label")?.textContent?.trim() ?? "",
                    value: field.querySelector(".pi-data-value")?.textContent?.trim() ?? "",
                }));
                return { url: location.href, title: document.title, text: (root as HTMLElement).innerText, links: links(root), tables, sections, infobox };
            });
            checkDestination(url, data.url);
            Object.assign(data, await page.evaluate(extractInfobox));
            if (youtubeListing) {
                Object.assign(data, { youtubeListing, links: [...listingLinks.values()] });
            }
            if ((/just a moment|access denied|verify (?:you|that).*human/i).test(data.title)) { throw new Error(`Source blocked browser access at ${url}.`); }
            if (this.options.snapshotsDirectory) {
                await mkdir(this.options.snapshotsDirectory, {recursive: true});
                const name = createHash("sha256").update(url).digest("hex");
                await writeFile(join(this.options.snapshotsDirectory, `${name}.json`), JSON.stringify({
                    requestedUrl: url, fetchedAt: new Date().toISOString(), browserVersion: this.browser.version(), page: data,
                }));
            }
            if (capture) {
                const html = await page.content();
                await capture(data, html);
                this.capturedHtml.set(url, html);
            }
            this.cache.set(url, data);
            return data;
        } finally { await context.close(); }
    }

    async close (): Promise<void> {
        await this.browser?.close(); this.browser = globalThis.undefined; this.navigated = false;
    }
}

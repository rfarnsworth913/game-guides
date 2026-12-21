import { EntityType } from '@common/workspace/entity-id';
import { sourceId } from '@common/workspace/source-id';
import { createHash } from "node:crypto";
import { game8ArticleUrl } from "@common/quests/game8-article-url";
import { storyArticleUrls, wikiArticleUrl, wikiSectionUrl } from "@common/quests/wiki-article-url";
import type { StoryPageSource } from "@lib/constants/story-page-sources.constants";
import type { StorySourceReview } from "@lib/types/content-review.type";
import type { Version } from "@lib/types/version.type";
import type { SourcePage } from "./types";

type Dependencies = {
    read: (url: string) => Promise<SourcePage>;
    previous?: () => Promise<StorySourceReview | null>;
    story?: () => Promise<unknown>;
    save?: (review: StorySourceReview) => Promise<void>;
};

/** Only mission-bearing columns; profiles, overview indexes and related-guide navigation are excluded. */
async function reviewMissionTables(source: StoryPageSource, page: SourcePage, now: Date, dependencies: Dependencies): Promise<StorySourceReview> {
    const headings = ["All Main Mission Chapters and Processes", "All Operator Side Missions"];
    const items = new Map<string, { id: string; title: string; url: string; matched: boolean | null }>();
    for (const heading of headings) {
        const tables = page.tables.filter(table => table.heading.trim().toLowerCase() === heading.toLowerCase());
        if (!tables.length) { throw new Error(`Required mission table '${heading}' was not found; previous review retained.`); }
        const before = items.size;
        for (const table of tables) {
            const operator = heading === headings[1];
            const links = operator ? table.rows.flatMap(row => row[1]?.links ?? [])
                : [...(table.headerLinks ?? []), ...table.rows.flatMap(row => row.flatMap(cell => cell.links))];
            for (const link of links) {
                const key = game8ArticleUrl(link.url);
                if (!key || !key.startsWith("game8.co/games/Arknights-Endfield/archives/") || key === game8ArticleUrl(source.url) || !link.text.trim()) { continue; }
                items.set(key, { id: sourceId(EntityType.StoryItem, createHash("sha256").update(`${source.gameId}/${key}`).digest("hex").slice(0, 24)), title: link.text.trim(), url: link.url, matched: null });
            }
        }
        if (items.size === before) { throw new Error(`Mission table '${heading}' contained no recognizable missions; previous review retained.`); }
    }
    const known = storyArticleUrls(await dependencies.story?.(), false, game8ArticleUrl);
    const review: StorySourceReview = { sourceId: source.id, gameId: source.gameId, sourceUrl: source.url,
        description: source.description, system: source.system, category: source.category, sectionHeading: source.sectionHeading,
        scannedAt: now.toISOString(), comparisonPerformed: !!dependencies.story,
        items: [...items].map(([key, item]) => ({ ...item, matched: dependencies.story ? known.has(key) : null })),
    };
    if (review.comparisonPerformed) { await dependencies.save?.(review); }
    return review;
}

/** Extract named acts, not chapter overview links, prerequisite quests or character tables. */
async function reviewArchonQuests(source: StoryPageSource, page: SourcePage, now: Date, dependencies: Dependencies): Promise<StorySourceReview> {
    const items = new Map<string, StorySourceReview["items"][number]>();
    const normalize = (text: string) => text.replace(/\[.*?\]/g, "").replace(/\s+/g, " ").trim();
    for (const heading of ["Teyvat Storyline", "Interludes"]) {
        const tables = page.tables.filter(table => normalize(table.heading) === heading);
        if (!tables.length) { throw new Error(`Required Archon Quest table '${heading}' missing; checkpoint retained.`); }
        const before = items.size;
        for (const table of tables) {
            if (!table.headers.some(header => /Acts and Requirements/i.test(header))) { throw new Error("Archon Quest table columns changed; checkpoint retained."); }
            for (const row of table.rows) {
                const cell = row[1];
                if (!cell) { continue; }
                for (const line of cell.text.split("\n")) {
                    const act = /^(?:Act\s+[IVXLCDM?]+(?:\s*-\s*Prelude)?|Prologue|Prelude|Interlude)\s*:\s*(.+)$/.exec(normalize(line));
                    if (!act) { continue; }
                    const title = act[1].trim();
                    const link = cell.links.find(link => normalize(link.text) === title);
                    if (!link) { continue; }
                    const url = new URL(link.url);
                    const key = wikiArticleUrl(link.url);
                    if (!key || url.hostname !== new URL(source.url).hostname || url.searchParams.has("redlink") || url.searchParams.get("action") === "edit" || /\/wiki\/(?:File|Category|Template|Special):/i.test(url.pathname)) { continue; }
                    items.set(key, { id: sourceId(EntityType.StoryItem, createHash("sha256").update(`${source.gameId}/${key}`).digest("hex").slice(0, 24)), title, url: link.url, matched: null });
                }
            }
        }
        if (items.size === before) { throw new Error(`No named acts in '${heading}'; checkpoint retained.`); }
    }
    return { sourceId: source.id, gameId: source.gameId, sourceUrl: source.url, description: source.description, system: source.system,
        category: source.category, sectionHeading: source.sectionHeading, scannedAt: now.toISOString(), comparisonPerformed: !!dependencies.story, items: [...items.values()] };
}

/** Weekly inventory of the configured section only; an unreadable/empty section never replaces a successful review. */
async function extractStorySource(source: StoryPageSource, now: Date, dependencies: Dependencies): Promise<StorySourceReview> {
    const page = await dependencies.read(source.url);
    if (source.itemKind === "archon-quest-tables") { return reviewArchonQuests(source, page, now, dependencies); }
    if (source.itemKind === "mission-tables") { return reviewMissionTables(source, page, now, dependencies); }
    const section = page.sections?.find(section => section.heading.trim().toLowerCase() === source.sectionHeading.toLowerCase());
    if (!section) { throw new Error(`Required section '${source.sectionHeading}' was not found; previous review retained.`); }
    const subsections = source.itemKind === "subsections";
    const identity = subsections ? wikiSectionUrl : wikiArticleUrl;
    let links = section.links;
    if (subsections) {
        if (!section.level) { throw new Error("Section hierarchy was not captured; previous review retained."); }
        const following = page.sections!.slice(page.sections!.indexOf(section) + 1);
        const end = following.findIndex(item => !item.level || item.level <= section.level!);
        const children = (end < 0 ? following : following.slice(0, end)).filter(item => item.level === section.level! + 1);
        if (children.some(item => !item.anchor)) { throw new Error("A subsection has no captured anchor; previous review retained."); }
        links = children.map(item => { const url = new URL(source.url); url.hash = item.anchor!; return { text: item.heading, title: item.heading, url: url.href }; });
    }
    const host = new URL(source.url).hostname;
    const items = new Map<string, { id: string; title: string; url: string; matched: boolean | null }>();
    for (const link of links) {
        const key = identity(link.url);
        if (!key || !link.text.trim()) { continue; }
        const url = new URL(link.url);
        if (url.hostname !== host || key === identity(source.url) || url.searchParams.has("redlink") || url.searchParams.get("action") === "edit" || /^\/wiki\/(?:File|Image|Category|Template|Special|Help|User|Talk):/i.test(decodeURIComponent(url.pathname))) { continue; }
        items.set(key, { id: sourceId(EntityType.StoryItem, createHash("sha256").update(`${source.gameId}/${key}`).digest("hex").slice(0, 24)), title: link.text.trim(), url: link.url, matched: null });
    }
    const unlinkedItems = [...new Set(subsections ? [] : section.unlinkedTitles ?? [])].map(title => ({ title }));
    if (!items.size && !unlinkedItems.length) { throw new Error("No named stage or zone links found; previous review retained."); }
    const known = storyArticleUrls(await dependencies.story?.(), subsections);
    const review: StorySourceReview = {
        sourceId: source.id, gameId: source.gameId, sourceUrl: source.url, description: source.description,
        system: source.system, category: source.category, sectionHeading: source.sectionHeading,
        unlinkedItems, scannedAt: now.toISOString(), comparisonPerformed: !!dependencies.story,
        items: [...items].map(([key, item]) => ({ ...item, matched: dependencies.story ? known.has(key) : null })),
    };
    if (review.comparisonPerformed) { await dependencies.save?.(review); }
    return review;
}

/** Patch-gated sources reuse successful captures; URL comparisons still reflect current guide edits. */
export async function reviewStorySource(source: StoryPageSource, now: Date, dependencies: Dependencies, version?: Version): Promise<StorySourceReview> {
    if (source.updatePolicy !== "released-patch") { return extractStorySource(source, now, dependencies); }
    const released = version?.releaseDate ? new Date(version.releaseDate) : null;
    if (!version?.title.trim() || !released || !Number.isFinite(released.getTime()) || released > now) {
        throw new Error("Story source requires a confirmed released patch; checkpoint retained.");
    }
    const patchKey = JSON.stringify([wikiArticleUrl(version.url) ?? version.title.trim(), released.toISOString().slice(0, 10)]);
    const previous = await dependencies.previous?.();
    if (previous && (previous.sourceId !== source.id || previous.gameId !== source.gameId || previous.sourceUrl !== source.url)) {
        throw new Error("Story checkpoint belongs to another source.");
    }
    const { save, ...extraction } = dependencies;
    const cached = previous?.patchKey === patchKey && previous.comparisonPerformed && previous.items.length > 0;
    const review = cached ? { ...previous } : await extractStorySource(source, now, extraction);
    const known = storyArticleUrls(await dependencies.story?.());
    const result: StorySourceReview = { ...review, patchKey, version, comparedAt: now.toISOString(), comparisonPerformed: !!dependencies.story,
        items: review.items.map(item => ({ ...item, matched: dependencies.story ? known.has(wikiArticleUrl(item.url)!) : null })),
    };
    if (result.comparisonPerformed) { await save?.(result); }
    return result;
}


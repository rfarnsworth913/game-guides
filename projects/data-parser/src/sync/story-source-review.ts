import { createHash } from "node:crypto";
import { game8ArticleUrl } from "@common/quests/game8-article-url";
import { storyArticleUrls, wikiArticleUrl, wikiSectionUrl } from "@common/quests/wiki-article-url";
import type { StoryPageSource } from "@lib/constants/story-page-sources.constants";
import type { StorySourceReview } from "@lib/types/content-review.type";
import type { SourcePage } from "./types";

type Dependencies = {
    read: (url: string) => Promise<SourcePage>;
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
                items.set(key, { id: createHash("sha256").update(`${source.gameId}/${key}`).digest("hex").slice(0, 24), title: link.text.trim(), url: link.url, matched: null });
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

/** Weekly inventory of the configured section only; an unreadable/empty section never replaces a successful review. */
export async function reviewStorySource(source: StoryPageSource, now: Date, dependencies: Dependencies): Promise<StorySourceReview> {
    const page = await dependencies.read(source.url);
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
        items.set(key, { id: createHash("sha256").update(`${source.gameId}/${key}`).digest("hex").slice(0, 24), title: link.text.trim(), url: link.url, matched: null });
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

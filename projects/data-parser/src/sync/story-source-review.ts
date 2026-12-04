import { createHash } from "node:crypto";
import { storyArticleUrls, wikiArticleUrl, wikiSectionUrl } from "@common/quests/wiki-article-url";
import type { StoryPageSource } from "@lib/constants/story-page-sources.constants";
import type { StorySourceReview } from "@lib/types/content-review.type";
import type { SourcePage } from "./types";

type Dependencies = {
    read: (url: string) => Promise<SourcePage>;
    story?: () => Promise<unknown>;
    save?: (review: StorySourceReview) => Promise<void>;
};

/** Weekly inventory of the configured section only; an unreadable/empty section never replaces a successful review. */
export async function reviewStorySource(source: StoryPageSource, now: Date, dependencies: Dependencies): Promise<StorySourceReview> {
    const page = await dependencies.read(source.url);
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

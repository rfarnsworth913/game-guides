import { describe, expect, it, vi } from "vitest";
import { STORY_PAGE_SOURCES } from "@lib/constants/story-page-sources.constants";
import { storyArticleUrls, wikiArticleUrl } from "@common/quests/wiki-article-url";
import { reviewStorySource } from "./story-source-review";
import type { SourcePage } from "./types";

const source = STORY_PAGE_SOURCES[0];
const stage = { title: "Scars of Landbreaking", text: "Scars of Landbreaking", url: "https://endfield.wiki.gg/wiki/Scars_of_Landbreaking" };
const page: SourcePage = { url: source.url, title: "Echoes of War", text: "", tables: [], links: [],
    sections: [
        { heading: "List of Seasons", text: "", links: [{ ...stage, url: "https://endfield.wiki.gg/wiki/Season_of_Fervor" }] },
        { heading: "List of Stages", text: "", links: [stage, { ...stage, url: stage.url + "#ratings" },
            { ...stage, url: "https://endfield.wiki.gg/wiki/Silver_Watercutter", text: "Silver Watercutter" },
            { ...stage, url: "https://endfield.wiki.gg/wiki/File:Stage.png" }, { ...stage, text: "" }, { ...stage, url: "bad" }, { ...stage, url: "https://endfield.wiki.gg/wiki/File%3AStage.png" },
            { ...stage, url: "https://other.example/wiki/Stage" }, { ...stage, url: source.url }] },
        { heading: "Gallery", text: "", links: [{ ...stage, url: "https://endfield.wiki.gg/wiki/Gameplay_Intro" }] },
    ] };
describe("weekly story stage inventory", () => {
    it("inventories only Zones child headings and matches their distinct anchor URLs", async () => {
        const zones = STORY_PAGE_SOURCES.find(source => source.id === "endfield-etchspace-salvage-zones")!;
        const capture: SourcePage = { url: zones.url, title: "Etchspace Salvage", text: "", tables: [], links: [], sections: [
            { heading: "Overview", level: 2, anchor: "Overview", text: "", links: [stage] },
            { heading: "Zones", level: 2, anchor: "Zones", text: "", links: [stage] },
            { heading: "Zone 1 - Aberrant of Origins", level: 3, anchor: "Zone_1_-_Aberrant_of_Origins", text: "", links: [stage] },
            { heading: "Zone 2 - Aberrant of Pressure", level: 3, anchor: "Zone_2_-_Aberrant_of_Pressure", text: "", links: [] },
            { heading: "Rewards", level: 4, anchor: "Rewards", text: "", links: [stage] },
            { heading: "Changelog", level: 2, anchor: "Changelog", text: "", links: [] },
            { heading: "Unrelated", level: 3, anchor: "Unrelated", text: "", links: [] },
        ] };
        const save = vi.fn();
        const result = await reviewStorySource(zones, new Date(), { read: async () => capture, story: async () => ({
            activity: zones.url,
            notes: `[Zone 1](${zones.url}?utm_source=test#Zone_1_-_Aberrant_of_Origins)`,
        }), save });
        expect(result.items.map(item => item.title)).toEqual(["Zone 1 - Aberrant of Origins", "Zone 2 - Aberrant of Pressure"]);
        expect(new Set(result.items.map(item => item.id)).size).toBe(2);
        expect(result.items.map(item => item.matched)).toEqual([true, false]);
        expect(save).toHaveBeenCalledExactlyOnceWith(result);
        await expect(reviewStorySource(zones, new Date(), { read: async () => ({ ...capture, sections: [{ heading: "Zones", links: [], text: "" }] }), save })).rejects.toThrow("hierarchy");
        await expect(reviewStorySource(zones, new Date(), { read: async () => ({ ...capture, sections: capture.sections!.map(section => ({ ...section, anchor: "" })) }), save })).rejects.toThrow("anchor");
        expect(save).toHaveBeenCalledExactlyOnceWith(result);
    });
    it("uses only named stage articles, deduplicates URLs and compares group/route/row links", async () => {
        const save = vi.fn();
        const result = await reviewStorySource(source, new Date("2026-12-03"), { read: async () => page,
            story: async () => ({ groups: [{ header: { url: stage.url + "?utm_source=test" } }] }), save });
        expect(result.items.map(item => item.title)).toEqual(["Scars of Landbreaking", "Silver Watercutter"]);
        expect(result.items.map(item => item.matched)).toEqual([true, false]);
        expect(result.comparisonPerformed).toBe(true);
        expect(save).toHaveBeenCalledWith(result);
    });
    it("fetches every run and recomputes matches after guide edits without a patch gate", async () => {
        const read = vi.fn(async () => page);
        const first = await reviewStorySource(source, new Date("2026-12-03"), { read, story: async () => [] });
        const second = await reviewStorySource(source, new Date("2026-12-10"), { read, story: async () => ({ linked: [{ url: stage.url }] }) });
        expect(read).toHaveBeenCalledTimes(2);
        expect(first.items[0].matched).toBe(false);
        expect(second.items[0].matched).toBe(true);
    });
    it("retains saved results if the stage section disappears, is empty or fetching fails", async () => {
        const save = vi.fn();
        await expect(reviewStorySource(source, new Date(), { read: async () => ({ ...page, sections: [] }), story: async () => [], save })).rejects.toThrow("Required section");
        await expect(reviewStorySource(source, new Date(), { read: async () => ({ ...page, sections: [{ heading: "List of Stages", text: "", links: [] }] }), story: async () => [], save })).rejects.toThrow("No named stage or zone");
        await expect(reviewStorySource(source, new Date(), { read: async () => { throw new Error("403"); }, save })).rejects.toThrow("403");
        expect(save).not.toHaveBeenCalled();
    });
    it("retains stages without article URLs as manual-review items without inventing matches", async () => {
        const review = await reviewStorySource(source, new Date(), { read: async () => ({ ...page, sections: [
            { heading: "List of Stages", text: "", links: [], unlinkedTitles: ["Codex File: Measurer", "Codex File: Measurer"] },
        ] }), story: async () => [] });
        expect(review.items).toHaveLength(0);
        expect(review.unlinkedItems).toEqual([{ title: "Codex File: Measurer" }]);
    });
    it("does not persist or claim catalog comparison in preview mode", async () => {
        const save = vi.fn();
        const review = await reviewStorySource(source, new Date(), { read: async () => page, save });
        expect(review.comparisonPerformed).toBe(false);
        expect(review.items.every(item => item.matched === null)).toBe(true);
        expect(save).not.toHaveBeenCalled();
    });
    it("matches encoded wiki URLs and Markdown without losing parentheses or apostrophes", () => {
        expect(wikiArticleUrl("https://endfield.wiki.gg/wiki/Scars%20of%20Landbreaking#notes")).toBe(wikiArticleUrl(stage.url));
        const url = "https://endfield.wiki.gg/wiki/Example_(Stage)";
        expect(storyArticleUrls({ notes: `See [stage](${url}) and ${stage.url}.`, route: { link: "https://endfield.wiki.gg/wiki/Skirmishers%27_%C3%86thillu" } }).has(wikiArticleUrl(url)!)).toBe(true);
        expect(wikiArticleUrl("https://other.example/not-an-article")).toBeNull();
        expect(wikiArticleUrl(stage.url.toLowerCase())).not.toBe(wikiArticleUrl(stage.url));
    });
});

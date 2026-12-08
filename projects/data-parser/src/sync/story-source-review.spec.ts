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
    it('scans Intel Gathering once per released patch and refreshes story matches from the cached inventory', async () => {
        const source = STORY_PAGE_SOURCES.find(source => source.id === 'endfield-intel-gathering')!;
        const intel = {title:'Murder of a Landbreaker',text:'Murder of a Landbreaker',url:'https://endfield.wiki.gg/wiki/Murder_of_a_Landbreaker'};
        const capture: SourcePage = {url:source.url,title:'Intel Gathering',text:'',links:[],tables:[],sections:[
            {heading:'List of Intel Gathering',text:'',links:[intel,{...intel,url:intel.url+'#notes'}]},
            {heading:'Related collectibles',text:'',links:[{...intel,url:'https://endfield.wiki.gg/wiki/Findings'}]},
        ]};
        const version = {title:'1.6',url:'https://endfield.wiki.gg/wiki/Version/1.6',releaseDate:'2026-11-25'};
        const read = vi.fn(async()=>capture),save=vi.fn();
        const first = await reviewStorySource(source,new Date('2026-12-07'),{read,save,story:async()=>[]},version);
        expect(first.items.map(item=>item.title)).toEqual([intel.title]);
        expect(first.items[0].matched).toBe(false);
        const second = await reviewStorySource(source,new Date('2026-12-08'),{read,save,previous:async()=>first,story:async()=>({url:intel.url+'#details'})},version);
        expect(read).toHaveBeenCalledTimes(1);
        expect(second.scannedAt).toBe(first.scannedAt);
        expect(second.items[0].matched).toBe(true);
        await reviewStorySource(source,new Date('2026-12-09'),{read,previous:async()=>second,story:async()=>[]},{...version,url:version.url+'1',title:'1.7',releaseDate:'2026-12-09'});
        expect(read).toHaveBeenCalledTimes(2);
        save.mockClear();
        await expect(reviewStorySource(source,new Date('2026-12-07'),{read,save}, {...version,releaseDate:'2027-01-01'})).rejects.toThrow('confirmed released patch');
        await expect(reviewStorySource(source,new Date('2026-12-07'),{read:async()=>({...capture,sections:[]}),save},version)).rejects.toThrow('Required section');
        expect(save).not.toHaveBeenCalled();
    });
    it("extracts only listed Archon acts, caches by released patch and recomputes URL matches", async () => {
        const source = STORY_PAGE_SOURCES.find(source => source.id === "genshin-archon-quests")!;
        const link = (title: string) => ({ text: title, title, url: `https://genshin-impact.fandom.com/wiki/${title.replaceAll(" ", "_")}` });
        const act = link("First Act"), interlude = link("Interlude Act"), requirement = link("Prerequisite");
        const table = (heading: string, title: string) => ({ heading, headers: ["Chapter", "Acts and Requirements"], rows: [[
            { text: "Chapter I", links: [link("Chapter I")] },
            { text: `Act I: ${title}\nAdventure Rank 30 and Prerequisite`, links: [link(title), requirement, link("Adventure Rank")] },
        ]] });
        const capture: SourcePage = { url: source.url, title: "Archon Quest", text: "", links: [], tables: [
            table("Teyvat Storyline[]", act.text), table("Interludes[]", interlude.text), table("Character Appearances[]", "Not a quest"),
        ] };
        const read = vi.fn(async () => capture), save = vi.fn();
        const version = { title: "7.0", url: "https://genshin-impact.fandom.com/wiki/Version/7.0", releaseDate: "2026-08-12" };
        const first = await reviewStorySource(source, new Date("2026-12-05"), { read, save, story: async () => ({ url: act.url + "#steps" }) }, version);
        expect(first.items.map(item => item.title)).toEqual([act.text, interlude.text]);
        expect(first.items.map(item => item.matched)).toEqual([true, false]);
        const second = await reviewStorySource(source, new Date("2026-12-06"), { read, save, previous: async () => first, story: async () => ({ url: interlude.url }) }, version);
        expect(read).toHaveBeenCalledTimes(1);
        expect(second.scannedAt).toBe(first.scannedAt);
        expect(second.items.map(item => item.matched)).toEqual([false, true]);
        await reviewStorySource(source, new Date("2026-12-06"), { read, previous: async () => first, story: async () => [] }, { ...version, title: "7.1", url: version.url + "1", releaseDate: "2026-12-01" });
        expect(read).toHaveBeenCalledTimes(2);
        save.mockClear();
        await expect(reviewStorySource(source, new Date("2026-12-05"), { read, save }, { ...version, releaseDate: "2027-01-01" })).rejects.toThrow("confirmed released patch");
        await expect(reviewStorySource(source, new Date("2026-12-05"), { read: async () => ({ ...capture, tables: [] }), save }, version)).rejects.toThrow("Required Archon Quest table");
        expect(save).not.toHaveBeenCalled();
    });
    it("compares Game8 mission rows and chapter headers while excluding operator profiles and unrelated guides", async () => {
        const source = STORY_PAGE_SOURCES.find(source => source.id === "endfield-game8-missions")!;
        const article = (id: number, text: string) => ({ text, title: text, url: `https://game8.co/games/Arknights-Endfield/archives/${id}` });
        const chapter = article(604621, "Prologue"), mission = article(604567, "Cold Start"), operator = article(523665, "Laevatain"), story = article(575165, "Ashen Past");
        const capture: SourcePage = { url: source.url, title: "Missions", text: "", links: [], tables: [
            { heading: "All Main Mission Chapters and Processes", headers: [], headerLinks: [chapter], rows: [[{ text: mission.text, links: [mission, { ...mission, url: mission.url + "#notes" }] }]] },
            { heading: "All Operator Side Missions", headers: ["Operator", "Narrative Event & Date"], rows: [[{ text: operator.text, links: [operator] }, { text: story.text, links: [story] }]] },
            { heading: "Related Guides", headers: [], rows: [[{ text: "Other", links: [article(123456, "Other")] }]] },
        ] };
        const save = vi.fn();
        const result = await reviewStorySource(source, new Date(), { read: async () => capture, story: async () => ({
            group: { contentUrl: chapter.url + "/?utm_source=test" }, notes: `[mission](${mission.url}#steps)`,
        }), save });
        expect(result.items.map(item => item.title)).toEqual(["Prologue", "Cold Start", "Ashen Past"]);
        expect(result.items.map(item => item.matched)).toEqual([true, true, false]);
        expect(save).toHaveBeenCalledExactlyOnceWith(result);
        const failureSave = vi.fn();
        await expect(reviewStorySource(source, new Date(), { read: async () => ({ ...capture, tables: capture.tables.slice(0, 1) }), save: failureSave })).rejects.toThrow("Required mission table");
        expect(failureSave).not.toHaveBeenCalled();
    });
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

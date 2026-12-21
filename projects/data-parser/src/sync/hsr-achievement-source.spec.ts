import { describe, expect, it, vi } from "vitest";
import { HSR_ACHIEVEMENT_SOURCE, mergeAchievementCategories, parseHsrAchievementCategory, parseHsrAchievementIndex, syncAchievements } from "./achievement-source";
import type { Cell, SourcePage } from "./types";
import { STELLAR_JADE_ICON } from "@lib/constants/achievement-rewards.constants";
import { parseOptions } from "./runner";
const cell = (text: string, url = ""): Cell => ({ text, links: url ? [{ text, url, title: text }] : [] });
const url = "https://honkai-star-rail.fandom.com/wiki/I,_Trailblazer";
const index: SourcePage = { url: HSR_ACHIEVEMENT_SOURCE, title: "Achievements", text: "", links: [], tables: [{ heading: "Achievement Categories[]", headers: ["Icon", "Category", "TotalAchievements", ""], rows: [[cell(""), cell("I, Trailblazer", url), cell("2"), cell("30")]] }] };
const category: SourcePage = {
    url,
    title: "I, Trailblazer",
    text: "",
    links: [],
    tables: [{
        heading: "Achievement List[]",
        headers: ["", "Name", "Description", "Hidden", "Version", ""],
        rows: [
            [cell(""), cell("Same title", `${url}#first`), cell("Complete once"), cell("Yes"), cell("1.0"), cell("20")],
            [cell(""), cell("Same title", `${url}#second`), cell("Complete twice"), cell("No"), cell(""), cell("10")],
        ]
    }]
};
const version = { title: "4.7", url: "https://honkai-star-rail.fandom.com/wiki/Version/4.7", releaseDate: "2026-11-11" };
const now = new Date("2026-12-10T12:00:00Z");
describe("Star Rail achievement source", () => {
    it("reads its category and Name-based achievement tables, hidden flags, patch values and Stellar Jade rewards", () => {
        const [source] = parseHsrAchievementIndex(index); const parsed = parseHsrAchievementCategory(source, category);
        expect(parsed.id).toMatch(/^achievement-category-/); expect(parsed.achievements).toHaveLength(2);
        expect(parsed.achievements[0].id).toMatch(/^achievement-[0-9a-f]{8}-/);
        expect(parsed.achievements[0]).toMatchObject({ hidden: true, version: "1.0", requirements: [], rewards: [{ name: "Stellar Jade", amount: 20, icon: STELLAR_JADE_ICON }] });
        expect(parsed.achievements[1]).toMatchObject({ hidden: false, version: "0" });
        expect(parsed.achievements[0].id).not.toBe(parsed.achievements[1].id);
        expect(parsed.achievements[0]).not.toHaveProperty("completed");
    });
    it("ignores navigation, rejects foreign category links and fails before writing incomplete category scans", async () => {
        expect(parseHsrAchievementIndex({ ...index, tables: [...index.tables, { heading: "Navigation", headers: [], rows: [[cell("Noise", `${url}/Noise`)]] }] })).toHaveLength(1);
        expect(() => parseHsrAchievementIndex({ ...index, tables: [{ ...index.tables[0], rows: [[cell(""), cell("Wrong game", "https://genshin-impact.fandom.com/wiki/Category"), cell("2")]] }] })).toThrow("Unrecognized");
        const save = vi.fn();
        await expect(syncAchievements("hsr", version, now, { read: async target => target === HSR_ACHIEVEMENT_SOURCE ? index : { ...category, tables: [] }, save })).rejects.toThrow("expected 2");
        expect(save).not.toHaveBeenCalled();
    });
    it("crawls only once per released patch and keeps the Genshin source outside its scan", async () => {
        let checkpoint: string | null = null;
        const read = vi.fn(async (target: string) => target === HSR_ACHIEVEMENT_SOURCE ? index : category);
        const save = vi.fn(async (_categories: unknown, key: string) => { checkpoint = key; });
        const dependencies = { read, save, previous: async () => checkpoint };
        expect(await syncAchievements("hsr", version, now, dependencies)).toEqual({ fetched: true, categories: 1, achievements: 2 });
        expect((await syncAchievements("hsr", version, now, dependencies)).fetched).toBe(false);
        expect(read.mock.calls.map(([url]) => url)).toEqual([HSR_ACHIEVEMENT_SOURCE, category.url]);
        await expect(syncAchievements("hsr", { ...version, releaseDate: "2027-01-01" }, now, dependencies)).rejects.toThrow("released patch");
        await expect(syncAchievements("endfield", version, now, dependencies)).rejects.toThrow("Unsupported");
        expect(parseOptions(["--game=hsr", "--achievements-only"])).toMatchObject({ games: ["hsr"], achievementsOnly: true });
    });
    it("preserves existing category IDs, achievement IDs and custom reward icons during repeat merges", () => {
        const incoming = parseHsrAchievementCategory(parseHsrAchievementIndex(index)[0], category);
        const original = { ...structuredClone(incoming), id: "editor-category", description: "Keep notes", achievements: [{ ...incoming.achievements[0], id: "editor-achievement", rewards: [{ name: "Stellar Jade", amount: 20, icon: "/assets/custom.webp" }] }] };
        const merged = mergeAchievementCategories([original], [incoming], "hsr");
        expect(merged[0].id).toBe("editor-category"); expect(merged[0].description).toBe("Keep notes");
        expect(merged[0].achievements[0]).toEqual(original.achievements[0]);
        expect(merged[0].achievements).toHaveLength(2);
        expect(mergeAchievementCategories(merged, [incoming], "hsr")).toEqual(merged);
    });
});

import { describe, expect, it, vi } from "vitest";
import { collectibleSources, collectibleUrl, reviewCollectibles, type CollectibleSource } from "./collectible-review";
import type { SourcePage } from "./types";

const source: CollectibleSource = { id: "audio", gameId: "endfield", url: "https://endfield.wiki.gg/wiki/Audio_Records",
    description: "Audio", category: { id: "audio-logs", name: "Audio Logs", url: "https://endfield.wiki.gg/wiki/Audio_Records" }, sectionHeading: "List of Audio Records", updatePolicy: "released-patch", matchBy: "url" };
const version = { title: "Patch One", url: "https://endfield.wiki.gg/wiki/Patch_One", releaseDate: "2026-11-25" };
const now = new Date("2026-12-03T12:00:00Z");
const link = { text: "A Recording", title: "", url: "https://endfield.wiki.gg/wiki/A_Recording" };
const page: SourcePage = { url: source.url, title: "Audio Records", text: "", tables: [], links: [{ ...link, text: "Navigation" }],
    sections: [{ heading: source.sectionHeading, text: "", links: [link, { ...link, url: link.url + "#section" }, { ...link, url: "bad-url" }, { ...link, url: "https://other.test/wiki/Noise" }, { ...link, url: "https://endfield.wiki.gg/wiki/File:Noise" }] }] };
describe("patch-triggered collectible review", () => {
    it("scans all Findings lists once per patch, retaining distinct anchored entries and excluding navigation", async () => {
        const findings = (await collectibleSources()).find(source => source.id === "endfield-findings")!;
        const article = "https://endfield.wiki.gg/wiki/Yvonne%27s_Message";
        const first = { ...link, text: "Yvonne's Message", url: article };
        const second = { ...first, url: article + "#Note_2-0" };
        const sections = findings.sectionHeadings!.map((heading, index) => ({ heading, text: "", links: [{ ...link, text: "Navigation" }],
            listLinks: index === 0 ? [first, second, second, { ...first, url: "https://endfield.wiki.gg/wiki/File%3ANoise.png" }]
                : [{ ...link, text: heading, url: link.url + "_" + index }],
        }));
        const read = vi.fn(async () => ({ ...page, sections }));
        const catalog = async () => [{ ...findings.category, collectibles: [{ id: "existing", name: first.text, url: article + "?tracking=true" }] }];
        const result = await reviewCollectibles(findings, version, now, { read, catalog });
        expect(result.review.items).toHaveLength(4);
        expect(result.review.items.slice(0, 2).map(item => item.matched)).toEqual([true, false]);
        expect(new Set(result.review.items.map(item => item.id)).size).toBe(4);
        expect(result.review.items.some(item => item.name === "Navigation")).toBe(false);
        const secondRun = await reviewCollectibles(findings, version, now, { read, previous: async () => result.review, catalog });
        expect(secondRun.fetched).toBe(false);
        expect(read).toHaveBeenCalledOnce();
        const save = vi.fn();
        await expect(reviewCollectibles(findings, version, now, { read: async () => ({ ...page, sections: sections.slice(0, 2) }), catalog, save })).rejects.toThrow("Peculiars");
        expect(save).not.toHaveBeenCalled();
    });
    it("loads configurable categories without a category enum", async () => {
        const sources = await collectibleSources();
        expect(sources[0].category.name).toBe("Audio Logs");
        for (const entry of sources) { expect(collectibleUrl(entry.category.url)).not.toBeNull(); }
    });
    it("extracts only the configured section, deduplicates URLs and compares catalog records", async () => {
        const save = vi.fn();
        const result = await reviewCollectibles(source, version, now, { read: vi.fn().mockResolvedValue(page),
            catalog: async () => [{ id: "custom", name: "Custom", url: source.url, collectibles: [{ id: "saved", name: "Existing", url: link.url + "#anchor" }] }], save });
        expect(result.fetched).toBe(true);
        expect(result.review.items).toHaveLength(1);
        expect(result.review.items[0]).toMatchObject({ name: "A Recording", matched: true });
        expect(save).toHaveBeenCalledWith(result.review);
    });
    it("skips unchanged patches but updates matches from saved discoveries", async () => {
        const first = await reviewCollectibles(source, version, now, { read: async () => page });
        const read = vi.fn();
        const result = await reviewCollectibles(source, version, now, { read, previous: async () => first.review,
            catalog: async () => [{ ...source.category, collectibles: [{ id: "saved", name: "Existing", url: link.url }] }] });
        expect(read).not.toHaveBeenCalled();
        expect(result.fetched).toBe(false);
        expect(result.review.scannedAt).toBe(first.review.scannedAt);
        expect(result.review.items[0].matched).toBe(true);
    });
    it("fetches again after a confirmed patch release", async () => {
        const first = await reviewCollectibles(source, version, now, { read: async () => page });
        const read = vi.fn().mockResolvedValue(page);
        const result = await reviewCollectibles(source, { ...version, title: "Patch Two", url: version.url + "_Two", releaseDate: "2026-12-01" }, now, { read, previous: async () => first.review });
        expect(read).toHaveBeenCalledOnce();
        expect(result.fetched).toBe(true);
    });
    it("never advances a checkpoint on empty extraction or unreleased metadata", async () => {
        const save = vi.fn();
        await expect(reviewCollectibles(source, version, now, { read: async () => ({ ...page, sections: [] }), catalog: async () => [], save })).rejects.toThrow("was not found");
        await expect(reviewCollectibles(source, { ...version, releaseDate: "2027-01-01" }, now, { read: async () => page, save })).rejects.toThrow("confirmed released");
        expect(save).not.toHaveBeenCalled();
    });
    it("keeps the previous checkpoint intact when persistence fails", async () => {
        const first = await reviewCollectibles(source, version, now, { read: async () => page });
        const previousKey = first.review.patchKey;
        await expect(reviewCollectibles(source, { ...version, releaseDate: "2026-12-01" }, now, { read: async () => page, previous: async () => first.review,
            catalog: async () => [], save: async () => { throw new Error("DB unavailable"); } })).rejects.toThrow("DB unavailable");
        expect(first.review.patchKey).toBe(previousKey);
    });
    it("rejects checkpoints belonging to another source", async () => {
        const first = await reviewCollectibles(source, version, now, { read: async () => page });
        await expect(reviewCollectibles({ ...source, id: "other" }, version, now, { read: async () => page, previous: async () => first.review })).rejects.toThrow("another source");
    });
    it("retains item metadata and identity across patch scans without guessing introduced versions", async () => {
        const first = await reviewCollectibles(source, version, now, { read: async () => page });
        const saved = first.review.items[0];
        Object.assign(saved, { id: "retained-id", icon: "/assets/record.webp", location: "Valley IV", description: "Existing details", version: "1.0" });
        const nextLink = { ...link, text: "Another recording", url: link.url + "_2" };
        const nextPage = { ...page, sections: [{ ...page.sections![0], links: [link, nextLink] }] };
        const result = await reviewCollectibles(source, { ...version, title: "Patch Two", url: version.url + "_Two", releaseDate: "2026-12-01" }, now,
            { read: async () => nextPage, previous: async () => first.review });
        expect(result.review.items[0]).toMatchObject({ ...saved, url: link.url });
        expect(result.review.items[1].version).toBeUndefined();
        expect(result.review.category.url).toBe(source.category.url);
    });
    it("normalizes fragments and percent encodings while preserving article case", () => {
        expect(collectibleUrl(link.url + "#section")).toBe(collectibleUrl(link.url));
        expect(collectibleUrl("https://endfield.wiki.gg/wiki/A%20Recording")).toContain("A Recording");
        expect(collectibleUrl(link.url.toLowerCase())).not.toBe(collectibleUrl(link.url));
        expect(collectibleUrl("file:///not-an-article")).toBeNull();
    });
});

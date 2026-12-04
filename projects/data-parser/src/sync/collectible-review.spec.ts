import { describe, expect, it, vi } from "vitest";
import { collectibleSources, collectibleUrl, reviewCollectibles, type CollectibleSource } from "./collectible-review";
import type { SourcePage } from "./types";

const source: CollectibleSource = { id: "audio", gameId: "endfield", url: "https://endfield.wiki.gg/wiki/Audio_Records",
    description: "Audio", category: { id: "audio-logs", name: "Audio Logs" }, sectionHeading: "List of Audio Records", updatePolicy: "released-patch", matchBy: "url" };
const version = { title: "Patch One", url: "https://endfield.wiki.gg/wiki/Patch_One", releaseDate: "2026-11-25" };
const now = new Date("2026-12-03T12:00:00Z");
const link = { text: "A Recording", title: "", url: "https://endfield.wiki.gg/wiki/A_Recording" };
const page: SourcePage = { url: source.url, title: "Audio Records", text: "", tables: [], links: [{ ...link, text: "Navigation" }],
    sections: [{ heading: source.sectionHeading, text: "", links: [link, { ...link, url: link.url + "#section" }, { ...link, url: "bad-url" }, { ...link, url: "https://other.test/wiki/Noise" }, { ...link, url: "https://endfield.wiki.gg/wiki/File:Noise" }] }] };
describe("patch-triggered collectible review", () => {
    it("loads configurable categories without a category enum", async () => {
        expect((await collectibleSources())[0].category.name).toBe("Audio Logs");
    });
    it("extracts only the configured section, deduplicates URLs and compares catalog records", async () => {
        const save = vi.fn();
        const result = await reviewCollectibles(source, version, now, { read: vi.fn().mockResolvedValue(page),
            catalog: async () => [{ id: "custom", name: "Custom", collectibles: [{ id: "saved", name: "Existing", url: link.url + "#anchor" }] }], save });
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
    it("normalizes fragments and percent encodings while preserving article case", () => {
        expect(collectibleUrl(link.url + "#section")).toBe(collectibleUrl(link.url));
        expect(collectibleUrl("https://endfield.wiki.gg/wiki/A%20Recording")).toContain("A Recording");
        expect(collectibleUrl(link.url.toLowerCase())).not.toBe(collectibleUrl(link.url));
        expect(collectibleUrl("file:///not-an-article")).toBeNull();
    });
});

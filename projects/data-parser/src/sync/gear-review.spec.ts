import { describe, expect, it, vi } from "vitest";
import { GEAR_SOURCES } from "@lib/constants/gear-sources.constants";
import { artifactSlot, extractEndfieldGear, extractGenshinArtifacts, gearIconUrl, reviewGear } from "./gear-review";
import type { Cell, SourcePage } from "./types";

const link = (name: string, game = "endfield") => ({ title: name, text: name, url: `https://${game === "endfield" ? "endfield.wiki.gg" : "genshin-impact.fandom.com"}/wiki/${name.replaceAll(" ", "_")}` });
const cell = (name: string): Cell => ({ text: name, links: [link(name)] });
const page = (url: string): SourcePage => ({ url, title: "Gear", text: "", tables: [], links: [] });
const source = GEAR_SOURCES[0];
const index: SourcePage = { ...page(source.url), text: "Set effects activate at least 3 pieces from the same set are equipped.",
    links: ["Armor", "Gloves", "Kit"].map(name => link(name)),
    tables: [{ heading: "Set", headers: ["Set", "Effect"], rows: [[cell("Set A"), cell("Damage +10%")]] }] };
const armor: SourcePage = { ...page(link("Armor").url), tables: [{ heading: "Stats", headers: ["Gear", "Set"], rows: [
    [{ ...cell("Armor A"), images: [{ url: "https://endfield.wiki.gg/images/thumb/Armor.png/24px-Armor.png", alt: "Armor A", rarity: 5 }] }, cell("Set A")],
    [{ ...cell("Armor B"), images: [{ url: "https://endfield.wiki.gg/images/ArmorB.png", alt: "Armor B", rarity: 3 }] }, { text: "None", links: [] }],
] }] };

describe("patch-based gear sources", () => {
    it("uses explicit Piece metadata for single-piece artifact sets", () => {
        expect(artifactSlot({ ...page("https://genshin-impact.fandom.com/wiki/Tiara_of_Flame"), infobox: [{ label: "Set", value: "Prayers" }, { label: "Piece", value: "Circlet of Logos" }] })).toBe("Circlet of Logos");
    });
    it("extracts slot, rarity and set bonuses without treating crafting materials as gear", () => {
        const items = extractEndfieldGear(index, [{ slot: "Armor", page: armor }]);
        expect(items).toHaveLength(2);
        expect(items[0]).toMatchObject({ name: "Armor A", slot: "Armor", rarityMax: 5, sourceIconUrl: "https://endfield.wiki.gg/images/Armor.png", setName: "Set A", setBonuses: [{ pieces: 3, description: "Damage +10%" }], missingFields: [] });
        expect(items[1].setBonuses).toEqual([]);
        expect(() => extractEndfieldGear(index, [{ slot: "Kit", page: page(link("Kit").url) }])).toThrow("inventory missing");
    });
    it("deduplicates responsive artifact icons and uses maximum rarity with complete multi-line bonuses", () => {
        const pieces = ["Flower", "Plume", "Sands", "Goblet", "Circlet"].map(name => link(name, "genshin"));
        const capture: SourcePage = { ...page(GEAR_SOURCES[1].url), tables: [{ heading: "List of Artifact Sets[]", headers: ["Name", "Quality", "Pieces", "Bonuses"], rows: [[
            { text: "Set", links: [link("Set", "genshin")] }, { text: "4-5★", links: [] },
            { text: "", links: pieces.flatMap(piece => [piece, piece]), images: pieces.map(piece => ({ url: `https://static.wikia.nocookie.net/gensin-impact/images/${piece.text}.png/revision/latest/scale-to-width-down/50`, alt: piece.text })) },
            { text: "2-Piece: ATK +18%.\n4-Piece: Damage +20%.\nLasts 10 seconds.", links: [] },
        ]] }] };
        const items = extractGenshinArtifacts(capture);
        expect(items).toHaveLength(5);
        expect(items[4]).toMatchObject({ slot: "Circlet of Logos", rarityMax: 5 });
        expect(items[0].setBonuses).toEqual([{ pieces: 2, description: "ATK +18%." }, { pieces: 4, description: "Damage +20%.\nLasts 10 seconds." }]);
        expect(items[0].sourceIconUrl).not.toContain("scale-to-width");
        expect(gearIconUrl("")).toBe("");
    });
    it("fetches once per released patch, compares URL identity and retries missing icons without re-scraping", async () => {
        const read = vi.fn(async (url: string) => {
            if (url === source.url) { return index; }
            if (url === link("Armor").url) { return armor; }
            const result = structuredClone(armor);
            for (const row of result.tables[0].rows) { row[0].links = row[0].links.map(entry => ({ ...entry, url: entry.url + new URL(url).pathname.split("/").at(-1) })); }
            return result;
        });
        const icon = vi.fn(async () => { throw new Error("Unavailable image"); });
        const save = vi.fn();
        const version = { title: "1.6", url: "https://endfield.wiki.gg/wiki/Version/1.6", releaseDate: "2026-11-25" };
        const first = await reviewGear(source, version, new Date("2026-12-06"), { read, save, icon, catalog: async () => [] });
        expect(first.fetched).toBe(true);
        expect(first.review.items[0].missingFields).toContain("icon");
        const second = await reviewGear(source, version, new Date("2026-12-07"), { read, save, previous: async () => first.review,
            icon: async () => "arknights-endfield/icons/armor.webp", catalog: async () => ({ url: link("Armor A").url + "#stats" }) });
        expect(read).toHaveBeenCalledTimes(4);
        expect(second.fetched).toBe(false);
        expect(second.review.scannedAt).toBe(first.review.scannedAt);
        expect(second.review.items[0].matched).toBe(true);
        expect(second.review.items[0].missingFields).not.toContain("icon");
        const failedSave = vi.fn();
        await expect(reviewGear(source, { ...version, releaseDate: "2027-01-01" }, new Date("2026-12-06"), { read, save: failedSave })).rejects.toThrow("confirmed released patch");
        await expect(reviewGear(source, version, new Date("2026-12-06"), { read: async () => page(source.url), save: failedSave, catalog: async () => [] })).rejects.toThrow("index no longer links");
        expect(failedSave).not.toHaveBeenCalled();
    });
});

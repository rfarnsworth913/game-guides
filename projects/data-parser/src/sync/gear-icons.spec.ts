import { afterEach, expect, it, vi } from "vitest";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { GEAR_SOURCES } from "@lib/constants/gear-sources.constants";
import { downloadGearIcon } from "./gear-icons";
import type { GearSourceItem } from "@lib/types/gear-source.type";

afterEach(() => vi.unstubAllGlobals());
const item: GearSourceItem = { id: "abcdef012345abcdef012345", name: "A / Gear", url: "https://endfield.wiki.gg/wiki/Gear_A", rarityMax: 5,
    slot: "Armor", icon: "", sourceIconUrl: "", setName: "", setUrl: "", setBonuses: [], missingFields: [], matched: false };

it("saves WebP icons in the game icons folder and reuses existing files", async () => {
    const root = await mkdtemp(join(tmpdir(), "gear-icons-"));
    try {
        const png = await sharp({ create: { width: 3, height: 3, channels: 4, background: "red" } }).png().toBuffer();
        const fetch = vi.fn(async () => new Response(new Uint8Array(png), { headers: { "content-type": "image/png" } }));
        vi.stubGlobal("fetch", fetch);
        const relative = await downloadGearIcon(GEAR_SOURCES[0], "https://endfield.wiki.gg/images/A.png", item, root);
        expect(relative).toBe(`arknights-endfield/icons/a-gear-${item.id}.webp`);
        expect((await sharp(await readFile(join(root, relative))).metadata()).format).toBe("webp");
        expect(await downloadGearIcon(GEAR_SOURCES[0], "https://endfield.wiki.gg/images/A.png", item, root)).toBe(relative);
        expect(fetch).toHaveBeenCalledTimes(1);
    } finally { await rm(root, { recursive: true, force: true }); }
});

it("rejects untrusted image origins, redirected internal addresses and unsafe paths", async () => {
    const root = await mkdtemp(join(tmpdir(), "gear-icons-"));
    try {
        const fetch = vi.fn(async () => new Response(null, { status: 302, headers: { location: "http://127.0.0.1/private" } }));
        vi.stubGlobal("fetch", fetch);
        await expect(downloadGearIcon(GEAR_SOURCES[0], "https://unknown.example/A.png", item, root)).rejects.toThrow("Untrusted");
        await expect(downloadGearIcon(GEAR_SOURCES[0], "https://endfield.wiki.gg/images/A.png", item, root)).rejects.toThrow("Untrusted");
        await expect(downloadGearIcon(GEAR_SOURCES[0], "https://endfield.wiki.gg/images/A.png", { ...item, id: "../outside" }, root)).rejects.toThrow("Invalid gear image path");
        expect(fetch).toHaveBeenCalledTimes(1);
    } finally { await rm(root, { recursive: true, force: true }); }
});

it("honors HTTP 429 backoff and does not send subsequent requests to that host", async () => {
    const root = await mkdtemp(join(tmpdir(), "gear-icons-"));
    try {
        const fetch = vi.fn(async () => new Response(null, { status: 429, headers: { "retry-after": "120" } }));
        vi.stubGlobal("fetch", fetch);
        const url = "https://static.wikia.nocookie.net/gensin-impact/images/A.png";
        await expect(downloadGearIcon(GEAR_SOURCES[1], url, item, root)).rejects.toThrow("HTTP 429");
        await expect(downloadGearIcon(GEAR_SOURCES[1], url, item, root)).rejects.toThrow("rate limited");
        expect(fetch).toHaveBeenCalledTimes(1);
    } finally { await rm(root, { recursive: true, force: true }); }
});

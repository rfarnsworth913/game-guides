import { EntityType } from '@common/workspace/entity-id';
import { sourceId } from '@common/workspace/source-id';
import { createHash } from "node:crypto";
import type { GearSource } from "@lib/constants/gear-sources.constants";
import type { GearSourceItem, GearSourceReview } from "@lib/types/gear-source.type";
import type { Version } from "@lib/types/version.type";
import { storyArticleUrls, wikiArticleUrl } from "@common/quests/wiki-article-url";
import type { Cell, SourcePage } from "./types";

const clean = (text: string) => text.replace(/\[.*?\]/g, "").replace(/\s+/g, " ").trim();
const key = (url: string) => wikiArticleUrl(url);
const id = (game: string, url: string) => sourceId(EntityType.Equipment, createHash("sha256").update(`${game}/${key(url)}`).digest("hex").slice(0, 24));
const article = (cell?: Cell) => cell?.links.find(link => key(link.url) && !/\/wiki\/(?:File|Category|Template|Special):/i.test(link.url));
const maximum = (values: number[]) => values.length ? Math.max(...values) : null;

/** Prefer original source artwork over 24px/50px index thumbnails. */
export function gearIconUrl(value: string): string {
    if (!value) { return ""; }
    const url = new URL(value);
    if (url.hostname === "endfield.wiki.gg") { url.pathname = url.pathname.replace(/\/images\/thumb\/(.+)\/[^/]+$/, "/images/$1"); }
    if (url.hostname === "static.wikia.nocookie.net") { url.pathname = url.pathname.replace(/\/scale-to-width-down\/\d+$/, ""); }
    return url.href;
}

function item(game: string, name: string, url: string, slot: string, rarity: number | null, image: string, setName: string, setUrl: string, setBonuses: GearSourceItem["setBonuses"]): GearSourceItem {
    return { id: id(game, url), name, url, slot, rarityMax: rarity, icon: "", sourceIconUrl: gearIconUrl(image), setName, setUrl, setBonuses,
        missingFields: [...(!slot ? ["slot"] : []), ...(rarity === null ? ["rarityMax"] : []), ...(!image ? ["icon"] : [])], matched: false };
}

/** Use the item's explicit Piece field rather than guessing from its name. */
export function artifactSlot(page: SourcePage): string | undefined {
    const field = page.infobox?.find(field => /^(?:Piece|Artifact Type|Type)$/i.test(field.label));
    return ["Flower of Life", "Plume of Death", "Sands of Eon", "Goblet of Eonothem", "Circlet of Logos"].find(slot => field?.value.includes(slot));
}

/** Source tables explicitly identify Endfield slots; set effects come from the Gear index. */
export function extractEndfieldGear(index: SourcePage, pages: Array<{ slot: string; page: SourcePage }>): GearSourceItem[] {
    const sets = new Map<string, { name: string; url: string; bonuses: GearSourceItem["setBonuses"] }>();
    const count = /at least\s+(\d+)\s+pieces.*same set/i.exec(index.text)?.[1];
    if (!count) { throw new Error("Endfield set activation count missing; checkpoint retained."); }
    const table = index.tables.find(table => table.headers.includes("Set") && table.headers.includes("Effect"));
    if (!table?.rows.length) { throw new Error("Endfield gear set table missing; checkpoint retained."); }
    for (const row of table.rows) {
        const link = article(row[0]);
        if (link) { sets.set(key(link.url)!, { name: link.text || link.title, url: link.url, bonuses: [{ pieces: Number(count), description: row[1]?.text.trim() ?? "" }] }); }
    }
    const items = new Map<string, GearSourceItem>();
    for (const { slot, page } of pages) {
        const table = page.tables.find(table => table.headers.includes("Gear") && table.headers.includes("Set"));
        if (!table?.rows.length) { throw new Error(`Endfield ${slot} inventory missing; checkpoint retained.`); }
        const before = items.size;
        for (const row of table.rows) {
            const cell = row[table.headers.indexOf("Gear")], link = article(cell);
            if (!link || new URL(link.url).hostname !== "endfield.wiki.gg") { continue; }
            const setLink = article(row[table.headers.indexOf("Set")]);
            const set = setLink ? sets.get(key(setLink.url)!) : null;
            const rarity = maximum((cell.images ?? []).flatMap(image => image.rarity ? [image.rarity] : []));
            const next = item("endfield", clean(cell.text) || link.title, link.url, slot, rarity, cell.images?.[0]?.url ?? "", set?.name ?? setLink?.text ?? "", set?.url ?? setLink?.url ?? "", set?.bonuses ?? []);
            if (setLink && !set) { next.missingFields.push("setBonuses"); }
            const previous = items.get(key(link.url)!);
            if (previous?.rarityMax && (!next.rarityMax || previous.rarityMax > next.rarityMax)) { next.rarityMax = previous.rarityMax; }
            items.set(key(link.url)!, next);
        }
        if (items.size === before) { throw new Error(`No ${slot} gear recognized; checkpoint retained.`); }
    }
    return [...items.values()];
}

/** Artifact sets list their pieces in the game's fixed Flower → Circlet slot order. */
export function extractGenshinArtifacts(page: SourcePage): GearSourceItem[] {
    const table = page.tables.find(table => table.headers.join("|") === "Name|Quality|Pieces|Bonuses");
    if (!table?.rows.length) { throw new Error("Artifact set table missing; checkpoint retained."); }
    const slots = ["Flower of Life", "Plume of Death", "Sands of Eon", "Goblet of Eonothem", "Circlet of Logos"];
    const items = new Map<string, GearSourceItem>();
    for (const row of table.rows) {
        const set = article(row[0]);
        if (!set) { continue; }
        const rarity = maximum((row[1]?.text.match(/\b[1-5]\b/g) ?? []).map(Number));
        const bonuses = [...(row[3]?.text ?? "").matchAll(/(\d+)-Piece:\s*([\s\S]*?)(?=\d+-Piece:|$)/g)].map(match => ({ pieces: Number(match[1]), description: match[2].trim() }));
        const pieces = [...new Map((row[2]?.links ?? []).filter(link => key(link.url) && new URL(link.url).hostname === "genshin-impact.fandom.com").map(link => [key(link.url), link])).values()];
        for (const [position, link] of pieces.entries()) {
            const name = link.title || link.text;
            // Two-piece starter sets occupy Flower/Plume. Single-piece sets are resolved from item pages below.
            const slot = [2, 5].includes(pieces.length) ? slots[position] : "";
            const image = row[2]?.images?.find(image => clean(image.alt) === clean(name))?.url ?? "";
            const next = item("genshin", name, link.url, slot, rarity, image, set.text || set.title, set.url, bonuses);
            items.set(key(link.url)!, next);
        }
    }
    if (!items.size) { throw new Error("No artifact pieces recognized; checkpoint retained."); }
    return [...items.values()];
}

type Dependencies = {
    read: (url: string) => Promise<SourcePage>;
    previous?: () => Promise<GearSourceReview | null>;
    catalog?: () => Promise<unknown>;
    save?: (review: GearSourceReview) => Promise<void>;
    icon?: (sourceUrl: string, item: GearSourceItem) => Promise<string>;
};

/** Only successful patch extraction advances the checkpoint; account equipment is never written. */
export async function reviewGear(source: GearSource, version: Version, now: Date, dependencies: Dependencies): Promise<{ review: GearSourceReview; fetched: boolean }> {
    const release = version.releaseDate ? new Date(version.releaseDate) : null;
    if (!release || !Number.isFinite(release.getTime()) || release > now || !version.title.trim()) { throw new Error("Gear requires a confirmed released patch."); }
    const patchKey = JSON.stringify([version.title, key(version.url) ?? version.url, release.toISOString().slice(0, 10)]);
    const previous = await dependencies.previous?.();
    if (previous && (previous.sourceId !== source.id || previous.sourceUrl !== source.url || previous.gameId !== source.gameId)) { throw new Error("Gear checkpoint belongs to another source."); }
    const fetched = previous?.patchKey !== patchKey;
    let items = structuredClone(previous?.items ?? []);
    if (fetched) {
        const index = await dependencies.read(source.url);
        if (source.gameId === "endfield") {
            const pages = [];
            for (const slot of ["Armor", "Gloves", "Kit"]) {
                const url = new URL(`/wiki/${slot}`, source.url).href;
                if (!index.links.some(link => key(link.url) === key(url))) { throw new Error(`Gear index no longer links ${slot}; checkpoint retained.`); }
                pages.push({ slot, page: await dependencies.read(url) });
            }
            items = extractEndfieldGear(index, pages);
        } else {
            const url = new URL("/wiki/Artifact/Sets", source.url).href;
            if (!index.links.some(link => key(link.url) === key(url))) { throw new Error("Artifact index no longer links set inventory; checkpoint retained."); }
            items = extractGenshinArtifacts(await dependencies.read(url));
            for (const entry of items.filter(item => !item.slot)) {
                const detail = await dependencies.read(entry.url);
                const slot = artifactSlot(detail);
                if (slot) { entry.slot = slot; entry.missingFields = entry.missingFields.filter(field => field !== "slot"); }
            }
        }
    }
    const known = storyArticleUrls(await dependencies.catalog?.());
    for (const entry of items) {
        entry.matched = known.has(key(entry.url)!);
    }
    const pendingIcons = items.filter(entry => entry.sourceIconUrl && !entry.icon);
    for (let offset = 0; offset < pendingIcons.length; offset += 3) {
        await Promise.all(pendingIcons.slice(offset, offset + 3).map(async entry => {
        if (dependencies.icon) {
            try {
                const icon = await dependencies.icon(entry.sourceIconUrl, entry);
                Object.assign(entry, { icon, missingFields: entry.missingFields.filter(field => field !== "icon") });
            } catch { if (!entry.missingFields.includes("icon")) { entry.missingFields.push("icon"); } }
        }
        }));
    }
    const review: GearSourceReview = { sourceId: source.id, sourceUrl: source.url, gameId: source.gameId, description: source.description, version, patchKey,
        scannedAt: fetched ? now.toISOString() : previous!.scannedAt, comparedAt: now.toISOString(), items };
    if (dependencies.catalog) { await dependencies.save?.(review); }
    return { review, fetched };
}

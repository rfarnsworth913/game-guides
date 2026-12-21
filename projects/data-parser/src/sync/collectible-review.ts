import { EntityType } from '@common/workspace/entity-id';
import { sourceId } from '@common/workspace/source-id';
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import type { CollectibleCategory } from "@lib/types/collectibles.type";
import type { CollectibleSourceReview } from "@lib/types/content-review.type";
import type { Version } from "@lib/types/version.type";
import type { SourcePage } from "./types";

/** Article URLs are case-sensitive; fragments, encodings and tracking do not create new items. */
export function collectibleUrl(value: string, preserveFragments = false): string | null {
    try {
        const url = new URL(value);
        if (!["https:", "http:"].includes(url.protocol)) { return null; }
        return `${url.hostname.toLowerCase()}${decodeURIComponent(url.pathname).replace(/\/$/, "")}${preserveFragments && url.hash ? "#" + decodeURIComponent(url.hash.slice(1)).replaceAll(" ", "_") : ""}`;
    } catch { return null; }
}

export type CollectibleSource = { id: string; gameId: string; url: string; description: string; category: Omit<CollectibleCategory, "collectibles">; sectionHeading: string; sectionHeadings?: Array<string>; listOnly?: boolean; preserveFragments?: boolean; updatePolicy: "released-patch"; matchBy: "url" };
export async function collectibleSources(): Promise<Array<CollectibleSource>> {
    const config = JSON.parse(await readFile(new URL("../../sources/collectibles.json", import.meta.url), "utf8")) as { sources: Array<CollectibleSource> };
    const ids = new Set<string>();
    for (const source of config.sources) {
        if (!source.id || ids.has(source.id) || !/^[a-z][a-z0-9-]*$/.test(source.gameId) || !source.category?.id || !source.category.name || !collectibleUrl(source.category.url) || !source.sectionHeading || source.updatePolicy !== "released-patch" || source.matchBy !== "url" || new URL(source.url).protocol !== "https:") { throw new Error("Invalid collectible source configuration."); }
        ids.add(source.id);
        if (source.sectionHeadings && (!Array.isArray(source.sectionHeadings) || !source.sectionHeadings.length || source.sectionHeadings.some(heading => typeof heading !== "string" || !heading.trim()))) { throw new Error("Invalid collectible section configuration."); }
        if ([source.listOnly, source.preserveFragments].some(value => value !== globalThis.undefined && typeof value !== "boolean")) { throw new Error("Invalid collectible extraction options."); }
    }
    return config.sources;
}


type Dependencies = {
    read: (url: string) => Promise<SourcePage>;
    previous?: () => Promise<CollectibleSourceReview | null>;
    catalog?: () => Promise<Array<CollectibleCategory>>;
    save?: (review: CollectibleSourceReview) => Promise<void>;
};

/** A checkpoint advances only after a confirmed released patch and a successful extraction/save. */
export async function reviewCollectibles(source: CollectibleSource, version: Version, now: Date, dependencies: Dependencies): Promise<{ review: CollectibleSourceReview; fetched: boolean }> {
    const released = version.releaseDate ? new Date(version.releaseDate) : null;
    if (!released || !Number.isFinite(released.getTime()) || released > now || !version.title.trim()) { throw new Error("Collectibles require a confirmed released patch."); }
    const patchKey = JSON.stringify([collectibleUrl(version.url) ?? version.title.trim(), released.toISOString().slice(0, 10)]);
    const previous = await dependencies.previous?.();
    if (previous && (previous.sourceId !== source.id || previous.gameId !== source.gameId || previous.sourceUrl !== source.url)) { throw new Error("Collectible checkpoint belongs to another source."); }
    const fetched = previous?.patchKey !== patchKey;
    const identity = (value: string) => collectibleUrl(value, source.preserveFragments);
    let items = previous?.items ?? [];
    if (fetched) {
        const page = await dependencies.read(source.url);
        const sections = (source.sectionHeadings ?? [source.sectionHeading]).map(heading => {
            const section = page.sections?.find(section => section.heading.trim().toLocaleLowerCase() === heading.trim().toLocaleLowerCase());
            if (!section) { throw new Error(`Collectible section '${heading}' was not found; checkpoint retained.`); }
            if (source.listOnly && !section.listLinks?.length) { throw new Error(`Collectible list '${heading}' was not captured; checkpoint retained.`); }
            return section;
        });
        const host = new URL(source.url).hostname;
        // A listing refresh does not establish introduced versions or replace previously captured metadata.
        const previousItems = new Map(items.map(item => [identity(item.url), item]));
        items = [...new Map(sections.flatMap(section => source.listOnly ? section.listLinks! : section.links).filter(link => identity(link.url) && link.text.trim() && new URL(link.url).hostname === host && new URL(link.url).pathname.startsWith("/wiki/") && !/^\/wiki\/(File|Image|Category|Template|Special):/i.test(decodeURIComponent(new URL(link.url).pathname)) && !new URL(link.url).searchParams.has("redlink") && new URL(link.url).searchParams.get("action") !== "edit" && collectibleUrl(link.url) !== collectibleUrl(source.url)).map(link => {
            const key = identity(link.url)!;
            return [key, { ...previousItems.get(key), id: previousItems.get(key)?.id ?? sourceId(EntityType.Collectible, createHash("sha256").update(`${source.gameId}/${key}`).digest("hex").slice(0, 24)), name: link.text.trim(), url: link.url, matched: false }];
        })).values()];
        if (!items.length) { throw new Error("No collectible entries recognized; checkpoint retained."); }
    }
    const known = new Set((await dependencies.catalog?.() ?? []).flatMap(category => category.collectibles.map(item => identity(item.url))).filter(Boolean));
    const review: CollectibleSourceReview = { sourceId: source.id, gameId: source.gameId, sourceUrl: source.url, description: source.description, patchKey, version,
        scannedAt: fetched ? now.toISOString() : previous!.scannedAt, comparedAt: now.toISOString(), category: source.category,
        items: items.map(item => ({ ...item, matched: known.has(identity(item.url)) })),
    };
    if (dependencies.catalog) { await dependencies.save?.(review); }
    return { review, fetched };
}

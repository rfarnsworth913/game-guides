import { EntityType, isValidId } from '@common/workspace/entity-id';
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import sharp from "sharp";
import type { GearSource } from "@lib/constants/gear-sources.constants";
import type { GearSourceItem } from "@lib/types/gear-source.type";

const hosts = new Set(["endfield.wiki.gg", "static.wikia.nocookie.net"]);
const maxBytes = 10 * 1024 * 1024;
export const defaultGearImagesPath = fileURLToPath(new URL("../../../guides-app/src/assets/", import.meta.url));

const nextRequest = new Map<string, number>();
const blockedUntil = new Map<string, number>();
async function imageResponse(url: URL, interval: number): Promise<Response> {
    for (let attempt = 0; ; attempt++) {
        const blocked = blockedUntil.get(url.hostname) ?? 0;
        if (blocked > Date.now()) { throw new Error(`Gear icon source rate limited until ${new Date(blocked).toISOString()}.`); }
        if (url.hostname === "endfield.wiki.gg") {
            const reserved = Math.max(Date.now(), nextRequest.get(url.hostname) ?? 0);
            nextRequest.set(url.hostname, reserved + interval);
            await delay(Math.max(0, reserved - Date.now()));
            if ((blockedUntil.get(url.hostname) ?? 0) > Date.now()) { throw new Error("Gear icon source rate limited; retry later."); }
        }
        let response: Response;
        try { response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(30000) }); }
        catch (error) {
            if (attempt >= 2) { throw error; }
            await delay(1000 * (attempt + 1));
            continue;
        }
        if (response.status === 429) {
            const header = response.headers.get("retry-after");
            const until = header && /^\d+$/.test(header) ? Date.now() + Number(header) * 1000 : header ? Date.parse(header) : NaN;
            blockedUntil.set(url.hostname, Math.max(Date.now() + 60000, Number.isFinite(until) ? until : 0));
            return response;
        }
        if (attempt < 2 && [500, 502, 503, 504].includes(response.status)) {
            await response.body?.cancel();
            await delay(1500 * (attempt + 1));
            continue;
        }
        return response;
    }
}

async function downloadIcon(source: {gameFolder:string}, url: string, item: {id:string;name:string}, root: string): Promise<string> {
    if (!/^[a-z0-9-]+$/.test(source.gameFolder)) { throw new Error("Invalid gear image path."); }
    const name = `${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 70) || "gear"}-${item.id}.webp`;
    const folder = resolve(root, source.gameFolder, "icons");
    const target = join(folder, name);
    try {
        const existing = await readFile(target);
        if ((await sharp(existing).metadata()).format === "webp") { return `${source.gameFolder}/icons/${name}`; }
    } catch { /* Download a missing or invalid cache entry. */ }
    let current = new URL(url);
    let response: Response | undefined;
    for (let redirect = 0; redirect < 4; redirect++) {
        if (current.protocol !== "https:" || current.port || current.username || current.password || !hosts.has(current.hostname)) { throw new Error("Untrusted gear image URL."); }
        response = await imageResponse(current, isValidId(EntityType.Material,item.id) ? 6000 : 1500);
        if (response.status >= 300 && response.status < 400) {
            const location = response.headers.get("location");
            await response.body?.cancel();
            if (!location) { throw new Error("Image redirect missing location."); }
            current = new URL(location, current);
            continue;
        }
        break;
    }
    if (!response?.ok || !response.body || !response.headers.get("content-type")?.startsWith("image/")) { throw new Error(`Gear icon download failed (HTTP ${response?.status ?? "unknown"}).`); }
    const chunks: Uint8Array[] = [];
    let length = 0;
    for await (const chunk of response.body) {
        length += chunk.byteLength;
        if (length > maxBytes) { throw new Error("Gear icon exceeds 10 MB."); }
        chunks.push(chunk);
    }
    const image = await sharp(Buffer.concat(chunks), { limitInputPixels: 16_000_000 }).webp().toBuffer();
    await mkdir(folder, { recursive: true });
    const temporary = join(folder, `${name}.${randomUUID()}.tmp`);
    await writeFile(temporary, image);
    await rename(temporary, target);
    return `${source.gameFolder}/icons/${name}`;
}

/** Controlled source hosts only; redirects cannot fetch internal hosts or write arbitrary paths. */
export async function downloadGearIcon(source: GearSource, url: string, item: GearSourceItem, root = process.env["PARSER_IMAGES_PATH"] ?? defaultGearImagesPath): Promise<string> {
    if (!isValidId(EntityType.Equipment, item.id) && !/^[a-f0-9]{24}$/.test(item.id)) { throw new Error("Invalid gear image path."); }
    return downloadIcon(source, url, item, root);
}

export function downloadMaterialIcon(url: string, item: {id:string; name:string}, root: string): Promise<string> {
    if (!isValidId(EntityType.Material, item.id)) { throw new Error("Invalid material image path."); }
    return downloadIcon({gameFolder:"arknights-endfield"}, url, item, root);
}

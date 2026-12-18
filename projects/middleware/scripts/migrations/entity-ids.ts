import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { BSON, type Document, type WithId } from "mongodb";
import { isValidId, EntityType as T } from "@common/workspace/entity-id";
import { sourceId } from "@common/workspace/source-id";
import { validProgressState } from "@common/player/player-progress";
import { toWorkspaceProgress } from "../../src/modules/progress/character-progress-document";
import { decodeEntries } from "../../src/modules/documents/game-document";
import { validCatalog } from "@common/workspace/workspace";
import { type StoredCharacter, type StoredRules, toWorkspaceCharacter } from "../../src/modules/documents/character-document";
import { createDatabaseClient } from "../../src/core/database/connection";
import { readConfig } from "../../src/config/environment";

type CatalogData = { content: { characters: Array<StoredCharacter> }; characterRules?: StoredRules };
type Game = WithId<CatalogData & { gameId: string; characterSchema?: number; _eventProgressAliases?: Record<string, Array<{ id: string }>> }>;
const config = readConfig();
const client = createDatabaseClient(config.uri);
const db = client.db(config.database);
const apply = process.argv.includes("--apply");
const reviews = new Map([["_gear_source_review", T.Equipment], ["_collectible_review", T.Collectible], ["_story_source_review", T.StoryItem]]);
const mappings: Map<string, Map<string, string>> = new Map();
const types: Record<string, T> = {
    characters: T.Character,
    skills: T.Skill,
    events: T.Event,
    eventDefinition: T.Event,
    inventory: T.Material,
    plans: T.Plan,
    teams: T.Team,
    subsections: T.StorySection,
    groups: T.ContentGroup,
    rows: T.ContentRow,
    mainQuest: T.ContentRow,
    headerTask: T.ContentRow,
    routes: T.Route,
    checklists: T.Checklist,
    entries: T.ChecklistEntry,
    categories: T.InventoryCategory,
    recipes: T.Recipe,
    collections: T.Collection,
    resources: T.Resource,
    equipmentInstances: T.Equipment,
};
/** Record one replacement per game, including repeated embedded definitions. */
function register (game: string, type: T, old: string) {
    if (!old || typeof old !== "string" || !type) { throw Error(`Unknown entity in ${game} ${old}`); }
    const map = mappings.get(game) ?? new Map<string, string>();
    mappings.set(game, map);
    if (isValidId(type, old)) { return; }
    const next = sourceId(type, old);
    if (map.has(old) && map.get(old) !== next) { throw Error(`Ambiguous identity ${old}`); }
    map.set(old, next);
}
/** Discover definitions before rewriting references, regardless of document order. */
function collect (game: string, value: unknown, field = "", parent = "") {
    if (Array.isArray(value)) { for (const item of value) { collect(game, item, field, parent); } return; }
    if (!value || typeof value !== "object") { return; }
    const obj = value as { id?: string; _id?: string };
    if (field === "category" && obj._id) { register(game, T.StoryCategory, obj._id); }
    if (obj.id) {
        const type = field === "achievements" ? parent === "achievements" ? T.Achievement : T.AchievementCategory : types[field];
        register(game, type, obj.id);
    }
    for (const [key, item] of Object.entries(obj)) { collect(game, item, key, field); }
}

// Only rewrite exact IDs, composite reference tokens and dictionary keys. Keep paths and prose intact.
/** Remap references without replacing matching substrings in free text. */
function rewrite (game: string, value: unknown, field = ""): unknown {
    const map = mappings.get(game);
    if (!map) { return value; }
    const token = (key: string) => map.get(key) ?? key.split(":").map(part => map.get(part) ?? part).join(":");
    if (typeof value === "string") {
        return (/^(?:_?id|members|category|storySection|target|requirements|linkedContent)$|Ids?$/).test(field) ? token(value) : value;
    }
    if (Array.isArray(value)) { return value.map(item => rewrite(game, item, field)); }
    if (!value || typeof value !== "object" || Object.getPrototypeOf(value) !== Object.prototype) { return value; }
    const result: Document = {};
    for (const [key, item] of Object.entries(value)) {
        const name = token(key);
        if (Object.hasOwn(result, name) || name === "__proto__") { throw Error(`Reference collision ${name}`); }
        result[name] = rewrite(game, item, key);
    }
    return result;
}

type Change = { suffix: string; before: WithId<Document>; after: WithId<Document> };
const changes: Array<Change> = [];
const encode = (value: unknown) => BSON.EJSON.stringify(value, { relaxed: false });
/** Stage changed documents and advance their optimistic concurrency revisions. */
function stage (suffix: string, before: WithId<Document>, fields: Document) {
    const after = { ...before, ...fields };
    if (encode(before) === encode(after)) { return; }
    const revision = suffix === "" ? "_revision" : "revision";
    if (typeof before[revision] === "number") { after[revision] = before[revision] + 1; }
    changes.push({ suffix, before, after });
}
const collection = (suffix: string) => db.collection(config.collection + suffix);
/** Replace a document only if its original snapshot still matches. */
async function save (suffix: string, before: WithId<Document>, after: WithId<Document>) {
    // Compare every original field, including nested content, on standalone MongoDB.
    const result = await collection(suffix).replaceOne({ _id: before._id, $expr: { $eq: ["$$ROOT", { $literal: before }] } }, after);
    if (result.matchedCount !== 1) { throw Error(`Concurrent modification in ${suffix}`); }
}
try {
    await client.connect();
    const games = await collection("").find<Game>({ gameId: { $exists: true } }).toArray();
    const progress = await collection("_player_progress").find<WithId<{ state: Record<string, unknown> }>>({}).toArray();
    const libraries = await collection("_game_libraries").find({}).toArray();
    // UUID-only history can be classified only with evidence of the original entity.
    const retiredEvents: Set<string> = new Set();
    for await (const backup of collection("_event_review_backup").find<{ original: { gameId: string; content?: { events: Array<{ id: string }> } } }>({ kind: "game" },
        { projection: { "original.gameId": 1, "original.content.events.id": 1 } })) {
        for (const event of backup.original.content?.events ?? []) {
            retiredEvents.add(`${backup.original.gameId}/${event.id}`);
        }
    }
    for (const doc of games) {
        const game = doc.gameId;
        collect(game, doc.content);
        collect(game, doc.characterRules?.settings?.inventory);
        for (const [id, aliases] of Object.entries(doc._eventProgressAliases ?? {})) {
            register(game, T.Event, id);
            for (const alias of aliases) { register(game, T.Event, alias.id); }
        }
    }
    for (const doc of progress) {
        for (const [key, state] of Object.entries(doc.state)) {
            const [game, id] = key.split("/");
            if ((/^(?:parsed-)?event-/).test(id) || retiredEvents.has(key)) { register(game, T.Event, id); }
            collect(game, state);
        }
    }
    for (const doc of libraries) {
        collect("library", doc["collections"], "collections");
        stage("_game_libraries", doc, rewrite("library", doc) as Document);
    }
    for (const [suffix, type] of reviews) {
        for (const doc of await collection(suffix).find<WithId<{ items: Array<{ id: string }>; gameId: string }>>({}).toArray()) {
            for (const item of doc.items) { register(doc.gameId, type, item.id); }
            stage(suffix, doc, { items: rewrite(doc.gameId, doc.items) });
        }
    }
    for (const [game, map] of mappings) {
        if (new Set(map.values()).size !== map.size) { throw Error(`ID collision in ${game}`); }
    }
    const targets = [...mappings.values()].flatMap(map => [...map.values()]);
    if (new Set(targets).size !== targets.length) { throw Error("Cross-game ID collision"); }
    for (const doc of games) {
        const game = doc.gameId;
        const fields: Document = {};
        for (const key of ["content", "characterRules", "_eventProgressAliases"] as const) {
            if (key in doc) { fields[key] = rewrite(game, doc[key]); }
        }
        const catalog = (data: CatalogData) => decodeEntries({
            ...data.content,
            characters: doc.characterSchema === 1 ? data.content.characters.map((character: StoredCharacter) => toWorkspaceCharacter(character, game, data.characterRules)) : data.content.characters
        }, game);
        const original = catalog(doc);
        const updated = catalog(fields as CatalogData);
        if (!validCatalog(updated, game)) { throw Error(`Catalog validation failed for ${game}`); }
        if (updated.length !== original.length || new Set(updated.map(x => x.id)).size !== original.length) { throw Error(`Invalid catalog ${game}`); }
        stage("", doc, fields);
    }
    for (const doc of progress) {
        const state: Document = {};
        for (const [key, item] of Object.entries(doc.state)) {
            const [game, id] = key.split("/");
            const next = `${game}/${mappings.get(game)?.get(id) ?? id}`;
            if (key !== `${game}/${id}` || Object.hasOwn(state, next)) { throw Error("Invalid progress key"); }
            state[next] = rewrite(game, item);
        }
        const ranks: Map<string, Array<string>> = new Map(games.map(g => [g.gameId, g.characterRules?.ascensionRanks?.map(r => r.id) ?? []]));
        if (!validProgressState(toWorkspaceProgress(state, ranks), null)) { throw Error("Invalid progress"); }
        stage("_player_progress", doc, { state });
    }
    const map = Object.fromEntries([...mappings].map(([game, ids]) => [game, Object.fromEntries(ids)]));
    console.log("Mapped IDs", Object.values(map).reduce((n, m) => n + Object.keys(m).length, 0), "documents", changes.length);
    if (changes.length) {
        const dir = join("backups", `entity-ids-${Date.now()}`);
        await mkdir(dir, { recursive: true });
        console.log(dir);
        await writeFile(join(dir, "mapping.json"), JSON.stringify(map, null, 2));
        const path = join(dir, "documents.ejson");
        await writeFile(path, encode(changes));
        if (await readFile(path, "utf8") !== encode(changes)) { throw Error("Backup verification failed"); }
        if (apply) {
            const written: Array<Change> = [];
            try {
                for (const change of changes) {
                    const { suffix, before, after } = change;
                    await save(suffix, before, after);
                    written.push(change);
                    if (encode(await collection(suffix).findOne({ _id: before._id })) !== encode(after)) { throw Error("Readback mismatch"); }
                }
            } catch (error) {
                for (const { suffix, before, after } of written.reverse()) { await save(suffix, after, before); }
                throw error;
            }
            console.log("Verified", written.length, "writes");
        }
    }
} finally { await client.close(); }

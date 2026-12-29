import { isDeepStrictEqual } from "node:util";
import { BSON, type Document } from "mongodb";
import { resolveCharacterReferences } from "@common/characters/character-story";
import { resolveEventReferences } from "@common/events/event-story";
import { eventStateFromHistory, validEventProgressAliases } from "@common/events/event-progress-migration";
import { sharedEventState } from "@common/events/event-progress";
import { linkedEventDisplayStates } from "@common/events/linked-events";
import { storyProgress } from "@common/dashboard/story-progress";
import { chainRelationships } from "@common/quests/content-relationships";
import { contentResolver } from "@common/quests/content-reference";
import { storyTemplateFor } from "@common/quests/story-guide";
import { projectSharedProgress } from "@common/quests/shared-progress";
import { fromCatalog } from "@common/workspace/workspace";
import type { CatalogEntry, Entry, PlayerState } from "@lib/types/workspace.type";
import { readConfig } from "../../src/config/environment";
import { createDatabaseClient } from "../../src/core/database/connection";
import { flatGameDocument } from "../../src/modules/documents/game-configuration-document";
import { type StoredCharacter, toWorkspaceCharacter } from "../../src/modules/documents/character-document";
import { decodeEntries } from "../../src/modules/documents/game-document";
import { validateStoryProgress } from "../../src/modules/documents/stories/story-progress.service";
import { type StoredState, toWorkspaceProgress } from "../../src/modules/progress/character-progress-document";

/** Require a scoped catalog before comparing progress. */
function gameId (doc: Document): string {
    const id: unknown = doc["gameId"];
    if (typeof id !== "string" || !id) { throw new Error("Missing game ID"); }
    return id;
}

// No repository startup, event rotation, database writes or player identifiers in output.
/** Decode the catalog without advancing event schedules. */
function catalog (doc: Document) {
    const flat = flatGameDocument(doc);
    if (flat["characterSchema"] === 1) {
        flat["characters"] = (flat["characters"] as Array<StoredCharacter>).map(item => toWorkspaceCharacter(item, gameId(doc), flat["characterRules"] as Parameters<typeof toWorkspaceCharacter>[2]));
    }
    return resolveEventReferences(resolveCharacterReferences(decodeEntries(flat, gameId(doc))));
}

/** Apply explicit defaults only to supported chain links on a private copy. */
function migrate (doc: Document, records: Array<CatalogEntry>) {
    const resolve = contentResolver(records.map(entry => fromCatalog(entry)), gameId(doc));
    const result = { resolved: 0, unresolved: 0, converted: 0, contextLinks: 0 };
    /** Resolve each stored link once before expanding placements. */
    function walk (value: unknown, field: string) {
        if (Array.isArray(value)) {
            for (const item of value) { walk(item, field); }
        } else if (value && typeof value === "object") {
            const item = value as Document;
            if (typeof item["targetId"] === "string") {
                const target = resolve(item["targetId"]);
                if (target.status !== "resolved") { result.unresolved++; } else {
                    result.resolved++;
                    if (field !== "chainRequirements") { result.contextLinks++; } else if (!item["relationship"]) {
                        item["relationship"] = item["type"] === "prerequisite" ? "prerequisite" : "reference";
                        result.converted++;
                    }
                }
            }
            for (const [key, child] of Object.entries(item)) { walk(child, key); }
        }
    }
    walk(doc["content"], "");
    return result;
}

/** Reconstruct player progress using the same history and weekly links as the workspace. */
function view (records: Array<CatalogEntry>, doc: Document, state: Record<string, PlayerState>) {
    const game = gameId(doc);
    const aliases = validEventProgressAliases(doc["_eventProgressAliases"]) ? doc["_eventProgressAliases"] : {};
    const events = linkedEventDisplayStates(records, new Map(records.filter(e => e.kind === "events").map((event) => {
        const current = eventStateFromHistory(event.eventDefinition, game, state, state[`${game}/${event.id}`], aliases);
        const placements = records.filter(e => e.eventId === event.id).flatMap(e => state[`${game}/${e.id}`] ?? []);
        return [event.id, sharedEventState(event, current, placements)];
    })));
    return projectSharedProgress(records.map(entry => fromCatalog(entry,
        events.get(entry.eventId ?? entry.id) ?? state[`${game}/${entry.id}`])));
}

/** Compare individual records as well as story totals. */
function completion (entries: Array<Entry>) {
    return {
        story: storyProgress(entries.filter(entry => entry.kind === "story")),
        records: entries.map(entry => [
            entry.kind, entry.id, entry.completed, entry.storyRowCompletion, entry.eventCycle, entry.quantity, entry.target
        ]),
    };
}

/** Count persisted relationships without counting projected copies. */
function explicitLinks (records: Array<CatalogEntry>) {
    return records.filter(entry => !entry.eventId && !entry.characterId)
        .flatMap(entry => storyTemplateFor(entry)?.groups ?? [])
        .flatMap(group => group.chainRequirements ?? [])
        .filter(item => item.relationship).length;
}

/** Test current row eligibility without allowing unchanged private history. */
function historical (entry: CatalogEntry, value: PlayerState, row: string, checked: boolean) {
    try {
        validateStoryProgress(entry, { ...value, storyRowCompletion: { [row]: checked } }, {});
        return false;
    } catch (error) {
        if (!(error instanceof Error) || error.message !== "Progress references unknown rows.") { throw error; }
        return true;
    }
}

const config = readConfig();
const client = createDatabaseClient(config.uri);
try {
    const db = client.db(config.database);
    const projection = { _id: 0, gameId: 1, content: 1, characterSchema: 1, characterRules: 1, _eventProgressAliases: 1 };
    const games = await db.collection(config.collection).find({ gameId: { $exists: true } }, { projection }).toArray();
    const states = (await db.collection<{ state: StoredState }>(`${config.collection}_player_progress`)
        .find({}, { projection: { _id: 0, state: 1 } }).toArray()).map(doc => toWorkspaceProgress(doc.state));
    const totals = {
        games: games.length,
        players: states.length,
        resolved: 0,
        unresolved: 0,
        converted: 0,
        contextLinks: 0,
        changedViews: 0,
        changedOnRepeat: 0,
        storyDone: 0,
        storyTotal: 0,
        eventsDone: 0,
        achievementsDone: 0,
        unmatchedKeys: 0,
        historicalRows: 0,
        checkedHistoricalRows: 0
    };
    const known: Map<string, CatalogEntry> = new Map();
    for (const original of games) {
        const game = gameId(original);
        const before = catalog(original);
        const copy = BSON.deserialize(BSON.serialize(original));
        const counts = migrate(copy, before);
        for (const key of Object.keys(counts) as Array<keyof typeof counts>) { totals[key] += counts[key]; }
        const stored = BSON.deserialize(BSON.serialize(copy));
        const after = catalog(stored);
        if (explicitLinks(after) - explicitLinks(before) !== counts.converted) {
            throw new Error("Converted relationship count changed during catalog decoding.");
        }
        chainRelationships(after.map(entry => fromCatalog(entry)), game);
        for (const entry of after) { known.set(`${game}/${entry.id}`, entry); }
        for (const state of states) {
            const prior = completion(view(before, original, state));
            const next = view(after, stored, state);
            if (!isDeepStrictEqual(prior, completion(next))) { totals.changedViews++; }
            totals.storyDone += prior.story.completed;
            totals.storyTotal += prior.story.total;
            totals.eventsDone += next.filter(e => e.kind === "events" && e.completed).length;
            totals.achievementsDone += next.filter(e => e.kind === "achievements" && e.completed).length;
        }
        migrate(stored, after);
        if (!isDeepStrictEqual(copy, stored)) { totals.changedOnRepeat++; }
        if (counts.resolved || counts.unresolved) { console.log(game, counts); }
    }
    for (const state of states) {
        for (const [key, value] of Object.entries(state)) {
            if (key.endsWith("/@teams")) { continue; }
            const entry = known.get(key);
            if (!entry) { totals.unmatchedKeys++; continue; }
            for (const [row, checked] of Object.entries(value.storyRowCompletion ?? {})) {
                if (!historical(entry, value, row, checked)) { continue; }
                totals.historicalRows++;
                if (checked) { totals.checkedHistoricalRows++; }
            }
        }
    }
    console.log(totals);
    if (!games.length || !states.length || totals.unresolved || totals.changedViews || totals.changedOnRepeat) {
        process.exitCode = 1;
    }
} finally {
    await client.close();
}

import {eventCatalogProjection, eventFromCatalog, validEventDefinition} from '@common/events/event-definition';
import type { Achievement, AchievementCategory } from '@lib/types/achievements.type';
import { requireAchievementDefinition, requireAchievementCategoryDefinition, parseAchievementCategories } from '@common/achievements/achievement-catalog';
import type { StoredGameDocument, StoredEvent, StoredStory } from './stored-document.types';
type Document = Record<string, unknown>;
type GameArrays = { story: StoredStory[]; achievements: AchievementCategory[]; events: StoredEvent[]; characters: CatalogEntry[]; inventory: CatalogEntry[]; plans: CatalogEntry[]; teams: CatalogEntry[] };
import { LEGACY_CATALOG_FIELDS } from "@lib/constants/workspace.constants";
import type { CatalogEntry } from "@lib/types/workspace.type";
import { validCatalog } from "@common/workspace/workspace";
import { decodeStory, encodeStory, mergeStory } from "./stories/story-document";

export const GAME_ARRAYS = [
    'achievements',
    'characters',
    'events',
    'inventory',
    'plans',
    'story',
    'teams',
] as const;
const OTHER_ARRAYS = GAME_ARRAYS.filter((field) => field !== 'achievements' && field !== 'story' && field !== 'events');

/** The HTTP adapter remains flat so browser progress keys and existing backups stay compatible. */
export function encodeEntries(entries: CatalogEntry[]): GameArrays {
    const result = {} as GameArrays;
    result['story'] = encodeStory(entries);
    result.events = entries.filter(entry => entry.kind === 'events').map(eventFromCatalog);
    for (const field of OTHER_ARRAYS) {
        result[field] = entries.filter((entry) => entry.kind === field);
    }
    result['achievements'] = entries
        .filter(entry => entry.kind === 'achievement-category').sort((a,b) => a.order - b.order)
        .map(category => ({
            ...requireAchievementCategoryDefinition(category), id: category.id, name: category.name,
            achievements: entries.filter(entry => entry.kind === 'achievements' && entry.category === category.id).sort((a,b) => a.order - b.order)
                .map(entry => ({ ...requireAchievementDefinition(entry), id: entry.id, name: entry.name })),
        }));
    return result;
}

function decodeAchievement(value: Achievement | AchievementCategory, game: string, order: number, category = ''): CatalogEntry {
    const base = { id: value.id, game, name: value.name, order, notes: '', category, rarity: 1, members: [], requirements: [], day: '' };
    if ('achievements' in value) {
        const {achievements: _children, ...definition} = value;
        return {...base, kind:'achievement-category', achievementCategory: definition};
    }
    return {...base, kind:'achievements', achievement:value};
}

export function decodeEntries(input: Document, game: string): CatalogEntry[] {
    const document = input as StoredGameDocument;
    const entries: CatalogEntry[] = OTHER_ARRAYS.flatMap((field) =>
        (document[field] ?? []).filter(
            (entry: Document) => entry['kind'] === field && typeof entry['id'] === 'string',
        ) as CatalogEntry[],
    );
    for (const [order, event] of (document.events ?? []).entries()) {
        if (validEventDefinition(event)) {entries.push(eventCatalogProjection(event, game, order) as CatalogEntry);}
    }
    entries.push(...decodeStory(document['story'] ?? [], game));
    for (const [index, category] of parseAchievementCategories(document['achievements'] ?? []).entries()) {
        entries.push(decodeAchievement(category, game, index));
        for (const [order, entry] of category.achievements.entries()) {
            entries.push(decodeAchievement(entry, game, order, category.id));
        }
    }
    return entries;
}

/** Keep parser records in the same root arrays, without converting them to editable UI records. */
export function mergeEntries(input: Document, entries: CatalogEntry[]): GameArrays {
    const document = input as StoredGameDocument;
    const arrays = encodeEntries(entries);
    arrays['story'] = mergeStory(document['story'] ?? [], entries);
    for (const field of OTHER_ARRAYS) {
        (arrays as Record<string, unknown>)[field] = [
            ...(document[field] ?? []).filter(
                (entry: Document) => !(entry['kind'] === field && typeof entry['id'] === 'string'),
            ),
            ...arrays[field],
        ];
    }
    return arrays;
}

export function migrateDocument(input: Document) {
    const document = input as StoredGameDocument;
    const catalog = document['catalog'];
    const arrays = {} as GameArrays;
    for (const field of GAME_ARRAYS) {(arrays as Record<string, unknown>)[field] = document[field] ?? [];}
    if (catalog) {
        const entries = Object.values(LEGACY_CATALOG_FIELDS).flatMap(
            (field) => catalog[field] ?? [],
        ) as CatalogEntry[];
        if (entries.length && !validCatalog(entries, entries[0].game)) {
            throw new Error(
                'Legacy catalog has invalid entries or references; original data was preserved.',
            );
        }
        const encoded = encodeEntries(entries);
        for (const field of GAME_ARRAYS) {
            // Root records predate the catalog and must not be overwritten by it.
            const existingIds = new Set(
                arrays[field].map((entry: Document) =>
                    String(entry['_id'] ?? entry['id'] ?? (entry['category'] as StoredStory['category'] | undefined)?._id),
                ),
            );
            (arrays as Record<string, unknown>)[field] = [
                ...arrays[field],
                ...encoded[field].filter(
                    (entry: Document) =>
                        !existingIds.has(
                            String(entry['_id'] ?? entry['id'] ?? (entry['category'] as StoredStory['category'] | undefined)?._id),
                        ),
                ),
            ];
        }
    }
    const legacyStory = arrays['story'].find((entry: Document) => entry['kind'] === 'story');
    if (legacyStory) {
        arrays['story'] = mergeStory(
            arrays['story'],
            decodeStory(arrays['story'], legacyStory.game ?? ''),
        );
    }
    arrays['achievements'] = parseAchievementCategories(arrays['achievements']);
    return {
        ...arrays,
        version: { title: '', releaseDate: '', url: '', ...document['version'] },
        _schemaVersion: 2,
        _revision: Number(catalog?.revision ?? document['_revision'] ?? 0),
    };
}

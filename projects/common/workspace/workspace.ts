import { validAchievement, validAchievementCategory } from '@common/achievements/achievements';
import { normalizeAchievementEntry, validLegacyAchievementFields } from '@common/achievements/legacy-achievements';
import { validEventSchedule } from '@common/events/event-dates';
import { validPatchOverview, validRowCompletion } from '@common/quests/story-template';
import {validInventoryMetadata} from '@common/inventory/inventory-config';
import { isStoryDivider, storyRowDone, storyTemplateFor } from '@common/quests/story-guide';
import { hasGroupTracking, storyTemplateProgress } from '@common/quests/story-group-progress';
import { validCharacterCollection, validCharacterDefinition, validCharacterRules } from '@common/characters/characters';
import type { Entry, PlayerState, CatalogEntry } from '@lib/types/workspace.type';
import { GAMES } from '@lib/constants/workspace.constants';
import { REMOVABLE_STORY_FIELDS } from '@lib/constants/story-preservation.constants';
import { validGameId } from '@common/workspace/game-overview';
import {validEquipmentDefinition, validEquipmentInstances} from '@common/characters/character-equipment';

/** Give legacy guide steps a stable parent without changing their player progress keys. */
export function migrateStory(entries: Entry[]): Entry[] {
    const result = entries.map((entry) => ({ ...entry }));
    for (const entry of result.filter(
        (value) => value.kind === 'story' && value.storySection === globalThis.undefined,
    )) {
        const id = `story-category:${entry.game}:general`;
        if (!result.some((value) => value.id === id)) {
            result.push({
                id,
                game: entry.game,
                kind: 'story-category',
                name: 'General',
                icon: '',
                order: 0,
                notes: '',
                category: '',
                rarity: 1,
                members: [],
                requirements: [],
                day: '',
                completed: false,
                quantity: 0,
                target: 0,
            });
        }
        entry.storySection = id;
    }
    return result;
}

export function validEntries(value: unknown, gameIds: readonly string[] | null = GAMES.map(game => game.id)): value is Entry[] {
    return (
        Array.isArray(value) &&
        value.length <= 20000 &&
        value.every(
            (e: Entry) =>
                e &&
                typeof e.id === 'string' &&
                validGameId(e.game) && (gameIds === null || gameIds.includes(e.game)) &&
                [
                    'inventory',
                    'characters',
                    'teams',
                    'plans',
                    'story',
                    'events',
                    'achievements',
                    'achievement-category',
                    'story-category',
                ].includes(e.kind) &&
                typeof e.name === 'string' &&
                typeof e.notes === 'string' &&
                typeof e.category === 'string' &&
                typeof e.day === 'string' &&
                typeof e.completed === 'boolean' &&
                (e.region === globalThis.undefined || (e.kind === 'inventory' && typeof e.region === 'string' && e.region.length <= 160)) &&
                (e.maxStack === globalThis.undefined || (e.kind === 'inventory' && Number.isSafeInteger(e.maxStack) && e.maxStack >= 1 && e.maxStack <= 1e9)) &&
                (e.inventoryMetadata === globalThis.undefined || (e.kind === 'inventory' && validInventoryMetadata(e.inventoryMetadata))) &&
                (e.kind !== 'inventory' || (Number.isSafeInteger(e.quantity) && e.quantity <= (e.maxStack ?? 1e9))) &&
                [e.startDate, e.endDate, e.eventType].every((field) => typeof field === 'undefined' || (typeof field === 'string' && field.length <= 160)) &&
                (e.achievement === globalThis.undefined || e.kind === 'achievements' && validAchievement(e.achievement) && e.achievement.id === e.id && e.achievement.name === e.name) &&
                (e.achievementCategory === globalThis.undefined || e.kind === 'achievement-category' && validAchievementCategory({...e.achievementCategory, achievements: []}) && e.achievementCategory.id === e.id && e.achievementCategory.name === e.name) &&
                validLegacyAchievementFields(e) &&
                validPatchOverview(e.patchOverview) &&
                validPatchOverview(e.mainStory) &&
                validPatchOverview(e.sideStories) &&
                validPatchOverview(e.eventStory) &&
                validPatchOverview(e.worldQuests) &&
                validPatchOverview(e.lore) &&
                validPatchOverview(e.characterInformation) &&
                (e.storyContent === globalThis.undefined || (e.kind === 'story' && validPatchOverview(e.storyContent))) &&
                (e.removedPreservedFields === globalThis.undefined || (e.kind === 'story' && Array.isArray(e.removedPreservedFields) && e.removedPreservedFields.length <= REMOVABLE_STORY_FIELDS.length && new Set(e.removedPreservedFields).size === e.removedPreservedFields.length && e.removedPreservedFields.every(field => typeof field === 'string' && REMOVABLE_STORY_FIELDS.includes(field)))) &&
                (e.characterId === globalThis.undefined || (e.kind === 'story' && typeof e.characterId === 'string' && !!e.characterId)) &&
                (e.eventId === globalThis.undefined || (e.kind === 'story' && typeof e.eventId === 'string' && !!e.eventId)) &&
                !(e.characterId && e.eventId) &&
                validRowCompletion(e.storyRowCompletion) &&
                (e.characterDefinition === globalThis.undefined || (e.kind === 'characters' && Number.isSafeInteger(e.rarity) && e.rarity >= 1 && e.rarity <= 20 && validCharacterDefinition(e.characterDefinition))) &&
                (e.characterCollection === globalThis.undefined || (e.kind === 'characters' && validCharacterCollection(e.characterCollection))) &&
                (e.equipmentDefinition === globalThis.undefined || (e.kind === 'inventory' && validEquipmentDefinition(e.equipmentDefinition))) &&
                (e.equipmentInstances === globalThis.undefined || (e.kind === 'inventory' && validEquipmentInstances(e.equipmentInstances))) &&
                [
                    e.icon,
                    e.sectionImageUrl,
                    e.wikiUrl,
                    e.description,
                    e.storySection,
                ].every((v) => typeof v === 'undefined' || typeof v === 'string') &&
                [e.quantity, e.target, e.rarity, e.order].every(
                    (n) => Number.isFinite(n) && n >= 0,
                ) &&
                Array.isArray(e.members) &&
                e.members.every((m) => typeof m === 'string') &&
                Array.isArray(e.requirements) &&
                e.requirements.every(
                    (r) =>
                        r &&
                        typeof r.item === 'string' &&
                        Number.isFinite(r.amount) &&
                        r.amount > 0,
                ),
        ) &&
        new Set(value.map((e: Entry) => e.id)).size === value.length
    );
}


/** Legacy combined editor projection; shared persistence must use catalog/player contracts separately. */
export function fromCatalog(entry: CatalogEntry, player?: PlayerState): Entry {
    const template = storyTemplateFor(entry);
    const sharedEvent = entry.kind === 'events' || (entry.kind === 'story' && !!entry.eventId);
    const quests = template?.rows.filter((row) => (!row.rowType || row.rowType === 'quest') && (!sharedEvent || !row.optional));
    const groupProgress = hasGroupTracking(template) ? storyTemplateProgress({ ...entry, ...player } as Entry, template).progression : null;
    return {
        ...entry,
        completed:
            isStoryDivider(entry) ? false : groupProgress ? groupProgress.total > 0 && groupProgress.completed === groupProgress.total : sharedEvent && !quests?.length ? player?.completed ?? false : (entry.kind === 'story' || sharedEvent) && template
                ? quests!.length > 0 &&
                  quests!.every(
                      (row) => storyRowDone({ ...entry, ...player } as Entry, row),
                  )
                : player?.completed ?? false,
        quantity: player?.quantity ?? 0,
        target: player?.target ?? 90,
        ...(player?.storyRowCompletion ? { storyRowCompletion: player.storyRowCompletion } : {}),
        ...(player?.characterCollection ? { characterCollection: player.characterCollection } : {}),
        ...(player?.equipmentInstances ? {equipmentInstances:player.equipmentInstances} : {}),
    };
}
/** Whitelist catalog fields to keep player state and arbitrary imported properties out of shared content. */
export function toCatalog(entry: Entry): CatalogEntry {
    entry = normalizeAchievementEntry(entry);
    return {
        id: entry.id,
        game: entry.game,
        kind: entry.kind,
        name: entry.name,
        notes: entry.notes,
        category: entry.category,
        rarity: entry.rarity,
        members: entry.members,
        requirements: entry.requirements,
        order: entry.order,
        day: entry.day,
        ...(entry.achievement ? { achievement: entry.achievement } : {}),
        ...(entry.achievementCategory ? { achievementCategory: entry.achievementCategory } : {}),
        ...(entry.region !== globalThis.undefined ? { region: entry.region } : {}),
        ...(entry.maxStack !== globalThis.undefined ? { maxStack: entry.maxStack } : {}),
        ...(entry.inventoryMetadata !== globalThis.undefined ? { inventoryMetadata: entry.inventoryMetadata } : {}),
        ...(entry.startDate !== globalThis.undefined ? { startDate: entry.startDate } : {}),
        ...(entry.endDate !== globalThis.undefined ? { endDate: entry.endDate } : {}),
        ...(entry.eventType !== globalThis.undefined ? { eventType: entry.eventType } : {}),
        ...(entry.eventSchedule ? { eventSchedule: entry.eventSchedule } : {}),
        ...(entry.characterDefinition !== globalThis.undefined ? { characterDefinition: entry.characterDefinition } : {}),
        ...(entry.equipmentDefinition !== globalThis.undefined ? {equipmentDefinition:entry.equipmentDefinition} : {}),
        ...(entry.characterInformation !== globalThis.undefined && !(entry.kind === 'story' && entry.characterId) ? { characterInformation: entry.characterInformation } : {}),
        ...(entry.characterId !== globalThis.undefined ? { characterId: entry.characterId } : {}),
        ...(entry.storyContent !== globalThis.undefined && !entry.characterId && !entry.eventId ? { storyContent: entry.storyContent } : {}),
        ...(entry.removedPreservedFields !== globalThis.undefined ? { removedPreservedFields: entry.removedPreservedFields } : {}),
        ...(entry.eventId !== globalThis.undefined ? { eventId: entry.eventId } : {}),
        ...(entry.lore !== globalThis.undefined ? { lore: entry.lore } : {}),
        ...(entry.worldQuests !== globalThis.undefined ? { worldQuests: entry.worldQuests } : {}),
        ...(entry.eventStory !== globalThis.undefined && !(entry.kind === 'story' && entry.eventId) ? { eventStory: entry.eventStory } : {}),
        ...(entry.sideStories !== globalThis.undefined ? { sideStories: entry.sideStories } : {}),
        ...(entry.mainStory !== globalThis.undefined ? { mainStory: entry.mainStory } : {}),
        ...(entry.patchOverview !== globalThis.undefined ? { patchOverview: entry.patchOverview } : {}),
        ...(entry.storySection !== globalThis.undefined ? { storySection: entry.storySection } : {}),
        ...(entry.icon !== globalThis.undefined ? { icon: entry.icon } : {}),
        ...(entry.sectionImageUrl !== globalThis.undefined ? { sectionImageUrl: entry.sectionImageUrl } : {}),
        ...(entry.wikiUrl !== globalThis.undefined ? { wikiUrl: entry.wikiUrl } : {}),
        ...(entry.description !== globalThis.undefined ? { description: entry.description } : {}),
    } as CatalogEntry; // Legacy adapter preserves stored fields; new callers use discriminated contracts.
}
export function validCatalog(value: unknown, game: string): value is CatalogEntry[] {
    if (!Array.isArray(value)) {
        return false;
    }
    const allowed = new Set([
        'achievement', 'achievementCategory',
        'id',
        'game',
        'kind',
        'name',
        'notes',
        'category',
        'rarity',
        'members',
        'requirements',
        'order',
        'day',
        'region',
        'maxStack',
        'inventoryMetadata',
        'startDate',
        'endDate',
        'eventType',
        'eventSchedule',
        'icon',
        'sectionImageUrl',
        'wikiUrl',
        'reward',
        'rewardIcon',
        'description',
        'requirementText',
        'storySection',
        'patchOverview',
        'mainStory',
        'sideStories',
        'eventStory',
        'worldQuests',
        'lore',
        'characterInformation',
        'characterId',
        'storyContent',
        'removedPreservedFields',
        'eventId',
        'characterDefinition',
        'equipmentDefinition',
    ]);
    if (
        !value.every(
            (entry: unknown) =>
                entry !== null &&
                typeof entry === 'object' &&
                Object.keys(entry).every((key) => allowed.has(key)),
        )
    ) {
        return false;
    }
    if (!value.every((entry: unknown) => !!entry && typeof entry === 'object' && (!('eventSchedule' in entry) || validEventSchedule(entry.eventSchedule)))) {return false;}
    const entries = (value as CatalogEntry[]).map((e) => fromCatalog(e));
    if (entries.some((entry) => !Number.isSafeInteger(entry.order))) {
        return false;
    }
    if (!validGameId(game) || !validEntries(entries, [game]) || entries.some((e) => e.game !== game || !e.id || (!isStoryDivider(e) && !e.name.trim()))) {
        return false;
    }
    const ids = new Map(entries.map((e) => [e.id, e]));
    return entries.every(
        (e) =>
            (e.kind !== 'achievements' || ids.get(e.category)?.kind === 'achievement-category') &&
            (e.kind !== 'story' ||
                e.storySection === globalThis.undefined ||
                ids.get(e.storySection)?.kind === 'story-category') &&
            (!e.characterId || (ids.get(e.characterId)?.kind === 'characters' && ids.get(e.characterId)?.game === e.game && !e.characterInformation)) &&
            (!e.eventId || (ids.get(e.eventId)?.kind === 'events' && ids.get(e.eventId)?.game === e.game && !e.eventStory)) &&
            e.members.every((id) => ids.get(id)?.kind === 'characters') &&
            (e.characterDefinition?.recipes ?? []).every(recipe => recipe.materials.every(cost => ids.get(cost.item)?.kind === 'inventory')) &&
            (e.characterDefinition?.resources ?? []).every(resource => resource.sourceType !== 'internal' || (ids.get(resource.contentId!)?.kind === 'story' && ids.get(resource.contentId!)?.game === e.game)) &&
            (e.characterDefinition?.progressionOverrides ?? []).every(track => (track.upgradeCosts ?? []).every(cost => cost.materials.every(material => ids.get(material.itemId)?.kind === 'inventory'))) &&
            (e.equipmentDefinition?.progressionTracks ?? []).every(track => (track.upgradeCosts ?? []).every(cost => cost.materials.every(material => ids.get(material.itemId)?.kind === 'inventory'))) &&
            e.requirements.every((r) => ids.get(r.item)?.kind === 'inventory'),
    );
}
/** Legacy compatibility: preserve earlier standalone achievements by placing them into categories. */
export function migrateAchievements(entries: Entry[]): Entry[] {
    const result = entries.map((e) => ({ ...e }));
    for (const achievement of result.filter((e) => e.kind === 'achievements')) {
        if (
            result.some(
                (e) =>
                    e.kind === 'achievement-category' &&
                    e.id === achievement.category &&
                    e.game === achievement.game,
            )
        ) {
            continue;
        }
        const title =
            achievement.category && achievement.category !== 'Materials'
                ? achievement.category
                : 'General';
        const id = `achievement-category:${achievement.game}:${encodeURIComponent(title)}`;
        if (!result.some((e) => e.id === id)) {
            result.push({
                ...achievement,
                id,
                kind: 'achievement-category',
                name: title,
                icon: '\u2606',
                wikiUrl: '',
                notes: '',
                category: '',
                completed: false,
                members: [],
                requirements: [],
            });
        }
        achievement.category = id;
    }
    return result.map(normalizeAchievementEntry);
}
export function parseBackup(raw: string, gameIds: readonly string[] | null = GAMES.map(game => game.id)): Entry[] {
    const data: unknown = JSON.parse(raw);
    if (
        !data ||
        typeof data !== 'object' ||
        !('version' in data) ||
        data.version !== 1 ||
        !('entries' in data) ||
        !validEntries(data.entries, gameIds) ||
        ('characterRules' in data && (!data.characterRules || typeof data.characterRules !== 'object' || Array.isArray(data.characterRules) ||
            !Object.entries(data.characterRules).every(([game, rules]) => validGameId(game) && (gameIds === null || gameIds.includes(game)) && validCharacterRules(rules))))
    ) {
        throw new Error('Invalid workspace backup');
    }
    return migrateStory(migrateAchievements(data.entries));
}

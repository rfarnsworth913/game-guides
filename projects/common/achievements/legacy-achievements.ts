/**
 * Canonical shared definitions use array order. Flat workspace projections exist only for
 * existing account progress, backup import and reorder APIs; no player completion is stored here.
 * Migration: npm run middleware:achievements -- --plan (read-only), then --apply.
 * Original game documents are retained in <collection>_schema_v1_backup with migration
 * achievement-definitions-v1. Restore only the original achievement array under a revision
 * check when rolling back; do not replace unrelated content or personal progress.
 * Legacy notes are intentionally discarded; missing version becomes "0", missing URL "".
 */
import type { Achievement, AchievementCategory, AchievementReward } from '@lib/types/achievements.type';
import { AchievementType } from '@lib/enums/achievements.enum';
import type { LegacyAchievementFields } from '@lib/types/legacy-achievements.type';
import { validAchievement, validAchievementCategory } from './achievements';
import type { Entry } from '@lib/types/workspace.type';

const text = (value: unknown): string => typeof value === 'string' ? value : '';
const record = (value: unknown): Record<string, unknown> => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {throw new Error('Invalid achievement record.');}
    return value as Record<string, unknown>;
};
function identity(value: Record<string, unknown>): string {
    const id = value['id'] ?? value['_id'];
    if (typeof id !== 'string' || !id.trim()) {throw new Error('Achievement migration requires an existing ID.');}
    return id;
}
function rewards(value: Record<string, unknown>): AchievementReward[] | undefined {
    if (value['rewards'] !== globalThis.undefined) {
        if (!Array.isArray(value['rewards'])) {throw new Error('Invalid achievement rewards.');}
        return value['rewards'].map(item => {
            const reward = record(item);
            return { name: text(reward['name']), ...(reward['amount'] !== globalThis.undefined ? { amount: reward['amount'] as number } : {}), ...(reward['icon'] ? {icon: text(reward['icon'])} : {}) };
        });
    }
    return text(value['reward']) ? [{ name: text(value['reward']) }] : globalThis.undefined;
}
export function normalizeAchievement(input: unknown): Achievement {
    const value = record(input);
    const conditions = value['requirements'];
    if (conditions !== globalThis.undefined && typeof conditions !== 'string' && (!Array.isArray(conditions) || !conditions.every(item => typeof item === 'string'))) {throw new Error('Invalid achievement requirements.');}
    const result: Achievement = {
        id: identity(value), name: text(value['name'] ?? value['title']), description: text(value['description']), url: text(value['url']),
        requirements: Array.isArray(conditions) ? [...conditions] as string[] : text(conditions) ? [text(conditions)] : [],
        hidden: value['hidden'] === globalThis.undefined ? false : value['hidden'] as boolean,
        type: value['type'] === globalThis.undefined ? AchievementType.Other : value['type'] as AchievementType,
        version: value['version'] === globalThis.undefined || value['version'] === null || value['version'] === '' ? '0' : text(value['version']) || (typeof value['version'] === 'number' ? String(value['version']) : ''),
        ...(rewards(value) ? { rewards: rewards(value) } : {}),
    };
    if (!validAchievement(result)) {throw new Error(`Invalid achievement ${identity(value)}; original data preserved.`);}
    return result;
}
function ordered(values: unknown[]): unknown[] {
    return values.map((item, index) => {
        const order = record(item)['order'];
        if (order !== globalThis.undefined && !Number.isSafeInteger(Number(order))) {throw new Error('Achievement order must be an integer; original data preserved.');}
        return {item, index, order};
    }).sort((a, b) => {
        return Number(a.order ?? a.index) - Number(b.order ?? b.index) || a.index - b.index;
    }).map(value => value.item);
}
export function normalizeAchievementCategories(input: unknown): AchievementCategory[] {
    if (!Array.isArray(input)) {throw new Error('Invalid achievement categories.');}
    const ids = new Set<string>();
    const result = ordered(input).map(item => {
        const value = record(item);
        if (!Array.isArray(value['achievements'])) {throw new Error('Invalid category achievements.');}
        const category: AchievementCategory = {
            id: identity(value), name: text(value['name'] ?? value['title']), icon: text(value['icon']), url: text(value['url']), description: text(value['description']),
            ...(rewards(value) ? { rewards: rewards(value) } : {}), achievements: ordered(value['achievements']).map(normalizeAchievement),
        };
        if (!validAchievementCategory(category)) {throw new Error(`Invalid achievement category ${identity(value)}; original data preserved.`);}
        for (const entry of [category, ...category.achievements]) {if (ids.has(entry.id)) {throw new Error('Duplicate achievement ID; original data preserved.');} ids.add(entry.id);}
        return category;
    });
    return result;
}
/** Transitional flat workspace projection; domain records and personal completion remain separate. */
export function achievementDefinition(entry: Pick<Entry, 'id' | 'name' | 'description' | 'wikiUrl' | 'achievement'> & LegacyAchievementFields): Achievement {
    return entry.achievement ?? normalizeAchievement({id: entry.id, name: entry.name, description: entry.description ?? '', url: entry.wikiUrl ?? '', reward: entry.reward, requirements: entry.requirementText ?? ''});
}
export function achievementCategoryDefinition(entry: Pick<Entry, 'id' | 'name' | 'description' | 'icon' | 'wikiUrl' | 'achievementCategory'> & LegacyAchievementFields): Omit<AchievementCategory, 'achievements'> {
    if (entry.achievementCategory) {return entry.achievementCategory;}
    const [category] = normalizeAchievementCategories([{id:entry.id, name:entry.name, description:entry.description ?? '', icon:entry.icon ?? '', url:entry.wikiUrl ?? '', reward:entry.reward, achievements:[]}]);
    const {achievements: _children, ...definition} = category;
    return definition;
}

/** Upgrade legacy flat imports without changing IDs, categories, ordering or personal progress. */
export function normalizeAchievementEntry(input: Entry & LegacyAchievementFields): Entry {
    if (!['achievements', 'achievement-category'].includes(input.kind)) {return input;}
    const entry = {...input, notes:''};
    if (entry.kind === 'achievements') {entry.achievement = {...achievementDefinition(entry), id:entry.id, name:entry.name}; delete entry.achievementCategory;}
    else {entry.achievementCategory = {...achievementCategoryDefinition(entry), id:entry.id, name:entry.name}; delete entry.achievement;}
    for (const key of ['reward', 'rewardIcon', 'wikiUrl', 'requirementText', 'description', 'icon'] as const) {Reflect.deleteProperty(entry,key);}
    return entry;
}

/** Validate legacy metadata at import boundaries; current definitions have their own validators. */
export function validLegacyAchievementFields(input: object): boolean {
    const legacy = input as LegacyAchievementFields;
    return [legacy.reward, legacy.rewardIcon, legacy.requirementText].every(value => value === globalThis.undefined || typeof value === 'string');
}

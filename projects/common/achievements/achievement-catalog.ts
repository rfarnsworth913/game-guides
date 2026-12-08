import type { Achievement, AchievementCategory } from "@lib/types/achievements.type";
import type { Entry } from "@lib/types/workspace.type";

import { isValidAchievement, isValidAchievementCategory } from "./achievements";


















/** Validate and clone stored categories; throw for invalid data or duplicate IDs without changing fields or order. */
export function parseAchievementCategories(input: unknown): AchievementCategory[] {
    if (!Array.isArray(input) || !input.every(isValidAchievementCategory)) {
        throw new Error('Invalid achievement data. Only current AchievementCategory definitions are supported; convert older data separately before importing.');
    }
    const ids = input.flatMap(category => [category.id, ...category.achievements.map(achievement => achievement.id)]);
    if (new Set(ids).size !== ids.length) { throw new Error('Duplicate achievement ID; original data preserved.'); }
    return structuredClone(input);
}

/** Require a definition, throwing if absent. Drafts may be unfinished; final validation happens at save boundaries. */
export function requireAchievementDefinition(entry: Pick<Entry, 'achievement'>): Achievement {
    if (!entry.achievement) { throw new Error('Missing current achievement definition. Older achievement formats are not supported.'); }
    return entry.achievement;
}

/** Require a category definition, throwing if absent. Does not validate unfinished editor drafts. */
export function requireAchievementCategoryDefinition(entry: Pick<Entry, 'achievementCategory'>): Omit<AchievementCategory, 'achievements'> {
    if (!entry.achievementCategory) { throw new Error('Missing current achievement category definition. Older achievement formats are not supported.'); }
    return entry.achievementCategory;
}

/** Canonical definitions are mandatory for achievement wire entries. No flat-field fallbacks. */
export function isValidAchievementEntry(input: unknown): boolean {
    if (!input || typeof input !== 'object' || !('kind' in input)) { return false; }
    const entry: { kind: unknown; achievement?: unknown; achievementCategory?: unknown; id?: unknown; name?: unknown } = input;
    if (['reward', 'rewardIcon', 'requirementText'].some(field => field in entry)) { return false; }
    if (entry.kind === 'achievements') {
        return !entry.achievementCategory && isValidAchievement(entry.achievement) && entry.achievement.id === entry.id && entry.achievement.name === entry.name;
    }
    if (entry.kind === 'achievement-category') {
        return !entry.achievement && !!entry.achievementCategory && typeof entry.achievementCategory === 'object' && 'id' in entry.achievementCategory && 'name' in entry.achievementCategory && !('achievements' in entry.achievementCategory) &&
            isValidAchievementCategory({ ...entry.achievementCategory, achievements: [] }) && entry.achievementCategory.id === entry.id && entry.achievementCategory.name === entry.name;
    }
    return entry.achievement === globalThis.undefined && entry.achievementCategory === globalThis.undefined;
}

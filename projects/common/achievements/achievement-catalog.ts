import type { Achievement, AchievementCategory } from "@lib/types/achievements.type";
import type { Entry } from "@lib/types/workspace.type";

import { isValidAchievement, isValidAchievementCategory } from "./achievements";


/** Validate and clone stored categories; throw for invalid data or duplicate IDs without changing fields or order. */
export function parseAchievementCategories (input: unknown): Array<AchievementCategory> {
    if (!Array.isArray(input)) {
        throw new Error("Invalid achievement data: expected an array of achievement categories.");
    }

    const categories: Array<AchievementCategory> = [];
    const ids: Set<string> = new Set();

    for (const [index, category] of (input as Array<unknown>).entries()) {
        if (!isValidAchievementCategory(category)) {
            throw new Error(`Invalid achievement category at index ${index}. Only current AchievementCategory definitions are supported; convert older data separately before importing.`);
        }
        for (const id of [category.id, ...category.achievements.map(achievement => achievement.id)]) {
            if (ids.has(id)) {
                throw new Error(`Duplicate achievement ID "${id}" in category at index ${index}; original data preserved.`);
            }
            ids.add(id);
        }
        categories.push(category);
    }

    return structuredClone(categories);
}

/** Require a definition, throwing if absent. Drafts may be unfinished; final validation happens at save boundaries. */
export function requireAchievementDefinition (entry: Pick<Entry, "achievement">): Achievement {
    if (!entry.achievement) {
        throw new Error("Missing current achievement definition. Older achievement formats are not supported.");
    }

    return entry.achievement;
}

/** Require a category definition, throwing if absent. Does not validate unfinished editor drafts. */
export function requireAchievementCategoryDefinition (entry: Pick<Entry, "achievementCategory">): Omit<AchievementCategory, "achievements"> {
    if (!entry.achievementCategory) {
        throw new Error("Missing current achievement category definition. Older achievement formats are not supported.");
    }

    return entry.achievementCategory;
}

/** Validate only achievement-related fields, not the full entry. Other kinds pass only without achievement definitions. */
export function isValidAchievementEntry (input: unknown): boolean {
    if (!input || typeof input !== "object" || !("kind" in input)) {
        return false;
    }

    const entry: { kind: unknown; achievement?: unknown; achievementCategory?: unknown; id?: unknown; name?: unknown } = input;

    if (["reward", "rewardIcon", "requirementText"].some(field => field in entry)) {
        return false;
    }

    if (entry.kind === "achievements") {
        return entry.achievementCategory === globalThis.undefined
            && isValidAchievement(entry.achievement)
            && entry.achievement.id === entry.id
            && entry.achievement.name === entry.name;
    }

    if (entry.kind === "achievement-category") {
        return entry.achievement === globalThis.undefined
            && !!entry.achievementCategory
            && typeof entry.achievementCategory === "object"
            && "id" in entry.achievementCategory
            && "name" in entry.achievementCategory
            && !("achievements" in entry.achievementCategory)
            && isValidAchievementCategory({ ...entry.achievementCategory, achievements: [] })
            && entry.achievementCategory.id === entry.id && entry.achievementCategory.name === entry.name;
    }

    return entry.achievement === globalThis.undefined && entry.achievementCategory === globalThis.undefined;
}

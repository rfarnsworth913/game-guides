import { AchievementType } from "@lib/enums/achievements.enum";
import type { Achievement, AchievementCategory } from "@lib/types/achievements.type";


export const ACHIEVEMENT_TYPES: ReadonlyArray<AchievementType> = Object.values(AchievementType);


// Helper Functions -----------------------------------------------------------

/** Empty URLs are allowed; nonempty URLs must use HTTP or HTTPS. */
function isValidOptionalHttpUrl (value: unknown): boolean {
    if (value === "") {
        return true;
    }

    if (typeof value !== "string" || value.length > 2048) {
        return false;
    }

    try {
        return ["http:", "https:"].includes(new URL(value).protocol);
    } catch {
        return false;
    }
}

/** Rewards may be omitted; supplied rewards require names and finite, nonnegative amounts. */
function isValidAchievementRewards (value: unknown): boolean {
    return value === globalThis.undefined || Array.isArray(value) && value.length <= 100 && value.every((item: unknown) => {
        if (!item || typeof item !== "object" || Array.isArray(item)) {
            return false;
        }

        const reward = item as Record<string, unknown>;
        return Object.keys(reward).every(key => ["name", "amount", "icon"].includes(key))
            && typeof reward["name"] === "string"
            && !!reward["name"].trim()
            && reward["name"].length <= 5000
            && (reward["amount"] === globalThis.undefined || typeof reward["amount"] === "number" && Number.isFinite(reward["amount"]) && reward["amount"] >= 0)
            && (reward["icon"] === globalThis.undefined || typeof reward["icon"] === "string");
    });
}

/** Validate fields shared by achievements and their categories. */
function hasValidAchievementBaseFields (value: Record<string, unknown>): boolean {
    return typeof value["id"] === "string"
        && !!value["id"].trim()
        && typeof value["name"] === "string"
        && !!value["name"].trim()
        && value["name"].length <= 500
        && typeof value["description"] === "string"
        && value["description"].length <= 10000
        && (value["icon"] === globalThis.undefined || typeof value["icon"] === "string")
        && isValidOptionalHttpUrl(value["url"])
        && isValidAchievementRewards(value["rewards"]);
}

/** Narrow unknown input to the current achievement contract; reject unsupported fields. */
export function isValidAchievement (input: unknown): input is Achievement {
    if (!input || typeof input !== "object" || Array.isArray(input)) {
        return false;
    }

    const value = input as Record<string, unknown>;
    return Object.keys(value).every(key => ["id", "name", "icon", "description", "url", "requirements", "hidden", "type", "version", "rewards"].includes(key))
        && hasValidAchievementBaseFields(value)
        && typeof value["hidden"] === "boolean"
        && ACHIEVEMENT_TYPES.includes(value["type"] as AchievementType)
        && typeof value["version"] === "string"
        && !!value["version"].trim()
        && value["version"].length <= 80
        && Array.isArray(value["requirements"])
        && value["requirements"].length <= 100
        && value["requirements"].every(item => typeof item === "string" && item.length <= 5000);
}

/** Validate the category and every contained achievement against the current contracts. */
export function isValidAchievementCategory (input: unknown): input is AchievementCategory {
    if (!input || typeof input !== "object" || Array.isArray(input)) {
        return false;

    }
    const value = input as Record<string, unknown>;
    return Object.keys(value).every(key => ["id", "name", "icon", "url", "description", "rewards", "achievements"].includes(key))
        && hasValidAchievementBaseFields(value)
        && Array.isArray(value["achievements"])
        && value["achievements"].length <= 20000
        && value["achievements"].every(isValidAchievement);
}

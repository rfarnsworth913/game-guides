import type { Kind } from "@lib/types/workspace.type";

export enum EntityType {
    Character = "character",
    Skill = "skill",
    Event = "event",
    Achievement = "achievement",
    AchievementCategory = "achievement-category",
    StoryCategory = "story-category",
    StorySection = "story-section",
    ContentGroup = "content-group",
    ContentRow = "content-row",
    Route = "route",
    Checklist = "checklist",
    ChecklistEntry = "checklist-entry",
    Equipment = "equipment",
    Weapon = "weapon",
    Material = "material",
    Collectible = "collectible",
    InventoryCategory = "inventory-category",
    Recipe = "recipe",
    Plan = "plan",
    Team = "team",
    Collection = "collection",
    FarmingSource = "farming-source",
    Server = "server",
    Profile = "profile",
    Slot = "slot",
    Track = "track",
    Resource = "resource",
    StoryItem = "story-item",
}

export const catalogTypes: Record<Kind, EntityType> = {
    "characters": EntityType.Character,
    "events": EntityType.Event,
    "inventory": EntityType.Material,
    "achievements": EntityType.Achievement,
    "achievement-category": EntityType.AchievementCategory,
    "story": EntityType.StorySection,
    "story-category": EntityType.StoryCategory,
    "teams": EntityType.Team,
    "plans": EntityType.Plan,
};

/** Create a UUIDv4 for a new editor-owned entity. */
export function generateId (type: EntityType): string {
    return `${type}-${crypto.randomUUID()}`;
}

/** Check the expected prefix and UUID version for generated IDs. */
export function isValidId (type: EntityType, value: unknown): value is string {
    const prefix = `${type}-`;
    return typeof value === "string" && value.startsWith(prefix)
        && (/^[a-f0-9]{8}-[a-f0-9]{4}-[48][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/).test(value.slice(prefix.length));
}

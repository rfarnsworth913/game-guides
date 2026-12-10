import type { Entry } from "@lib/types/workspace.type";

/** Used for displaying character information in a card view */
export type CharacterCardViewModel = {
    entry: Entry;
    name: string;
    headshotUrl: string | null;

    rarity: number;
    rarityLabel: string;
    attributes: Array<{
        id: string;
        label: string;
        value: string;
    }>;

    attributeValues: Record<string, Array<string>>;
    searchText: string;

    owned: boolean;
    planned: boolean;
    favorite: boolean;
    hasGoal: boolean;
    unfinished: boolean;

    currentLevel?: number;
    targetLevel?: number;
    maximumLevel?: number;
    progressionPercent?: number;
};

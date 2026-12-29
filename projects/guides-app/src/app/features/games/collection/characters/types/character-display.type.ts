import type { CharacterGoalStatus, CharacterOwnershipStatus } from "@guides-app/features/games/collection/characters/enums/characters.enum";
import type { CharacterArt } from "@lib/types/character.type";


/** Used for displaying character information in a card view */
export type CharacterCardViewModel = {
    id: string;                                            // Unique identifier for the character
    name: string;                                          // Character name

    art: CharacterArt;                                     // Artwork related to the character

    rarity: number;                                        // Character rarity
    rarityLabel: string;                                   // Label for the character's rarity
    damageType: string;                                    // Type of damage the character deals
    weaponType: string;                                    // Type of weapon the character uses
    roles: Array<string>;                                  // Roles the character can fulfill

    ownershipStatus: CharacterOwnershipStatus;             // Ownership status of the character
    favorite: boolean;                                     // Whether the character is marked as a favorite

    goalStatus: CharacterGoalStatus;                      // Goal status of the character
    level?: CharacterLevelViewModel;                       // Character progression details

    searchText: string;
};

export type CharacterLevelViewModel = {
    current: number;
    target?: number;
    maximum?: number;
    percentage?: number;
};

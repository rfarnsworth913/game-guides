import type { ItemRequirement } from "./item.type";


/** Types defining the structure and attributes of characters in the game */
export type Character = {
    id: string;                                            // Unique identifier for the character
    name: string;                                          // Name of the character
    altNames?: Array<string>;                              // List of alternative names for the character
    tagline?: string;                                      // Optional tagline for the character
    overview?: string;                                     // Optional overview or description of the character
    version: string;                                       // Version the character was introduced in
    affiliations: Array<string>;                           // List of affiliations or groups the character belongs to

    url: string;                                           // URL to the character's official page or profile
    guides: Array<CharacterGuide>;                         // List of character guides

    roleIds: Array<string>;                                // List of roles associated with the character (by ID)

    art: CharacterArt;                                     // Art assets associated with the character

    rarityId: string;                                      // Rarity level of the character

    weaponTypeId: string;                                  // Weapon type of the character
    damageTypeId: string;                                  // Damage type of the character

    ascensions: Array<CharacterAscension>;                 // List of ascension requirements for the character
    enhancements: Array<CharacterEnhancement>;             // List of rank improvements for a character (constellation, etc.)
    skills: Array<Skill>;                                  // List of skills possessed by the character
};

export type CharacterArt = {
    banner?: string;
    headshot: string;                                       // URL or path to the character's headshot image
    splashArt: string;                                      // URL or path to the character's splash art image
};

export type CharacterGuide = {
    title: string;                                         // Title of the character guide
    url: string;                                           // URL of the character guide
};

export type CharacterAscension = {
    ascensionRankId: string;
    materials: Array<ItemRequirement>;                     // List of item requirements for this ascension rank
};

export type CharacterEnhancement = {
    id: string;                                            // Unique identifier for the enhancement
    name: string;                                          // Name of the enhancement
    description?: string;                                  // Optional description of the enhancement
    icon?: string;                                         // Optional URL or path to the enhancement's icon

    skillLevelBonuses?: Array<{                            // List of skill level increases provided by this enhancement
        skillId: string;                                   // ID of the skill affected by this enhancement
        increase: number;                                  // Amount by which the skill level is increased
    }>;
};


/** Types defining the structure and attributes of character skills */
export type Skill = {
    id: string;                                            // Unique identifier for the skill
    name: string;                                          // Name of the skill
    description?: string;                                  // Optional description of the skill
    icon?: string;                                         // Optional URL or path to the skill's icon
    typeId: string;                                        // Type of the skill (e.g., normal attack, elemental skill, ultimate)

    skillLevels: Array<SkillLevel>;                        // List of skill levels for the skill

    unlockLevel?: number;                                  // Level at which the skill is unlocked
    unlockAscensionRankId?: string;                        // Ascension rank at which the skill is unlocked
};

export type SkillLevel = {
    level: number;                                         // Level of the skill
    materials?: Array<ItemRequirement>;                    // List of item requirements for this skill level
};

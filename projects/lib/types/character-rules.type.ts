import type { EquipmentCategory, EquipmentSlot } from "./equipment.type";
import type { DamageType, ItemRequirement, Rarity, WeaponType } from "./item.type";


/** Types defining the rules and constraints for characters in the game */
export type CharacterRules = {
    id: string;                                            // Unique identifier for the character rule

    teamSize: number;                                      // Maximum team size for the character
    levelCap: number;                                      // Maximum level cap for the character

    ascensionRanks: Array<AscensionRank>;                  // List of ascension ranks associated with the character
    rarities: Array<Rarity>;                               // List of item rarities associated with the character

    alias?: {                                              // Optional alias for the systems used in the character rules
        ascension?: string;
        enhancement?: string;
        equipment?: string;
        skill?: string;
        weapon?: string;
    };

    exp: {                                                 // Tracks experience needed to level up a character or weapon
        character: Array<ExperienceTable>;
        weapon: Array<ExperienceTable>;
    };

    roles: Array<CharacterRole>;                           // List of character roles associated with the character
    skillTypes: Array<SkillType>;                          // List of skill types associated with the character
    weaponTypes: Array<WeaponType>;                        // List of weapon types associated with the character
    damageTypes: Array<DamageType>;                        // List of damage types associated with the character

    equipmentCategories: Array<EquipmentCategory>;         // List of equipment categories associated with the character
    equipmentSlots: Array<EquipmentSlot>;                  // List of equipment slots associated with the character
};

export type ExperienceTable = {
    level: number;                                         // Level of the character or weapon
    expRequired: number;                                   // Experience required to reach the next level

    rarityId?: string;                                     // Optional identifier for the rarity associated with this experience table entry
    materials?: Array<ItemRequirement>;                    // Optional list of materials required for this experience table entry
};


/** Types defining the structure and attributes of ascension ranks for characters */
export type AscensionRank = {
    id: string;                                            // Unique identifier for the ascension rank
    name: string;                                          // Name of the ascension rank
    levelRequirement: number;                              // Level requirement for this ascension rank
    maxLevel: number;                                      // Maximum level for this ascension rank
    maxSkillLevel: number;                                 // Maximum skill level for this ascension rank
};


/** Types defining the structure and attributes of character roles */
export type CharacterRole = {
    id: string;                                            // Unique identifier for the character role
    name: string;                                          // Name of the character role (e.g., DPS, Support, Healer)
    icon?: string;                                         // Optional URL or path to the character role's icon

    description?: string;                                  // Optional description of the character role
};


/** Types defining the structure and attributes of skill types */
export type SkillType = {
    id: string;                                            // Unique identifier for the skill type
    name: string;                                          // Name of the skill type (e.g., Normal Attack, Elemental Skill, Ultimate)
    icon?: string;                                         // Optional URL or path to the skill type's icon
    passive: boolean;                                      // Indicates if the skill type is passive
};

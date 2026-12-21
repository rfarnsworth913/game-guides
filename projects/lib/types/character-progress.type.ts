/** Character Progression Definitions */
export type CharacterProgress = {
    characterId: string;                                   // Unique identifier for the character

    owned: boolean;                                        // Indicates whether the character is owned by the player
    favorite: boolean;                                     // Indicates whether the character is marked as a favorite by the player

    current: CharacterProgression;                         // Current progression state of the character
    target?: Partial<CharacterProgression>;                // Target progression state of the character (optional)

    notes?: string;                                        // Optional notes or comments about the character's progression
};

export type CharacterProgression = {
    level: number;                                         // Current level of the character
    experience: number;                                    // Current experience points of the character
    ascensionRankId?: string;                              // Current ascension rank ID of the character
    enhancementRankId?: number;                            // Current enhancement rank of the character

    equipment?: Record<string, Array<string>>;             // Mapping of equipment slots to equipped item IDs
    skillLevels: Array<SkillProgression>;                  // List of skill progressions for the character
};

export type SkillProgression = {
    skillId: string;                                       // ID of the skill
    level: number;                                         // Current level of the skill
};

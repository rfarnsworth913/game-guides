import type { ItemRequirement } from './item.type';

/** Character Progression Definitions */
export type CharacterProgress = {
    characterId: string;                                   // Unique identifier for the character

    owned: boolean;                                        // Indicates whether the character is owned by the player
    favorite: boolean;                                     // Indicates whether the character is marked as a favorite by the player

    /** Planning checkmarks are independent of invested progression. */
    completedGoals?: Record<string, boolean>;

    current: CharacterProgression;                         // Current progression state of the character
    target?: CharacterProgression;                         // Target progression state of the character (optional)

    notes?: string;                                        // Optional notes or comments about the character's progression
};

export type CharacterProgression = {
    level: number;                                         // Current level of the character
    currentExp: number;                                    // Current experience points of the character
    ascensionRankId?: string;                              // Current ascension rank ID of the character
    enhancementRank?: number;                              // Current enhancement rank of the character

    /** Identifies the enhancement track when converting to workspace values. */
    enhancementId?: string;
    gear?: Record<string, Array<string>>;
    progression?: Record<string, number>;
    trackValues?: Record<string, number>;
    nodeStates?: Record<string, { unlocked: boolean }>;

    skillLevels: Array<SkillProgression>;                  // List of skill progressions for the character
};

export type SkillProgression = {
    skillId: string;                                       // ID of the skill
    level: number;                                         // Current level of the skill
};

/** Bindings shared by the numeric track controls for characters and owned equipment. */
export type TrackState = Pick<CharacterProgression,'level'|'trackValues'|'nodeStates'|'progression'> &
    Partial<Pick<CharacterProgression,'currentExp'>> & {
        ascensionRank?: number;
        skillLevels?: Record<SkillProgression['skillId'], SkillProgression['level']>;
    };

/** Configurable tracks shared by character and equipment progression. */
export type ProgressionTrackDefinition = {
    id: string; label: string; type: 'level' | 'ascension' | 'skill' | 'unlock' | 'enhancement' | 'equipment' | 'custom';
    minValue?: number; maxValue?: number; levels?: number[]; displayOrder: number; abilityId?: string;
    dependencies?: Array<{ trackId: string; requiredValue: number }>;
    upgradeCosts?: Array<{ fromValue: number; toValue: number; materials: ItemRequirement[] }>;
    /** Bind a track to an existing progress field. */
    storage?: { field: 'level' | 'ascensionRank' | 'skillLevels' | 'progression'; key?: string };
};
export type CharacterProgressionProfile = { id: string; gameId: string; tracks: ProgressionTrackDefinition[] };

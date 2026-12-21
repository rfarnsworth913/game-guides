import type { ItemRequirement } from './item.type';
export type ControlValues = {
    level: number;
    ascensionRank?: number;
    skillLevels?: Record<string, number>;
    progression?: Record<string, number>;
    trackValues?: Record<string, number>;
    nodeStates?: Record<string, { unlocked: boolean }>;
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

import type { TrackState } from './character-progress.type';
import type { ProgressionTrackDefinition } from '@lib/types/character-extension.type';

export type EquipmentStat = { name: string; value: string };
/** Shared inventory catalog metadata; player upgrades never change this definition. */
export type EquipmentDefinition = {
    typeId: string;
    weaponType?: string;
    progressionTracks?: ProgressionTrackDefinition[];
    stats?: EquipmentStat[];
    setId?: string;
    setBonuses?: { pieces: number; description: string }[];
};
/** An owned copy stays on its inventory record when equipped, replaced or unequipped. */
export type EquipmentInstance = {
    id: string;
    current: EquipmentProgression;
    target?: EquipmentProgression;
    mainStat?: EquipmentStat;
    substats?: EquipmentStat[];

};


/** Shared equipment catalog, independent of account-owned copies. */
export type Equipment = {
    id: string;                                            // Unique identifier for the equipment
    name: string;                                          // Name of the equipment
    icon: string;                                          // URL or path to the equipment's icon
    url: string;                                           // URL to the equipment's official page or profile
    version: string;                                       // Version the equipment was introduced in

    maxLevel?: number;                                     // Maximum level of the equipment

    categoryId: string;                                    // Category of the equipment
    rarityId: string;                                      // Rarity of the equipment
    setId?: string;                                        // ID of the equipment set to which the equipment belongs
};

export type EquipmentCategory = {
    id: string;                                            // Unique identifier for the enhancement category
    name: string;                                          // Name of the enhancement category
    icon: string;                                          // URL or path to the equipment category's icon
};

export type EquipmentSlot = {
    id: string;                                            // Unique identifier for the equipment slot
    name: string;                                          // Name of the equipment slot
    icon: string;                                          // URL or path to the equipment slot's icon

    perSlot: number;                                       // Maximum number of equipment items allowed per slot

    allowedCategoryIds: Array<string>;                     // List of allowed equipment category IDs for this slot
    allowedTypeIds: Array<string>;                         // List of allowed equipment type IDs for this slot
};

export type EquipmentSet = {
    id: string;                                            // Unique identifier for the equipment set
    name: string;                                          // Name of the equipment set
    icon: string;                                          // URL or path to the equipment set's icon
    url: string;                                           // URL to the equipment set's official page or profile

    setBonuses: Array<{                                    // List of set bonuses for the equipment set
        pieces: number;
        description: string;
    }>;
};

export type EquipmentProgression = TrackState & {
    ascensionRankId?: string;
    enhancementRank?: number;
    enhancementId?: string;
    /** Older inventory snapshots included an empty gear map. */
    gear?: Record<string,string[]>;
};

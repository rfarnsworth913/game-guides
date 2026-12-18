import type { EquipmentSystem } from '@lib/enums/equipment.enum';
import type { Character, CharacterArt, Skill } from './character.type';
import type { CharacterProgress, CharacterProgression, CharacterProgressionProfile, ProgressionTrackDefinition, TrackState } from './character-progress.type';
import type { CharacterRules } from './character-rules.type';
import type { FarmingConfig, UpgradeRecipe } from './farming-config.type';
import type { InventoryConfig } from './inventory.type';

import type {EventProgressAliases} from './event-progress-migration.type';
import type { Achievement, AchievementCategory } from '@lib/types/achievements.type';
import type { Event } from '@lib/types/events.type';
import type { PatchOverview } from '@lib/types/story-template.type';
import type { Team } from '@lib/types/team.type';

import type { GameRegistration } from '@lib/types/games.type';
import type { EquipmentDefinition, EquipmentInstance, EquipmentSlot } from '@lib/types/equipment.type';
import type {InventoryMetadata} from '@lib/types/inventory.type';

/** Shared links and internal story references for the workspace catalog. */
export type CharacterResource = {
    id: string; category: string; title: string; sourceType: 'external' | 'internal';
    url?: string; contentId?: string; description?: string; creator?: string; language?: string;
    tags?: string[]; isOfficial?: boolean; sortOrder?: number;
};

/** Wire projections for existing workspace clients. Catalog and player documents own the full records. */
export type WorkspaceCharacterSkill = Pick<Skill, 'name'> & Partial<Pick<Skill,'id'>> &
    Required<Pick<Skill,'description'>> & { maxLevel?: number };
export type WorkspaceCharacterDefinition = Pick<Character, 'guides'> &
    Partial<Pick<CharacterArt, 'headshot' | 'banner'>> & {
    resources?: CharacterResource[];
    abilities?: Array<Pick<Skill, 'id' | 'name' | 'description' | 'icon'> & {
        category: string; sourceUrl?: string;
        progressionTrackId?: string; unlockRequirements?: string[];
    }>;
    progressionOverrides?: ProgressionTrackDefinition[];
    alternateNames?: Character['altNames'];
    playable?: boolean;
    schemaVersion?: 2;
    progressionProfileId?: string;
    recipes?: UpgradeRecipe[];
    weaponType: Character['weaponTypeId'];
    damageType: Character['damageTypeId'];
    roles: Character['roleIds'];
    skills: WorkspaceCharacterSkill[];
    passiveSkills: WorkspaceCharacterSkill[];
};
export type WorkspaceCharacterRules = Pick<CharacterRules,'levelCap'> & Partial<Pick<CharacterRules,'teamSize'>> & {
    inventory?: InventoryConfig;
    configurationVersion?: string | number;
    description?: string;
    defaultProgressionProfileId?: string;
    rarityLabels?: Record<string, string>;
    progressionProfiles?: CharacterProgressionProfile[];
    farming?: FarmingConfig;
    ascensionRanks?: {levelCap:number; skillLevelCap:number}[];
    rarities: number[];
    weaponTypes: string[];
    damageTypes: string[];
    roles: string[];
    enhancementCategories?: string[];
    equipmentSlots: Array<Pick<EquipmentSlot,'id'> & {
        label:string; limit:number; category?:string; system?:`${EquipmentSystem}`; allowedTypes?:string[];
    }>;
    progressionTracks: {id:string; label:string; max:number}[];
};
export type WorkspaceCharacterProgression = TrackState & Required<Pick<CharacterProgression,'gear'|'progression'>>;
export type WorkspaceCharacterCollection = WorkspaceCharacterProgression
    & Pick<CharacterProgress,'owned'|'notes'|'completedGoals'>
    & Partial<Pick<CharacterProgress,'favorite'>>
    & {target?: WorkspaceCharacterProgression};

export type Kind =
    | 'inventory'
    | 'characters'
    | 'teams'
    | 'plans'
    | 'story'
    | 'events'
    | 'achievements'
    | 'achievement-category'
    | 'story-category';
/** @deprecated Combined editor view model. Use CatalogEntry and PlayerState for shared contracts. */
export type Entry = {
    achievement?: Achievement;
    achievementCategory?: Omit<AchievementCategory, 'achievements'>;
    inventoryMetadata?: InventoryMetadata;
    equipmentDefinition?: EquipmentDefinition;
    equipmentInstances?: EquipmentInstance[];
    region?: string;
    maxStack?: number;
    eventDefinition?: Event;
    eventCycle?: string;
    characterDefinition?: WorkspaceCharacterDefinition;
    characterCollection?: WorkspaceCharacterCollection;
    patchOverview?: PatchOverview;
    mainStory?: PatchOverview;
    sideStories?: PatchOverview;
    eventStory?: PatchOverview;
    worldQuests?: PatchOverview;
    lore?: PatchOverview;
    characterInformation?: PatchOverview;
    /** Template-independent content, adopted when an editor converts a legacy template. */
    storyContent?: PatchOverview;
    /** Explicit removals prevent shared-reference projections from restoring deleted fields. */
    removedPreservedFields?: string[];
    /** Story placement referencing a shared character in this game's catalog. */
    characterId?: string;
    /** Story placement referencing a shared event definition in this game's catalog. */
    eventId?: string;
    storyRowCompletion?: Record<string, boolean>;
    storySection?: string;
    icon?: string;
    sectionImageUrl?: string;
    wikiUrl?: string;
    description?: string;
    id: string;
    game: string;
    kind: Kind;
    name: string;
    notes: string;
    quantity: number;
    target: number;
    category: string;
    rarity: number;
    members: string[];
    requirements: { item: string; amount: number }[];
    completed: boolean;
    order: number;
    day: string;
};
/** Player-owned state is stored separately; these fields never enter the shared catalog. */
export type PlayerState = {
    eventCycle?: string;
    completed: boolean;
    quantity: number;
    target: number;
    storyRowCompletion?: Record<string, boolean>;
    characterCollection?: WorkspaceCharacterCollection;
    equipmentInstances?: EquipmentInstance[];
    teams?: Team[];
};

/** @deprecated Flat legacy wire shape, accepted only by compatibility adapters and editor projections. */
export type LegacyCatalogEntry = Omit<Entry, keyof PlayerState>;

/** Flat persisted compatibility fields. Domain contracts preserve the existing wire format. */
type DomainField = 'characterDefinition' | 'characterInformation' | 'inventoryMetadata' | 'equipmentDefinition' | 'maxStack' |
    'patchOverview' | 'mainStory' | 'sideStories' | 'eventStory' | 'worldQuests' | 'lore' | 'characterId' | 'eventId';
type CatalogFields = Omit<Entry, keyof PlayerState | 'kind' | DomainField>;
type DomainFields<Allowed extends DomainField> = Pick<Entry, Allowed> & Partial<Record<Exclude<DomainField, Allowed>, never>>;
export type CharacterCatalogEntry = CatalogFields & DomainFields<'characterDefinition' | 'characterInformation'> & { kind: 'characters' };
export type EventCatalogEntry = CatalogFields & DomainFields<'eventStory'> & { kind: 'events' };
export type StoryCatalogEntry = CatalogFields & DomainFields<'patchOverview' | 'mainStory' | 'sideStories' | 'eventStory' | 'worldQuests' | 'lore' | 'characterInformation' | 'characterId' | 'eventId'> & { kind: 'story' };
export type InventoryCatalogEntry = CatalogFields & DomainFields<'inventoryMetadata' | 'equipmentDefinition' | 'maxStack'> & { kind: 'inventory' };
type OtherCatalogEntry = { [K in Exclude<Kind, 'characters' | 'events' | 'story' | 'inventory'>]: CatalogFields & DomainFields<never> & { kind: K } }[Exclude<Kind, 'characters' | 'events' | 'story' | 'inventory'>];
export type CatalogEntry = CharacterCatalogEntry | EventCatalogEntry | StoryCatalogEntry | InventoryCatalogEntry | OtherCatalogEntry;
export type GameSnapshot = { eventProgressAliases?:EventProgressAliases; id: string; name: string; revision: number; entries: CatalogEntry[]; characterRules?: WorkspaceCharacterRules; overview?: GameRegistration };

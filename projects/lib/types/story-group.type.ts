import type { StoryContext } from '@lib/types/story-context.type';
import type { ContentReference } from './content-reference.type';
import type { StoryTableRow } from '@lib/types/story-template.type';
import type { WorldQuestGroupType } from '@lib/types/world-quest.type';

export type ChainRequirement = NonNullable<StoryContext['requirements']>[number] & {
    relationship?: ContentReference['relationship'];
    amount?: number;
};

/** An alternative path through existing objectives; never a second completion record. */
export type StoryRoute = {
    id: string;
    title: string;
    /** Optional external guide or reference for the route title. */
    contentUrl?: string;
    objectiveIds: string[];
    /** Omitted/false retains the original derived route completion. */
    trackHeaderCompletion?: boolean;
    headerCompletion?: 'manual' | 'any-required' | 'all-required';
    headerTask?: StoryTableRow;
};

export type StoryGroup = {
    id: string;
    title: string;
    icon?: string;
    description?: string;
    /** Shared access conditions displayed once above the group's objectives. */
    chainRequirements?: ChainRequirement[];

    /** Optional external destination for the group's title. */
    contentUrl?: string;
    defaultPatch?: string;

    /** Content groups hold related media or references without an overarching quest. */
    groupType?: "quest" | "content";

    /** World Quest organization; omitted legacy groups display as regions. */
    worldQuestMode?: WorldQuestGroupType;

    /** Additional memberships reference canonical rows, never copies of player progress. */
    objectiveIds?: Array<string>;

    /** The overarching main or character quest is a linked heading, not an extra task. */
    mainQuest?: StoryTableRow;

    /** Opt-in; false/omitted restores legacy counting without deleting settings/history. */
    trackHeaderCompletion?: boolean;
    headerCompletion?: 'manual' | 'any-required' | 'all-required';
    /** Stable private completion identity and optional row-style header metadata. */
    headerTask?: StoryTableRow;
    /** Opt-in presentation and automatic progression; disabling retains all assignments. */
    routesEnabled?: boolean;
    routes?: StoryRoute[];
};

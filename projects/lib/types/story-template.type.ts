import type { StoryChecklist } from './story-checklist.type';
import type { StoryContext } from '@lib/types/story-context.type';
import type { StoryGroup } from '@lib/types/story-group.type';

export type StoryTableRow = {
    /** One-based login ordinal, independent of the translated objective title. */
    loginDay?: number;
    /** Source order and chapter, independent of scheduled and unlock dates. */
    walkthroughDay?: number;
    walkthroughStep?: number;
    checklists?: StoryChecklist[];
    context?: StoryContext;
    id: string;
    subQuest?: boolean;
    optional?: boolean;
    /** Only interpreted when this row's group opts into header/progression tracking. */
    progressionRole?: 'required' | 'optional' | 'alternative' | 'untracked';
    rowType?: 'quest' | 'heading' | 'note';
    groupId?: string;
    /** A direct child of a top-level quest in the same group. */
    parentRowId?: string;
    contentUrl?: string;
    thumbnailUrl?: string;
    duration?: string;
    contentType: string;
    content: string;
    patch: string;
    notes: string;
    notesRight?: string;
};
export type PatchOverview = {
    /** Distinct, pre-existing legacy template drafts retained during conversion. */
    preservedTemplates?: { template: string; content: Omit<PatchOverview, 'preservedTemplates'> }[];
    /** Retained title when a decorative presentation hides its section name. */
    title?: string;
    context?: StoryContext;
    /** Optional end-game header background, independent of supporting artwork. */
    headerImageUrl?: string;
    headerImageAlt?: string;
    headerSourceName?: string;
    headerSourceUrl?: string;
    imagePositionX?: number;
    imagePositionY?: number;
    characterName?: string;
    damageType?: string;
    damageTypeIcon?: string;
    faction?: string;
    factionIcon?: string;
    region?: string;
    subtitle?: string;
    versionImageUrl?: string;
    patchVersion?: string;
    patchTitle?: string;
    releaseDate?: string;
    summary?: string;
    groups?: StoryGroup[];
    imageUrl: string;
    imageAlt: string;
    sourceName: string;
    sourceUrl: string;
    rows: StoryTableRow[];
};

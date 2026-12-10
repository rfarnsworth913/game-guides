/** Optional row sub-template. Array order determines section and entry display order. */
export type StoryChecklist = {
    id: string;
    template: 'checklist-grid';
    title: string;
    icon?: string;
    columns?: 1 | 2 | 3;
    collapsible?: boolean;
    showCount?: boolean;
    showPercentage?: boolean;
    includeInParentProgress?: boolean;
    entries: StoryChecklistEntry[];
};

/** Shared definitions only; completion uses the existing private storyRowCompletion map. */
export type StoryChecklistEntry = {
    id: string;
    title: string;
    notes?: string;
    referenceUrl?: string;
    missable?: boolean;
};

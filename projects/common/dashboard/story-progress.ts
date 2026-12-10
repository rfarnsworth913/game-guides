import { checklistTasks } from '@common/quests/story-checklist';
import type { Entry } from "@lib/types/workspace.type";
import { isStoryDivider, storyRowDone, storyTemplateFor } from "@common/quests/story-guide";
import { hasGroupTracking, storyTemplateProgress } from '@common/quests/story-group-progress';

export function storyTemplate(entry: Entry) {
    return storyTemplateFor(entry);
}

export function storyProgress(entries: Entry[]) {
    let total = 0;
    let completed = 0;
    for (const entry of entries) {
        if (isStoryDivider(entry)) {continue;}
        const template = storyTemplate(entry);
        if (hasGroupTracking(template)) {
            const progress = storyTemplateProgress(entry, template);
            total += progress.total; completed += progress.completed;
            continue;
        }
        if (['patch-overview', 'main-story', 'side-stories', 'world-quests', 'lore', 'character-information', 'events', 'endgame-activity'].includes(entry.category)) {
            for (const row of [...template?.rows ?? [], ...checklistTasks(template, true)]) {
                if (row.rowType === 'heading' || row.rowType === 'note' || (['events', 'endgame-activity'].includes(entry.category) && row.optional)) {continue;}
                total++;
                if (storyRowDone(entry, row)) {completed++;}
            }
        } else {
            total++;
            if (entry.completed) {completed++;}
        }
    }
    return { total, completed, percent: total ? Math.round(completed / total * 100) : 0 };
}

import { EventTaskCategory } from '@lib/enums/event-types.enum';
import { StoryRequirementType } from '@lib/enums/story-tracking.enum';
import type { Event, EventTaskDraft } from '@lib/types/events.type';
import type { PatchOverview } from '@lib/types/story-template.type';
import { emptyPatchOverview, validPatchOverview } from '@common/quests/story-template';

/** Build a standalone preview. Never replace editor content with this partial set of new tasks. */
export function buildEventTaskPreview(event: Pick<Event, 'id' | 'name'>, drafts: readonly EventTaskDraft[]): PatchOverview {
    const byId = new Map(drafts.map(draft => [draft.candidate.id, draft]));
    if (byId.size !== drafts.length) {throw new Error('Duplicate event objective ID.');}
    const visiting = new Set<string>();
    const checked = new Set<string>();
    const visit = (id: string) => {
        if (checked.has(id)) {return;}
        const draft = byId.get(id);
        if (!draft) {throw new Error('Unknown event prerequisite ' + id);}
        if (visiting.has(id)) {throw new Error('Circular event prerequisite ' + id);}
        visiting.add(id);
        for (const target of draft.prerequisiteIds ?? []) {visit(target);}
        visiting.delete(id);
        checked.add(id);
    };
    const routes = new Map<string, string[]>();
    const preview = emptyPatchOverview();
    for (const {candidate, route, prerequisiteIds} of drafts) {
        visit(candidate.id);
        if (!Object.values(EventTaskCategory).includes(candidate.contentType) || !candidate.content.trim() ||
            (candidate.rowType && candidate.rowType !== 'quest')) {
            throw new Error('Invalid event task ' + candidate.id);
        }
        const row = structuredClone(candidate);
        if (prerequisiteIds?.length) {
            const prerequisites = [...row.context?.prerequisites ?? []];
            for (const targetId of new Set(prerequisiteIds)) {
                const dependency = byId.get(targetId)!;
                if (dependency.route && dependency.route !== route) {throw new Error('Incompatible prerequisite route.');}
                if (!prerequisites.some(item => item.targetId === targetId)) {
                    prerequisites.push({type: StoryRequirementType.Prerequisite, targetId, text: dependency.candidate.content});
                }
            }
            row.context = {...row.context, prerequisites};
        }
        if (route) {
            const ids = routes.get(route) ?? [];
            ids.push(row.id);
            routes.set(route, ids);
        }
        preview.rows.push(row);
    }
    if (routes.size) {
        const id = 'group-' + event.id;
        for (const row of preview.rows) {row.groupId = id;}
        preview.groups = [{
            id, title: event.name, trackHeaderCompletion: true, headerCompletion: 'all-required',
            headerTask: {id: 'header-' + event.id, content: event.name, contentType: '', notes: '', patch: ''},
            routesEnabled: true,
            routes: [...routes].map(([title, objectiveIds]) => ({
                id: 'route-' + objectiveIds.slice().sort()[0], title, objectiveIds,
            })),
        }];
    }
    if (!validPatchOverview(preview)) {throw new Error('Invalid event objective dates, links or structure.');}
    return preview;
}

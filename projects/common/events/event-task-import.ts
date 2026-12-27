import { buildEventTaskPreview } from '@common/events/event-tasks';
import { validEventDefinition } from '@common/events/event-definition';
import type { Event, EventTaskDraft } from '@lib/types/events.type';

const title = (value: string) => value.normalize('NFKC').toLowerCase().replace(/[^\p{Letter}\p{Number}]/gu, '');

/** Append explicitly reviewed tasks only. Existing definitions, groups and row IDs win. */
export function appendEventTasks(event: Event, drafts: readonly EventTaskDraft[]): Event {
    const incoming = buildEventTaskPreview(event, drafts);
    const existing = event.content;
    const ids = new Set(existing?.rows.map(row => row.id));
    const titles = new Set(existing?.rows.map(row => title(row.content)));
    const additions = incoming.rows.filter(row => !ids.has(row.id) && !titles.has(title(row.content)));
    if (!additions.length) {return event;}
    if (event.linkedEventId) {throw new Error('Linked weekly events require a separate review.');}
    const content = existing ? structuredClone(existing) : incoming;
    if (existing) {
        if (incoming.groups?.length) {
            for (const group of incoming.groups) {
                const target = content.groups?.find(item => item.id === group.id);
                if (!target) {
                    if (content.rows.length) {throw new Error('Review route membership before adding routes to existing rows.');}
                    (content.groups ??= []).push(group);
                    continue;
                }
                if (!target.routesEnabled || !target.trackHeaderCompletion) {throw new Error('Route settings changed.');}
                for (const route of group.routes ?? []) {
                    const prior = target.routes?.find(item => item.title === route.title);
                    const newIds = route.objectiveIds.filter(id => additions.some(row => row.id === id));
                    if (!newIds.length) {continue;}
                    if (prior) {prior.objectiveIds.push(...newIds);}
                    else {(target.routes ??= []).push({...route, objectiveIds:newIds});}
                }
            }
        }
        content.rows.push(...additions);
    }
    const updated = {...event, content};
    if (!validEventDefinition(updated)) {throw new Error('Invalid merged event: ' + event.name);}
    return updated;
}

import { EntityType, generateId } from '@common/workspace/entity-id';
import type { CatalogEntry, Entry, PlayerState } from '@lib/types/workspace.type';
import { eventCatalogProjection, eventDateText } from './event-definition';
import { excludedReviewedEvent } from './event-classification';
import { EventAvailability, EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import type { PatchOverview } from '@lib/types/story-template.type';
import { StoryAvailability } from '@lib/enums/story-tracking.enum';
import { emptyPatchOverview } from '@common/quests/story-template';
import { applyPreservedFieldRemovals } from '@common/quests/story-preservation';

export const eventNameKey = (name: string) => name.normalize('NFKC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('en');

/** Return a detached editor/reading view of the single shared event definition. */
export function eventStoryProfile(event: Omit<Entry, keyof PlayerState>): PatchOverview {
    const profile = structuredClone(event.eventStory ?? emptyPatchOverview());
    profile.summary = event.notes || profile.summary;
    profile.context = { ...profile.context,
        ...(eventDateText(event.eventDefinition?.schedule.startDate) ? { startDate: eventDateText(event.eventDefinition?.schedule.startDate) } : {}),
        ...(eventDateText(event.eventDefinition?.schedule.endDate) ? { endDate: eventDateText(event.eventDefinition?.schedule.endDate) } : {}) };
    profile.context.availability ??= event.eventDefinition?.classification.availability === EventAvailability.Permanent ? StoryAvailability.Permanent
        : event.eventDefinition && event.eventDefinition.schedule.recurrence !== EventRecurrence.None ? StoryAvailability.Recurring
        : event.eventDefinition ? StoryAvailability.Limited : globalThis.undefined;
    return profile;
}

export function resolveEventReferences<T extends Omit<Entry, keyof PlayerState>>(entries: T[]): T[] {
    return entries.map(entry => {
        if (entry.kind !== 'story' || !entry.eventId) {return entry;}
        const event = entries.find(item => item.kind === 'events' && item.game === entry.game && item.id === entry.eventId);
        const profile = event ? applyPreservedFieldRemovals(entry, eventStoryProfile(event)) : null;
        return event && profile ? { ...entry, eventDefinition:event.eventDefinition, name: entry.category === 'divider' ? entry.name : event.name, ...(['events', 'endgame-activity'].includes(entry.category) && !entry.storyContent ? { eventStory: profile } : { storyContent: profile }) } : entry;
    });
}

export function editEventStory<T extends Omit<Entry, keyof PlayerState>>(event: T, draft: PatchOverview, name = event.name): T {
    const profile = structuredClone(draft);
    const notes = profile.summary ?? event.notes;
    delete profile.summary;
    const startDate = profile.context?.startDate ?? eventDateText(event.eventDefinition?.schedule.startDate);
    const endDate = profile.context?.endDate ?? eventDateText(event.eventDefinition?.schedule.endDate);
    // Dates live on the event; reference projections supply them to template views.
    if (profile.context) {delete profile.context.startDate; delete profile.context.endDate;}
    if (!event.eventDefinition) { throw new Error(`Missing shared event definition for ${event.id}.`); }
    return { ...event, name: name.trim() || event.name, notes, eventStory: profile,
        eventDefinition: { ...event.eventDefinition, schedule: { ...event.eventDefinition.schedule, startDate: startDate || null, endDate: endDate || null } } };
}

/** Reject conflicting content instead of guessing or silently discarding an editor's work. */
function mergeProfiles(left: PatchOverview, right: PatchOverview, name: string): PatchOverview {
    const result = structuredClone(left);
    for (const [key, value] of Object.entries(right)) {
        if (key === 'rows' || key === 'groups' || value === '' || value === globalThis.undefined) {continue;}
        const previous = Reflect.get(result, key) as unknown;
        if (previous !== '' && previous !== globalThis.undefined && JSON.stringify(previous) !== JSON.stringify(value)) {
            throw new Error(`Event ${name}: conflicting ${key}; resolve the records before linking.`);
        }
        Reflect.set(result, key, structuredClone(value));
    }
    for (const field of ['rows', 'groups'] as const) {
        const merged = [...result[field] ?? []];
        for (const item of right[field] ?? []) {
            const previous = merged.find(old => old.id === item.id);
            if (previous && JSON.stringify(previous) !== JSON.stringify(item)) {throw new Error(`Event ${name}: conflicting ${field} ID ${item.id}.`);}
            if (!previous) {merged.push(structuredClone(item));}
        }
        if (field === 'rows') {result.rows = merged as PatchOverview['rows'];}
        else if (merged.length) {result.groups = merged as PatchOverview['groups'];}
    }
    return result;
}

/** Preserve placement IDs and row IDs so existing player progress remains valid. */
export function linkStoryEvents(entries: CatalogEntry[], makeId: (game: string, name: string) => string = () => generateId(EntityType.Event)) {
    const result = structuredClone(entries);
    let created = 0, linked = 0;
    for (const story of result.filter(entry => entry.kind === 'story' && entry.category === 'events' && !entry.eventId && !entry.characterId)) {
        const profile = structuredClone(story.storyContent ?? story.eventStory ?? emptyPatchOverview());
        const name = story.name.trim();
        if (excludedReviewedEvent(story.game, name)) {continue;}
        if (!name) {throw new Error('An event story has no title.');}
        const matches = result.filter(entry => entry.kind === 'events' && entry.game === story.game && eventNameKey(entry.name) === eventNameKey(name));
        if (matches.length > 1) {throw new Error(`Event ${name}: multiple event periods match; select a specific event before migrating.`);}
        let event = matches[0];
        if (!event) {
            const id = makeId(story.game, name);
            if (result.some(entry => entry.id === id)) {throw new Error(`Event ID collision for ${name}.`);}
            event = eventCatalogProjection({ id, name, url: profile.groups?.length === 1 ? profile.groups[0].contentUrl ?? '' : '', version: profile.patchVersion ?? '0', source: 'editor',
                classification: { type: EventType.Activity, availability: profile.context?.availability === StoryAvailability.Permanent ? EventAvailability.Permanent : EventAvailability.Limited },
                schedule: { startDate: profile.context?.startDate ?? null, endDate: profile.context?.endDate ?? null, recurrence: EventRecurrence.None } }, story.game,
                result.filter(entry => entry.kind === 'events' && entry.game === story.game).length) as CatalogEntry;
            result.push(event); created++;
        }
        // Keep parser dates verbatim (including their time zones), and refuse incompatible periods.
        for (const field of ['startDate', 'endDate'] as const) {
            const value = profile.context?.[field];
            if (value && eventDateText(event.eventDefinition?.schedule[field]) && value.slice(0, 10) !== eventDateText(event.eventDefinition?.schedule[field])!.slice(0, 10)) {throw new Error(`Event ${name}: conflicting ${field}; select the correct event period.`);}
            if (eventDateText(event.eventDefinition?.schedule[field]) && profile.context) {Reflect.deleteProperty(profile.context, field);}
        }
        const summary = profile.summary;
        delete profile.summary;
        const combined = event.eventStory ? mergeProfiles(event.eventStory, profile, name) : profile;
        const updated = editEventStory(event, combined, name);
        if (summary?.trim() && !updated.notes.includes(summary.trim())) {updated.notes = [updated.notes, summary.trim()].filter(Boolean).join('\n\n');}
        Object.assign(event, updated);
        story.eventId = event.id;
        delete story.eventStory;
        delete story.storyContent;
        linked++;
    }
    for (const placement of result.filter(entry => entry.kind === 'story' && entry.eventId)) {
        const event = result.find(entry => entry.kind === 'events' && entry.game === placement.game && entry.id === placement.eventId);
        if (event) {placement.name = event.name;}
    }
    return { entries: result, linked, created };
}

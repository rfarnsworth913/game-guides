import { EventRecurrence } from '@lib/enums/event-types.enum';
import type { Event } from '@lib/types/events.type';
import { eventDateText, validEventDefinition } from './event-definition';
import { currentEventOccurrence } from './event-occurrence';
import { configureWeeklyEventLinks } from './linked-events';
import { eventCollectionIssues } from './event-catalog-validation';
import { classifyGameEvent, reviewedEventIdentity, excludedReviewedEvent } from './event-classification';
import { EVENT_SCHEDULES } from '@lib/constants/event-schedules.constants';

/** Merge canonical source definitions without replacing authored content or stable progress IDs. */
export function mergeEventDefinitions(existing: readonly Event[], incoming: readonly Event[], game: string, now = new Date()): Event[] {
    for (const event of [...existing, ...incoming]) {
        if (!validEventDefinition(event)) { throw new Error(`Invalid event definition: ${String(Reflect.get(event, "name"))}. Existing records retained.`); }
    }
    const result = structuredClone([...existing]);
    // Endfield detail pages refine date-only server dates into UTC timestamps.
    // Use their published server-calendar days for identity so enrichment cannot duplicate an occurrence.
    const identityDate = (value: Event['schedule']['startDate']): string => {
        const text = eventDateText(value);
        if (game !== 'endfield' || /^\d{4}-\d{2}-\d{2}$/.test(text) || !Number.isFinite(Date.parse(text))) { return text; }
        return new Date(Date.parse(text) + EVENT_SCHEDULES['endfield'].utcOffset * 60_000).toISOString().slice(0, 10);
    };
    const identity = (event: Event) => reviewedEventIdentity(game, event.name) ?? JSON.stringify([event.name.normalize('NFKC').trim().toLowerCase(), event.url, event.classification.type,
        ...(event.schedule.recurrence === EventRecurrence.None ? [identityDate(event.schedule.startDate), identityDate(event.schedule.endDate)] : [])]);
    // The listing uses Asia dates; Americas infobox times can fall on the previous day.
    // Match only a date-only definition being refined to timestamps, with both boundaries
    // within two days. Do not merge independently timed rotations or other games.
    const refinesRegionalDates = (previous: Event, candidate: Event): boolean => game === 'endfield'
        && previous.name === candidate.name && !!previous.url && previous.url === candidate.url
        && previous.classification.type === candidate.classification.type
        && previous.schedule.recurrence === EventRecurrence.None && candidate.schedule.recurrence === EventRecurrence.None
        && Date.parse(eventDateText(candidate.schedule.startDate)) < Date.parse(eventDateText(previous.schedule.endDate)) + 86_400_000
        && Date.parse(eventDateText(candidate.schedule.endDate)) >= Date.parse(eventDateText(previous.schedule.startDate))
        && (['startDate', 'endDate'] as const).every(key => {
            const before = eventDateText(previous.schedule[key]), after = eventDateText(candidate.schedule[key]);
            return /^\d{4}-\d{2}-\d{2}$/.test(before) && after.includes('T')
                && Math.abs(Date.parse(before) - Date.parse(after)) <= 48 * 60 * 60 * 1000;
        });
    for (const candidate of incoming) {
        if (excludedReviewedEvent(game, candidate.name)) { continue; }
        const index = result.findIndex(event => event.id === candidate.id || identity(event) === identity(candidate) || refinesRegionalDates(event, candidate));
        if (index < 0) { result.push(structuredClone(candidate)); continue; }
        const previous = result[index];
        if (previous.source === 'editor') { continue; }
        // Explicit future cycles must not displace the currently playable occurrence.
        const start = eventDateText(candidate.schedule.startDate);
        const clock = candidate.schedule.resetClock;
        const day = new Date(now.getTime() + (clock ? (clock.utcOffset - clock.hour * 60 - clock.minute) * 60000 - clock.second * 1000 : 0)).toISOString().slice(0, 10);
        const future = /^\d{4}-\d{2}-\d{2}$/.test(start) ? start > day : Date.parse(start) > now.getTime();
        if (candidate.schedule.recurrence !== EventRecurrence.None && future && eventDateText(previous.schedule.startDate) < start) { continue; }
        result[index] = { ...structuredClone(candidate), id: previous.id,
            version: candidate.version === '0' ? previous.version : candidate.version,
            ...(previous.content ? { content: previous.content } : {}),
            ...(previous.banner ? { banner: previous.banner } : {}),
            ...(previous.linkedEventId ? { linkedEventId: previous.linkedEventId } : {}) };
    }
    if (new Set(result.map(event => event.id)).size !== result.length) { throw new Error('Duplicate event IDs; existing records retained.'); }
    const events = configureWeeklyEventLinks(result.map(event => currentEventOccurrence({ ...event,
        classification: classifyGameEvent(game, event.name, event.classification) }, now)), game);
    const errors = eventCollectionIssues(events);
    if (errors.length) { throw new Error(`Invalid event schedules: ${errors.join(' ')} Existing records retained.`); }
    return events;
}

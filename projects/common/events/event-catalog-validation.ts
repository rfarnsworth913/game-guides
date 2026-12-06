import { EventRecurrence } from '@lib/enums/event-types.enum';
import type { Event } from '@lib/types/events.type';
import { eventDateText, validEventDefinition } from './event-definition';
import { eventScheduleIssues } from './event-schedule-validation';

/** Cross-record rules require the whole game catalog. Reciprocal completion links are intentional. */
export function eventCollectionIssues(events: readonly Event[]): string[] {
    const issues = events.flatMap(event => eventScheduleIssues(event.schedule).map(issue => `${event.name}: ${issue}`));
    const ids = new Map(events.map(event => [event.id, event]));
    for (const event of events) {
        const linked = event.schedule.recurrence === EventRecurrence.WeeklyLinked;
        if (!linked && event.linkedEventId !== globalThis.undefined) { issues.push(`${event.name}: Only weekly-linked events can reference another event.`); }
        if (!linked) { continue; }
        const target = event.linkedEventId ? ids.get(event.linkedEventId) : globalThis.undefined;
        if (!target) { issues.push(`${event.name}: Select an existing weekly-linked event from this game.`); continue; }
        if (target.id === event.id) { issues.push(`${event.name}: An event cannot link to itself.`); continue; }
        if (target.schedule.recurrence !== EventRecurrence.WeeklyLinked) { issues.push(`${event.name}: The linked event must also use weekly-linked recurrence.`); continue; }
        const clock = event.schedule.resetClock, other = target.schedule.resetClock;
        if (event.schedule.resetDayOfWeek !== target.schedule.resetDayOfWeek || !clock || !other
            || clock.hour !== other.hour || clock.minute !== other.minute || clock.second !== other.second || clock.utcOffset !== other.utcOffset
            || eventDateText(event.schedule.startDate) !== eventDateText(target.schedule.startDate)
            || eventDateText(event.schedule.endDate) !== eventDateText(target.schedule.endDate)) {
            issues.push(`${event.name}: Linked events must share the same reset clock, weekday and occurrence dates.`);
        }
    }
    return issues;
}

/** Flat API/editor adapters still carry canonical definitions; malformed payloads stay rejected by their normal validator. */
export function catalogEventScheduleIssues(input: unknown): string[] {
    if (!Array.isArray(input)) { return []; }
    const definitions = input.flatMap((entry: unknown) => entry && typeof entry === 'object' && 'eventDefinition' in entry ? [entry.eventDefinition] : []);
    const schedules = definitions.flatMap((definition: unknown) => definition && typeof definition === 'object' && 'schedule' in definition
        ? eventScheduleIssues(definition.schedule) : ['An event schedule is required.']);
    return [...new Set([...schedules, ...eventCollectionIssues(definitions.filter(validEventDefinition))])];
}

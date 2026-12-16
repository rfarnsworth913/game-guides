import type { Event } from "@lib/types/events.type";
import { EventRecurrence } from "@lib/enums/event-types.enum";
import { eventDateText } from "./event-definition";

const DAY = 86400000;
const dateLabel = (value: Date) => value.toISOString().slice(0, 10);
const monthDay = (year: number, month: number, day: number) => new Date(Date.UTC(year, month, Math.min(day, new Date(Date.UTC(year, month + 1, 0)).getUTCDate())));

export function biweeklyStart(today: Date, anchor: string): Date {
    const origin = Date.parse(anchor);
    const period = 14 * DAY;
    return new Date(origin + Math.floor((today.getTime() - origin) / period) * period);
}

/** Compute the current reset cycle; monthly days absent from a month clamp to its final day. Custom is source-managed. */
export function currentEventOccurrence (event: Event, now = new Date()): Event {
    const { schedule } = event, clock = schedule.resetClock;
    if (!clock || [EventRecurrence.None, EventRecurrence.Custom].includes(schedule.recurrence)) { return event; }
    const shift = (clock.utcOffset - clock.hour * 60 - clock.minute) * 60000 - clock.second * 1000;
    const shifted = new Date(now.getTime() + shift);
    const today = new Date(Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate()));
    let start = today, next: Date;
    if (schedule.recurrence === EventRecurrence.Biweekly) {
        if (!schedule.startDate) { return event; }
        start = biweeklyStart(today, eventDateText(schedule.startDate));
        next = new Date(start.getTime() + 14 * DAY);
    } else if ([EventRecurrence.Weekly, EventRecurrence.WeeklyLinked].includes(schedule.recurrence)) {
        if (schedule.resetDayOfWeek === globalThis.undefined) { return event; }
        start = new Date(today.getTime() - ((today.getUTCDay() - schedule.resetDayOfWeek + 7) % 7) * DAY);
        next = new Date(start.getTime() + 7 * DAY);
    } else if (schedule.recurrence === EventRecurrence.Monthly) {
        if (schedule.resetDayOfMonth === globalThis.undefined) { return event; }
        start = monthDay(today.getUTCFullYear(), today.getUTCMonth(), schedule.resetDayOfMonth);
        if (start > today) { start = monthDay(today.getUTCFullYear(), today.getUTCMonth() - 1, schedule.resetDayOfMonth); }
        next = monthDay(start.getUTCFullYear(), start.getUTCMonth() + 1, schedule.resetDayOfMonth);
    } else { next = new Date(start.getTime() + DAY); }
    const calendar = !schedule.startDate || (/^\d{4}-\d{2}-\d{2}$/).test(eventDateText(schedule.startDate));
    const startDate = calendar ? dateLabel(start) : new Date(start.getTime() - shift).toISOString();
    const endDate = calendar ? dateLabel(new Date(next.getTime() - DAY)) : new Date(next.getTime() - shift - 1000).toISOString();
    // Do not activate a newly announced future activity before its first occurrence starts.
    if (schedule.startDate && startDate < eventDateText(schedule.startDate)) { return event; }
    if (startDate === schedule.startDate && endDate === schedule.endDate) { return event; }
    return { ...event, schedule: { ...schedule, startDate, endDate } };
}

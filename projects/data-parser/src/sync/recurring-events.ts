import { eventDefinitionId } from './source-id';
import { biweeklyStart } from '@common/events/event-occurrence';
import { classifyGameEvent } from '@common/events/event-classification';
import { EventAvailability, EventRecurrence } from '@lib/enums/event-types.enum';
import type { Event } from "@lib/types";
import type { GameProfile } from "./types";

const DAY = 86_400_000;
export const dateOnly = (date: Date): string => date.toISOString().slice(0, 10);

/** Adds calendar months with end-of-month clamping, without local timezone conversion. */
export function addCalendarMonths (date: Date, months: number): Date {
    const end = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months + 1, 0));
    return new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), Math.min(date.getUTCDate(), end.getUTCDate())));
}

/** Includes the current reset cycle and every cycle beginning before the two-month horizon. */
export function recurringEvents (profile: GameProfile, now: Date, months = 2): Array<Event> {
    if (!Number.isFinite(now.getTime()) || !Number.isInteger(months) || months < 1 || months > 12) {
        throw new Error("Supply a valid date and a horizon of 1–12 months.");
    }
    const events: Array<Event> = [];
    for (const rule of profile.recurring) {
        const clock = rule.resetClock ?? profile.resetClock;
        const shift = (clock.utcOffset - clock.hour * 60 - clock.minute) * 60_000 - clock.second * 1000;
        const serverClock = new Date(now.getTime() + shift);
        const today = new Date(Date.UTC(serverClock.getUTCFullYear(), serverClock.getUTCMonth(), serverClock.getUTCDate()));
        const horizon = addCalendarMonths(today, months);
        let start = new Date(today);
        if (rule.cadence === "biweekly") {
            if (!rule.anchor || !Number.isFinite(Date.parse(rule.anchor))) { throw new Error("Missing two-week anchor for " + rule.title); }
            start = biweeklyStart(today, rule.anchor);
        }
        if (rule.cadence === "weekly") { start = new Date(today.getTime() - ((today.getUTCDay() + 6) % 7) * DAY); }
        if (rule.cadence === "monthly") {
            const day = rule.day ?? 1;
            if (!Number.isInteger(day) || day < 1 || day > 28) { throw new Error(`Invalid monthly reset day for ${rule.title}.`); }
            start = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), day));
            if (start > today) { start = addCalendarMonths(start, -1); }
        }
        while (start < horizon) {
            const next = rule.cadence === "monthly" ? addCalendarMonths(start, 1)
                : new Date(start.getTime() + DAY * (rule.cadence === "biweekly" ? 14 : rule.cadence === "weekly" ? 7 : 1));
            events.push({
                id: eventDefinitionId(profile.id, rule.title, rule.url),
                name: rule.title, version: "0", source: "parser",
                url: rule.url,
                classification: classifyGameEvent(profile.id, rule.title, { type: rule.type, ...(rule.subType && { subType: rule.subType }), availability: EventAvailability.Permanent }),
                schedule: {
                    startDate: profile.id === "silver-palace" ? new Date(start.getTime() - shift).toISOString() : dateOnly(start),
                    endDate: profile.id === "silver-palace" ? new Date(next.getTime() - shift - 1000).toISOString() : dateOnly(new Date(next.getTime() - DAY)),
                    recurrence: rule.linked ? EventRecurrence.WeeklyLinked : rule.cadence as EventRecurrence,
                    resetClock: { ...clock },
                    ...(rule.cadence === "weekly" ? { resetDayOfWeek: 1 } : {}),
                    ...(rule.cadence === "monthly" ? { resetDayOfMonth: rule.day ?? 1 } : {}) }
            });
            start = next;
        }
    }
    return events;
}

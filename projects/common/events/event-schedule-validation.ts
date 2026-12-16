import { EventRecurrence } from '@lib/enums/event-types.enum';

const integer = (value: unknown, min: number, max: number) => Number.isInteger(value) && Number(value) >= min && Number(value) <= max;
const dateText = (value: unknown) => value instanceof Date && Number.isFinite(value.getTime()) ? value.toISOString() : typeof value === 'string' ? value : '';
function validDate(value: unknown): boolean {
    if (value === null) { return true; }
    const text = dateText(value);
    if (!text || text.length > 80 || !Number.isFinite(Date.parse(text))) { return false; }
    if (/^\d{4}-\d{2}-\d{2}$/.test(text)) { return new Date(text).toISOString().slice(0, 10) === text; }
    return /^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/.test(text);
}

/** Complete local schedule validation, shared by editors, API writes and parser imports. */
export function eventScheduleIssues(input: unknown): string[] {
    if (!input || typeof input !== 'object' || Array.isArray(input)) { return ['An event schedule is required.']; }
    const schedule = input as Record<string, unknown>;
    const issues: string[] = [];
    const recurrence = schedule['recurrence'];
    if (recurrence === EventRecurrence.Biweekly && !/^\d{4}-\d{2}-\d{2}$/.test(dateText(schedule['startDate']))) {
        issues.push('Every two weeks requires a starting calendar date to determine the reset week.');
    }
    if (!Object.values(EventRecurrence).includes(recurrence as EventRecurrence)) { return ['Select a valid event recurrence.']; }
    if (!validDate(schedule['startDate'])) { issues.push('Enter a valid start date, or leave it unset.'); }
    if (!validDate(schedule['endDate'])) { issues.push('Enter a valid end date, or leave it unset.'); }
    if (validDate(schedule['startDate']) && validDate(schedule['endDate']) && schedule['startDate'] && schedule['endDate']
        && Date.parse(dateText(schedule['endDate'])) < Date.parse(dateText(schedule['startDate']))) { issues.push('The event end date must be on or after its start date.'); }
    const weekly = recurrence === EventRecurrence.Weekly || recurrence === EventRecurrence.WeeklyLinked;
    const automatic = recurrence !== EventRecurrence.None && recurrence !== EventRecurrence.Custom;
    if (weekly && !integer(schedule['resetDayOfWeek'], 0, 6)) { issues.push('Weekly events require a reset weekday from 0 (Sunday) to 6 (Saturday).'); }
    if (!weekly && schedule['resetDayOfWeek'] !== globalThis.undefined) { issues.push('A reset weekday is only allowed for weekly events.'); }
    if (recurrence === EventRecurrence.Monthly && !integer(schedule['resetDayOfMonth'], 1, 31)) { issues.push('Monthly events require a reset day from 1 to 31.'); }
    if (recurrence !== EventRecurrence.Monthly && schedule['resetDayOfMonth'] !== globalThis.undefined) { issues.push('A reset day of month is only allowed for monthly events.'); }
    const clock = schedule['resetClock'];
    if (automatic && clock === globalThis.undefined) { issues.push('Daily, weekly and monthly events require a reset clock.'); }
    if (recurrence === EventRecurrence.None && clock !== globalThis.undefined) { issues.push('Non-recurring events cannot have a reset clock.'); }
    if (clock !== globalThis.undefined) {
        if (!clock || typeof clock !== 'object' || Array.isArray(clock)) { issues.push('Enter a valid reset clock.'); }
        else {
            const time = clock as Record<string, unknown>;
            if (!integer(time['hour'], 0, 23)) { issues.push('Reset hour must be an integer from 0 to 23.'); }
            if (!integer(time['minute'], 0, 59)) { issues.push('Reset minute must be an integer from 0 to 59.'); }
            if (!integer(time['second'], 0, 59)) { issues.push('Reset second must be an integer from 0 to 59.'); }
            if (!integer(time['utcOffset'], -840, 840)) { issues.push('Reset UTC offset must be an integer from -840 to 840 minutes.'); }
        }
    }
    if (recurrence === EventRecurrence.Custom && (!schedule['startDate'] || !schedule['endDate'])) { issues.push('Custom events require explicit start and end dates. The parser or editor must update each occurrence.'); }
    return issues;
}

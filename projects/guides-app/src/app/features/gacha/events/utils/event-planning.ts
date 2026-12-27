import { taskJobs } from './event-tasks';
import type { Entry } from '@lib/types/workspace.type';
import { balanceDay, balanceEvents, balanceKey, type BalanceOptions } from './event-balance';
import { eventDate } from './event-calendar';
import { readEventPlan, writeEventPlan } from './event-plan-preferences';

/** Calendar and dashboards share the same planning horizon, identity and stable saved assignments. */
export function eventPlanning(entries: Entry[], now: Date, account: string, scope: string, options: BalanceOptions) {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 30);
    const relevant = entries.flatMap(taskJobs).filter(entry => (eventDate(entry.eventDefinition?.schedule.endDate, true)?.getTime() ?? Infinity) > now.getTime() &&
        (eventDate(entry.eventDefinition?.schedule.startDate, false)?.getTime() ?? 0) < end.getTime());
    const signature = JSON.stringify({ version: 3, datePolicy: 'local-calendar-end-2359-v1', account, scope, today: balanceDay(now), pins: options.pins ?? {}, capacity: options.maxPerDay ?? 0,
        ...(options.preferWeekdays ? { preferWeekdays: true } : {}),
        entries: relevant.map(entry => ({ key: balanceKey(entry), start: entry.eventDefinition?.schedule.startDate, end: entry.eventDefinition?.schedule.endDate, schedule: entry.eventDefinition?.schedule })).sort((a, b) => a.key.localeCompare(b.key)) });
    const key = `gg-event-plan-v1:${account}:${scope || 'global'}`;
    const resolve = (force: boolean, persist: boolean) => {
        const saved = !force && readEventPlan(key, signature, balanceDay(start), balanceDay(end));
        if (saved) {return saved;}
        const previous = force ? null : readEventPlan(key, signature, balanceDay(start), balanceDay(end), true);
        const plan = balanceEvents(relevant, now, { start, end }, options, previous);
        if (persist && relevant.length) {writeEventPlan(key, signature, plan);}
        return plan;
    };
    return { signature, resolve: (force = false) => resolve(force, true),
        // Dashboard projections may be empty or incomplete while loading; only the calendar owns saved plans.
        preview: () => resolve(false, false) };
}

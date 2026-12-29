import type { Entry } from '@lib/types/workspace.type';
import { balanceDay, balanceKey, type BalancedEvents } from './event-balance';
import { eventDate } from './event-calendar';
import { currentCycle, taskGroups, taskJobs } from './event-tasks';

export type EventMove = {
    key: string;
    day: string;
    tasks: string[];
    warnings: string[];
};

export function nextEventMove(entry: Entry, entries: Entry[], plan: BalancedEvents, now: Date,
    selectedDay: string, limit: number): EventMove | null {
    const today = balanceDay(now);
    const cycle = currentCycle(entry, now.getTime());
    const active = new Set(taskGroups(cycle).flat().map(row => row.id));
    const jobs = taskJobs(entry);
    const pending = taskGroups(entry).map((rows, i) => {
        const key = balanceKey(jobs[i]);
        return {key, rows: rows.filter(row => active.has(row.id) && !row.done), day: plan.assignments[key] ?? today};
    }).filter(group => group.rows.length).sort((a,b) => a.day.localeCompare(b.day));
    const group = pending.find(item => item.day === selectedDay) ?? pending[0];
    if (!group) {return null;}
    // Moving a daily claim shifts its later claims too. Their current slots will be freed.
    const following = new Set(pending.slice(pending.indexOf(group) + 1)
        .filter(item => group.rows[0].loginDate && item.rows[0].loginDate).map(item => item.key));
    const loads = new Map<string, number>();
    for (const job of entries.flatMap(taskJobs)) {
        const day = plan.assignments[balanceKey(job)];
        if (day && !job.completed && !following.has(balanceKey(job))) {loads.set(day, (loads.get(day) ?? 0) + 1);}
    }
    const schedule = entry.eventDefinition?.schedule;
    const start = eventDate(schedule?.startDate);
    const end = eventDate(schedule?.endDate, true);
    const capacity = limit || plan.dailyLimit || Infinity;
    const tasks = group.rows.map(row => row.title);
    for (let offset = 1; offset < 30; offset++) {
        const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
        const day = balanceDay(date);
        if (day <= group.day || (loads.get(day) ?? 0) >= capacity) {continue;}
        const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
        if ((start && start >= next) || group.rows.some(row => !row.loginDate && (eventDate(row.start)?.getTime() ?? 0) >= next.getTime())) {continue;}
        const warnings: string[] = [];
        if (end && date >= end) {warnings.push(entry.name + ' ends ' + end.toLocaleString());}
        for (const row of group.rows) {
            const deadline = eventDate(row.end, true);
            if (!row.loginDate && deadline && date >= deadline) {warnings.push(row.title + ' ends ' + deadline.toLocaleString());}
        }
        if (end && group.rows.some(row => row.loginDate)) {
            const claims = following.size + 1;
            if (new Date(date.getFullYear(),date.getMonth(),date.getDate()+claims-1) >= end) {
                warnings.push('There will not be enough days for all remaining logins.');
            }
        }
        return {key:group.key, day, tasks, warnings};
    }
    return null;
}

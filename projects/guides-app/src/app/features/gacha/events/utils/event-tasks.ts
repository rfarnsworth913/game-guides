import { eventObjectives } from '@common/events/event-progress';
import { storyCompletionKey, storyRowDone } from '@common/quests/story-guide';
import { hasGroupTracking } from '@common/quests/story-group-progress';
import type { Entry } from '@lib/types/workspace.type';
import { balanceDay, balanceKey, type BalancedEvents } from './event-balance';
import { eventDate } from './event-calendar';

function category(type: string) {
    if (/\b(story|narrative|episode|main quest)\b/i.test(type)) {return 'Story';}
    if (/\b(login|log.in|sign.in|limited|daily|raid|challenge|mission)\b/i.test(type)) {return 'Limited tasks';}
    return 'Other';
}

/** Keep alternative routes in the story guide, where their eligibility is evaluated. */
export function taskGroups(entry: Entry) {
    if (hasGroupTracking(entry.eventStory)) {return [];}
    const rows = eventObjectives(entry).map(row => {
        // Only expand explicitly numbered login steps. A claim window alone does not specify a count.
        const login = /\b(login|log[ -]?in|sign[ -]?in)\b/i.test(row.contentType + ' ' + row.content);
        const day = login && Number(row.content.match(/\bday\s+(\d+)\b/i)?.[1]);
        const first = eventDate(entry.eventDefinition?.schedule.startDate);
        const date = day && day <= 366 && first && !row.context?.startDate
            ? balanceDay(new Date(first.getFullYear(), first.getMonth(), first.getDate() + day - 1)) : '';
        return {
            title: row.content, key: storyCompletionKey(entry, row), done: storyRowDone(entry, row),
            category: login ? 'Limited tasks' : category(row.contentType),
            start: date || row.context?.startDate, end: date || row.context?.endDate,
        };
    });
    const groups = new Map<string, typeof rows>();
    for (const row of rows) {
        const id = [row.category, row.start, row.end].join('|');
        const group = groups.get(id) ?? [];
        group.push(row);
        groups.set(id, group);
    }
    return [...groups.values()].sort((a, b) => (a[0].start ?? '').localeCompare(b[0].start ?? '') ||
        Number(b[0].category === 'Story') - Number(a[0].category === 'Story'));
}

export function taskJobs(entry: Entry): Entry[] {
    const definition = entry.eventDefinition;
    const groups = taskGroups(entry);
    if (!definition || !groups.length) {return [entry];}
    const schedule = definition.schedule;
    return groups.map((rows, index) => {
        const { start, end } = rows[0];
        const release = eventDate(start), deadline = eventDate(end, true);
        const startDate = release && release.getTime() > (eventDate(schedule.startDate)?.getTime() ?? 0) ? start : schedule.startDate;
        const endDate = deadline && deadline.getTime() < (eventDate(schedule.endDate, true)?.getTime() ?? Infinity) ? end : schedule.endDate;
        return { ...entry, id: index ? entry.id + '#task-' + [rows[0].category, start, end].join('|') : entry.id,
            completed: entry.completed || rows.every(row => row.done),
            eventDefinition: {...definition, schedule: {...schedule, startDate: startDate ?? null, endDate: endDate ?? null}} };
    });
}

export function assignedDays(entry: Entry, plan: BalancedEvents): string[] {
    return taskJobs(entry).map(job => plan.assignments[balanceKey(job)]).filter(Boolean);
}

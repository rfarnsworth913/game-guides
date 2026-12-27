import { eventObjectives } from '@common/events/event-progress';
import { EventTaskCategory } from '@lib/enums/event-types.enum';
import { storyCompletionKey, storyRowDone } from '@common/quests/story-guide';
import { hasGroupTracking } from '@common/quests/story-group-progress';
import type { Entry } from '@lib/types/workspace.type';
import { balanceDay, balanceKey, type BalancedEvents } from './event-balance';
import { eventDate } from './event-calendar';

const labels = new Map<string, string>([
    [EventTaskCategory.Story, 'Story'], [EventTaskCategory.Limited, 'Limited tasks'],
    [EventTaskCategory.Login, 'Daily login'], [EventTaskCategory.CharacterTrial, 'Character trials'],
    [EventTaskCategory.Permanent, 'Permanent'], [EventTaskCategory.Other, 'Other'],
]);
function category(type: string) {
    const label = labels.get(type);
    if (label) {return label;}
    if (/\b(story|narrative|episode|main quest)\b/i.test(type)) {return 'Story';}
    if (/\b(login|log.in|sign.in|limited|daily|raid|challenge|mission)\b/i.test(type)) {return 'Limited tasks';}
    return 'Other';
}


export function taskGroups(entry: Entry) {
    const tracked = hasGroupTracking(entry.eventStory);
    const rows = eventObjectives(entry).map(row => {
        // Only expand explicitly numbered login steps. A claim window alone does not specify a count.
        const login = /\b(login|log[ -]?in|sign[ -]?in)\b/i.test(row.contentType + ' ' + row.content);
        const day = row.loginDay ?? (login && Number(row.content.match(/\bday\s+(\d+)\b/i)?.[1]));
        const first = eventDate(entry.eventDefinition?.schedule.startDate);
        const date = day && day <= 366 && first && !row.context?.startDate
            ? balanceDay(new Date(first.getFullYear(), first.getMonth(), first.getDate() + day - 1)) : '';
        const group = entry.eventStory?.groups?.find(item => item.id === row.groupId);
        const route = group?.routesEnabled && group.routes?.find(item => item.objectiveIds?.includes(row.id));
        return {
            id: row.id, loginDate: date, route: route ? route.title : '', prerequisites: row.context?.prerequisites ?? [],
            title: row.content, key: storyCompletionKey(entry, row), done: storyRowDone(entry, row),
            category: tracked ? 'Objectives' : day ? 'Daily login' : category(row.contentType),
            start: date || row.context?.startDate, end: date || row.context?.endDate,
        };
    });
    const pending = new Set(rows.filter(row => !row.done).map(row => row.id));
    const chosen = rows.find(row => row.route && row.done)?.route;
    const ready = rows.map(row => ({...row, blocked: !row.done && (!!chosen && !!row.route && chosen !== row.route || row.prerequisites.some(req => !!req.targetId && pending.has(req.targetId)))}));
    // Alternative paths share one assignment and the existing story completion rules.
    if (tracked) {return ready.length ? [ready] : [];}
    const groups = new Map<string, typeof ready>();
    for (const row of ready) {
        const id = [row.category, row.start, row.end].join('|');
        const group = groups.get(id) ?? [];
        group.push(row);
        groups.set(id, group);
    }
    return [...groups.values()].sort((a, b) => (a[0].start ?? '').localeCompare(b[0].start ?? '') ||
        Number(b[0].category === 'Story') - Number(a[0].category === 'Story')).flatMap(group => {
        // Keep linked work together and split independent stages into short sessions.
        if (!['Limited tasks','Other'].includes(group[0].category) || group.some(row => row.prerequisites.length)) {return [group];}
        const batches = [];
        for (let i = 0; i < group.length; i += 3) {batches.push(group.slice(i, i + 3));}
        return batches;
    });
}

export function taskJobs(entry: Entry): Entry[] {
    const definition = entry.eventDefinition;
    const groups = taskGroups(entry);
    if (!definition || !groups.length || hasGroupTracking(entry.eventStory)) {return [entry];}
    const schedule = definition.schedule;
    return groups.map((rows, index) => {
        const { start, end } = rows[0];
        const release = eventDate(start), deadline = eventDate(end, true);
        const startDate = release && release.getTime() > (eventDate(schedule.startDate)?.getTime() ?? 0) ? start : schedule.startDate;
        const endDate = deadline && deadline.getTime() < (eventDate(schedule.endDate, true)?.getTime() ?? Infinity) ? end : schedule.endDate;
        return { ...entry, id: index ? entry.id + '#task-' + rows[0].id : entry.id,
            completed: entry.completed || rows.every(row => row.done),
            eventDefinition: {...definition, schedule: {...schedule, startDate: startDate ?? null, endDate: endDate ?? null}} };
    });
}

export type DashboardObjective = Entry & { objectiveKey?: string; blocked?: string };

export function dashboardObjectives(entry: Entry, now: Date, plan: BalancedEvents | null): DashboardObjective[] {
    const groups = taskGroups(entry);
    if (!groups.length) {return [entry];}
    const jobs = taskJobs(entry);
    const today = balanceDay(now);
    const rows = groups.flat();

    const route = rows.find(row => row.route && row.done)?.route;
    const nextLogin = rows.find(row => row.loginDate && !row.done);
    const result: DashboardObjective[] = [];
    for (const [i, group] of groups.entries()) {
        if (plan && plan.assignments[balanceKey(jobs[i])] !== today) {continue;}
        for (const row of group) {
            if (row.route && row.route !== route) {continue;}
            if (!plan && row.loginDate && (row.loginDate > today || (row.done ? row.loginDate !== today : row !== nextLogin))) {continue;}
            if (!row.loginDate && ((eventDate(row.start)?.getTime() ?? 0) > now.getTime() ||
                (eventDate(row.end,true)?.getTime() ?? Infinity) <= now.getTime())) {continue;}
            result.push({...entry, name:entry.name + ' \u00b7 ' + row.title, completed:row.done,
                objectiveKey:row.key ?? row.id, blocked:!row.key ? 'Missing cycle' : row.blocked ? 'Complete prerequisite first' : ''});
        }
    }
    if (!route && rows.some(row => row.route) && !entry.completed) {
        result.push({...entry,blocked:'Choose a route in Events',name:entry.name + ' \u00b7 Choose a route'});
    }
    return result;
}

export function assignedDays(entry: Entry, plan: BalancedEvents): string[] {
    return taskJobs(entry).map(job => plan.assignments[balanceKey(job)]).filter(Boolean);
}

import { bonusDays } from '@common/events/bonus-days';
import { eventObjectives } from '@common/events/event-progress';
import { EventTaskCategory } from '@lib/enums/event-types.enum';
import { storyCompletionKey, storyRowDone } from '@common/quests/story-guide';
import { hasGroupTracking } from '@common/quests/story-group-progress';
import type { Entry } from '@lib/types/workspace.type';
import { balanceDay, balanceKey, type BalancedEvents } from './event-balance';
import { eventDate } from './event-calendar';

const labels = new Map<string, string>([
    [EventTaskCategory.Story, 'Story'], [EventTaskCategory.Limited, 'Limited tasks'],
    [EventTaskCategory.Stage, 'Stages'], [EventTaskCategory.LimitedMission, 'Limited Missions'],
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


/** Keep the full season in the planner and editor. Only the active cycle is actionable. */
export function currentCycle(entry: Entry, now: number): Entry {
    const story = entry.eventStory;
    if (entry.game !== 'endfield' || entry.eventDefinition?.classification.subType !== 'Echoes of War' ||
        !story?.rows.some(row => row.context?.startDate || row.context?.endDate)) {return entry;}
    const active = (start?: string | Date | null, end?: string | Date | null) =>
        (eventDate(start)?.getTime() ?? -Infinity) <= now && now < (eventDate(end, true)?.getTime() ?? Infinity);
    const schedule = entry.eventDefinition.schedule;
    const rows = active(schedule.startDate, schedule.endDate)
        ? story.rows.filter(row => active(row.context?.startDate, row.context?.endDate)) : [];
    return {...entry, eventStory: {...story, rows}};
}

export function taskGroups(entry: Entry) {
    const tracked = hasGroupTracking(entry.eventStory);
    const objectives = eventObjectives(entry);
    const numbered = !tracked && objectives.length > 0 && objectives.every(row => row.walkthroughStep && row.walkthroughDay);
    const walkthrough = numbered || (!tracked && objectives.every(row =>
        row.contentUrl?.startsWith('https://grandorder.gamepress.gg/p/') && row.contentUrl.includes('walkthrough')));
    if (numbered) {objectives.sort((a,b)=>(a.walkthroughStep ?? 0)-(b.walkthroughStep ?? 0));}
    let gate: string | undefined;
    const rows = objectives.map((row,index) => {
        if (numbered && row.context?.startDate) {gate = row.context.startDate;}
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
            step: walkthrough ? row.walkthroughStep ?? index + 1 : 0,
            walkthroughDay: numbered ? row.walkthroughDay : globalThis.undefined,
            raid: walkthrough && /^(King Santa|Neco 108) - Final Battle$/.test(row.content) ? row.content.split(' - ')[0] : '',
            title: row.content, key: storyCompletionKey(entry, row), done: storyRowDone(entry, row),
            notes:row.notes, reference: /^https?:\/\//i.test(row.contentUrl ?? '') && !walkthrough ? row.contentUrl : globalThis.undefined,
            category: numbered ? 'Walkthrough · Day ' + row.walkthroughDay : tracked ? 'Objectives' : day ? 'Daily login' : category(row.contentType),
            start: date || row.context?.startDate || gate, end: date || row.context?.endDate,
        };
    });
    const pending = new Set(rows.filter(row => !row.done).map(row => row.id));
    const chosen = rows.find(row => row.route && row.done)?.route;
    const ready = rows.map(row => ({...row, blocked: !row.done && (!!chosen && !!row.route && chosen !== row.route || row.prerequisites.some(req => !!req.targetId && pending.has(req.targetId)))}));
    // Alternative paths share one assignment and the existing story completion rules.
    if (tracked) {return ready.length ? [ready] : [];}
    // Keep untimed walkthrough steps with the preceding release across task types.
    if (walkthrough && !ready.some(row => row.loginDate)) {
        const releases: (typeof ready)[] = [];
        for (const row of ready) {
            const current = releases.at(-1);
            if (!current || current[0].end !== row.end || (numbered ? current[0].walkthroughDay !== row.walkthroughDay :
                row.start && current[0].start !== row.start)) {
                releases.push([row]);
            } else {current.push(row);}
        }
        return releases;
    }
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
        if (!['Limited tasks','Other','Stages','Limited Missions'].includes(group[0].category) ||
            group.some(row => row.prerequisites.length)) {return [group];}
        const batches = [];
        for (let i = 0; i < group.length; i += 3) {batches.push(group.slice(i, i + 3));}
        return batches;
    });
}

// Relative effort per outstanding objective, independent of the daily slot count.
export function taskEffort(group: ReturnType<typeof taskGroups>[number]): number {
    const category = group[0]?.category;
    const points = category === 'Daily login' ? 1 :
        category === 'Story' || category?.startsWith('Walkthrough') ? 5 :
        category === 'Stages' ? 3 : 2;
    return group.filter(row => !row.done).length * points;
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

export type DashboardObjective = Entry & { parentName?: string; objectiveTitle?: string; objectiveKey?: string; blocked?: string; loginDayKey?: string };

/** A late claim consumes today's slot even if the original release was days ago. */
export function loginForDay(entry: Entry, groups: ReturnType<typeof taskGroups>, jobs: Entry[], day: string, plan: BalancedEvents | null) {
    const claims = groups.flatMap((group, i) => group.filter(row => row.loginDate).map(row => ({
        row, assigned: plan?.assignments[balanceKey(jobs[i])]
    })));
    if (!claims.length) {return null;}
    if (entry.lastLogin?.day === day) {
        const saved = claims.find(item => item.row.key === entry.lastLogin?.key);
        if (saved) {return saved.row;}
    }
    if (plan) {return claims.find(item => item.assigned === day)?.row ?? null;}
    return claims.find(({row}) => row.loginDate <= day && !row.done)?.row ??
        claims.find(({row}) => row.loginDate === day)?.row ?? null;
}

export function dashboardObjectives(entry: Entry, now: Date, plan: BalancedEvents | null): DashboardObjective[] {
    const bonus = bonusDays(entry,now.getTime());
    if (bonus) {return bonus.key ? [{...entry, completed:bonus.done, objectiveKey:bonus.key}] : [];}
    const groups = taskGroups(entry);
    if (!groups.length) {return [entry];}
    const jobs = taskJobs(entry);
    const today = balanceDay(now);
    const rows = groups.flat();

    const route = rows.find(row => row.route && row.done)?.route;
    const nextLogin = loginForDay(entry, groups, jobs, today, plan);
    const result: DashboardObjective[] = [];
    for (const [i, group] of groups.entries()) {
        if (plan && plan.assignments[balanceKey(jobs[i])] !== today && !(nextLogin && group.includes(nextLogin))) {continue;}
        if (group[0].step && (eventDate(group[0].start)?.getTime() ?? 0) > now.getTime()) {continue;}
        for (const row of group) {
            if (row.route && row.route !== route) {continue;}
            if (row.loginDate && row !== nextLogin) {continue;}
            if (!row.loginDate && ((eventDate(row.start)?.getTime() ?? 0) > now.getTime() ||
                (eventDate(row.end,true)?.getTime() ?? Infinity) <= now.getTime())) {continue;}
            result.push({...entry, parentName:entry.name, objectiveTitle:row.title, name:entry.name + ' \u00b7 ' + row.title, completed:row.done,
                ...(row.loginDate ? {loginDayKey:today} : {}),
                objectiveKey:row.key ?? row.id, blocked:!row.key ? 'Missing cycle' : row.blocked ? 'Complete prerequisite first' : ''});
        }
    }
    if (!route && rows.some(row => row.route) && !entry.completed) {
        result.push({...entry,parentName:entry.name,objectiveTitle:'Choose a route',blocked:'Choose a route in Events',name:entry.name + ' \u00b7 Choose a route'});
    }
    return result;
}

export function assignedDays(entry: Entry, plan: BalancedEvents): string[] {
    if (bonusDays(entry,Date.parse(plan.start))) {
        const prefix = balanceKey(entry)+'#bonus-';
        return [...new Set(Object.entries(plan.assignments).filter(([id]) => id.startsWith(prefix)).map(([,date]) => date))].sort();
    }
    return taskJobs(entry).filter(job => entry.completed || !job.completed)
        .map(job => plan.assignments[balanceKey(job)]).filter(Boolean);
}

import { EventRecurrence } from '@lib/enums/event-types.enum';
import { bonusDays } from '@common/events/bonus-days';
import { taskJobs, taskGroups, taskEffort } from './event-tasks';
import type { Entry } from '@lib/types/workspace.type';
import { balanceDay, balanceEvents, balanceKey, type BalanceOptions } from './event-balance';
import { eventDate } from './event-calendar';
import { readEventPlan, writeEventPlan } from './event-plan-preferences';

/** Calendar and dashboards share the same planning horizon, identity and stable saved assignments. */
export function eventPlanning(entries: Entry[], now: Date, account: string, scope: string, options: BalanceOptions) {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 30);
    const pins = {...options.pins};
    const bonuses = entries.map(entry => bonusDays(entry,now.getTime()));
    const batches = entries.map((entry,index) => {
        const bonus = bonuses[index];
        const definition = entry.eventDefinition;
        if (entry.game === 'silver-palace' && definition?.schedule.recurrence === EventRecurrence.Daily &&
            (eventDate(definition.schedule.startDate)?.getTime() ?? Infinity) <= now.getTime() &&
            (eventDate(definition.schedule.endDate, true)?.getTime() ?? 0) > now.getTime()) {
            pins[balanceKey(entry)] ??= balanceDay(now);
        }
        if (!bonus || !definition) {return taskJobs(entry);}
        // Each reset is a fixed slot. Missed days never enter the backlog.
        const jobs: Entry[] = [];
        for (let i = Math.max(bonus.first,bonus.current); i <= bonus.last; i++) {
            const release = new Date(Math.max(start.getTime(),bonus.start,i*86400000+bonus.offset));
            if (release >= end || now.getTime() >= bonus.end) {break;}
            const date = balanceDay(release);
            if (jobs.at(-1)?.eventDefinition?.schedule.startDate === date) {continue;}
            const job = {...entry,id:entry.id+'#'+bonus.keyFor(i),completed:!!entry.storyRowCompletion?.[bonus.keyFor(i)],
                eventDefinition:{...definition,schedule:{...definition.schedule,startDate:date,endDate:date}}};
            pins[balanceKey(job)] = date;
            jobs.push(job);
        }
        return jobs;
    });
    const groups = entries.map((entry,i) => bonuses[i] ? [] : taskGroups(entry));
    const weights = new Map<string,number>();
    const parents = new Map<string,string>();
    const dependencies = new Map<string,string[]>();
    const logins = new Map<string,Entry>();
    for (const [index, eventGroups] of groups.entries()) {
        const jobs = batches[index];
        const parent = balanceKey(entries[index]);
        for (const job of jobs) {
            parents.set(balanceKey(job), parent);
            const quick = bonuses[index] || /^(web login|login)$/i.test(job.eventDefinition?.classification.subType ?? '');
            weights.set(balanceKey(job), job.completed ? 0 : quick ? 1 : 2);
        }
        const keys = new Map<string,string>();
        eventGroups.forEach((group,i) => {
            const key = balanceKey(jobs[i]);
            weights.set(key,jobs[i].completed ? 0 : taskEffort(group));
            if (group[0].loginDate) {logins.set(key,entries[index]);}
            for (const row of group) {keys.set(row.id,key);}
        });
        eventGroups.forEach((group,i) => {
            const key = balanceKey(jobs[i]);
            const required = group.flatMap(row => row.prerequisites.map(req => keys.get(req.targetId ?? '')))
                .filter((id): id is string => !!id && id !== key);
            if (required.length) {dependencies.set(key,[...new Set(required)]);}
        });
    }
    function active(entry:Entry) {
        return (eventDate(entry.eventDefinition?.schedule.endDate, true)?.getTime() ?? Infinity) > now.getTime() &&
        (eventDate(entry.eventDefinition?.schedule.startDate, false)?.getTime() ?? 0) < end.getTime();
    }
    const relevant = batches.flat().filter(job => active(logins.get(balanceKey(job)) ?? job));
    const signature = JSON.stringify({ version: 3, datePolicy: 'local-calendar-end-2359-v1', account, scope, today: balanceDay(now), pins: options.pins ?? {}, capacity: options.maxPerDay ?? 0,
        ...(options.preferWeekdays ? { preferWeekdays: true } : {}),
        ...(options.latePins?.length ? {latePins: options.latePins} : {}),
        entries: relevant.map(entry => ({ key: balanceKey(entry), dependencies:dependencies.get(balanceKey(entry)), start: entry.eventDefinition?.schedule.startDate, end: entry.eventDefinition?.schedule.endDate, schedule: entry.eventDefinition?.schedule })).sort((a, b) => a.key.localeCompare(b.key)) });
    const key = `gg-event-plan-v1:${account}:${scope || 'global'}`;
    const resolve = (force: boolean, persist: boolean) => {
        const saved = !force && readEventPlan(key, signature, balanceDay(start), balanceDay(end));
        if (saved) {return saved;}
        const previous = force ? null : readEventPlan(key, signature, balanceDay(start), balanceDay(end), true);
        const nextClaim = new Map<Entry,Date>();
        const scheduled = relevant.map(job => {
            const parent = logins.get(balanceKey(job));
            if (!parent || !job.eventDefinition || job.completed) {return job;}
            const schedule = job.eventDefinition.schedule;
            const claimed = parent.lastLogin?.day === balanceDay(start) && parent.storyRowCompletion?.[parent.lastLogin.key];
            const first = nextClaim.get(parent) ?? (claimed ? new Date(start.getFullYear(),start.getMonth(),start.getDate()+1) : start);
            const pinned = eventDate(options.pins?.[balanceKey(job)]);
            const date = new Date(Math.max(first.getTime(),eventDate(schedule.startDate)?.getTime() ?? 0, pinned?.getTime() ?? 0));
            nextClaim.set(parent,new Date(date.getFullYear(),date.getMonth(),date.getDate()+1));
            const expiry = parent.eventDefinition?.schedule.endDate;
            const day = balanceDay(date);
            const boundary = eventDate(expiry,true);
            const endDate = expiry && boundary && boundary < eventDate(day,true)! ? expiry : day;
            return {...job,eventDefinition:{...job.eventDefinition,schedule:{...schedule,startDate:day,endDate}}};
        });
        const plan = balanceEvents(scheduled, now, { start, end }, {...options,pins,weights,parents}, previous);
        // Exchange only equivalent slots, retaining capacity, pins and previous assignments.
        for (const jobs of batches) {
            if (jobs.length < 2) {continue;}
            const windows = new Map<string, string[]>();
            for (const job of jobs) {
                const id = balanceKey(job);
                if (!plan.assignments[id] || job.completed || options.pins?.[id] || previous?.assignments[id]) {continue;}
                const window = JSON.stringify(job.eventDefinition?.schedule);
                const ids = windows.get(window) ?? [];
                ids.push(id);
                windows.set(window, ids);
            }
            for (const ids of windows.values()) {
                const days = ids.map(id => plan.assignments[id]).sort();
                ids.forEach((id, i) => {plan.assignments[id] = days[i];});
            }
        }
        for (const [id,parent] of logins) {
            if (plan.unscheduled[id] && parent.eventDefinition?.schedule.endDate) {
                const job = scheduled.find(item => balanceKey(item) === id);
                const release = eventDate(job?.eventDefinition?.schedule.startDate);
                const expiry = eventDate(parent.eventDefinition.schedule.endDate,true);
                if (release && expiry && release >= expiry) {plan.unscheduled[id] = 'Not enough login days remain before expiry.';}
            }
        }
        const byKey = new Map(scheduled.map(job => [balanceKey(job),job]));
        // A prerequisite may fall on the same day. The checkbox stays locked until it is done.
        const visited = new Set<string>();
        function findSlot(first:string, deadline:Date | null) {
            if (!deadline) {return '';}
            for (let date = eventDate(first)!; date < end && date < deadline; date = new Date(date.getFullYear(),date.getMonth(),date.getDate()+1)) {
                const day = balanceDay(date);
                const count = Object.entries(plan.assignments).filter(([id,value]) => value === day && !byKey.get(id)?.completed).length;
                if (count < plan.dailyLimit) {return day;}
            }
            return '';
        }
        function enforce(key:string) {
            if (visited.has(key)) {return;}
            visited.add(key);
            const day = plan.assignments[key];
            if (!day || byKey.get(key)?.completed) {return;}
            for (const required of dependencies.get(key) ?? []) {
                enforce(required);
                if (byKey.get(required)?.completed) {continue;}
                const earliest = plan.assignments[required];
                if (earliest && plan.assignments[key] >= earliest) {continue;}
                const endDate = eventDate(byKey.get(key)?.eventDefinition?.schedule.endDate,true);
                const slot = earliest && !options.pins?.[key] && !logins.has(key) && findSlot(earliest,endDate);
                if (slot) {plan.assignments[key] = slot; continue;}
                Reflect.deleteProperty(plan.assignments,key);
                plan.unscheduled[key] = 'Complete the prerequisite or free a later day.';
                break;
            }
        }
        for (const key of dependencies.keys()) {enforce(key);}
        if (persist && relevant.length) {writeEventPlan(key, signature, plan);}
        return plan;
    };
    return { signature, resolve: (force = false) => resolve(force, true),
        // Dashboard projections may be empty or incomplete while loading; only the calendar owns saved plans.
        preview: () => resolve(false, false) };
}

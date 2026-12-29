import {eventCycle} from '@common/events/event-definition';
import { EventAvailability, EventRecurrence } from '@lib/enums/event-types.enum';
import type { Entry } from '@lib/types/workspace.type';
import { eventDate } from './event-calendar';

export const balanceKey = (entry: Pick<Entry, 'game' | 'id'> & Partial<Pick<Entry, 'eventDefinition'>>) => `${entry.game}/${entry.id}${entry.eventDefinition && eventCycle(entry.eventDefinition) ? '@' + eventCycle(entry.eventDefinition) : ''}`;
export const balanceDay = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const bufferDays = 7;
type Job = { key: string; first: number; last: number; preferred: number; actualLast: number };
export type BalancedEvents = { assignments: Record<string, string>; unscheduled: Record<string, string>; dailyLimit: number; start: string; end: string; conflicts?: string[] };
export type BalanceOptions = { parents?: ReadonlyMap<string,string>; weights?: ReadonlyMap<string,number>; maxPerDay?: number; pins?: Record<string, string>; latePins?: string[]; preferWeekdays?: boolean };

/** Improve a feasible plan without displacing pins or exceeding the negotiated deadline windows. */
function spreadSessions(jobs: Job[], assigned: Map<string, number>, days: Date[], loads: number[], capacity: number,
    pins: Record<string,string>, parents: ReadonlyMap<string,string>, weight: (key: string) => number, weekdays: boolean) {
    const sessions = days.map(() => new Map<string,number>());
    const effort = days.map(() => 0);
    const movable = days.map(() => new Set<Job>());
    const parent = (key: string) => parents.get(key) ?? key;
    const count = (day: number, key: string) => sessions[day].get(parent(key)) ?? 0;
    function record(day: number, key: string, delta: number) {
        sessions[day].set(parent(key), count(day,key) + delta);
        effort[day] += weight(key) * delta;
    }
    for (const [key,date] of Object.entries(pins)) {
        const day = days.findIndex(item => balanceDay(item) === date);
        if (day >= 0 && weight(key)) {record(day,key,1);}
    }
    const flexible = jobs.filter(job => assigned.has(job.key) && job.first < job.last);
    for (const [key,day] of assigned) {record(day,key,1);}
    for (const job of flexible) {movable[assigned.get(job.key)!].add(job);}
    const weekend = days.map(date => [0,6].includes(date.getDay()));
    function move(job: Job, to: number) {
        const from = assigned.get(job.key)!;
        record(from,job.key,-1);
        record(to,job.key,1);
        loads[from]--;
        loads[to]++;
        movable[from].delete(job);
        movable[to].add(job);
        assigned.set(job.key,to);
    }
    // Prefer fewer same-event pairs, then lower total squared daily effort.
    // Swaps allow improvements even when every available day is full.
    for (const job of flexible) {
        const from = assigned.get(job.key)!;
        const best: {day:number; pairs:number; gain:number; swap?:Job} = {day:from, pairs:0, gain:0};
        for (let to = job.first; to <= job.last; to++) {
            if (to === from || (weekdays && weekend[to] && !weekend[from])) {continue;}
            const saved = count(from,job.key) - 1 - count(to,job.key);
            const consider = (other?: Job) => {
                const reduction = saved + (other ? count(to,other.key) - 1 - count(from,other.key) : 0);
                const change = weight(job.key) - (other ? weight(other.key) : 0);
                const improvement = change * (effort[from] - effort[to] - change);
                if (reduction > best.pairs || (reduction === best.pairs && improvement > best.gain)) {
                    best.day = to;
                    best.pairs = reduction;
                    best.gain = improvement;
                    best.swap = other;
                }
            };
            if (loads[to] < capacity) {consider();}
            for (const other of movable[to]) {
                if (from < other.first || from > other.last || parent(other.key) === parent(job.key) ||
                    (weekdays && weekend[from] && !weekend[to])) {continue;}
                consider(other);
            }
        }
        if (best.day !== from) {
            move(job,best.day);
            if (best.swap) {move(best.swap,from);}
        }
    }
}

/** One job per event or task group. Binary-search EDF feasibility minimizes the peak daily count. */
export function balanceEvents(entries: readonly Entry[], now: Date, range?: { start: Date; end: Date } | null, options: BalanceOptions = {}, previous?: BalancedEvents | null): BalancedEvents {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const start = range && range.start > today ? range.start : today;
    const until = range?.end ?? new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30);
    const days: Date[] = [];
    for (let date = new Date(start); date < until; date = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1)) {days.push(date);}
    const result: BalancedEvents = { assignments: {}, unscheduled: {}, dailyLimit: options.maxPerDay ?? 0, start: balanceDay(start), end: balanceDay(until), conflicts: [] };
    const jobs: Job[] = [];
    const pinnedLoads = days.map(() => 0);
    for (const entry of entries) {
        const key = balanceKey(entry), release = eventDate(entry.eventDefinition?.schedule.startDate, false), deadline = eventDate(entry.eventDefinition?.schedule.endDate, true);
        const manual = options.pins?.[key];
        const pin = manual || previous?.assignments[key];
        if (pin) {
            const index = days.findIndex(day => balanceDay(day) === pin);
            const date = index >= 0 ? days[index] : null;
            const next = date ? new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1) : null;
            const confirmedLate = manual && options.latePins?.includes(key);
            if (!date || !next || (release && release >= next) || (deadline && !confirmedLate && (date >= deadline || (!entry.completed && deadline <= now)))) {
                if (manual) {result.unscheduled[key] = 'Pinned date conflicts with availability, deadline, or the planning range.'; continue;}
            } else {
                result.assignments[key] = pin;
                if (!entry.completed) {pinnedLoads[index]++;}
                continue;
            }
        }
        if (entry.completed) {continue;}
        if (!deadline || (entry.eventDefinition?.schedule.startDate && !release) || (release && deadline <= release)) {result.unscheduled[key] = 'A valid deadline is needed to suggest a day.'; continue;}
        if (deadline <= now) {result.unscheduled[key] = 'This event has expired.'; continue;}
        const available = days.flatMap((date, index) => {
            const end = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
            return date < deadline && (!release || release < end) ? [index] : [];
        });
        if (!available.length) {result.unscheduled[key] = 'No available day in the planning range.'; continue;}
        // Avoid filling today's freed slots on refresh unless there is no later opportunity.
        const target = new Date(deadline.getTime() - 1);
        target.setDate(target.getDate() - bufferDays);
        if (previous && available.length > 1 && available[0] === 0 &&
            !(release && release <= target && target < days[1])) {available.shift();}
        const preferred = available.filter(index => days[index] <= target).at(-1) ?? available[0];
        const actualLast = available[available.length - 1];
        const definition = entry.eventDefinition;
        // Keep short events flexible. A longer event already inside its buffer is due today.
        const buffered = definition?.classification.availability === EventAvailability.Limited &&
            definition.schedule.recurrence === EventRecurrence.None &&
            (release ? balanceDay(release) <= balanceDay(target) : days[available[0]] <= target);
        jobs.push({ key, first: available[0], last: buffered ? preferred : actualLast, preferred, actualLast });
    }
    const pinnedPeak = Math.max(0, ...pinnedLoads);
    if (options.maxPerDay && pinnedPeak > options.maxPerDay) {result.conflicts!.push('Pinned tasks exceed the daily limit. Move a pinned task or increase the limit.');}
    if (!jobs.length) {result.dailyLimit ||= pinnedPeak; return result;}
    jobs.sort((a, b) => a.first - b.first || a.last - b.last || a.key.localeCompare(b.key));
    const schedule = (capacity: number, early = false, partial = false): Map<string, number> | null => {
        const assigned = new Map<string, number>();
        const ready: Job[] = [];
        let cursor = 0;
        for (let day = 0; day < days.length; day++) {
            while (cursor < jobs.length && jobs[cursor].first <= day) {ready.push(jobs[cursor++]);}
            const due = (job: Job) => early ? job.preferred : job.last;
            ready.sort((a, b) => due(a) - due(b) || a.actualLast - b.actualLast || a.key.localeCompare(b.key));
            while (ready.length && due(ready[0]) < day) {if (!partial) {return null;} ready.shift();}
            for (let slot = pinnedLoads[day]; slot < capacity && ready.length; slot++) {assigned.set(ready.shift()!.key, day);}
        }
        return partial || assigned.size === jobs.length ? assigned : null;
    };
    let low = Math.max(1, pinnedPeak), high = jobs.length + pinnedPeak;
    while (low < high) {
        const capacity = Math.floor((low + high) / 2);
        if (schedule(capacity)) {high = capacity;} else {low = capacity + 1;}
    }
    const capacity = options.maxPerDay || low;
    let fallback: Map<string, number> | null = null;
    // A fixed cap can make the buffered windows infeasible. Keep each buffer that
    // still fits without displacing a task past its real deadline.
    if (capacity < low) {
        const buffered = jobs.filter(job => job.last < job.actualLast);
        for (const job of buffered) {job.last = job.actualLast;}
        let feasible = schedule(capacity, false, true)!;
        // Preserve the real-deadline schedule's task set even if the cap is too low for all tasks.
        for (const job of buffered) {
            const day = feasible.get(job.key);
            if (day === globalThis.undefined) {continue;}
            job.last = job.preferred;
            if (day <= job.last) {continue;}
            const candidate = schedule(capacity, false, true)!;
            if ([...feasible.keys()].every(key => candidate.has(key))) {feasible = candidate;}
            else {job.last = job.actualLast;}
        }
        fallback = feasible;
    }
    const assigned = schedule(capacity, true) ?? fallback ?? schedule(capacity)!;
    for (const job of jobs) {if (!assigned.has(job.key)) {result.unscheduled[job.key] = 'Daily task limit leaves no available day before the deadline.';}}
    const loads = [...pinnedLoads];
    for (const day of assigned.values()) {loads[day]++;}
    const effort = days.map(() => 0);
    const weight = (key:string) => options.weights?.get(key) ?? 1;
    for (const [key, day] of assigned) {effort[day] += weight(key);}
    for (const [key, date] of Object.entries(result.assignments)) {
        const day = days.findIndex(item => balanceDay(item) === date);
        if (day >= 0) {effort[day] += weight(key);}
    }
    // Move flexible tasks out of crowded days without increasing the optimal peak.
    let changed = true;
    const flexible = [...jobs].sort((a, b) => (b.last - b.first) - (a.last - a.first) || a.key.localeCompare(b.key));
    while (changed) {
        changed = false;
        for (const job of flexible) {
            if (!assigned.has(job.key)) {continue;}
            const current = assigned.get(job.key)!;
            let target = current;
            const size = weight(job.key);
            const limit = size > 1 && job.preferred === job.first && job.last === job.actualLast
                ? job.last : Math.max(job.preferred, current);
            for (let day = job.first; day <= limit; day++) {
                if (loads[day] < loads[target] || (loads[day] === loads[target] && effort[day] < effort[target])) {target = day;}
            }
            if (loads[target] + 1 < loads[current] ||
                (loads[target] + 1 === loads[current] && effort[target] + size < effort[current])) {
                effort[current] -= size;
                effort[target] += size;
                loads[current]--; loads[target]++; assigned.set(job.key, target); changed = true;
            }
        }
    }
    if (options.preferWeekdays) {
        const occupants = days.map(() => new Set<Job>());
        for (const job of jobs) {const day = assigned.get(job.key); if (day !== globalThis.undefined) {occupants[day].add(job);}}
        // Move weekend tasks to weekday capacity, rearranging flexible weekday tasks if necessary.
        // Manual pins are absent from occupants, so their dates cannot be moved by this search.
        const moveToWeekday = (job: Job, visited: Set<number>): boolean => {
            const candidates = days.flatMap((date, day) => day >= job.first && day <= job.last && date.getDay() !== 0 && date.getDay() !== 6 ? [day] : [])
                .sort((a, b) => loads[a] - loads[b] || a - b);
            for (const day of candidates) {
                if (visited.has(day)) {continue;}
                visited.add(day);
                if (loads[day] >= capacity && ![...occupants[day]].some(other => moveToWeekday(other, visited))) {continue;}
                const previous = assigned.get(job.key)!;
                occupants[previous].delete(job); occupants[day].add(job);
                loads[previous]--; loads[day]++; assigned.set(job.key, day);
                return true;
            }
            return false;
        };
        for (const job of [...jobs].sort((a, b) => a.last - b.last || a.key.localeCompare(b.key))) {
            const day = assigned.get(job.key);
            if (day !== globalThis.undefined && [0, 6].includes(days[day].getDay())) {moveToWeekday(job, new Set());}
        }
    }
    if (options.parents) {
        spreadSessions(jobs, assigned, days, loads, capacity, result.assignments, options.parents, weight, !!options.preferWeekdays);
    }
    result.dailyLimit = capacity;
    for (const [key, day] of assigned) {result.assignments[key] = balanceDay(days[day]);}
    return result;
}

import { eventFixture } from '@common/testing/event-fixture';
import { EventAvailability, EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import type { Entry } from '@lib/types/workspace.type';
import { balanceDay, balanceEvents, balanceKey } from './event-balance';
import { EVENT_SCHEDULES } from '@lib/constants/event-schedules.constants';
import { occursOn } from './event-calendar';

const now = new Date(2026, 10, 17, 12);
const range = { start: new Date(2026, 10, 17), end: new Date(2026, 10, 20) };
const event = (id: string, startDate = '2026-11-17', endDate = '2026-11-19'): Entry => ({ id, game: 'genshin', kind: 'events', name: id, notes: '', category: '', rarity: 1, order: 0, day: '', members: [], requirements: [], completed: false, quantity: 0, target: 0, eventDefinition: eventFixture(id, { startDate: startDate || null, endDate: endDate || null, recurrence: 'none' as EventRecurrence }, { id: id, classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) });

describe('Balanced event scheduling', () => {
    it('swaps sessions on full days to separate events and balance effort', () => {
        const entries = ['a1','a2','b1','b2'].map(id => event(id, '2026-11-17', '2026-11-18'));
        const parents = new Map(entries.map(item => [balanceKey(item), item.id[0]]));
        const weights = new Map(entries.map(item => [balanceKey(item), item.id.endsWith('1') ? 10 : 1]));
        const plan = balanceEvents(entries, now, range, {parents, weights, maxPerDay:2});
        const days = entries.map(item => plan.assignments[balanceKey(item)]);
        expect(days[0]).not.toBe(days[1]);
        expect(days[0]).not.toBe(days[2]);
        expect(days[0]).toBe(days[3]);
        expect(plan.unscheduled).toEqual({});
    });

    it('respects pins and allows multiple sessions on the last available day', () => {
        const entries = ['a','b','c'].map(id => event(id, '2026-11-17', '2026-11-18'));
        const parents = new Map(entries.map(item => [balanceKey(item), 'shared']));
        const pins = {'genshin/a':'2026-11-18'};
        const plan = balanceEvents(entries, now, range, {parents, pins, maxPerDay:2});
        expect(plan.assignments).toMatchObject(pins);
        expect(new Set(Object.values(plan.assignments)).size).toBe(2);
        expect(plan.unscheduled).toEqual({});
    });
    it('separates heavy groups when several days have equal free capacity', () => {
        const jobs = ['a','b','c','d'].map(id => event(id));
        const weights = new Map(jobs.slice(0,2).map(job => [balanceKey(job), 5]));
        const plan = balanceEvents(jobs,now,range,{weights});
        expect(plan.assignments[balanceKey(jobs[0])]).not.toBe(plan.assignments[balanceKey(jobs[1])]);
        expect(plan.dailyLimit).toBe(2);
    });

    it('sizes automatic capacity to leave a full week for limited events', () => {
        const entries = Array.from({ length: 6 }, (_, index) => event(String(index), '2026-11-17', '2026-11-25'));
        const plan = balanceEvents(entries, now);
        expect(plan.dailyLimit).toBe(3);
        expect(Object.values(plan.assignments).sort()).toEqual([
            '2026-11-17', '2026-11-17', '2026-11-17', '2026-11-18', '2026-11-18', '2026-11-18',
        ]);
    });
    it('keeps a weekend buffer ahead of weekday preference and preserves manual dates', () => {
        const entries = [event('launch', '2026-11-21', '2026-11-28'), event('manual', '2026-11-21', '2026-11-28')];
        const plan = balanceEvents(entries, now, null, { preferWeekdays: true, pins: { 'genshin/manual': '2026-11-28' } });
        expect(plan.assignments).toEqual({ 'genshin/launch': '2026-11-21', 'genshin/manual': '2026-11-28' });
    });
    it('retains buffers when unrelated single-day tasks exceed the cap', () => {
        const entries = [event('a', '2026-11-17', '2026-11-17'), event('b', '2026-11-17', '2026-11-17'),
            event('long', '2026-11-18', '2026-11-25'), event('short', '2026-11-18', '2026-11-19')];
        const plan = balanceEvents(entries, now, null, { maxPerDay: 1 });
        expect(plan.assignments['genshin/long']).toBe('2026-11-18');
        expect(plan.assignments['genshin/short']).toBe('2026-11-19');
        expect(Object.keys(plan.unscheduled)).toEqual(['genshin/b']);
    });
    it('relaxes only the blocked buffer under a fixed daily limit', () => {
        const entries = [event('today', '2026-11-17', '2026-11-17'), event('blocked', '2026-11-17', '2026-11-24'),
            event('next', '2026-11-18', '2026-11-25')];
        const plan = balanceEvents(entries, now, null, { maxPerDay: 1 });
        expect(plan.assignments).toEqual({ 'genshin/today': '2026-11-17', 'genshin/next': '2026-11-18', 'genshin/blocked': '2026-11-19' });
        expect(plan.unscheduled).toEqual({});
    });
    const weekendRange = { start: new Date(2026, 10, 20), end: new Date(2026, 10, 24) };
    const friday = new Date(2026, 10, 20, 12);
    it('uses available weekday capacity before weekends without exceeding the daily maximum', () => {
        const entries = Array.from({ length: 4 }, (_, index) => event(String(index), '2026-11-20', '2026-11-23'));
        const plan = balanceEvents(entries, friday, weekendRange, { maxPerDay: 2, preferWeekdays: true });
        expect(Object.values(plan.assignments).sort()).toEqual(['2026-11-20', '2026-11-20', '2026-11-23', '2026-11-23']);
        expect(plan.dailyLimit).toBe(2); expect(plan.unscheduled).toEqual({});
        expect(balanceEvents(entries, friday, weekendRange, { preferWeekdays: false })).toEqual(balanceEvents(entries, friday, weekendRange));
    });
    it('uses weekends when weekday capacity is insufficient and retains daily tasks and manual weekend dates', () => {
        const entries = Array.from({ length: 4 }, (_, index) => event(String(index), '2026-11-20', '2026-11-23'));
        const plan = balanceEvents(entries, friday, weekendRange, { maxPerDay: 1, preferWeekdays: true });
        expect(Object.values(plan.assignments).sort()).toEqual(['2026-11-20', '2026-11-21', '2026-11-22', '2026-11-23']);
        const fixed = balanceEvents([event('pinned', '2026-11-20', '2026-11-23'), event('daily', '2026-11-22', '2026-11-22'), ...entries], friday, weekendRange,
            { maxPerDay: 2, preferWeekdays: true, pins: { 'genshin/pinned': '2026-11-21' } });
        expect(fixed.assignments['genshin/pinned']).toBe('2026-11-21'); expect(fixed.assignments['genshin/daily']).toBe('2026-11-22');
        expect(fixed.unscheduled).toEqual({});
        for (const day of Object.values(fixed.assignments)) {expect(Object.values(fixed.assignments).filter(value => value === day).length).toBeLessThanOrEqual(2);}
    });
    it('matches the minimum weekend workload for small availability windows, including weekday rearrangements', () => {
        let seed = 17;
        const random = (limit: number) => {seed = (seed * 1664525 + 1013904223) % 4294967296; return seed % limit;};
        for (let sample = 0; sample < 40; sample++) {
            const windows = Array.from({ length: 6 }, () => {const first = random(4); return { first, last: first + random(4 - first) };});
            const entries = windows.map((window, index) => event(String(index), `2026-11-${20 + window.first}`, `2026-11-${20 + window.last}`));
            const plan = balanceEvents(entries, friday, weekendRange, { preferWeekdays: true });
            let minimum = Infinity;
            const loads = [0, 0, 0, 0];
            const enumerate = (index: number, weekends: number) => {
                if (weekends >= minimum) {return;}
                if (index === windows.length) {minimum = weekends; return;}
                for (let day = windows[index].first; day <= windows[index].last; day++) {
                    if (loads[day] >= plan.dailyLimit) {continue;}
                    loads[day]++; enumerate(index + 1, weekends + Number(day === 1 || day === 2)); loads[day]--;
                }
            };
            enumerate(0, 0);
            expect(Object.keys(plan.assignments)).toHaveLength(entries.length);
            expect(Object.values(plan.assignments).filter(day => day === '2026-11-21' || day === '2026-11-22')).toHaveLength(minimum);
            expect(balanceEvents([...entries].reverse(), friday, weekendRange, { preferWeekdays: true })).toEqual(plan);
        }
    });
    it('keeps each game’s daily task on its labeled day instead of balancing it past midnight', () => {
        const current = new Date(2026, 10, 23, 0, 30);
        const entries = Object.entries(EVENT_SCHEDULES).flatMap(([game, eventSchedule]) => ['2026-11-23', '2026-11-24'].map(date => ({ ...event(`${game}-${date}`, date, date), game, eventDefinition: eventFixture(event(`${game}-${date}`, date, date).name, { ...event(`${game}-${date}`, date, date).eventDefinition?.schedule, recurrence: 'daily' as EventRecurrence }, { classification: { type: 'activity' as EventType, availability: 'permanent' as EventAvailability } }) })));
        const before = structuredClone(entries);
        const plan = balanceEvents(entries, current);
        for (const entry of entries) {
            expect(plan.assignments[balanceKey(entry)]).toBe(entry.eventDefinition?.schedule.startDate);
            expect(occursOn(entry, new Date(2026, 10, 23))).toBe(entry.eventDefinition?.schedule.startDate === '2026-11-23');
        }
        expect(entries).toEqual(before);
    });
    it('minimizes daily load and preserves the input catalog and dates', () => {
        const entries = Array.from({ length: 6 }, (_, index) => event(String(index)));
        const before = structuredClone(entries);
        const plan = balanceEvents(entries, now, range);
        expect(plan.dailyLimit).toBe(2);
        expect(Object.values(plan.assignments).sort()).toEqual(['2026-11-17', '2026-11-17', '2026-11-18', '2026-11-18', '2026-11-19', '2026-11-19']);
        expect(plan.unscheduled).toEqual({});
        expect(entries).toEqual(before);
        expect(balanceEvents([...entries].reverse(), now, range)).toEqual(plan);
    });
    it('puts urgent events before their deadline and respects future availability', () => {
        const urgent = Array.from({ length: 3 }, (_, index) => event(`urgent-${index}`, '2026-11-16', '2026-11-17'));
        const future = event('future', '2026-11-19', '2026-11-19');
        const plan = balanceEvents([...urgent, future], now, range);
        expect(plan.dailyLimit).toBe(3);
        for (const entry of urgent) {expect(plan.assignments[balanceKey(entry)]).toBe('2026-11-17');}
        expect(plan.assignments[balanceKey(future)]).toBe('2026-11-19');
    });
    it('keeps expired, invalid and out-of-range events unscheduled and ignores completed events', () => {
        const entries = [event('expired', '', '2026-11-16'), event('undated', '', ''), event('future', '2026-12-01', '2026-12-05'),
            event('invalid', '2026-11-20', '2026-11-17'), { ...event('done'), completed: true },
            event('exact-expiry', '', now.toISOString())];
        const plan = balanceEvents(entries, now, range);
        expect(plan.assignments).toEqual({}); expect(plan.dailyLimit).toBe(0);
        expect(Object.keys(plan.unscheduled)).toHaveLength(5);
        expect(plan.unscheduled['genshin/expired']).toContain('expired');
        expect(plan.unscheduled['genshin/undated']).toContain('deadline');
        expect(plan.unscheduled['genshin/future']).toContain('planning range');
        expect(plan.unscheduled['genshin/done']).toBeUndefined();
    });
    it('defaults to 30 local days and distinguishes identical event IDs across games', () => {
        const entries = [event('same'), { ...event('same'), game: 'hsr' }];
        const plan = balanceEvents(entries, now);
        expect(Object.keys(plan.assignments)).toHaveLength(2);
        expect(plan.end).toBe('2026-12-17');
        expect(plan.dailyLimit).toBe(1);
        expect(balanceDay(new Date(2026, 0, 1))).toBe('2026-01-01');
    });
    it('matches an exhaustive scheduling oracle for small constrained windows', () => {
        let seed = 17;
        const random = (limit: number) => {seed = (seed * 1664525 + 1013904223) % 4294967296; return seed % limit;};
        for (let sample = 0; sample < 30; sample++) {
            const windows = Array.from({ length: 6 }, () => {const first = random(3); return { first, last: first + random(3 - first) };});
            let optimum = windows.length;
            const loads = [0, 0, 0];
            const enumerate = (index: number) => {
                if (index === windows.length) {optimum = Math.min(optimum, Math.max(...loads)); return;}
                for (let day = windows[index].first; day <= windows[index].last; day++) {
                    loads[day]++; if (loads[day] <= optimum) {enumerate(index + 1);} loads[day]--;
                }
            };
            enumerate(0);
            const entries = windows.map((window, index) => event(String(index), `2026-11-${17 + window.first}`, `2026-11-${17 + window.last}`));
            const plan = balanceEvents(entries, now, range);
            expect(plan.dailyLimit).toBe(optimum);
            for (const [index, window] of windows.entries()) {
                const day = Number(plan.assignments[`genshin/${index}`].slice(-2)) - 17;
                expect(day).toBeGreaterThanOrEqual(window.first); expect(day).toBeLessThanOrEqual(window.last);
            }
        }
    });
    it('respects a configured capacity and explains events that cannot fit', () => {
        const entries = Array.from({ length: 3 }, (_, index) => event(String(index), '2026-11-17', '2026-11-17'));
        const plan = balanceEvents(entries, now, range, { maxPerDay: 1 });
        expect(plan.dailyLimit).toBe(1); expect(Object.keys(plan.assignments)).toHaveLength(1);
        expect(Object.values(plan.unscheduled)).toHaveLength(2);
        expect(Object.values(plan.unscheduled)[0]).toContain('Daily task limit');
    });
    it('preserves manual pins including undated tasks and reports pinned capacity conflicts', () => {
        const a = event('a'), b = event('b'), c = event('c', '', '');
        const pins = { 'genshin/a': '2026-11-19', 'genshin/b': '2026-11-19', 'genshin/c': '2026-11-18' };
        const plan = balanceEvents([a, b, c], now, range, { pins, maxPerDay: 1 });
        expect(plan.assignments).toEqual(pins);
        expect(plan.conflicts?.[0]).toContain('Pinned tasks exceed');
        expect(balanceEvents([a, { ...b, completed: true }, c], now, range, { pins, maxPerDay: 1 }).conflicts).toEqual([]);
        expect(balanceEvents([a], now, range, { pins: { 'genshin/a': '2026-11-20' } }).unscheduled['genshin/a']).toContain('Pinned date conflicts');
    });
    it('aims seven days before expiry when feasible while retaining the real deadline as fallback', () => {
        const long = event('long', '2026-11-17', '2026-11-29');
        const short = event('short', '2026-11-17', '2026-11-17');
        const plan = balanceEvents([long, short], now);
        expect(plan.assignments['genshin/short']).toBe('2026-11-17');
        expect(plan.assignments['genshin/long'] <= '2026-11-22').toBe(true);
    });
});

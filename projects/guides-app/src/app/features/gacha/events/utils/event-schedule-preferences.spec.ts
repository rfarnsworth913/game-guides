import { eventFixture } from '@common/testing/event-fixture';
import { EventAvailability, EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import { readEventSchedule } from './event-schedule-preferences';
import { eventPlanning } from './event-planning';
import type { Entry } from '@lib/types/workspace.type';

describe('Weekday scheduling preferences', () => {
    beforeEach(() => {
        const storage = new Map<string, string>();
        vi.stubGlobal('localStorage', { getItem: (key: string) => storage.get(key) ?? null, setItem: (key: string, value: string) => storage.set(key, value) });
    });
    afterEach(() => vi.unstubAllGlobals());
    it('restores older settings without losing pins or enabling the weekday preference', () => {
        const legacy = { version: 1, pins: { 'genshin/task': '2026-11-21' }, maxPerDay: 3, compact: true };
        localStorage.setItem('guest', JSON.stringify(legacy));
        expect(readEventSchedule('guest')).toEqual({ pins: legacy.pins, maxPerDay: 3, compact: true, preferWeekdays: false });
        localStorage.setItem('alice', JSON.stringify({ ...legacy, preferWeekdays: true }));
        expect(readEventSchedule('alice').preferWeekdays).toBe(true);
        expect(readEventSchedule('guest').preferWeekdays).toBe(false);
    });
    it('reuses existing plans with the preference off and shares the weekday plan with dashboard previews', () => {
        const now = new Date(2026, 10, 20, 12);
        const entries: Entry[] = Array.from({ length: 4 }, (_, index) => ({ id: String(index), game: 'genshin', kind: 'events', name: 'Event', notes: '', category: '', rarity: 1, order: 0, day: '', members: [], requirements: [], completed: false, quantity: 0, target: 0, eventDefinition: eventFixture('Event', { startDate: '2026-11-20', endDate: '2026-11-23' }, { id: String(index), classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }));
        const original = eventPlanning(entries, now, 'alice', '', { maxPerDay: 2 }).resolve();
        const completed = entries.map(entry => ({ ...entry, completed: true }));
        expect(eventPlanning(completed, now, 'alice', '', { maxPerDay: 2, preferWeekdays: false }).resolve()).toEqual(original);
        const weekday = eventPlanning(entries, now, 'alice', '', { maxPerDay: 2, preferWeekdays: true }).resolve();
        expect(Object.values(weekday.assignments).sort()).toEqual(['2026-11-20', '2026-11-20', '2026-11-23', '2026-11-23']);
        expect(eventPlanning(completed, now, 'alice', '', { maxPerDay: 2, preferWeekdays: true }).preview()).toEqual(weekday);
    });
});

import { eventFixture } from '@common/testing/event-fixture';
import { EventAvailability, EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import { afterEach, expect, it, vi } from 'vitest';
import { Injector, runInInjectionContext } from '@angular/core';
import { AuthStore } from '../auth/auth.store';
import { WorkspaceStore } from './workspace.store';
import { configureWeeklyEventLinks } from '@common/events/linked-events';
import { eventCatalogProjection, eventCycle } from '@common/events/event-definition';

afterEach(() => vi.unstubAllGlobals());
it('restores linked guest completion, toggles either direction without catalog writes, and survives reload', async () => {
    const events = configureWeeklyEventLinks(['Currency Wars', 'Simulated Universe'].map((name, index) => eventFixture(name, { startDate: '2026-11-30', endDate: '2026-12-06', recurrence: 'weekly-linked' as EventRecurrence }, { id: `weekly-${index}`, classification: { type: 'activity' as EventType, availability: 'permanent' as EventAvailability } })), 'hsr');
    const game = { id: 'hsr', name: 'Honkai: Star Rail', revision: 0, entries: events.map(event => eventCatalogProjection(event, 'hsr', 0)) };
    const storage = new Map<string, string>([['gg-player-v1', JSON.stringify({ version: 1, state: { 'hsr/weekly-0': { completed: true, quantity: 0, target: 90, eventCycle: eventCycle(events[0]) } } })]]);
    vi.stubGlobal('localStorage', { getItem: (key: string) => storage.get(key) ?? null, setItem: (key: string, value: string) => storage.set(key, value) });
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => ({ games: [structuredClone(game)] }) })));
    const ready = async () => {
        const store = runInInjectionContext(Injector.create({ providers: [{ provide: AuthStore, useValue: null }] }), () => new WorkspaceStore());
        expect(await store.initialize()).toBe(true);
        return store;
    };
    const store = await ready();
    expect(store.entries().every(entry => entry.completed)).toBe(true);
    vi.mocked(fetch).mockClear();
    expect(await store.save({ ...store.entries()[0], completed: false })).toBe(true);
    expect(store.entries().every(entry => !entry.completed)).toBe(true);
    expect(await store.save({ ...store.entries()[1], completed: true })).toBe(true);
    expect(store.entries().every(entry => entry.completed)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
    expect((await ready()).entries().every(entry => entry.completed)).toBe(true);
});

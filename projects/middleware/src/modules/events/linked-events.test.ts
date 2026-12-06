import { eventFixture } from '@common/testing/event-fixture';
import { EventRecurrence } from '@lib/enums/event-types.enum';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { configureWeeklyEventLinks, linkedEventCompletionChanges, linkedEventDisplayStates } from '@common/events/linked-events';
import { eventCatalogProjection, eventCycle } from '@common/events/event-definition';
import { currentEventOccurrence } from '@common/events/event-occurrence';
import { mergeEventDefinitions } from '@common/events/event-import';
import type { Event } from '@lib/types/events.type';
import type { CatalogEntry, PlayerState } from '@lib/types/workspace.type';
import type { CatalogRepository, AccountProgressRepository } from '../../app/app.types';
import { ProgressService } from '../progress/progress.service';

const now = new Date('2026-12-06T17:00:00Z');
const raw = (id: string, title: string) => eventFixture(title, { recurrence: EventRecurrence.WeeklyLinked, startDate: '2026-11-30', endDate: '2026-12-06' }, { id, url: `https://honkai-star-rail.fandom.com/wiki/${title.replaceAll(' ', '_')}` });
const pair = () => configureWeeklyEventLinks([raw('currency', 'Currency Wars'), raw('universe', 'Simulated Universe')], 'hsr');
const state = (event: Event, completed: boolean): PlayerState => ({ completed, quantity: 0, target: 90, eventCycle: eventCycle(event) });

await test('HSR configured links survive weekly parser normalization and retain stable IDs', () => {
    const first = mergeEventDefinitions([], [raw('currency', 'Currency Wars'), raw('universe', 'Simulated Universe')], 'hsr', now);
    assert.equal(first[0].linkedEventId, first[1].id);
    assert.equal(first[1].linkedEventId, first[0].id);
    assert.deepEqual(mergeEventDefinitions(first, [], 'hsr', now), first);
    assert.equal(configureWeeklyEventLinks([raw('alone', 'Currency Wars')], 'hsr')[0].linkedEventId, globalThis.undefined);
});
await test('linked completion is symmetric, week/game scoped, preserves personal fields and resets next week', () => {
    const events = pair(), entries = events.map(event => eventCatalogProjection(event, 'hsr', 0));
    const before = { 'hsr/universe': { ...state(events[1], false), quantity: 7, target: 10 } };
    const completed = linkedEventCompletionChanges(entries, { 'hsr/currency': state(events[0], true) }, before);
    assert.equal(completed['hsr/universe'].completed, true);
    assert.equal(completed['hsr/universe'].quantity, 7);
    assert.equal(before['hsr/universe'].completed, false);
    assert.equal(linkedEventCompletionChanges(entries, { 'hsr/universe': state(events[1], false) }, completed)['hsr/currency'].completed, false);
    assert.throws(() => linkedEventCompletionChanges(entries, { 'hsr/currency': state(events[0], true), 'hsr/universe': state(events[1], false) }, {}), /Conflicting/);
    assert.throws(() => linkedEventCompletionChanges(entries, { 'hsr/currency': { ...state(events[0], true), eventCycle: 'old' } }, {}), /new weekly cycle/);
    const display = linkedEventDisplayStates(entries, new Map([['currency', state(events[0], true)]]));
    assert.equal(display.get('universe')?.completed, true);
    const next = events.map(event => currentEventOccurrence(event, new Date('2026-12-07T12:00:00Z')));
    const reset = linkedEventDisplayStates(next.map(event => eventCatalogProjection(event, 'hsr', 0)), display);
    assert.notEqual(eventCycle(next[0]), eventCycle(events[0]));
    assert.equal(reset.get('universe')?.eventCycle, eventCycle(next[1]));
    assert.equal(reset.get('universe')?.completed, false);
    const mismatched = [entries[0], eventCatalogProjection(next[1], 'hsr', 0), { ...entries[1], game: 'genshin' }];
    assert.deepEqual(Object.keys(linkedEventCompletionChanges(mismatched, { 'hsr/currency': state(events[0], true) }, {})), ['hsr/currency']);
});
await test('server atomically completes either linked activity for only the requesting account', async () => {
    const events = pair(), entries = events.map(event => eventCatalogProjection(event, 'hsr', 0) as CatalogEntry);
    let snapshot = { revision: 0, state: {} as Record<string, PlayerState> };
    const repository: CatalogRepository = { async read() { return { id: 'hsr', name: 'HSR', revision: 0, entries }; }, async parsed() { return {}; }, async write() { throw new Error('No catalog writes'); } };
    const progress: AccountProgressRepository = {
        async read(id) { assert.equal(id, 'alice'); return snapshot; },
        async patch(id, revision, changes) { assert.equal(id, 'alice'); assert.equal(revision, snapshot.revision); snapshot = { revision: revision + 1, state: { ...snapshot.state, ...changes } }; return snapshot; },
    };
    const service = new ProgressService(repository, progress);
    await service.patch('alice', { revision: 0, changes: { 'hsr/universe': state(events[1], true) } });
    assert.equal(snapshot.state['hsr/currency'].completed, true);
    assert.equal(snapshot.state['hsr/universe'].completed, true);
    await service.patch('alice', { revision: 1, changes: { 'hsr/currency': state(events[0], false) } });
    assert.equal(snapshot.state['hsr/universe'].completed, false);
});

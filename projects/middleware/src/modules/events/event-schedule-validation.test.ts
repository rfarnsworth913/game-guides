import { eventFixture } from '@common/testing/event-fixture';
import { EventAvailability, EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { eventScheduleIssues } from '@common/events/event-schedule-validation';
import { catalogEventScheduleIssues, eventCollectionIssues } from '@common/events/event-catalog-validation';
import { currentEventState, eventCatalogProjection, eventCycle, validEventDefinition } from '@common/events/event-definition';
import { currentEventOccurrence } from '@common/events/event-occurrence';
import { configureWeeklyEventLinks } from '@common/events/linked-events';
import type { CatalogRepository } from '../../app/app.types';
import { GamesService } from '../games/games.service';

const daily = () => eventFixture('Daily', { startDate: '2026-12-05', endDate: '2026-12-05', recurrence: 'daily' as EventRecurrence }, { id: 'daily', classification: { type: 'activity' as EventType, availability: 'permanent' as EventAvailability } });
await test('schedule validation requires recurrence-specific resets and explicit custom dates', () => {
    const schedule = daily().schedule;
    assert.deepEqual(eventScheduleIssues(schedule), []);
    const { resetClock: _clock, ...noClock } = schedule;
    assert.match(eventScheduleIssues(noClock).join(' '), /require a reset clock/);
    assert.match(eventScheduleIssues({ ...schedule, recurrence: 'weekly' }).join(' '), /reset weekday/);
    assert.match(eventScheduleIssues({ ...schedule, recurrence: 'monthly' }).join(' '), /reset day from 1 to 31/);
    assert.match(eventScheduleIssues({ ...schedule, recurrence: 'none' }).join(' '), /cannot have a reset clock/);
    assert.match(eventScheduleIssues({ ...schedule, resetDayOfWeek: 1 }).join(' '), /only allowed for weekly/);
    assert.match(eventScheduleIssues({ ...schedule, resetDayOfMonth: 1 }).join(' '), /only allowed for monthly/);
    assert.match(eventScheduleIssues({ ...schedule, recurrence: 'custom', startDate: null }).join(' '), /explicit start and end dates/);
    assert.deepEqual(eventScheduleIssues({ ...schedule, recurrence: 'custom' }), []);
    assert.deepEqual(eventScheduleIssues({ ...noClock, recurrence: 'none', startDate: null, endDate: null }), []);
    assert.match(eventScheduleIssues({ ...schedule, startDate: '2026-02-30' }).join(' '), /valid start date/);
    assert.match(eventScheduleIssues({ ...schedule, resetClock: { hour: 24, minute: -1, second: 60, utcOffset: 840.5 } }).join(' '), /Reset hour/);
    assert.ok(eventScheduleIssues({ ...schedule, resetClock: null }).length);
    assert.equal(validEventDefinition({ ...daily(), schedule: noClock }), false);
    assert.ok(catalogEventScheduleIssues([eventCatalogProjection({ ...daily(), schedule: noClock }, 'genshin', 0)]).length);
});
await test('linked schedules reject absent/self/nonweekly targets and incompatible reset windows', () => {
    const pair = configureWeeklyEventLinks(['Currency Wars', 'Simulated Universe'].map((title, index) => eventFixture(title, { startDate: '2026-11-30', endDate: '2026-12-06', recurrence: 'weekly-linked' as EventRecurrence }, { id: `weekly-${index}`, classification: { type: 'activity' as EventType, availability: 'permanent' as EventAvailability } })), 'hsr');
    assert.deepEqual(eventCollectionIssues(pair), []);
    assert.match(eventCollectionIssues([{ ...pair[0], linkedEventId: 'missing' }, pair[1]]).join(' '), /existing weekly-linked/);
    assert.match(eventCollectionIssues([{ ...pair[0], linkedEventId: pair[0].id }, pair[1]]).join(' '), /cannot link to itself/);
    assert.match(eventCollectionIssues([pair[0], { ...pair[1], schedule: { ...pair[1].schedule, recurrence: EventRecurrence.Weekly } }]).join(' '), /must also use weekly-linked/);
    assert.match(eventCollectionIssues([pair[0], { ...pair[1], schedule: { ...pair[1].schedule, resetDayOfWeek: 0 } }]).join(' '), /same reset clock/);
});
await test('reset boundaries respect seconds and server offsets and clear completion only in the next cycle', () => {
    const first = daily();
    first.schedule.resetClock!.second = 30;
    const before = currentEventOccurrence(first, new Date('2026-12-06T09:00:29Z'));
    const after = currentEventOccurrence(first, new Date('2026-12-06T09:00:30Z'));
    const state = { completed: true, quantity: 0, target: 90, eventCycle: eventCycle(first) };
    assert.equal(currentEventState(before, state)?.completed, true);
    assert.equal(currentEventState(after, state)?.completed, false);
    const weekly = { ...first, schedule: { ...first.schedule, recurrence: EventRecurrence.Weekly, resetDayOfWeek: 0, startDate: '2026-11-29', endDate: '2026-12-05', resetClock: { hour: 4, minute: 30, second: 0, utcOffset: 330 } } };
    assert.equal(currentEventOccurrence(weekly, new Date('2026-12-05T22:59:59Z')).schedule.startDate, '2026-11-29');
    assert.equal(currentEventOccurrence(weekly, new Date('2026-12-05T23:00:00Z')).schedule.startDate, '2026-12-06');
    const custom = { ...first, schedule: { ...first.schedule, recurrence: EventRecurrence.Custom } };
    assert.deepEqual(currentEventOccurrence(custom, new Date('2027-05-01')), custom);
});
await test('monthly days 29-31 clamp for February, including leap years, without changing the configured reset day', () => {
    for (const day of [29, 30, 31]) {
        for (const year of [2026, 2028]) {
            const monthly = eventFixture('Monthly', { startDate: `${year}-01-${day}`, endDate: `${year}-02-27`, recurrence: 'monthly' as EventRecurrence }, { classification: { type: 'activity' as EventType, availability: 'permanent' as EventAvailability } });
            monthly.schedule.resetDayOfMonth = day;
            const last = year === 2028 ? 29 : 28;
            const next = currentEventOccurrence(monthly, new Date(`${year}-02-${last}T09:00:00Z`));
            assert.equal(next.schedule.startDate, `${year}-02-${last}`);
            assert.equal(next.schedule.resetDayOfMonth, day);
            assert.deepEqual(eventScheduleIssues(next.schedule), []);
        }
    }
});
await test('API rejects incomplete schedules with actionable errors before catalog writes', async () => {
    const repository = { write: async () => { throw new Error('Must not write invalid schedules'); } } as unknown as CatalogRepository;
    const event = daily();
    delete event.schedule.resetClock;
    await assert.rejects(new GamesService(repository).write('genshin', { revision: 0, entries: [eventCatalogProjection(event, 'genshin', 0)] }), /require a reset clock/);
});

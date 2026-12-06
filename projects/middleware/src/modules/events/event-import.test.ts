import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EventRecurrence } from '@lib/enums/event-types.enum';
import { eventFixture } from '@common/testing/event-fixture';
import { eventCycle, eventCatalogProjection, eventFromCatalog, currentEventState } from '@common/events/event-definition';
import { mergeEventDefinitions } from '@common/events/event-import';

const now = new Date('2026-12-06T17:00:00Z');
await test('canonical imports preserve stable IDs, authored objectives, banners and introduced version', () => {
    const content = { imageUrl: '', imageAlt: '', sourceName: '', sourceUrl: '', rows: [], summary: 'Keep this' };
    const existing = eventFixture('Daily', { recurrence: EventRecurrence.Daily, startDate: '2026-12-05', endDate: '2026-12-05' }, { id: 'stable', version: '1.6', banner: '/assets/banner.webp', content });
    const incoming = eventFixture('Daily', { ...existing.schedule, startDate: '2026-12-06', endDate: '2026-12-06' }, { id: 'new-source-id' });
    const before = structuredClone(existing);
    const [saved] = mergeEventDefinitions([existing], [incoming], 'genshin', now);
    assert.equal(saved.id, existing.id);
    assert.equal(saved.version, '1.6');
    assert.equal(saved.banner, existing.banner);
    assert.deepEqual(saved.content, content);
    assert.deepEqual(existing, before);
    assert.notEqual(eventCycle(saved), eventCycle(existing));
    assert.equal(currentEventState(saved, { completed: true, quantity: 0, target: 0, eventCycle: eventCycle(existing) })?.completed, false);
    assert.deepEqual(mergeEventDefinitions([saved], [incoming], 'genshin', now), [saved]);
});
await test('future source occurrences never replace the current cycle and explicit Custom dates do not roll', () => {
    const current = eventFixture('Daily', { recurrence: EventRecurrence.Daily, startDate: '2026-12-06', endDate: '2026-12-06' });
    const next = eventFixture('Daily', { ...current.schedule, startDate: '2026-12-07', endDate: '2026-12-07' });
    assert.deepEqual(mergeEventDefinitions([current], [next], 'genshin', now), [current]);
    const custom = eventFixture('Mode', { recurrence: EventRecurrence.Custom, startDate: '2026-11-01', endDate: '2026-11-30' });
    assert.deepEqual(mergeEventDefinitions([custom], [], 'genshin', now), [custom]);
});
await test('one-time history and editor-owned definitions survive imports; malformed records are rejected', () => {
    const older = eventFixture('Festival', { startDate: '2026-10-01', endDate: '2026-10-31' }, { id: 'older' });
    const newer = eventFixture('Festival', { startDate: '2026-11-01', endDate: '2026-11-30' }, { id: 'newer' });
    assert.equal(mergeEventDefinitions([older], [newer], 'genshin', now).length, 2);
    const editor = { ...older, source: 'editor' as const };
    assert.deepEqual(mergeEventDefinitions([editor], [{ ...older, name: 'Source title' }], 'genshin', now), [editor]);
    assert.throws(() => mergeEventDefinitions([older], [{ ...newer, schedule: { ...newer.schedule, startDate: '2026-02-30' } }], 'genshin', now), /Invalid event definition/);
});
await test('catalog editor projections round trip without restoring removed schema fields or null banners', () => {
    const definition = eventFixture();
    const entry = eventCatalogProjection(definition, 'genshin', 0);
    for (const field of ['eventType', 'eventSchedule', 'startDate', 'endDate']) { assert.equal(field in entry, false); }
    const saved = eventFromCatalog(entry);
    assert.deepEqual(saved, definition);
    assert.equal('banner' in saved, false);
});

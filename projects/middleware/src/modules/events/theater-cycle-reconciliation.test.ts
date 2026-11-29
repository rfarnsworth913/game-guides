import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reconcileTheaterCycles, reconcileTheaterProgress, rewriteEventReferences } from './theater-cycle-reconciliation';
import { decodeEntries } from '../documents/game-document';

await test('reconciles a reset-boundary duplicate while retaining the editable guide ID, artwork and rows', () => {
    const raw = { title: 'Imaginarium Theater', eventType: 'end-game', url: 'https://example.com/Seasons', startDate: '2026-11-01', endDate: '2026-12-01' };
    const canonical = { ...raw, url: 'https://example.com/Theater', endDate: '2026-11-30' };
    const next = { ...canonical, startDate: '2026-12-01', endDate: '2026-12-31' };
    const guide = { id: 'guide-event', kind: 'events', game: 'genshin', name: 'Imaginarium Theater', eventType: 'end-game', startDate: raw.startDate, endDate: raw.endDate, eventStory: { imageUrl: 'art.webp', rows: [{ id: 'row' }] } };
    const document = { content: { events: [raw, canonical, next, guide] } };
    const result = reconcileTheaterCycles(document);
    assert.equal(result.removed, 2);
    assert.equal(result.events.length, 2);
    const surviving = result.events.find(event => event['id'] === 'guide-event')!;
    assert.equal(surviving['endDate'], '2026-11-30');
    assert.deepEqual(surviving['eventStory'], guide.eventStory);
    assert.deepEqual(result.events[0], next);
    for (const entry of decodeEntries({ events: [raw, canonical] }, 'genshin')) {assert.equal(result.aliases[entry.id], 'guide-event');}
    assert.equal(reconcileTheaterCycles({ content: { events: result.events } }).removed, 0);
});

await test('keeps canonical parser identity without an editable guide and rewrites nested links', () => {
    const raw = { title: 'Imaginarium Theater', eventType: 'end-game', url: 'https://example.com', startDate: '2026-11-01', endDate: '2026-12-01' };
    const canonical = { ...raw, endDate: '2026-11-30' };
    const entries = decodeEntries({ events: [raw, canonical] }, 'genshin');
    const result = reconcileTheaterCycles({ events: [raw, canonical] });
    assert.equal(result.aliases[entries[0].id], entries[1].id);
    assert.deepEqual(rewriteEventReferences({ eventId: entries[0].id, nested: [{ relatedContentIds: [entries[0].id] }] }, result.aliases), { eventId: entries[1].id, nested: [{ relatedContentIds: [entries[1].id] }] });
});

await test('merges earned completion and row state without deleting alias history or unrelated progress', () => {
    const state = { 'genshin/old': { completed: true, quantity: 1, target: 1, storyRowCompletion: { a: true } }, 'genshin/keep': { completed: false, quantity: 0, target: 2, storyRowCompletion: { a: false, b: true } }, unrelated: { completed: false, quantity: 0, target: 0 } };
    const result = reconcileTheaterProgress(state, { old: 'keep' });
    assert.deepEqual(result['genshin/keep'], { completed: true, quantity: 1, target: 2, storyRowCompletion: { a: true, b: true } });
    assert.deepEqual(result['genshin/old'], state['genshin/old']);
    assert.deepEqual(result['unrelated'], state.unrelated);
    assert.deepEqual(reconcileTheaterProgress(result, { old: 'keep' }), result);
});

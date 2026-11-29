import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reconcileFinalCallbacks } from './final-callback-reconciliation';
import { reconcileEventProgress, rewriteEventReferences } from './theater-cycle-reconciliation';
import { decodeEntries } from '../documents/game-document';

const canonical = { title: 'The Final Callback', url: 'https://zenless-zone-zero.fandom.com/wiki/The_Final_Callback/2026-11-11', startDate: '2026-11-11', endDate: '2026-12-01', eventType: 'temporary' };
const dated = { ...canonical, title: canonical.title + ' 2026-11-11' };
const image = { ...canonical, title: 'File:Event The Final Callback .pngThe Final Callback', url: 'https://zenless-zone-zero.fandom.com/wiki/Special:Upload?wpDestFile=Event_The_Final_Callback_2026-11-11.png' };

await test('consolidates the three aliases, retains other occurrences and merges earned progress', () => {
    const next = { ...canonical, startDate: '2027-01-01', endDate: '2027-01-20' };
    const result = reconcileFinalCallbacks({ content: { events: [canonical, dated, image, next] } });
    assert.equal(result.removed, 2);
    assert.deepEqual(result.events, [canonical, next]);
    const ids = decodeEntries({ events: [canonical, dated, image] }, 'zzz').map(entry => entry.id);
    assert.deepEqual(result.aliases, { [ids[1]]: ids[0], [ids[2]]: ids[0] });
    const state = { ['zzz/' + ids[1]]: { completed: true, quantity: 1, target: 1 }, unrelated: { completed: false, quantity: 0, target: 0 } };
    const merged = reconcileEventProgress(state, result.aliases, 'zzz');
    assert.equal(merged['zzz/' + ids[0]].completed, true);
    assert.deepEqual(merged['unrelated'], state.unrelated);
    assert.deepEqual(rewriteEventReferences({ eventId: ids[1] }, result.aliases), { eventId: ids[0] });
    assert.equal(reconcileFinalCallbacks({ events: result.events }).removed, 0);
});

await test('retains editable content and stops rather than merging two editable definitions', () => {
    const editable = { ...dated, id: 'guide-event', kind: 'events', name: dated.title, eventStory: { rows: [{ id: 'objective' }], imageUrl: 'art.webp' } };
    const result = reconcileFinalCallbacks({ events: [canonical, editable] });
    assert.equal(result.events[0]['id'], 'guide-event');
    assert.deepEqual(result.events[0]['eventStory'], editable.eventStory);
    assert.equal(result.events[0]['name'], canonical.title);
    assert.throws(() => reconcileFinalCallbacks({ events: [canonical, editable, { ...editable, id: 'other' }] }), /manual review/);
});

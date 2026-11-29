import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reconcileZzzEvents } from './zzz-event-reconciliation';
import { decodeEntries } from '../documents/game-document';
import { reconcileEventProgress, rewriteEventReferences } from './theater-cycle-reconciliation';

const canonical = { title: 'Repair! Drifting Art', url: 'https://zenless-zone-zero.fandom.com/wiki/Repair!_Drifting_Art', startDate: '2026-11-16', endDate: '2026-11-30', eventType: 'temporary' };
const broken = { ...canonical, title: 'File:Event Repair! Drifting Art.pngRepair! Drifting Art', url: 'https://zenless-zone-zero.fandom.com/wiki/Special:Upload?wpDestFile=Event_Repair!_Drifting_Art.png' };

await test('merges malformed aliases into the real article without combining different occurrences', () => {
    const other = { ...canonical, startDate: '2027-01-01', endDate: '2027-01-15' };
    const ids = decodeEntries({ events: [canonical, broken] }, 'zzz').map(entry => entry.id);
    const result = reconcileZzzEvents({ content: { events: [canonical, broken, { ...broken, title: 'File:Event Repair Season 2.pngRepair! Drifting Art' }, other] } });
    assert.equal(result.removed, 2);
    assert.deepEqual(result.events, [canonical, other]);
    assert.equal(result.aliases[ids[1]], ids[0]);
    const state = { ['zzz/' + ids[1]]: { completed: true, quantity: 1, target: 1 } };
    assert.equal(reconcileEventProgress(state, result.aliases, 'zzz')['zzz/' + ids[0]].completed, true);
    assert.deepEqual(rewriteEventReferences({ eventId: ids[1] }, result.aliases), { eventId: ids[0] });
    assert.equal(reconcileZzzEvents({ events: result.events }).removed, 0);
});

await test('preserves edited objectives/artwork and standalone malformed identities', () => {
    const editable = { ...broken, id: 'edited', kind: 'events', name: broken.title, eventStory: { imageUrl: 'art.webp', rows: [{ id: 'task' }] } };
    const merged = reconcileZzzEvents({ events: [canonical, editable] });
    assert.equal(merged.events[0]['id'], 'edited');
    assert.equal(merged.events[0]['name'], canonical.title);
    assert.equal(merged.events[0]['wikiUrl'], canonical.url);
    assert.deepEqual(merged.events[0]['eventStory'], editable.eventStory);
    const alone = reconcileZzzEvents({ events: [broken] });
    assert.equal(alone.renamed, 1);
    assert.equal(alone.events[0]['name'], canonical.title);
    assert.equal(alone.events[0]['id'], decodeEntries({ events: [broken] }, 'zzz')[0].id);
    assert.equal(reconcileZzzEvents({ events: alone.events }).renamed, 0);
    assert.throws(() => reconcileZzzEvents({ events: [editable, { ...editable, id: 'second' }] }), /manual review/);
});


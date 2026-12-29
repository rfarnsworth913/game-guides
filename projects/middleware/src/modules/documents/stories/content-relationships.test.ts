import assert from 'node:assert/strict';
import test from 'node:test';
import { contentRelationships, type ContentEdge } from '@common/quests/content-relationships';
import type { Entry } from '@lib/types/workspace.type';
import type { ContentTarget } from '@lib/types/content-reference.type';

const a = { game: 'game', kind: 'story', id: 'a' } as const;
const b = { ...a, id: 'b' };
const item = { ...a, id: 'item', kind: 'inventory' } as const;
const entries = [{ ...a, completed: false }, { ...b, completed: true }, { ...item, quantity: 4 }] as Entry[];
function edge(source: ContentTarget, target: ContentTarget, relationship: 'prerequisite' | 'sharedCompletion' | 'reference' = 'prerequisite'): ContentEdge {
    return { source, reference: { relationship, target } };
}

await test('quantity gates check stock without spending it and support allOf and anyOf', () => {
    const rules = contentRelationships(entries, a.game, [
        edge(a, b), { source: a, reference: { relationship: 'quantity', target: item, amount: 5 } },
    ]);
    assert.equal(rules.available(a), false);
    assert.equal(rules.available(a, 'anyOf'), true);
    assert.equal(rules.satisfied({ relationship: 'quantity', target: item, amount: 4 }), true);
    for (const amount of [0, -1, 1.5, Infinity]) {
        assert.throws(() => rules.satisfied({ relationship: 'quantity', target: item, amount }), /quantity/);
    }
    assert.equal(entries[2].quantity, 4);
});

await test('navigation never blocks and shared completion follows its owner', () => {
    const rules = contentRelationships(entries, a.game, [edge(a, b, 'sharedCompletion'), edge(b, a, 'reference')]);
    assert.deepEqual(rules.owner(a), b);
    assert.equal(rules.prerequisiteMet(a), true);
    assert.equal(rules.available(b), true);
    assert.equal(entries[0].completed, false);
});

await test('rejects loops including prerequisites through aliases and invalid destinations', () => {
    assert.throws(() => contentRelationships(entries, a.game, [edge(a, b), edge(b, a)]), /Circular/);
    assert.throws(() => contentRelationships(entries, a.game, [edge(a, b, 'sharedCompletion'), edge(b, a)]), /Circular/);
    assert.throws(() => contentRelationships(entries, a.game, [edge(a, b, 'sharedCompletion'), edge(b, a, 'sharedCompletion')]), /Circular/);
    assert.throws(() => contentRelationships(entries, a.game, [edge(a, { ...b, game: 'other' })]), /Invalid/);
});

await test('event placements use current cycle completion and tolerate partial catalogs', () => {
    const placement = { ...entries[0], eventId: 'event' };
    const event = { ...b, id: 'event', kind: 'events', completed: true, eventCycle: 'old',
        eventDefinition: { schedule: { recurrence: 'weekly', startDate: '2026-12-28' } } } as unknown as Entry;
    assert.equal(contentRelationships([placement], a.game).prerequisiteMet(a), false);
    const rules = contentRelationships([placement, event], a.game);
    assert.equal(rules.owner(a).id, event.id);
    assert.equal(rules.prerequisiteMet(a), false);
});

await test('reads a row independently of its parent', () => {
    const entry: Entry = { ...entries[0], storyContent: {
        imageUrl: '', imageAlt: '', sourceName: '', sourceUrl: '',
        rows: [{ id: 'row', contentType: '', content: 'Objective', patch: '', notes: '' }],
    }, storyRowCompletion: { row: true } };
    const rules = contentRelationships([entry], a.game);
    assert.equal(rules.prerequisiteMet({ ...a, child: { kind: 'row', id: 'row' } }), true);
    assert.equal(rules.prerequisiteMet(a), false);
});

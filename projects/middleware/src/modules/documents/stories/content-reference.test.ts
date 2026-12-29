import assert from 'node:assert/strict';
import test from 'node:test';
import { contentResolver, contentTargetId } from '@common/quests/content-reference';
import type { Entry } from '@lib/types/workspace.type';

const story = {
    id: 'a.b', game: 'one', kind: 'story', category: 'main-story',
    storyContent: {
        rows: [{ id: 'a:b' }, { id: 'heading', rowType: 'heading' }],
        groups: [{ mainQuest: { id: 'main' } }],
    },
} as Entry;

await test('scopes direct references to the game and kind', () => {
    const resolve = contentResolver([story, { ...story, game: 'two' }], 'one');
    assert.equal(resolve('a.b').status, 'resolved');
    assert.equal(resolve({ game: 'two', kind: 'story', id: 'a.b' }).status, 'missing');
    assert.equal(resolve({ game: 'one', kind: 'events', id: 'a.b' }).status, 'missing');
    assert.equal(contentResolver([story, story], 'one')('a.b').status, 'ambiguous');
});

await test('preserves encoded links and distinguishes main quests from rows', () => {
    const resolve = contentResolver([story], 'one');
    const original = 'quest:a.b:a%3ab';
    const row = resolve(original);
    assert.equal(row.status, 'resolved');
    assert.equal(row.original, original);
    assert.equal(row.target.child?.kind, 'row');
    assert.equal(contentTargetId(row.target), 'quest:a%2Eb:a%3Ab');
    const main = resolve('quest:a%2Eb:main');
    assert.equal(main.status, 'resolved');
    assert.equal(main.target.child?.kind, 'mainQuest');
    assert.equal(resolve(main.target).status, 'resolved');
    assert.equal(resolve({ ...main.target, child: { kind: 'row', id: 'main' } }).status, 'missing');
});

await test('rejects malformed or unavailable destinations without mutating progress', () => {
    const before = JSON.stringify(story);
    const resolve = contentResolver([story], 'one');
    for (const id of ['quest:a:', 'quest:%:x', 'quest:a:b:c']) {
        assert.equal(resolve(id).status, 'invalid');
    }
    for (const id of ['quest:a.b:heading', 'quest:a.b:removed', 'removed']) {
        assert.equal(resolve(id).status, 'missing');
    }
    assert.equal(JSON.stringify(story), before);
});

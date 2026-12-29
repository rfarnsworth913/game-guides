import assert from 'node:assert/strict';
import test from 'node:test';
import { StoryRequirementType } from '@lib/enums/story-tracking.enum';
import type { Entry, PlayerState } from '@lib/types/workspace.type';
import { emptyPatchOverview } from '@common/quests/story-template';
import { projectSharedProgress, routeSharedProgress } from '@common/quests/shared-progress';
import { toCatalog } from '@common/workspace/workspace';
import { ProgressService } from './progress.service';

const row = (id: string) => ({ id, content: id, contentType: '', patch: '', notes: '' });
const base: Entry = { game: 'genshin', kind: 'story', id: 'owner', name: 'Owner', category: 'main-story',
    order: 0, notes: '', rarity: 1, members: [], requirements: [], day: '', completed: false, quantity: 0, target: 90,
    storyContent: { ...emptyPatchOverview(), rows: [row('quest'), row('other')] } };
const alias: Entry = { ...base, id: 'alias', storyContent: { ...emptyPatchOverview(), groups: [{
    id: 'group', title: 'Group', trackHeaderCompletion: true, headerTask: row('header'), mainQuest: row('main'),
    chainRequirements: [{ text: 'Quest', type: StoryRequirementType.Prerequisite, relationship: 'sharedCompletion', targetId: 'quest:owner:quest' }],
}] } };
const update = (header: boolean) => ({ completed: header, quantity: 0, target: 90, storyRowCompletion: { header } });

await test('shared headers write only the owner, preserve sibling rows, reject conflicts and support undo', async () => {
    const entries = [base, alias].map(entry => toCatalog(entry));
    let revision = 0;
    const state: Record<string, PlayerState> = { 'genshin/owner': { completed: false, quantity: 2, target: 5, storyRowCompletion: { other: true } } };
    const service = new ProgressService({
        async read() {return { id: 'genshin', name: 'Genshin', revision: 1, entries };},
        async parsed() {return {};}, async write() {throw new Error('Unexpected write');},
    }, {
        async read() {return { revision, state };},
        async patch(user, expected, changes) {
            assert.equal(user, 'alice');
            assert.equal(revision, expected);
            Object.assign(state, changes);
            return { revision: ++revision, state };
        },
    });
    const patch = (done: boolean) => service.patch('alice', { revision, changes: { 'genshin/alias': update(done) } });
    await patch(true);
    assert.deepEqual(Object.keys(state), ['genshin/owner']);
    assert.deepEqual(state['genshin/owner'].storyRowCompletion, { other: true, quest: true });
    assert.equal(state['genshin/owner'].quantity, 2);
    await assert.rejects(service.patch('alice', { revision: 0, changes: { 'genshin/alias': update(false) } }), { status: 409 });
    await assert.rejects(service.patch('alice', { revision, changes: { 'genshin/alias': update(false), 'genshin/owner': state['genshin/owner'] } }), /Conflicting/);
    assert.equal(revision, 1);
    await patch(false);
    assert.deepEqual(state['genshin/owner'].storyRowCompletion, { other: true, quest: false });
});

await test('displayed aliases are never copied into guest storage on unrelated saves', () => {
    const entries = [alias, { ...base, storyRowCompletion: { quest: true } }];
    const displayed = projectSharedProgress(entries);
    assert.equal(displayed[0].storyRowCompletion?.['header'], true);
    assert.equal(alias.storyRowCompletion, globalThis.undefined);
    const changes = { 'genshin/alias': update(true) };
    routeSharedProgress(entries, {}, changes, displayed);
    assert.deepEqual(changes, {});
});

await test('undo follows the displayed owner even when the source has an old false value', () => {
    const entries = [alias, { ...base, storyRowCompletion: { quest: true } }];
    const previous = { 'genshin/alias': update(false), 'genshin/owner': { completed: false, quantity: 0, target: 90, storyRowCompletion: { quest: true } } };
    const changes: Record<string, PlayerState> = { ...previous };
    routeSharedProgress(entries, previous, changes, projectSharedProgress(entries));
    assert.deepEqual(Object.keys(changes), ['genshin/owner']);
    assert.deepEqual(changes['genshin/owner'].storyRowCompletion, { quest: false });
    assert.equal(previous['genshin/owner'].storyRowCompletion.quest, true);
});

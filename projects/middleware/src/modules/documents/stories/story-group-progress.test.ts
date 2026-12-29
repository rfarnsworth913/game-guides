import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Entry } from '@lib/types/workspace.type';
import type { PatchOverview } from '@lib/types/story-template.type';
import { emptyPatchOverview, trimPatchOverviewText, validPatchOverview } from '@common/quests/story-template';
import { groupHeaderDone, groupHeaderTask, routeHeaderTask, storyRouteDone, storyTemplateProgress } from '@common/quests/story-group-progress';
import { storyCompletionKey } from '@common/quests/story-guide';
import { StoryRequirementType, StoryTrackingMode } from '@lib/enums/story-tracking.enum';
import { fromCatalog, toCatalog } from '@common/workspace/workspace';
import { storyProgress } from '@common/dashboard/story-progress';
import { eventProgress, setEventCompletion, sharedEventState } from '@common/events/event-progress';
import { validateStoryProgress } from './story-progress.service';
import { convertStoryTemplate } from '@common/quests/template-conversion';
import { chainRelationships } from '@common/quests/content-relationships';
import { decodeStory, encodeStory } from './story-document';

const row = (id: string) => ({ id, groupId: 'mission', content: id, contentType: '', patch: '', notes: '' });
function fixture() {
    const data: PatchOverview = { ...emptyPatchOverview(), groups: [{ id: 'mission', title: 'Mission', trackHeaderCompletion: true, headerTask: { ...row('header'), groupId: globalThis.undefined } }], rows: [{ ...row('bonus'), progressionRole: 'optional' }] };
    const entry: Entry = { id: 'entry', kind: 'story', game: 'genshin', category: 'main-story', name: 'Story', storyContent: data, notes: '', rarity: 1, members: [], requirements: [], completed: false, quantity: 0, target: 0, order: 0, day: '', storyRowCompletion: {} };
    return { entry, data, group: data.groups![0] };
}

await test('chain relationships round trip and validate against the game catalog', () => {
    const { entry, data, group } = fixture();
    const item: Entry = { ...entry, id: 'material', kind: 'inventory', quantity: 3, storyContent: globalThis.undefined };
    group.chainRequirements = [{ type: StoryRequirementType.Prerequisite, text: 'Material', targetId: item.id, relationship: 'quantity', amount: 4 }];
    assert.ok(validPatchOverview(data));
    const category = toCatalog({ ...entry, kind: 'story-category', id: 'section', storyContent: globalThis.undefined });
    const stored = encodeStory([category, toCatalog({ ...entry, storySection: category.id })]);
    const saved = fromCatalog(decodeStory(stored, entry.game).find(record => record.id === entry.id)!);
    assert.deepEqual(saved.storyContent?.groups?.[0].chainRequirements, group.chainRequirements);
    assert.equal(chainRelationships([saved, item], entry.game).available(saved), false);
    assert.throws(() => chainRelationships([saved], entry.game), /valid linked target/);
    group.chainRequirements[0].amount = 0;
    assert.equal(validPatchOverview(data), false);
    group.chainRequirements = [{ type: StoryRequirementType.Prerequisite, text: 'Self', targetId: entry.id, relationship: 'prerequisite' }];
    assert.throws(() => chainRelationships([entry], entry.game), /Circular/);
});

await test('manual group completion is independent of children, counts once, and stays private', () => {
    const { entry, data, group } = fixture();
    entry.storyRowCompletion = { header: true };
    assert.equal(validPatchOverview(data), true);
    assert.equal(groupHeaderDone(entry, group), true);
    assert.deepEqual(storyTemplateProgress(entry), { total: 2, completed: 1, percent: 50, progression: { total: 1, completed: 1, percent: 100 } });
    assert.equal(fromCatalog(toCatalog(entry), { completed: false, quantity: 0, target: 0, storyRowCompletion: entry.storyRowCompletion }).completed, true);
    assert.equal(entry.storyRowCompletion['bonus'], globalThis.undefined);
    assert.equal(JSON.stringify(toCatalog(entry)).includes('storyRowCompletion'), false);
    assert.equal(storyProgress([entry]).total, 2);
    data.rows = [];
    assert.equal(storyTemplateProgress(entry).total, 1);
    assert.equal(groupHeaderDone(entry, group), true);
});

await test('routes require one complete path plus shared objectives without counting route headers twice', () => {
    const { entry, data, group } = fixture();
    group.headerCompletion = 'all-required';
    group.routesEnabled = true;
    group.routes = [{ id: 'a', title: 'Tin Castle', objectiveIds: ['a1', 'a2', 'bonus'] }, { id: 'b', title: 'Opera House', objectiveIds: ['b1'] }];
    data.rows = [row('a1'), row('a2'), row('b1'), row('shared'), { ...row('bonus'), progressionRole: 'optional' }];
    assert.equal(validPatchOverview(data), true);
    entry.storyRowCompletion = { a1: true, shared: true };
    group.routes[0].contentUrl = 'https://example.com/tin-castle';
    assert.equal(validPatchOverview(data), true);
    group.routes[0].contentUrl = 'file:///tmp/route';
    assert.equal(validPatchOverview(data), false);
    group.routes[0].contentUrl = 'https://example.com/tin-castle';
    assert.equal(storyRouteDone(entry, group.routes[0]), false);
    assert.equal(groupHeaderDone(entry, group), false);
    entry.storyRowCompletion['a2'] = true;
    assert.equal(storyRouteDone(entry, group.routes[0]), true);
    assert.equal(groupHeaderDone(entry, group), true);
    assert.deepEqual(storyTemplateProgress(entry), { total: 5, completed: 3, percent: 60, progression: { total: 2, completed: 2, percent: 100 } });
    entry.storyRowCompletion = { b1: true, shared: true };
    assert.equal(groupHeaderDone(entry, group), true);
    group.routesEnabled = false;
    assert.equal(groupHeaderDone(entry, group), false);
    assert.equal(group.routes[0].objectiveIds.length, 3);
    const converted = convertStoryTemplate(entry, 'endgame-activity');
    assert.deepEqual(converted.entry.storyContent?.groups?.[0].routes, group.routes);
    group.routesEnabled = true;
    assert.equal(groupHeaderDone(entry, group), true);
    group.routes[1].objectiveIds.push('a1');
    assert.equal(validPatchOverview(data), false, 'An objective cannot belong to two alternative routes.');
    group.routes[1].objectiveIds = ['missing'];
    assert.equal(validPatchOverview(data), false);
    group.routes[1].objectiveIds = ['shared'];
    group.routes[1].title = '  ';
    assert.equal(validPatchOverview(data), false);
});

await test('empty and optional-only routes do not complete automatic headers', () => {
    const { entry, data, group } = fixture();
    group.headerCompletion = 'any-required';
    group.routesEnabled = true;
    group.routes = [{ id: 'empty', title: 'Empty', objectiveIds: [] }, { id: 'optional', title: 'Optional', objectiveIds: ['bonus'] }];
    entry.storyRowCompletion = { bonus: true };
    assert.equal(groupHeaderDone(entry, group), false);
    assert.equal(storyTemplateProgress(entry).total, 1);
    group.headerCompletion = 'manual';
    entry.storyRowCompletion['header'] = true;
    assert.equal(groupHeaderDone(entry, group), true);
    assert.equal(storyTemplateProgress(entry).total, 2);
    assert.equal(validPatchOverview(data), true);
});

await test('manual route headers have independent, validated, reversible private completion identities', () => {
    const { entry, data, group } = fixture();
    group.headerCompletion = 'all-required'; group.routesEnabled = true;
    const route = { id: 'route', title: 'Tin Castle', contentUrl: 'https://example.com/route', objectiveIds: ['bonus'], trackHeaderCompletion: true, headerCompletion: 'manual' as const,
        headerTask: { id: 'route-task', content: '', contentType: '', patch: '1.0', notes: 'Retain notes', context: { subtype: 'Mission' } } };
    group.routes = [route];
    assert.equal(validPatchOverview(data), true);
    entry.storyRowCompletion = { 'route-task': true };
    validateStoryProgress(toCatalog(entry), { completed: false, quantity: 0, target: 0, storyRowCompletion: entry.storyRowCompletion }, {});
    assert.equal(storyRouteDone(entry, route), true);
    assert.equal(groupHeaderDone(entry, group), true);
    assert.equal(entry.storyRowCompletion['bonus'], globalThis.undefined);
    assert.equal(storyTemplateProgress(entry).total, 2);
    assert.equal(storyTemplateProgress(entry).completed, 1);
    assert.equal(routeHeaderTask(route)?.content, 'Tin Castle');
    assert.equal(routeHeaderTask(route)?.contentUrl, route.contentUrl);
    route.objectiveIds = [];
    data.rows = [];
    assert.equal(storyTemplateProgress(entry).total, 1);
    route.trackHeaderCompletion = false;
    assert.equal(storyTemplateProgress(entry).total, 0);
    assert.equal(storyRouteDone(entry, route), false);
    assert.equal(route.headerTask.notes, 'Retain notes');
    assert.throws(() => validateStoryProgress(toCatalog(entry), { completed: false, quantity: 0, target: 0, storyRowCompletion: { 'route-task': true } }, {}), /unknown rows/);
    assert.doesNotThrow(() => validateStoryProgress(toCatalog(entry), { completed: false, quantity: 0, target: 0, storyRowCompletion: { 'route-task': true } }, { 'route-task': true }));
    route.trackHeaderCompletion = true;
    assert.equal(storyRouteDone(entry, route), true);
    group.routesEnabled = false;
    assert.equal(storyTemplateProgress(entry).total, 0);
    group.routesEnabled = true;
    data.context = { trackingMode: StoryTrackingMode.Recurring, cycleId: 'route-cycle-2' };
    const cycleKey = storyCompletionKey(entry, routeHeaderTask(route)!)!;
    assert.equal(storyRouteDone(entry, route), false);
    entry.storyRowCompletion[cycleKey] = true;
    assert.equal(storyRouteDone(entry, route), true);
    assert.doesNotThrow(() => validateStoryProgress(toCatalog(entry), { completed: false, quantity: 0, target: 0, storyRowCompletion: entry.storyRowCompletion }, {}));
    assert.deepEqual(convertStoryTemplate(entry, 'world-quests').entry.storyContent?.groups?.[0].routes, group.routes);
    route.headerTask.id = group.headerTask!.id;
    assert.equal(validPatchOverview(data), false);
});

await test('automatic route modes match group required/alternative rules without adding a task', () => {
    const { entry, data, group } = fixture();
    group.headerCompletion = 'all-required'; group.routesEnabled = true;
    group.routes = [{ id: 'route', title: 'Route', objectiveIds: ['required', 'alternative-a', 'alternative-b', 'bonus'], trackHeaderCompletion: true, headerCompletion: 'all-required', headerTask: { ...row('route-task'), groupId: globalThis.undefined } }];
    data.rows = [row('required'), { ...row('alternative-a'), progressionRole: 'alternative' }, { ...row('alternative-b'), progressionRole: 'alternative' }, { ...row('bonus'), progressionRole: 'optional' }];
    const route = group.routes[0];
    entry.storyRowCompletion = { required: true };
    assert.equal(storyRouteDone(entry, route), false);
    entry.storyRowCompletion['alternative-a'] = true;
    assert.equal(storyRouteDone(entry, route), true);
    assert.equal(storyTemplateProgress(entry).total, 4);
    route.headerCompletion = 'any-required';
    entry.storyRowCompletion = { 'alternative-b': true };
    assert.equal(storyRouteDone(entry, route), true);
    entry.storyRowCompletion = { bonus: true };
    assert.equal(storyRouteDone(entry, route), false);
    assert.throws(() => validateStoryProgress(toCatalog(entry), { completed: false, quantity: 0, target: 0, storyRowCompletion: { 'route-task': true } }, {}), /unknown rows/);
    assert.equal(validPatchOverview(data), true);
});

await test('automatic headers support alternatives without inflating total completion', () => {
    const { entry, data, group } = fixture();
    group.headerCompletion = 'all-required';
    data.rows = [{ ...row('route-a'), progressionRole: 'alternative' }, { ...row('route-b'), progressionRole: 'alternative' }, { ...row('bonus'), progressionRole: 'optional' }, { ...row('guide'), progressionRole: 'untracked' }];
    entry.storyRowCompletion = { 'route-a': true };
    assert.equal(groupHeaderDone(entry, group), true);
    assert.deepEqual(storyTemplateProgress(entry), { total: 3, completed: 1, percent: 33, progression: { total: 1, completed: 1, percent: 100 } });
    data.rows.push({ ...row('objective'), progressionRole: 'required' });
    assert.equal(groupHeaderDone(entry, group), false);
    entry.storyRowCompletion['objective'] = true;
    assert.equal(groupHeaderDone(entry, group), true);
    group.headerCompletion = 'any-required';
    delete entry.storyRowCompletion['objective'];
    assert.equal(groupHeaderDone(entry, group), true);
    assert.equal(storyTemplateProgress(entry).progression.total, 1);
    data.rows = [{ ...row('bonus'), progressionRole: 'optional' }];
    assert.equal(groupHeaderDone(entry, group), false);
});

await test('opting out restores legacy behavior and retains all metadata and completion history for re-enabling', () => {
    const { entry, data, group } = fixture();
    const original = structuredClone(group.headerTask);
    group.trackHeaderCompletion = false;
    entry.storyRowCompletion = { header: true };
    assert.equal(storyTemplateProgress(entry).total, 1);
    assert.equal(fromCatalog(toCatalog(entry), { completed: false, quantity: 0, target: 0, storyRowCompletion: entry.storyRowCompletion }).completed, false);
    assert.doesNotThrow(() => validateStoryProgress(toCatalog(entry), { completed: false, quantity: 0, target: 0, storyRowCompletion: entry.storyRowCompletion }, { header: true }));
    assert.throws(() => validateStoryProgress(toCatalog(entry), { completed: false, quantity: 0, target: 0, storyRowCompletion: { header: false } }, { header: true }));
    group.trackHeaderCompletion = true;
    assert.deepEqual(group.headerTask, original);
    assert.equal(groupHeaderDone(entry, group), true);
    assert.equal(data.rows[0].progressionRole, 'optional');
});

await test('API permits only active manual header keys, preserves history and respects recurring cycles', () => {
    const { entry, data, group } = fixture();
    const state = { completed: true, quantity: 0, target: 0, storyRowCompletion: { header: true } };
    assert.doesNotThrow(() => validateStoryProgress(toCatalog(entry), state, {}));
    group.headerCompletion = 'any-required';
    assert.throws(() => validateStoryProgress(toCatalog(entry), state, {}));
    group.headerCompletion = 'manual';
    data.context = { trackingMode: StoryTrackingMode.Recurring, cycleId: 'cycle-2' };
    const key = storyCompletionKey(entry, groupHeaderTask(group)!)!;
    entry.storyRowCompletion = { header: true, 'cycle:cycle-1:header': true };
    assert.equal(groupHeaderDone(entry, group), false);
    entry.storyRowCompletion[key] = true;
    assert.equal(groupHeaderDone(entry, group), true);
    assert.doesNotThrow(() => validateStoryProgress(toCatalog(entry), { ...state, storyRowCompletion: entry.storyRowCompletion }, { header: true, 'cycle:cycle-1:header': true }));
});

await test('validation rejects invalid behaviors, roles and colliding header identities', () => {
    const { data } = fixture();
    assert.equal(validPatchOverview({ ...data, groups: [{ ...data.groups![0], headerTask: { ...row('bonus') } }] }), false);
    assert.equal(validPatchOverview({ ...data, groups: [{ ...data.groups![0], headerCompletion: 'unknown' }] }), false);
    assert.equal(validPatchOverview({ ...data, rows: [{ ...data.rows[0], progressionRole: 'unknown' }] }), false);
    assert.equal(validPatchOverview({ ...data, groups: [{ ...data.groups![0], headerTask: globalThis.undefined }] }), false);
    assert.equal(validPatchOverview(emptyPatchOverview()), true);
});

await test('shared event completion uses branch progression without completing the unused route', () => {
    const { entry, data, group } = fixture();
    group.headerCompletion = 'any-required';
    data.rows = [{ ...row('a'), progressionRole: 'alternative' }, { ...row('b'), progressionRole: 'alternative' }];
    const event = { ...entry, kind: 'events' as const, storyContent: globalThis.undefined, eventStory: data };
    const state = sharedEventState(event, { completed: false, quantity: 0, target: 0, storyRowCompletion: { a: true } });
    assert.equal(state.completed, true);
    assert.equal(state.storyRowCompletion?.['b'], globalThis.undefined);
    assert.equal(eventProgress({ ...event, ...state }).completed, eventProgress({ ...event, ...state }).total);
    data.rows.push({ ...row('bonus'), progressionRole: 'optional' });
    const bulk = setEventCompletion(event, true, state);
    assert.equal(bulk.storyRowCompletion?.['bonus'], globalThis.undefined);
});

await test('existing objective memberships share completion and template changes retain opt-in settings and identities', () => {
    const { entry, data, group } = fixture();
    group.headerCompletion = 'all-required';
    group.objectiveIds = ['external'];
    data.rows = [{ ...row('external'), groupId: 'other' }];
    data.groups!.push({ id: 'other', title: 'Other group' });
    entry.storyRowCompletion = { external: true };
    assert.equal(validPatchOverview(data), true);
    assert.equal(groupHeaderDone(entry, group), true);
    const converted = convertStoryTemplate(entry, 'world-quests').entry;
    assert.deepEqual(converted.storyContent?.groups, data.groups);
    assert.deepEqual(converted.storyRowCompletion, entry.storyRowCompletion);
    assert.equal(groupHeaderDone(converted, converted.storyContent!.groups![0]), true);
});

await test('quest chain requirements survive catalog storage and use standard validation', () => {
    const { entry, data, group } = fixture();
    group.chainRequirements = [{ type: StoryRequirementType.Prerequisite, text: ' Adventure Rank 8 ' }];
    trimPatchOverviewText(data);
    assert.equal(validPatchOverview(data), true);
    const saved = fromCatalog(toCatalog(entry), { completed: false, quantity: 0, target: 0 });
    assert.equal(saved.storyContent?.groups?.[0].chainRequirements?.[0].text, 'Adventure Rank 8');
    group.chainRequirements[0].targetId = 'invalid.$id';
    assert.equal(validPatchOverview(data), false);
    group.chainRequirements = [];
    trimPatchOverviewText(data);
    assert.equal(group.chainRequirements, globalThis.undefined);
});

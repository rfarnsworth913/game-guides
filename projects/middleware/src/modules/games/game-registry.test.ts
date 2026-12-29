import { GameFeature, GameVisibility } from '@lib/enums/games.enum';
import { eventFixture } from '@common/testing/event-fixture';
import { achievementFixture, achievementCategoryFixture } from '@common/testing/achievement-fixture';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ObjectId, type Collection, type Document } from 'mongodb';
import { GameRepository, gameDocumentName } from './games.repository';
import { defaultGameOverview, gameOverviewErrors, normalizeGameColor, validGameOverview } from '@common/workspace/game-overview';
import { GAMES } from '@lib/constants/workspace.constants';
import { createApi } from '../../app/server';
import { editorFixture } from '../../tests/helpers/test-support';
import { ApiError } from '../../core/errors/app-error';
import type { AddressInfo } from 'node:net';

function registryRepository() {
    const documents: Document[] = GAMES.map(game => ({ _id: new ObjectId(), name: gameDocumentName(game.id), _gameId: game.id,
        _gameOverview: defaultGameOverview(game.id), _revision: 0, _schemaVersion: 2,
        story: [], characters: [], events: [], inventory: [], plans: [], teams: [], achievements: [] }));
    function matches(document: Document, filter: Document): boolean {
        return Object.entries(filter as Record<string, unknown>).every(([key, expected]) => {
            const value = key.split('.').reduce<unknown>((current, part) => current && typeof current === 'object' ? (current as Document)[part] : globalThis.undefined, document);
            if (expected && typeof expected === 'object' && '$ne' in expected) {return value !== expected.$ne;}
            if (expected && typeof expected === 'object' && '$type' in expected) {return typeof value === expected.$type;}
            return value instanceof ObjectId && expected instanceof ObjectId ? value.equals(expected) : value === expected;
        });
    }
    const collection = {
        find: (filter: Document) => ({ toArray: async () => structuredClone(documents.filter(document => matches(document, filter))) }),
        findOne: async (filter: Document) => documents.find(document => matches(document, filter)) ?? null,
        insertOne: async (document: Document) => {documents.push({ ...document, _id: new ObjectId() });},
        updateOne: async (filter: Document, update: Document) => {
            const document = documents.find(item => matches(item, filter));
            if (!document) {return { matchedCount: 0 };}
            Object.assign(document, update['$set']);
            return { matchedCount: 1 };
        },
    } as unknown as Collection<Document>;
    return { repository: new GameRepository(collection, collection), documents };
}

await test('startup preserves unidentified records without blocking game initialization', async () => {
    const orphan = { _id: new ObjectId(), name: null, _schemaVersion: 2, story: [{ id: 'retained-story' }] };
    const original = { ...orphan, story: structuredClone(orphan.story) };
    const writes: Document[] = [];
    let backups = 0;
    const collection = {
        createIndex: async () => '',
        find: () => ({ async *[Symbol.asyncIterator]() {yield orphan;} }),
        updateOne: async (filter: Document) => {writes.push(filter); return {matchedCount: 1};},
    } as unknown as Collection<Document>;
    const backupCollection = {updateOne: async () => {backups++;}} as unknown as Collection<Document>;
    await new GameRepository(collection, backupCollection).initialize();
    assert.deepEqual(orphan, original);
    assert.equal(backups, 0);
    assert.equal(writes.length, GAMES.length * 2);
    assert.equal(writes.some(filter => filter['_id'] === orphan._id), false);
});

await test('game overviews validate IDs, images, feature flags and bounded metadata', () => {
    const game = defaultGameOverview('new-rpg');
    assert.equal(validGameOverview(game), true);
    for (const bad of [{ gameId: '../bad' }, { gameId: 'constructor' }, { id: 'legacy-id' }, { name: ' ' }, { features: ['unsupported'] },
        { features: ['story', 'story'] }, { icon: 'data:text/html,unsafe' }, { banner: '/private/file' },
        { color: 'url(https://example.com)' }, { extra: 'not allowed' }, { revision: -1 }]) {
        assert.equal(validGameOverview({ ...game, ...bad }), false);
    }
    assert.equal(validGameOverview({ ...game, icon: '/api/games/new-rpg/images/icon-a123.png', features: {} }), true);
});
await test('highlight colors accept opaque RGB only and persist normalized without changing game identity', async () => {
    const { repository } = registryRepository();
    const game = defaultGameOverview('genshin');
    assert.equal(normalizeGameColor('#12abEF'), 'rgba(18, 171, 239, 1)');
    assert.equal(normalizeGameColor('rgb(1, 2, 3)'), 'rgba(1, 2, 3, 1)');
    for (const color of ['rgba(1, 2, 3, .5)', 'rgba(1, 2, 3)', 'rgb(1, 2, 3, 1)', 'rgb(256, 0, 0)', 'var(--untrusted)', 'red; color: black', 'url(https://example.com)']) {
        assert.ok(gameOverviewErrors({ ...game, color }).color);
        await assert.rejects(repository.saveOverview({ ...game, color }), { status: 400 });
    }
    const saved = await repository.saveOverview({ ...game, color: '#12abEF' });
    assert.equal(saved.color, 'rgba(18, 171, 239, 1)');
    assert.equal((await repository.read('genshin')).overview?.color, saved.color);
});

await test('renaming and restricting games preserve public shared data and parser identity', async () => {
    const { repository, documents } = registryRepository();
    const original = documents.find(document => document['_gameId'] === 'genshin')!;
    original['inventory'] = [{ id: 'material', kind: 'inventory', game: 'genshin', name: 'Material', category: '', notes: '',
        rarity: 1, order: 0, day: '', members: [], requirements: [] }];
    const before = await repository.read('genshin');
    const edited = await repository.saveOverview({ ...before.overview!, name: 'A new display title', features: { inventory: { feature: GameFeature.Inventory, visibility: GameVisibility.Public } } });
    assert.equal((await repository.read('genshin')).name, 'A new display title');
    assert.equal(original['name'], 'Genshin Impact');
    assert.deepEqual((await repository.read('genshin')).entries, before.entries);
    assert.equal((await repository.read('genshin')).revision, before.revision);
    await assert.rejects(repository.saveOverview(before.overview!), { status: 409 });
    const restricted = await repository.saveOverview({ ...edited, visibility: GameVisibility.Editors });
    assert.equal((await repository.list()).some(game => game.gameId === 'genshin'), true);
    assert.equal((await repository.list(true)).some(game => game.gameId === 'genshin'), true);
    assert.deepEqual((await repository.read('genshin')).entries, before.entries);
    await repository.saveOverview({ ...restricted, visibility: GameVisibility.Public });
    assert.deepEqual((await repository.read('genshin')).entries, before.entries);
    assert.equal(documents.length, GAMES.length);
});

await test('custom games support catalog writes and keep stable IDs across overview edits', async () => {
    const { repository } = registryRepository();
    const game = await repository.saveOverview({ ...defaultGameOverview('custom-rpg'), name: 'Custom RPG', features: { events: { feature: GameFeature.Events, visibility: GameVisibility.Public } } }, true);
    await assert.rejects(repository.saveOverview(game, true), { status: 409 });
    const entry = { id: 'event', game: game.gameId, kind: 'events' as const, eventDefinition: eventFixture('New event', {}, {id:'event'}), name: 'New event', category: '', notes: '', rarity: 1,
        order: 0, day: '', members: [], requirements: [] };
    await repository.write(game.gameId, [entry], 0);
    await repository.saveOverview({ ...game, name: 'Renamed RPG', features: {} });
    assert.equal((await repository.read(game.gameId)).entries[0].id, 'event');
    assert.equal((await repository.read(game.gameId)).name, 'Renamed RPG');
});

await test('game management endpoints reject guests and players and require current overview revisions', async t => {
    const { repository } = registryRepository();
    const security = { ...editorFixture, async requireUser(request: import('node:http').IncomingMessage) {
        if (!request.headers['x-test-role']) {throw new ApiError(401, 'Authentication required.');}
        return { ...await editorFixture.requireUser(request), editor: request.headers['x-test-role'] === 'editor' };
    }, async requireEditor(request: import('node:http').IncomingMessage) {
        if (request.headers['x-test-role'] !== 'editor') {throw new ApiError(request.headers['x-test-role'] ? 403 : 401, 'Editor required.');}
        return editorFixture.requireEditor(request);
    } };
    const server = createApi(repository, ['http://localhost:4200'], async () => true, globalThis.undefined, security);
    await new Promise<void>(resolve => {server.listen(0, '127.0.0.1', resolve);});
    t.after(() => new Promise<void>(resolve => {server.close(() => resolve()); server.closeAllConnections();}));
    const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    const game = defaultGameOverview('new-game');
    const request = (path: string, method: string, role?: string, body?: unknown) => fetch(base + path, {
        method, headers: { 'Content-Type': 'application/json', ...(role ? { 'x-test-role': role } : {}) },
        ...(body ? { body: JSON.stringify(body) } : {}),
    });
    for (const role of [globalThis.undefined, 'player']) {
        for (const [path, method, body] of [['/api/games', 'POST', game], ['/api/games/genshin/overview', 'PUT', defaultGameOverview('genshin')], ['/api/games/genshin', 'DELETE', { revision: 0 }]] as const) {
            assert.equal((await request(path, method, role, body)).status, role ? 403 : 401);
        }
        assert.equal((await request('/api/games/registry', 'GET', role)).status, role ? 403 : 401);
    }
    assert.equal((await request('/api/games', 'POST', 'editor', game)).status, 201);
    assert.equal((await request('/api/games/new-game/overview', 'PUT', 'editor', { ...game, gameId: 'wrong-game' })).status, 400);
    assert.equal((await request('/api/games/new-game', 'DELETE', 'editor', { revision: 0 })).status, 200);
    assert.equal((await request('/api/games/new-game/overview', 'PUT', 'editor', game)).status, 409);
    assert.equal((await request('/api/games/new-game', 'GET')).status, 200);
    assert.equal((await request('/api/games/new-game/workspace', 'GET')).status, 401);
    assert.equal((await request('/api/games/new-game/workspace', 'GET', 'player')).status, 403);
    assert.equal((await request('/api/games/new-game/workspace', 'GET', 'editor')).status, 200);
    const configuration = (await repository.read('new-game')).overview!;
    await repository.saveOverview({ ...configuration, visibility: GameVisibility.Public, features: { story: { feature: GameFeature.Story, visibility: GameVisibility.Editors } } });
    assert.equal((await request('/api/games/new-game/workspace', 'GET')).status, 200);
    assert.equal((await request('/api/games/new-game/workspace?feature=story', 'GET', 'player')).status, 403);
    assert.equal((await request('/api/games/new-game/workspace?feature=story', 'GET', 'editor')).status, 200);
    assert.equal((await request('/api/games/new-game/workspace?feature=events', 'GET', 'editor')).status, 404);
    assert.equal((await request('/api/games/new-game/parsed', 'GET')).status, 200);
});
await test('startup leaves canonical achievements and their revisions untouched', async () => {
    const categories=[{...achievementCategoryFixture(),achievements:[achievementFixture()]}];
    const original={_id:new ObjectId(),gameId:'genshin',_gameId:'genshin',_schemaVersion:3,_revision:4,content:{achievements:categories,story:[{id:'untouched'}]}};
    const before=structuredClone(original.content);
    const writes:Document[]=[];const backups:Document[]=[];
    const collection={createIndex:async()=>'',find:(filter:Document)=>({async *[Symbol.asyncIterator](){if(filter['_schemaVersion']===3&&!filter['$or']) {yield original;}}}),
        updateOne:async(filter:Document,update:Document)=>{if(filter['_id']) {writes.push(update);}return {matchedCount:1};}} as unknown as Collection<Document>;
    const backupCollection={updateOne:async(_filter:Document,update:Document)=>{backups.push(update);return {matchedCount:1};}} as unknown as Collection<Document>;
    await new GameRepository(collection,backupCollection).initialize();
    assert.deepEqual(writes,[]);assert.deepEqual(backups,[]);
    assert.deepEqual(original.content,before);assert.equal(original._revision,4);
});

await test('saving inventory through the game repository keeps materials separate from character rules and player quantities', async ()=>{
    const {repository,documents}=registryRepository();
    const doc=documents.find(item=>item['_gameId']==='genshin')!;
    doc['gameId']='genshin';
    doc['content']={inventory:{materials:[],categories:[],families:[],recipes:[]}};
    const before=await repository.read('genshin');
    const saved=await repository.write('genshin',[...before.entries,{
        kind:'inventory',game:'genshin',id:'manual',name:'Manual',category:'Experience',notes:'',
        rarity:3,order:0,day:'',members:[],requirements:[],
    }],before.revision);
    assert.equal(saved.inventory?.materials[0].id,'manual');
    assert.equal(saved.inventory?.categories[0].label,'Experience');
    assert.equal(saved.characterRules,globalThis.undefined);
    assert.equal(saved.entries.find(entry=>entry.id==='manual')?.category,saved.inventory?.categories[0].id);
    assert.equal('quantity' in saved.inventory!.materials[0],false);
});

await test('validates story guide map links and persists their display order', async () => {
    const game = defaultGameOverview('custom-map-game');
    const maps = [{title:'World',url:'https://maps.example/world'}, {title:'Region',url:'https://maps.example/region'}];
    game.features.story!.maps = maps;
    assert.equal(validGameOverview(game),true);
    const {repository} = registryRepository();
    const saved = await repository.saveOverview(game,true);
    assert.deepEqual(saved.features.story?.maps,maps);
    for (const url of ['data:text/plain,invalid','https://user:password@maps.example','http://maps.example', maps[0].url]) {
        game.features.story!.maps = [maps[0],{title:'Duplicate or invalid',url}];
        assert.equal(validGameOverview(game),false);
    }
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AddressInfo } from 'node:net';
import { Collection, Document } from 'mongodb';
import type {
    WorkspaceCharacterRules as CharacterRules,
    CatalogEntry,
    GameSnapshot,
    PlayerState
} from '@lib/types/workspace.type';
import { emptyCharacterDefinition, emptyCharacterCollection, validCharacterRules, validCharacterCollection, validCharacterDefinition, characterCollectionFits } from "@common/characters/characters";
import { toCatalog, fromCatalog, validCatalog } from "@common/workspace/workspace";

import { validProgressState } from "@common/player/player-progress";
import { ApiError } from '../../core/errors/app-error';
import { GameRepository } from '../games/games.repository';
import { createApi } from "../../app/server";
import type { Security } from '../../core/auth/auth.types';

const rules: CharacterRules = {
    levelCap: 90,
    rarities: [4, 5],
    weaponTypes: ['Sword'],
    damageTypes: ['Physical'],
    roles: ['DPS', 'Support'],
    equipmentSlots: [
        { id: 'weapon', label: 'Weapon', limit: 1 },
        { id: 'accessories', label: 'Accessories', limit: 2 },
    ],
    progressionTracks: [{ id: 'ascension', label: 'Ascension', max: 6 }],
};
const character: CatalogEntry = {
    id: 'vesna',
    game: 'genshin',
    kind: 'characters',
    name: 'Vesna',
    rarity: 5,
    category: '',
    notes: '',
    order: 0,
    day: '',
    members: [],
    requirements: [],
    characterDefinition: {
        ...emptyCharacterDefinition(),
        weaponType: 'Sword',
        damageType: 'Physical',
        roles: ['DPS'],
        skills: [{ name: 'Strike', description: 'Attack' }],
        guides: [{ title: 'Build guide', url: 'https://example.com/vesna' }],
    },
};
const state: PlayerState = {
    completed: false,
    quantity: 0,
    target: 0,
    characterCollection: {
        ...emptyCharacterCollection('vesna'),
        current: {level: 50, experience: 0, skillLevels: [], equipment: { weapon: ['Excalibur'], accessories: ['Ring of Power', 'Amulet of Wisdom'] }, enhancementRankId: 3},
    },
};

await test('enhancement categories are optional and slot assignments must reference a defined category', () => {
    assert.equal(validCharacterRules(rules), true);
    const categorized = {
        ...rules,
        enhancementCategories: ['Weapon', 'Artifact'],
        equipmentSlots: [{ id: 'weapon', label: 'Weapon', limit: 1, category: 'Weapon' }],
    };
    assert.equal(validCharacterRules(categorized), true);
    assert.equal(
        validCharacterRules({ ...categorized, enhancementCategories: ['Artifact'] }),
        false,
    );
    assert.equal(
        validCharacterRules({ ...categorized, enhancementCategories: ['Weapon', 'Weapon'] }),
        false,
    );
    assert.equal(validCharacterRules({ ...categorized, enhancementCategories: [''] }), false);
    assert.equal(
        validCharacterRules({
            ...categorized,
            equipmentSlots: [{ id: 'weapon', label: 'Weapon', limit: 1, category: '' }],
        }),
        true,
    );
});

await test('development goals and personal data validate independently from shared definitions', () => {
    const definition = {
        ...emptyCharacterDefinition(),
        skills: [{ id: 'strike', name: 'Strike', description: '', maxLevel: 10 }],
    };
    const current = { ...emptyCharacterCollection('vesna'), current: {level: 50, experience: 0, skillLevels: [{skillId:"strike",level:4}]} };
    const target = { level: 90, skillLevels: [{skillId:'strike',level:8}] };
    const plan = {
        ...current,
        target,
        notes: 'Personal reminder',
    };
    assert.equal(validCharacterCollection(plan), true);
    assert.equal(characterCollectionFits(plan, rules, definition), true);
    assert.equal(
        characterCollectionFits({ ...plan, target: { ...target, level: 1001 } }, rules, definition),
        false,
    );
    assert.equal(
        characterCollectionFits(
            { ...plan, target: { ...target, skillLevels: [{skillId:'strike',level:11}] } },
            rules,
            definition,
        ),
        false,
    );
    assert.equal(
        validCharacterCollection({
            ...plan,
            target: { ...target, notes: 'Invalid nested personal state' },
        }),
        false,
    );
    assert.equal(validCharacterCollection({ ...plan, notes: 'x'.repeat(5001) }), false);
    assert.equal(
        validCharacterCollection({
            ...plan,
            personalGuides: [{ title: 'Invalid', url: 'data:text/html,invalid' }],
        }),
        false,
    );
    assert.equal(
        characterCollectionFits(
            { ...plan, target: { ...target, enhancementRankId: 7 } },
            rules,
            definition,
        ),
        false,
    );
});

await test('ascension caps and individual skill maxima are enforced at boundaries', () => {
    const gated: CharacterRules = {
        ...rules,
        ascensionRanks: [
            { levelCap: 20, skillLevelCap: 1 },
            { levelCap: 40, skillLevelCap: 4 },
            { levelCap: 90, skillLevelCap: 10 },
        ],
    };
    const definition = {
        ...emptyCharacterDefinition(),
        skills: [{ id: 'strike', name: 'Strike', description: '', maxLevel: 8 }],
        passiveSkills: [{ id: 'passive', name: 'Passive', description: '', maxLevel: 1 }],
    };
    assert.equal(validCharacterRules(gated), true);
    for (const ascensionRanks of [
        [{ levelCap: 20, skillLevelCap: 1 }],
        [{ levelCap: 90, skillLevelCap: 0 }],
        [
            { levelCap: 40, skillLevelCap: 4 },
            { levelCap: 90, skillLevelCap: 1 },
        ],
        [
            { levelCap: 90, skillLevelCap: 1 },
            { levelCap: 90, skillLevelCap: 4 },
        ],
    ])
        {assert.equal(validCharacterRules({ ...rules, ascensionRanks }), false);}
    assert.equal(validCharacterDefinition(definition), true);
    assert.equal(
        validCharacterDefinition({
            ...definition,
            skills: [{ ...definition.skills[0], maxLevel: 0 }],
        }),
        false,
    );
    const build = {
        ...emptyCharacterCollection('vesna'),
        current: {level: 40, experience: 0, ascensionRankId: "rank-1", skillLevels: [{skillId:'strike',level:4}]},
    };
    assert.equal(validCharacterCollection(build), true);
    assert.equal(characterCollectionFits(build, gated, definition), true);
    assert.equal(characterCollectionFits({ ...build, current: { ...build.current, level: 41 } }, gated, definition), false);
    assert.equal(characterCollectionFits({ ...build, current: { ...build.current, ascensionRankId: 'rank-0' } }, gated, definition), false);
    assert.equal(characterCollectionFits({ ...build, current: { ...build.current, ascensionRankId: 'rank-3' } }, gated, definition), false);
    assert.equal(
        characterCollectionFits({ ...build, current: { ...build.current, skillLevels: [{skillId:'strike',level:5}] } }, gated, definition),
        false,
    );
    assert.equal(
        characterCollectionFits(
            { ...build, current: { ...build.current, ascensionRankId: 'rank-2', skillLevels: [{skillId:'strike',level:8}] } },
            gated,
            definition,
        ),
        true,
    );
    assert.equal(
        characterCollectionFits(
            { ...build, current: { ...build.current, ascensionRankId: 'rank-2', skillLevels: [{skillId:'strike',level:9}] } },
            gated,
            definition,
        ),
        false,
    );
    assert.equal(
        characterCollectionFits({ ...build, current: { ...build.current, skillLevels: [{skillId:'passive',level:2}] } }, gated, definition),
        false,
    );
    assert.equal(
        characterCollectionFits({ ...build, current: { ...build.current, skillLevels: [{skillId:'unknown',level:1}] } }, gated, definition),
        false,
    );
    assert.equal(validCharacterCollection({ ...build, skillLevels: { strike: 1.5 } }), false);
    assert.equal(characterCollectionFits(emptyCharacterCollection('vesna'), gated, definition), true);
});

await test('character definitions exclude personal builds and validate nested data and safe guide links', () => {
    const shared = toCatalog(fromCatalog(character, state));
    assert.equal(validCatalog([shared], 'genshin'), true);
    assert.equal('characterCollection' in shared, false);
    assert.equal(
        validCatalog([{ ...shared, characterCollection: state.characterCollection }], 'genshin'),
        false,
    );
    assert.equal(
        validCatalog(
            [{ ...shared, characterDefinition: { ...character.characterDefinition, level: 50 } }],
            'genshin',
        ),
        false,
    );
    assert.equal(
        validCatalog(
            [
                {
                    ...shared,
                    characterDefinition: {
                        ...character.characterDefinition,
// eslint-disable-next-line no-script-url -- Intentional unsafe URL fixture verifies rejection.
                        guides: [{ title: 'Bad', url: 'javascript:alert(1)' }],
                    },
                },
            ],
            'genshin',
        ),
        false,
    );
    assert.equal(validCharacterRules({ ...rules, levelCap: -1 }), false);
    assert.equal(
        validCharacterRules({
            ...rules,
            equipmentSlots: [...rules.equipmentSlots, rules.equipmentSlots[0]],
        }),
        false,
    );
    assert.equal(
        validCharacterCollection({
            ...state.characterCollection,
            gear: JSON.parse('{"__proto__":["bad"]}') as unknown,
        }),
        false,
    );
    assert.equal(validProgressState({ 'genshin/vesna': state }), true);
    assert.equal(
        validProgressState({
            'genshin/vesna': {
                ...state,
                characterCollection: { ...state.characterCollection, userId: 'bob' },
            },
        }),
        false,
    );
});

await test('game-wide character rules survive catalog writes and remain separate from character definitions', async () => {
    let document: Record<string, unknown> & { characters: CatalogEntry[] } = {
        _id: 'game',
        name: 'Genshin Impact',
        _revision: 0,
        _schemaVersion: 2,
        characters: [character],
        achievements: [],
        story: [],
        inventory: [],
        events: [],
        plans: [],
        teams: [],
    };
    const collection = {
        findOne: async () => structuredClone(document),
        updateOne: async (filter: Document, update: Document) => {
            if (filter['_revision'] !== document['_revision']) {return { matchedCount: 0 };}
            document = { ...document, ...update['$set'] as Record<string, unknown> };
            return { matchedCount: 1 };
        },
    } as unknown as Collection<Document>;
    const repository = new GameRepository(collection, collection);
    await repository.write('genshin', [character], 0, rules);
    await repository.write('genshin', [{ ...character, name: 'Updated Vesna' }], 1);
    const saved = await repository.read('genshin');
    assert.deepEqual(saved.characterRules, rules);
    assert.equal(saved.entries[0].name, 'Updated Vesna');
    assert.equal('characterCollection' in document['characters'][0], false);
    assert.equal('characterRules' in document['characters'][0], false);
    await assert.rejects(
        repository.write('genshin', [character], 2, { ...rules, weaponTypes: ['Bow'] }),
        { status: 400 },
    );
});

await test('character API isolates collections, checks shared rules, and keeps catalog edits editor-only', async (t) => {
    let snapshot: GameSnapshot = {
        id: 'genshin',
        name: 'Genshin Impact',
        revision: 0,
        entries: [character],
        characterRules: rules,
    };
    const accounts = new Map<string, { revision: number; state: Record<string, PlayerState> }>();
    let catalogWrites = 0;
    const security: Security = {
        async handle() {
            return false;
        },
        async requireUser(request) {
            const id = request.headers.authorization?.replace('Bearer ', '');
            if (!id) {throw new ApiError(401, 'Sign in required');}
            return { id, name: id, editor: id === 'editor', csrf: '' };
        },
        async requireEditor(request) {
            const user = await this.requireUser(request);
            if (!user.editor) {throw new ApiError(403, 'Editor required');}
            return user;
        },
    };
    const server = createApi(
        {
            async read() {
                return structuredClone(snapshot);
            },
            async parsed() {
                return {};
            },
            async write(_id, entries, revision, characterRules) {
                catalogWrites++;
                snapshot = {
                    ...snapshot,
                    entries,
                    revision: revision + 1,
                    ...(characterRules ? { characterRules } : {}),
                };
                return snapshot;
            },
        },
        ['http://localhost:4200'],
        async () => true,
        globalThis.undefined,
        security,
        {
            async read(user) {
                return structuredClone(accounts.get(user) ?? { revision: 0, state: {} });
            },
            async patch(user, revision, changes) {
                const current = accounts.get(user) ?? { revision: 0, state: {} };
                if (revision !== current.revision) {throw new ApiError(409, 'Stale progress');}
                const next = { revision: revision + 1, state: { ...current.state, ...changes } };
                accounts.set(user, next);
                return next;
            },
        },
    );
    await new Promise<void>((resolve) => { server.listen(0, '127.0.0.1', resolve); });
    t.after(
        () =>
            new Promise<void>((resolve) => {
                server.close(() => resolve());
                server.closeAllConnections();
            }),
    );
    const base = 'http://127.0.0.1:' + (server.address() as AddressInfo).port;
    const patch = (collection: unknown, user = 'alice', revision = 0) =>
        fetch(base + '/api/me/progress', {
            method: 'PATCH',
            headers: {
                Authorization: 'Bearer ' + user,
                Origin: 'http://localhost:4200',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                revision,
                changes: { 'genshin/vesna': { ...state, characterCollection: collection } },
            }),
        });
    assert.equal((await patch(state.characterCollection)).status, 200);
    assert.deepEqual(
        ((
            await (
                await fetch(base + '/api/me/progress', { headers: { Authorization: 'Bearer bob' } })
            ).json()
        ) as { state: unknown }).state,
        {},
    );
    assert.equal((await patch({ ...state.characterCollection, level: 91 }, 'bob')).status, 400);
    assert.equal(
        (await patch({ ...state.characterCollection, gear: { unknown: ['Item'] } }, 'bob')).status,
        400,
    );
    assert.equal(
        (await patch({ ...state.characterCollection, gear: { weapon: ['One', 'Two'] } }, 'bob'))
            .status,
        400,
    );
    assert.equal(
        (await patch({ ...state.characterCollection, enhancementRankId: 7 }, 'bob'))
            .status,
        400,
    );
    assert.equal(
        (
            await fetch(base + '/api/games/genshin/catalog', {
                method: 'PUT',
                headers: {
                    Authorization: 'Bearer alice',
                    Origin: 'http://localhost:4200',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ revision: 0, entries: [character], characterRules: rules }),
            })
        ).status,
        403,
    );
    assert.equal(
        (await patch({ ...emptyCharacterCollection('vesna'), owned: false }, 'alice', 1)).status,
        200,
    );
    snapshot.characterRules = {
        ...rules,
        ascensionRanks: [
            { levelCap: 20, skillLevelCap: 1 },
            { levelCap: 90, skillLevelCap: 6 },
        ],
    };
    snapshot.entries = [
        {
            ...character,
            characterDefinition: {
                ...character.characterDefinition!,
                skills: [{ id: 'strike', name: 'Strike', description: '', maxLevel: 4 }],
            },
        },
    ];
    assert.equal(
        (await patch({ ...state.characterCollection, ascensionRankId: 'rank-0' }, 'bob')).status,
        400,
    );
    assert.equal(
        (
            await patch(
                { ...state.characterCollection, ascensionRankId: 'rank-1', skillLevels: [{skillId:'strike',level:5}] },
                'bob',
            )
        ).status,
        400,
    );
    const enhanced = {
        ...state.characterCollection,
        current: {...state.characterCollection!.current, ascensionRankId:'rank-1',skillLevels:[{skillId:'strike',level:4}]},
        target: {
            level: 90,
            ascensionRankId: 'rank-1',
            skillLevels: [{skillId:'strike',level:4}],
            enhancementRankId: 6,
        },
        notes: 'Private development goal',
    };
    assert.equal(
        (await patch({ ...enhanced, target: { ...enhanced.target, level: 1001 } }, 'bob')).status,
        400,
    );
    assert.equal(
        (
            await patch(
                { ...enhanced, owned: false, target: { ...enhanced.target, level: 100 } },
                'bob',
            )
        ).status,
        400,
    );
    assert.equal((await patch(enhanced, 'bob')).status, 200);
    const saved = await (
        await fetch(base + '/api/me/progress', { headers: { Authorization: 'Bearer bob' } })
    ).json() as { state: Record<string, { characterCollection: unknown }> };
    assert.deepEqual(saved.state['genshin/vesna'].characterCollection, enhanced);
    assert.equal(snapshot.entries.length, 1);
    assert.equal(catalogWrites, 0);
    const updateRules = (characterRules: unknown) =>
        fetch(base + '/api/games/genshin/catalog', {
            method: 'PUT',
            headers: {
                Authorization: 'Bearer editor',
                Origin: 'http://localhost:4200',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ revision: 0, entries: [character], characterRules }),
        });
    assert.equal((await updateRules({ ...rules, owned: true })).status, 400);
    assert.equal((await updateRules({ ...rules, levelCap: 100 })).status, 200);
    assert.equal(snapshot.characterRules?.levelCap, 100);
});

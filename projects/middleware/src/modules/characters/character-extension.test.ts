import { test } from 'node:test';
import assert from 'node:assert/strict';
import type {
    WorkspaceCharacterDefinition as CharacterDefinition,
    WorkspaceCharacterRules as CharacterRules,
    WorkspaceCharacterCollection as CharacterCollection,
    CatalogEntry
} from '@lib/types/workspace.type';
import { emptyCharacterCollection, emptyCharacterDefinition, validCharacterCollection, validCharacterDefinition, validCharacterRules, characterCollectionFits, characterDefinitionFits } from '@common/characters/characters';
import { validCharacterResources } from '@common/characters/character-extension';
import { characterCatalogRecord } from '@common/characters/character-catalog';
import { validCatalog } from '@common/workspace/workspace';
import { ProgressService } from '../progress/progress.service';
import type { CatalogRepository, AccountProgressRepository } from '../../app/app.types';

// Deliberately synthetic limits: these are architecture fixtures, not verified game presets.
const baseRules: CharacterRules = { levelCap: 100, rarities: [5], weaponTypes: [], damageTypes: [], roles: [], equipmentSlots: [], progressionTracks: [] };
const definition = (extra: Partial<CharacterDefinition> = {}): CharacterDefinition => ({ ...emptyCharacterDefinition(), schemaVersion: 2, ...extra });
const character: CatalogEntry = { id: 'character', game: 'genshin', kind: 'characters', name: 'Test character', notes: '', rarity: 5, category: '', order: 0, day: '', members: [], requirements: [] };

await test('partial goals validate only specified skills and reject duplicate or unknown IDs', () => {
    const current = emptyCharacterCollection('character');
    const rules = {...baseRules, progressionTracks:[{id:'rank',label:'Rank',max:6}]};
    const data = {...emptyCharacterDefinition(),skills:[{id:'talent',name:'Talent',description:'',maxLevel:10}]};
    const skill = {skillId:'talent',level:8};
    assert.ok(characterCollectionFits({...current,target:{skillLevels:[skill]}},rules,data));
    assert.ok(!validCharacterCollection({...current,target:{skillLevels:[skill,skill]}}));
    assert.ok(!characterCollectionFits({...current,target:{skillLevels:[{...skill,skillId:'unknown'}]}},rules,data));
    assert.ok(!characterCollectionFits({...current,target:{enhancementRankId:7}},rules,data));
    assert.ok(!validCharacterCollection({...current,current:{...current.current,nodeStates:{}}}));
});
await test('independent abilities and resources validate and unknown fields are rejected', () => {
    const rules = baseRules;
    const data = definition({ abilities: [{ id: 'ability', name: 'Ability', category: 'active' }, { id: 'passive', name: 'Fixed passive', category: 'passive' }], resources: [{ id: 'lore', title: 'Story', category: 'official-lore', sourceType: 'internal', contentId: 'story' }] });
    assert.equal(validCharacterDefinition(data), true); assert.equal(characterDefinitionFits(data, 5, rules), true);
    assert.equal(validCharacterDefinition({ ...data, attributes: { element: 'Unknown' } }), false);
    assert.equal(validCharacterDefinition({ ...data, abilities: [{ id: 'a', name: 'A', category: 'skill', progressionTrackId: 'missing' }] }), false);
    assert.equal(validCharacterDefinition({ ...data, owned: true }), false);
    assert.equal(validCharacterResources([{ id: 'bad', category: 'other', title: 'Bad', sourceType: 'external', url: 'data:text/html,unsafe' }]), false);
    assert.equal(validCharacterResources([{ id: 'bad', category: 'other', title: 'Bad', sourceType: 'external', url: 'https://name:password@example.com' }]), false);
    const shared = { ...character, characterDefinition: data }, story = { ...character, characterDefinition: globalThis.undefined, id: 'story', kind: 'story' as const };
    assert.equal(validCatalog([shared, story], 'genshin'), true); assert.equal(validCatalog([shared], 'genshin'), false);
    const projected = characterCatalogRecord(shared, [shared, { ...story, characterId: shared.id }]);
    assert.equal(projected.resources.filter(resource => resource.contentId === 'story').length, 1);
    assert.equal('characterCollection' in projected, false);
});
await test('inventory media, aliases and rarity labels validate without accepting unsafe sources or unknown rarity keys', () => {
    const data = definition({ headshot: '/api/games/genshin/images/avatar.webp', alternateNames: ['Alternative name'] });
    assert.equal(validCharacterDefinition(data), true);
    assert.equal(validCharacterDefinition({ ...data, headshot: 'data:image/svg+xml,unsafe' }), false);
    assert.equal(validCharacterDefinition({ ...data, alternateNames: [42] }), false);
    assert.equal(validCharacterRules({ ...baseRules, rarityLabels: { '5': 'SSR' } }), true);
    assert.equal(validCharacterRules({ ...baseRules, rarityLabels: { '4': 'Not configured' } }), false);
    assert.equal(validCharacterRules({ ...baseRules, rarityLabels: { '5': '' } }), false);
    assert.deepEqual(characterCatalogRecord({ ...character, characterDefinition: data }, []).media, { headshot: data.headshot });
    const withBanner = { ...data, banner: '/api/games/genshin/images/banner.webp' };
    assert.equal(validCharacterDefinition(withBanner), true);
    assert.equal(validCharacterDefinition({ ...data, banner: 'file:///local/banner.webp' }), false);
    assert.equal(validCharacterDefinition({ ...data, banner: 'data:image/svg+xml,unsafe' }), false);
    assert.deepEqual(characterCatalogRecord({ ...character, characterDefinition: withBanner }, []).media, { headshot: data.headshot, banner: withBanner.banner });
});
await test('account API validation enforces character identity for owned and unowned plans without catalog writes', async () => {
    const rules = baseRules;
    const catalog: CatalogRepository = { async read() {return { id: 'genshin', name: 'Game', revision: 0, entries: [{ ...character, characterDefinition: definition() }], characterRules: rules };}, async parsed() {return {};}, async write() {throw new Error('Progress cannot write a catalog');} };
    let state = {};
    const progress: AccountProgressRepository = { async read(user) {assert.equal(user, 'alice'); return { revision: 0, state };}, async patch(user, revision, changes) {assert.equal(user, 'alice'); state = { ...state, ...changes }; return { revision: revision + 1, state };} };
    const service = new ProgressService(catalog, progress);
    const patch = (collection: CharacterCollection) => service.patch('alice', { revision: 0, changes: { 'genshin/character': { completed: false, quantity: 0, target: 0, characterCollection: collection } } });
    await assert.rejects(patch({...emptyCharacterCollection('wrong'),owned:false,target:{level:2}}),{status:400});
    const valid = {...emptyCharacterCollection('character'),owned:false,favorite:true,target:{level:10}};
    await patch(valid); assert.deepEqual((state as Record<string, { characterCollection: CharacterCollection }>)['genshin/character'].characterCollection, valid);
});

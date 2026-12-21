import { validCatalog } from '@common/workspace/workspace';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { CharacterCatalogEntry } from '@lib/types/workspace.type';
import type { Character } from '@lib/types/character.type';
import type { CharacterProgress } from '@lib/types/character-progress.type';
import { toWorkspaceCharacter, toWorkspaceRules, storeCharacter, storeRules } from './character-document';
import { toWorkspaceProgress, storeProgress } from '../progress/character-progress-document';

const entry: CharacterCatalogEntry = {
    kind:'characters', game:'example', id:'hero', name:'Hero', order:0, notes:'Overview', rarity:0,
    category:'', day:'', members:[], requirements:[]
};

await test('incomplete characters keep review flags and empty classifications across catalog saves', () => {
    const rules = storeRules('example',globalThis.undefined,[entry]);
    assert.equal(rules.levelCap,-1);
    assert.equal(toWorkspaceRules(rules),globalThis.undefined);
    const hero = {...storeCharacter(entry),reviewRequestedAt:'2026-12-12T00:00:00Z'};
    assert.equal(hero.rarityId,'');
    assert.equal(hero.art.headshot,'');
    assert.deepEqual(storeCharacter(toWorkspaceCharacter(hero,'example'),hero),hero);
});

await test('skill costs and artwork survive editing the character title', () => {
    const hero = storeCharacter({...entry,rarity:5,characterDefinition:{
        weaponType:'Bow',damageType:'Ice',roles:[],guides:[{title:'Guide',url:'https://example.org'}],banner:'/banner',
        passiveSkills:[{id:'aura',name:'Aura',description:'Passive',maxLevel:3}],
        skills:[{name:'Strike',description:'Attack',maxLevel:5}]
    }});
    hero.skills[0].skillLevels.push({level:2,materials:[{itemId:'coin',quantity:5}]});
    const catalog: Character = hero;
    assert.equal(toWorkspaceCharacter(hero,'example').characterDefinition?.passiveSkills[0].id,catalog.skills[1].id);
    assert.equal(toWorkspaceCharacter(hero,'example').characterDefinition?.passiveSkills[0].maxLevel,3);
    const changed = storeCharacter({...toWorkspaceCharacter(hero,'example'),name:'Renamed'},hero);
    assert.deepEqual(changed,{...hero,name:'Renamed'});
});

await test('private skill levels, enhancements and targets round trip independently of notes', () => {
    const current={experience:350,level:20,ascensionRankId:'rank-1',equipment:{weapon:['copy-1']},enhancementRankId:2,skillLevels:[{skillId:'strike',level:3}]};
    const state={'example/hero':{completed:false,quantity:0,target:0,characterCollection:{
        characterId:'hero',owned:true,favorite:false,notes:'https://example.org',current,target:{level:40}
    }}};
    const saved=storeProgress(state);
    assert.deepEqual(saved['example/hero'].characterProgress,state['example/hero'].characterCollection);
    assert.deepEqual(toWorkspaceProgress(saved),state);
});

await test('workspace round trip retains typed skills, rarity IDs, slot restrictions and EXP costs', () => {
    const rules=storeRules('example',{
        levelCap:80, rarities:[5], roles:[], weaponTypes:[], damageTypes:[],
        equipmentSlots:[{id:'hand',label:'Hand',limit:1,category:'weapons',allowedTypes:['bow']}],
        progressionTracks:[{id:'bond',label:'Bond',max:10},{id:'rank',label:'Potential',max:6}]
    },[entry]);
    rules.rarities[0].id='legendary';
    rules.exp.weapon.push({level:1,expRequired:50,rarityId:'legendary'});
    rules.equipmentSlots[0].allowedCategoryIds.push('tools');
    rules.skillTypes.push({id:'talent',name:'Talent',passive:true});
    const saved=storeRules('example',toWorkspaceRules(rules),[entry],rules);
    assert.equal(saved.enhancementId,'rank');
    assert.deepEqual(saved.exp,rules.exp);
    assert.deepEqual(saved.equipmentSlots,rules.equipmentSlots);
    assert.deepEqual(toWorkspaceRules(saved),toWorkspaceRules(rules));
    const hero=storeCharacter({...entry,rarity:5},globalThis.undefined,saved);
    hero.skills=[{id:'a',name:'Aura',typeId:'talent',skillLevels:[{level:3}]}];
    const projected=toWorkspaceCharacter(hero,'example',saved);
    assert.equal(projected.rarity,5);
    assert.equal(projected.characterDefinition?.passiveSkills[0].maxLevel,3);
    const updated=storeCharacter(projected,hero,saved);
    assert.equal(updated.rarityId,'legendary');
    assert.equal(updated.skills[0].typeId,'talent');
    assert.deepEqual(updated.skills[0].skillLevels,hero.skills[0].skillLevels);
    assert.equal(updated.skills[0].passive,globalThis.undefined);
    assert.equal(updated.skills[0].maxLevel,globalThis.undefined);
});

await test('non-positional rank IDs and partial EXP survive current and target saves',()=>{
    const current={level:10,skillLevels:[],ascensionRankId:'base',experience:15};
    const state={'example/hero':{completed:false,quantity:0,target:0,characterCollection:{
        characterId:'hero',owned:true,favorite:false,current,target:{ascensionRankId:'promoted',experience:40}
    }}};
    const saved=storeProgress(state);
    assert.equal(saved['example/hero'].characterProgress?.target?.ascensionRankId,'promoted');
    assert.deepEqual(toWorkspaceProgress(saved),state);
});

await test('partial imports with no rarity remain valid and keep metadata on catalog saves', () => {
    const hero = storeCharacter(entry);
    hero.damageTypeId = 'Physical';
    hero.art.banner = '/banner';
    hero.skills = [{id:'strike', name:'Strike', typeId:'attack', skillLevels:[]}];
    const projected = toWorkspaceCharacter(hero, entry.game);
    assert.equal(projected.characterDefinition, globalThis.undefined);
    assert.equal(validCatalog([projected], entry.game), true);
    assert.deepEqual(storeCharacter(projected, hero), hero);
});

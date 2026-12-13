import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { CharacterCatalogEntry } from '@lib/types/workspace.type';
import { editorCharacter, editorRules, storeCharacter, storeRules } from './character-document';
import { editorProgress, storeProgress } from '../progress/character-progress-document';

const entry: CharacterCatalogEntry = {
    kind:'characters', game:'example', id:'hero', name:'Hero', order:0, notes:'Overview', rarity:0,
    category:'', day:'', members:[], requirements:[]
};

await test('incomplete characters keep review flags and empty classifications across catalog saves', () => {
    const rules = storeRules('example',globalThis.undefined,[entry]);
    assert.equal(rules.levelCap,-1);
    assert.equal(editorRules(rules),globalThis.undefined);
    const hero = {...storeCharacter(entry),reviewRequestedAt:'2026-12-12T00:00:00Z'};
    assert.equal(hero.rarityId,'');
    assert.equal(hero.art.headshot,'');
    assert.deepEqual(storeCharacter(editorCharacter(hero,'example'),hero),hero);
});

await test('skill costs and artwork survive editing the character title', () => {
    const hero = storeCharacter({...entry,characterDefinition:{
        weaponType:'Bow',damageType:'Ice',roles:[],guides:[],banner:'/banner',passiveSkills:[],
        skills:[{name:'Strike',description:'Attack',maxLevel:5}]
    }});
    hero.skills[0].skillLevels.push({level:2,materials:[{itemId:'coin',quantity:5}]});
    const changed = storeCharacter({...editorCharacter(hero,'example'),name:'Renamed'},hero);
    assert.deepEqual(changed,{...hero,name:'Renamed'});
});

await test('private skill levels, enhancements and targets round trip independently of notes', () => {
    const current={level:20,ascensionRank:1,gear:{},progression:{rank:2},skillLevels:{strike:3}};
    const state={'example/hero':{completed:false,quantity:0,target:0,characterCollection:{
        owned:true,favorite:false,notes:'https://example.org',...current,target:{...current,level:40}
    }}};
    const saved=storeProgress(state,new Map([['example','rank']]));
    assert.equal(saved['example/hero'].characterProgress?.current.enhancementRank,2);
    assert.deepEqual(editorProgress(saved),state);
});

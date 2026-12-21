import {test} from 'node:test';
import assert from 'node:assert/strict';
import {characterRulesCompatibility} from '@common/characters/character-rules';
import {validCharacterRules, emptyCharacterDefinition, characterDefinitionFits} from '@common/characters/characters';
import type {WorkspaceCharacterRules as CharacterRules} from '@lib/types/workspace.type';

const rules: CharacterRules = {levelCap: 100, rarities: [5], weaponTypes: [], damageTypes: [], roles: [], equipmentSlots: [], progressionTracks: [],
    configurationVersion: 1, description: 'Synthetic test configuration',
};
await test('rules metadata, defaults and explicit playability validate together', () => {
    const configured = rules;
    assert.equal(validCharacterRules(configured), true);
    assert.equal(characterDefinitionFits({...emptyCharacterDefinition(), playable:false}, 5, configured), true);
    assert.equal(characterDefinitionFits(emptyCharacterDefinition(), 5, configured), true);

    assert.equal(validCharacterRules({...configured, defaultProgressionProfileId:'missing'}), false);
    assert.equal(validCharacterRules({...configured, configurationVersion:0}), false);
    for (const version of ['1.6', '1.10', '1.6.1', 2]) {
        assert.equal(validCharacterRules({...configured, configurationVersion:version}), true);
    }
    for (const version of ['', '   ', '1'.repeat(65), 1.6]) {
        assert.equal(validCharacterRules({...configured, configurationVersion:version}), false);
    }
});
await test('safe labels and ordering remain editable while destructive changes require migration', () => {
    const renamed = structuredClone(rules); renamed.description = 'Renamed';
    assert.deepEqual(characterRulesCompatibility(rules, renamed), []);
    const changes: ((rules: CharacterRules) => void)[] = [next => {next.levelCap = 50;}];
    for (const change of changes) {const next = structuredClone(rules); change(next); assert.ok(characterRulesCompatibility(rules, next).length);}
    assert.equal(rules.levelCap, 100);
});

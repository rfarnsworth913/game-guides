import { validFarmingConfig, validRecipes } from '@common/farming/farming-config';
import {validInventoryConfig} from '@common/inventory/inventory-config';
import type { WorkspaceCharacterSkill as CharacterSkill, WorkspaceCharacterDefinition as CharacterDefinition, WorkspaceCharacterRules as CharacterRules, WorkspaceCharacterCollection as CharacterCollection } from '@lib/types/workspace.type';
import { validCharacterExtension } from '@common/characters/character-extension';
import { rankIndex } from './character-values';

const record = (value: unknown): value is Record<string, unknown> =>
    !!value && typeof value === 'object' && !Array.isArray(value);
const only = (value: Record<string, unknown>, keys: string[]) =>
    Object.keys(value).every((key) => keys.includes(key));
const text = (value: unknown): value is string => typeof value === 'string' && value.length <= 5000;
const label = (value: unknown): value is string =>
    text(value) && !!value.trim() && value.length <= 160;
const integer = (value: unknown, min: number, max: number): value is number =>
    typeof value === 'number' && Number.isSafeInteger(value) && value >= min && value <= max;
const labels = (value: unknown): value is string[] =>
    Array.isArray(value) &&
    value.length <= 50 &&
    value.every(label) &&
    new Set(value).size === value.length;
export const characterKey = (value: string) =>
    /^[a-zA-Z0-9_-]{1,100}$/.test(value) &&
    !['__proto__', 'constructor', 'prototype'].includes(value);
export function guideUrl(value: string): boolean {
    try {
        const url = new URL(value);
        return (
            ['https:', 'http:'].includes(url.protocol) &&
            !url.username &&
            !url.password &&
            value.length <= 2000
        );
    } catch {
        return false;
    }
}
export function validCharacterDefinition(value: unknown): value is CharacterDefinition {
    if (
        !record(value) ||
        !only(value, ['weaponType', 'damageType', 'roles', 'skills', 'passiveSkills', 'guides', 'recipes', 'schemaVersion', 'playable', 'abilities', 'resources', 'headshot', 'banner', 'alternateNames']) || !validCharacterExtension(value)
    )
        {return false;}
    const skills = (items: unknown) =>
        Array.isArray(items) &&
        items.length <= 50 &&
        items.every(
            (item) =>
                record(item) &&
                only(item, ['id', 'name', 'description', 'maxLevel']) &&
                (typeof item['id'] === 'undefined' ||
                    (typeof item['id'] === 'string' && characterKey(item['id']))) &&
                (typeof item['maxLevel'] === 'undefined' || integer(item['maxLevel'], 1, 1000)) &&
                label(item['name']) &&
                text(item['description']),
        ) &&
        new Set(items.map((item: Record<string, unknown>, index) => item['id'] ?? `legacy-${index}`)).size === items.length;
    return (
        text(value['weaponType']) &&
        (typeof value['recipes'] === 'undefined' || validRecipes(value['recipes'])) &&
        text(value['damageType']) &&
        labels(value['roles']) &&
        skills(value['skills']) &&
        skills(value['passiveSkills']) &&
        new Set([
            ...(value['skills'] as CharacterSkill[]).map(
                (skill, index) => skill.id ?? `skill-${index}`,
            ),
            ...(value['passiveSkills'] as CharacterSkill[]).map(
                (skill, index) => skill.id ?? `passive-${index}`,
            ),
        ]).size ===
            (value['skills'] as CharacterSkill[]).length +
                (value['passiveSkills'] as CharacterSkill[]).length &&
        Array.isArray(value['guides']) &&
        value['guides'].length <= 30 &&
        value['guides'].every(
            (item) =>
                record(item) &&
                only(item, ['title', 'url']) &&
                label(item['title']) &&
                typeof item['url'] === 'string' &&
                guideUrl(item['url']),
        )
    );
}
export function validCharacterRules(value: unknown): value is CharacterRules {
    if (record(value) && value['inventory'] !== globalThis.undefined && !validInventoryConfig(value['inventory'])) {return false;}
    if (
        !record(value) ||
        !only(value, [
            'levelCap',
            'teamSize',
            'farming',
            'inventory',
            'ascensionRanks',
            'rarities',
            'weaponTypes',
            'damageTypes',
            'roles',
            'equipmentSlots',
            'enhancementCategories',
            'progressionTracks',
            'rarityLabels', 'configurationVersion', 'description',
        ])
    )
        {return false;}
    const tracks = (items: unknown, field: string, max: number) =>
        Array.isArray(items) &&
        items.length <= 30 &&
        items.every(
            (item) =>
                record(item) &&
                only(
                    item,
                    field === 'limit' ? ['id', 'label', field, 'category', 'system', 'allowedTypes'] : ['id', 'label', field],
                ) &&
                (field !== 'limit' || ((item['system'] === globalThis.undefined || item['system'] === 'weapon' || item['system'] === 'equipment') && (item['allowedTypes'] === globalThis.undefined || labels(item['allowedTypes'])))) &&
                (field !== 'limit' ||
                    typeof item['category'] === 'undefined' ||
                    item['category'] === '' ||
                    (label(item['category']) &&
                        Array.isArray(value['enhancementCategories']) &&
                        value['enhancementCategories'].includes(item['category']))) &&
                typeof item['id'] === 'string' &&
                characterKey(item['id']) &&
                label(item['label']) &&
                integer(item[field], field === 'limit' ? 1 : 0, max),
        ) &&
        new Set(items.map((item: Record<string, unknown>) => item['id'])).size === items.length;
    return (
        (value['configurationVersion'] === globalThis.undefined || integer(value['configurationVersion'], 1, 1000000) || (label(value['configurationVersion']) && value['configurationVersion'].length <= 64)) &&
        (value['description'] === globalThis.undefined || text(value['description'])) &&
        (value['rarityLabels'] === globalThis.undefined || (record(value['rarityLabels']) && Object.keys(value['rarityLabels']).length <= 20 && Object.entries(value['rarityLabels']).every(([rarity, display]) => /^\d+$/.test(rarity) && Array.isArray(value['rarities']) && value['rarities'].includes(Number(rarity)) && label(display)))) &&
        integer(value['levelCap'], 1, 1000) &&
        (typeof value['farming'] === 'undefined' || validFarmingConfig(value['farming'])) &&
        (typeof value['teamSize'] === 'undefined' || integer(value['teamSize'], 1, 12)) &&
        (typeof value['ascensionRanks'] === 'undefined' ||
            (Array.isArray(value['ascensionRanks']) &&
                value['ascensionRanks'].length <= 30 &&
                value['ascensionRanks'].every(
                    (rank, index, ranks) =>
                        record(rank) &&
                        only(rank, ['id', 'levelCap', 'skillLevelCap']) && (rank['id'] === globalThis.undefined || (typeof rank['id'] === 'string' && characterKey(rank['id']))) &&
                        integer(rank['levelCap'], 1, value['levelCap'] as number) &&
                        integer(rank['skillLevelCap'], 1, 1000) &&
                        (index === 0 ||
                            (rank['levelCap'] > (ranks[index - 1] as Record<string, number>)['levelCap'] &&
                                rank['skillLevelCap'] >= (ranks[index - 1] as Record<string, number>)['skillLevelCap'])),
                ) &&
                (!value['ascensionRanks'].length ||
                    (value['ascensionRanks'].at(-1) as Record<string, unknown>)['levelCap'] === value['levelCap']))) &&
        Array.isArray(value['rarities']) &&
        value['rarities'].length > 0 &&
        value['rarities'].length <= 20 &&
        value['rarities'].every((n) => integer(n, 1, 20)) &&
        new Set(value['rarities']).size === value['rarities'].length &&
        labels(value['weaponTypes']) &&
        labels(value['damageTypes']) &&
        labels(value['roles']) &&
        (typeof value['enhancementCategories'] === 'undefined' ||
            labels(value['enhancementCategories'])) &&
        tracks(value['equipmentSlots'], 'limit', 20) &&
        tracks(value['progressionTracks'], 'max', 1000)
    );
}
function validProgress(value: unknown, partial: boolean): boolean {
    if (!record(value) || !only(value, ['level','experience','ascensionRankId','enhancementRankId','equipment','skillLevels'])) {return false;}
    const { level, experience, ascensionRankId, enhancementRankId, equipment, skillLevels } = value;
    return ((partial && level === globalThis.undefined) || integer(level, 1, 1000)) &&
        ((partial && experience === globalThis.undefined) || integer(experience, 0, Number.MAX_SAFE_INTEGER)) &&
        (ascensionRankId === globalThis.undefined || (typeof ascensionRankId === 'string' && characterKey(ascensionRankId))) &&
        (enhancementRankId === globalThis.undefined || integer(enhancementRankId, 0, 1000)) &&
        (equipment === globalThis.undefined || (record(equipment) && Object.keys(equipment).length <= 30 &&
            Object.entries(equipment).every(([key, items]) => characterKey(key) && Array.isArray(items) &&
                items.length <= 20 && items.every(label)))) &&
        ((partial && skillLevels === globalThis.undefined) || (Array.isArray(skillLevels) && skillLevels.length <= 100 &&
            skillLevels.every((skill: unknown): skill is {skillId: string; level: number} => record(skill) && only(skill,['skillId','level']) &&
                typeof skill['skillId'] === 'string' && characterKey(skill['skillId']) && integer(skill['level'],1,1000)) &&
            new Set(skillLevels.map(skill => skill.skillId)).size === skillLevels.length));
}

export function validCharacterCollection(value: unknown): value is CharacterCollection {
    return record(value) && only(value,['characterId','owned','favorite','current','target','notes']) &&
        typeof value['characterId'] === 'string' && characterKey(value['characterId']) &&
        typeof value['owned'] === 'boolean' && typeof value['favorite'] === 'boolean' &&
        (value['notes'] === globalThis.undefined || text(value['notes'])) &&
        validProgress(value['current'], false) && (value['target'] === globalThis.undefined || validProgress(value['target'], true));
}

export function characterCollectionFits(value: CharacterCollection, rules: CharacterRules, definition?: CharacterDefinition): boolean {
    if (!validCharacterCollection(value)) {return false;}
    const ranks = rules.ascensionRanks ?? [];
    const skills = new Map([
        ...definition?.skills.map((skill,i) => [skill.id ?? 'skill-'+i,skill.maxLevel ?? 1] as const) ?? [],
        ...definition?.passiveSkills.map((skill,i) => [skill.id ?? 'passive-'+i,skill.maxLevel ?? 1] as const) ?? [],
    ]);
    return [value.current, value.target].every(state => {
        if (!state) {return true;}
        const index = rankIndex(state.ascensionRankId, rules);
        const rank = ranks[index];
        const capped = state === value.current || !!state.ascensionRankId;
        return index >= 0 && (!ranks.length || !!rank) &&
            (state.level === globalThis.undefined || (state.level <= rules.levelCap && (!capped ||
                (state.level >= (ranks[index-1]?.levelCap ?? 1) && state.level <= (rank?.levelCap ?? rules.levelCap))))) &&
            (state.enhancementRankId ?? 0) <= (rules.progressionTracks[0]?.max ?? 0) &&
            (state.skillLevels ?? []).every(({skillId,level}) => level <= (skills.get(skillId) ?? 0) &&
                (!capped || level <= (rank?.skillLevelCap ?? 1000))) &&
            Object.entries(state.equipment ?? {}).every(([key,items]) =>
                rules.equipmentSlots.some(slot => slot.id === key && items.length <= slot.limit));
    });
}
export function characterDefinitionFits(
    value: CharacterDefinition,
    rarity: number,
    rules: CharacterRules,
): boolean {
    return (
        rules.rarities.includes(rarity) &&
        (!rules.weaponTypes.length || rules.weaponTypes.includes(value.weaponType)) &&
        (!rules.damageTypes.length || rules.damageTypes.includes(value.damageType)) &&
        (!rules.roles.length || value.roles.every((role) => rules.roles.includes(role)))
    );
}
export const emptyCharacterDefinition = (): CharacterDefinition => ({
    weaponType: '',
    damageType: '',
    roles: [],
    skills: [],
    passiveSkills: [],
    guides: [],
});
export const emptyCharacterCollection = (characterId: string): CharacterCollection => ({
    characterId, owned: true, favorite: false,
    current: {level: 1, experience: 0, skillLevels: []},
});

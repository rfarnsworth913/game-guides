import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isValidAchievement, isValidAchievementCategory } from '@common/achievements/achievements';
import { parseAchievementCategories, requireAchievementDefinition, requireAchievementCategoryDefinition } from '@common/achievements/achievement-catalog';
import { achievementFixture, achievementCategoryFixture } from '@common/testing/achievement-fixture';
import { decodeEntries, encodeEntries } from './game-document';
import { AchievementType } from '@lib/enums/achievements.enum';
import { fromCatalog, parseBackup, toCatalog, validCatalog } from '@common/workspace/workspace';

const category = { ...achievementCategoryFixture(), rewards: [{ name: 'Category reward' }],
    achievements: [{ ...achievementFixture('b'), requirements: ['Win a battle'], rewards: [{ name: 'Gems', amount: 5 }] },
        { ...achievementFixture('a'), type: AchievementType.Exploration, hidden: true, version: '1.6' }] };

await test('achievement enum accepts existing serialized values and rejects unknown classifications', () => {
    assert.deepEqual(Object.values(AchievementType), ['Collection', 'Combat', 'Exploration', 'Other', 'Quest']);
    for (const type of Object.values(AchievementType)) {assert.equal(isValidAchievement(JSON.parse(JSON.stringify({ ...achievementFixture(), type }))), true);}
    assert.equal(isValidAchievement({ ...achievementFixture(), type: 'Invalid' }), false);
    assert.equal(isValidAchievement({ ...achievementFixture(), type: 0 }), false);
});
await test('canonical arrays preserve IDs, rewards, order and completion keys across repeated saves', () => {
    const before = structuredClone(category);
    const categories = parseAchievementCategories([category]);
    const entries = decodeEntries({ achievements: categories }, 'genshin');
    assert.deepEqual(entries.filter(item => item.kind === 'achievements').map(item => item.id), ['b', 'a']);
    const player = { completed: true, quantity: 0, target: 90 };
    const combined = entries.map(entry => fromCatalog(entry, player));
    assert.deepEqual(parseBackup(JSON.stringify({ version: 1, entries: combined })), combined);
    assert.deepEqual(encodeEntries(combined.map(toCatalog)).achievements, categories);
    assert.deepEqual(encodeEntries(decodeEntries(encodeEntries(entries), 'genshin')).achievements, categories);
    assert.deepEqual(category, before);
});
await test('canonical boundaries reject old fields, missing definitions, duplicate IDs and orphaned imports', () => {
    for (const data of [[{ _id: 'category', title: 'Old', achievements: [] }], [{ ...category, order: '1' }],
        [{ ...category, achievements: [category.achievements[0], category.achievements[0]] }],
        [{ ...category, achievements: [{ ...category.achievements[0], id: category.id }] }]]) {assert.throws(() => parseAchievementCategories(data));}
    assert.throws(() => requireAchievementDefinition({}), /Missing current achievement/);
    assert.throws(() => requireAchievementCategoryDefinition({}), /Missing current achievement category/);
    const entries = decodeEntries({ achievements: [category] }, 'genshin');
    const achievement = fromCatalog(entries[1]);
    assert.equal(validCatalog([{ ...entries[1], achievement: globalThis.undefined }], 'genshin'), false);
    assert.throws(() => parseBackup(JSON.stringify({ version: 1, entries: [{ ...achievement, achievement: globalThis.undefined }] })), /older achievement formats/);
    assert.throws(() => parseBackup(JSON.stringify({ version: 1, entries: [achievement] })), /missing category/);
    assert.throws(() => toCatalog({ ...achievement, achievement: globalThis.undefined }), /Current definitions/);
});
await test('validators reject unsafe links, mixed requirements, invalid rewards and shared completion', () => {
    const achievement = category.achievements[0];
    for (const url of ['', 'https://example.com/achievement', 'http://example.com/achievement']) {
        assert.equal(isValidAchievement({ ...achievement, url }), true);
    }
    for (const change of [{ url: 'javascript' + ':alert(1)' }, { hidden: 'yes' }, { requirements: [42] },
        { rewards: [{ name: 'Gems', amount: -1 }] }, { rewards: [{ name: 'Gems', amount: Infinity }] },
        { completed: true }, { notes: 'obsolete' }, { version: 1.6 }]) {assert.equal(isValidAchievement({ ...achievement, ...change }), false);}
    assert.equal(isValidAchievementCategory(category), true);
});

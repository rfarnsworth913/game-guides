import { eventFixture } from '@common/testing/event-fixture';
import { achievementFixture } from '@common/testing/achievement-fixture';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { CatalogEntry } from "@lib/types/workspace.type";
import { validCatalog } from "@common/workspace/workspace";
import {
    decodeEntries,
    encodeEntries,
    mergeEntries,
    migrateDocument,
    GAME_ARRAYS,
} from "./game-document";

const category: CatalogEntry = {
    id: 'category',
    game: 'genshin',
    kind: 'achievement-category',
    name: 'Exploration',
    notes: '',
    category: '',
    rarity: 1,
    members: [],
    requirements: [],
    order: 10,
    day: '',
    achievementCategory: { id:'category', name:'Exploration', icon:'https://example.com/category.png', rewards:[{name:'20'}], description:'Category description', url:'https://example.com/category' },
};
const achievement: CatalogEntry = {
    ...category,
    id: 'achievement',
    kind: 'achievements',
    category: category.id,
    name: 'Discover a region',
    notes: '',
    achievementCategory: globalThis.undefined,
    achievement: {...achievementFixture('achievement', 'Discover a region'), requirements:['Explore the region'], url:'https://example.com/achievement'},
    order: 2,
};

await test('canonical achievement arrays retain IDs and revision without conversion', () => {
    const original=encodeEntries([category,achievement]).achievements;
    const migrated=migrateDocument({achievements:original,_schemaVersion:2,_revision:7});
    assert.deepEqual(migrated.achievements,original);
    assert.equal(migrated._revision,7);
    assert.equal(validCatalog([{...category,order:1.5}],'genshin'),false);
    assert.throws(()=>migrateDocument({achievements:[{_id:'old',title:'Old',achievements:[]}]}),/Only current/);
});

await test('migration refuses orphaned achievements instead of silently losing them', () => {
    assert.throws(
        () =>
            migrateDocument({
                name: 'Genshin Impact',
                catalog: { achievements: [achievement] },
            }),
        /invalid entries or references/,
    );
});

await test('canonical event IDs and authored data survive catalog round trips without date/type mirrors', () => {
    const event = eventFixture('Challenge', { startDate: '2026-10-01', endDate: '2026-10-31' }, { id: 'stable-event' });
    const document = { events: [event] };
    const [entry] = decodeEntries(document, 'genshin');
    assert.equal(entry.id, event.id);
    assert.deepEqual(entry.eventDefinition, event);
    assert.equal('eventType' in entry, false);
    assert.equal('startDate' in entry, false);
    assert.equal(validCatalog([entry], 'genshin'), true);
    assert.deepEqual(mergeEntries(document, [entry]).events, [event]);
});

await test('nested achievement documents map to stable browser IDs, references, links and requirements', () => {
    const encoded = encodeEntries([category, achievement]);
    assert.equal(encoded['achievements'][0].id, category.id);
    assert.equal('order' in encoded['achievements'][0], false);
    const saved = encoded['achievements'][0].achievements[0];
    assert.equal(saved.id, achievement.id);
    assert.deepEqual(saved.requirements, ['Explore the region']);
    assert.equal(saved.url, achievement.achievement!.url);
    assert.equal('notes' in saved, false);
    assert.equal(saved.version, '0');
    assert.ok(!('completed' in saved) && !('game' in saved) && !('category' in saved));
    const decoded = decodeEntries(encoded, 'genshin');
    assert.deepEqual(encodeEntries(decoded), encoded);
    assert.deepEqual(decoded.map(item=>item.id), [category.id,achievement.id]);
    assert.ok(validCatalog(decoded, 'genshin'));
});

await test('canonical migration retains events, version and revision', () => {
    const event = eventFixture('Festival');
    const migrated = migrateDocument({ events: [event], version: { title: '1.0' }, _revision: 4 });
    assert.deepEqual(migrated.events, [event]);
    assert.equal(migrated.version.title, '1.0');
    assert.equal(migrated._revision, 4);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Entry } from "@lib/types/workspace.type";
import { fromCatalog, toCatalog, validCatalog, parseBackup } from "@common/workspace/workspace";
import { validPatchOverview, patchGroups, preparePatchGroups, trimPatchOverviewText } from "@common/quests/story-template";
import { encodeEntries, decodeEntries } from "../game-document";

const section: Entry = {
    id: 'section',
    game: 'genshin',
    kind: 'story-category',
    name: '6.0',
    order: 0,
    notes: '',
    category: '',
    rarity: 1,
    day: '',
    members: [],
    requirements: [],
    completed: false,
    quantity: 0,
    target: 0,
};
const patch: Entry = {
    ...section,
    id: 'patch',
    kind: 'story',
    storySection: section.id,
    category: 'patch-overview',
    patchOverview: {
        imagePositionX: 35,
        imagePositionY: 70,
        versionImageUrl: '/api/games/genshin/images/version-background.png',
        imageUrl: 'https://example.com/patch.jpg',
        imageAlt: 'Patch banner',
        sourceName: 'Official site',
        sourceUrl: 'https://example.com',
        rows: [
            {
                id: 'merged',
                contentType: 'Story',
                content: 'Chapter 1',
                patch: '6.0',
                notes: 'Two columns',
            },
            {
                id: 'split',
                subQuest: true,
                contentType: 'Event',
                content: 'Festival',
                patch: '6.0',
                notes: 'Left',
                notesRight: 'Right',
            },
        ],
    },
    storyRowCompletion: { merged: true, split: false },
};
await test('optional media previews validate and roundtrip without changing existing rows or progress', () => {
    const entry = structuredClone(patch);
    const data = entry.patchOverview!;
    data.rows[0] = { ...data.rows[0], thumbnailUrl: ' https://example.com/preview.webp ', duration: ' 02:36 ' };
    trimPatchOverviewText(data);
    assert.ok(validPatchOverview(data));
    assert.equal(data.rows[0].duration, '02:36');
    assert.equal(data.rows[0].thumbnailUrl, 'https://example.com/preview.webp');
    const decoded = decodeEntries(encodeEntries([section, entry].map(toCatalog)), 'genshin').find(item => item.id === entry.id)!;
    assert.deepEqual(decoded.patchOverview, data);
    assert.deepEqual(entry.storyRowCompletion, patch.storyRowCompletion);
    for (const duration of ['02:60', '-1:30', 'abc', '1:99:00']) {
        assert.equal(validPatchOverview({ ...data, rows: [{ ...data.rows[0], duration }] }), false);
    }
    for (const thumbnailUrl of ['javascript' + ':alert(1)', 'data:image/svg+xml,test', '/untrusted/path.webp']) {
        assert.equal(validPatchOverview({ ...data, rows: [{ ...data.rows[0], thumbnailUrl }] }), false);
    }
    for (const duration of ['', '12:30', '1:02:36']) {
        assert.ok(validPatchOverview({ ...data, rows: [{ ...data.rows[0], duration }] }));
    }
    assert.ok(validPatchOverview(patch.patchOverview));
});
await test('patch template survives database round trips while row completion stays out of shared documents', () => {
    const catalog = [section, patch].map(toCatalog);
    assert.ok(validCatalog(catalog, 'genshin'));
    const document = encodeEntries(catalog);
    assert.ok(!JSON.stringify(document).includes('storyRowCompletion'));
    assert.ok(!JSON.stringify(document).includes('completed'));
    const decoded = decodeEntries(document, 'genshin').find((entry) => entry.id === patch.id)!;
    assert.deepEqual(decoded.patchOverview, patch.patchOverview);
    assert.equal(fromCatalog(decoded).storyRowCompletion, globalThis.undefined);
    assert.equal(
        fromCatalog(decoded, {
            completed: false,
            quantity: 0,
            target: 0,
            storyRowCompletion: { merged: true, split: true },
        }).completed,
        true,
    );
    const restored = parseBackup(JSON.stringify({ version: 1, entries: [section, patch] }));
    assert.deepEqual(
        restored.find((entry) => entry.id === patch.id)?.storyRowCompletion,
        patch.storyRowCompletion,
    );
});
await test('template validation rejects unsafe URLs, duplicate row IDs and nested completion state', () => {
    assert.ok(validPatchOverview({ ...patch.patchOverview, imageUrl: '/api/games/genshin/images/header.png' }));
// eslint-disable-next-line no-script-url -- Intentional unsafe URL fixture verifies rejection.
    assert.equal(validPatchOverview({ ...patch.patchOverview, versionImageUrl: 'javascript' + ':alert(1)' }), false);
    assert.equal(validPatchOverview({ ...patch.patchOverview, imageUrl: '/api/games/genshin/images/../secret.png' }), false);
    assert.equal(
// eslint-disable-next-line no-script-url -- Intentional unsafe URL fixture verifies rejection.
        validPatchOverview({ ...patch.patchOverview, imageUrl: 'javascript' + ':alert(1)' }),
        false,
    );
    const row = patch.patchOverview!.rows[0];
    assert.equal(validPatchOverview({ ...patch.patchOverview, imagePositionX: 101 }), false);
    assert.equal(validPatchOverview({ ...patch.patchOverview, imagePositionY: '50%' }), false);
    assert.equal(validPatchOverview({ ...patch.patchOverview, rows: [{ ...row, subQuest: 'yes' }] }), false);
    assert.equal(validPatchOverview({ ...patch.patchOverview, rows: [row, row] }), false);
    assert.equal(
        validPatchOverview({ ...patch.patchOverview, rows: [{ ...row, completed: true }] }),
        false,
    );
    assert.equal(
        validCatalog(
            [toCatalog(section), { ...toCatalog(patch), storyRowCompletion: {} }],
            'genshin',
        ),
        false,
    );
});

await test('legacy content types become editable groups without changing row IDs or notes', () => {
    const overview = structuredClone(patch.patchOverview!);
    const ids = overview.rows.map((row) => row.id);
    assert.deepEqual(
        patchGroups(overview).map((group) => group.title),
        ['Story', 'Event'],
    );
    preparePatchGroups(overview);
    assert.deepEqual(
        overview.rows.map((row) => row.id),
        ids,
    );
    assert.equal(overview.rows[1].notesRight, 'Right');
    assert.ok(validPatchOverview(overview));
    overview.rows[0].contentUrl = 'https://example.com/trailer';
    assert.ok(validPatchOverview(overview));
// eslint-disable-next-line no-script-url -- Intentional unsafe URL fixture verifies rejection.
    overview.rows[0].contentUrl = 'javascript' + ':alert(1)';
    assert.equal(validPatchOverview(overview), false);
    overview.rows[0].contentUrl = '';
    overview.rows[0].groupId = 'missing';
    assert.equal(validPatchOverview(overview), false);
});


await test('main story definitions persist independently and completion stays local', () => {
    const main: Entry = { ...patch, category: 'main-story', patchOverview: globalThis.undefined,
        mainStory: { ...patch.patchOverview!, region: 'Mondstadt', subtitle: 'City of Freedom', patchVersion: '1.0-1.2', groups: [{ id: 'story', title: 'Story', defaultPatch: '1.1' }] } };
    const catalog = [section, main].map(toCatalog);
    // JSON transport omits undefined fields.
    const transported: unknown = JSON.parse(JSON.stringify(catalog));
    assert.ok(validCatalog(transported, 'genshin'));
    const document = encodeEntries(transported);
    const decoded = decodeEntries(document, 'genshin').find((entry) => entry.id === main.id)!;
    assert.deepEqual(decoded.mainStory, main.mainStory);
    assert.ok(!JSON.stringify(document).includes('storyRowCompletion'));
    assert.equal(fromCatalog(decoded).completed, false);
    assert.equal(fromCatalog(decoded, { completed: false, quantity: 0, target: 0,
        storyRowCompletion: { merged: true, split: true } }).completed, true);
});


await test('world quest headings and notes persist but do not count toward completion', () => {
    const quest: Entry = { ...patch, category: 'world-quests', patchOverview: globalThis.undefined,
        worldQuests: { ...patch.patchOverview!, rows: [
            { ...patch.patchOverview!.rows[0], id: 'heading', rowType: 'heading', content: 'Mondstadt' },
            { ...patch.patchOverview!.rows[0], id: 'note', rowType: 'note', notes: '**Global note**' },
            { ...patch.patchOverview!.rows[0], rowType: 'quest' },
        ] } };
    const catalog: unknown = JSON.parse(JSON.stringify([section, quest].map(toCatalog)));
    assert.ok(validCatalog(catalog, 'genshin'));
    const decoded = decodeEntries(encodeEntries(catalog), 'genshin').find((entry) => entry.id === quest.id)!;
    assert.deepEqual(decoded.worldQuests, quest.worldQuests);
    assert.equal(fromCatalog(decoded).completed, false);
    assert.equal(fromCatalog(decoded, { completed: false, quantity: 0, target: 0, storyRowCompletion: { merged: true } }).completed, true);
    assert.equal(validPatchOverview({ ...quest.worldQuests, rows: [{ ...quest.worldQuests!.rows[0], rowType: 'invalid' }] }), false);
});


await test('side story definitions round-trip with player completion kept local', () => {
    const side: Entry = { ...patch, category: 'side-stories', patchOverview: globalThis.undefined,
        sideStories: structuredClone(patch.patchOverview!) };
    const catalog: unknown = JSON.parse(JSON.stringify([section, side].map(toCatalog)));
    assert.ok(validCatalog(catalog, 'genshin'));
    const document = encodeEntries(catalog);
    const decoded = decodeEntries(document, 'genshin').find((entry) => entry.id === side.id)!;
    assert.deepEqual(decoded.sideStories, side.sideStories);
    assert.equal(decoded.patchOverview, globalThis.undefined);
    assert.ok(!JSON.stringify(document).includes('storyRowCompletion'));
    assert.equal(fromCatalog(decoded).completed, false);
    assert.equal(fromCatalog(decoded, { completed: false, quantity: 0, target: 0,
        storyRowCompletion: { merged: true, split: true } }).completed, true);
});

await test('event story definitions persist with row progress stored only on the device', () => {
    const event: Entry = { ...patch, category: 'events', patchOverview: globalThis.undefined,
        eventStory: structuredClone(patch.patchOverview!) };
    const catalog: unknown = JSON.parse(JSON.stringify([section, event].map(toCatalog)));
    assert.ok(validCatalog(catalog, 'genshin'));
    const document = encodeEntries(catalog);
    const decoded = decodeEntries(document, 'genshin').find((entry) => entry.id === event.id)!;
    assert.deepEqual(decoded.eventStory, event.eventStory);
    assert.equal(decoded.patchOverview, globalThis.undefined);
    assert.ok(!JSON.stringify(document).includes('storyRowCompletion'));
    assert.equal(fromCatalog(decoded).completed, false);
    assert.equal(fromCatalog(decoded, { completed: false, quantity: 0, target: 0,
        storyRowCompletion: { merged: true, split: true } }).completed, true);
});

await test('character information headings and notes persist without affecting completion', () => {
    const quest: Entry = { ...patch, category: 'character-information', patchOverview: globalThis.undefined,
        characterInformation: { ...patch.patchOverview!, rows: [
            { ...patch.patchOverview!.rows[0], id: 'heading', rowType: 'heading', content: 'Mondstadt' },
            { ...patch.patchOverview!.rows[0], id: 'note', rowType: 'note', notes: '**Global note**' },
            { ...patch.patchOverview!.rows[0], rowType: 'quest' },
        ] } };
    const catalog: unknown = JSON.parse(JSON.stringify([section, quest].map(toCatalog)));
    assert.ok(validCatalog(catalog, 'genshin'));
    const decoded = decodeEntries(encodeEntries(catalog), 'genshin').find((entry) => entry.id === quest.id)!;
    assert.deepEqual(decoded.characterInformation, quest.characterInformation);
    assert.equal(fromCatalog(decoded).completed, false);
    assert.equal(fromCatalog(decoded, { completed: false, quantity: 0, target: 0, storyRowCompletion: { merged: true } }).completed, true);
    assert.equal(validPatchOverview({ ...quest.characterInformation, rows: [{ ...quest.characterInformation!.rows[0], rowType: 'invalid' }] }), false);
});


await test('lore headings and notes persist but do not count toward completion', () => {
    const quest: Entry = { ...patch, category: 'lore', patchOverview: globalThis.undefined,
        lore: { ...patch.patchOverview!, rows: [
            { ...patch.patchOverview!.rows[0], id: 'heading', rowType: 'heading', content: 'Mondstadt' },
            { ...patch.patchOverview!.rows[0], id: 'note', rowType: 'note', notes: '**Global note**' },
            { ...patch.patchOverview!.rows[0], rowType: 'quest' },
        ] } };
    const catalog: unknown = JSON.parse(JSON.stringify([section, quest].map(toCatalog)));
    assert.ok(validCatalog(catalog, 'genshin'));
    const decoded = decodeEntries(encodeEntries(catalog), 'genshin').find((entry) => entry.id === quest.id)!;
    assert.deepEqual(decoded.lore, quest.lore);
    assert.equal(fromCatalog(decoded).completed, false);
    assert.equal(fromCatalog(decoded, { completed: false, quantity: 0, target: 0, storyRowCompletion: { merged: true } }).completed, true);
    assert.equal(validPatchOverview({ ...quest.lore, rows: [{ ...quest.lore!.rows[0], rowType: 'invalid' }] }), false);
});

await test('end-game header background and existing side artwork validate and survive storage independently', () => {
    const entry: Entry = { ...structuredClone(patch), category: 'endgame-activity', eventStory: {
        ...structuredClone(patch.patchOverview!), headerImageUrl: ' https://example.com/header.webp ',
        headerImageAlt: ' Landscape ', headerSourceName: ' Artist ', headerSourceUrl: ' https://example.com/artist ',
    } };
    delete entry.patchOverview;
    trimPatchOverviewText(entry.eventStory!);
    assert.equal(validPatchOverview(entry.eventStory), true);
    const decoded = decodeEntries(encodeEntries([section, entry].map(toCatalog)), 'genshin').find(item => item.id === entry.id)!;
    assert.deepEqual(decoded.eventStory, entry.eventStory);
    assert.equal(decoded.eventStory!.headerImageUrl, 'https://example.com/header.webp');
    assert.equal(decoded.eventStory!.imageUrl, patch.patchOverview!.imageUrl);
    assert.equal(validPatchOverview({ ...entry.eventStory, headerImageUrl: 'javascript' + ':alert(1)' }), false);
    assert.equal(validPatchOverview({ ...entry.eventStory, headerSourceUrl: 'javascript' + ':alert(1)' }), false);
    assert.equal(validPatchOverview({ ...entry.eventStory, headerImageAlt: 123 }), false);
});

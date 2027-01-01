import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EventAvailability, EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import { eventFixture } from '@common/testing/event-fixture';
import { emptyPatchOverview } from '@common/quests/story-template';
import { eventClassificationIssues } from '@common/events/event-classification-review';
import { eventCycle, eventCatalogProjection, eventFromCatalog, currentEventState } from '@common/events/event-definition';
import { clearExpiredReviewedEvents, mergeEventDefinitions } from '@common/events/event-import';
import { classifyGameEvent, excludedReviewedEvent } from '@common/events/event-classification';
import { eventStateFromHistory } from '@common/events/event-progress-migration';

const now = new Date('2026-12-06T17:00:00Z');
await test('Gift of Odyssey retains the seven login keys when the listing and detail deadlines differ', () => {
    const empty = eventFixture('Gift of Odyssey', {startDate:'2026-12-23', endDate:'2027-01-31'}, {
        url:'https://honkai-star-rail.fandom.com/wiki/Gift_of_Odyssey/2026-12-23',
        classification:{type:EventType.Activity, availability:EventAvailability.Limited, subType:'Login'},
    });
    const rows = Array.from({length:7}, (_, i) => ({id:'login-' + i, content:'Login - Day ' + (i+1),
        contentType:'Login', loginDay:i+1, patch:'', notes:''}));
    const tracked = {...empty, id:'tracked', schedule:{...empty.schedule,endDate:'2027-02-01'}, content:{...emptyPatchOverview(),rows}};
    const merged = mergeEventDefinitions([empty, tracked], [], 'hsr', now);
    assert.deepEqual(merged, [{...tracked, schedule:empty.schedule}]);
    assert.deepEqual(mergeEventDefinitions(merged, [empty, tracked], 'hsr', now), merged);
});
await test('battle passes are excluded by main type, subtype or reviewed title across games', () => {
    const pass = eventFixture('Season Pass');
    pass.classification.type = EventType.BattlePass;
    const subtype = eventFixture('Nameless Honor');
    subtype.classification.subType = 'Battle Pass';
    for (const game of ['genshin','hsr','wuwa','zzz','endfield','gf2','nte','silver-palace','fgo']) {
        assert.deepEqual(mergeEventDefinitions([], [pass,subtype],game,now),[]);
    }
    assert.deepEqual(mergeEventDefinitions([], [eventFixture('Bequeathed Bounty'),eventFixture('Chronicle of Polyphony')],'genshin',now),[]);
});

await test('Genshin retains the named Stygian season in either import order and separates dated pages', () => {
    const base = eventFixture('Stygian Onslaught', {recurrence:EventRecurrence.Custom,
        startDate:'2026-12-23',endDate:'2027-01-16'}, {source:'parser',
        url:'https://genshin-impact.fandom.com/wiki/Stygian_Onslaught/2026-12-23'});
    const named = {...base,id:'frostblade',name:'Stygian Onslaught: Frostblade Clash'};
    for (const [first,second] of [[base,named],[named,base]]) {
        const merged = mergeEventDefinitions([first], [second], 'genshin', now);
        assert.deepEqual(merged.map(event=>[event.id,event.name]), [[first.id,named.name]]);
    }
    const next = {...base,id:'next',url:base.url.replace('2026-12-23','2027-02-03'),
        schedule:{...base.schedule,startDate:'2027-02-03',endDate:'2027-02-27'}};
    assert.equal(mergeEventDefinitions([named], [next], 'genshin', now).length, 2);
});
await test('Genshin ignores To Temper Thyself and Journey Far across cycles but keeps missions', () => {
    const title = 'To Temper Thyself and Journey Far';
    const names = [title, title + ' Cycle 6', title + ': Cycle 7', 'Daily Commissions', 'Trounce Domain'];
    const incoming = names.map(name => eventFixture(name,{startDate:'2026-12-01',endDate:'2027-01-01'}));
    assert.deepEqual(mergeEventDefinitions([],incoming,'genshin',now).map(event => event.name).sort(),names.slice(3));
    assert.equal(excludedReviewedEvent('hsr',title),false);
});
await test('NTE expires only approved, unlinked parser events after the server day', () => {
    const labels = ['Login','Character Banner','Arc Banner','Battle Pass','Costume','Fan Creation','Farming','Mystery Box',
        'Combat','Fishing','Milestone','Management','Racing'];
    const rows = labels.map(subType => eventFixture(subType, {startDate:'2026-11-11',endDate:'2026-12-05'},
        {classification:{type:EventType.Activity, availability:EventAvailability.Limited, subType}}));
    assert.deepEqual(clearExpiredReviewedEvents('nte', rows, [], new Date('2026-12-06T04:59:59Z')), rows);
    assert.deepEqual(clearExpiredReviewedEvents('nte', rows, [rows[0].id], now), [rows[0], ...rows.slice(8)]);
    assert.deepEqual(rows.filter(row => eventClassificationIssues(row,'nte').length), rows.slice(-2));
    const editor = {...rows[0], source:'editor' as const};
    assert.deepEqual(clearExpiredReviewedEvents('nte', [editor], [], now), [editor]);
    assert.equal(mergeEventDefinitions([editor], [{...rows[1], id:editor.id}], 'nte', now)[0].classification.subType, 'Login');
});
await test('GF2 clears expired reviewed procurement banners and retains both combat tasks', () => {
    const names = ['Koleda Procurement', 'Nikketa Procurement', 'OTs-14 Procurement', 'Peak Value Assessment', 'Phase Clash'];
    const rows = names.map(name => eventFixture(name, {startDate:'2026-11-18', endDate:'2026-12-09'}));
    const merged = mergeEventDefinitions(rows, [], 'gf2', now);
    assert.deepEqual(merged.map(e => e.classification.subType), ['Summoning','Summoning','Summoning','Combat','Combat']);
    assert.deepEqual(clearExpiredReviewedEvents('gf2', merged, [], now), merged);
    const later = new Date('2026-12-18T17:00:00Z');
    assert.deepEqual(clearExpiredReviewedEvents('gf2', merged, [], later), merged.slice(3));
    assert.deepEqual(clearExpiredReviewedEvents('gf2', merged, [merged[2].id], later), merged.slice(2));
});
await test('GF2 retires both Glittering Starwish events and retains Extreme Peak and all three Iliad parts', () => {
    const names = ['Glittering Starwish', 'Glittering Starwish: Stargazing Pilgrimage', 'Extreme Peak',
        'Iliad - Part 1', 'Iliad - Part 1.5', 'Iliad - Part 2'];
    const rows = names.map((name, index) => eventFixture(name, {startDate:'2026-12-01', endDate:'2026-12-17'}, {id:`gf2-event-${index}`}));
    const merged = mergeEventDefinitions(rows, [], 'gf2', now);
    assert.deepEqual(merged.map(e => e.classification.subType), ['Combat','Combat','Combat','Story','Story','Story']);
    assert.deepEqual(clearExpiredReviewedEvents('gf2', merged, [], now), merged);
    const later = new Date('2026-12-18T17:00:00Z');
    assert.deepEqual(clearExpiredReviewedEvents('gf2', merged, [], later), merged.slice(2));
    assert.deepEqual(clearExpiredReviewedEvents('gf2', merged, [merged[1].id], later), merged.slice(1));
});
await test('GF2 maps reviewed tasks and clears only expired, unlinked Custom Procurement', () => {
    const names = ['Boss Fight', 'Boundary Push', 'Daily Objectives', 'Expansion Drills', 'Custom Procurement', 'Other Procurement'];
    const rows = names.map(name => eventFixture(name, {startDate:'2026-12-01', endDate:'2026-12-30'}));
    rows[5].classification.subType = 'Summoning';
    const merged = mergeEventDefinitions(rows, [], 'gf2', now);
    assert.deepEqual(merged.map(e => e.classification.subType), ['Combat','Combat','Daily','Combat','Summoning','Summoning']);
    const later = new Date('2027-01-01');
    assert.deepEqual(clearExpiredReviewedEvents('gf2', merged, [], now), merged);
    assert.deepEqual(clearExpiredReviewedEvents('gf2', merged, [merged[4].id], later), merged);
    assert.deepEqual(clearExpiredReviewedEvents('gf2', merged, [], later), merged.filter(e => e.name !== 'Custom Procurement'));
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [], later), merged);
});
await test('Genshin retires the reviewed season and Test Runs while preserving the base mode', () => {
    const names = ['Stygian Onslaught: Battle Amid the Great Waves', 'Test Run - Mitya, Furina, Valeriy, Charlotte, Rosaria',
        'Test Run - Zibai, Linnea, Illuga, Aino, Ningguang', 'The Chalk Prince and the Dragon', 'Trial of the Bastion', 'Stygian Onslaught'];
    const rows = names.map(name => eventFixture(name, {startDate:'2026-11-11', endDate:'2026-12-15'}));
    for (const row of [rows[0], rows[5]]) {
        row.classification = {type:EventType.EndGame, availability:EventAvailability.Permanent};
        row.schedule.recurrence = EventRecurrence.Custom;
    }
    const merged = mergeEventDefinitions(rows, [], 'genshin', now);
    assert.deepEqual(merged.slice(0,5).map(e => e.classification.subType), ['Combat','Test Run','Test Run','Flagship','Puzzle']);
    const later = new Date('2026-12-18');
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [], now), merged);
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [], later), merged.slice(3));
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [merged[0].id], later), [merged[0], ...merged.slice(3)]);
});
await test('Genshin clears expired Starlight Voyage only when unlinked', () => {
    const names = ['Serenitea Pot', 'Silverwing in Pursuit of the Moon', 'Spiral Abyss',
        'Stress Block Smashing Project', 'Starlight Voyage: Spontaneous Composition'];
    const rows = names.map(name => eventFixture(name, {startDate:'2026-11-01', endDate:'2026-12-14'}));
    const merged = mergeEventDefinitions(rows, [], 'genshin', now);
    assert.deepEqual(merged.map(e => e.classification.subType),
        ['Serenitea Pot', 'Flagship', 'Combat', 'Puzzle', 'Miliastra Wonderland']);
    const later = new Date('2026-12-18');
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [], now), merged);
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [merged[4].id], later), merged);
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [], later), merged.slice(0, 4));
});
await test('Genshin keeps authored events and limits expiry to reviewed titles and runs', () => {
    const names = ['Mutual Aid in Bloom: Into the Frostlands', "Paimon's Bargains", 'Predictive Victory Dynamics',
        'Raiment Collection: Radiance Ablaze', 'Overflowing Favor', 'Miliastra Wonderland'];
    const rows = names.map(name => eventFixture(name, {startDate:'2026-12-01', endDate:'2026-12-04'}));
    const next = eventFixture('Overflowing Favor 2027-01-18', {startDate:'2027-01-18', endDate:'2027-01-25'});
    const merged = mergeEventDefinitions(rows, [next], 'genshin', now);
    assert.deepEqual(merged.map(e => e.classification.subType),
        ['Guide', 'Shop', 'Ranking', 'Miliastra Wonderland', 'Overflowing Favor', 'Miliastra Wonderland', 'Overflowing Favor']);
    assert.equal(merged[6].name, 'Overflowing Favor');
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [], now), [...merged.slice(0,3), ...merged.slice(5)]);
});
await test('Genshin merges dated Ley Line titles per run and preserves other Web events', () => {
    const dates = {startDate:'2026-11-01', endDate:'2026-11-07'};
    const original = eventFixture('Ley Line Overflow', dates);
    const dated = eventFixture('Ley Line Overflow 2026-11-01', dates);
    const next = eventFixture('Ley Line Overflow 2026-12-05', {startDate:'2026-12-05', endDate:'2026-12-12'});
    const others = ['Imaginarium Theater', 'Long Night', 'Miliastra Wonderland',
        'Miliastra Wonderland: Moments to Treasure', 'Unrelated'].map(name => eventFixture(name, dates));
    others[4].classification.subType = 'Web';
    const merged = mergeEventDefinitions([original], [dated, next, ...others], 'genshin', now);
    assert.deepEqual(merged.map(e => e.classification.subType), ['Farming', 'Farming', 'Combat', 'Web', 'Miliastra Wonderland', 'Web', 'Web']);
    assert.equal(merged[0].id, original.id);
    assert.equal(merged[1].name, 'Ley Line Overflow');
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [], now), [merged[1], merged[2], merged[4], merged[6]]);
});
await test('Genshin title-specific expiry preserves other Story events and linked records', () => {
    const titles = ['Daily Commissions', 'Encounter: Interlude of the Long Journey', 'Genius Invokation TCG',
        'Great Expeditionist Challenge', 'Hour of Ruin', 'Wishful Drops'];
    const rows = titles.map(name => eventFixture(name, {startDate:'2026-11-01', endDate:'2026-12-04'}));
    const merged = mergeEventDefinitions(rows, [], 'genshin', now);
    assert.deepEqual(merged.map(e => e.classification.subType),
        ['Daily', 'Repertoire of Myriad Melodies', 'TCG', 'Flagship Event', 'Story', 'Story']);
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [], now), [merged[0], merged[2], merged[3], merged[5]]);
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [merged[1].id, merged[4].id], now), merged);
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [], new Date('2026-12-01')), merged);
});
await test('Genshin maps reviewed titles and clears only expired, unlinked Wishes', () => {
    const titles = ['Trounce Domain', 'Unreconciled Stars', 'Where Kristall Roots Run Deep', 'Wishful Drops', 'Ya-hoho! Compendium'];
    const events = titles.map(name => eventFixture(name, {startDate:'2026-11-24', endDate:'2026-12-05'}));
    const merged = mergeEventDefinitions([], events, 'genshin', now);
    assert.deepEqual(merged.map(e => e.classification.subType), ['Combat', 'Story', 'Exploration', 'Story', 'Character Wish']);
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [], now), merged.slice(0, 4));
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [{eventId:merged[4].id}], now), merged);
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [], new Date('2026-12-04')), merged);
    assert.deepEqual(clearExpiredReviewedEvents('fgo', merged, [], now), merged);
    assert.equal(classifyGameEvent('fgo', titles[0], events[0].classification).subType, events[0].classification.subType);
});
await test('Genshin reviews stored events and clears only expired anniversary and battle pass runs', () => {
    const schedule = {startDate:'2026-11-01', endDate:'2026-12-04'};
    const items = ['Carefree Snowball Fight', 'Artifact Extraction', 'Chronicle of Polyphony', 'Festival', 'Pass', 'Selection']
        .map(name => eventFixture(name, schedule));
    items[1].classification.subType = 'crafting';
    items[3].classification.subType = 'Anniversary';
    items[4].classification.type = EventType.BattlePass;
    items[5].classification.subType = 'Anniversary 5-Star Character Selection';
    items[5].schedule.endDate = null;
    const merged = mergeEventDefinitions(items, [], 'genshin', now);
    assert.deepEqual(merged.slice(0,3).map(event => event.classification.subType), ['Co-op Event', 'Crafting', 'Battle Pass']);
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [], now), [merged[0], merged[1], merged[5]]);
    assert.deepEqual(clearExpiredReviewedEvents('genshin', merged, [], new Date('2026-12-01')), merged);
    assert.deepEqual(clearExpiredReviewedEvents('fgo', merged, [], now), merged);
});
await test('Genshin expiry cleanup requires a confirmed one-off Login, Mail or summoning Wish', () => {
    const expired = ['Login', 'Mail', 'Character Wish', 'Weapon Wish', 'Story', 'Chronicled Wish', 'Web'].map(subType => {
        const event = eventFixture(subType, {startDate:'2026-11-01', endDate:'2026-12-04'});
        event.classification.subType = subType;
        return event;
    });
    const noDeadline = {...expired[0], id:'unknown', schedule:{...expired[0].schedule, endDate:null}};
    const repeating = {...expired[1], id:'repeat', schedule:{...expired[1].schedule, recurrence:EventRecurrence.Weekly}};
    const keep = [...expired.slice(4), noDeadline, repeating];
    assert.deepEqual(clearExpiredReviewedEvents('genshin', [...expired.slice(0,4), ...keep], [], now), keep);
    assert.deepEqual(clearExpiredReviewedEvents('genshin', expired, [{eventId:expired[0].id}], now), [expired[0], ...expired.slice(4)]);
});
await test('FGO maps recurring titles and treats the winter campaign as a login event', () => {
    const base = eventFixture('Example').classification;
    for (const [name, subType] of [
        ["Da Vinci's Workshop", 'Shop'], ['Daily Quest', 'Daily'], ['Daily Quests', 'Daily'],
        ['Weekly Master Missions', 'Weekly Mission'],
        ['Winter Reinforcements & Story Clear Support Campaign 2026 (US)', 'Login Event'],
    ]) {
        assert.deepEqual(classifyGameEvent('fgo', name, base), {...base, subType});
        assert.deepEqual(classifyGameEvent('genshin', name, base), base);
    }
});
await test('FGO clears expired interludes and support campaigns but keeps narratives and linked events', () => {
    const names = ['Interlude Campaign 21', 'Lostbelt No.6 Clear Support Campaign', 'Lostbelt No.7 Clear Support Campaign',
        'Mystery House Crafters', 'Space Phantasmoon'];
    const events = names.map(name => eventFixture(name + ' (US)', {startDate:'2026-11-01',endDate:'2026-12-03'}));
    const merged = mergeEventDefinitions([], events, 'fgo', now);
    assert.deepEqual(merged.map(e=>e.classification.subType), ['Interludes', 'Support Campaign', 'Support Campaign', 'Narrative Event', 'Narrative Event']);
    assert.deepEqual(clearExpiredReviewedEvents('fgo', merged, [{eventId:merged[2].id}], now), merged.slice(2));
    assert.deepEqual(clearExpiredReviewedEvents('fgo', merged, [], new Date('2026-12-04T07:59:59Z')), merged);
    assert.deepEqual(clearExpiredReviewedEvents('endfield', merged, [], now), merged);
});
await test('Space Phantasmoon keeps its ID when the wiki corrects the US deadline', () => {
    const event = eventFixture('Space Phantasmoon (US)', {startDate:'2026-12-24', endDate:'2027-01-02'},
        {url:'https://fategrandorder.fandom.com/wiki/Space_Phantasmoon_(US)'});
    const corrected = {...event, id:'corrected', schedule:{...event.schedule, endDate:'2027-01-03'}};
    const merged = mergeEventDefinitions([event], [corrected], 'fgo', now);
    assert.deepEqual(merged.map(item => [item.id, item.schedule.endDate]), [[event.id, '2027-01-03']]);
});
await test('Apocalyptic Shadow uses the Americas reset minute instead of local midnight', () => {
    const season = eventFixture('Apocalyptic Shadow', {recurrence:EventRecurrence.Custom,
        startDate:'2026-12-28',endDate:'2027-02-08'}, {source:'parser'});
    const [result] = mergeEventDefinitions([], [season], 'hsr', new Date('2026-12-28T09:00:00Z'));
    assert.equal(result.schedule.startDate, '2026-12-28T09:00:00.000Z');
    assert.equal(result.schedule.endDate, '2027-02-08T08:59:00.000Z');
    assert.equal(mergeEventDefinitions([result], [season], 'hsr', now).length, 1);
});
await test('FGO clears unlinked login events after the final Pacific day', () => {
    const names = ['Another Christmas Countdown Calendar 2026', 'Christmas 2026 Pre-Release Campaign',
        'FGO Advent Calendar 2026', 'FGO Thanksgiving Special 2026', 'Christmas 2026 Event'];
    const events = names.map(name => eventFixture(name + ' (US)', {startDate:'2026-12-01',endDate:'2026-12-17'}));
    const merged = mergeEventDefinitions([], events, 'fgo', now);
    assert.deepEqual(merged.map(e=>e.classification.subType), [...Array<string>(4).fill('Login Event'), 'Narrative Event']);
    assert.deepEqual(clearExpiredReviewedEvents('fgo', merged, [], new Date('2026-12-18T07:59:59Z')), merged);
    const after = new Date('2026-12-18T08:00:00Z');
    assert.deepEqual(clearExpiredReviewedEvents('fgo', merged, [{eventId:merged[0].id}], after), [merged[0],merged[4]]);
    assert.deepEqual(clearExpiredReviewedEvents('endfield', merged, [], after), merged);
});
await test('FGO merges the US listing aliases and corrected Christmas dates without merging separate campaigns', () => {
    const mystery = eventFixture('Mystery House Crafters', {startDate:'2026-11-13',endDate:'2026-12-03'}, {source:'editor'});
    const us = eventFixture('Mystery House Crafters (US)', mystery.schedule, {url:'https://example.com/us'});
    const christmas = eventFixture('Christmas 2026 Event (US)', {startDate:'2026-12-12',endDate:'2026-12-24'});
    const corrected = eventFixture(christmas.name, {...christmas.schedule,startDate:'2026-12-11'}, {id:'corrected'});
    const campaign = eventFixture('Christmas 2026 Pre-Release Campaign (US)', christmas.schedule);
    const rerun = eventFixture(us.name, {startDate:'2027-11-13',endDate:'2027-12-03'}, {id:'rerun'});
    const merged = mergeEventDefinitions([mystery, christmas], [us, corrected, campaign, rerun], 'fgo', now);
    assert.deepEqual(merged.map(item => item.id), [mystery.id, christmas.id, campaign.id, rerun.id]);
    assert.equal(merged[0].url, mystery.url);
    assert.equal(merged[1].schedule.startDate, '2026-12-11');
    assert.equal(mergeEventDefinitions([mystery, christmas], [us, corrected], 'genshin', now).length, 4);
});
await test('Endfield reviewed subtypes override generic wiki values only for the specified titles', () => {
    const base = eventFixture('Example').classification;
    for (const [name, subType] of [
        ['Delver of the Cryptic: Grotto Survey', 'Delver of the Cryptic'], ['Echoes of War', 'Combat'],
        ['Etchings of Our Cosmic Dreams', 'Space Exploration'], ['Etchspace Salvage', 'Etchspace Salvage'],
        ['Monumental Revelation: Tyranny', 'Challenge'], ['Purry Big Feline! RAWR!', 'Giveaway'],
    ]) {
        assert.deepEqual(classifyGameEvent('endfield', name, base), {...base, subType});
        assert.equal(excludedReviewedEvent('endfield', name), subType === 'Giveaway');
        assert.deepEqual(classifyGameEvent('zzz', name, base), base);
    }
});
await test('Endfield preserves reviewed IDs when Arena and Wilderpaw return in the feed', () => {
    const existing = ['RISE! MEGA ARENA!', 'Roaming Wilderpaw'].map(name => eventFixture(name, {}, {source:'editor'}));
    const incoming = ['RISE! MEGA ARENA!', 'Roaming Wilderpaw Sign-In'].map((name,i) => eventFixture(name, {}, {id:'incoming-'+i}));
    assert.deepEqual(mergeEventDefinitions(existing, incoming, 'endfield', now).map(e=>e.id), existing.map(e=>e.id));
});
await test('Endfield keeps named Delver events and consolidates reviewed activities', () => {
    const existing = ["Endmin! Let's Sort the Prezzies!", "Lucky Carrot's Games of Wonder"].map(name =>
        eventFixture(name, {}, {source: 'editor'}));
    const incoming = existing.map(item => eventFixture(item.name, {}, {id: item.id + '-parsed'}));
    const result = mergeEventDefinitions(existing, [...incoming, eventFixture('Delver of the Cryptic'),
        eventFixture('Delver of the Cryptic: Artful Realm of Six Cardinals')], 'endfield', now);
    assert.deepEqual(result.map(item => item.name), [...existing.map(item => item.name), 'Delver of the Cryptic: Artful Realm of Six Cardinals']);
    assert.equal(excludedReviewedEvent('zzz', 'Delver of the Cryptic'), false);
});

await test('Endfield removes only expired, unreferenced one-off events in reviewed categories', () => {
    const entries = ['Combat Drills: Kay', 'Contingency Contract: Indigo', 'Curious Use of Xiranite', 'New Era for the Myriad Souls']
        .map(name => eventFixture(name, {startDate:'2026-11-01', endDate:'2026-11-24'}));
    const merged = mergeEventDefinitions([], entries, 'endfield', now);
    assert.deepEqual(merged.map(item => item.classification.subType), ['Combat','Combat','Guide','Fun & Games']);
    const narrative = eventFixture('Back to the Rustics', entries[0].schedule);
    narrative.classification.subType = 'Narrative';
    assert.deepEqual(clearExpiredReviewedEvents('endfield', [...merged, narrative], [{eventId:merged[1].id}], now), [merged[1], merged[3]]);
    assert.equal(clearExpiredReviewedEvents('endfield', merged, [], new Date('2026-11-12')).length, 4);
});
await test('Endfield infobox timestamps refine a date-only occurrence without duplicating it or changing its ID', () => {
    const existing = eventFixture('Survival Training', {startDate:'2026-04-09',endDate:'2026-04-30'}, {id:'stable'});
    const detailed = {...existing,id:'source-id',version:'1.1',banner:'https://endfield.wiki.gg/images/banner.png',
        schedule:{...existing.schedule,startDate:'2026-04-09T17:00:00.000Z',endDate:'2026-04-30T09:00:00.000Z'}};
    const updated = mergeEventDefinitions([existing],[detailed],'endfield',now);
    assert.equal(updated.length,1);
    assert.equal(updated[0].id,'stable');
    assert.equal(updated[0].version,'1.1');
    assert.deepEqual(updated[0].schedule,detailed.schedule);
    assert.deepEqual(mergeEventDefinitions(updated,[detailed],'endfield',now),updated);
    const next = {...detailed,id:'next',schedule:{...detailed.schedule,startDate:'2026-05-01T17:00:00.000Z',endDate:'2026-05-30T09:00:00.000Z'}};
    assert.equal(mergeEventDefinitions(updated,[next],'endfield',now).length,2);
});
await test('reviewed Endfield subtypes preserve identity, schedules, content and other games', () => {
    for (const [name, subType] of [['Weekly Routine', 'Weekly Task'], ['Trial of Swordmancy', 'Combat'], ['The Stars Are With Me', 'Login'], ['The Rooted Realm', 'Fun & Games'], ['Survival Training', 'Challenge']]) {
        const original = eventFixture(name, name === 'Weekly Routine' ? { recurrence: EventRecurrence.Weekly, resetDayOfWeek: 1, startDate: '2026-11-30', endDate: '2026-12-06' } : {});
        const before = structuredClone(original);
        const [saved] = mergeEventDefinitions([original], [], 'endfield', now);
        assert.deepEqual(saved, { ...original, classification: { ...original.classification, subType } });
        assert.deepEqual(original, before);
        assert.deepEqual(classifyGameEvent('genshin', name, original.classification), original.classification);
    }
    assert.equal(excludedReviewedEvent('endfield', 'The Stars Are With Me'), true);
    assert.equal(excludedReviewedEvent('genshin', 'The Stars Are With Me'), false);
    assert.equal(excludedReviewedEvent('endfield', 'The Stars Are With Me Again'), false);
    assert.deepEqual(mergeEventDefinitions([], [eventFixture('The Stars Are With Me')], 'endfield', now), []);
});
await test('reviewed Endfield leisure and challenge events retain identity and exclude Roll Call imports', () => {
    for (const [name, subType] of [["Yuanyuan's Blazing Stoves", 'Fun & Games'], ['Trial of the Bow', 'Challenge']]) {
        const original = eventFixture(name);
        assert.equal(mergeEventDefinitions([original], [], 'endfield', now)[0].classification.subType, subType);
        assert.deepEqual(classifyGameEvent('genshin', name, original.classification), original.classification);
    }
    const retained = eventFixture("Yuanyuan's Blazing Stoves", {}, {id:'retained', source:'editor'});
    const incoming = eventFixture("Yuanyuan's Blazing Stoves", {startDate:'2026-10-15',endDate:'2026-11-24'}, {id:'parsed'});
    assert.deepEqual(mergeEventDefinitions([retained], [incoming], 'endfield', now).map(event=>event.id), ['retained']);
    const giveaway = eventFixture("Worker's Guards: Roll Call");
    const broken = eventFixture("Workers' Guard: Roll Call\nFile:Workers' Guard Roll Call event.png");
    assert.deepEqual(mergeEventDefinitions([], [giveaway, broken], 'endfield', now), []);
    assert.equal(mergeEventDefinitions([], [giveaway], 'genshin', now).length, 1);
});
await test('Umbral Monument combat subtype preserves event lifecycle and existing metadata', () => {
    const original = eventFixture('Umbral Monument: Searing Scars');
    const [saved] = mergeEventDefinitions([original], [], 'endfield', now);
    assert.deepEqual(saved, { ...original, classification: { ...original.classification, subType: 'Combat' } });
    assert.deepEqual(classifyGameEvent('genshin', original.name, original.classification), original.classification);
    assert.deepEqual(classifyGameEvent('endfield', 'Other Umbral Monument', original.classification), original.classification);
});
await test('Endfield camera, leisure and daily labels survive imports without changing schedules or other games', () => {
    for (const [name, subType] of [["Carly's Fairytale of the Valley", 'Camera'], ["Carly's Fairytale of Wuling", 'Camera'], ["Carly's Verdant Anthology", 'Camera'], ['Carly’s Future Album', 'Camera'], ['Cleanse and Rinse', 'Fun & Games'], ['Daily Routine', 'Daily']]) {
        const event = eventFixture(name, name === 'Daily Routine' ? {recurrence:EventRecurrence.Daily,startDate:'2026-12-06',endDate:'2026-12-06'} : {});
        const [saved] = mergeEventDefinitions([event], [], 'endfield', now);
        assert.equal(saved.classification.subType, subType);
        assert.deepEqual(saved.schedule, event.schedule);
        assert.equal(saved.id, event.id);
        assert.deepEqual(classifyGameEvent('genshin',name,event.classification),event.classification);
    }
    const unrelated=eventFixture('Carlyle Adventure');
    assert.deepEqual(classifyGameEvent('endfield',unrelated.name,unrelated.classification),unrelated.classification);
});
await test('reviewed Endfield classifications and duplicate identities survive parser refresh', () => {
    const classification = eventFixture('Example').classification;
    for (const [name, subType] of [['Arena of Games', 'Challenge'], ['Array Building: Mend the Old Gash', 'Building'], ['Caps! Shrooms! FUNGI!', 'Guide'], ['Back to the Rustics', 'Narrative']]) {
        assert.equal(classifyGameEvent('endfield', name, classification).subType, subType);
        assert.deepEqual(classifyGameEvent('genshin', name, classification), classification);
    }
    assert.equal(classifyGameEvent('endfield', 'Array Building: Mending the Old Gash', classification).availability, 'permanent');
    assert.equal(classifyGameEvent('endfield', 'Back to the Rustics', classification).availability, 'limited');
    for (const name of ['Array Building: Mend the Old Gash', 'Caps! Shrooms! FUNGI!']) {
        const existing = eventFixture(name.replace('Mend the', 'Mending the'), {}, {id:'retained', source:'editor'});
        const incoming = eventFixture(name, {startDate:'2026-12-01',endDate:'2026-12-31'}, {id:'parsed'});
        const result = mergeEventDefinitions([existing], [incoming], 'endfield', now);
        assert.equal(result.length, 1);
        assert.equal(result[0].id, 'retained');
    }
});
await test('merged nonrecurring progress restores once without undoing a subsequent uncheck', () => {
    const event = eventFixture('Guide', {}, {id:'retained'});
    const state = {completed:true, quantity:0, target:1};
    const aliases = {retained:[{id:'parsed'}]};
    assert.equal(eventStateFromHistory(event, 'endfield', {'endfield/parsed':state}, globalThis.undefined, aliases)?.completed, true);
    assert.equal(eventStateFromHistory(event, 'endfield', {'endfield/parsed':state}, {...state,completed:false}, aliases)?.completed, false);
});
await test('canonical imports preserve stable IDs, authored objectives, banners and introduced version', () => {
    const content = { imageUrl: '', imageAlt: '', sourceName: '', sourceUrl: '', rows: [], summary: 'Keep this' };
    const existing = eventFixture('Daily', { recurrence: EventRecurrence.Daily, startDate: '2026-12-05', endDate: '2026-12-05' }, { id: 'stable', version: '1.6', banner: '/assets/banner.webp', content });
    const incoming = eventFixture('Daily', { ...existing.schedule, startDate: '2026-12-06', endDate: '2026-12-06' }, { id: 'new-source-id' });
    const before = structuredClone(existing);
    const [saved] = mergeEventDefinitions([existing], [incoming], 'genshin', now);
    assert.equal(saved.id, existing.id);
    assert.equal(saved.version, '1.6');
    assert.equal(saved.banner, existing.banner);
    assert.deepEqual(saved.content, content);
    assert.deepEqual(existing, before);
    assert.notEqual(eventCycle(saved), eventCycle(existing));
    assert.equal(currentEventState(saved, { completed: true, quantity: 0, target: 0, eventCycle: eventCycle(existing) })?.completed, false);
    assert.deepEqual(mergeEventDefinitions([saved], [incoming], 'genshin', now), [saved]);
});
await test('future source occurrences never replace the current cycle and explicit Custom dates do not roll', () => {
    const current = eventFixture('Daily', { recurrence: EventRecurrence.Daily, startDate: '2026-12-06', endDate: '2026-12-06' });
    const next = eventFixture('Daily', { ...current.schedule, startDate: '2026-12-07', endDate: '2026-12-07' });
    assert.deepEqual(mergeEventDefinitions([current], [next], 'genshin', now), [current]);
    const custom = eventFixture('Mode', { recurrence: EventRecurrence.Custom, startDate: '2026-11-01', endDate: '2026-11-30' });
    assert.deepEqual(mergeEventDefinitions([custom], [], 'genshin', now), [custom]);
});
await test('one-time history and editor-owned definitions survive imports; malformed records are rejected', () => {
    const older = eventFixture('Festival', { startDate: '2026-10-01', endDate: '2026-10-31' }, { id: 'older' });
    const newer = eventFixture('Festival', { startDate: '2026-11-01', endDate: '2026-11-30' }, { id: 'newer' });
    assert.equal(mergeEventDefinitions([older], [newer], 'genshin', now).length, 2);
    const editor = { ...older, source: 'editor' as const };
    assert.deepEqual(mergeEventDefinitions([editor], [{ ...older, name: 'Source title' }], 'genshin', now), [editor]);
    assert.throws(() => mergeEventDefinitions([older], [{ ...newer, schedule: { ...newer.schedule, startDate: '2026-02-30' } }], 'genshin', now), /Invalid event definition/);
});
await test('catalog editor projections round trip without restoring removed schema fields or null banners', () => {
    const definition = eventFixture();
    const entry = eventCatalogProjection(definition, 'genshin', 0);
    for (const field of ['eventType', 'eventSchedule', 'startDate', 'endDate']) { assert.equal(field in entry, false); }
    const saved = eventFromCatalog(entry);
    assert.deepEqual(saved, definition);
    assert.equal('banner' in saved, false);
});

await test('approved Endfield AIC Support rule updates retained events without changing identity or other metadata', () => {
    const events = ['AIC Support: Chubby Lung Attacks', 'AIC Support: Palm-Top Savior', 'AIC Production Guide', 'Other AIC Support: Quest', 'AIC Supporter'].map(name => eventFixture(name));
    const before = structuredClone(events);
    const updated = mergeEventDefinitions(events, [], 'endfield', now);
    assert.deepEqual(updated.slice(0, 2), events.slice(0, 2).map(event => ({ ...event, classification: { ...event.classification, subType: 'AIC Production' } })));
    assert.deepEqual(updated.slice(2), events.slice(2));
    assert.deepEqual(events, before);
    assert.deepEqual(mergeEventDefinitions(updated, [], 'endfield', now), updated);
    assert.deepEqual(mergeEventDefinitions(events, [], 'genshin', now), events);
});

await test('Endfield Asia listing dates refine to Americas timestamps without creating duplicate events', () => {
    const original = eventFixture('Roaming Wilderpaw', {startDate:'2026-11-25',endDate:'2027-01-06'}, {id:'stable'});
    const enriched = {...original,id:'source',schedule:{...original.schedule,startDate:'2026-11-25T04:00:00.000Z',endDate:'2027-01-06T22:00:00.000Z'}};
    const updated = mergeEventDefinitions([original],[enriched],'endfield',now);
    assert.equal(updated.length,1);
    assert.equal(updated[0].id,'stable');
    assert.deepEqual(updated[0].schedule,enriched.schedule);
    assert.equal(mergeEventDefinitions([original],[enriched],'genshin',now).length,2);
    const next = {...enriched,schedule:{...enriched.schedule,startDate:'2027-02-01T04:00:00.000Z',endDate:'2027-03-01T22:00:00.000Z'}};
    assert.equal(mergeEventDefinitions([original],[next],'endfield',now).length,2);
});

await test('Endfield season duration refinements preserve the existing ID despite a stale listing end date', () => {
    const original = eventFixture('Season of Scattering', {startDate:'2026-11-25',endDate:'2026-12-14'}, {id:'stable'});
    const enriched = {...original,id:'source',schedule:{...original.schedule,startDate:'2026-11-25T04:00:00.000Z',endDate:'2026-12-15T22:00:00.000Z'}};
    const updated = mergeEventDefinitions([original],[enriched],'endfield',now);
    assert.equal(updated.length,1);
    assert.equal(updated[0].id,'stable');
    const nextDay = eventFixture('Season of Scattering', {startDate:'2026-12-15T04:00:00.000Z',endDate:'2026-12-16T22:00:00.000Z'}, {id:'next'});
    assert.equal(mergeEventDefinitions([original],[nextDay],'endfield',now).length,2);
});

await test('Endfield reviewed supply, repeatable and login subtypes preserve IDs and reset schedules', () => {
    for (const [name, subType] of [['Supply: Wuling Super Chef','Supply'],['Supply Exploration Day','Supply'],['Stock Redistribution','Repeatable'],['Stamina Spend','Repeatable'],['Shroomy Gathering','Login']]) {
        const original = eventFixture(name, name === 'Stamina Spend' ? {recurrence:EventRecurrence.Daily,startDate:'2026-12-06',endDate:'2026-12-06'} : {});
        const before = structuredClone(original);
        const [updated] = mergeEventDefinitions([original],[],'endfield',now);
        assert.equal(updated.id,original.id);
        assert.deepEqual(updated.schedule,original.schedule);
        assert.equal(updated.classification.subType,subType);
        assert.deepEqual(original,before);
        assert.deepEqual(classifyGameEvent('genshin',name,original.classification),original.classification);
    }
    const permanent = eventFixture('Shroomy Gathering');
    permanent.classification.availability = EventAvailability.Permanent;
    assert.equal(classifyGameEvent('endfield',permanent.name,permanent.classification).availability,'limited');
    assert.equal(excludedReviewedEvent('endfield','Shroomy Gathering'),false);
    const unrelated = eventFixture('Supply Exploration Day Extra');
    assert.deepEqual(classifyGameEvent('endfield',unrelated.name,unrelated.classification),unrelated.classification);
});

await test('Endfield reviewed seasonal, login and challenge mappings retain definitions and affect only exact titles', () => {
    for (const [name,subType] of [['Season of Fervor','Echoes of War'],['Sanity Supply','Login Event'],['Roaming Wilderpaw Sign-In','Login Event'],['Roaming Wilderpaw','Login Event'],["Runners' Steeplechase",'Fun & Games'],['RISE! MEGA ARENA!','Challenge']]) {
        const original=eventFixture(name),before=structuredClone(original);
        const [updated]=mergeEventDefinitions([original],[],'endfield',now);
        assert.deepEqual(updated,{...original,classification:{...original.classification,subType}});
        assert.deepEqual(original,before);
        assert.deepEqual(classifyGameEvent('genshin',name,original.classification),original.classification);
    }
    for (const name of ['Season of Fervor','Roaming Wilderpaw Sign-In']) {
        const original=eventFixture(name);original.classification.availability=EventAvailability.Permanent;
        assert.equal(classifyGameEvent('endfield',name,original.classification).availability,EventAvailability.Limited);
        assert.equal(excludedReviewedEvent('endfield',name),false);
    }
    const unrelated=eventFixture('Other Sanity Supply');
    assert.deepEqual(classifyGameEvent('endfield',unrelated.name,unrelated.classification),unrelated.classification);
});
await test('consolidated Sanity Supply keeps its editor ID when the same dated parser definition is imported again', () => {
    const retained=eventFixture('Sanity Supply',{startDate:'2026-11-17',endDate:'2026-11-24'},{id:'editor-id',source:'editor'});
    const parsed={...retained,id:'parser-id',source:'parser' as const};
    const merged=mergeEventDefinitions([retained],[parsed],'endfield',now);
    assert.equal(merged.length,1);
    assert.equal(merged[0].id,retained.id);
    assert.equal(merged[0].classification.subType,'Login Event');
});

await test('Star Rail keeps reviewed labels and clears only eligible expired parser rotations', () => {
    const event = eventFixture('Gift', {startDate:'2026-12-01', endDate:'2026-12-02'});
    const labels = ['Login','Character Warp','Light Cone Warp','Battle Pass','Character Trial','Character Collaboration Warp','Light Cone Collaboration Warp','Combat','Web','Farming'];
    const rows = labels.map((subType, i) => ({...event, id:'event-' + i, classification:{...event.classification, subType}}));
    const clear = (at: string) => clearExpiredReviewedEvents('hsr', rows, [], new Date(at));
    assert.deepEqual(clear('2026-12-03T04:59:00Z'), rows);
    assert.deepEqual(clear('2026-12-03T05:00:00Z'), rows.slice(8));
    assert.deepEqual(clearExpiredReviewedEvents('hsr', rows, [rows[0].id], now), [rows[0], ...rows.slice(8)]);
    const reviewed = {...rows[0], source:'editor' as const};
    assert.deepEqual(clearExpiredReviewedEvents('hsr', [reviewed], [], now), [reviewed]);
    assert.equal(mergeEventDefinitions([rows[0]], [{...rows[8], id:rows[0].id}], 'hsr', now)[0].classification.subType, 'Login');
});

await test('Star Rail clears expired Combat seasons but keeps weekly resets and linked seasons', () => {
    const season = eventFixture('Pure Fiction', { recurrence: EventRecurrence.Custom, endDate:'2026-11-30' }, {
        classification: { type: EventType.EndGame, availability: EventAvailability.Permanent, subType: 'Combat' },
    });
    const weekly = eventFixture('Echo of War', { recurrence: EventRecurrence.Weekly, endDate:'2026-11-30' },
        { classification: {...season.classification, type: EventType.Activity} });
    const active = {...season, id:'current', schedule:{...season.schedule, endDate:'2027-01-11'}};
    assert.deepEqual(clearExpiredReviewedEvents('hsr', [season, weekly, active], [], now), [weekly, active]);
    assert.deepEqual(clearExpiredReviewedEvents('hsr', [season], [season.id], now), [season]);
});

await test('Star Rail maps Planar Fissure to Bonus Drops Event', () => {
    const event = eventFixture('Planar Fissure', {startDate:'2027-01-04', endDate:'2027-01-18'});
    assert.equal(mergeEventDefinitions([event], [], 'hsr', now)[0].classification.subType, 'Bonus Drops Event');
});

await test('Star Rail classifies reviewed activities and keeps them through the final server day', () => {
    const rows = ['Cosmic Aesthetics: Phantasia Showstage', 'Myriad Symphony', 'Relic Recon', 'Stellar Companions']
        .map(name => eventFixture(name, {startDate:'2026-11-11', endDate:'2026-12-23'}));
    const merged = mergeEventDefinitions(rows, [], 'hsr', now);
    assert.deepEqual(merged.map(e => e.classification.subType), ['Costume Warp', 'Login', 'Relic Recon', 'Character Selector']);
    assert.deepEqual(clearExpiredReviewedEvents('hsr', merged, [], new Date('2026-12-24T04:59:00Z')), merged);
    assert.deepEqual(clearExpiredReviewedEvents('hsr', merged, [], new Date('2026-12-24T05:00:00Z')), []);
});

await test('Star Rail replaces temporary labels and expires only the approved editor entry', () => {
    const rows = ['Interastral Peace Gala: Road to Fame', 'The Fluffy Movie: Overheated', 'Other Combat']
        .map(name => eventFixture(name, {startDate:'2026-11-11', endDate:'2026-12-23'}, {
            source:'editor', classification:{type:EventType.Activity, availability:EventAvailability.Limited,
                subType:name === 'Other Combat' ? 'Combat' : 'temporary'},
        }));
    const merged = mergeEventDefinitions(rows, [], 'hsr', now);
    assert.deepEqual(merged.map(e => e.classification.subType), ['Combat','Flagship','Combat']);
    const expired = new Date('2026-12-24T05:00:00Z');
    assert.deepEqual(clearExpiredReviewedEvents('hsr', merged, [], expired), merged.slice(1));
    assert.deepEqual(clearExpiredReviewedEvents('hsr', merged, [merged[0].id], expired), merged);
});

await test('Star Rail keeps the dated Gilded Tides banner across partial refreshes and preserves reruns', () => {
    const banner = eventFixture('Over the Gilded Tides', {startDate:'2027-01-13', endDate:'2027-02-01'}, {
        url:'https://honkai-star-rail.fandom.com/wiki/Over_the_Gilded_Tides/2027-01-13',
        classification:{type:EventType.Banner, availability:EventAvailability.Limited, subType:'Character Warp'},
    });
    const early = {...banner, id:'early', schedule:{...banner.schedule, startDate:'2027-01-12'}};
    const rerun = {...banner, id:'rerun', schedule:{...banner.schedule, startDate:'2027-05-01', endDate:'2027-05-20'}};
    const merged = mergeEventDefinitions([early, banner, rerun], [], 'hsr', now);
    assert.deepEqual(merged.map(e=>e.id), [banner.id, rerun.id]);
    assert.deepEqual(mergeEventDefinitions(merged, [early], 'hsr', now), merged);
});

await test('Star Rail combines reviewed rotations, retaining the earliest ID across partial refreshes', () => {
    const banner = (id: string, startDate: string, endDate: string) => eventFixture('Brilliant Fixation',
        { startDate, endDate }, {id, classification:{type:EventType.Banner, availability:EventAvailability.Limited}});
    const first = banner('first','2026-11-11','2026-12-22');
    const second = banner('second','2026-12-23','2027-02-01');
    const rerun = banner('rerun','2027-03-01','2027-03-21');
    const combined = mergeEventDefinitions([second, first, rerun], [], 'hsr', now);
    assert.deepEqual(combined.map(e=>e.id), ['first','rerun']);
    assert.equal(combined[0].schedule.endDate,'2027-02-01');
    for (const incoming of [[first], [second], [first, second]]) {
        assert.deepEqual(mergeEventDefinitions(combined, incoming, 'hsr', now), combined);
    }
});

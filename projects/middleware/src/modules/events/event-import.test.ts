import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EventAvailability, EventRecurrence } from '@lib/enums/event-types.enum';
import { eventFixture } from '@common/testing/event-fixture';
import { eventCycle, eventCatalogProjection, eventFromCatalog, currentEventState } from '@common/events/event-definition';
import { clearExpiredReviewedEvents, mergeEventDefinitions } from '@common/events/event-import';
import { classifyGameEvent, excludedReviewedEvent } from '@common/events/event-classification';
import { eventStateFromHistory } from '@common/events/event-progress-migration';

const now = new Date('2026-12-06T17:00:00Z');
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
await test('FGO clears unlinked login events after the final Pacific day', () => {
    const names = ['Another Christmas Countdown Calendar 2026', 'Christmas 2026 Pre-Release Campaign',
        'FGO Advent Calendar 2026', 'FGO Thanksgiving Special 2026', 'Christmas 2026 Event'];
    const events = names.map(name => eventFixture(name + ' (US)', {startDate:'2026-12-01',endDate:'2026-12-17'}));
    const merged = mergeEventDefinitions([], events, 'fgo', now);
    assert.deepEqual(merged.map(e=>e.classification.subType), [...Array(4).fill('Login Event'), 'Narrative Event']);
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

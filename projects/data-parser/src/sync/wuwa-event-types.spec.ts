import { expect, it } from 'vitest';
import { clearExpiredReviewedEvents, mergeEventDefinitions } from '@common/events/event-import';
import { EventAvailability, EventType } from '@lib/enums/event-types.enum';
import { sourceEvent } from './event-source';
import { extractEvents } from './extract';
import { enrichWuwaEvents, mapStoredConvenes } from './wuwa-event-types';
import { missingWuwaEvents } from './wuwa-supplement';
import type { SourcePage } from './types';

const wiki = 'https://wutheringwaves.wiki.gg/wiki/';
const link = (text: string) => ({ text, title: text, url: wiki + text.replaceAll(' ', '_') });
const cell = (text: string) => ({ text, links: [link(text)] });
const master: SourcePage = { title: 'Events', url: wiki + 'Event', text: '', tables: [], links: [link('Login Events'), link('Web Events')] };
const event = (name: string, type = EventType.Activity) => sourceEvent('wuwa', name, link(name).url, '2026-12-01', '2026-12-21',
    { type, availability: EventAvailability.Limited });
const now = new Date('2026-12-20T12:00:00Z');

it('fills missing 4.0 activities once and respects reward windows', () => {
    const date = new Date('2026-12-28T12:00Z');
    const items = missingWuwaEvents([],date);
    expect(items).toHaveLength(6);
    expect(missingWuwaEvents(items,date)).toEqual([]);
    expect(missingWuwaEvents([],now)).toEqual([]);
    expect(missingWuwaEvents([],new Date('2027-02-03'))).toHaveLength(4);
    expect(items.find(item => item.name === 'Ascendant Aces')?.content?.rows.map(row => row.content)).toEqual(['Anna','Aemeath','Mornye']);
});

it('reads multiple convenes on a row and backfills stored rotations without adding historical runs', () => {
    const page = { ...master, tables: [{ heading: 'Current', headers: ['Type', 'Convenes'],
        periods: ['December 1, 2026 - December 21, 2026', 'December 1, 2026 - December 21, 2026', 'November 1, 2026 - November 21, 2026'],
        rows: [[cell('Featured Weapon Convene'), { text: 'One Two', links: [link('One'), link('Two')] }],
            [cell('Convene'), cell('Tideforge Reverbs II')], [cell('Featured Resonator Convene'), cell('Past')]] }] };
    const current = extractEvents(page, 'Banners', now, 'EN', 'wuwa').events;
    expect(current.map(item => item.classification.subType)).toEqual(['Weapon Convene', 'Weapon Convene', 'Selectable Weapon Convene']);
    const past = event('Past', EventType.Banner);
    past.schedule.startDate = '2026-11-01';
    past.schedule.endDate = '2026-11-21';
    const previous = mapStoredConvenes(page, [past], current);
    expect(previous).toMatchObject([{id: past.id, classification: {subType: 'Resonator Convene'}}]);
    expect(mapStoredConvenes(page, [], current)).toEqual([]);
    expect(clearExpiredReviewedEvents('wuwa', previous, [], now)).toEqual([]);
    expect(clearExpiredReviewedEvents('wuwa', previous, [past.id], now)).toEqual(previous);
    expect(clearExpiredReviewedEvents('wuwa', current, [], now)).toEqual(current);
});

it('uses article URLs, leaves conflicts unresolved and preserves editor classifications', async () => {
    const login = event('Login Gift');
    login.url += '#Rewards';
    const editor = event('Edited');
    editor.source = 'editor';
    const read = async (url: string) => ({ ...master, url, tables: [{ heading: 'Events', headers: ['Event'],
        rows: url.endsWith('Login_Events') ? [[cell('Login Gift')], [cell('Edited')], [cell('Both')]] : [[cell('Both')]] }] });
    const result = await enrichWuwaEvents(master, [event('Both')], [login, editor], read);
    expect(result.events.map(item => item.classification.subType)).toEqual([globalThis.undefined, 'Login']);
    expect(result.outcomes.map(item => item.status)).toEqual(['ok', 'ok']);
    const merged = mergeEventDefinitions(result.events, [login], 'wuwa', now);
    expect(merged.find(item => item.id === login.id)?.classification.subType).toBe('Login');
});

it('reports failed category reads without losing reviewed mappings', async () => {
    const result = await enrichWuwaEvents(master, [event('Pioneer Podcast')], [], async () => { throw new Error('offline'); });
    expect(result.outcomes.every(item => item.status === 'failed')).toBe(true);
    expect(result.events[0].classification.subType).toBe('Battle Pass');
});

it('refines New Federation Encounters from Web to Web Login', () => {
    const stored = event('New Federation Encounters');
    stored.classification.subType = 'Web';
    const merged = mergeEventDefinitions([stored], [], 'wuwa', now);
    expect(merged[0].classification.subType).toBe('Web Login');
    expect(clearExpiredReviewedEvents('wuwa', merged, [], new Date('2026-12-25'))).toEqual([]);
});

it.each([
    ['Absolute Pulsation: Skull Thrasher', 'Weapon Convene'],
    ['Absolute Pulsation: Spectral Trigger', 'Weapon Convene'],
    ['All Out! Towards the Peaks of Prestige', 'Echo Combat'],
    ["Behold, New Federation's Tomorrow!", 'Login'],
    ['Capturing Starlight', 'Camera'],
    ['Cube, Cubic n Cubie', 'Puzzle'],
    ['Dreaming Deep', 'Film Festival'],
    ['Dreaming Upon the Moon', 'Resonator Convene'],
    ['Peaks of Prestige: Rekindled Duel', 'Echo Combat'],
    ['Phantasma Dreamland', 'Puzzle'],
    ['Rekindled Embers of Rage', 'Resonator Convene'],
    ['Somnium Labyrinth', 'Combat'],
    ['Tidal Defense Simulator', 'Combat'],
    ['Your Summer Will Never Wither', 'Story'],
    ['Endstate Matrix: Doomsday Cycle', 'Endstate Matrix'],
    ['Footprints on Frostlands', 'Camera'],
])('replaces the temporary subtype for %s', (name, subType) => {
    const stored = event(name);
    stored.classification.subType = 'temporary';
    expect(mergeEventDefinitions([stored], [], 'wuwa', now)[0].classification.subType).toBe(subType);
});

it('clears only expired, unlinked Glamour Couture runs', () => {
    const trial = event('Glamour Couture');
    trial.source = 'editor';
    expect(trial.classification.subType).toBe('Costume Trial');
    const later = new Date('2026-12-23T12:00Z');
    expect(clearExpiredReviewedEvents('wuwa', [trial], [], now)).toEqual([trial]);
    expect(clearExpiredReviewedEvents('wuwa', [trial], [trial.id], later)).toEqual([trial]);
    expect(clearExpiredReviewedEvents('wuwa', [trial], [], later)).toEqual([]);
});

it('ignores upload placeholders while retaining real event links', () => {
    const upload = {text: 'File:Soar to the Beat.jpgSoar to the Beat', links: [link('Special:Upload')]};
    const duration = cell('December 1, 2026 - December 21, 2026');
    const page = {...master, tables: [{heading: 'Current', headers: ['Event', 'Duration'],
        rows: [[upload, duration], [{...upload, links: [...upload.links, link('Soar to the Beat')]}, duration]]}]};
    expect(extractEvents(page, 'Events', now, 'EN', 'wuwa').events.map(item => item.name)).toEqual(['Soar to the Beat']);
});

it('indexes only the dated Pioneer Podcast table', async () => {
    const page = { ...master, links: [link('Pioneer Podcast')] };
    const result = await enrichWuwaEvents(page, [event('Episode'), event('Weapon')], [], async () => ({
        ...page, tables: [
            { heading: 'Weapons', headers: ['Name', 'Type'], rows: [[cell('Weapon')]] },
            { heading: 'History', headers: ['Name', 'Start', 'End'], rows: [[cell('Episode')]] },
        ],
    }));
    expect(result.events.map(item => item.classification.subType)).toEqual(['Battle Pass', globalThis.undefined]);
});

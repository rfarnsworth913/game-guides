import { expect, it } from 'vitest';
import { clearExpiredReviewedEvents, mergeEventDefinitions } from '@common/events/event-import';
import { EventAvailability, EventType } from '@lib/enums/event-types.enum';
import { sourceEvent } from './event-source';
import { extractEvents } from './extract';
import { enrichZzzEvents } from './zzz-event-types';
import type { SourcePage } from './types';

const wiki = 'https://zenless-zone-zero.fandom.com/wiki/';
const now = new Date('2026-12-20T12:00:00Z');
const link = (text: string) => ({ text, title: text, url: wiki + text.replaceAll(' ', '_') });
const cell = (text: string) => ({ text, links: [link(text)] });
const master: SourcePage = {
    title: 'Events', url: wiki + 'Event', text: '', links: [link('Puzzle Events'), link('Puzzle Events')],
    tables: [{ heading: 'Current', headers: ['Event', 'Duration', 'Type(s)'], rows: [
        [cell('The Final Callback'), cell('December 1, 2026 - December 21, 2026'), cell('In-Game, Audition Stage')],
        [cell('Other'), cell('December 1, 2026 - December 21, 2026'), cell('In-Game')],
        [cell('Partner'), cell('December 1, 2026 - TBA'), cell('Collaboration')],
    ] }],
};
const event = (name: string) => sourceEvent('zzz', name, link(name).url, '2026-12-01', '2026-12-21',
    { type: EventType.Activity, availability: EventAvailability.Limited });
const table = (heading: string, ...names: string[]) => ({ heading, headers: ['Name'], rows: names.map(name => [cell(name)]) });

it('imports active and upcoming ZZZ type listings once while preserving the main schedule', async () => {
    const sections = [{ heading: 'List of Event Types[]', text: '', links: [
        link('Flagship Event'), link('Flagship Event'), link('Puzzle Events'), link('Event Types'), link('Category:New Event'),
    ] }];
    const row = (name: string, start: string, end: string) => [cell(''), cell(name), cell(start), cell(end), cell('3.1')];
    const requests: string[] = [];
    const result = await enrichZzzEvents({ ...master, sections }, [event('Other')], [], async url => {
        requests.push(url);
        if (url.endsWith('History')) { return { ...master, tables: [table('Puzzle Events', 'Archive')] }; }
        return { ...master, url, tables: [{ heading: 'List', headers: ['Image', 'Name', 'Start', 'End', 'Version'], rows: [
            row('Other', 'December 1, 2026', 'December 30, 2026'),
            row('Old', 'December 1, 2026', 'December 19, 2026'),
            row('New', 'December 20, 2026', 'December 28, 2026'),
            ...(url.endsWith('Flagship_Event') ? [row('Future', 'January 1, 2027', 'January 8, 2027')] : []),
        ] }] };
    }, now, url => url.endsWith('Puzzle_Events'));
    expect(requests).toEqual(['Puzzle_Events', 'Event/History', 'Flagship_Event'].map(slug => wiki + slug));
    expect(result.events).toMatchObject([
        {name: 'Other', schedule: {endDate: '2026-12-21'}},
        {name: 'New', version: '3.1'},
        {name: 'Future', classification: {subType: 'Flagship'}},
    ]);
});

it('uses specific types before history and history before specialized categories', async () => {
    const parsed = extractEvents(master, 'Events', now, 'EN', 'zzz');
    expect(parsed.undated).toBe(0);
    expect(parsed.events.map(row => row.classification.subType)).toEqual(['Character Trial', globalThis.undefined, 'Collaboration']);
    const requests: string[] = [];
    const result = await enrichZzzEvents(master, parsed.events, [event('Partner'), event('Puzzle'), event('Unrelated')], async url => {
        requests.push(url);
        return { ...master, url, tables: url.endsWith('History') ?
            [table('Version 3.0', 'Unrelated'), table('Flagship Events[]', 'Other', 'The Final Callback', 'Archived')] :
            [table('List of Recommendation Events[]', 'Other', 'Puzzle')] };
    });
    expect(requests).toEqual([wiki + 'Event/History', wiki + 'Puzzle_Events']);
    expect(result.events.map(row => row.classification.subType)).toEqual(['Character Trial', 'Flagship', 'Collaboration', 'Puzzle']);
});

it('retains saved labels, ignores editor records and matches dated article URLs exactly', async () => {
    const saved = event('Gift/2026-12-01');
    saved.classification.subType = 'Reviewed';
    const editor = event('Edited');
    editor.source = 'editor';
    const result = await enrichZzzEvents(master, [], [editor, saved, event('Gift/2026-11-01')], async url => {
        if (!url.endsWith('History')) { throw new Error('unavailable'); }
        return { ...master, tables: [table('Check-In Events[]', 'Gift/2026-12-01', 'Edited')] };
    });
    expect(result.events).toEqual([]);
    expect(result.outcomes.map(item => item.status)).toEqual(['ok', 'failed']);
    expect(mergeEventDefinitions([saved], [event(saved.name)], 'zzz', now)[0].classification.subType).toBe('Reviewed');
});

it.each(['Deadly Assault', 'Shiyu Defense: Critical Node'])('retains one current %s rotation and its ID', name => {
    const earlier = event(name);
    const newer = sourceEvent('zzz', name, earlier.url + '/2026-12-15', '2026-12-15', '2026-12-29',
        {type: EventType.EndGame, availability: EventAvailability.Permanent});
    const merged = mergeEventDefinitions([earlier], [newer, earlier], 'zzz', now);
    expect(merged).toMatchObject([{id: earlier.id, schedule: { startDate: '2026-12-15', recurrence: 'custom' }}]);
});

it('keeps reviewed activities and skips retired ZZZ titles', () => {
    const titles = ['Angels Support Operation', 'Watch Your Step', 'Battle Trial: Tidal Wave', 'Shiyu Defense', 'Trails of the Hobbling Crow'];
    const merged = mergeEventDefinitions([], titles.map(name => event(name)), 'zzz', now);
    expect(merged.map(item => item.classification.subType)).toEqual(['Combat', 'Combat', 'Story']);
});

it('keeps the stored ID when a dated Annihilation Simulacrum deadline changes', () => {
    const previous = event('Annihilation Simulacrum');
    previous.url += '/2026-12-01';
    const updated = { ...previous, id: event('New').id, schedule: { ...previous.schedule, endDate: '2027-01-13' } };
    expect(mergeEventDefinitions([previous], [updated], 'zzz', now)).toMatchObject([
        {id: previous.id, schedule: {endDate: '2027-01-13'}},
    ]);
});

it.each(['Login', 'Character Trial', 'Web', 'Social Media', 'Battle Pass', 'Farming', 'Collaboration', 'Mail'])(
    'only clears expired unlinked parser records for %s', subType => {
        const item = event('Example');
        item.classification.subType = subType;
        const after = new Date('2026-12-22T05:00:00Z');
        expect(clearExpiredReviewedEvents('zzz', [item], [], after)).toEqual([]);
        expect(clearExpiredReviewedEvents('zzz', [item], [], now)).toEqual([item]);
        expect(clearExpiredReviewedEvents('zzz', [item], [item.id], after)).toEqual([item]);
        item.source = 'editor';
        expect(clearExpiredReviewedEvents('zzz', [item], [], after)).toEqual([item]);
    });

it('recovers current ZZZ events from version history without importing expired rows', async () => {
    const result = await enrichZzzEvents({...master, links: []}, [], [], async () => ({
        ...master, tables: [{heading: 'Version 3.4', headers: ['Image', 'Name', 'Start', 'End', 'Version'], rows: [
            [cell(''), cell('Operation Maximum Decibels'), cell('December 23, 2026'), cell('January 12, 2027'), cell('3.4')],
            [cell(''), cell('Expired'), cell('December 1, 2026'), cell('December 10, 2026'), cell('3.4')],
        ]}]
    }), new Date('2026-12-29T12:00:00Z'));
    expect(result.events).toMatchObject([{name: 'Operation Maximum Decibels', version: '3.4',
        url: wiki + 'Operation_Maximum_Decibels', schedule: {startDate: '2026-12-23', endDate: '2027-01-12'}}]);
});

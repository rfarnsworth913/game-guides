import { mergeEventDefinitions } from '@common/events/event-import';
﻿import { describe, expect, it, vi } from 'vitest';
import { EventAvailability, EventType } from '@lib/enums/event-types.enum';
import { sourceEvent } from './event-source';
import { extractEvents } from './extract';
import { enrichGenshinEvents, mapGenshinWishes } from './genshin-event-types';
import type { SourcePage } from './types';

const wiki = 'https://genshin-impact.fandom.com/wiki/';
const link = (text: string) => ({text, title:text, url:wiki + text.replaceAll(' ', '_')});
const cell = (text: string) => ({text, links:[link(text)]});
function page(...names: string[]): SourcePage {
    return {url:wiki+'Event', title:'Event', text:'', links:[],
        tables:[{heading:'Current', headers:['Event', 'Type(s)'], rows:names.map(name => [cell(name), cell('In-Game')])}]};
}
const event = (name: string) => sourceEvent('genshin', name, link(name).url, '2026-11-01', '2026-12-01',
    {type:EventType.Activity, availability:EventAvailability.Limited});

describe('Genshin event type index', () => {
    it('rolls started TBA deadlines forward until a confirmed deadline arrives', () => {
        const master = page();
        master.tables = [{heading:'Current', headers:['Event','Duration'], rows:[
            [cell('Open'), cell('November 04, 2026 – TBA')],
            [cell('Unknown'), cell('TBA')],
            [cell('Future'), cell('December 25, 2026 - TBA')],
        ]}];
        const parsed = extractEvents(master, 'Events', new Date('2026-12-18'), 'EN', 'genshin');
        expect(parsed.undated).toBe(0);
        expect(parsed.events).toHaveLength(1);
        expect(parsed.events[0].schedule).toMatchObject({endDate:'2026-12-25', estimatedEndDate:true});
        const later = extractEvents(master, 'Events', new Date('2026-12-19'), 'EN', 'genshin');
        const updated = mergeEventDefinitions(parsed.events, later.events, 'genshin');
        expect(updated).toHaveLength(1);
        expect(updated[0].schedule.endDate).toBe('2026-12-26');
        master.tables[0].rows[0][1] = cell('November 04, 2026 - December 30, 2026');
        const confirmed = extractEvents(master, 'Events', new Date('2026-12-20'), 'EN', 'genshin');
        const final = mergeEventDefinitions(updated, confirmed.events, 'genshin');
        expect(final.map(item => item.id)).toEqual([parsed.events[0].id]);
        expect(final[0].schedule.endDate).toBe('2026-12-30');
        expect(final[0].schedule.estimatedEndDate).toBeUndefined();
        expect(parsed.skipped?.map(item => item.reason)).toEqual(['Schedule not announced','Schedule not announced']);
    });
    it('distinguishes Wish types by run URL and does not import unrelated past banners', () => {
        const wishes = page();
        wishes.tables = [{heading:'Past', headers:['Type','Wishes'], rows:[
            [cell('Character\nEvent'), cell('Banner/2026-11-01')],
            [cell('Weapon\nEvent'), cell('Weapons')],
            [cell('Chronicled'), cell('Chronicles')],
            [cell('Character\nEvent'), cell('Absent')],
        ]}];
        const banners = ['Banner/2026-11-01', 'Weapons', 'Chronicles', 'Banner/2025-11-01'].map(name => {
            const banner = event(name);
            banner.classification.type = EventType.Banner;
            return banner;
        });
        const result = mapGenshinWishes(wishes, [banners[0]], banners);
        expect(result.map(item => item.classification.subType)).toEqual(['Character Wish','Weapon Wish','Chronicled Wish']);
    });
    it('reads distinct local list pages, respects reviewed mappings and backfills historical URLs', async () => {
        const master = page('Bonus', 'Adventure', 'Wishful Drops');
        master.tables[0].rows[1][1] = cell('In-Game, Kamera');
        const listLinks = [link('Login Event'), link('Login Event'), link('Mail Event'), {...link('Other'), url:'https://example.org/wiki/Other'}];
        master.sections = [{heading:'List of Event Types[]', text:'', links:[], listLinks}];
        const read = vi.fn(async (url:string) => url.endsWith('Mail_Event') ? page('Old Mail') : page('Bonus','Adventure','Wishful Drops','Unrelated'));
        const old = {...event('Old Mail'), name:'Different translation'};
        const result = await enrichGenshinEvents(master, [event('Bonus'),event('Adventure'),event('Wishful Drops')], [old], read);
        expect(read).toHaveBeenCalledTimes(2);
        expect(result.events.map(e => e.classification.subType)).toEqual(['Login','Kamera','Story','Mail']);
        expect(result.events[3].id).toBe(old.id);
        expect(old.classification.subType).toBeUndefined();
    });
    it('keeps ambiguous records unclassified and reports failed pages', async () => {
        const master = page('Bonus');
        master.sections = [{heading:'List of Event Types', text:'', links:[link('Login Event'),link('Mail Event'),link('Trial Event')]}];
        const result = await enrichGenshinEvents(master, [event('Bonus')], [], async url => {
            if (url.endsWith('Trial_Event')) {throw new Error('unavailable');}
            return page('Bonus');
        });
        expect(result.events[0].classification.subType).toBeUndefined();
        expect(result.outcomes.at(-1)).toMatchObject({status:'failed', error:'unavailable'});
    });
});

import { expect, it } from 'vitest';
import { clearExpiredReviewedEvents } from '@common/events/event-import';
import { readSilverPalace } from './silver-palace';

const now = new Date('2026-12-19T12:00Z');
const page = (text: string) => ({ text, url: 'https://tooltip.gg/silver-palace/calendar/', title: '', links: [], tables: [] });

it('uses the released version and ignores permanent calendar entries', () => {
    expect(readSilverPalace('Version', page('Version 1.0\nStarts\nDec 14, 2026'), now).version?.releaseDate).toBe('2026-12-14');
    const calendar = page('Opening Sign In\nuntil Jan 24\nVersion Calendar\nLimited-Time Events\nDec 14\nOpening Sign In\nPermanent Gameplay\nDec 14\nOther');
    const events = readSilverPalace('Events', calendar, now).events!.events;
    expect(events).toHaveLength(1);
    expect(events[0].schedule.endDate).toBe('2027-01-24');
});

it('cross-checks tracker banners, skips estimates and protects linked banners after expiry', () => {
    const calendar = page('Version Calendar\nLimited-Time Repertoire\nDec 14 · Cinderella\nFirst\nJan 4 · Red Rose\nSecond');
    const tracker = page('First\nDec 14, 11:00 AM – Jan 4, 11:59 AM GMT+8\nSecond\nJan 4, 12:00 PM – Jan 25, 5:59 AM GMT+8 (end estimated)');
    const result = readSilverPalace('Banners', tracker, now, calendar).events!;
    expect(result.skipped?.[0].title).toBe('Second');
    expect(result.events).toHaveLength(1);
    const banner = result.events[0];
    expect(banner.schedule.endDate).toBe('2027-01-04T03:59:00.000Z');
    const later = new Date('2027-01-05');
    expect(clearExpiredReviewedEvents('silver-palace', [banner], [], later)).toEqual([]);
    expect(clearExpiredReviewedEvents('silver-palace', [banner], [banner.id], later)).toEqual([banner]);
});

it('classifies Starlight Gleaning as Skin Gacha', () => {
    const calendar = page('Version Calendar\nLimited-Time Events\nDec 14\nStarlight Gleaning');
    const tracker = page('Starlight Gleaning\nDec 14, 11:00 AM – Jan 25, 5:59 AM GMT+8');
    const result = readSilverPalace('Banners', tracker, now, calendar);
    expect(result.events?.events[0].classification).toMatchObject({ type: 'activity', subType: 'Skin Gacha' });
});

it('keeps distinct Brainstorm phases across New Year', () => {
    const guide = page('Brainstorm: the dates\nPhase 1\nDecember 14 to January 10\nPhase 2\nJanuary 11 to January 24');
    const events = readSilverPalace('Brainstorm', guide, now).events!.events;
    expect(events.map(event => event.schedule.startDate)).toEqual(['2026-12-14', '2027-01-11']);
    expect(events[0].id).not.toBe(events[1].id);
});

it('stops at the Brainstorm calendar note while reporting missing phase dates', () => {
    const listing = 'Brainstorm: the dates\nTidal Effect\nFebruary 8 to February 18\n';
    const result = readSilverPalace('Brainstorm',page(listing+'Days of the official calendar, in UTC+8.\n\nKeep going'),now);
    expect(result.events?.undated).toBe(0);
    expect(result.events?.events).toHaveLength(1);
    expect(readSilverPalace('Brainstorm',page(listing+'Phase 5\nTBA'),now).events?.undated).toBe(1);
});

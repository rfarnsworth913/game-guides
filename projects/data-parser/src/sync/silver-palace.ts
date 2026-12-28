import { EventAvailability, EventType } from '@lib/enums/event-types.enum';
import { sourceEvent } from './event-source';
import type { SourcePage } from './types';
import type { EventExtraction } from './extract';

const game = 'silver-palace';
const lines = (page: SourcePage) => page.text.replace(/[\u2060\u200b]/g, '').replace(/\u00a0/g, ' ').split(/\r?\n/).map(line => line.trim());

// Dates without a year belong to the nearest calendar cycle. Anchor ranges to their start.
function day(value: string, anchor: Date): string {
    const year = anchor.getUTCFullYear();
    const choices = [year - 1, year, year + 1].map(y => new Date(value + ', ' + y + ' 00:00 UTC'))
        .filter(date => date.getUTCDate() === Number(value.split(' ')[1]));
    const closest = choices.sort((a, b) => Math.abs(+a - +anchor) - Math.abs(+b - +anchor))[0];
    if (!closest) { throw new Error('Invalid Silver Palace date ' + value); }
    return closest.toISOString().slice(0, 10);
}

function calendarEntries(page: SourcePage) {
    const entries = new Map<string, { category: string; start: string }>();
    let category = '';
    const rows = lines(page);
    const index = rows.indexOf('Version Calendar');
    if (index < 0) { throw new Error('Silver Palace calendar missing.'); }
    for (let i = index + 1; i < rows.length; i++) {
        const row = rows[i];
        if (row === 'Permanent Gameplay') { break; }
        if (/^(Limited-Time Repertoire|Limited-Time Monologue|Limited-Time Events)$/.test(row)) { category = row; }
        else if (category && /^([A-Z][a-z]{2} \d{1,2})( · .+)?$/.test(row)) {
            entries.set(rows[++i], { category, start: row.split(' · ')[0] });
        } else { category = ''; }
    }
    return entries;
}

export function readSilverPalace(id: string, page: SourcePage, now: Date, calendar?: SourcePage) {
    const rows = lines(page);
    const month = rows.find(row => /^[A-Z][a-z]+ 20\d{2}$/.test(row));
    const anchor = id === 'Banners' && month ? new Date('1 ' + month + ' 00:00 UTC') : now;
    const events: EventExtraction = { events: [], recognizedTables: 0, undated: 0, skipped: [] };
    const limited = EventAvailability.Limited;
    if (id === 'Version') {
        const index = rows.indexOf('Starts');
        const title = rows[index - 1];
        const release = new Date(rows[index + 1] + ' 00:00 UTC');
        if (!/^Version \d+(\.\d+)+$/.test(title) || !Number.isFinite(+release) || +release > +now + 8 * 3600000) {
            throw new Error('No released Silver Palace version found.');
        }
        return { version: { title, releaseDate: release.toISOString().slice(0, 10), url: page.url }, versionPage: page, events: null };
    }
    if (id === 'Events') {
        const entries = calendarEntries(page);
        events.recognizedTables = Number(entries.size > 0);
        for (const [name, entry] of entries) {
            if (entry.category !== 'Limited-Time Events') { continue; }
            const until = rows[rows.indexOf(name) + 1]?.match(/^until ([A-Z][a-z]{2} \d{1,2})$/);
            if (!until) {
                if (!/^until /i.test(rows[rows.indexOf(name) + 1])) {
                    events.skipped!.push({ title: name, period: entry.start, reason: 'No confirmed end date on calendar' });
                }
                continue;
            } // Tracker supplies timed ranges separately.
            const start = day(entry.start, now);
            const end = day(until[1], new Date(start));
            if (end < start) { events.undated++; continue; }
            events.events.push(sourceEvent(game, name, page.url, start, end, {
                type: EventType.Activity, availability: limited, subType: /sign[ -]in/i.test(name) ? 'Login' : ''
            }));
        }
        return { version: null, events, eventPage: page };
    }
    if (id === 'Banners') {
        if (!calendar) { throw new Error('Missing Silver Palace calendar for event classification.'); }
        const entries = calendarEntries(calendar);
        for (const [i, period] of rows.entries()) {
            const title = rows[i - 1];
            if (!title || /^(Version |Code )/.test(title) || !period.includes(' – ')) { continue; }
            const entry = entries.get(title);
            if (!entry || /estimated/i.test(period)) {
                events.skipped!.push({ title, period, reason: entry ? 'Estimated deadline' : 'Unknown calendar category' });
                continue;
            }
            const range = period.match(/^(\w+ \d+), (\d+:\d+ [AP]M) – (\w+ \d+), (\d+:\d+ [AP]M) GMT\+8$/);
            if (!range) { events.undated++; continue; }
            const start = new Date(day(range[1], anchor) + ' ' + range[2] + ' GMT+0800');
            const end = new Date(day(range[3], start) + ' ' + range[4] + ' GMT+0800');
            if (!(end > start)) { events.undated++; continue; }
            const banner = entry.category !== 'Limited-Time Events';
            events.events.push(sourceEvent(game, title, page.url, start.toISOString(), end.toISOString(), {
                type: banner ? EventType.Banner : EventType.Activity, availability: limited,
                subType: banner ? entry.category.replace('Limited-Time ', '') : ''
            }));
        }
        events.recognizedTables = Number(events.events.length > 0);
    }
    if (id === 'Brainstorm') {
        const index = rows.lastIndexOf('Brainstorm: the dates');
        for (let i = index + 1; i > 0 && rows[i]; i += 2) {
            if (/^Days of the official calendar\b/i.test(rows[i])) {break;}
            const range = rows[i + 1]?.match(/^(\w+ \d+) to (\w+ \d+)$/);
            if (!range) { events.undated++; break; }
            const start = day(range[1], now);
            const end = day(range[2], new Date(start));
            if (end < start) { events.undated++; continue; }
            events.events.push(sourceEvent(game, 'Brainstorm: ' + rows[i], page.url, start, end, {
                type: EventType.EndGame, availability: limited, subType: 'Brainstorm'
            }));
        }
        events.recognizedTables = Number(events.events.length > 0);
    }
    return { version: null, events };
}

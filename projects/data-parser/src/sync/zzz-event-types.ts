import { zzzNeedsSubtype, zzzSubtype } from '@common/events/zzz-classification';
import { EventRecurrence } from '@lib/enums/event-types.enum';
import type { Event } from '@lib/types/events.type';
import type { SourceOutcome, SourcePage } from './types';
import { extractEvents } from './extract';
import { label, zzzSourceSubtype } from './zzz-source-subtype';

const wiki = 'https://zenless-zone-zero.fandom.com/wiki/';
const topics = new Map([
    ['Arcade_Event', 'Arcade'],
    ['Collaboration_Event', 'Collaboration'],
    ['Combat_Bangboo_Certification_Event', 'Combat Bangboo Certification'],
    ['Daily_Exchange_Event', 'Daily Exchange'],
    ['Enigma_of_the_Labyrinth_Events', 'Enigma of the Labyrinth'],
    ['Fan_Art_Event', 'Fan Art'],
    ['Photography_Event', 'Photography'],
    ['Pre-Registration_Event', 'Pre-Registration'],
    ['Puzzle_Events', 'Puzzle'],
    ['Recommendation_Event', 'Recommendation'],
    ['Special_Visitor_Event', 'Special Visitor'],
    ['TV_Schedule', 'TV Schedule'],
    ['Virtual_Battle_Event', 'Virtual Battle'],
]);

function article(url: string): string {
    if (!url.startsWith(wiki)) { return ''; }
    try {
        const key = decodeURIComponent(new URL(url).pathname.slice(6)).replaceAll(' ', '_');
        return /^(?:Special|Category|File|Image|Template):/i.test(key) ? '' : key;
    } catch { return ''; }
}

type Index = Map<string, Set<string>>;

function indexPage(page: SourcePage, index: Index, topic?: string): number {
    let count = 0;
    for (const table of page.tables) {
        const column = table.headers.findIndex(header => /^(Event(?: Name)?|Name)$/i.test(header.trim()));
        if (column < 0) { continue; }
        const type = table.headers.findIndex(header => /^Type(?:\(s\)|s)?$/i.test(header));
        // Version tables list unrelated events together. Only index the named groups.
        const category = topic ?? (/ Events(?:\[\])?$/i.test(table.heading) ? label(table.heading) : '');
        if (!category && type < 0) { continue; }
        for (const row of table.rows) {
            const subtype = category || zzzSourceSubtype(row[type]?.text ?? '');
            if (!subtype) { continue; }
            for (const link of row[column]?.links ?? []) {
                const key = article(link.url);
                if (!key) { continue; }
                const labels = index.get(key) ?? new Set<string>();
                if (!labels.has(subtype)) { count++; }
                labels.add(subtype);
                index.set(key, labels);
            }
        }
    }
    return count;
}

function extractTopic(page: SourcePage, now: Date) {
    // ZZZ type pages use Image / Name / Start / End / Version.
    const tables = page.tables.flatMap(table => {
        const column = table.headers.findIndex(header => /^(Event(?: Name)?|Name)$/i.test(header.trim()));
        if (column < 0) { return []; }
        const headers = table.headers.map((header, index) => index === column ? 'Event' :
            /^start$/i.test(header.trim()) ? 'Start Date' : header);
        const linked = table.rows.map(row => row[column]?.links.some(link => article(link.url)));
        return [{ ...table, headers, rows: table.rows.filter((_, i) => linked[i]),
            periods: table.periods?.filter((_, i) => linked[i]) }];
    });
    return extractEvents({ ...page, tables }, 'Events', now, 'EN', 'zzz');
}

export async function enrichZzzEvents(master: SourcePage, incoming: Event[], stored: readonly Event[], read: (url: string) => Promise<SourcePage>,
    now = new Date(), queued?: (url: string) => boolean) {
    const direct: Index = new Map(), history: Index = new Map(), specialized: Index = new Map();
    const outcomes: SourceOutcome[] = [];
    indexPage(master, direct);
    const section = master.sections?.find(item => /^List of Event Types/i.test(item.heading));
    const slugs = new Set(['Event/History']);
    for (const link of section?.links ?? master.links) {
        const key = article(link.url);
        if (topics.has(key) || (section && /^[^/:#?]+$/i.test(key) && !/^Event(?:_Types)?$/i.test(key))) {
            slugs.add(key);
        }
    }
    const combined = [...incoming];
    const known = new Set(incoming.map(event => article(event.url)));
    const fallback: Event[] = [];
    const ordered = [...slugs];
    if (queued) { ordered.sort((a, b) => Number(queued(wiki + b)) - Number(queued(wiki + a))); }
    for (const slug of ordered) {
        const url = wiki + slug;
        const topic = slug === 'Event/History' ? globalThis.undefined : topics.get(slug) ?? slug.replaceAll('_', ' ').replace(/ Events?$/i, '');
        const id = 'Event types: ' + (topic ?? 'History');
        try {
            const page = await read(url);
            const count = indexPage(page, topic ? specialized : history, topic ? label(topic) || globalThis.undefined : globalThis.undefined);
            // Only dated version listings can supply missing events. Category lists still provide subtype evidence.
            const parsed = extractTopic(topic ? page : {
                ...page, tables: page.tables.filter(table => /^Version \d/i.test(table.heading.trim()))
            }, now);
            if (!count && !parsed?.recognizedTables) { throw new Error('No linked event rows recognized.'); }
            for (const event of parsed?.events ?? []) {
                const key = article(event.url);
                if (!key || key === slug || known.has(key)) { continue; }
                if (!topic) { fallback.push(event); continue; }
                known.add(key);
                combined.push(event);
            }
            outcomes.push({ id, url, count, status: 'ok', skipped: parsed?.skipped });
        } catch (error) {
            outcomes.push({ id, url, count: 0, status: 'failed', error: String(error) });
        }
    }
    // Prefer the master and type pages regardless of retry order.
    for (const event of fallback) {
        const key = article(event.url);
        if (known.has(key)) { continue; }
        known.add(key);
        combined.push(event);
    }
    function enrich(event: Event): Event {
        if (event.source !== 'parser') { return event; }
        const key = article(event.url);
        const matches = direct.get(key) ?? history.get(key) ?? specialized.get(key);
        const subType = zzzSubtype(event.name) ?? (matches?.size === 1 ? [...matches][0] : globalThis.undefined);
        return subType ? { ...event, classification: { ...event.classification, subType } } : event;
    }
    const events = combined.map(enrich);
    // Only enrich known historical occurrences. Never import the entire archive.
    for (const event of stored) {
        if (event.schedule.recurrence !== EventRecurrence.None || known.has(article(event.url)) ||
            !zzzNeedsSubtype(event.classification.subType)) { continue; }
        const updated = enrich(event);
        if (updated !== event) { events.push(updated); }
    }
    return { events, outcomes };
}

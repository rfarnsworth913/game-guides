import { zzzNeedsSubtype, zzzSubtype } from '@common/events/zzz-classification';
import { EventRecurrence } from '@lib/enums/event-types.enum';
import type { Event } from '@lib/types/events.type';
import type { SourceOutcome, SourcePage } from './types';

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

function label(value: string): string {
    const text = value.replace(/\[\]$/, '').trim().replace(/ Events?$/i, '');
    if (zzzNeedsSubtype(text)) { return ''; }
    if (/^Check-In$/i.test(text)) { return 'Login'; }
    if (/^Audition Stage$/i.test(text)) { return 'Character Trial'; }
    return text;
}

export function zzzSourceSubtype(value: string): string | undefined {
    const labels = new Set(value.split(/[,;\n]/).map(label).filter(Boolean));
    return labels.size === 1 ? [...labels][0] : globalThis.undefined;
}

type Index = Map<string, Set<string>>;

function indexPage(page: SourcePage, index: Index, topic?: string): number {
    let count = 0;
    for (const table of page.tables) {
        const column = table.headers.findIndex(header => /^(Event|Name)$/i.test(header));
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

export async function enrichZzzEvents(master: SourcePage, incoming: Event[], stored: readonly Event[], read: (url: string) => Promise<SourcePage>) {
    const direct: Index = new Map(), history: Index = new Map(), specialized: Index = new Map();
    const outcomes: SourceOutcome[] = [];
    indexPage(master, direct);
    const links = master.sections?.find(section => section.heading.startsWith('List of Event Types'))?.links ?? master.links;
    const slugs = new Set(['Event/History', ...links.map(link => article(link.url)).filter(key => topics.has(key))]);
    for (const slug of slugs) {
        const url = wiki + slug;
        const topic = topics.get(slug);
        const id = 'Event types: ' + (topic ?? 'History');
        try {
            const page = await read(url);
            const count = indexPage(page, topic ? specialized : history, topic);
            if (!count) { throw new Error('No linked event rows recognized.'); }
            outcomes.push({ id, url, count, status: 'ok' });
        } catch (error) {
            outcomes.push({ id, url, count: 0, status: 'failed', error: String(error) });
        }
    }
    function enrich(event: Event): Event {
        if (event.source !== 'parser') { return event; }
        const key = article(event.url);
        const matches = direct.get(key) ?? history.get(key) ?? specialized.get(key);
        const subType = zzzSubtype(event.name) ?? (matches?.size === 1 ? [...matches][0] : globalThis.undefined);
        return subType ? { ...event, classification: { ...event.classification, subType } } : event;
    }
    const events = incoming.map(enrich);
    // Only enrich known historical occurrences. Never import the entire archive.
    const current = new Set(incoming.map(event => article(event.url)));
    for (const event of stored) {
        if (event.schedule.recurrence !== EventRecurrence.None || current.has(article(event.url)) ||
            !zzzNeedsSubtype(event.classification.subType)) { continue; }
        const updated = enrich(event);
        if (updated !== event) { events.push(updated); }
    }
    return { events, outcomes };
}

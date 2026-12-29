import { EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import type { Event } from '@lib/types/events.type';
import { wuwaNeedsSubtype, wuwaSubtype } from '@common/events/wuwa-classification';
import type { SourceOutcome, SourcePage } from './types';

const wiki = 'https://wutheringwaves.wiki.gg/wiki/';
const categories = new Map([
    ['Collaboration_Events', 'Collaboration'],
    ['Fanart_Events', 'Fanart'],
    ['Login_Events', 'Login'],
    ['Redemption_Code_Events', 'Redemption Code'],
    ['Submission_Events', 'Submission'],
    ['Trial_Events', 'Character Trial'],
    ['Web_Events', 'Web'],
    ['Pioneer_Podcast', 'Battle Pass'],
]);

// Keep the rotation suffix, as separate runs can share a title.
function article(url: string): string {
    if (!url.startsWith(wiki)) { return ''; }
    try {
        const slug = decodeURIComponent(new URL(url).pathname.slice('/wiki/'.length)).replaceAll(' ', '_');
        return /^(?:File|Image|Category|Special|Template):/i.test(slug) ? '' : slug;
    } catch { return ''; }
}

export function conveneSubtype(kind: string): string | undefined {
    return kind.trim().match(/^(?:Featured )?((?:Resonator|Weapon) Convene)$/)?.[1];
}

type Index = Map<string, Set<string>>;

function indexRows(page: SourcePage, index: Index, category?: string): number {
    let count = 0;
    for (const table of page.tables) {
        // Pioneer Podcast also lists weapons in a separate Name table.
        const podcast = category === 'Battle Pass' && table.headers.includes('Start') && table.headers.includes('End');
        const column = podcast ? table.headers.indexOf('Name') :
            table.headers.findIndex(header => category ? /^Event(?: Name)?$/i.test(header) : /^Convenes$/i.test(header));
        if (column < 0) { continue; }
        const type = table.headers.indexOf('Type');
        for (const row of table.rows) {
            const label = category ?? conveneSubtype(row[type]?.text ?? '');
            if (!label) { continue; }
            for (const link of row[column]?.links ?? []) {
                const key = article(link.url);
                if (!key) { continue; }
                const labels = index.get(key) ?? new Set<string>();
                if (!labels.has(label)) { count++; }
                labels.add(label);
                index.set(key, labels);
            }
        }
    }
    return count;
}

function match(event: Event, index: Index): Event {
    if (event.source !== 'parser' || !wuwaNeedsSubtype(event.classification.subType, event.name)) { return event; }
    const labels = index.get(article(event.url));
    const subType = wuwaSubtype(event.name) ?? (labels?.size === 1 ? [...labels][0] : globalThis.undefined);
    return subType ? { ...event, classification: { ...event.classification, subType } } : event;
}

function backfill(stored: readonly Event[], incoming: Event[], index: Index, banners: boolean): Event[] {
    const ids = new Set(incoming.map(event => event.id));
    return stored.flatMap(event => {
        if (event.schedule.recurrence !== EventRecurrence.None || ids.has(event.id) || (event.classification.type === EventType.Banner) !== banners) { return []; }
        const updated = match(event, index);
        return updated === event ? [] : [updated];
    });
}

export function mapStoredConvenes(page: SourcePage, stored: readonly Event[], incoming: Event[]): Event[] {
    const index: Index = new Map();
    indexRows(page, index);
    return backfill(stored, incoming, index, true);
}

export async function enrichWuwaEvents(master: SourcePage, incoming: Event[], stored: readonly Event[], read: (url: string) => Promise<SourcePage>) {
    const index: Index = new Map();
    const outcomes: SourceOutcome[] = [];
    const links = master.sections?.find(section => section.heading === 'List of Event Types')?.links ?? master.links;
    const pages = new Set(links.map(link => article(link.url)).filter(key => categories.has(key)));
    if (!pages.size) {
        outcomes.push({ id: 'Event types', url: master.url, status: 'failed', count: 0, error: 'No Wuthering Waves category links recognized.' });
    }
    for (const slug of pages) {
        const url = wiki + slug;
        const subtype = categories.get(slug)!;
        const id = 'Event types: ' + subtype;
        try {
            const page = await read(url);
            const count = indexRows(page, index, subtype);
            if (!count) { throw new Error('No linked event rows recognized.'); }
            outcomes.push({ id, url, count, status: 'ok' });
        } catch (error) {
            outcomes.push({ id, url, count: 0, status: 'failed', error: String(error) });
        }
    }
    const events = incoming.map(event => match(event, index));
    events.push(...backfill(stored, incoming, index, false));
    return { events, outcomes };
}

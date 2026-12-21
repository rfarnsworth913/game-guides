import { EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import type { Event } from '@lib/types/events.type';
import { classifyGameEvent } from '@common/events/event-classification';
import type { SourceOutcome, SourcePage } from './types';

const wiki = 'https://genshin-impact.fandom.com/wiki/';
const normalize = (value: string) => value.replaceAll('_', ' ').replace(/\s+/g, ' ').trim().toLowerCase();
function article(url: string): string {
    if (!url.startsWith(wiki)) {return '';}
    try {
        const path = decodeURIComponent(new URL(url).pathname.slice('/wiki/'.length));
        return /^(?:File|Image|Category|Special|Template):/i.test(path) ? '' : normalize(path);
    } catch {return '';}
}

function label(value: string): string {
    const type = value.trim().replace(/ Event$/i, '');
    if (/^Character(?: Event)? Wish(?:-\d+)?$/i.test(type)) {return 'Character Wish';}
    if (/^Weapon(?: Event)? Wish$/i.test(type)) {return 'Weapon Wish';}
    return type;
}

type Index = Map<string, Set<string>>;
function add(index: Index, key: string, type: string): void {
    if (!key || !type) {return;}
    const types = index.get(key) ?? new Set<string>();
    types.add(type);
    index.set(key, types);
}

// Direct type labels take priority over membership in overlapping wiki categories.
function select(types?: Set<string>): string | undefined {
    const specific = [...types ?? []].filter(type => !/^(In-Game|Indefinite|Permanent)$/i.test(type));
    const primary = specific.filter(type => !/^(Anniversary|Web|Celebration)$/i.test(type));
    if (primary.length === 1) {return primary[0];}
    return specific.length === 1 ? specific[0] : globalThis.undefined;
}

/** Read the type on the same row as the banner. Past runs only enrich existing records. */
export function mapGenshinWishes(page: SourcePage, incoming: Event[], stored: readonly Event[]): Event[] {
    const wishes: Index = new Map();
    for (const table of page.tables) {
        const column = table.headers.findIndex(header => /^wishes$/i.test(header));
        const type = table.headers.findIndex(header => /^type$/i.test(header));
        if (column < 0 || type < 0) {continue;}
        for (const row of table.rows) {
            const kind = row[type]?.text.trim().replace(/\s+/g, ' ').replace(/ Event$/i, '');
            if (!kind) {continue;}
            for (const link of row[column]?.links ?? []) {
                add(wishes, article(link.url), / Wish$/i.test(kind) ? kind : kind + ' Wish');
            }
        }
    }
    const ids = new Set(incoming.map(event => event.id));
    const previous = stored.filter(event => event.source === 'parser' && event.classification.type === EventType.Banner &&
        event.schedule.recurrence === EventRecurrence.None && !ids.has(event.id) && !event.classification.subType &&
        select(wishes.get(article(event.url))));
    return [...incoming, ...previous].map(event => {
        const subType = select(wishes.get(article(event.url)));
        return subType ? {...event, classification: {...event.classification, subType}} : event;
    });
}

export async function enrichGenshinEvents(master: SourcePage, incoming: Event[], stored: Event[], read: (url: string) => Promise<SourcePage>) {
    const outcomes: SourceOutcome[] = [];
    const direct: Index = new Map();
    const categories: Index = new Map();
    const titles: Index = new Map();
    for (const table of master.tables) {
        const name = table.headers.findIndex(header => /^event(?: name)?$/i.test(header));
        const type = table.headers.findIndex(header => /^type(?:s|\(s\))?$/i.test(header));
        if (name < 0 || type < 0) {continue;}
        for (const row of table.rows) {
            const key = row[name]?.links.map(link => article(link.url)).find(Boolean);
            if (!key) {continue;}
            for (const part of row[type]?.text.split(/[,\n]/) ?? []) {add(direct, key, label(part));}
        }
    }
    const section = master.sections?.find(item => item.anchor === 'List_of_Event_Types' || /^List of Event Types\b/i.test(item.heading));
    const sources = new Map((section?.listLinks ?? section?.links ?? [])
        .filter(link => article(link.url) && /^https:\/\/genshin-impact\.fandom\.com\/wiki\/[^/?#:]+$/.test(link.url) && article(link.url) !== 'event types')
        .map(link => [link.url, label(link.text || link.title)]));
    if (!sources.size && master.url.startsWith(wiki)) {
        outcomes.push({id:'Event types', url:master.url, count:0, status:'failed', error:'List of Event Types was not found.'});
    }
    for (const [url, type] of sources) {
        const id = 'Event type: ' + type;
        try {
            const page = await read(url);
            const keys = new Set<string>();
            for (const group of page.sections ?? []) {
                if (!/^(?:20\d{2}\b|List of .*Events\b)/i.test(group.heading)) {continue;}
                for (const link of group.listLinks ?? []) {
                    const key = article(link.url);
                    if (!key || link.url.includes('#')) {continue;}
                    keys.add(key);
                    add(categories, key, type);
                    add(titles, normalize(link.text), type);
                }
            }
            for (const table of page.tables) {
                const eventList = /^List of .*Events\b/i.test(table.heading)
                    || table.headers.some(header => /^(duration|start|start date|period)$/i.test(header));
                const column = table.headers.findIndex(header => /^event(?: name)?$/i.test(header) || (eventList && /^name$/i.test(header)));
                if (column < 0) {continue;}
                for (const row of table.rows) {
                    const cell = row[column];
                    const key = cell?.links.map(link => article(link.url)).find(Boolean);
                    if (!key) {continue;}
                    keys.add(key);
                    add(categories, key, type);
                    add(titles, normalize(cell.text), type);
                }
            }
            outcomes.push({id, url, count:keys.size, status:'ok'});
        } catch (error) {
            outcomes.push({id, url, count:0, status:'failed', error:error instanceof Error ? error.message : String(error)});
        }
    }

    function classify(event: Event): Event {
        const key = article(event.url);
        const inferred = select(direct.get(key)) ?? select(key ? categories.get(key) : titles.get(normalize(event.name)));
        const base = inferred ? {...event.classification, subType:inferred} : event.classification;
        const classification = classifyGameEvent('genshin', event.name, base);
        return classification.subType === event.classification.subType ? event : {...event, classification};
    }
    const events = incoming.map(classify);
    const ids = new Set(events.map(event => event.id));
    for (const event of stored) {
        if (ids.has(event.id) || event.source !== 'parser' || event.schedule.recurrence !== EventRecurrence.None ||
            (event.classification.subType && !/^(temporary|web|tcg)$/i.test(event.classification.subType))) {continue;}
        const mapped = classify(event);
        if (mapped !== event) {events.push(mapped);}
    }
    return {events, outcomes};
}

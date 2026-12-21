import { classifyGameEvent } from '@common/events/event-classification';
import { eventBoundary } from '@common/events/event-dates';
import { EventAvailability, EventRecurrence } from '@lib/enums/event-types.enum';
import type { Event } from '@lib/types/events.type';
import type { SourcePage, SourceOutcome } from './types';

const wikiArticle = (value: string): boolean => {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' && url.hostname === 'endfield.wiki.gg' && url.pathname.startsWith('/wiki/') &&
            !/^\/wiki\/(?:File|Category|Special|Template|Image):/i.test(url.pathname);
    } catch { return false; }
};
const address = (value: string): string => value.split('#')[0];
const sameArticle = (requested: string, resolved: string): boolean => {
    if (address(requested) === address(resolved)) { return true; }
    // The wiki redirects short season names to their activity-prefixed article.
    // Accept only this explicit alias pattern, never an unrelated or external redirect.
    if (!wikiArticle(resolved)) { return false; }
    const shortName = decodeURIComponent(new URL(requested).pathname).slice('/wiki/'.length);
    const fullName = decodeURIComponent(new URL(resolved).pathname).slice('/wiki/'.length);
    return /^Season_of_/i.test(shortName) && fullName === `Echoes_of_War:_${shortName}`;
};

async function patchNumber(page: SourcePage, read: (url: string) => Promise<SourcePage>, versions?: SourcePage): Promise<string | undefined> {
    const field = page.infobox?.find(item => /^version:?$/i.test(item.label.trim()));
    if (!field) { return globalThis.undefined; }
    const explicit = field.value.trim().match(/^(?:Version\s+)?(\d+(?:\.\d+)+)$/i)?.[1];
    if (explicit) { return explicit; }
    for (const table of versions?.tables ?? []) {
        if (!/version/i.test(table.heading) && !table.headers.some(header => /version/i.test(header))) { continue; }
        for (const row of table.rows) {
            const matches = row.some(cell => cell.text.trim() === field.value.trim() || cell.links.some(link =>
                field.links?.some(reference => wikiArticle(reference.url) && address(reference.url) === address(link.url))));
            if (!matches) { continue; }
            const number = row.map(cell => cell.text.trim()).find(value => /^\d+(?:\.\d+)+$/.test(value));
            if (number) { return number; }
        }
    }
    const reference = field.links?.find(link => wikiArticle(link.url) && address(link.url) !== address(page.url));
    if (reference) {
        const url = address(reference.url);
        const patch = await read(url);
        if (address(patch.url) !== url || /just a moment|access denied|verify.*human/i.test(patch.title)) { throw new Error('Unexpected or blocked version detail page.'); }
        // Endfield's live version index names releases; the release article supplies this number.
        const number = patch.infobox?.find(item => /^version number:?$/i.test(item.label.trim()))?.value.trim();
        if (number && /^\d+(?:\.\d+)+$/.test(number)) { return number; }
    }
    return globalThis.undefined;
}

/** Parse only explicit server-local timestamps with a published UTC offset. */
export function endfieldDuration(text: string, utcOffset?: number): { startDate: string; endDate: string | null } | undefined {
    const stamp = '(20\\d{2}[/-]\\d{1,2}[/-]\\d{1,2}\\s+\\d{1,2}:\\d{2}(?::\\d{2})?)';
    const ranges = new RegExp(`${stamp}\\s*(?:–|—|−|-|~|to)\\s*${stamp}\\s*\\(UTC\\s*([+-]\\d{1,2})(?::(\\d{2}))?\\)`, 'gi');
    const permanent = new RegExp(`${stamp}\\s*\\(UTC\\s*([+-]\\d{1,2})\\)\\s*[-\\u2013\\u2014]\\s*Remains available thereafter`, 'i');
    const open = text.match(permanent);
    if (open && (utcOffset === globalThis.undefined || Number(open[2]) * 60 === utcOffset)) {
        const [year, month, day, hour, minute, second = 0] = open[1].split(/\D+/).map(Number);
        const date = new Date(Date.UTC(year, month - 1, day, hour, minute, second));
        if (date.getUTCMonth() === month - 1 && date.getUTCDate() === day && hour < 24 && minute < 60 && second < 60) {
            return { startDate: new Date(date.getTime() - Number(open[2]) * 3600000).toISOString(), endDate: null };
        }
    }
    for (const match of text.replace(/−/g, '-').matchAll(ranges)) {
        const offset = Number(match[3]) * 60 + Math.sign(Number(match[3])) * Number(match[4] ?? 0);
        if (utcOffset !== globalThis.undefined && offset !== utcOffset) { continue; }
        const timestamps = match.slice(1, 3).map(value => {
            const parts = value.split(/\D+/).map(Number);
            const [year, month, day, hour, minute, second = 0] = parts;
            const local = new Date(Date.UTC(year, month - 1, day, hour, minute, second));
            if (local.getUTCFullYear() !== year || local.getUTCMonth() !== month - 1 || local.getUTCDate() !== day || hour > 23 || minute > 59 || second > 59) { return null; }
            return new Date(local.getTime() - offset * 60_000).toISOString();
        });
        if (timestamps[0] && timestamps[1] && timestamps[1] > timestamps[0]) { return { startDate: timestamps[0], endDate: timestamps[1] }; }
    }
    return globalThis.undefined;
}

export function detailDuration(page: SourcePage, utcOffset: number) {
    const fields = page.infobox ?? [];
    const global = fields.find(field => /^(?:global|all servers?|worldwide)\b/i.test(field.label.trim()));
    const americas = fields.find(field => /\bAmericas?\b/i.test(field.label));
    const text = page.infoboxText || fields.map(item => item.label + '\n' + item.value).join('\n');
    const sections = text.split(/\b(Global|All Servers?|Worldwide|Americas?(?:\s*\/\s*Europe)?|Asia|Europe|China)\s*(?:Servers?)?\b/i);
    const section = (pattern: RegExp) => {
        const index = sections.findIndex((value, i) => i % 2 === 1 && pattern.test(value));
        return index < 0 ? '' : sections[index + 1];
    };
    return endfieldDuration(global?.value ?? '') ?? endfieldDuration(section(/^(global|all|worldwide)/i)) ??
        endfieldDuration(sections[0], 0) ??
        endfieldDuration(americas?.value ?? '') ?? endfieldDuration(section(/^America/i)) ?? endfieldDuration(text, utcOffset);
}

export async function missingEventDates(url: string, read: (url: string) => Promise<SourcePage>, offset: number) {
    if (!wikiArticle(url)) {return globalThis.undefined;}
    const page = await read(address(url));
    if (!wikiArticle(page.url) || !sameArticle(url, page.url)) {return globalThis.undefined;}
    const range = detailDuration(page, offset);
    return range && [range.startDate.slice(0, 10), range.endDate?.slice(0, 10) ?? null] as [string, string | null];
}

export function completePastEvent(event: Event, now: Date): boolean {
    const start = eventBoundary(event.schedule.startDate);
    const end = eventBoundary(event.schedule.endDate, true);
    return !!start && !!end && start <= end && end < now && event.schedule.recurrence === EventRecurrence.None &&
        !!event.url && !!event.classification.subType?.trim() && !!event.banner?.trim() &&
        !!event.version && event.version !== '0';
}

/** Resolve missing links only from unique dated listings, never navigation links or ambiguous reruns. */
export function durationCandidates(stored: Event[], listing?: SourcePage, now = new Date()): Event[] {
    const rows = listing?.tables.filter(table => /^event$/i.test(table.headers[0]) && table.heading !== 'Version')
        .flatMap(table => table.rows) ?? [];
    return stored.flatMap(event => {
        if (completePastEvent(event, now)) {return [];}
        if (event.schedule.recurrence !== EventRecurrence.None || event.classification.availability !== EventAvailability.Limited ||
            ![event.schedule.startDate, event.schedule.endDate].every(value => !value || /^\d{4}-\d{2}-\d{2}$/.test(String(value)))) {return [];}
        const matches = rows.filter(row => row[0]?.text.trim() === event.name.trim());
        if (event.url) {
            const occurrences = matches.filter(row => row[0].links.some(link => link.url === event.url));
            return wikiArticle(event.url) && occurrences.length <= 1 ? [event] : [];
        }
        if (matches.length !== 1 || stored.some(other => other.id !== event.id && other.name === event.name)) {return [];}
        const [cell, period] = matches[0];
        const dates = period?.text.match(/20\d\d-\d\d-\d\d/g);
        const urls = new Set(cell.links.filter(link => wikiArticle(link.url)).map(link => address(link.url)));
        const [url] = urls;
        if (urls.size !== 1 || dates?.length !== 2 || stored.some(other => other.url === url)) {return [];}
        return [{...event, url, schedule: {...event.schedule, startDate: event.schedule.startDate ?? dates[0],
            endDate: event.schedule.endDate ?? dates[1]}}];
    });
}

/** Enrich dynamic Endfield events only. Failed details remain visible in reports but are not written. */
export async function enrichEndfieldEvents(events: readonly Event[], read: (url: string) => Promise<SourcePage>, utcOffset: number, versions?: SourcePage, backfill = new Set<string>()): Promise<{
    events: Event[]; outcomes: SourceOutcome[]; failedIds: Set<string>;
}> {
    const cache = new Map<string, Promise<SourcePage>>();
    const cachedRead = (url: string): Promise<SourcePage> => {
        let pending = cache.get(url);
        if (!pending) { pending = read(url); cache.set(url, pending); }
        return pending;
    };
    const output: Event[] = [], outcomes: SourceOutcome[] = [], failedIds = new Set<string>();
    for (const event of events) {
        if (event.schedule.recurrence !== EventRecurrence.None || !wikiArticle(event.url)) { output.push(event); continue; }
        const url = address(event.url);
        try {
            const page = await cachedRead(url);
            if (!wikiArticle(page.url) || !sameArticle(url, page.url) || /just a moment|access denied|verify.*human/i.test(page.title)) { throw new Error('Unexpected or blocked event detail page.'); }
            const confirmed = detailDuration(page, utcOffset);
            const schedule = confirmed ?? (event.schedule.estimatedEndDate
                ? { startDate: String(event.schedule.startDate), endDate: String(event.schedule.endDate) } : globalThis.undefined);
            if (!schedule) { throw new Error('No valid infobox duration for the configured server UTC offset.'); }
            const originalStart = new Date(event.schedule.startDate ?? '').getTime();
            const originalEnd = new Date(event.schedule.endDate ?? '').getTime() + 86_400_000;
            if (Date.parse(schedule.startDate) > originalEnd || (schedule.endDate && Date.parse(schedule.endDate) < originalStart)) { throw new Error('Infobox duration does not match the listed event occurrence.'); }
            const updated = { ...event.schedule, ...schedule };
            if (confirmed) {delete updated.estimatedEndDate;}
            const classification = { ...event.classification };
            if (schedule.endDate === null) {classification.availability = EventAvailability.Permanent;}
            if (backfill.has(event.id)) {
                output.push({ ...event, classification, schedule: updated });
                outcomes.push({ id: `Event duration: ${event.name}`, url, status: 'ok', count: 1 });
                continue;
            }
            const subType = page.infobox?.find(item => /^type:?$/i.test(item.label.trim()))?.value.replace(/\[\d+\]/g, '').replace(/\s+/g, ' ').trim();
            if (!subType || subType.length > 160) { throw new Error('Event infobox Type is missing or invalid.'); }
            const version = await patchNumber(page, cachedRead, versions);
            if (!version) { throw new Error('Event infobox Version could not be resolved to a patch number.'); }
            const banner = page.infoboxImages?.find(image => /^https?:\/\//i.test(image.url))?.url;
            output.push({ ...event, version, classification: classifyGameEvent('endfield', event.name, { ...classification, subType }),
                schedule: updated, ...(banner ? { banner } : {}) });
            outcomes.push({ id: `Event details: ${event.name}`, url, status: 'ok', count: 1 });
        } catch (error) {
            output.push(event); failedIds.add(event.id);
            outcomes.push({ id: `Event details: ${event.name}`, url, status: 'failed', count: 0,
                error: error instanceof Error ? error.message : String(error) });
        }
    }
    return { events: output, outcomes, failedIds };
}

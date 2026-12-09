import { classifyGameEvent } from '@common/events/event-classification';
import { EventRecurrence } from '@lib/enums/event-types.enum';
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
export function endfieldDuration(text: string, utcOffset: number): { startDate: string; endDate: string } | undefined {
    const stamp = '(20\\d{2}[/-]\\d{1,2}[/-]\\d{1,2}\\s+\\d{1,2}:\\d{2}(?::\\d{2})?)';
    const ranges = new RegExp(`${stamp}\\s*(?:–|—|−|-|~|to)\\s*${stamp}\\s*\\(UTC\\s*([+-]\\d{1,2})(?::(\\d{2}))?\\)`, 'gi');
    for (const match of text.replace(/−/g, '-').matchAll(ranges)) {
        const offset = Number(match[3]) * 60 + Math.sign(Number(match[3])) * Number(match[4] ?? 0);
        if (offset !== utcOffset) { continue; }
        const timestamps = match.slice(1, 3).map(value => {
            const parts = value.split(/\D+/).map(Number);
            const [year, month, day, hour, minute, second = 0] = parts;
            const local = new Date(Date.UTC(year, month - 1, day, hour, minute, second));
            if (local.getUTCFullYear() !== year || local.getUTCMonth() !== month - 1 || local.getUTCDate() !== day || hour > 23 || minute > 59 || second > 59) { return null; }
            return new Date(local.getTime() - offset * 60_000).toISOString();
        });
        if (timestamps[0] && timestamps[1] && timestamps[1] >= timestamps[0]) { return { startDate: timestamps[0], endDate: timestamps[1] }; }
    }
    return globalThis.undefined;
}

/** Enrich dynamic Endfield events only. Failed details remain visible in reports but are not written. */
export async function enrichEndfieldEvents(events: readonly Event[], read: (url: string) => Promise<SourcePage>, utcOffset: number, versions?: SourcePage): Promise<{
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
            const subType = page.infobox?.find(item => /^type:?$/i.test(item.label.trim()))?.value.replace(/\[\d+\]/g, '').replace(/\s+/g, ' ').trim();
            if (!subType || subType.length > 160) { throw new Error('Event infobox Type is missing or invalid.'); }
            const version = await patchNumber(page, cachedRead, versions);
            if (!version) { throw new Error('Event infobox Version could not be resolved to a patch number.'); }
            const schedule = endfieldDuration(page.infoboxText ?? page.infobox?.map(item => `${item.label}\n${item.value}`).join('\n') ?? '', utcOffset);
            if (!schedule) { throw new Error('No valid infobox duration for the configured server UTC offset.'); }
            const originalStart = new Date(event.schedule.startDate ?? '').getTime();
            const originalEnd = new Date(event.schedule.endDate ?? '').getTime() + 86_400_000;
            if (Date.parse(schedule.startDate) > originalEnd || Date.parse(schedule.endDate) < originalStart) { throw new Error('Infobox duration does not match the listed event occurrence.'); }
            const banner = page.infoboxImages?.find(image => /^https?:\/\//i.test(image.url))?.url;
            output.push({ ...event, version, classification: classifyGameEvent('endfield', event.name, { ...event.classification, subType }),
                schedule: { ...event.schedule, ...schedule }, ...(banner ? { banner } : {}) });
            outcomes.push({ id: `Event details: ${event.name}`, url, status: 'ok', count: 1 });
        } catch (error) {
            output.push(event); failedIds.add(event.id);
            outcomes.push({ id: `Event details: ${event.name}`, url, status: 'failed', count: 0,
                error: error instanceof Error ? error.message : String(error) });
        }
    }
    return { events: output, outcomes, failedIds };
}

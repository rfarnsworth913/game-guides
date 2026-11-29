import { decodeEntries } from '../documents/game-document';
import { readGameContent } from '../documents/game-configuration-document';

type RecordValue = Record<string, unknown>;

/** Consolidate proven ZZZ Final Callback aliases within the same dated occurrence. */
export function reconcileFinalCallbacks(document: RecordValue) {
    const original = (readGameContent(document, 'events') ?? []) as RecordValue[];
    const aliases: Record<string, string> = {};
    const removed = new Set<RecordValue>();
    const replacements = new Map<RecordValue, RecordValue>();
    const title = 'The Final Callback';
    const candidates = original.filter(event => {
        const name = String(event['name'] ?? event['title']);
        const url = String(event['wikiUrl'] ?? event['url']);
        return /^The Final Callback(?: 20\d{2}-\d{2}-\d{2})?$/.test(name) && /^https:\/\/zenless-zone-zero\.fandom\.com\/wiki\/The_Final_Callback(?:\/20\d{2}-\d{2}-\d{2})?$/.test(url)
            || /^File:Event The Final Callback .*\.pngThe Final Callback$/.test(name) && /^https:\/\/zenless-zone-zero\.fandom\.com\/wiki\/Special:Upload\?wpDestFile=Event_The_Final_Callback_20\d{2}-\d{2}-\d{2}\.png$/.test(url);
    });
    for (const date of new Set(candidates.map(event => JSON.stringify([event['startDate'], event['endDate']])))) {
        const cycle = candidates.filter(event => JSON.stringify([event['startDate'], event['endDate']]) === date);
        if (cycle.length < 2 || !cycle[0]['startDate'] || !cycle[0]['endDate']) {continue;}
        const editable = cycle.filter(event => event['kind'] === 'events');
        if (editable.length > 1) {throw new Error('Multiple editable Final Callback definitions require manual review.');}
        const canonical = cycle.find(event => (event['name'] ?? event['title']) === title);
        if (!canonical) {throw new Error('Canonical Final Callback definition missing.');}
        const keep = editable[0] ?? canonical;
        const identity = (event: RecordValue) => decodeEntries({ events: [event] }, 'zzz').find(entry => entry.kind === 'events')?.id;
        const keepId = identity(keep);
        if (!keepId) {throw new Error('Final Callback identity could not be resolved.');}
        for (const event of cycle) {
            if (event === keep) {continue;}
            const id = identity(event);
            if (!id) {throw new Error('Final Callback alias could not be resolved.');}
            if (id !== keepId) {aliases[id] = keepId;}
            removed.add(event);
        }
        // Keep the editable identity/artwork/objectives if present, but use the real article.
        replacements.set(keep, keep['kind'] === 'events'
            ? { ...keep, name: title, wikiUrl: canonical['wikiUrl'] ?? canonical['url'] }
            : { ...keep, title, url: canonical['url'] ?? canonical['wikiUrl'] });
    }
    const events = original.filter(event => !removed.has(event)).map(event => replacements.get(event) ?? event);
    // Guard against accidental identity changes in raw parser records.
    if (Object.values(aliases).some(id => !decodeEntries({ events }, 'zzz').some(entry => entry.id === id))) {
        throw new Error('Surviving Final Callback identity changed.');
    }
    return { events, aliases, removed: removed.size };
}

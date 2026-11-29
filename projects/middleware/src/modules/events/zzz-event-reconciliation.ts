import { decodeEntries } from '../documents/game-document';
import { readGameContent } from '../documents/game-configuration-document';

type RecordValue = Record<string, unknown>;
const name = (event: RecordValue): string => {
    const value = event['name'] ?? event['title'];
    return typeof value === 'string' ? value : '';
};
const cleanName = (value: string) => value.replace(/^File:[\s\S]*?\.(?:png|webp|jpe?g|gif|svg)\s*/i, '').trim();
const identity = (event: RecordValue) => decodeEntries({ events: [event] }, 'zzz').find(entry => entry.kind === 'events')?.id;

/** Only combine malformed thumbnail aliases with exactly matching names, dates and types. */
export function reconcileZzzEvents(document: RecordValue) {
    const original = (readGameContent(document, 'events') ?? []) as RecordValue[];
    const aliases: Record<string, string> = {};
    const removed = new Set<RecordValue>();
    const replacements = new Map<RecordValue, RecordValue>();
    let renamed = 0;
    const key = (event: RecordValue) => JSON.stringify([cleanName(name(event)), event['startDate'], event['endDate'], event['eventType']]);
    const malformed = original.filter(event => name(event).startsWith('File:') && cleanName(name(event)) && cleanName(name(event)) !== name(event));
    for (const groupKey of new Set(malformed.map(key))) {
        const cycle = original.filter(event => key(event) === groupKey);
        if (!cycle[0]['startDate'] || !cycle[0]['endDate']) {throw new Error('Undated malformed ZZZ event requires manual review.');}
        const editable = cycle.filter(event => event['kind'] === 'events');
        if (editable.length > 1) {throw new Error('Multiple editable ZZZ event definitions require manual review.');}
        const canonical = cycle.find(event => name(event) === cleanName(name(event)));
        const keep = editable[0] ?? canonical ?? cycle[0];
        const keepId = identity(keep);
        if (!keepId) {throw new Error('ZZZ event identity could not be resolved.');}
        for (const event of cycle) {
            if (event === keep) {continue;}
            const id = identity(event);
            if (!id) {throw new Error('ZZZ event alias could not be resolved.');}
            if (id !== keepId) {aliases[id] = keepId;}
            removed.add(event);
        }
        const title = cleanName(name(keep));
        if (title !== name(keep)) {renamed++;}
        if (keep['kind'] === 'events') {
            replacements.set(keep, { ...keep, name: title, ...(canonical ? { wikiUrl: canonical['wikiUrl'] ?? canonical['url'] } : {}) });
        } else if (title !== name(keep)) {
            // Renaming raw records changes their generated ID. Promote the decoded
            // record so existing links and earned progress keep the original ID.
            const decoded = decodeEntries({ events: [keep] }, 'zzz').find(entry => entry.id === keepId)!;
            replacements.set(keep, { ...keep, ...decoded, name: title, id: keepId, kind: 'events' });
        }
    }
    const events = original.filter(event => !removed.has(event)).map(event => replacements.get(event) ?? event);
    const savedIds = new Set(decodeEntries({ events }, 'zzz').map(entry => entry.id));
    if (Object.values(aliases).some(id => !savedIds.has(id))) {throw new Error('Surviving ZZZ event identity changed.');}
    return { events, aliases, removed: removed.size, renamed };
}

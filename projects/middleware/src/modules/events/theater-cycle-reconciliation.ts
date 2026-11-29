import { EVENT_SCHEDULES } from '@lib/constants/event-schedules.constants';
import type { PlayerState } from '@lib/types/workspace.type';
import { decodeEntries } from '../documents/game-document';
import { flatGameDocument, readGameContent } from '../documents/game-configuration-document';

type RecordValue = Record<string, unknown>;

/** Reconcile only proven monthly Theater duplicates; keep editable guide content and its ID. */
export function reconcileTheaterCycles(document: RecordValue) {
    const original = (readGameContent(document, 'events') ?? []) as RecordValue[];
    const decoded = decodeEntries(flatGameDocument(document), 'genshin').filter(entry => entry.kind === 'events');
    const aliases: Record<string, string> = {};
    const removed = new Set<RecordValue>();
    const replacements = new Map<RecordValue, RecordValue>();
    const starts = new Set(original.filter(event => (event['title'] ?? event['name']) === 'Imaginarium Theater').map(event => String(event['startDate'])));
    for (const start of starts) {
        if (!/^\d{4}-\d{2}-01$/.test(start)) {continue;}
        const date = new Date(start + 'T00:00:00Z');
        if (!Number.isFinite(date.getTime())) {continue;}
        const next = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1)).toISOString().slice(0, 10);
        const end = new Date(Date.parse(next) - 86_400_000).toISOString().slice(0, 10);
        const cycle = original.filter(event => (event['title'] ?? event['name']) === 'Imaginarium Theater' && event['startDate'] === start && [end, next].includes(String(event['endDate'])) && event['eventType'] === 'end-game');
        if (cycle.length < 2) {continue;}
        const editable = cycle.filter(event => event['kind'] === 'events');
        if (editable.length > 1) {throw new Error('Multiple editable Theater definitions require manual review.');}
        const keep = editable[0] ?? cycle.find(event => event['endDate'] === end)!;
        if (!keep) {throw new Error('No canonical Theater cycle found.');}
        const members = decoded.filter(entry => entry.name === 'Imaginarium Theater' && entry.startDate === start && [end, next].includes(entry.endDate ?? ''));
        const keepId = typeof keep['id'] === 'string' ? keep['id'] : members.find(entry => entry.endDate === end)?.id;
        if (!keepId) {throw new Error('Theater identity could not be resolved.');}
        for (const member of members) {if (member.id !== keepId) {aliases[member.id] = keepId;}}
        for (const event of cycle) {if (event !== keep) {removed.add(event);}}
        replacements.set(keep, { ...keep, endDate: end, eventSchedule: EVENT_SCHEDULES['genshin'] });
    }
    return { events: original.filter(event => !removed.has(event)).map(event => replacements.get(event) ?? event), aliases, removed: removed.size };
}

/** References can be nested in guide placements, requirements and related-content lists. */
export function rewriteEventReferences(value: unknown, aliases: Record<string, string>): unknown {
    if (typeof value === 'string') {return aliases[value] ?? value;}
    if (Array.isArray(value)) {return value.map(item => rewriteEventReferences(item, aliases));}
    if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
        return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, rewriteEventReferences(item, aliases)]));
    }
    return value;
}

/** Keep alias history as well as combining earned progress into the surviving record. */
export function reconcileEventProgress(state: Record<string, PlayerState>, aliases: Record<string, string>, game: string): Record<string, PlayerState> {
    const result = { ...state };
    for (const [oldId, id] of Object.entries(aliases)) {
        const old = result[game + '/' + oldId];
        if (!old) {continue;}
        const current = result[game + '/' + id];
        result[game + '/' + id] = { ...old, ...current,
            completed: old.completed || !!current?.completed,
            quantity: Math.max(old.quantity, current?.quantity ?? 0), target: Math.max(old.target, current?.target ?? 0),
            ...(old.storyRowCompletion || current?.storyRowCompletion ? { storyRowCompletion: Object.fromEntries([...new Set([...Object.keys(old.storyRowCompletion ?? {}), ...Object.keys(current?.storyRowCompletion ?? {})])].map(key => [key, !!old.storyRowCompletion?.[key] || !!current?.storyRowCompletion?.[key]])) } : {}),
        };
    }
    return result;
}

export function reconcileTheaterProgress(state: Record<string, PlayerState>, aliases: Record<string, string>): Record<string, PlayerState> {
    return reconcileEventProgress(state, aliases, 'genshin');
}

import type { Entry, PlayerState } from '@lib/types/workspace.type';
import type { ContentTarget } from '@lib/types/content-reference.type';
import { currentEventState, eventCycle } from '@common/events/event-definition';
import { setEventCompletion, sharedEventState } from '@common/events/event-progress';
import { chainRelationships } from './content-relationships';
import { storyCompletionKey, storyTemplateFor } from './story-guide';
import { groupHeaderTask, manualGroupHeader, storyTemplateProgress, untrackedStoryRow } from './story-group-progress';

type States = Record<string, PlayerState>;
type Slot = { entry: Entry; key: string; row?: string };

function slot(entry: Entry, child?: ContentTarget['child']): Slot {
    const key = entry.game + '/' + entry.id;
    if (!child) {return { entry, key };}
    const template = storyTemplateFor(entry);
    const group = template?.groups?.find(item => item.mainQuest?.id === child.id);
    const row = child.kind === 'row' ? template?.rows.find(item => item.id === child.id)
        : group && manualGroupHeader(group) && groupHeaderTask(group);
    const id = row && template && !untrackedStoryRow(row, template) && storyCompletionKey(entry, row);
    if (!id) {throw new Error('Shared completion requires a trackable row or manual quest header.');}
    return { entry, key, row: id };
}

function bindings(entries: readonly Entry[]) {
    const links = [];
    const graphs = new Map<string, ReturnType<typeof chainRelationships>>();
    for (const entry of entries) {
        if (entry.kind !== 'story' || entry.eventId || entry.characterId) {continue;}
        for (const group of storyTemplateFor(entry)?.groups ?? []) {
            if (!group.chainRequirements?.some(item => item.relationship === 'sharedCompletion')) {continue;}
            const game = entry.game;
            const graph = graphs.get(game) ?? chainRelationships(entries, game);
            graphs.set(game, graph);
            const child = group.mainQuest ? { kind: 'mainQuest' as const, id: group.mainQuest.id } : globalThis.undefined;
            const target = graph.owner({ game, id: entry.id, kind: entry.kind, child });
            const owner = entries.find(item => item.game === game && item.id === target.id)!;
            if (!target.child && !['events', 'achievements'].includes(owner.kind)) {
                throw new Error('Choose an individual quest, event or achievement. A whole story has derived progress.');
            }
            const source = slot(entry);
            if (manualGroupHeader(group)) {
                const task = groupHeaderTask(group);
                const row = task && storyCompletionKey(entry, task);
                if (!row) {throw new Error('The shared header has no active completion key.');}
                source.row = row;
            } else if (child || group.trackHeaderCompletion || storyTemplateFor(entry)?.rows.length) {
                throw new Error('Enable manual header completion to share this quest.');
            }
            links.push({ source, destination: slot(owner, target.child) });
        }
    }
    return links;
}

function done(state: PlayerState | undefined, row?: string) {
    return row ? state?.storyRowCompletion?.[row] === true : state?.completed === true;
}

/** Overlay the owner's state without modifying the persisted player snapshot. */
export function projectSharedProgress(entries: Entry[]): Entry[] {
    const projected = new Map<Entry, Entry>();
    for (const { source, destination } of bindings(entries)) {
        const completed = done(currentEventState(destination.entry.eventDefinition, destination.entry), destination.row);
        const entry = projected.get(source.entry) ?? source.entry;
        projected.set(source.entry, source.row
            ? { ...entry, storyRowCompletion: { ...entry.storyRowCompletion, [source.row]: completed } }
            : { ...entry, completed });
    }
    if (!projected.size) {return entries;}
    return entries.map(entry => {
        const view = projected.get(entry);
        if (!view) {return entry;}
        if (view.storyRowCompletion !== entry.storyRowCompletion) {
            const { progression } = storyTemplateProgress(view);
            view.completed = progression.total > 0 && progression.completed === progression.total;
        }
        return view;
    });
}

/** Route only completion intent. Never copy the source's quantities, history or other player fields to the owner. */
export function routeSharedProgress(entries: readonly Entry[], previous: States, changes: States, displayed?: readonly Entry[]) {
    const writes = new Map<string, boolean>();
    const links = bindings(entries);
    const pending = [];
    for (const { source, destination } of links) {
        const update = changes[source.key];
        if (!update || (source.row && !Object.hasOwn(update.storyRowCompletion ?? {}, source.row))) {continue;}
        const definition = destination.entry.eventDefinition;
        if (definition && update.eventCycle && update.eventCycle !== eventCycle(definition)) {
            throw new Error('Event cycle changed. Reload before retrying.');
        }
        const prior = previous[source.key];
        const before = displayed?.find(item => item.game === source.entry.game && item.id === source.entry.id);
        const value = done(update, source.row);
        const unchangedHistory = source.row && prior?.storyRowCompletion?.[source.row] === value;
        if (displayed ? before && value !== done(before, source.row) : !unchangedHistory) {
            pending.push({ destination, value });
        }
        const rows = { ...update.storyRowCompletion };
        if (source.row) {
            Reflect.deleteProperty(rows, source.row);
            if (Object.hasOwn(prior?.storyRowCompletion ?? {}, source.row)) {rows[source.row] = prior!.storyRowCompletion![source.row];}
        }
        const restored = { ...update, completed: prior?.completed ?? false };
        if (Object.keys(rows).length || prior?.storyRowCompletion) {restored.storyRowCompletion = rows;}
        else {delete restored.storyRowCompletion;}
        const history = prior?.storyRowCompletion ?? {};
        if (Object.keys(rows).length === Object.keys(history).length && Object.keys(rows).every(id => rows[id] === history[id])) {Reflect.deleteProperty(changes, source.key);}
        else {changes[source.key] = restored;}
    }
    for (const { destination: { entry, key, row }, value } of pending) {
        const token = JSON.stringify([key, row]);
        const direct = changes[key];
        if ((writes.has(token) && writes.get(token) !== value) ||
            (direct && (!row || Object.hasOwn(direct.storyRowCompletion ?? {}, row)) && done(direct, row) !== value &&
                (!displayed || done(direct, row) !== done(previous[key], row)))) {
            throw new Error('Conflicting updates to shared completion.');
        }
        writes.set(token, value);
        const base = currentEventState(entry.eventDefinition, direct ?? previous[key]) ??
            { completed: false, quantity: 0, target: entry.target };
        if (row) {
            const state = { ...base, storyRowCompletion: { ...base.storyRowCompletion, [row]: value } };
            changes[key] = entry.kind === 'events' ? sharedEventState(entry, state) : state;
        } else if (entry.kind === 'events') {
            const cycle = entry.eventDefinition && eventCycle(entry.eventDefinition);
            if (cycle && direct?.eventCycle && direct.eventCycle !== cycle) {throw new Error('Event cycle changed. Reload before retrying.');}
            changes[key] = setEventCompletion(entry, value, base);
        } else {
            changes[key] = { ...base, completed: value };
        }
    }
}

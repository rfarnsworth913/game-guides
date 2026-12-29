import { StoryRequirementType } from '@lib/enums/story-tracking.enum';
import type { ContentReference, ContentTarget } from '@lib/types/content-reference.type';
import type { Entry } from '@lib/types/workspace.type';
import type { ChainRequirement } from '@lib/types/story-group.type';
import { currentEventState } from '@common/events/event-definition';
import { contentResolver, contentTargetId } from './content-reference';
import { storyRowDone, storyTemplateFor, validChainRequirements } from './story-guide';
import { storyGroupProgress } from './story-group-progress';

export type ContentEdge = { source: ContentTarget; reference: ContentReference };

export function chainReference(item: ChainRequirement, target: ContentTarget): ContentReference {
    if (item.relationship === 'quantity') {
        if (target.kind !== 'inventory' || target.child || !item.amount) {throw new Error('Select an inventory item and enter a positive quantity.');}
        return { relationship: 'quantity', target: { game: target.game, id: target.id, kind: 'inventory' }, amount: item.amount };
    }
    return { relationship: item.relationship ?? (item.type === StoryRequirementType.Prerequisite ? 'prerequisite' : 'reference'), target };
}

/** Build once per game snapshot. Only explicit dependencies affect completion. */
export function contentRelationships(entries: readonly Entry[], game: string, edges: readonly ContentEdge[] = [], resolve = contentResolver(entries, game)) {
    const records = new Map(entries.filter(entry => entry.game === game).map(entry => [entry.id, entry]));
    const redirects = new Map<string, ContentTarget>();
    const dependencies = new Map<string, ContentReference[]>();

    function requireTarget(target: ContentTarget) {
        const result = resolve(target);
        if (result.status !== 'resolved') {throw new Error('Invalid content target');}
        return result.target;
    }

    function validate(reference: ContentReference) {
        const target = requireTarget(reference.target);
        if (reference.relationship === 'quantity' && (target.kind !== 'inventory' || target.child ||
            !Number.isSafeInteger(reference.amount) || reference.amount <= 0)) {
            throw new Error('Expected a positive inventory quantity');
        }
        return target;
    }

    for (const { source, reference } of edges) {
        const key = contentTargetId(requireTarget(source));
        const target = validate(reference);
        if (reference.relationship === 'sharedCompletion') {
            if (redirects.has(key)) {throw new Error('Multiple completion owners');}
            redirects.set(key, target);
        } else if (reference.relationship !== 'reference') {
            const list = dependencies.get(key) ?? [];
            list.push(reference);
            dependencies.set(key, list);
        }
    }

    function owner(input: ContentTarget): ContentTarget {
        let target = requireTarget(input);
        const seen = new Set<string>();
        while (true) {
            const key = contentTargetId(target);
            if (seen.has(key)) {throw new Error('Circular completion ownership');}
            seen.add(key);
            const eventId = records.get(target.id)?.eventId;
            const next = redirects.get(key);
            if (eventId) {
                if (next) {throw new Error('Multiple completion owners');}
                target = requireTarget({ ...target, kind: 'events', id: eventId });
            } else if (next) {target = next;}
            else {return target;}
        }
    }

    // Collapse completion aliases before checking prerequisites. Weekly event pairs
    // retain their existing synchronized writes and are never dependency edges.
    const graph = new Map<string, Set<string>>();
    for (const { source, reference } of edges) {
        if (reference.relationship === 'reference') {continue;}
        const key = contentTargetId(owner(source));
        if (reference.relationship !== 'prerequisite') {continue;}
        const children = graph.get(key) ?? new Set<string>();
        children.add(contentTargetId(owner(reference.target)));
        graph.set(key, children);
    }
    const active = new Set<string>();
    const checked = new Set<string>();
    function visit(key: string) {
        if (active.has(key)) {throw new Error('Circular prerequisite');}
        if (checked.has(key)) {return;}
        active.add(key);
        for (const child of graph.get(key) ?? []) {visit(child);}
        active.delete(key);
        checked.add(key);
    }
    for (const key of graph.keys()) {visit(key);}

    function satisfied(reference: ContentReference): boolean {
        const target = validate(reference);
        if (reference.relationship === 'reference') {return true;}
        if (reference.relationship === 'quantity') {
            return records.get(target.id)!.quantity >= reference.amount;
        }
        const { id, child } = owner(target);
        const entry = records.get(id)!;
        const state = currentEventState(entry.eventDefinition, entry);
        if (state !== entry) {return false;}
        if (!child) {return entry.completed;}
        const template = storyTemplateFor(entry);
        if (!template) {return false;}
        if (child.kind === 'row') {
            const row = template.rows.find(item => item.id === child.id);
            return !!row && storyRowDone(entry, row);
        }
        const group = template.groups?.find(item => item.mainQuest?.id === child.id);
        if (!group) {return false;}
        const rows = template.rows.filter(row => row.groupId === group.id);
        const { progression } = storyGroupProgress(entry, { ...group, rows }, template);
        return progression.total > 0 && progression.completed === progression.total;
    }

    function available(source: ContentTarget, operator: 'allOf' | 'anyOf' = 'allOf') {
        const list = dependencies.get(contentTargetId(requireTarget(source))) ?? [];
        return !list.length || (operator === 'anyOf' ? list.some(satisfied) : list.every(satisfied));
    }
    // Partial views can include a story placement without its event.
    function prerequisiteMet(target: ContentTarget) {
        const eventId = records.get(target.id)?.eventId;
        if (eventId && resolve({ ...target, kind: 'events', id: eventId }).status !== 'resolved') {return false;}
        return satisfied({ relationship: 'prerequisite', target });
    }
    return { resolve, owner, satisfied, available, prerequisiteMet };
}

/** Existing plain links remain readable even if their historical target has gone away. */
export function chainRelationships(entries: readonly Entry[], game: string) {
    const resolve = contentResolver(entries, game);
    const edges: ContentEdge[] = [];
    for (const entry of entries) {
        if (entry.game !== game || entry.eventId || entry.characterId) {continue;}
        for (const group of storyTemplateFor(entry)?.groups ?? []) {
            if (!validChainRequirements(group.chainRequirements)) {throw new Error('Invalid quest chain requirement.');}
            for (const item of group.chainRequirements ?? []) {
                if (!item.relationship) {continue;}
                const result = resolve(item.targetId ?? '');
                if (result.status !== 'resolved') {throw new Error(`Select a valid linked target for "${item.text}".`);}
                const source: ContentTarget = { game, kind: entry.kind, id: entry.id };
                if (group.mainQuest) {source.child = { kind: 'mainQuest', id: group.mainQuest.id };}
                edges.push({ source, reference: chainReference(item, result.target) });
            }
        }
    }
    return contentRelationships(entries, game, edges, resolve);
}

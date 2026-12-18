import { EntityType, generateId } from '@common/workspace/entity-id';
import type { StoryChecklist, StoryChecklistEntry } from '@lib/types/story-checklist.type';
import type { PatchOverview, StoryTableRow } from '@lib/types/story-template.type';

export function checklistReference(value?: string): string | null {
    try { const url = new URL(value ?? ''); return ['http:', 'https:'].includes(url.protocol) ? url.href : null; }
    catch { return null; }
}

const safeId = (value: unknown): value is string => typeof value === 'string' && /^[a-zA-Z0-9:_-]{1,150}$/.test(value)
    && !['__proto__', 'constructor', 'prototype'].includes(value);

export function isValidStoryChecklists(value: unknown): value is StoryChecklist[] | undefined {
    if (value === globalThis.undefined) { return true; }
    return Array.isArray(value) && value.length <= 100 && value.every((section: StoryChecklist) => !!section && typeof section === 'object'
        && Object.keys(section).every(key => ['id', 'template', 'title', 'icon', 'columns', 'collapsible', 'showCount', 'showPercentage', 'includeInParentProgress', 'entries'].includes(key))
        && safeId(section.id) && section.template === 'checklist-grid' && typeof section.title === 'string' && !!section.title.trim() && section.title.length <= 300
        && (section.icon === globalThis.undefined || typeof section.icon === 'string' && section.icon.length <= 2048)
        && (section.columns === globalThis.undefined || [1, 2, 3].includes(section.columns))
        && ['collapsible', 'showCount', 'showPercentage', 'includeInParentProgress'].every(key => !Object.hasOwn(section, key) || typeof Reflect.get(section, key) === 'boolean')
        && Array.isArray(section.entries) && section.entries.length <= 1000 && section.entries.every(item => !!item && typeof item === 'object'
            && Object.keys(item).every(key => ['id', 'title', 'notes', 'referenceUrl', 'missable'].includes(key))
            && safeId(item.id) && typeof item.title === 'string' && !!item.title.trim() && item.title.length <= 1000
            && (item.notes === globalThis.undefined || typeof item.notes === 'string' && item.notes.length <= 4000)
            && (item.referenceUrl === globalThis.undefined || typeof item.referenceUrl === 'string' && item.referenceUrl.length <= 2048 && !!checklistReference(item.referenceUrl))
            && (item.missable === globalThis.undefined || typeof item.missable === 'boolean')));
}

/** The existing row progress API accepts these projections; they are never persisted as shared rows. */
export function checklistTask(item: StoryChecklistEntry, parent: StoryTableRow): StoryTableRow {
    return { id: item.id, content: item.title, contentType: '', patch: '', notes: item.notes ?? '',
        ...(parent.context ? { context: parent.context } : {}) };
}

export function checklistParentRows(data?: PatchOverview, includeInactive = false): StoryTableRow[] {
    return [...data?.rows ?? [], ...(data?.groups ?? []).flatMap(group => [group.mainQuest,
        ...(includeInactive || group.trackHeaderCompletion ? [group.headerTask] : []),
        ...(includeInactive || group.trackHeaderCompletion && group.routesEnabled ? (group.routes ?? [])
            .filter(route => includeInactive || route.trackHeaderCompletion).map(route => route.headerTask) : [])]
        .filter((row): row is StoryTableRow => !!row))];
}

export function rowChecklistTasks(rows: StoryTableRow[], includedOnly = false): StoryTableRow[] {
    return rows.flatMap(parent => (parent.checklists ?? []).filter(section => !includedOnly || section.includeInParentProgress)
        .flatMap(section => section.entries.map(item => checklistTask(item, parent))));
}

export const checklistTasks = (data?: PatchOverview, includedOnly = false): StoryTableRow[] => rowChecklistTasks(checklistParentRows(data), includedOnly);

export function hasUniqueChecklistIds(data: PatchOverview): boolean {
    const parents = checklistParentRows(data, true);
    const ids = [...parents.map(row => row.id), ...parents.flatMap(row => (row.checklists ?? []).flatMap(section => [section.id, ...section.entries.map(item => item.id)]))];
    return new Set(ids).size === ids.length;
}

export function bulkChecklistEntries(text: string, id: () => string = () => generateId(EntityType.ChecklistEntry)): StoryChecklistEntry[] {
    return text.split(/\r?\n/).map(title => title.trim()).filter(Boolean).map(title => ({ id: id(), title }));
}

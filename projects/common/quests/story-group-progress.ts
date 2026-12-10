import { checklistTasks, rowChecklistTasks } from './story-checklist';
import type { Entry } from '@lib/types/workspace.type';
import type { StoryGroup, StoryRoute } from '@lib/types/story-group.type';
import type { PatchOverview, StoryTableRow } from '@lib/types/story-template.type';
import { storyRowDone, storyTemplateFor } from './story-guide';
import { patchGroups } from './story-template';

export const hasGroupTracking = (data?: PatchOverview): boolean => !!data?.groups?.some(group => group.trackHeaderCompletion);
export const groupHeaderTask = (group: StoryGroup): StoryTableRow | undefined => group.headerTask ? { ...group.headerTask, content: group.mainQuest?.content || group.title, patch: group.headerTask.patch || group.defaultPatch || '' } : globalThis.undefined;
export const manualGroupHeader = (group: StoryGroup): boolean => !!group.trackHeaderCompletion && (!group.headerCompletion || group.headerCompletion === 'manual');
export const manualRouteHeader = (route: StoryRoute): boolean => !!route.trackHeaderCompletion && (!route.headerCompletion || route.headerCompletion === 'manual');
export const routeHeaderTask = (route: StoryRoute, group?: StoryGroup): StoryTableRow | undefined => route.headerTask ? { ...route.headerTask, content: route.title, contentUrl: route.contentUrl || route.headerTask.contentUrl || '', patch: route.headerTask.patch || group?.defaultPatch || '' } : globalThis.undefined;
export const manualRouteTasks = (data?: PatchOverview): StoryTableRow[] => (data?.groups ?? []).filter(group => group.trackHeaderCompletion && group.routesEnabled).flatMap(group => (group.routes ?? []).filter(manualRouteHeader).flatMap(route => routeHeaderTask(route, group) ?? []));

/** Opting out restores legacy row semantics, including legacy event optional flags. */
export function storyRowRole(entry: Entry, row: StoryTableRow, data = storyTemplateFor(entry)): 'required' | 'optional' | 'alternative' | 'untracked' {
    const enabled = data?.groups?.some(group => group.id === row.groupId && group.trackHeaderCompletion);
    return enabled && row.progressionRole ? row.progressionRole : (entry.kind === 'events' || !!entry.eventId || ['events', 'endgame-activity'].includes(entry.category)) && row.optional ? 'untracked' : 'required';
}

export const untrackedStoryRow = (row: StoryTableRow, data: PatchOverview): boolean => row.progressionRole === 'untracked' && !!data.groups?.some(group => group.id === row.groupId && group.trackHeaderCompletion);

export function storyTasks(entry: Entry, data = storyTemplateFor(entry)): StoryTableRow[] {
    return [...(data?.rows ?? []).filter(row => (!row.rowType || row.rowType === 'quest') && storyRowRole(entry, row, data) !== 'untracked'),
        ...(data?.groups ?? []).filter(manualGroupHeader).flatMap(group => groupHeaderTask(group) ?? []), ...manualRouteTasks(data), ...checklistTasks(data, true)];
}

function count(entry: Entry, rows: StoryTableRow[]) {
    const unique = [...new Map(rows.map(row => [row.id, row])).values()];
    const completed = unique.filter(row => storyRowDone(entry, row)).length;
    return { total: unique.length, completed, percent: unique.length ? Math.round(completed / unique.length * 100) : 0 };
}

function groupRows(group: StoryGroup, data?: PatchOverview, rows = data?.rows.filter(row => row.groupId === group.id) ?? []): StoryTableRow[] {
    return [...new Map([...rows, ...(data?.rows ?? []).filter(row => group.objectiveIds?.includes(row.id))].filter(row => !row.rowType || row.rowType === 'quest').map(row => [row.id, row])).values()];
}

export function routeObjectives(route: StoryRoute, data?: PatchOverview): StoryTableRow[] {
    return (data?.rows ?? []).filter(row => route.objectiveIds.includes(row.id) && (!row.rowType || row.rowType === 'quest'));
}

/** All required objectives in one route must be complete; optional-only/empty routes do not unlock progress. */
export function storyRouteDone(entry: Entry, route: StoryRoute, data = storyTemplateFor(entry)): boolean {
    if (manualRouteHeader(route)) {const task = routeHeaderTask(route); return !!task && storyRowDone(entry, task);}
    const rows = routeObjectives(route, data);
    const required = rows.filter(row => storyRowRole(entry, row, data) === 'required');
    const alternatives = rows.filter(row => storyRowRole(entry, row, data) === 'alternative');
    if (route.trackHeaderCompletion && route.headerCompletion === 'any-required') {return [...required, ...alternatives].some(row => storyRowDone(entry, row));}
    if (route.trackHeaderCompletion) {return !!(required.length || alternatives.length) && required.every(row => storyRowDone(entry, row)) && (!alternatives.length || alternatives.some(row => storyRowDone(entry, row)));}
    return !!(required.length || alternatives.length) && [...required, ...alternatives].every(row => storyRowDone(entry, row));
}

function routeProgress(entry: Entry, group: StoryGroup, rows: StoryTableRow[], data?: PatchOverview) {
    const routes = group.routes ?? [];
    const assigned = new Set(routes.flatMap(route => route.objectiveIds));
    const common = rows.filter(row => !assigned.has(row.id) && ['required', 'alternative'].includes(storyRowRole(entry, row, data)));
    const total = common.length + Number(routes.length > 0);
    const completed = common.filter(row => storyRowDone(entry, row)).length + Number(routes.some(route => storyRouteDone(entry, route, data)));
    return { total, completed, percent: total ? Math.round(completed / total * 100) : 0 };
}

export function groupHeaderDone(entry: Entry, group: StoryGroup, data = storyTemplateFor(entry)): boolean {
    if (!group.trackHeaderCompletion) {return false;}
    if (manualGroupHeader(group)) {const task = groupHeaderTask(group); return !!task && storyRowDone(entry, task);}
    const rows = groupRows(group, data);
    if (group.routesEnabled && group.routes?.length) {
        const progress = routeProgress(entry, group, rows, data);
        return progress.total > 0 && progress.completed === progress.total;
    }
    const required = rows.filter(row => storyRowRole(entry, row, data) === 'required');
    const alternatives = rows.filter(row => storyRowRole(entry, row, data) === 'alternative');
    if (group.headerCompletion === 'any-required') {return [...required, ...alternatives].some(row => storyRowDone(entry, row));}
    return !!(required.length || alternatives.length) && required.every(row => storyRowDone(entry, row)) && (!alternatives.length || alternatives.some(row => storyRowDone(entry, row)));
}

/** Total completion counts every trackable row; alternatives count once for story progression. */
export function storyGroupProgress(entry: Entry, group: StoryGroup & { rows: StoryTableRow[] }, data: PatchOverview) {
    const rows = groupRows(group, data, group.rows).filter(row => storyRowRole(entry, row, data) !== 'untracked');
    const header = manualGroupHeader(group) ? groupHeaderTask(group) : globalThis.undefined;
    const routeHeaders = group.trackHeaderCompletion && group.routesEnabled ? (group.routes ?? []).filter(manualRouteHeader).flatMap(route => routeHeaderTask(route, group) ?? []) : [];
    const checklistParents = [...rows, ...[group.mainQuest, ...(group.trackHeaderCompletion ? [group.headerTask,
        ...(group.routesEnabled ? (group.routes ?? []).filter(route => route.trackHeaderCompletion).map(route => route.headerTask) : [])] : [])]
        .filter((row): row is StoryTableRow => !!row)];
    const checklist = count(entry, rowChecklistTasks(checklistParents, true));
    const total = count(entry, [...rows, ...(header ? [header] : []), ...routeHeaders, ...rowChecklistTasks(checklistParents, true)]);
    const required = rows.filter(row => storyRowRole(entry, row, data) === 'required');
    const alternatives = rows.filter(row => storyRowRole(entry, row, data) === 'alternative');
    let progression = count(entry, [...required, ...(header ? [header] : [])]);
    if (group.trackHeaderCompletion && group.routesEnabled && group.routes?.length) {
        const route = routeProgress(entry, group, rows, data);
        const units = route.total + Number(!!header);
        const completed = route.completed + Number(!!header && storyRowDone(entry, header));
        progression = { total: units, completed, percent: units ? Math.round(completed / units * 100) : 0 };
    } else if (group.trackHeaderCompletion && group.headerCompletion === 'any-required') {
        progression = { total: required.length || alternatives.length ? 1 : 0, completed: groupHeaderDone(entry, group, data) ? 1 : 0, percent: groupHeaderDone(entry, group, data) ? 100 : 0 };
    } else if (alternatives.length) {
        const completed = progression.completed + Number(alternatives.some(row => storyRowDone(entry, row)));
        const units = progression.total + 1;
        progression = { total: units, completed, percent: Math.round(completed / units * 100) };
    }
    const combinedTotal = progression.total + checklist.total, combinedCompleted = progression.completed + checklist.completed;
    progression = { total: combinedTotal, completed: combinedCompleted, percent: combinedTotal ? Math.round(combinedCompleted / combinedTotal * 100) : 0 };
    return { ...total, progression };
}

export function storyTemplateProgress(entry: Entry, data = storyTemplateFor(entry)) {
    const total = count(entry, storyTasks(entry, data));
    const groups = data ? patchGroups(data).map(group => storyGroupProgress(entry, group, data)) : [];
    const units = groups.reduce((sum, group) => sum + group.progression.total, 0);
    const completed = groups.reduce((sum, group) => sum + group.progression.completed, 0);
    return { ...total, progression: { total: units, completed, percent: units ? Math.round(completed / units * 100) : 0 } };
}

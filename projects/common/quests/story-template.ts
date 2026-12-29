import { EventTaskCategory } from '@lib/enums/event-types.enum';
import { isValidStoryChecklists, hasUniqueChecklistIds, checklistParentRows } from './story-checklist';
import { trimStoryContext, validChainRequirements, validStoryContext } from '@common/quests/story-guide';
import type { StoryGroup } from '@lib/types/story-group.type';
import type { StoryTableRow, PatchOverview } from '@lib/types/story-template.type';

function validStoryRoutes(group: StoryGroup, patch: PatchOverview): boolean {
    if (group.routesEnabled !== globalThis.undefined && typeof group.routesEnabled !== 'boolean') {return false;}
    if (group.routes === globalThis.undefined) {return !group.routesEnabled;}
    if (!Array.isArray(group.routes) || group.routes.length > 26 || !Array.isArray(patch.rows)) {return false;}
    const ids = new Set<string>();
    const objectives = new Set<string>();
    return group.routes.every(route => {
        if (!route || Object.keys(route).some(key => !['id', 'title', 'contentUrl', 'objectiveIds', 'trackHeaderCompletion', 'headerCompletion', 'headerTask'].includes(key)) ||
            typeof route.id !== 'string' || !route.id || ids.has(route.id) ||
            typeof route.title !== 'string' || !route.title.trim() || route.title.length > 300 ||
            !Array.isArray(route.objectiveIds) || route.objectiveIds.length > 1000) {return false;}
        ids.add(route.id);
        return route.objectiveIds.every(id => {
            if (typeof id !== 'string' || objectives.has(id) || !patch.rows.some(row => row && row.id === id &&
                (row.groupId === group.id || group.objectiveIds?.includes(id)) && (!row.rowType || row.rowType === 'quest'))) {return false;}
            objectives.add(id);
            return true;
        });
    });
}

export function httpUrl(value: string): string | null {
    try {
        const url = new URL(value);
        return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
    } catch {
        return null;
    }
}


export function storyImageUrl(value: string): string | null {
    return /^\/api\/games\/[a-z][a-z0-9-]*\/images\/[a-z0-9][a-z0-9-]*\.(png|jpg|webp|gif)$/.test(value)
        ? value
        : httpUrl(value);
}
function validQuestChildren(data: PatchOverview): boolean {
    for (const group of data.groups ?? []) {
        if (group.mainQuest?.parentRowId || group.headerTask?.parentRowId || group.routes?.some(route => route.headerTask?.parentRowId)) {return false;}
    }
    const parents = new Map<string, StoryTableRow>();
    for (const row of data.rows) {
        const key = row.groupId ?? '';
        if (!row.parentRowId) {
            parents.set(key, row);
            continue;
        }
        const parent = parents.get(key);
        if (!parent || parent.id !== row.parentRowId || (parent.rowType && parent.rowType !== 'quest')) {return false;}
    }
    return true;
}

export function validStoryTableRow(value: unknown): value is StoryTableRow {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {return false;}
    const row = value as StoryTableRow;
    return (
                Object.keys(row).every((key) =>
                    [
                        'checklists',
                        'loginDay',
                        'walkthroughDay',
                        'walkthroughStep',
                        'context',
                        'id',
                        'subQuest',
                        'optional',
                        'progressionRole',
                        'rowType',
                        'contentType',
                        'content',
                        'patch',
                        'notes',
                        'notesRight',
                        'groupId',
                        'parentRowId',
                        'contentUrl',
                        'thumbnailUrl',
                        'duration',
                    ].includes(key),
                ) &&
                isValidStoryChecklists(row.checklists) &&
                ((row.walkthroughDay === globalThis.undefined && row.walkthroughStep === globalThis.undefined) ||
                    (Number.isSafeInteger(row.walkthroughDay) && (row.walkthroughDay ?? 0) > 0 &&
                    Number.isSafeInteger(row.walkthroughStep) && (row.walkthroughStep ?? 0) > 0)) &&
                (row.loginDay === globalThis.undefined || (row.contentType === String(EventTaskCategory.Login) &&
                    Number.isSafeInteger(row.loginDay) && row.loginDay >= 1 && row.loginDay <= 366)) &&
                (!row.checklists?.length || !row.rowType || row.rowType === 'quest') &&
                validStoryContext(row.context) &&
                (row.progressionRole === globalThis.undefined || ['required', 'optional', 'alternative', 'untracked'].includes(row.progressionRole)) &&
                (row.rowType === globalThis.undefined || ['quest', 'heading', 'note'].includes(row.rowType)) &&
                typeof row.id === 'string' &&
                (row.subQuest === globalThis.undefined || typeof row.subQuest === 'boolean') &&
                (row.optional === globalThis.undefined || typeof row.optional === 'boolean') &&
                !!row.id &&
                [row.contentType, row.content, row.patch, row.notes].every(
                    (item) => typeof item === 'string',
                ) &&
                (row.notesRight === globalThis.undefined || typeof row.notesRight === 'string') &&
                (row.contentUrl === globalThis.undefined ||
                    (typeof row.contentUrl === 'string' &&
                        (!row.contentUrl || !!httpUrl(row.contentUrl)))) &&
                (row.thumbnailUrl === globalThis.undefined || (typeof row.thumbnailUrl === 'string' && row.thumbnailUrl.length <= 2048 && (!row.thumbnailUrl || !!storyImageUrl(row.thumbnailUrl)))) &&
                (row.duration === globalThis.undefined || (typeof row.duration === 'string' && (!row.duration || /^(?:\d{1,3}:[0-5]\d|\d{1,3}:[0-5]\d:[0-5]\d)$/.test(row.duration)))) &&
                (row.parentRowId === globalThis.undefined || (typeof row.parentRowId === 'string' && !!row.parentRowId &&
                    (!row.rowType || row.rowType === 'quest') && !row.checklists?.length)) &&
                (row.groupId === globalThis.undefined || typeof row.groupId === 'string')
    );
}

function trimStoryRow(row: StoryTableRow): void {
    trimStoryContext(row.context);
    for (const key of ['contentType', 'content', 'contentUrl', 'thumbnailUrl', 'duration', 'patch', 'notes', 'notesRight'] as const) {
        const value = row[key];
        if (typeof value === 'string') {row[key] = value.trim();}
    }
}


export const emptyPatchOverview = (): PatchOverview => ({
    imageUrl: '',
    imageAlt: '',
    sourceName: '',
    sourceUrl: '',
    rows: [],
    groups: [],
});

/** Trim user-entered text without changing identifiers or internal formatting. */
export function trimPatchOverviewText(patch: PatchOverview): void {
    trimStoryContext(patch.context);
    const fields = ['headerImageUrl', 'headerImageAlt', 'headerSourceName', 'headerSourceUrl', 'title', 'imageUrl', 'imageAlt', 'sourceName', 'sourceUrl', 'versionImageUrl',
        'patchVersion', 'patchTitle', 'releaseDate', 'summary', 'region', 'subtitle', 'characterName', 'damageType', 'damageTypeIcon', 'faction', 'factionIcon'] as const;
    for (const key of fields) {
        const value = patch[key];
        if (typeof value === 'string') {patch[key] = value.trim();}
    }
    for (const group of patch.groups ?? []) {
        group.title = group.title.trim();
        for (const route of group.routes ?? []) {
            route.title = route.title.trim();
            if (route.contentUrl !== globalThis.undefined) {route.contentUrl = route.contentUrl.trim();}
            if (route.headerTask) {trimStoryRow(route.headerTask);}
        }
        if (group.contentUrl !== globalThis.undefined) {group.contentUrl = group.contentUrl.trim();}
        if (group.defaultPatch !== globalThis.undefined) {group.defaultPatch = group.defaultPatch.trim();}
        if (group.mainQuest) {trimStoryRow(group.mainQuest);}
        if (group.chainRequirements?.length) {trimStoryContext({ requirements: group.chainRequirements });}
        else {delete group.chainRequirements;}
        if (group.headerTask) {trimStoryRow(group.headerTask);}
    }
    for (const row of checklistParentRows(patch, true)) {
        trimStoryRow(row);
        for (const section of row.checklists ?? []) {
            section.title = section.title.trim();
            for (const item of section.entries) {
                item.title = item.title.trim();
                if (item.notes !== globalThis.undefined) {item.notes = item.notes.trim();}
                if (item.referenceUrl !== globalThis.undefined) {item.referenceUrl = item.referenceUrl.trim();}
            }
        }
    }
}

/** Preserve existing content-type labels as editable groups without changing row IDs. */
export function patchGroups(
    patch: PatchOverview,
): (StoryGroup & { rows: StoryTableRow[] })[] {
    const groups =
        patch.groups ??
        [...new Set(patch.rows.map((row) => row.contentType).filter(Boolean))].map((title) => ({
            id: `legacy:${encodeURIComponent(title)}`,
            title,
        }));
    const groupFor = (row: StoryTableRow) =>
        row.groupId ??
        (patch.groups === globalThis.undefined && row.contentType
            ? `legacy:${encodeURIComponent(row.contentType)}`
            : '');
    const result = groups.map((group) => ({
        ...group,
        rows: patch.rows.filter((row) => groupFor(row) === group.id),
    }));
    const ungrouped = patch.rows.filter((row) => !groupFor(row));
    if (ungrouped.length || !groups.length)
        {result.push({ id: '', title: 'Overview', rows: ungrouped });}
    return result;
}

export function preparePatchGroups(patch: PatchOverview): void {
    if (patch.groups !== globalThis.undefined) {return;}
    const groups = patchGroups(patch);
    patch.groups = groups.filter((group) => group.id).map(({ id, title }) => ({ id, title }));
    for (const group of groups) {
        if (group.id) {for (const row of group.rows) {row.groupId = group.id;}}
    }
}
export function validRowCompletion(value: unknown): value is Record<string, boolean> | undefined {
    return (
        value === globalThis.undefined ||
        (!!value &&
            typeof value === 'object' &&
            !Array.isArray(value) &&
            Object.values(value).every((item) => typeof item === 'boolean'))
    );
}
export function validPatchOverview(value: unknown): value is PatchOverview | undefined {
    if (value === globalThis.undefined) {return true;}
    if (!value || typeof value !== 'object' || Array.isArray(value)) {return false;}
    const patch = value as PatchOverview;
    return (
        Object.keys(patch).every((key) =>
            [
                'title',
                'preservedTemplates',
                'context',
                'characterName',
                'damageType',
                'damageTypeIcon',
                'faction',
                'factionIcon',
                'headerImageUrl', 'headerImageAlt', 'headerSourceName', 'headerSourceUrl',
                'imagePositionX',
                'imagePositionY',
                'region',
                'subtitle',
                'imageUrl',
                'versionImageUrl',
                'imageAlt',
                'sourceName',
                'sourceUrl',
                'rows',
                'groups',
                'patchVersion',
                'patchTitle',
                'releaseDate',
                'summary',
            ].includes(key),
        ) &&
        validStoryContext(patch.context) &&
        (patch.preservedTemplates === globalThis.undefined || (Array.isArray(patch.preservedTemplates) && patch.preservedTemplates.length <= 32 && patch.preservedTemplates.every(item =>
            !!item && typeof item === 'object' && Object.keys(item).every(key => ['template', 'content'].includes(key)) &&
            typeof item.template === 'string' && item.template.length <= 80 && !!item.content && !Object.hasOwn(item.content, 'preservedTemplates') && validPatchOverview(item.content)))) &&
        [patch.imageUrl, patch.imageAlt, patch.sourceName, patch.sourceUrl].every(
            (item) => typeof item === 'string',
        ) &&
        [patch.imagePositionX, patch.imagePositionY].every((value) => value === globalThis.undefined || (typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100)) &&
        (!patch.imageUrl || !!storyImageUrl(patch.imageUrl)) &&
        (patch.headerImageUrl === globalThis.undefined || (typeof patch.headerImageUrl === 'string' && (!patch.headerImageUrl || !!storyImageUrl(patch.headerImageUrl)))) &&
        (patch.headerSourceUrl === globalThis.undefined || (typeof patch.headerSourceUrl === 'string' && (!patch.headerSourceUrl || !!httpUrl(patch.headerSourceUrl)))) &&
        [patch.headerImageAlt, patch.headerSourceName].every(value => value === globalThis.undefined || typeof value === 'string') &&
        (patch.versionImageUrl === globalThis.undefined ||
            (typeof patch.versionImageUrl === 'string' &&
                (!patch.versionImageUrl || !!storyImageUrl(patch.versionImageUrl)))) &&
        (!patch.sourceUrl || !!httpUrl(patch.sourceUrl)) &&
        [patch.title, patch.patchVersion, patch.patchTitle, patch.releaseDate, patch.summary, patch.region, patch.subtitle, patch.characterName, patch.damageType, patch.damageTypeIcon, patch.faction, patch.factionIcon].every(
            (value) => value === globalThis.undefined || typeof value === 'string',
        ) &&
        (!patch.releaseDate ||
            (/^\d{4}-\d{2}-\d{2}$/.test(patch.releaseDate) &&
                Number.isFinite(Date.parse(patch.releaseDate)))) &&
        (patch.groups === globalThis.undefined ||
            (Array.isArray(patch.groups) &&
                patch.groups.every(
                    (group) =>
                        group &&
                        Object.keys(group).every((key) => ['id', 'title', 'icon', 'description', 'chainRequirements', 'defaultPatch', 'mainQuest', 'worldQuestMode', 'objectiveIds', 'groupType', 'contentUrl', 'trackHeaderCompletion', 'headerCompletion', 'headerTask', 'routesEnabled', 'routes'].includes(key)) &&
                        validStoryRoutes(group, patch) &&
                        (group.routes ?? []).every(route => route.contentUrl === globalThis.undefined || typeof route.contentUrl === 'string' && (!route.contentUrl || !!httpUrl(route.contentUrl))) &&
                        (group.routes ?? []).every(route =>
                            (route.trackHeaderCompletion === globalThis.undefined || typeof route.trackHeaderCompletion === 'boolean') &&
                            (route.headerCompletion === globalThis.undefined || ['manual', 'any-required', 'all-required'].includes(route.headerCompletion)) &&
                            (!route.trackHeaderCompletion || !!route.headerTask) &&
                            (route.headerTask === globalThis.undefined || validStoryTableRow(route.headerTask) && (!route.headerTask.rowType || route.headerTask.rowType === 'quest') && !route.headerTask.groupId && !route.headerTask.progressionRole)) &&
                        (group.trackHeaderCompletion === globalThis.undefined || typeof group.trackHeaderCompletion === 'boolean') &&
                        (group.headerCompletion === globalThis.undefined || ['manual', 'any-required', 'all-required'].includes(group.headerCompletion)) &&
                        (!group.trackHeaderCompletion || !!group.headerTask) &&
                        (group.headerTask === globalThis.undefined || (validStoryTableRow(group.headerTask) && (!group.headerTask.rowType || group.headerTask.rowType === 'quest') && !group.headerTask.progressionRole && (!group.headerTask.groupId || group.headerTask.groupId === group.id))) &&
                        validChainRequirements(group.chainRequirements) &&
                        [group.icon, group.description].every(value => value === globalThis.undefined || (typeof value === 'string' && value.length <= 4000)) &&
                        (group.contentUrl === globalThis.undefined || (typeof group.contentUrl === 'string' && (!group.contentUrl || !!httpUrl(group.contentUrl)))) &&
                        (group.groupType === globalThis.undefined || ['quest', 'content'].includes(group.groupType)) &&
                        (group.groupType !== 'content' || group.mainQuest === globalThis.undefined) &&
                        (group.worldQuestMode === globalThis.undefined || ['region', 'questChain', 'collectionChecklist'].includes(group.worldQuestMode)) &&
                        (group.objectiveIds === globalThis.undefined || (Array.isArray(patch.rows) && Array.isArray(group.objectiveIds) && group.objectiveIds.length <= 1000 && new Set(group.objectiveIds).size === group.objectiveIds.length && group.objectiveIds.every(id => patch.rows.some(row => row && row.id === id && (!row.rowType || row.rowType === 'quest'))))) &&
                        (group.mainQuest === globalThis.undefined || (validStoryTableRow(group.mainQuest) && (!group.mainQuest.rowType || group.mainQuest.rowType === 'quest') && (!group.mainQuest.groupId || group.mainQuest.groupId === group.id))) &&
                        (group.defaultPatch === globalThis.undefined || typeof group.defaultPatch === 'string') &&
                        typeof group.id === 'string' &&
                        !!group.id &&
                        typeof group.title === 'string' &&
                        !!group.title.trim(),
                ) &&
                new Set(patch.groups.map((group) => group.id)).size === patch.groups.length)) &&
        Array.isArray(patch.rows) &&
        patch.rows.every(validStoryTableRow) &&
        patch.rows.every(
            (row) =>
                (row.groupId === globalThis.undefined ||
                    (typeof row.groupId === 'string' &&
                        patch.groups?.some((group) => group.id === row.groupId))),
        ) &&
        validQuestChildren(patch) &&
        hasUniqueChecklistIds(patch) &&
        new Set([...patch.rows.map((row) => row.id), ...(patch.groups ?? []).flatMap(group => [group.mainQuest?.id, group.headerTask?.id, ...(group.routes ?? []).map(route => route.headerTask?.id)].filter((id): id is string => !!id))]).size === patch.rows.length + (patch.groups ?? []).reduce((sum, group) => sum + Number(!!group.mainQuest) + Number(!!group.headerTask) + (group.routes ?? []).filter(route => !!route.headerTask).length, 0)
    );
}

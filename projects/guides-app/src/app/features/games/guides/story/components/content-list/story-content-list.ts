import { storyLinks } from '@common/quests/story-links';
import { ChecklistGrid } from '../checklist-grid/checklist-grid';
import { checklistTask, rowChecklistTasks } from '@common/quests/story-checklist';
import { CheckboxDirective } from '../../../../../../shared/directives/checkbox/checkbox';
import { storyRequirementLinks } from '../../utils/story-requirement-links';
import { chainReference, chainRelationships, contentRelationships } from '@common/quests/content-relationships';
import { Component, computed, HostListener, input, output, signal } from '@angular/core';
import { Entry } from "../../../../../../core/state/workspace.store";
import { MarkdownPipe } from "../../../../../../shared/pipes/markdown/markdown";
import { httpUrl, patchGroups, storyImageUrl } from "@common/quests/story-template";
import { youtubeThumbnailUrl } from '../../utils/youtube-thumbnail';
import type { PatchOverview, StoryTableRow } from "@lib/types/story-template.type";
import { storyCompletionKey, storyRowDone, storyTrackingMode } from "@common/quests/story-guide";
import type { StoryContext } from "@lib/types/story-context.type";
import { StoryTrackingMode } from "@lib/enums/story-tracking.enum";
import { NgTemplateOutlet } from '@angular/common';
import { worldQuestGroups, worldQuestObjectives, worldQuestPrerequisites } from "@common/quests/world-quest";
import type { WorldQuestSection } from "@lib/types/world-quest.type";
import { WORLD_QUEST_SUBTYPES, WORLD_QUEST_GROUP_TYPES } from "@lib/constants/world-quest.constants";
import { PatchBadge } from "../../../../shared/components/patch-badge/patch-badge";
import { groupHeaderDone, groupHeaderTask, manualGroupHeader, manualRouteHeader, routeHeaderTask, routeObjectives, storyGroupProgress, storyRouteDone, storyRowRole, untrackedStoryRow } from '@common/quests/story-group-progress';
import type { ChainRequirement, StoryRoute } from '@lib/types/story-group.type';
import { StoryGroupIcon } from '../group-icon/story-group-icon';
import { StorySourceIcon } from '../source-icon/story-source-icon';
import { storyLinkSource } from '@common/quests/story-link-source';

@Component({
    selector: 'gg-story-content-list',
    imports: [ChecklistGrid, CheckboxDirective, MarkdownPipe, NgTemplateOutlet, PatchBadge, StoryGroupIcon, StorySourceIcon],
    templateUrl: "./story-content-list.html",
    styleUrls: ['./patch-reading.scss', './patch-media.scss', './primary-quest-reading.scss', './world-quest-reading.scss', './activity-subtype.scss', './group-tracking.scss', './routes.scss', './shared-thumbnails.scss', './shared-presentation.scss'],
})
export class StoryContentList {
    readonly entry = input.required<Entry>();
    readonly data = input.required<PatchOverview>();
    readonly disabled = input(false);
    readonly busy = input(false);
    readonly incompleteOnly = input(false);
    readonly relatedEntries = input<Entry[]>([]);
    readonly toggled = output<StoryTableRow>();
    readonly collapsed = signal<string[]>([]);
    readonly collapsedSections = signal<string[]>([]);
    readonly expandedNotes = signal<string[]>([]);
    readonly collapsedRoutes = signal<string[]>([]);
    readonly patchOverview = computed(() => this.entry().category === 'patch-overview');
    readonly characterProfile = computed(() => this.entry().category === 'character-information');
    readonly loreTemplate = computed(() => this.entry().category === 'lore');
    readonly failedThumbnails = signal<string[]>([]);
    thumbnail(row: StoryTableRow): string | null {
        if (row.rowType === 'heading' || row.rowType === 'note') { return null; }
        return storyImageUrl(row.thumbnailUrl || '') || youtubeThumbnailUrl(row.contentUrl || row.content);
    }
    rowDensity(row: StoryTableRow): 'compact' | 'detailed' | 'media' {
        if (this.thumbnail(row)) { return 'media'; }
        return this.hasWorldNotes(row) || !!row.context?.subtype?.trim() || !!row.context?.difficulty ||
            !!row.context?.availability || !!row.optional || !!this.contextText(row.context) || !!this.rowProgressionLabel(row) || this.visiblePrerequisites(row.context).length > 1 ||
            !!row.context?.relatedContentIds?.length ? 'detailed' : 'compact';
    }
    worldGroupTitle(group: { title: string; mode: string }): string {
        return group.title.trim().toLocaleLowerCase() === this.entry().name.trim().toLocaleLowerCase()
            ? this.worldGroupName(group.mode) : group.title;
    }
    thumbnailError(source: string): void {this.failedThumbnails.update(values => values.includes(source) ? values : [...values, source]);}
    readonly worldQuest = computed(() => this.entry().category === 'world-quests');
    readonly worldGroupName = (mode: string) => WORLD_QUEST_GROUP_TYPES.find(type => type.id === mode)?.label ?? 'Area Exploration';
    readonly worldGroups = computed(() => worldQuestGroups(this.data()));
    readonly visibleWorldGroups = computed(() => this.worldGroups().filter(group => group.sections.some(section => this.visibleSection(section)) || this.visibleHeader(group.id) || this.routes(group.id).some(route => this.visibleRoute(route))));
    readonly httpUrl = httpUrl;
    readonly done = (row: StoryTableRow) => storyRowDone(this.entry(), row);
    readonly untracked = (row: StoryTableRow) => untrackedStoryRow(row, this.data());
    readonly canTrack = (row: StoryTableRow) => !this.untracked(row) && storyCompletionKey(this.entry(), row) !== null;
    rowIncomplete(row: StoryTableRow): boolean { return !this.done(row) || !!row.checklists?.some(section => section.entries.some(item => !this.done(checklistTask(item, row)))); }
    readonly rows = computed(() => this.data().rows.filter(row => !row.rowType || row.rowType === 'quest'));
    readonly completed = computed(() => this.rows().filter(this.done).length);
    readonly reference = computed(() => ['patch-overview', 'lore', 'character-information'].includes(this.entry().category));
    readonly activity = computed(() => this.entry().category === 'endgame-activity');
    groupTitle(group: { title: string }): string {return this.activity() && (group.title === this.entry().name || group.title === 'Overview') ? 'Objectives' : group.title;}
    readonly eventTemplate = computed(() => this.entry().category === 'events');
    readonly questTemplate = computed(() => ['main-story', 'side-stories'].includes(this.entry().category));
    readonly sharedPatch = computed(() => {
        if (this.data().patchVersion) {return this.data().patchVersion!;}
        const versions = [...new Set(this.rows().map(row => row.patch).filter(Boolean))];
        return versions.length === 1 ? versions[0] : '';
    });
    readonly groups = computed(() => {
        const groups = patchGroups(this.data());
        if (!this.incompleteOnly()) {return groups;}
        return groups.map(group => ({ ...group, rows: group.rows.filter(row =>
            row.rowType === 'heading' || row.rowType === 'note' || this.rowIncomplete(row),
        ) })).filter(group => group.rows.some(row => !row.rowType || row.rowType === 'quest') || this.visibleHeader(group.id) || !!group.mainQuest?.checklists?.length);
    });
    private readonly mediaWords = /\b(trailers?|teasers?|media|music|eps?|soundtracks?|ost|videos?|cutscenes?|cinematics?|songs?|demos?|concerts?)\b/i;
    readonly mediaProvider = (row: StoryTableRow) => storyLinkSource(row.contentUrl || row.content);
    mediaGroup(group: ReturnType<typeof patchGroups>[number]): boolean {
        if (/\bpatch\s*notes?\b/i.test(group.title)) {return false;}
        const rows = group.rows.filter(row => !row.rowType || row.rowType === 'quest');
        return this.mediaWords.test(group.title) || !!rows.length && rows.every(row => !!row.thumbnailUrl || !!row.duration || ['youtube', 'bilibili', 'video'].includes(this.mediaProvider(row)?.kind ?? ''));
    }
    groupIcon(group: ReturnType<typeof patchGroups>[number]): string {
        if (this.loreTemplate() && /audio.?books?/i.test(group.title)) {return 'audio';}
        return /\b(music|eps?|songs?|soundtracks?|ost)\b/i.test(group.title) ? 'music' : this.mediaGroup(group) ? 'play' : this.eventTemplate() || this.activity() ? 'event' : 'document';
    }
    mediaRow(row: StoryTableRow): boolean {
        if (row.rowType === 'heading' || row.rowType === 'note') {return false;}
        return !!this.mediaProvider(row);
    }
    label(row?: StoryTableRow): string {
        const mode = storyTrackingMode(this.entry(), row);
        return mode === StoryTrackingMode.Recurring ? 'This cycle' : mode.charAt(0).toUpperCase() + mode.slice(1);
    }
    toggleRow(event: Event, row: StoryTableRow): void {
        if (event.target instanceof HTMLInputElement) {
            event.target.checked = this.done(row);
        }
        if (this.disabled() || this.busy() || !this.canTrack(row) || row.rowType === 'heading' || row.rowType === 'note') {
            return;
        }
        this.toggled.emit(row);
    }
    toggleGroup(id: string): void {
        this.collapsed.update(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]);
    }
    toggleSection(id: string): void {
        this.collapsedSections.update(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]);
    }
    toggleNotes(id: string): void {
        this.expandedNotes.update(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]);
    }
    visibleRows(rows: StoryTableRow[]): StoryTableRow[] {
        return this.incompleteOnly() ? rows.filter(row => row.rowType === 'heading' || row.rowType === 'note' || this.rowIncomplete(row)) : rows;
    }
    visibleSection(section: WorldQuestSection): boolean {
        return (!this.incompleteOnly() || worldQuestObjectives(section.rows).some(row => this.rowIncomplete(row))) &&
            section.rows.some(row => row.rowType === 'note' ? !!(row.notes.trim() || row.notesRight?.trim()) : row.rowType !== 'heading' || !!row.content.trim());
    }
    subtype(value?: string): string {
        return value ? WORLD_QUEST_SUBTYPES.get(value) ?? value : '';
    }
    worldNotes(row: StoryTableRow) {
        return this.contextNotes(row.context).filter(item => item.text.trim());
    }
    hasWorldNotes(row: StoryTableRow): boolean {return !!(row.notes.trim() || row.notesRight?.trim() || this.worldNotes(row).length);}
    additionalQuestRequirements(id: string, context?: StoryContext) {
        const shared = this.groupDefinition(id)?.chainRequirements;
        return context?.requirements?.filter(item => !shared?.some(gate =>
            gate.type === item.type && gate.text.trim() === item.text.trim() &&
            (!item.targetId || gate.targetId === item.targetId)
        )) ?? [];
    }
    visiblePrerequisites(context?: StoryContext) {
        return (worldQuestPrerequisites(context) ?? []).filter(item => item.text.trim() || this.requirementTarget(item.targetId));
    }
    contextNotes(context?: StoryContext) {
        return context?.requirements?.filter(item => !['prerequisite', 'unlock', 'time-gate'].includes(item.type)) ?? [];
    }
    private readonly requirementLinks = computed(() => {
        const entries = this.relatedEntries();
        const game = this.entry().game;
        let relationships: ReturnType<typeof contentRelationships>;
        try {relationships = chainRelationships(entries, game);}
        catch {relationships = contentRelationships(entries, game);}
        const links = new Map(storyRequirementLinks(entries, game).map(link => [link.id, link]));
        return (id: string, gate?: ChainRequirement) => {
            const result = relationships.resolve(id);
            if (result.status !== 'resolved') {return;}
            const link = links.get(result.key);
            if (!link) {return;}
            const reference = gate && chainReference(gate, result.target);
            const completed = reference?.relationship === 'quantity' ? relationships.satisfied(reference)
                : reference && reference.relationship !== 'reference' && relationships.prerequisiteMet(result.target);
            return { ...link, completed };
        };
    });
    requirementTarget(id?: string, gate?: ChainRequirement) {return id ? this.requirementLinks()(id, gate) : globalThis.undefined;}
    worldAnchor(row: StoryTableRow, groupId: string): string {
        const first = this.worldGroups().find(group => group.rows.some(item => item.id === row.id));
        return first?.id === groupId ? this.anchor(row) : `${this.anchor(row)}-membership-${groupId}`;
    }
    private countedRows(rows: StoryTableRow[]): StoryTableRow[] {return worldQuestObjectives(rows).filter(row => !this.untracked(row) && (!(this.eventTemplate() || this.activity()) || !row.optional || this.groupDefinition(row.groupId ?? '')?.trackHeaderCompletion && !!row.progressionRole));}
    count(rows: StoryTableRow[]): number { return [...this.countedRows(rows), ...rowChecklistTasks(this.countedRows(rows), true)].length; }
    countDone(rows: StoryTableRow[]): number { return [...this.countedRows(rows), ...rowChecklistTasks(this.countedRows(rows), true)].filter(this.done).length; }
    groupProgress(id: string): { total: number; completed: number; percent: number } {
        const group = patchGroups(this.data()).find(group => group.id === id);
        if (group && (group.trackHeaderCompletion || group.mainQuest?.checklists?.some(section => section.includeInParentProgress))) {return storyGroupProgress(this.entry(), group, this.data());}
        const rows = group?.rows ?? [];
        return this.progressForRows(rows);
    }
    groupDefinition(id: string) {return this.data().groups?.find(group => group.id === id);}
    hasGroupChecklistEntries(id: string): boolean {
        const group = this.groupDefinition(id);
        return [...group?.mainQuest?.checklists ?? [], ...(group?.trackHeaderCompletion ? group.headerTask?.checklists ?? [] : [])]
            .some(section => section.entries.length > 0);
    }
    headerOnly(id: string): boolean {
        return !this.groupDefinition(id)?.chainRequirements?.length && !this.routesEnabled(id) && !this.hasGroupChecklistEntries(id)
            && !(this.worldQuest() ? this.worldGroups() : patchGroups(this.data())).find(group => group.id === id)?.rows.length;
    }
    hasHeaderDetails(id: string, routeTask?: StoryTableRow): boolean {const task = routeTask ?? this.headerTask(id); return !!task && !!(task.notes.trim() || task.notesRight?.trim() || this.worldNotes(task).length || this.visiblePrerequisites(task.context).length);}
    branchHint(id: string): string {
        if (this.headerManual(id)) {return '';}
        const group = this.groupDefinition(id);
        if (group?.routesEnabled && group.routes?.length) {return group.routes.length === 2 ? 'Complete either route to progress' : 'Complete one route to progress';}
        const rows = this.data().rows.filter(row => row.groupId === id && (!row.rowType || row.rowType === 'quest'));
        const alternatives = rows.filter(row => storyRowRole(this.entry(), row, this.data()) === 'alternative');
        if (alternatives.length > 1) {
            if (group?.headerCompletion === 'all-required' && rows.some(row => storyRowRole(this.entry(), row, this.data()) === 'required')) {return 'Alternative routes';}
            return alternatives.length === 2 ? 'Complete either route' : 'Complete one route';
        }
        return group?.headerCompletion === 'any-required' ? 'Complete any required objective' : '';
    }
    headerTask(id: string) {const group = this.groupDefinition(id); return group ? groupHeaderTask(group) : globalThis.undefined;}
    routesEnabled(id: string): boolean {const group = this.groupDefinition(id); return !!group?.trackHeaderCompletion && !!group.routesEnabled && !!group.routes?.length;}
    routes(id: string) {return this.routesEnabled(id) ? this.groupDefinition(id)?.routes ?? [] : [];}
    routeRows(route: StoryRoute): StoryTableRow[] {return this.visibleRows(routeObjectives(route, this.data()));}
    routeDone(route: StoryRoute): boolean {return storyRouteDone(this.entry(), route, this.data());}
    routeLabel(index: number): string {return String.fromCharCode(65 + index);}
    routeTask(route: StoryRoute, groupId: string) {return route.trackHeaderCompletion ? routeHeaderTask(route, this.groupDefinition(groupId)) : globalThis.undefined;}
    readonly routeManual = manualRouteHeader;
    visibleRoute(route: StoryRoute): boolean {return !this.incompleteOnly() || this.routeRows(route).length > 0 || manualRouteHeader(route) && !this.routeDone(route);}
    routeProgress(route: StoryRoute) {
        const task = manualRouteHeader(route) ? routeHeaderTask(route) : globalThis.undefined;
        return this.progressForRows([...routeObjectives(route, this.data()), ...(task ? [task] : [])]);
    }
    toggleRouteHeader(event: Event, route: StoryRoute): void {const task = routeHeaderTask(route); if (manualRouteHeader(route) && task) {this.toggleRow(event, task);}}
    outsideRouteRows(id: string, rows: StoryTableRow[]): StoryTableRow[] {
        const assigned = new Set(this.routes(id).flatMap(route => route.objectiveIds));
        return rows.filter(row => !assigned.has(row.id));
    }
    routeTarget(groupId: string, routeId: string): string {return `guide-route-${this.entry().id}-${groupId}-${routeId}`;}
    toggleRoute(key: string): void {this.collapsedRoutes.update(ids => ids.includes(key) ? ids.filter(id => id !== key) : [...ids, key]);}
    headerDone(id: string): boolean {const group = this.groupDefinition(id); return !!group && groupHeaderDone(this.entry(), group, this.data());}
    headerManual(id: string): boolean {const group = this.groupDefinition(id); return !!group && manualGroupHeader(group);}
    visibleHeader(id: string): boolean {const task = this.headerTask(id); return !!this.groupDefinition(id)?.trackHeaderCompletion && (!this.incompleteOnly() || !this.headerDone(id) || !!task?.checklists?.length && this.rowIncomplete(task));}
    toggleHeader(event: Event, id: string): void {
        const task = this.headerTask(id);
        if (this.headerManual(id) && task) {this.toggleRow(event, task);}
    }
    rowProgressionLabel(row: StoryTableRow): string {
        return this.groupDefinition(row.groupId ?? '')?.trackHeaderCompletion && row.progressionRole ? ({ required: 'Required', optional: 'Optional', alternative: 'Required alternative', untracked: 'Untracked' })[row.progressionRole] : '';
    }
    progressForRows(rows: StoryTableRow[]): { total: number; completed: number; percent: number } {
        const total = this.count(rows);
        const completed = this.countDone(rows);
        return { total, completed, percent: total ? Math.round(completed / total * 100) : 0 };
    }
    anchor(row: StoryTableRow): string { return `story-row-${this.entry().id}-${row.id}`; }
    contextText(context?: StoryContext): string {
        return [context?.region, context?.area, context?.chain, context?.difficulty].filter(Boolean).join(' · ');
    }
    related(ids?: string[]): Entry[] {
        return this.relatedEntries().filter(entry => entry.game === this.entry().game && ids?.includes(entry.id));
    }
    private readonly links = computed(() => storyLinks(this.relatedEntries(), this.entry().game));
    relatedUrl(entry: Entry): string {
        const base = `/games/${entry.game}/`;
        return entry.kind === 'story' ? this.links().url(entry)
            : `${base}${entry.kind === 'achievement-category' ? 'achievements' : entry.kind}`;
    }
    @HostListener('document:story-guide-reveal', ['$event'])
    revealTarget(event: Event): void {
        if (!(event instanceof CustomEvent) || ![...this.data().rows, ...(this.data().groups ?? []).flatMap(group => group.mainQuest ? [group.mainQuest] : [])].some(row => this.anchor(row) === event.detail)) {return;}
        this.collapsed.set([]);
        this.collapsedSections.set([]);
        this.collapsedRoutes.set([]);
    }
}

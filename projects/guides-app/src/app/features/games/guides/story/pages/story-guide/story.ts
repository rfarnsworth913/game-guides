import { storyLinks, storySectionSlug } from '@common/quests/story-links';
import { catalogTypes, generateId } from '@common/workspace/entity-id';
import { ChainEditState } from '../../components/context-editor/chain-requirements';
import { checklistTasks, rowChecklistTasks } from '@common/quests/story-checklist';
import { ImageUploadScope } from '../../../../../../shared/components/image-selector/image-upload-scope';
import { SelectDirective } from '../../../../../../shared/directives/select/select';
import { CheckboxDirective } from '../../../../../../shared/directives/checkbox/checkbox';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { CharacterInformationTemplate } from "../../components/templates/character-information/character-information";
import { storyContentTypes } from "@common/quests/story-content-types";
import { afterNextRender, Component, computed, DestroyRef, effect, ElementRef, HostListener, inject, Injector, input, signal, untracked, viewChild } from '@angular/core';
import { of } from 'rxjs';
import { StoryPositionStore } from "../../state/story-position.store";
import { FormsModule } from '@angular/forms';
import { Location, NgTemplateOutlet } from '@angular/common';
import { DialogFocusDirective } from "../../../../../../shared/directives/dialog-focus/dialog-focus";
import { Entry, GAMES, WorkspaceStore } from "../../../../../../core/state/workspace.store";
import { StoryGuideHeader } from '../../components/header/story-guide-header';
import { PatchOverviewTemplate } from "../../components/templates/patch-overview/patch-overview";
import { StoryDividerTemplate } from "../../components/templates/divider/divider";
import { WorldQuestsTemplate } from "../../components/templates/world-quests/world-quests";
import { LoreTemplate } from "../../components/templates/lore/lore";
import { storyProgress } from "../../utils/story-progress";
import { storyTasks } from '@common/quests/story-group-progress';
import { isStoryDivider, storyCompletionKey, storyRowDone, storyTemplateFor } from "@common/quests/story-guide";
import { reworkMainQuestTemplate } from "@common/quests/main-quest";
import { ImageSelector } from "../../../../../../shared/components/image-selector/image-selector";
import { searchStoryGuides, StorySearchResult } from "../../utils/story-search";
import { emptyPatchOverview, validPatchOverview, trimPatchOverviewText, preparePatchGroups, storyImageUrl } from "@common/quests/story-template";
import { convertStoryTemplate } from '@common/quests/template-conversion';

@Component({providers: [ImageUploadScope, ChainEditState],
    selector: 'gg-story',
    imports: [SelectDirective, CheckboxDirective, FormsModule, NgTemplateOutlet, DialogFocusDirective, StoryGuideHeader, PatchOverviewTemplate, StoryDividerTemplate, WorldQuestsTemplate, LoreTemplate, CharacterInformationTemplate, ImageSelector],
    templateUrl: "./story.html",
    styleUrls: ["./story.scss", "./story-navigation.scss", "./story-editor-dialog.scss", "./navigation-group-dialog.scss", "./template-conversion.scss"],
    host: { '[style.--story-sticky-height]': "stickyHeight() + 'px'" },
})
export class Story {
    readonly chainEdit = inject(ChainEditState);
    readonly imageUploads = inject(ImageUploadScope);
    private readonly injector = inject(Injector);
    private readonly router = inject(Router);
    private readonly location = inject(Location);
    private readonly route = inject(ActivatedRoute);
    private readonly queryParams = toSignal(this.route.queryParamMap, { initialValue: this.route.snapshot.queryParamMap });
    private readonly routeParams = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
    private readonly fragment = toSignal(this.route.fragment ?? of(null), { initialValue: this.route.snapshot.fragment ?? null });
    readonly positions = inject(StoryPositionStore);
    private resumedTarget = '';
    private visitedContext = '';
    private scrollFrame: number | null = null;
    private rememberTarget(target: Element): void {
        if (this.editMode()) {return;}
        const entryId = target.closest<HTMLElement>('[data-story-entry]')?.dataset['storyEntry'];
        if (entryId && this.readableSubsections().some(entry => entry.id === entryId)) {
            this.positions.remember(this.game(), entryId, target.closest<HTMLElement>('[data-story-row]')?.dataset['storyRow']);
        }
    }
    @HostListener('click', ['$event'])
    rememberInteraction(event: MouseEvent): void {
        if (event.target instanceof Element) {this.rememberTarget(event.target);}
    }
    @HostListener('window:scroll')
    rememberScroll(): void {
        if (this.editMode() || this.scrollFrame !== null) {return;}
        this.scrollFrame = requestAnimationFrame(() => {
            this.scrollFrame = null;
            this.updateOutlineFromScroll();
            const content = this.host.nativeElement.querySelector('.story-subsections')?.getBoundingClientRect();
            if (!content || content.bottom <= 0) {return;}
            const y = Math.max(20, (this.header()?.readingOffset() ?? 0) + 32);
            const target = document.elementFromPoint(Math.min(window.innerWidth - 20, content.left + content.width / 2), y);
            if (target && this.host.nativeElement.contains(target)) {this.rememberTarget(target);}
        });
    }
    readonly searchQuery = signal('');
    readonly searchResults = computed(() => searchStoryGuides(this.store.entries(), this.game(), this.searchQuery()));
    readonly continueTarget = computed(() => {
        const game = this.game();
        const position = this.positions.updates()[game];
        const entries = this.store.entries().filter(entry => entry.game === game && entry.kind === 'story' && !isStoryDivider(entry))
            .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
        let first: { sectionId: string; target: string; fallback: string } | null = null;
        let reached = !position;
        for (const section of this.sections()) {
            for (const entry of entries) {
                if (entry.storySection !== section.id) {continue;}
                const fallback = 'story-content-' + entry.id;
                const data = storyTemplateFor(entry);
                const saved = position?.entryId === entry.id;
                if (saved && !position.rowId) {reached = true;}
                if (!data && !entry.completed && storyProgress([entry]).total) {
                    const item = { sectionId: section.id, target: fallback, fallback };
                    if (reached) {return item;}
                    first ??= item;
                }
                // Keep nested objectives beside their parent even when excluded from its progress count.
                const ordered = storyTasks(entry, data).flatMap(row => row.checklists?.length ? [row, ...rowChecklistTasks([row])] : [row]);
                const rows = new Map(ordered.map(row => [row.id, row]));
                for (const task of checklistTasks(data)) {rows.set(task.id, task);}
                for (const row of rows.values()) {
                    if (saved && row.id === position.rowId) {reached = true;}
                    if (storyCompletionKey(entry, row) === null || storyRowDone(entry, row)) {continue;}
                    const item = { sectionId: section.id, target: 'story-row-' + entry.id + '-' + row.id, fallback };
                    if (reached) {return item;}
                    first ??= item;
                }
            }
        }
        return first;
    });
    continueStory(): void {
        const target = this.continueTarget();
        if (!target) {return;}
        this.searchQuery.set('');
        this.incompleteOnly.set(false);
        if (this.active()?.id !== target.sectionId) {
            // The destination guide may be a new component. Let its fragment handler reveal the row.
            this.selectSection(target.sectionId, target.target);
            return;
        }
        afterNextRender(() => this.revealAndScroll(target.target, globalThis.undefined, target.fallback), { injector: this.injector });
    }
    openSearchResult(result: StorySearchResult): void {
        this.selectSection(result.sectionId);
        this.searchQuery.set('');
        this.incompleteOnly.set(false);
        afterNextRender(() => {
            this.revealAndScroll(result.target);
        }, { injector: this.injector });
    }
    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
    readonly header = viewChild(StoryGuideHeader);
    readonly stickyHeight = signal(72);
    readonly game = input.required<string>();
    readonly guideTitle = input('Story Guide');
    readonly guideIcon = input('');
    readonly gameName = input('');
    readonly updated = input('');
    readonly gameTitle = computed(() => this.gameName() || GAMES.find(game => game.id === this.game())?.name || this.game());
    readonly store = inject(WorkspaceStore);
    readonly selected = signal('');
    readonly dragId = signal('');
    readonly dropId = signal('');
    readonly dropAfter = signal(false);
    readonly reorderNotice = signal('');
    private dragPointer: number | null = null;
    private dragHandle: HTMLElement | null = null;

    startReorder(event: PointerEvent, entry: Entry): void {
        if (event.button !== 0 || !this.editMode() || this.busy()) {return;}
        event.preventDefault();
        this.dragHandle = event.currentTarget as HTMLElement;
        this.dragPointer = event.pointerId;
        this.dragHandle.setPointerCapture(event.pointerId);
        this.dragId.set(entry.id);
        this.reorderNotice.set(`Reordering ${entry.name || 'divider'}. Drop on a header to move it. Escape cancels.`);
    }
    @HostListener('document:pointermove', ['$event'])
    moveReorder(event: PointerEvent): void {
        if (this.dragPointer !== event.pointerId || !this.dragId()) {return;}
        event.preventDefault();
        const target = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>('[data-story-entry]');
        const valid = target && this.host.nativeElement.contains(target);
        this.dropId.set(valid ? target.dataset['storyEntry'] ?? '' : '');
        if (valid) {
            const bounds = target.getBoundingClientRect();
            this.dropAfter.set(event.clientY > bounds.top + bounds.height / 2);
        }
        const headerBottom = this.header()?.readingOffset() ?? 0;
        if (event.clientY < headerBottom + 35) {window.scrollBy(0, -20);}
        else if (event.clientY > window.innerHeight - 45) {window.scrollBy(0, 20);}
    }
    @HostListener('document:pointerup', ['$event'])
    async finishReorder(event: PointerEvent): Promise<void> {
        if (this.dragPointer !== event.pointerId) {return;}
        const source = this.dragId();
        const target = this.dropId();
        try {
            if (source && target && source !== target) {await this.reorderEntry(source, target, this.dropAfter());}
        } finally { this.cancelReorder(); }
    }
    @HostListener('document:pointercancel')
    @HostListener('document:keydown.escape')
    cancelReorder(): void {
        if (this.dragPointer !== null && this.dragHandle?.hasPointerCapture(this.dragPointer)) {
            this.dragHandle.releasePointerCapture(this.dragPointer);
        }
        this.dragPointer = null;
        this.dragHandle = null;
        this.dragId.set('');
        this.dropId.set('');
    }
    async reorderEntry(source: string, target: string, after: boolean): Promise<void> {
        if (!this.editMode() || this.busy() || source === target) {return;}
        const entries = [...this.subsections()];
        const moved = entries.find((entry) => entry.id === source);
        if (!moved || !entries.some((entry) => entry.id === target)) {return;}
        const siblings = entries.filter((entry) => entry.id !== source);
        siblings.splice(siblings.findIndex((entry) => entry.id === target) + (after ? 1 : 0), 0, moved);
        const updates = new Map(siblings.map((entry, order) => [entry.id, { ...entry, order }]));
        if (await this.store.replace(this.store.entries().map((entry) => updates.get(entry.id) ?? entry))) {
            this.reorderNotice.set(`Moved ${moved.name || 'divider'} to position ${siblings.findIndex((entry) => entry.id === source) + 1}.`);
            afterNextRender(() => {
                const section = [...this.host.nativeElement.querySelectorAll<HTMLElement>('[data-story-entry]')]
                    .find(element => element.dataset['storyEntry'] === source);
                const header = section?.querySelector<HTMLElement>('.story-section-header');
                const handle = header?.querySelector<HTMLButtonElement>('.story-drag-handle');
                if (!this.editMode() || !header || !handle) {return;}
                handle.focus({ preventScroll: true });
                header.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
            }, { injector: this.injector });
        } else {this.reorderNotice.set(this.store.error() || 'Could not save the new order.');}
    }
    async reorderWithKeyboard(event: KeyboardEvent, entry: Entry): Promise<void> {
        if (!['ArrowUp', 'ArrowDown'].includes(event.key)) {return;}
        event.preventDefault();
        const entries = this.subsections();
        const direction = event.key === 'ArrowUp' ? -1 : 1;
        const target = entries[entries.indexOf(entry) + direction];
        if (target) {await this.reorderEntry(entry.id, target.id, direction > 0);}
    }
    readonly canEdit = computed(() => this.store.canEdit?.() ?? true);
    readonly editMode = signal(false);
    readonly incompleteOnly = signal(false);
    readonly showCategoryProgress = signal(false);
    readonly isDivider = isStoryDivider;
    topicIcon(id: string): string {
        return ({ 'patch-overview': '◉', 'main-story': '▤', 'side-stories': '♧', 'world-quests': '◇',
            events: '✦', 'endgame-activity': '⚑', lore: '◈', 'character-information': '▣' } as Record<string, string>)[id] ?? '◇';
    }
    readonly resetting = signal(false);
    confirmReset = false;
    showEntry(entry: Entry): boolean {
        if (isStoryDivider(entry)) {return !this.incompleteOnly() || this.editMode();}
        if (!this.incompleteOnly() || this.editMode()) {return true;}
        const progress = storyProgress([entry]);
        return progress.completed < progress.total || checklistTasks(storyTemplateFor(entry)).some(row => !storyRowDone(entry, row));
    }
    async resetProgress(): Promise<void> {
        if (!this.confirmReset || this.busy()) {return;}
        this.resetting.set(true);
        try {
            if (await this.store.resetStoryProgress(this.game())) {this.positions.clearUpdate(this.game());this.confirmReset = false;}
        } finally { this.resetting.set(false); }
    }
    readonly activeOutline = signal('');
    readonly expandedOutline = signal('');
    outlineCollapsed(id: string): boolean { return this.expandedOutline() !== id; }
    updateOutlineFromScroll(): void {
        const top = Math.max(0, this.header()?.readingOffset() ?? 0);
        const center = top + (window.innerHeight - top) / 2;
        const selector = '[data-story-entry][id^="story-content-"]:not([data-story-divider])';
        const targets = [...this.host.nativeElement.querySelectorAll<HTMLElement>(selector)]
            .filter(target => target.getClientRects().length)
            .map(target => {
                const bounds = target.getBoundingClientRect();
                // A parent article includes attached templates; stop its own range where they begin.
                const child = target.querySelector<HTMLElement>(selector);
                const bottom = child ? Math.min(bounds.bottom, child.getBoundingClientRect().top) : bounds.bottom;
                return { target, top: bounds.top, bottom };
            })
            .filter(bounds => bounds.bottom > top && bounds.top < window.innerHeight && bounds.bottom > bounds.top);
        const nearest = targets.sort((a, b) => {
            const distance = (bounds: { top: number; bottom: number }) => Math.max(bounds.top - center, center - bounds.bottom, 0);
            return distance(a) - distance(b) || b.top - a.top;
        })[0];
        if (nearest) {this.activeOutline.set(nearest.target.id);}
    }
    outlineChapterActive(id: string, children: Entry[]): boolean {
        return this.activeOutline() === 'story-content-' + id ||
            (this.outlineCollapsed(id) && children.some(entry => this.activeOutline() === 'story-content-' + entry.id));
    }
    readonly outlineChapters = computed(() => {
        const entries = this.readableSubsections();
        const chapters: { entry: Entry | null; children: Entry[] }[] = [];
        for (const entry of entries) {
            if (['patch-overview', 'main-story'].includes(entry.category)) {chapters.push({ entry, children: [] });}
            else {
                if (!chapters.length) {chapters.push({ entry: null, children: [] });}
                chapters[chapters.length - 1].children.push(entry);
            }
        }
        return chapters.map(chapter => ({
            ...chapter,
            id: chapter.entry?.id ?? 'related-content',
            children: chapter.children.filter(entry => this.showEntry(entry)),
        })).filter(chapter => (chapter.entry && this.showEntry(chapter.entry)) || chapter.children.length);
    });
    toggleOutline(id: string): void {
        this.expandedOutline.update(current => current === id ? '' : id);
    }
    openOutlineChapter(event: Event, id: string, hasChildren: boolean): void {
        if (event instanceof MouseEvent && (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) {return;}
        this.expandedOutline.set(hasChildren ? id : '');
        this.jumpTo(event, 'story-content-' + id);
    }
    collapseOutline(): void {
        const id = this.expandedOutline();
        this.expandedOutline.set('');
        const toggle = [...this.host.nativeElement.querySelectorAll<HTMLButtonElement>('.outline-toggle')]
            .find(button => button.getAttribute('aria-controls') === 'outline-children-' + id);
        toggle?.focus({ preventScroll: true });
    }
    private readonly links = computed(() => storyLinks(this.subsections(), this.game()));
    private readonly anchors = computed(() => {
        const links = this.links();
        const byFragment = new Map<string, string>();
        const byAnchor = new Map<string, string>();
        for (const entry of this.subsections()) {
            const slug = links.fragment(entry);
            const anchor = 'story-content-' + entry.id;
            byFragment.set(slug, anchor);
            byAnchor.set(anchor, slug);
            byAnchor.set('story-template-' + entry.id, slug);
        }
        return { byFragment, byAnchor };
    });
    outlineHref(id: string): string {
        const section = this.active();
        const params = this.queryParams();
        const queryParams = Object.fromEntries(params.keys.filter(key => key !== 'section').map(key => [key, params.getAll(key)]));
        const url = this.router.createUrlTree(['/', this.game(), 'story', ...(section ? [this.sectionSlug(section)] : [])], {
            queryParams, fragment: this.anchors().byAnchor.get(id) ?? id,
        });
        return this.location.prepareExternalUrl(this.router.serializeUrl(url));
    }
    hasTemplate(entry: Entry): boolean {
        return ['patch-overview', 'main-story', 'side-stories', 'world-quests', 'lore', 'character-information', 'events', 'endgame-activity', 'divider'].includes(entry.category);
    }
    attachedQuests(entry: Entry): Entry[] {
        if (this.editMode() || !['main-story', 'side-stories', 'patch-overview', 'events'].includes(entry.category)) {return [];}
        const entries = this.subsections();
        const attached: Entry[] = [];
        for (let i = entries.indexOf(entry) + 1; i < entries.length && ['world-quests', 'lore', 'character-information'].includes(entries[i].category); i++) {attached.push(entries[i]);}
        return attached;
    }
    displayedSubsections(): Entry[] {
        const entries = this.subsections();
        const attached = new Set(entries.flatMap((entry) => this.attachedQuests(entry)).map((entry) => entry.id));
        return entries.filter((entry) => !attached.has(entry.id) &&
            (this.showEntry(entry) || this.attachedQuests(entry).some((quest) => this.showEntry(quest))));
    }

    jumpTo(event: Event, id: string): void {
        if (event instanceof MouseEvent && (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) {return;}
        const target = document.getElementById(id);
        if (!target || !this.host.nativeElement.contains(target)) {return;}
        event.preventDefault();
        this.selectOutlineTarget(target);
        this.rememberTarget(target);
        target.scrollIntoView({
            block: 'start',
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'instant'
                : 'smooth',
        });
        target.focus({ preventScroll: true });
        // Keep native link behavior for sharing and history, while retaining our sticky-header scroll offset.
        this.resumedTarget = `${this.game()}/${this.active()?.id}/${id}`;
        const section = this.active();
        this.router.navigate(section ? ['/', this.game(), 'story', this.sectionSlug(section)] : [], {
            relativeTo: this.route, queryParams: { section: null }, queryParamsHandling: 'merge', fragment: this.anchors().byAnchor.get(id) ?? id,
        })
            .catch(() => {
                this.resumedTarget = '';
                this.store.error.set('Could not update the story link.');
            });
    }
    private selectOutlineTarget(target: HTMLElement): void {
        const entry = target.closest<HTMLElement>('[data-story-entry]');
        if (!entry) {return;}
        this.activeOutline.set(entry.id);
        const chapter = this.outlineChapters().find(chapter => chapter.entry?.id === entry.dataset['storyEntry'] ||
            chapter.children.some(child => child.id === entry.dataset['storyEntry']));
        this.expandedOutline.set(chapter?.entry && chapter.children.length ? chapter.id : '');
    }
    private revealAndScroll(id: string, behavior: ScrollBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', fallback?: string): void {
        document.dispatchEvent(new CustomEvent('story-guide-reveal', { detail: id }));
        requestAnimationFrame(() => {
            const target = document.getElementById(id) ?? (fallback ? document.getElementById(fallback) : null);
            if (!target || !this.host.nativeElement.contains(target)) {return;}
            this.selectOutlineTarget(target);
            target.scrollIntoView({ block: 'start', behavior });
            target.focus({ preventScroll: true });
            this.rememberTarget(target);
        });
    }
    readonly topics = computed(() => storyContentTypes(this.game()));
    readonly sortedTopics = computed(() =>
        [...this.topics()].sort((a, b) => a.title.localeCompare(b.title)),
    );
    readonly sections = computed(() =>
        this.store
            .entries()
            .filter((entry) => entry.game === this.game() && entry.kind === 'story-category')
            .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name)),
    );
    readonly active = computed<Entry | undefined>(
        () =>
            this.sections().find((section) => this.routeParams().get('section')
                ? this.sectionSlug(section) === this.routeParams().get('section')
                : section.id === (this.queryParams().get('section') ?? this.selected())) ?? this.sections()[0],
    );
    readonly subsections = computed(() =>
        this.store
            .entries()
            .filter(
                (entry) =>
                    entry.game === this.game() &&
                    entry.kind === 'story' &&
                    entry.storySection === this.active()?.id,
            )
            .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name)),
    );
    readonly busy = computed(
        () => !this.store.initialized() || this.store.loading() || this.store.saving() || this.imageUploads.busy(),
    );
    readonly readableSubsections = computed(() => this.subsections().filter(entry => !isStoryDivider(entry)));
    readonly progressCircles = computed(() => {
        const entries = this.readableSubsections();
        return [
            { id: 'overall', title: 'Overall', ...storyProgress(entries) },
            ...this.topics().filter((topic) => entries.some((entry) => entry.category === topic.id))
                .map((topic) => ({ ...topic, ...storyProgress(entries.filter((entry) => entry.category === topic.id)) })),
        ];
    });
    private readonly editorState = signal<Entry | null>(null);
    get editor(): Entry | null {return this.editorState();}
    set editor(entry: Entry | null) {this.editorState.set(entry);}
    isNewSubsection(): boolean {
        return this.editor?.kind === 'story' && !this.store.entries().some((entry) => entry.id === this.editor!.id);
    }
    validNewSubsection(): boolean {
        const entry = this.editor;
        return !!entry && (isStoryDivider(entry) || (!!entry.name.trim() && entry.name.length <= 200)) &&
            this.topics().some((topic) => topic.id === entry.category) &&
            this.sections().some((section) => section.id === entry.storySection);
    }
    deleting: Entry | null = null;
    error = '';

    constructor() {
        let outlineContext = '';
        effect(() => {
            const context = `${this.game()}/${this.active()?.id ?? ''}`;
            if (context !== outlineContext) {
                outlineContext = context;
                this.expandedOutline.set('');
                this.activeOutline.set('');
            }
        });
        inject(DestroyRef).onDestroy(() => { if (this.scrollFrame !== null) {cancelAnimationFrame(this.scrollFrame);} });
        effect(() => {
            const entries = this.readableSubsections();
            if (this.editMode() || this.fragment() || !entries.length) {return;}
            const game = this.game();
            const context = `${game}/${this.active()?.id ?? ''}`;
            if (this.visitedContext === context) {return;}
            this.visitedContext = context;
            // A different tab's reading position must not trigger a write back from this tab.
            untracked(() => {
                const remembered = this.positions.positions()[game];
                const valid = entries.some(entry => entry.id === remembered?.entryId);
                this.positions.remember(game, valid ? remembered.entryId : entries[0].id, valid ? remembered.rowId : globalThis.undefined, true);
            });
        });
        effect(() => {
            const incoming = this.fragment();
            if (!incoming) {this.resumedTarget = '';return;}
            const {byFragment, byAnchor} = this.anchors();
            const slug = byAnchor.get(incoming) ?? incoming;
            const anchor = byFragment.get(slug) ?? incoming;
            const section = this.active();
            if (!section || !anchor.startsWith('story-')) {this.resumedTarget = '';return;}
            const key = this.game() + '/' + section.id + '/' + anchor;
            if (byFragment.has(slug) && (incoming !== slug || this.queryParams().has('section'))) {
                this.router.navigate(['/', this.game(), 'story', this.sectionSlug(section)], {
                    queryParams: {section: null}, queryParamsHandling: 'merge', fragment: slug, replaceUrl: true,
                }).catch(() => this.store.error.set('Could not update the story link.'));
            }
            if (key === this.resumedTarget) {return;}
            this.incompleteOnly.set(false);
            afterNextRender(() => {
                const saved = this.continueTarget();
                const fallback = saved?.target === anchor && saved.sectionId === section.id ? saved.fallback : globalThis.undefined;
                if (!fallback && !document.getElementById(anchor)) {return;}
                this.resumedTarget = key;
                this.revealAndScroll(anchor, 'instant', fallback);
            }, { injector: this.injector });
        });
        effect(() => {
            const game = this.game();
            const section = this.queryParams().get('section');
            try {
                this.selected.set(section ?? localStorage.getItem(`gg-story-tab-v1:${game}`) ?? '');
            } catch {
                this.selected.set(section ?? '');
            }
        });
        effect(() => {
            this.game();
            this.searchQuery.set('');
            this.cancelReorder();
            this.editMode.set(false);
            this.confirmReset = false;
            this.editor = null;
            this.deleting = null;
        });
    }

    sectionSlug(section: Entry): string {
        return storySectionSlug(section, this.sections());
    }

    selectSection(id: string, fragment?: string): void {
        const section = this.sections().find((section) => section.id === id);
        if (!section) {return;}
        this.router.navigate(['/', this.game(), 'story', this.sectionSlug(section)], {
            queryParams: { section: null },
            queryParamsHandling: 'merge',
            ...(fragment ? { fragment } : { preserveFragment: this.active()?.id === id }),
        }).catch(() => this.store.error.set('Could not navigate to this story section.'));
        this.selected.set(id);
        if (!this.editMode()) {
            const first = this.store.entries().filter(entry => entry.game === this.game() && entry.kind === 'story' && !isStoryDivider(entry) && entry.storySection === id)
                .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name))[0];
            if (first) {this.positions.remember(this.game(), first.id);}
        }
        try {
            localStorage.setItem(`gg-story-tab-v1:${this.game()}`, id);
        } catch {
            // Navigation still works when browser storage is unavailable.
        }
    }

    toggleEditMode(): void {
        if (!this.canEdit() || this.busy() || this.editor || this.deleting) {return;}
        this.editMode.update((value) => !value);
    }

    topic(entry: Entry) {
        return this.topics().find((topic) => topic.id === entry.category) ?? this.topics()[1];
    }
    isNewEntry(entry: Entry): boolean {
        return !this.store.entries().some(saved => saved.id === entry.id);
    }
    editorTitle(entry: Entry): string {
        const existing = !this.isNewEntry(entry);
        if (isStoryDivider(entry)) {return existing ? 'Edit Divider' : 'Create Divider';}
        if (entry.kind === 'story-category') {
            return existing ? 'Edit Navigation Group' : 'Create Navigation Group';
        }
        return existing ? 'Edit Subsection' : 'Create Subsection';
    }
    iconUrl(icon: string): string | null {
        return storyImageUrl(icon);
    }
    open(kind: 'story' | 'story-category', entry?: Entry): void {
        if (!this.editMode() || this.busy()) {return;}
        this.pendingConversion = null; this.conversionUndo = null; this.conversionNotice = '';
        this.error = '';
        const siblings = kind === 'story' ? this.subsections() : this.sections();
        this.editor = entry
            ? structuredClone(entry)
            : {
                  id: generateId(catalogTypes[kind]),
                  game: this.game(),
                  kind,
                  name: '',
                  icon: '',
                  notes: '',
                  category: kind === 'story' ? 'main-story' : '',
                  ...(kind === 'story' ? { storySection: this.active()?.id } : {}),
                  order: siblings.length ? Math.max(...siblings.map((item) => item.order)) + 1 : 0,
                  quantity: 0,
                  target: 0,
                  rarity: 1,
                  members: [],
                  requirements: [],
                  completed: false,
                  day: '',
              };
        this.setTopic(this.editor, this.editor.category);
    }
    pendingConversion: ReturnType<typeof convertStoryTemplate> | null = null;
    conversionUndo: Entry | null = null;
    conversionNotice = '';
    requestTemplate(entry: Entry, topic: string): void {
        if (topic === entry.category) {return;}
        const result = convertStoryTemplate(entry, topic);
        if (result.requiresConfirmation && !this.isNewEntry(entry)) {this.pendingConversion = result;}
        else {this.applyConversion(result);}
    }
    applyConversion(result = this.pendingConversion): void {
        if (!result || !this.editor) {return;}
        const existing = !this.isNewEntry(this.editor);
        this.conversionUndo = existing ? structuredClone(this.editor) : null;
        this.editor = result.entry;
        this.pendingConversion = null;
        this.conversionNotice = existing ? 'Template changed. Content, completion and calendar references are retained. Save to apply.' : '';
    }
    undoTemplateConversion(): void {
        if (this.conversionUndo) {this.editor = this.conversionUndo;}
        this.conversionUndo = null; this.pendingConversion = null; this.conversionNotice = '';
    }
    setTopic(entry: Entry, topic: string): void {
        if (entry.storyContent) {return;}
        entry.category = topic;
        if (topic === 'character-information') {
            entry.characterInformation ??= emptyPatchOverview();
        }
        if (topic === 'lore') {
            entry.lore ??= emptyPatchOverview();
        }
        if (topic === 'world-quests') {
            entry.worldQuests ??= emptyPatchOverview();
        }
        if (topic === 'side-stories') {
            entry.sideStories ??= emptyPatchOverview();
            entry.sideStories = reworkMainQuestTemplate(entry.sideStories, entry.name).template;
        }
        if (topic === 'endgame-activity') {
            entry.storyContent = entry.eventStory ?? emptyPatchOverview();
            delete entry.eventStory;
            preparePatchGroups(entry.storyContent);
        }
        if (topic === 'events') {
            entry.eventStory ??= emptyPatchOverview();
            preparePatchGroups(entry.eventStory);
        }
        if (topic === 'main-story') {
            entry.mainStory ??= emptyPatchOverview();
            entry.mainStory = reworkMainQuestTemplate(entry.mainStory, entry.name).template;
        }
        if (topic === 'patch-overview') {
            entry.patchOverview ??= emptyPatchOverview();
            preparePatchGroups(entry.patchOverview);
        }
        if (this.editor === entry) {this.editor = { ...entry };}
    }
    async save(): Promise<void> {
        if (this.chainEdit.active()) {return;}
        const entry = this.editor;
        if (!entry || !this.editMode() || this.busy() || this.pendingConversion) {return;}
        if (this.isNewSubsection() && !this.validNewSubsection()) {
            this.error = isStoryDivider(entry) ? 'Choose a navigation category for this divider.' : 'Choose a content template and navigation category, and enter a section title.';
            return;
        }
        entry.name = isStoryDivider(entry) ? '' : entry.name.trim();
        entry.notes = entry.notes.trim();
        if (entry.icon !== globalThis.undefined) {entry.icon = entry.icon.trim();}
        if (entry.sectionImageUrl !== globalThis.undefined) {
            entry.sectionImageUrl = entry.sectionImageUrl.trim();
            if (entry.sectionImageUrl && !storyImageUrl(entry.sectionImageUrl)) {
                this.error = 'Choose an uploaded section image or enter an HTTP(S) image URL.';
                return;
            }
        }
        if (entry.patchOverview) {trimPatchOverviewText(entry.patchOverview);}
        if (entry.storyContent) {trimPatchOverviewText(entry.storyContent);}
        if (entry.mainStory) {trimPatchOverviewText(entry.mainStory);}
        if (entry.worldQuests) {trimPatchOverviewText(entry.worldQuests);}
        if (entry.lore) {trimPatchOverviewText(entry.lore);}
        if (entry.sideStories) {trimPatchOverviewText(entry.sideStories);}
        if (entry.characterInformation) {trimPatchOverviewText(entry.characterInformation);}
        if (entry.eventStory) {trimPatchOverviewText(entry.eventStory);}
        if (!validPatchOverview(entry.storyContent) || !validPatchOverview(entry.lore) || !validPatchOverview(entry.eventStory) || !validPatchOverview(entry.characterInformation) || !validPatchOverview(entry.sideStories) || !validPatchOverview(entry.worldQuests) || !validPatchOverview(entry.patchOverview) || !validPatchOverview(entry.mainStory)) {
            this.error =
                'Check the content template: give each group a name, select uploaded images or use HTTP(S) image URLs, use HTTP(S) source and content links, and enter media durations as minutes:seconds or hours:minutes:seconds.';
            return;
        }
        if ((!isStoryDivider(entry) && !entry.name.trim()) || !Number.isSafeInteger(entry.order) || entry.order < 0) {
            this.error = 'Enter a title and a non-negative integer order.';
            return;
        }
        if (
            entry.kind === 'story' &&
            !this.sections().some((section) => section.id === entry.storySection)
        ) {
            this.error = 'Choose a navigation category.';
            return;
        }
        try { await this.imageUploads.commit(); } catch (error) { this.error = error instanceof Error ? error.message : 'Could not upload images.'; return; }
        if (await this.store.save({ ...entry, name: entry.name.trim() })) {
            this.selectSection(entry.kind === 'story-category' ? entry.id : entry.storySection!);
            this.editor = null;
        } else {this.error = this.store.error();}
    }
    async remove(): Promise<void> {
        if (
            this.editMode() &&
            this.deleting &&
            !this.busy() &&
            (await this.store.remove(this.deleting.id))
        )
            {this.deleting = null;}
    }
    async toggle(entry: Entry): Promise<void> {
        if (await this.store.save({ ...entry, completed: !entry.completed })) {
            this.positions.recordUpdate(entry.game, entry.id);
        }
    }
    async move(direction: number): Promise<void> {
        const sections = [...this.sections()];
        const index = sections.findIndex((section) => section.id === this.active()?.id);
        const target = index + direction;
        if (!this.editMode() || this.busy() || index < 0 || target < 0 || target >= sections.length)
            {return;}
        [sections[index], sections[target]] = [sections[target], sections[index]];
        const updates = new Map(
            sections.map((section, order) => [section.id, { ...section, order }]),
        );
        await this.store.replace(
            this.store.entries().map((entry) => updates.get(entry.id) ?? entry),
        );
    }
    navigateTabs(event: KeyboardEvent): void {
        const sections = this.sections();
        const index = sections.findIndex((section) => section.id === this.active()?.id);
        let target: number;
        switch (event.key) {
            case 'ArrowRight':
                target = (index + 1) % sections.length;
                break;
            case 'ArrowLeft':
                target = (index - 1 + sections.length) % sections.length;
                break;
            case 'Home':
                target = 0;
                break;
            case 'End':
                target = sections.length - 1;
                break;
            default:
                return;
        }
        event.preventDefault();
        this.selectSection(sections[target].id);
        (event.currentTarget as HTMLElement)
            .querySelectorAll<HTMLButtonElement>('[role="tab"]')[target]?.focus();
    }
}

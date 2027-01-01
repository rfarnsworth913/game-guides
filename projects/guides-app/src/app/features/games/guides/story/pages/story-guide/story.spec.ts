import { storyChecklistFixture } from '@common/testing/story-checklist-fixture';
import { BehaviorSubject } from 'rxjs';
import { ActivatedRoute, convertToParamMap, Router, provideRouter } from '@angular/router';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ImageSelector } from "../../../../../../shared/components/image-selector/image-selector";
import { Story } from "./story";
import { Entry, WorkspaceStore } from "../../../../../../core/state/workspace.store";
import { emptyPatchOverview } from "@common/quests/story-template";

describe('Story incomplete filter', () => {
    afterEach(() => vi.unstubAllGlobals());
    it('creates, reorders and deletes an unnamed divider without tracking or navigating to it', async () => {
        vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));
        const section: Entry = { id: 'section', game: 'genshin', kind: 'story-category', name: 'Mondstadt',
            notes: '', quantity: 0, target: 0, rarity: 1, category: '', members: [], requirements: [], completed: false, order: 0, day: '' };
        const quest: Entry = { ...section, id: 'quest', kind: 'story', storySection: section.id, name: 'Prologue', category: 'main-story' };
        const entries = signal([section, quest]);
        const save = vi.fn(async (entry: Entry) => { entries.update(all => [...all.filter(item => item.id !== entry.id), entry]); return true; });
        const replace = vi.fn(async (next: Entry[]) => { entries.set(next); return true; });
        const remove = vi.fn(async (id: string) => { entries.update(all => all.filter(item => item.id !== id)); return true; });
        TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: WorkspaceStore, useValue: {
            entries, initialized: signal(true), loading: signal(false), saving: signal(false), error: signal(''), save, replace, remove,
        } }] });
        vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
        const fixture = TestBed.createComponent(Story);
        fixture.componentRef.setInput('game', 'genshin');
        fixture.detectChanges();
        const component = fixture.componentInstance;
        const root = fixture.nativeElement as HTMLElement;
        component.editMode.set(true);
        component.open('story');
        component.setTopic(component.editor!, 'divider');
        fixture.changeDetectorRef.markForCheck();
        fixture.detectChanges();
        await fixture.whenStable();
        expect(root.querySelector('[name=title]')).toBeNull();
        expect(root.querySelector('#story-editor-title')?.textContent).toContain('Create Divider');
        expect(component.validNewSubsection()).toBe(true);
        const id = component.editor!.id;
        await component.save();
        fixture.detectChanges();
        expect(save).toHaveBeenCalledWith(expect.objectContaining({ id, name: '', category: 'divider', storySection: section.id }));
        const divider = entries().find(entry => entry.id === id)!;
        const header = root.querySelector<HTMLElement>('.story-divider-section .story-section-header')!;
        header.scrollIntoView = vi.fn();
        await component.reorderEntry(id, quest.id, false);
        fixture.detectChanges();
        await fixture.whenStable();
        expect(component.subsections()[0].id).toBe(id);
        expect(header.scrollIntoView).toHaveBeenCalledWith({ block: 'center', behavior: 'instant' });
        expect(root.querySelector('.story-divider-section input[type=checkbox]')).toBeNull();
        expect(root.querySelector('.story-divider-section .story-drag-handle')).not.toBeNull();
        component.editMode.set(false);
        fixture.detectChanges();
        expect(root.querySelector('.story-divider-section [role=separator]')).not.toBeNull();
        expect(root.querySelector('.story-divider-section .story-section-header')).toBeNull();
        expect(component.outlineChapters().flatMap(chapter => [chapter.entry, ...chapter.children]).some(entry => entry?.id === id)).toBe(false);
        expect(component.readableSubsections().map(entry => entry.id)).toEqual([quest.id]);
        expect(root.querySelector('.guide-directories')).toBeNull();
        component.incompleteOnly.set(true);
        expect(component.showEntry(divider)).toBe(false);
        component.editMode.set(true);
        component.deleting = divider;
        await component.remove();
        expect(remove).toHaveBeenCalledWith(id);
        expect(entries().map(entry => entry.id)).toEqual([section.id, quest.id]);
    });
    it('edits a navigation icon with the compact picker and renders uploaded icons after saving', async () => {
        const section: Entry = { id: 'section', game: 'genshin', kind: 'story-category', name: 'Mondstadt', icon: '*',
            notes: '', quantity: 0, target: 0, rarity: 1, category: '', members: [], requirements: [], completed: false, order: 0, day: '' };
        const entries = signal([section]);
        const save = vi.fn(async (entry: Entry) => { entries.set([entry]); return true; });
        TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: WorkspaceStore, useValue: {
            entries, initialized: signal(true), loading: signal(false), saving: signal(false), error: signal(''), save,
        } }] });
        vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
        const fixture = TestBed.createComponent(Story);
        fixture.componentRef.setInput('game', 'genshin');
        fixture.detectChanges();
        const component = fixture.componentInstance;
        component.editMode.set(true);
        component.open('story-category', section);
        fixture.changeDetectorRef.markForCheck();
        fixture.detectChanges();
        await fixture.whenStable();
        const root = (fixture.nativeElement as HTMLElement) as HTMLElement;
        expect(root.querySelector('.navigation-group-modal')?.getAttribute('aria-describedby')).toBe('story-navigation-description');
        expect(root.querySelector('#story-editor-title')?.textContent).toBe('Edit Navigation Group');
        const banner = fixture.debugElement.query(By.css('.navigation-group-banner gg-image-selector')).componentInstance as ImageSelector;
        expect(banner.banner()).toBe(true);
        expect(banner.preset()).toBe('header-background');
        banner.value.set('/api/games/genshin/images/mondstadt-banner.webp');
        expect(component.editor?.sectionImageUrl).toBe('/api/games/genshin/images/mondstadt-banner.webp');
        expect(section.sectionImageUrl).toBeUndefined();
        expect(root.querySelector('.navigation-category-icon > span')?.textContent).toBe('Icon or Icon URL');
        expect(root.querySelector('.navigation-category-icon .compact-icon-button')).not.toBeNull();
        const picker = fixture.debugElement.query(By.css('.navigation-category-icon gg-image-selector')).componentInstance as ImageSelector;
        expect(picker.compact()).toBe(true);
        expect(picker.value()).toBe('*');
        picker.pending.set({ name: 'mondstadt.webp', url: '/api/games/genshin/images/mondstadt.webp' });
        picker.useSelected();
        fixture.detectChanges();
        expect(component.editor?.icon).toBe('/api/games/genshin/images/mondstadt.webp');
        expect(section.icon).toBe('*');
        expect(save).not.toHaveBeenCalled();
        await component.save();
        fixture.detectChanges();
        expect(save).toHaveBeenCalledWith(expect.objectContaining({ icon: '/api/games/genshin/images/mondstadt.webp', sectionImageUrl: '/api/games/genshin/images/mondstadt-banner.webp' }));
        expect(root.querySelector('#story-tab-section img')?.getAttribute('src')).toBe('/api/games/genshin/images/mondstadt.webp');
        expect(component.iconUrl('https://example.com/icon.png')).toBe('https://example.com/icon.png');
        expect(component.iconUrl('*')).toBeNull();
// eslint-disable-next-line no-script-url -- Intentional unsafe URL fixture verifies rejection.
        expect(component.iconUrl('javascript:alert(1)')).toBeNull();
        expect(component.iconUrl('/api/games/genshin/images/../secret.png')).toBeNull();
    });
    it('nests related templates beneath the preceding patch or main story in the outline', () => {
        const section: Entry = { id: 'section', game: 'genshin', kind: 'story-category', name: 'Mondstadt',
            notes: '', quantity: 0, target: 0, rarity: 0, category: '', members: [], requirements: [],
            completed: false, order: 0, day: '' };
        const entry = (id: string, category: string, order: number): Entry => ({
            ...section, id, name: id, kind: 'story', storySection: section.id, category, order,
        });
        const entries = signal([section, entry('patch', 'patch-overview', 0),
            entry('event', 'events', 1), entry('side-story', 'side-stories', 1.5), entry('main', 'main-story', 2),
            entry('world', 'world-quests', 3), entry('character', 'character-information', 4),
            entry('later-event', 'events', 5), entry('later-world', 'world-quests', 6)]);
        TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: WorkspaceStore, useValue: {
            entries, initialized: signal(true), loading: signal(false), saving: signal(false), error: signal(''),
        } }] });
        const fixture = TestBed.createComponent(Story);
        fixture.componentRef.setInput('game', 'genshin');
        fixture.detectChanges();
        const component = fixture.componentInstance;
        expect(component.outlineChapters().map(chapter => [chapter.id, chapter.children.map(child => child.id)]))
            .toEqual([['patch', ['event', 'side-story']], ['main', ['world', 'character', 'later-event', 'later-world']]]);
        const root = (fixture.nativeElement as HTMLElement) as HTMLElement;
        expect(root.querySelectorAll('.outline-chapter').length).toBe(2);
        expect([...root.querySelectorAll<HTMLElement>('.outline-children')].every(children => children.inert && children.getAttribute('aria-hidden') === 'true')).toBe(true);
        expect(root.querySelector('.guide-directories')).toBeNull();
        expect(root.querySelector('.story-outline h3')?.textContent).toBe('Story Navigation');
        expect(root.querySelector('.outline-number')).toBeNull();
        expect(root.querySelector('.outline-chapter-heading small')).toBeNull();
        expect(root.querySelector('.outline-toggle svg')).not.toBeNull();
        expect(root.querySelector('.outline-book')).not.toBeNull();
        const navigate = vi.spyOn(component, 'jumpTo').mockImplementation(() => {});
        root.querySelector<HTMLAnchorElement>('.outline-chapter-heading a')!.click();
        fixture.detectChanges();
        expect(navigate).toHaveBeenCalledWith(expect.any(Event), 'story-content-patch');
        expect(component.outlineCollapsed('patch')).toBe(false);
        navigate.mockRestore();
        root.querySelector<HTMLButtonElement>('[aria-controls="outline-children-main"]')!.click();
        fixture.detectChanges();
        expect(component.outlineCollapsed('patch')).toBe(true);
        expect(component.outlineCollapsed('main')).toBe(false);
        expect(root.querySelector<HTMLElement>('#outline-children-patch')?.inert).toBe(true);
        expect(root.querySelector<HTMLElement>('#outline-children-main')?.inert).toBe(false);
        expect(root.querySelectorAll('.outline-children.expanded')).toHaveLength(1);
        expect(root.querySelector('.outline-group a[href$="#world"]')).not.toBeNull();
        expect(root.querySelector('#story-content-world')).not.toBeNull();
        const operator = root.querySelector('.outline-group[data-story-topic="character-information"] .outline-secondary');
        expect(operator?.textContent).toContain('character');
        expect(operator?.querySelector('.outline-type-icon')?.getAttribute('data-story-topic')).toBe('character-information');
        expect(root.querySelector('.outline-group[data-story-topic="character-information"] button')).toBeNull();
        expect(root.querySelector('.outline-group button')).toBeNull();
        expect(root.querySelectorAll('.outline-secondary').length).toBe(6);
        const contentOrder = [...root.querySelectorAll('.story-subsections [id^="story-content-"]')].map(element => '#' + element.id.replace('story-content-', ''));
        const navigationOrder = [...root.querySelectorAll<HTMLAnchorElement>('.story-outline a')].map(element => new URL(element.href).hash);
        expect(navigationOrder).toEqual(contentOrder);
        expect([...root.querySelectorAll('.outline-secondary')].every(link => link.querySelector('.outline-type-icon'))).toBe(true);
        expect(root.querySelectorAll('.outline-chapter-heading .outline-type-icon').length).toBe(2);
        root.querySelector<HTMLButtonElement>('[aria-controls="outline-children-main"]')!.click();
        fixture.detectChanges();
        expect(root.querySelectorAll('.outline-children.expanded')).toHaveLength(0);
        expect(component.expandedOutline()).toBe('');
        entries.set([section, entry('world-only', 'world-quests', 0)]);
        fixture.detectChanges();
        expect(component.outlineChapters()[0].entry).toBeNull();
        expect(root.querySelector('.outline-group a')?.textContent).toContain('world-only');
        expect(root.querySelector('.outline-chapter-heading')).toBeNull();
        expect(root.querySelector<HTMLElement>('.outline-children')?.inert).toBe(false);
        entries.set([section, entry('main-only', 'main-story', 0)]);
        fixture.detectChanges();
        expect(root.querySelector('.outline-toggle')).toBeNull();
    });
    it('tracks content at the visible viewport center, separating attached content from its parent', () => {
        const viewportHeight = vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(800);
        const section: Entry = { id: 'section', game: 'genshin', kind: 'story-category', name: 'Mondstadt',
            notes: '', quantity: 0, target: 0, rarity: 0, category: '', members: [], requirements: [],
            completed: false, order: 0, day: '' };
        const first: Entry = { ...section, id: 'first', kind: 'story', storySection: section.id, category: 'main-story' };
        const second: Entry = { ...first, id: 'second', category: 'world-quests', order: 1 };
        TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: WorkspaceStore, useValue: {
            entries: signal([section, first, second]), initialized: signal(true), loading: signal(false),
            saving: signal(false), error: signal(''),
        } }] });
        const fixture = TestBed.createComponent(Story);
        fixture.componentRef.setInput('game', 'genshin');
        fixture.detectChanges();
        const root = (fixture.nativeElement as HTMLElement) as HTMLElement;
        const rect = (top: number, bottom: number) => ({ top, bottom } as DOMRect);
        fixture.componentInstance.header()!.compact.set(true);
        vi.spyOn(root.querySelector<HTMLElement>('.story-sticky-header')!, 'getBoundingClientRect').mockReturnValue(rect(0, 100));
        const parent = root.querySelector<HTMLElement>('#story-content-first')!;
        const child = root.querySelector<HTMLElement>('#story-content-second')!;
        for (const target of [parent, child]) {vi.spyOn(target, 'getClientRects').mockReturnValue([rect(0, 500)] as unknown as DOMRectList);}
        const center = 100 + (window.innerHeight - 100) / 2;
        vi.spyOn(parent, 'getBoundingClientRect').mockReturnValue(rect(-300, center + 300));
        const childBounds = vi.spyOn(child, 'getBoundingClientRect').mockReturnValue(rect(center + 50, center + 300));
        fixture.componentInstance.updateOutlineFromScroll();
        expect(fixture.componentInstance.activeOutline()).toBe(parent.id);
        childBounds.mockReturnValue(rect(center - 10, center + 300));
        fixture.componentInstance.updateOutlineFromScroll();
        expect(fixture.componentInstance.activeOutline()).toBe(child.id);
        fixture.detectChanges();
        expect(root.querySelector('.outline-chapter-heading a.active')).not.toBeNull();
        fixture.componentInstance.toggleOutline(first.id);
        fixture.detectChanges();
        expect(root.querySelector('.outline-group a.active')?.getAttribute('href')).toBe('/genshin/story/mondstadt#mondstadt-2');
        expect(root.querySelector('.outline-group a.active')?.getAttribute('aria-current')).toBe('location');
        expect(root.querySelector('.outline-chapter-heading.active')).toBeNull();
        fixture.componentInstance.collapseOutline();
        expect(fixture.componentInstance.expandedOutline()).toBe('');
        viewportHeight.mockRestore();
    });
    it('blocks submission during a chain draft and discards parent edits on cancel', async () => {
        const entry: Entry = { id: 'saved', game: 'genshin', kind: 'story', category: 'main-story', name: 'Existing quest',
            mainStory: { ...emptyPatchOverview(), groups: [{ id: 'chain', title: 'Chapter' }] },
            notes: '', quantity: 0, target: 0, rarity: 1, members: [], requirements: [], completed: false, order: 0, day: '' };
        const save = vi.fn();
        TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: WorkspaceStore, useValue: {
            save, entries: signal([entry]), initialized: signal(true), loading: signal(false), saving: signal(false), error: signal(''),
        } }] });
        const fixture = TestBed.createComponent(Story);
        fixture.componentRef.setInput('game', 'genshin');
        fixture.detectChanges();
        const component = fixture.componentInstance;
        component.editMode.set(true);
        component.open('story', entry);
        fixture.detectChanges();
        const root = fixture.nativeElement as HTMLElement;
        root.querySelector<HTMLButtonElement>('[data-editor-group="chain"] .editor-group-link')!.click();
        fixture.detectChanges();
        root.querySelector<HTMLButtonElement>('.chain-settings .add')!.click();
        fixture.detectChanges();
        expect(component.chainEdit.active()).toBe('Chapter');
        expect(root.querySelector<HTMLButtonElement>('.modal-actions button[type=submit]')?.disabled).toBe(true);
        await component.save();
        expect(save).not.toHaveBeenCalled();
        const field = root.querySelector<HTMLTextAreaElement>('.chain-settings textarea')!;
        field.value = 'Reach rank 8';
        field.dispatchEvent(new Event('input'));
        fixture.detectChanges();
        root.querySelector<HTMLButtonElement>('.chain-settings .confirm')!.click();
        fixture.detectChanges();
        expect(component.chainEdit.active()).toBe('');
        root.querySelector<HTMLButtonElement>('.modal-actions button[type=button]')!.click();
        fixture.detectChanges();
        expect(component.editor).toBeNull();
        expect(entry.mainStory?.groups?.[0].chainRequirements).toBeUndefined();
        expect(save).not.toHaveBeenCalled();
    });
    it('retains the conversion notice and undo action when changing an existing section', () => {
        const entry: Entry = { id: 'saved', game: 'genshin', kind: 'story', category: 'main-story', name: 'Existing quest', mainStory: emptyPatchOverview(),
            notes: '', quantity: 0, target: 0, rarity: 1, members: [], requirements: [], completed: false, order: 0, day: '' };
        TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: WorkspaceStore, useValue: {
            entries: signal([entry]), initialized: signal(true), loading: signal(false), saving: signal(false), error: signal(''),
        } }] });
        const fixture = TestBed.createComponent(Story);
        fixture.componentRef.setInput('game', 'genshin'); fixture.detectChanges();
        const component = fixture.componentInstance;
        component.editMode.set(true); component.open('story', entry);
        component.requestTemplate(component.editor!, 'patch-overview');
        if (component.pendingConversion) {component.applyConversion();}
        expect(component.editor!.category).toBe('patch-overview');
        expect(component.conversionNotice).toContain('Template changed.');
        expect(component.conversionUndo?.category).toBe('main-story');
        component.undoTemplateConversion();
        expect(component.editor!.category).toBe('main-story');
    });
    it('shows a compact creation form and requires valid fields before creation', async () => {
        const section: Entry = { id: 'section', game: 'genshin', kind: 'story-category', name: 'Mondstadt',
            notes: '', quantity: 0, target: 0, rarity: 0, category: '', members: [], requirements: [],
            completed: false, order: 0, day: '' };
        const save = vi.fn().mockResolvedValue(true);
        TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: WorkspaceStore, useValue: {
            entries: signal([section]), initialized: signal(true), loading: signal(false),
            saving: signal(false), error: signal(''), save,
        } }] });
        const fixture = TestBed.createComponent(Story);
        fixture.componentRef.setInput('game', 'genshin');
        fixture.detectChanges();
        const component = fixture.componentInstance;
        component.editMode.set(true);
        component.open('story');
        fixture.changeDetectorRef.markForCheck();
        fixture.detectChanges();
        await fixture.whenStable();
        const modal = (fixture.nativeElement as HTMLElement).querySelector('.create-subsection-modal') as HTMLElement;
        expect(modal.querySelector('h2')?.textContent).toContain('Create Subsection');
        expect([...modal.querySelectorAll('form label')].map((label) => label.firstChild?.textContent?.trim())).toEqual(['Content Template', 'Navigation Category', 'Section Title']);
        expect(modal.querySelector('gg-patch-overview')).toBeNull();
        component.editor!.name = 'New character';
        for (const topic of ['character-information', 'endgame-activity', 'patch-overview', 'world-quests', 'main-story']) {
            component.requestTemplate(component.editor!, topic);
            fixture.changeDetectorRef.markForCheck(); fixture.detectChanges();
            expect(component.editor!.category).toBe(topic);
            expect(component.editor!.name).toBe('New character');
            expect(component.editor!.storySection).toBe(section.id);
            expect(component.pendingConversion).toBeNull();
            expect(component.conversionUndo).toBeNull();
            expect(component.conversionNotice).toBe('');
            expect(modal.querySelector('.template-conversion-notice, .template-conversion-review')).toBeNull();
        }
        component.editor!.name = '';
        fixture.changeDetectorRef.markForCheck(); fixture.detectChanges();
        expect((modal.querySelector('button[type="submit"]') as HTMLButtonElement).disabled).toBe(true);
        component.editor!.name = '   ';
        await component.save();
        expect(save).not.toHaveBeenCalled();
        component.editor!.name = 'The Outlander Who Caught the Wind';
        expect(component.validNewSubsection()).toBe(true);
        component.editor!.storySection = 'missing';
        expect(component.validNewSubsection()).toBe(false);
        component.editor!.storySection = section.id;
        component.editor!.category = 'invalid';
        expect(component.validNewSubsection()).toBe(false);
    });
    it.each([true, false])('centers a reordered section after expanding content (reduced motion: %s)', async reducedMotion => {
        vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: reducedMotion }));
        const section: Entry = { id: 'section', game: 'endfield', kind: 'story-category', name: 'Region',
            notes: '', quantity: 0, target: 0, rarity: 0, category: '', members: [], requirements: [],
            completed: false, order: 0, day: '' };
        const first: Entry = { ...section, id: 'first', kind: 'story', storySection: section.id, name: 'First', category: 'lore', notes: 'First content', order: 10 };
        const second: Entry = { ...first, id: 'second', name: 'Second', notes: 'Second content', order: 20 };
        const other: Entry = { ...first, id: 'other', game: 'genshin', order: 99 };
        const entries = signal([section, first, second, other]);
        const replace = vi.fn(async (next: Entry[]) => { entries.set(next); return true; });
        TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: WorkspaceStore, useValue: {
            entries, initialized: signal(true), loading: signal(false), saving: signal(false), error: signal(''), replace,
        } }] });
        const fixture = TestBed.createComponent(Story);
        fixture.componentRef.setInput('game', 'endfield');
        fixture.detectChanges();
        fixture.componentInstance.editMode.set(true);
        fixture.detectChanges();
        expect((fixture.nativeElement as HTMLElement).querySelectorAll('.story-drag-handle').length).toBe(2);
        fixture.componentInstance.startReorder({ button: 0, pointerId: 1, preventDefault() {},
            currentTarget: { setPointerCapture() {}, hasPointerCapture: () => false } } as unknown as PointerEvent, first);
        fixture.detectChanges();
        expect([...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('.story-entry-body')].every((body: HTMLElement) => body.hidden)).toBe(true);
        fixture.componentInstance.cancelReorder();
        fixture.detectChanges();
        expect(replace).not.toHaveBeenCalled();
        expect((fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('.story-entry-body')!.hidden).toBe(false);
        const root = fixture.nativeElement as HTMLElement;
        const movedHeader = root.querySelector<HTMLElement>('#story-content-first .story-section-header')!;
        const movedHandle = movedHeader.querySelector<HTMLButtonElement>('.story-drag-handle')!;
        movedHeader.scrollIntoView = vi.fn();
        const focus = vi.spyOn(movedHandle, 'focus');
        fixture.componentInstance.startReorder({ button: 0, pointerId: 2, preventDefault() {},
            currentTarget: { setPointerCapture() {}, hasPointerCapture: () => false } } as unknown as PointerEvent, first);
        fixture.componentInstance.dropId.set(second.id);
        fixture.componentInstance.dropAfter.set(true);
        fixture.detectChanges();
        await fixture.componentInstance.finishReorder({ pointerId: 2 } as PointerEvent);
        fixture.detectChanges();
        await fixture.whenStable();
        expect(entries().find((entry) => entry.id === first.id)?.order).toBe(1);
        expect(entries().find((entry) => entry.id === second.id)?.order).toBe(0);
        expect(entries().find((entry) => entry.id === other.id)).toEqual(other);
        expect(root.querySelectorAll('.story-subsections > article')[1]?.getAttribute('data-story-entry')).toBe(first.id);
        expect(root.querySelector<HTMLElement>('.story-entry-body')!.hidden).toBe(false);
        expect(focus).toHaveBeenCalledWith({ preventScroll: true });
        expect(movedHeader.scrollIntoView).toHaveBeenCalledWith({ block: 'center', behavior: reducedMotion ? 'instant' : 'smooth' });
        vi.mocked(movedHeader.scrollIntoView).mockClear();
        replace.mockResolvedValueOnce(false);
        await fixture.componentInstance.reorderEntry(first.id, second.id, false);
        fixture.detectChanges();
        await fixture.whenStable();
        expect(movedHeader.scrollIntoView).not.toHaveBeenCalled();
        fixture.componentInstance.editMode.set(false);
        await fixture.componentInstance.reorderEntry(second.id, first.id, true);
        expect(replace).toHaveBeenCalledTimes(2);
    });
    it('requires confirmation before deleting a navigation section and lets the user cancel', async () => {
        const section: Entry = { id: 'section', game: 'endfield', kind: 'story-category', name: 'Valley IV',
            notes: '', quantity: 0, target: 0, rarity: 0, category: '', members: [], requirements: [],
            completed: false, order: 0, day: '' };
        const remove = vi.fn().mockResolvedValue(true);
        TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: WorkspaceStore, useValue: {
            entries: signal([section]), initialized: signal(true), loading: signal(false),
            saving: signal(false), error: signal(''), remove,
        } }] });
        const fixture = TestBed.createComponent(Story);
        fixture.componentRef.setInput('game', 'endfield');
        fixture.detectChanges();
        fixture.componentInstance.editMode.set(true);
        fixture.detectChanges();
        const deleteButton = () => [...(fixture.nativeElement as HTMLElement).querySelectorAll('.story-actions button')]
            .find((button: Element) => button.textContent?.trim() === 'Delete section') as HTMLButtonElement;
        deleteButton().click();
        fixture.detectChanges();
        expect(remove).not.toHaveBeenCalled();
        const dialog = (fixture.nativeElement as HTMLElement).querySelector('[role="alertdialog"]') as HTMLElement;
        expect(dialog.textContent).toContain('Delete Valley IV?');
        expect(dialog.textContent).toContain('every subsection');
        (dialog.querySelector('button') as HTMLButtonElement).click();
        fixture.detectChanges();
        expect((fixture.nativeElement as HTMLElement).querySelector('[role="alertdialog"]')).toBeNull();
        expect(remove).not.toHaveBeenCalled();
        deleteButton().click();
        fixture.detectChanges();
        ((fixture.nativeElement as HTMLElement).querySelector('[role="alertdialog"] button.danger') as HTMLButtonElement).click();
        await fixture.whenStable();
        expect(remove).toHaveBeenCalledExactlyOnceWith(section.id);
    });
    it('hides a completed parent banner while showing incomplete attached character information', () => {
        const base: Entry = { id: 'section', game: 'endfield', kind: 'story-category', name: 'Region',
            notes: '', quantity: 0, target: 0, rarity: 0, category: '', members: [], requirements: [],
            completed: false, order: 0, day: '' };
        const row = { id: 'row', contentType: '', content: 'Operator Profile', patch: '1.0', notes: '' };
        const parent: Entry = { ...base, id: 'parent', kind: 'story', storySection: base.id,
            name: 'Completed Side Story', category: 'side-stories', completed: true,
            sideStories: { ...emptyPatchOverview(), rows: [row] }, storyRowCompletion: { row: true } };
        const child: Entry = { ...base, id: 'child', kind: 'story', storySection: base.id, order: 1,
            name: 'Operator Info', category: 'character-information',
            characterInformation: { ...emptyPatchOverview(), characterName: 'Laevatain', rows: [row] } };
        TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: WorkspaceStore, useValue: {
            entries: signal([base, parent, child]), initialized: signal(true), loading: signal(false),
            saving: signal(false), error: signal(''),
        } }] });
        const fixture = TestBed.createComponent(Story);
        fixture.componentRef.setInput('game', 'endfield');
        fixture.detectChanges();
        fixture.componentInstance.incompleteOnly.set(true);
        fixture.detectChanges();
        expect((fixture.nativeElement as HTMLElement).querySelector('.patch-hero')).toBeNull();
        expect((fixture.nativeElement as HTMLElement).textContent).toContain('Laevatain');
        expect((fixture.nativeElement as HTMLElement).textContent).toContain('Operator Profile');
        expect((fixture.nativeElement as HTMLElement).querySelectorAll('gg-story-content-list').length).toBe(1);
        fixture.componentInstance.incompleteOnly.set(false);
        fixture.detectChanges();
        expect((fixture.nativeElement as HTMLElement).querySelector('.patch-hero')).not.toBeNull();
    });
});


describe('Story tab persistence', () => {
    beforeEach(() => {
        const values = new Map<string, string>();
        vi.stubGlobal('localStorage', {
            getItem: vi.fn((key: string) => values.get(key) ?? null),
            setItem: vi.fn((key: string, value: string) => { values.set(key, value); }),
        });
    });
    afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

    function setup(initial: Entry[] = []) {
        const params = new BehaviorSubject(convertToParamMap({}));
        const fragment = new BehaviorSubject<string | null>(null);
        const entries = signal(initial);
        TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: WorkspaceStore, useValue: {
            entries, initialized: signal(true), loading: signal(false), saving: signal(false), error: signal(''),
        } }] });
        TestBed.overrideProvider(ActivatedRoute, { useValue: {
            paramMap: params, snapshot: { paramMap: params.value, queryParamMap: convertToParamMap({}) },
            queryParamMap: new BehaviorSubject(convertToParamMap({})),
            fragment,
        } });
        vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
        const fixture = TestBed.createComponent(Story);
        fixture.componentRef.setInput('game', 'zzz');
        fixture.detectChanges();
        return { fixture, entries, params, fragment };
    }
    const section = (id: string, game = 'zzz', order = 0): Entry => ({
        id, game, order, kind: 'story-category', name: id, notes: '', category: '',
        quantity: 0, target: 0, rarity: 0, members: [], requirements: [], completed: false, day: '',
    });

    it('does not overwrite another tab reading a different section when positions or catalog data change', () => {
        const first = section('first');
        const second = section('second', 'zzz', 1);
        const chapter = (id: string, parent: string): Entry => ({ ...section(id), kind: 'story', storySection: parent });
        const data = [first, second, chapter('first-quest', first.id), chapter('second-quest', second.id)];
        const { fixture, entries } = setup(data);
        const positions = fixture.componentInstance.positions;
        expect(positions.positions()['zzz'].entryId).toBe('first-quest');
        positions.remember('zzz', 'second-quest', 'other-tab-row');
        const remember = vi.spyOn(positions, 'remember');
        fixture.detectChanges();
        expect(positions.positions()['zzz']).toMatchObject({ entryId: 'second-quest', rowId: 'other-tab-row' });
        entries.set([...data]);
        fixture.detectChanges();
        expect(positions.positions()['zzz']).toMatchObject({ entryId: 'second-quest', rowId: 'other-tab-row' });
        expect(remember).not.toHaveBeenCalled();
    });

    it('continues to the next unfinished checklist item after changing regions and collapsing its checklist', async () => {
        const { entry } = storyChecklistFixture();
        const chapter = { ...entry, game: 'zzz', storySection: 'first' };
        const { fixture, entries, params, fragment } = setup([section('first'), section('second', 'zzz', 1), chapter]);
        const story = fixture.componentInstance;
        const root = fixture.nativeElement as HTMLElement;
        const save = vi.fn(async (updated: Entry) => {
            entries.update(all => all.map(item => item.id === updated.id ? updated : item));
            return true;
        });
        Object.assign(story.store, { save });
        root.querySelector<HTMLInputElement>('#checklist-item-tailing-truth-chest-2')!.click();
        await fixture.whenStable();
        expect(save).toHaveBeenCalled();
        params.next(convertToParamMap({section: 'second'}));
        fixture.detectChanges();
        root.querySelector<HTMLButtonElement>('.continue-story')!.click();
        const anchor = 'story-row-tailing-truth-chest-3';
        expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/', 'zzz', 'story', 'first'], expect.objectContaining({fragment: anchor}));
        params.next(convertToParamMap({section: 'first'}));
        fragment.next(anchor);
        fixture.detectChanges();
        const target = root.querySelector<HTMLElement>('#' + anchor)!;
        target.scrollIntoView = vi.fn();
        await fixture.whenStable();
        await new Promise<void>(resolve => { requestAnimationFrame(() => resolve()); });
        expect(document.activeElement).toBe(target);
        root.querySelector<HTMLButtonElement>('.checklist-heading')!.click();
        fixture.detectChanges();
        root.querySelector<HTMLButtonElement>('.continue-story')!.click();
        fixture.detectChanges();
        await fixture.whenStable();
        await new Promise<void>(resolve => { requestAnimationFrame(() => resolve()); });
        expect(target.closest('.checklist-content')?.classList.contains('collapsed')).toBe(false);
        story.positions.clearUpdate('zzz');
    });

    it('continues after the last progress update even after browsing elsewhere', async () => {
        const chapter: Entry = { ...section('chapter'), kind: 'story', category: 'main-story', storySection: 'region',
            mainStory: { ...emptyPatchOverview(), rows: [{ id: 'quest', content: 'Next quest', contentType: '', patch: '1.0', notes: '' }] } };
        chapter.storyRowCompletion = { quest: true };
        const { fixture, entries } = setup([section('region'), chapter, { ...chapter, id: 'other', order: 1, storyRowCompletion: {} }]);
        const story = fixture.componentInstance;
        story.positions.recordUpdate('zzz', 'chapter', 'quest');
        story.positions.remember('zzz', 'chapter');
        story.incompleteOnly.set(true);
        fixture.detectChanges();
        const root = fixture.nativeElement as HTMLElement;
        const target = root.querySelector<HTMLElement>('#story-row-other-quest')!;
        target.scrollIntoView = vi.fn();
        root.querySelector<HTMLButtonElement>('.continue-story')!.click();
        fixture.detectChanges();
        await fixture.whenStable();
        await new Promise<void>(resolve => { requestAnimationFrame(() => resolve()); });
        expect(story.incompleteOnly()).toBe(false);
        expect(target.scrollIntoView).toHaveBeenCalled();
        story.positions.recordUpdate('zzz', 'other', 'quest');
        entries.update(all => all.map(item => ({ ...item, storyRowCompletion: { quest: item.id !== 'chapter' } })));
        expect(story.continueTarget()?.target).toBe('story-row-chapter-quest');
        entries.update(all => all.map(item => ({ ...item, storyRowCompletion: { quest: true } })));
        expect(story.continueTarget()).toBeNull();
        story.positions.clearUpdate('zzz');
    });

    it('opens and remembers the row targeted by a dashboard resume link', async () => {
        const chapter: Entry = { ...section('chapter'), kind: 'story', category: 'main-story', storySection: 'region',
            mainStory: { ...emptyPatchOverview(), rows: [{ id: 'quest', content: 'Next quest', contentType: '', patch: '1.0', notes: '' }] } };
        const { fixture, fragment } = setup([section('region'), chapter]);
        const target = (fixture.nativeElement as HTMLElement).querySelector('#story-row-chapter-quest') as HTMLElement;
        target.scrollIntoView = vi.fn();
        fragment.next('story-row-chapter-quest');
        fixture.detectChanges();
        await fixture.whenStable();
        await new Promise<void>(resolve => { requestAnimationFrame(() => resolve()); });
        expect(target.scrollIntoView).toHaveBeenCalledWith({ block: 'start', behavior: 'instant' });
        expect(fixture.componentInstance.positions.positions()['zzz']).toMatchObject({ entryId: 'chapter', rowId: 'quest' });
    });

    it('provides complete native link URLs before a click, preserving filters and the selected region', async () => {
        const first = section('first');
        const second = {...section('second', 'zzz', 1), name: 'Inazuma'};
        const chapter: Entry = {...section('chapter'), kind: 'story', category: 'main-story', storySection: second.id};
        const child: Entry = {...chapter, id: 'child', category: 'world-quests', order: 1};
        localStorage.setItem('gg-story-tab-v1:zzz', second.id);
        const {fixture} = setup([first, second, chapter, child]);
        const route = TestBed.inject(ActivatedRoute);
        (route.queryParamMap as BehaviorSubject<ReturnType<typeof convertToParamMap>>).next(convertToParamMap({
            section: second.id, filter: ['a', 'b'],
        }));
        fixture.detectChanges();
        const root = fixture.nativeElement as HTMLElement;
        const links = [...root.querySelectorAll<HTMLAnchorElement>('.story-outline a')];
        expect(links.map(link => link.getAttribute('href'))).toEqual([
            '/zzz/story/inazuma?filter=a&filter=b#chapter',
            '/zzz/story/inazuma?filter=a&filter=b#chapter-2',
        ]);
        const nativeLink = links[0];
        const contextMenu = new MouseEvent('contextmenu', {bubbles: true, cancelable: true, button: 2});
        nativeLink.dispatchEvent(contextMenu);
        expect(contextMenu.defaultPrevented).toBe(false);
        const modified = new MouseEvent('click', {cancelable: true, ctrlKey: true});
        fixture.componentInstance.openOutlineChapter(modified, chapter.id, true);
        expect(modified.defaultPrevented).toBe(false);
        expect(fixture.componentInstance.expandedOutline()).toBe('');
    });

    it('keeps readable subsection links stable when the display order changes', () => {
        const region = section('region');
        const first: Entry = {...region, id: 'a', kind: 'story', storySection: region.id, name: "Kaeya's Troubles!"};
        const second = {...first, id: 'b', order: 1};
        const {fixture, entries} = setup([region, first, second]);
        const story = fixture.componentInstance;
        expect(story.outlineHref('story-content-a')).toBe('/zzz/story/region#kaeyas-troubles');
        entries.set([region, {...first, order: 2}, second]);
        expect(story.outlineHref('story-content-b')).toBe('/zzz/story/region#kaeyas-troubles-2');
    });

    it('resolves a shared title in the requested region and clears it when changing tabs', async () => {
        const region = section('region');
        const first: Entry = {...region, id: 'a', kind: 'story', storySection: region.id, name: 'Treasure'};
        const second = {...first, id: 'b', storySection: 'other'};
        const {fixture, fragment} = setup([region, section('other', 'zzz', 1), first, second]);
        const route = TestBed.inject(ActivatedRoute);
        (route.queryParamMap as BehaviorSubject<ReturnType<typeof convertToParamMap>>).next(convertToParamMap({section: 'other'}));
        fragment.next('treasure');
        fixture.detectChanges();
        const target = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('#story-content-b')!;
        target.scrollIntoView = vi.fn();
        await fixture.whenStable();
        expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/', 'zzz', 'story', 'other'],
            expect.objectContaining({fragment: 'treasure', replaceUrl: true}));
        fixture.componentInstance.selectSection('region');
        expect(TestBed.inject(Router).navigate).toHaveBeenLastCalledWith(['/', 'zzz', 'story', 'region'],
            expect.objectContaining({preserveFragment: false}));
    });

    it('restores a natively opened link in a fresh component regardless of saved region', async () => {
        vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({matches: true}));
        const chapter: Entry = {...section('chapter'), kind: 'story', category: 'main-story', storySection: 'second'};
        const child: Entry = {...chapter, id: 'child', category: 'world-quests', order: 1};
        const {fixture, params, fragment} = setup([section('first'), section('second', 'zzz', 1), chapter, child]);
        fixture.destroy();
        localStorage.setItem('gg-story-tab-v1:zzz', 'first');
        params.next(convertToParamMap({section: 'second'}));
        fragment.next('story-content-child');
        const opened = TestBed.createComponent(Story);
        opened.componentRef.setInput('game', 'zzz');
        opened.detectChanges();
        const target = (opened.nativeElement as HTMLElement).querySelector<HTMLElement>('#story-content-child')!;
        target.scrollIntoView = vi.fn();
        await opened.whenStable();
        await new Promise<void>(resolve => {requestAnimationFrame(() => resolve());});
        expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/', 'zzz', 'story', 'second'], {
            queryParams: {section: null}, queryParamsHandling: 'merge', fragment: 'chapter-2', replaceUrl: true,
        });
        expect(opened.componentInstance.active()?.id).toBe('second');
        expect(opened.componentInstance.activeOutline()).toBe(target.id);
        expect(opened.componentInstance.expandedOutline()).toBe('chapter');
        expect(target.scrollIntoView).toHaveBeenCalledWith({block: 'start', behavior: 'instant'});
    });

    it('adds a shareable section URL and hashtag when clicking the story outline', async () => {
        vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));
        const chapter: Entry = { ...section('chapter'), kind: 'story', category: 'main-story', storySection: 'region' };
        const child: Entry = { ...chapter, id: 'child', category: 'world-quests', order: 1 };
        const {fixture} = setup([section('region'), chapter, child]);
        const root = fixture.nativeElement as HTMLElement;
        const target = root.querySelector<HTMLElement>('#story-content-child')!;
        target.scrollIntoView = vi.fn();
        const focus = vi.spyOn(target, 'focus');
        const event = new MouseEvent('click', {cancelable: true});
        fixture.componentInstance.jumpTo(event, target.id);
        expect(event.defaultPrevented).toBe(true);
        expect(target.scrollIntoView).toHaveBeenCalledWith({block: 'start', behavior: 'instant'});
        expect(focus).toHaveBeenCalledWith({preventScroll: true});
        expect(fixture.componentInstance.expandedOutline()).toBe('chapter');
        expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/', 'zzz', 'story', 'region'], {
            relativeTo: TestBed.inject(ActivatedRoute), queryParams: {section: null}, queryParamsHandling: 'merge', fragment: 'chapter-2',
        });
        await fixture.whenStable();
        const modified = new MouseEvent('click', {ctrlKey: true, cancelable: true});
        vi.mocked(TestBed.inject(Router).navigate).mockClear();
        fixture.componentInstance.jumpTo(modified, target.id);
        expect(modified.defaultPrevented).toBe(false);
        expect(TestBed.inject(Router).navigate).not.toHaveBeenCalled();
    });

    it('restores a hashtag target and its expanded parent after returning through history', async () => {
        vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));
        const chapter: Entry = { ...section('chapter'), kind: 'story', category: 'main-story', storySection: 'region' };
        const child: Entry = { ...chapter, id: 'child', category: 'world-quests', order: 1 };
        const {fixture, fragment} = setup([section('region'), chapter, child]);
        const target = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('#story-content-child')!;
        target.scrollIntoView = vi.fn();
        for (let visit = 0; visit < 2; visit++) {
            fragment.next('chapter-2'); fixture.detectChanges(); await fixture.whenStable();
            await new Promise<void>(resolve => {requestAnimationFrame(() => resolve());});
            expect(fixture.componentInstance.activeOutline()).toBe(target.id);
            expect(fixture.componentInstance.expandedOutline()).toBe('chapter');
            fragment.next(null); fixture.detectChanges();
            fixture.componentInstance.expandedOutline.set('');
        }
        expect(target.scrollIntoView).toHaveBeenCalledTimes(2);
    });

    it('remembers clicked tabs after recreation and keeps each game independent', () => {
        const data = [section('first'), section('second', 'zzz', 1), section('other', 'genshin')];
        const { fixture } = setup(data);
        ((fixture.nativeElement as HTMLElement).querySelector('#story-tab-second') as HTMLButtonElement).click();
        fixture.detectChanges();
        expect(localStorage.getItem('gg-story-tab-v1:zzz')).toBe('second');
        fixture.componentRef.setInput('game', 'genshin');
        fixture.detectChanges();
        expect(fixture.componentInstance.active()?.id).toBe('other');
        fixture.componentInstance.selectSection('other');
        fixture.componentRef.setInput('game', 'zzz');
        fixture.detectChanges();
        expect(fixture.componentInstance.active()?.id).toBe('second');
        fixture.destroy();
        const restored = TestBed.createComponent(Story);
        restored.componentRef.setInput('game', 'zzz');
        restored.detectChanges();
        expect(restored.componentInstance.active()?.id).toBe('second');
        expect(localStorage.getItem('gg-story-tab-v1:genshin')).toBe('other');
    });

    it('waits for loaded sections and falls back when the remembered tab is removed', () => {
        localStorage.setItem('gg-story-tab-v1:zzz', 'second');
        const { fixture, entries } = setup();
        expect(fixture.componentInstance.active()).toBeUndefined();
        entries.set([section('first'), section('second', 'zzz', 1)]);
        fixture.detectChanges();
        expect(fixture.componentInstance.active()?.id).toBe('second');
        entries.set([section('first')]);
        fixture.detectChanges();
        expect(fixture.componentInstance.active()?.id).toBe('first');
    });

    it('opens readable URL tabs before saved preferences and follows path changes', () => {
        localStorage.setItem('gg-story-tab-v1:zzz', 'first');
        const { fixture, entries, params } = setup();
        params.next(convertToParamMap({ section: 'inazuma' }));
        entries.set([section('first'), { ...section('second', 'zzz', 1), name: 'Inazuma' }]);
        fixture.detectChanges();
        expect(fixture.componentInstance.active()?.id).toBe('second');
        fixture.componentInstance.selectSection('second');
        expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/', 'zzz', 'story', 'inazuma'], {
            queryParams: { section: null }, queryParamsHandling: 'merge', preserveFragment: true,
        });
        params.next(convertToParamMap({ section: 'first' }));
        fixture.detectChanges();
        expect(fixture.componentInstance.active()?.id).toBe('first');
        params.next(convertToParamMap({ section: 'deleted' }));
        fixture.detectChanges();
        expect(fixture.componentInstance.active()?.id).toBe('first');
    });

    it('normalizes section titles and distinguishes duplicate names', () => {
        const { fixture } = setup([{ ...section('a'), name: 'Chapter 1: New Eridu!' },
            { ...section('b'), name: 'Chapter 1: New Eridu!' }, { ...section('c'), name: 'Inazuma' }]);
        const component = fixture.componentInstance;
        expect(component.sections().map((item) => component.sectionSlug(item))).toEqual([
            'chapter-1-new-eridu-a', 'chapter-1-new-eridu-b', 'inazuma',
        ]);
    });

    it('allows navigation when browser storage is blocked', () => {
        vi.spyOn(localStorage, 'getItem').mockImplementation(() => { throw new Error('Blocked'); });
        vi.spyOn(localStorage, 'setItem').mockImplementation(() => { throw new Error('Blocked'); });
        const { fixture } = setup([section('first'), section('second', 'zzz', 1)]);
        expect(fixture.componentInstance.active()?.id).toBe('first');
        fixture.componentInstance.selectSection('second');
        fixture.detectChanges();
        expect(fixture.componentInstance.active()?.id).toBe('second');
    });
    it('keeps completed parents visible in incomplete-only mode until independent checklists are finished', () => {
        const { fixture } = setup([section('first')]);
        const component = fixture.componentInstance;
        const {entry,checklist}=storyChecklistFixture();
        entry.storyRowCompletion={'earth-shrine':true};
        component.incompleteOnly.set(true);
        expect(component.showEntry(entry)).toBe(true);
        for (const item of checklist.entries) {entry.storyRowCompletion[item.id]=true;}
        expect(component.showEntry(entry)).toBe(false);
    });

});

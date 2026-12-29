import { TestBed } from '@angular/core/testing';
import { PatchOverviewTemplate } from "./patch-overview";
import { Entry, WorkspaceStore } from "../../../../../../../core/state/workspace.store";
import { emptyPatchOverview, trimPatchOverviewText, validPatchOverview } from "@common/quests/story-template";
import { reworkMainQuestTemplate } from "@common/quests/main-quest";
import { signal } from '@angular/core';

describe('Patch Overview grouped row editor', () => {
    afterEach(() => vi.unstubAllGlobals());
    it('assigns and removes route memberships without deleting objectives or changing their IDs', () => {
        TestBed.configureTestingModule({ providers: [{ provide: WorkspaceStore, useValue: { entries: () => [], saving: () => false, loading: () => false } }] });
        const fixture = TestBed.createComponent(PatchOverviewTemplate);
        const data = { ...emptyPatchOverview(), groups: [{ id: 'group', title: 'Mission' }], rows: [{ id: 'one', groupId: 'group', content: 'Objective', contentType: '', patch: '', notes: '' }] };
        fixture.componentRef.setInput('entry', { id: 'draft', game: 'genshin', kind: 'story', category: 'main-story', name: 'Mission', storyContent: data });
        fixture.componentRef.setInput('editing', true); fixture.detectChanges();
        const component = fixture.componentInstance, group = component.data().groups![0], row = data.rows[0];
        component.setRoutesEnabled(group, true); component.addRoute(group); component.addRoute(group);
        expect(group.trackHeaderCompletion).toBe(true);
        expect(group.headerCompletion).toBe('all-required');
        const [first, second] = group.routes!;
        component.setRouteTracking(first, true);
        const routeTaskId = first.headerTask!.id;
        first.headerTask!.notes = 'Keep route notes';
        component.setRouteTracking(first, false); component.setRouteTracking(first, true);
        expect(first.headerTask?.id).toBe(routeTaskId);
        expect(first.headerTask?.notes).toBe('Keep route notes');
        component.assignRoute(row, first.id);
        component.assignRoute(row, second.id);
        expect(first.objectiveIds).toEqual([]); expect(second.objectiveIds).toEqual(['one']);
        component.setRoutesEnabled(group, false);
        expect(component.assignedRoute(row)).toBe(second.id);
        component.setRoutesEnabled(group, true); component.removeRoute(group, second.id);
        expect(component.assignedRoute(row)).toBe('');
        expect(data.rows[0]).toBe(row);
        component.assignRoute(row, first.id); component.removeRow(row.id);
        expect(first.objectiveIds).toEqual([]);
        expect(validPatchOverview(component.data())).toBe(true);
    });
    it('opts into header tracking without changing rows and retains settings and stable task identity when turned off', () => {
        TestBed.configureTestingModule({ providers: [{ provide: WorkspaceStore, useValue: { entries: () => [], saving: () => false, loading: () => false } }] });
        const fixture = TestBed.createComponent(PatchOverviewTemplate);
        const data = { ...emptyPatchOverview(), groups: [{ id: 'group', title: 'Mission' }], rows: [{ id: 'one', groupId: 'group', content: 'Route A', contentType: '', patch: '', notes: '' }] };
        const entry: Entry = { id: 'draft', game: 'genshin', kind: 'story', category: 'patch-overview', name: 'Patch', patchOverview: data, notes: '', rarity: 1, members: [], requirements: [], order: 0, day: '', completed: false, quantity: 0, target: 0 };
        fixture.componentRef.setInput('entry', entry); fixture.componentRef.setInput('editing', true); fixture.detectChanges();
        const component = fixture.componentInstance;
        const group = component.data().groups![0];
        expect(group.trackHeaderCompletion).toBeUndefined();
        component.setHeaderTracking(group, true);
        const taskId = group.headerTask!.id;
        group.headerTask!.notes = 'Retain this';
        component.data().rows[0].progressionRole = 'alternative';
        component.setHeaderTracking(group, false);
        expect(group.headerTask?.id).toBe(taskId); expect(group.headerTask?.notes).toBe('Retain this');
        expect(data.rows).toHaveLength(1);
        component.setHeaderTracking(group, true);
        expect(group.headerTask?.id).toBe(taskId);
        expect(validPatchOverview(data)).toBe(true);
    });
    it.each([true, false])('keeps completion steady during a delayed save and rolls back only on failure (saved=%s)', async saved => {
        const saving = signal(false);
        let release!: () => void;
        const request = new Promise<void>(resolve => {release = resolve;});
        const save = vi.fn(async () => {saving.set(true); await request; saving.set(false); return saved;});
        TestBed.configureTestingModule({ providers: [{ provide: WorkspaceStore, useValue: { save, saving, loading: () => false, error: () => 'Save failed' } }] });
        const fixture = TestBed.createComponent(PatchOverviewTemplate);
        const data = { ...emptyPatchOverview(), groups: [{ id: 'notes', title: 'Patch Notes' }], rows: [
            { id: 'one', groupId: 'notes', content: 'First item', contentType: '', patch: '', notes: 'Keep these notes' },
            { id: 'two', groupId: 'notes', content: 'Second item', contentType: '', patch: '', notes: '' },
        ] };
        const entry: Entry = { id: 'draft', game: 'genshin', kind: 'story', category: 'patch-overview', name: 'Patch', patchOverview: data,
            notes: '', rarity: 1, members: [], requirements: [], order: 0, day: '', completed: false, quantity: 0, target: 0 };
        fixture.componentRef.setInput('entry', entry); fixture.detectChanges();
        const root = fixture.nativeElement as HTMLElement;
        const rows = [...root.querySelectorAll('.guide-content-row')];
        const checks = [...root.querySelectorAll<HTMLInputElement>('.guide-row-tracking input')];
        checks[0].click(); fixture.detectChanges();
        expect(checks[0].checked).toBe(true);
        expect(checks[1].checked).toBe(false);
        expect(checks.every(check => check.disabled && check.getAttribute('aria-busy') === 'true')).toBe(true);
        await fixture.componentInstance.toggle(data.rows[1]);
        expect(save).toHaveBeenCalledTimes(1);
        expect([...root.querySelectorAll('.guide-content-row')]).toEqual(rows);
        if (saved) {fixture.componentRef.setInput('entry', { ...entry, storyRowCompletion: { one: true } });}
        release(); await save.mock.results[0].value; await fixture.whenStable(); fixture.detectChanges();
        expect(checks[0].checked).toBe(saved);
        expect(checks.every(check => !check.disabled && !check.hasAttribute('aria-busy'))).toBe(true);
        expect([...root.querySelectorAll('.guide-content-row')]).toEqual(rows);
        expect(fixture.componentInstance.completionError()).toBe(saved ? '' : 'Save failed');
    });
    it('edits and clears the group icon inline without saving the parent draft', async () => {
        const save = vi.fn();
        TestBed.configureTestingModule({ providers: [{ provide: WorkspaceStore, useValue: { save, saving: () => false, loading: () => false } }] });
        const fixture = TestBed.createComponent(PatchOverviewTemplate);
        const data = { ...emptyPatchOverview(), groups: [{ id: 'notes', title: 'Patch Notes', icon: '/api/games/genshin/images/notes.webp' }] };
        fixture.componentRef.setInput('entry', { id: 'draft', game: 'genshin', kind: 'story', category: 'patch-overview', name: 'Patch', patchOverview: data });
        fixture.componentRef.setInput('editing', true); fixture.detectChanges();
        fixture.componentInstance.selectEditorPanel('notes'); fixture.detectChanges();
        await fixture.whenStable(); fixture.detectChanges();
        const root = fixture.nativeElement as HTMLElement;
        const select = root.querySelector<HTMLSelectElement>('select[aria-label="Group Icon"]')!;
        const presets = [...select.options].filter(option => option.value.startsWith('preset:')).map(option => option.textContent!);
        expect(presets).toEqual([...presets].sort((left, right) => left.localeCompare(right)));
        expect(presets).toEqual(expect.arrayContaining(['Main Story', 'World Quests', 'Character Information', 'Patch Overview', 'Events', 'Collection Checklist']));
        expect(presets).not.toContain('Aircraft');
        expect(select.selectedOptions[0].textContent).toBe('Current custom icon');
        expect(root.querySelector('.group-icon-select img')?.getAttribute('src')).toBe(data.groups[0].icon);
        select.value = 'preset:clipboard'; select.dispatchEvent(new Event('change', { bubbles: true })); fixture.detectChanges();
        expect(data.groups[0].icon).toBe('preset:clipboard');
        expect(select.selectedOptions[0].textContent).toBe('Collection Checklist');
        expect(root.querySelector('.group-icon-select svg path')?.getAttribute('d')).toContain('M9 5H6');
        expect(validPatchOverview(data)).toBe(true);
        select.value = ''; select.dispatchEvent(new Event('change', { bubbles: true })); fixture.detectChanges();
        expect(data.groups[0].icon).toBe('');
        expect(save).not.toHaveBeenCalled();
    });
    it.each(['main-story', 'side-stories'])('allows regular cutscene groups within %s without creating or promoting a parent quest', category => {
        const save = vi.fn();
        TestBed.configureTestingModule({ providers: [{ provide: WorkspaceStore, useValue: { save, saving: () => false, loading: () => false } }] });
        const fixture = TestBed.createComponent(PatchOverviewTemplate);
        const data = emptyPatchOverview();
        const entry: Entry = { id: 'draft', game: 'genshin', kind: 'story', category, name: 'Story', notes: '', rarity: 1, members: [], requirements: [], order: 0, day: '', completed: false, quantity: 0, target: 0,
            ...(category === 'side-stories' ? { sideStories: data } : { mainStory: data }) };
        fixture.componentRef.setInput('entry', entry);
        fixture.componentRef.setInput('editing', true);
        fixture.detectChanges();
        const root = (fixture.nativeElement as HTMLElement) as HTMLElement;
        [...root.querySelectorAll<HTMLButtonElement>('button')].find(button => button.textContent === '+ Add Content Group')!.click();
        const component = fixture.componentInstance;
        const group = data.groups![0];
        group.title = 'Related Cutscenes';
        component.addRow(group.id);
        Object.assign(data.rows[0], { content: group.title, contentUrl: 'https://example.com/cutscene' });
        fixture.detectChanges();
        expect(group.groupType).toBe('content');
        expect(group.mainQuest).toBeUndefined();
        expect(root.textContent).toContain('Group Name');
        expect(root.textContent).toContain('+ Add Row');
        expect(root.textContent).not.toContain('Use as ');
        expect(validPatchOverview(data)).toBe(true);
        expect(reworkMainQuestTemplate(data, group.title).template).toEqual(data);
        fixture.componentRef.setInput('editing', false);
        fixture.detectChanges();
        expect(root.querySelector('.guide-main-quest-heading')).toBeNull();
        expect(root.querySelector('.guide-section-heading h4')?.textContent?.trim()).toBe(group.title);
        expect(root.querySelector('.guide-row-title a')?.getAttribute('href')).toBe('https://example.com/cutscene');
        component.promoteMainQuest(data.rows[0]);
        expect(group.mainQuest).toBeUndefined();
        expect(data.rows).toHaveLength(1);
        expect(save).not.toHaveBeenCalled();
    });
    it.each([['main-story', 'Main Quest'], ['side-stories', 'Story Quest']])('edits linked %s headings and preserves parent data when promoting or removing a group', (category, label) => {
        const save = vi.fn();
        TestBed.configureTestingModule({ providers: [{ provide: WorkspaceStore, useValue: { save } }] });
        const fixture = TestBed.createComponent(PatchOverviewTemplate);
        const parent = { id: 'parent', groupId: 'a', contentType: '', content: 'Main quest', contentUrl: 'https://example.com/main', patch: '', notes: 'Original parent notes' };
        const child = { ...parent, id: 'child', content: 'A quest', notes: 'Original quest notes' };
        const data = { ...emptyPatchOverview(), groups: [{ id: 'a', title: 'Main quest', mainQuest: parent }], rows: [child] };
        const entry: Entry = { id: 'draft', game: 'genshin', kind: 'story', category, name: 'Draft',
            notes: '', rarity: 0, members: [], requirements: [], order: 0, day: '', completed: false, quantity: 0, target: 0,
            ...(category === 'side-stories' ? { sideStories: data } : { mainStory: data }) };
        fixture.componentRef.setInput('entry', entry);
        fixture.componentRef.setInput('editing', true);
        fixture.detectChanges();
        const root = (fixture.nativeElement as HTMLElement) as HTMLElement;
        expect(root.textContent).toContain(label + ' Title');
        expect(root.textContent).toContain('Reference URL');
        expect(root.querySelector('.group-reference a')?.getAttribute('href')).toBe(parent.contentUrl);
        expect(root.querySelectorAll('.group-header-tracking-settings > label input[role=switch]')).toHaveLength(2);
        expect(root.querySelector('.group-settings-panel .quest-details')).toBeNull();
        expect(root.querySelector('.group-rows-panel .quest-details')).toBeTruthy();
        expect(root.querySelector('.row-flags')).toBeNull();
        fixture.componentInstance.promoteMainQuest(child);
        expect(data.groups[0].mainQuest.id).toBe('child');
        expect(data.rows[0]).toMatchObject({ id: 'parent', notes: 'Original parent notes' });
        fixture.componentInstance.removeGroup('a');
        expect(data.rows.map(row => row.id).sort()).toEqual(['child', 'parent']);
        expect(save).not.toHaveBeenCalled();
    });
    it.each([true, false])('preserves drafts and centers reordered rows without saving (reduced motion: %s)', async reducedMotion => {
        vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: reducedMotion }));
        const save = vi.fn();
        TestBed.configureTestingModule({ providers: [{ provide: WorkspaceStore, useValue: { save } }] });
        const fixture = TestBed.createComponent(PatchOverviewTemplate);
        const entry: Entry = { id: 'draft', game: 'genshin', kind: 'story', category: 'main-story',
            name: 'Draft', notes: '', rarity: 0, members: [], requirements: [], order: 0, day: '',
            completed: false, quantity: 0, target: 0,
            mainStory: { ...emptyPatchOverview(), groups: [{ id: 'a', title: 'A', defaultPatch: '1.1' }, { id: 'b', title: 'B' }] } };
        fixture.componentRef.setInput('entry', entry);
        fixture.componentRef.setInput('editing', true);
        const component = fixture.componentInstance;
        component.addRow('a');
        const first = component.data().rows[0];
        expect(first.patch).toBe('1.1');
        Object.assign(first, { notes: 'Long draft notes', notesRight: 'Split draft', patch: '1.2' });
        component.addRow('a');
        const second = component.data().rows[1];
        expect(component.expandedRow()).toBe(second.id);
        component.toggleRow({ preventDefault() {} } as Event, first.id);
        component.toggleRow({ preventDefault() {} } as Event, first.id);
        expect(component.expandedRow()).toBe('');
        expect(first).toMatchObject({ notes: 'Long draft notes', notesRight: 'Split draft', patch: '1.2' });
        component.addRow('b');
        const other = component.data().rows[2];
        fixture.detectChanges();
        const root = fixture.nativeElement as HTMLElement;
        const movedCard = root.querySelector<HTMLElement>(`[data-story-editor-row="${second.id}"]`)!;
        const handle = movedCard.querySelector<HTMLButtonElement>('.row-drag-handle')!;
        movedCard.scrollIntoView = vi.fn();
        const focus = vi.spyOn(handle, 'focus');
        component.startRowDrag({ preventDefault() {} } as DragEvent, second);
        component.rowDropAfter.set(false);
        component.dropRow({ preventDefault() {} } as DragEvent, first);
        fixture.detectChanges();
        await fixture.whenStable();
        expect(component.rowsForGroup('a').map((row) => row.id)).toEqual([second.id, first.id]);
        expect(focus).toHaveBeenCalledWith({ preventScroll: true });
        expect(movedCard.scrollIntoView).toHaveBeenCalledWith({ block: 'center', behavior: reducedMotion ? 'instant' : 'smooth' });
        vi.mocked(movedCard.scrollIntoView).mockClear();
        component.draggingRow.set(first.id);
        component.dropRow({ preventDefault() {} } as DragEvent, other);
        fixture.detectChanges();
        await fixture.whenStable();
        expect(component.rowsForGroup('a').map((row) => row.id)).toEqual([second.id, first.id]);
        expect(movedCard.scrollIntoView).not.toHaveBeenCalled();
        expect(save).not.toHaveBeenCalled();
    });
    it('filters completed rows and empty groups while keeping global notes and headings', () => {
        TestBed.configureTestingModule({ providers: [{ provide: WorkspaceStore, useValue: {} }] });
        const fixture = TestBed.createComponent(PatchOverviewTemplate);
        const row = { contentType: '', content: '', patch: '', notes: '' };
        fixture.componentRef.setInput('entry', {
            category: 'world-quests', storyRowCompletion: { done: true, finished: true },
            worldQuests: { ...emptyPatchOverview(), groups: [{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }], rows: [
                { ...row, id: 'heading', groupId: 'a', rowType: 'heading' },
                { ...row, id: 'note', groupId: 'a', rowType: 'note' },
                { ...row, id: 'done', groupId: 'a' }, { ...row, id: 'pending', groupId: 'a' },
                { ...row, id: 'finished', groupId: 'b' },
            ] },
        });
        fixture.componentRef.setInput('incompleteOnly', true);
        expect(fixture.componentInstance.groups().map((group) => group.rows.map((row) => row.id))).toEqual([['heading', 'note', 'pending']]);
        fixture.componentRef.setInput('editing', true);
        expect(fixture.componentInstance.groups().length).toBe(2);
    });
    it.each(['patch-overview', 'main-story', 'side-stories', 'world-quests', 'lore', 'character-information', 'events'])('%s adds and reorders grouped rows without losing removed group content', (category) => {
        TestBed.configureTestingModule({ providers: [{ provide: WorkspaceStore, useValue: {} }] });
        const fixture = TestBed.createComponent(PatchOverviewTemplate);
        const entry: Entry = {
            id: 'patch', game: 'endfield', kind: 'story', name: 'Patch', notes: '',
            category, rarity: 0, members: [], requirements: [], order: 0,
            day: '', completed: false, quantity: 0, target: 0,
            patchOverview: { ...emptyPatchOverview(), groups: [{ id: 'trailers', title: 'Trailers' }, { id: 'eps', title: 'EPs' }] },
        };
        if (category === 'main-story') {
            entry.mainStory = entry.patchOverview;
            delete entry.patchOverview;
        }
        if (category === 'lore') {
            entry.lore = entry.patchOverview;
            delete entry.patchOverview;
        }
        if (category === 'world-quests') {
            entry.worldQuests = entry.patchOverview;
            delete entry.patchOverview;
        }
        if (category === 'side-stories') {
            entry.sideStories = entry.patchOverview;
            delete entry.patchOverview;
        }
        if (category === 'character-information') {
            entry.characterInformation = entry.patchOverview;
            delete entry.patchOverview;
        }
        if (category === 'events') {
            entry.eventStory = entry.patchOverview;
            delete entry.patchOverview;
        }
        const data = entry.lore ?? entry.eventStory ?? entry.characterInformation ?? entry.sideStories ?? entry.worldQuests ?? entry.mainStory ?? entry.patchOverview!;
        fixture.componentRef.setInput('entry', entry);
        fixture.componentRef.setInput('editing', true);
        fixture.detectChanges();
        const editorText = (fixture.nativeElement as HTMLElement).textContent;
        expect(editorText?.includes('Events Banner')).toBe(category === 'events');
        expect(editorText?.includes('Patch Details')).toBe(category === 'patch-overview');
        const groups = (fixture.nativeElement as HTMLElement).querySelectorAll('.patch-edit-group') as NodeListOf<HTMLElement>;
        expect(groups.length).toBe(2);
        (groups[1].querySelector('.row-add-actions > button') as HTMLButtonElement).click();
        fixture.detectChanges();
        expect(data.rows[0].groupId).toBe('eps');
        expect(groups[0].querySelectorAll('.patch-row-editor').length).toBe(0);
        expect(groups[1].querySelectorAll('.patch-row-editor').length).toBe(1);
        const component = fixture.componentInstance;
        const first = data.rows[0];
        (groups[0].querySelector('.row-add-actions > button') as HTMLButtonElement).click();
        fixture.detectChanges();
        (groups[1].querySelector('.row-add-actions > button') as HTMLButtonElement).click();
        const last = data.rows[2];
        fixture.changeDetectorRef.markForCheck();
        fixture.detectChanges();
        const up = groups[1].querySelector('[aria-label="Move row 2 up"]') as HTMLButtonElement;
        up.click();
        expect(component.rowsForGroup('eps').map((row) => row.id)).toEqual([last.id, first.id]);
        component.removeGroup('eps');
        fixture.changeDetectorRef.markForCheck();
        fixture.detectChanges();
        expect(component.rowsForGroup('').map((row) => row.id)).toEqual([last.id, first.id]);
        expect((fixture.nativeElement as HTMLElement).textContent).toContain('Overview (ungrouped)');
        expect(data.rows.length).toBe(3);
    });
});


describe('Story text formatting', () => {
    it('trims entered text while preserving internal whitespace and row identifiers', () => {
        const patch = {
            ...emptyPatchOverview(), imageUrl: '  https://example.com/banner.png  ',
            patchTitle: '  Patch Title  ', groups: [{ id: 'group', title: '  Trailers  ' }],
            rows: [{ id: 'row', groupId: 'group', contentType: '', content: '  First  line\nSecond line  ',
                contentUrl: ' https://example.com/video ', patch: ' 1.0 ', notes: ' note ', notesRight: '   ' }],
        };
        trimPatchOverviewText(patch);
        expect(patch.imageUrl).toBe('https://example.com/banner.png');
        expect(patch.patchTitle).toBe('Patch Title');
        expect(patch.groups[0]).toEqual({ id: 'group', title: 'Trailers' });
        expect(patch.rows[0]).toEqual({ id: 'row', groupId: 'group', contentType: '',
            content: 'First  line\nSecond line', contentUrl: 'https://example.com/video',
            patch: '1.0', notes: 'note', notesRight: '' });
    });
});

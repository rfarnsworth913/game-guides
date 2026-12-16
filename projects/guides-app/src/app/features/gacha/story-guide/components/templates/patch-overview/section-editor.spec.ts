import { StoryRequirementType } from '@lib/enums/story-tracking.enum';
import { TestBed } from '@angular/core/testing';
import { PatchOverviewTemplate } from './patch-overview';
import { Entry, WorkspaceStore } from '../../../../../../core/state/workspace.store';
import { emptyPatchOverview, validPatchOverview } from '@common/quests/story-template';

describe('Content section editor workspace', () => {
    function setup() {
        const save = vi.fn();
        const entry: Entry = { id: 'draft', game: 'genshin', kind: 'story', category: 'patch-overview', name: 'A patch', notes: '', rarity: 1, members: [], requirements: [], order: 0, day: '', completed: false, quantity: 0, target: 0,
            storyRowCompletion: { first: true }, patchOverview: { ...emptyPatchOverview(), groups: [{ id: 'a', title: 'Patch Notes' }, { id: 'b', title: 'Trailers' }, { id: 'c', title: 'Music' }], rows: [
                { id: 'first', groupId: 'a', content: 'Wiki', contentType: '', contentUrl: 'https://example.com', patch: '1.0', notes: 'Existing note' },
                { id: 'second', groupId: 'b', content: 'Trailer', contentType: '', patch: '1.0', notes: 'Draft note' },
            ] } };
        TestBed.configureTestingModule({ providers: [{ provide: WorkspaceStore, useValue: { save, entries: () => [entry], saving: () => false, loading: () => false } }] });
        const fixture = TestBed.createComponent(PatchOverviewTemplate);
        fixture.componentRef.setInput('entry', entry); fixture.componentRef.setInput('editing', true); fixture.detectChanges();
        return { fixture, component: fixture.componentInstance, root: fixture.nativeElement as HTMLElement, data: entry.patchOverview!, entry, save };
    }
    it('keeps template-specific fields and artwork in the shared details layout', () => {
        const { fixture, root, entry, component } = setup();
        for (const [category, artwork] of [
            ['patch-overview', 1], ['main-story', 1], ['side-stories', 1], ['world-quests', 1],
            ['events', 1], ['character-information', 1], ['endgame-activity', 2], ['lore', 0],
        ] as const) {
            fixture.componentRef.setInput('entry', { ...entry, category, storyContent: emptyPatchOverview() });
            fixture.detectChanges();
            const details = root.querySelector('.section-editor-template-details')!;
            expect(details.querySelectorAll('fieldset > gg-image-selector[embedded]').length, category).toBe(artwork);
            expect(!!details.querySelector('input[name=releaseDate]'), category).toBe(category === 'patch-overview');
            expect(details.querySelector('[name=patchTitle]')).toBeNull();
            expect(!!details.querySelector('#damage-type'), category).toBe(category === 'character-information');
            expect(!!details.querySelector('gg-story-context-editor input[type=date]'), category).toBe(category === 'events');
            expect(!!root.querySelector('.editor-template-details-link'), category).toBe(category !== 'lore');
            component.selectTemplateDetails();
            fixture.detectChanges();
            expect(component.templateDetailsOpen(), category).toBe(category !== 'lore');
        }
    });

    it('edits a tracked group link once and keeps non-objective rows free of reference panels', () => {
        const { fixture, component, root, data } = setup();
        const group = data.groups![0];
        component.setHeaderTracking(group, true);
        component.selectEditorPanel(group.id);
        component.setGroupReference(group, 'https://example.com/guide');
        data.rows[0].rowType = 'heading';
        data.rows[1].rowType = 'note';
        fixture.detectChanges();
        expect(group.headerTask?.contentUrl).toBe('https://example.com/guide');
        expect(root.querySelector('.group-settings-panel')?.textContent).not.toContain('Header Content Link');
        expect(root.querySelector('.row-context')).toBeNull();
        component.setHeaderTracking(group, false);
        expect(component.groupReference(group)).toBe('https://example.com/guide');
    });

    it('only offers template requirements and related links for sections that display them', () => {
        const { fixture, root, entry } = setup();
        for (const category of ['side-stories', 'main-story', 'world-quests', 'patch-overview', 'events', 'endgame-activity']) {
            fixture.componentRef.setInput('entry', { ...entry, category });
            fixture.detectChanges();
            const details = root.querySelector('.section-editor-template-details')!;
            const supportsReferences = ['events', 'endgame-activity'].includes(category);
            expect(details.textContent?.includes('Add requirement')).toBe(supportsReferences);
            expect(details.textContent?.includes('Related content IDs')).toBe(supportsReferences);

        }
    });

    it('places the quest action first and shows the selected group icon', () => {
        const { fixture, root, entry, data } = setup();
        data.groups![0].icon = 'preset:book';
        fixture.componentRef.setInput('entry', { ...entry, category: 'side-stories', storyContent: data });
        fixture.detectChanges();
        expect(root.querySelector('.quest-details')).toBeNull();
        root.querySelector<HTMLButtonElement>('.add-grid')!.click();
        fixture.detectChanges();
        expect(data.groups![0].mainQuest).toBeUndefined();
        root.querySelector<HTMLButtonElement>('.checklist-dialog footer button')!.click();
        fixture.detectChanges();
        expect(data.groups![0].mainQuest).toBeUndefined();
        root.querySelector<HTMLButtonElement>('.add-grid')!.click();
        fixture.detectChanges();
        const input = root.querySelector<HTMLInputElement>('[data-checklist-title]')!;
        input.value = 'Treasure';
        input.dispatchEvent(new Event('input'));
        root.querySelector<HTMLButtonElement>('.checklist-dialog footer button:last-child')!.click();
        fixture.detectChanges();
        expect(data.groups![0].mainQuest?.checklists?.[0].title).toBe('Treasure');
        expect(root.querySelector('.group-rows-panel .editor-checklist')?.textContent).toContain('Treasure');
        expect(root.querySelector('.group-settings-panel .editor-checklist')).toBeNull();
        expect(root.querySelector('.editor-add-group')?.previousElementSibling?.textContent).toContain('Add Story Quest');
        expect(root.querySelector('[data-editor-group="a"] .editor-group-link gg-story-group-icon svg')).toBeTruthy();
    });

    function chain() {
        const { fixture, root, data, save } = setup();
        const button = (selector: string) => root.querySelector<HTMLButtonElement>(selector)!;
        const click = (selector: string) => {button(selector).click(); fixture.detectChanges();};
        click('[data-editor-group="a"] .editor-group-link');
        const panel = root.querySelector<HTMLElement>('.chain-settings')!;
        const type = (text: string) => {
            const field = panel.querySelector('textarea')!;
            field.value = text;
            field.dispatchEvent(new Event('input'));
            fixture.detectChanges();
        };
        return { panel, click, button, type, fixture, group: data.groups![0], save };
    }
    it('isolates drafts, validates input and commits only to the parent group', () => {
        const { panel, click, button, type, group, save } = chain();
        expect(button('.chain-settings .toggle').getAttribute('aria-expanded')).toBe('false');
        click('.chain-settings .toggle');
        expect(panel.textContent).toContain('No requirements');
        click('.chain-settings .toggle');
        click('.chain-settings .add');
        type('   ');
        expect(button('.chain-settings .confirm').disabled).toBe(true);
        type('Adventure Rank 8');
        expect(group.chainRequirements).toBeUndefined();
        click('.chain-settings .confirm');
        expect(group.chainRequirements?.[0].text).toBe('Adventure Rank 8');
        click('[data-edit="0"]');
        type('Changed');
        expect(button('.chain-settings .add').disabled).toBe(true);
        click('.chain-settings .actions button');
        expect(panel.textContent).toContain('Adventure Rank 8');
        expect(save).not.toHaveBeenCalled();
    });
    it('fills a blank description with the selected quest and keeps the title when unlinked', () => {
        const { click, panel, fixture } = chain();
        click('.chain-settings .add');
        click('.chain-settings .description .link-action');
        const input = panel.querySelector<HTMLInputElement>('input[type=search]')!;
        input.value = 'Wiki';
        input.dispatchEvent(new Event('input'));
        fixture.detectChanges();
        click('.chain-settings [role=option]');
        expect(panel.querySelector('textarea')?.value).toBe('Wiki');
        click('.chain-settings .linked button');
        expect(panel.querySelector('textarea')?.value).toBe('Wiki');
    });
    it('links a quest through the picker and keeps its description and patch', () => {
        const { click, type, panel, group, fixture } = chain();
        click('.chain-settings .add');
        type('Read the guide');
        expect(panel.querySelector('input[type=search]')).toBeNull();
        click('.chain-settings .link-action');
        const input = panel.querySelector<HTMLInputElement>('input[type=search]')!;
        input.value = 'Wiki';
        input.dispatchEvent(new Event('input'));
        fixture.detectChanges();
        click('.chain-settings [role=option]');
        expect(panel.querySelector('input[type=search]')).toBeNull();
        expect(panel.querySelector('.linked')?.textContent).toContain('Patch 1.0');
        click('.chain-settings .confirm');
        expect(group.chainRequirements?.[0]).toMatchObject({ text: 'Read the guide', targetId: 'quest:draft:first' });
    });
    it('reorders with the keyboard and confirms removal without losing references', () => {
        const { click, fixture, button, group, panel } = chain();
        group.chainRequirements = ['First', 'Second'].map(text => ({ text, type: StoryRequirementType.Unlock, targetId: 'missing' }));
        fixture.detectChanges();
        click('.chain-settings .toggle');
        expect(panel.textContent).toContain('Unavailable content');
        button('[data-handle="1"]').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', altKey: true, bubbles: true }));
        fixture.detectChanges();
        expect(group.chainRequirements[0].text).toBe('Second');
        click('[data-delete="0"]');
        click('.keep');
        expect(group.chainRequirements).toHaveLength(2);
        click('[data-delete="0"]');
        click('.keep + button');
        expect(group.chainRequirements).toHaveLength(1);
        click('[data-edit="0"]');
        click('.chain-settings .linked button:last-child');
        expect(group.chainRequirements[0].targetId).toBe('missing');
        click('.chain-settings .confirm');
        expect(group.chainRequirements[0]).toEqual({ type: StoryRequirementType.Unlock, text: 'First' });
    });

    it('limits quest content to two levels and preserves children on parent removal', () => {
        const { fixture, root, data, component } = setup();
        const parent = data.rows[0];
        const click = (selector: string) => {root.querySelector<HTMLButtonElement>(selector)!.click(); fixture.detectChanges();};
        click('[data-editor-group="a"] .editor-group-link');
        click('[data-story-editor-row="first"] .row-icon-action');
        click('[data-story-editor-row="first"] .add-child');
        const child = data.rows[1];
        child.content = 'Find the key';
        expect(child.parentRowId).toBe(parent.id);
        expect(root.querySelector('[data-story-editor-row="first"] [data-story-editor-row] .add-child')).toBeNull();
        expect(root.querySelector('[data-story-editor-row="first"] [data-story-editor-row] input')).toBeTruthy();
        component.addChild(child);
        expect(data.rows).toHaveLength(3);
        expect(validPatchOverview(data)).toBe(true);
        child.checklists = [{ id: 'grid', template: 'checklist-grid', title: 'Grid', entries: [] }];
        expect(validPatchOverview(data)).toBe(false);
        delete child.checklists;
        component.addChild(parent);
        data.rows[2].content = 'Second child';
        data.rows[2].parentRowId = child.id;
        expect(validPatchOverview(data)).toBe(false);
        data.rows[2].parentRowId = parent.id;
        component.moveRow(2, -1);
        expect(data.rows[2]).toBe(child);
        component.removeRow(parent.id);
        expect(child.parentRowId).toBeUndefined();
        expect(validPatchOverview(data)).toBe(true);
    });
    it('shows Overview first, edits only the chosen panel and preserves row drafts when navigating', async () => {
        const { fixture, component, root, data, save } = setup();
        expect(component.editorSelection()).toBeNull();
        expect(root.querySelector('.editor-delete-group')).toBeNull();
        expect(root.querySelector<HTMLElement>('.section-editor-overview')?.hidden).toBe(false);
        expect([...root.querySelectorAll<HTMLElement>('.patch-edit-group')].every(group => group.hidden)).toBe(true);
        root.querySelector<HTMLButtonElement>('[data-editor-group="b"] .editor-group-link')!.click(); fixture.detectChanges();
        expect(component.editorSelection()).toBe('b');
        expect(root.querySelector('.chain-settings')).toBeTruthy();
        expect(root.querySelector('.editor-panel-heading > .editor-delete-group')?.textContent).toBe('Delete Content Group');
        expect(root.querySelector<HTMLElement>('.section-editor-overview')?.hidden).toBe(true);
        expect([...root.querySelectorAll<HTMLElement>('.patch-edit-group')].filter(group => !group.hidden).map(group => group.getAttribute('aria-label'))).toEqual(['Trailers']);
        component.expandedRow.set('second'); fixture.detectChanges(); await fixture.whenStable();
        const notes = root.querySelector<HTMLTextAreaElement>('[data-story-editor-row="second"] textarea[name="notes-second"]')!;
        notes.value = 'A long unsaved note'; notes.dispatchEvent(new Event('input')); fixture.detectChanges();
        component.selectEditorPanel(null); fixture.detectChanges(); component.selectEditorPanel('b'); fixture.detectChanges();
        expect(notes.value).toBe('A long unsaved note'); expect(data.rows[1].notes).toBe(notes.value);
        expect(save).not.toHaveBeenCalled();
    });
    it('separates Template Details from Overview and groups without resetting template drafts', async () => {
        const { fixture, component, root, data, save } = setup();
        const overview = root.querySelector<HTMLElement>('.section-editor-overview')!;
        const details = root.querySelector<HTMLElement>('.section-editor-template-details')!;
        expect(overview.hidden).toBe(false); expect(details.hidden).toBe(true);
        expect(overview.querySelector('fieldset')).toBeNull();
        expect(overview.querySelector('textarea')).not.toBeNull();
        expect(details.querySelector('gg-image-selector.patch-image-editor')?.textContent).toContain('Patch Overview Banner');
        expect(details.querySelector('.patch-image-editor[embedded]')?.closest('fieldset')?.querySelector('legend')?.textContent).toBe('Patch Overview Banner');
        root.querySelector<HTMLButtonElement>('.editor-template-details-link')!.click(); fixture.detectChanges(); await fixture.whenStable();
        expect(overview.hidden).toBe(true); expect(details.hidden).toBe(false);
        expect(root.querySelector('.editor-panel-heading h3')?.textContent).toBe('Template Details');
        expect(root.querySelector('.editor-template-details-link')?.getAttribute('aria-current')).toBe('page');
        expect(root.querySelector('.editor-overview-link:not(.editor-template-details-link)')?.getAttribute('aria-current')).toBeNull();
        expect(details.querySelector('gg-story-context-editor')).toBeNull();
        expect(details.querySelector('input[name=releaseDate]')).not.toBeNull();
        const version = details.querySelector<HTMLInputElement>('input[name=patchVersion]')!;
        version.value = '2.5'; version.dispatchEvent(new Event('input')); fixture.detectChanges();
        component.selectEditorPanel('a'); fixture.detectChanges();
        expect(component.templateDetailsOpen()).toBe(false); expect(details.hidden).toBe(true);
        component.selectTemplateDetails(); fixture.detectChanges();
        expect(version.value).toBe('2.5'); expect(data.patchVersion).toBe('2.5');
        component.selectEditorPanel(null); fixture.detectChanges();
        expect(overview.hidden).toBe(false); expect(component.editorPanelTitle()).toBe('Overview');
        expect(data.groups!.map(group => group.id)).toEqual(['a', 'b', 'c']); expect(save).not.toHaveBeenCalled();
    });
    it('places Activity Sub-type above Notes and removes obsolete flags without losing existing notes', async () => {
        const { fixture, component, root, data } = setup();
        Object.assign(data.rows[0], { subQuest: true, notesRight: 'Original additional note' });
        component.selectEditorPanel('a'); component.expandedRow.set('first'); fixture.detectChanges(); await fixture.whenStable();
        const card = root.querySelector<HTMLElement>('[data-story-editor-row="first"]')!;
        const subtype = card.querySelector('gg-story-subtype-editor')!;
        const notes = card.querySelector<HTMLTextAreaElement>('textarea[name="notes-first"]')!;
        const fieldOrder = [...card.querySelectorAll('gg-story-subtype-editor, textarea[name="notes-first"]')];
        expect(fieldOrder).toEqual([subtype, notes]);
        expect(card.querySelectorAll('gg-story-subtype-editor')).toHaveLength(1);
        expect(card.querySelector('.row-flags')).toBeNull();
        expect(card.textContent).not.toContain('Split Notes'); expect(card.textContent).not.toContain('Sub-quest');
        expect(card.querySelector<HTMLTextAreaElement>('textarea[name="notesRight-first"]')?.value).toBe('Original additional note');
        expect(data.rows[0].notes).toBe('Existing note'); expect(data.rows[0].subQuest).toBe(true);
    });
    it('keeps row details and drafts while collapsing panels and provides working summary actions', async () => {
        const { fixture, component, root, data, save } = setup();
        component.selectEditorPanel('a'); fixture.detectChanges();
        const card = root.querySelector<HTMLElement>('[data-story-editor-row="first"]')!;
        card.querySelector<HTMLButtonElement>('[aria-label="Edit Wiki"]')!.click(); fixture.detectChanges(); await fixture.whenStable();
        expect(component.expandedRow()).toBe('first');
        const toggles = card.querySelectorAll<HTMLButtonElement>('.context-panel-toggle');
        expect(toggles).toHaveLength(2);
        expect(toggles[0].getAttribute('aria-expanded')).toBe('false');
        const body = card.querySelector<HTMLElement>('.context-panel-body')!;
        expect(body.hasAttribute('inert')).toBe(true);
        toggles[0].click(); fixture.detectChanges();
        expect(body.hasAttribute('inert')).toBe(false);
        const add = [...body.querySelectorAll<HTMLButtonElement>('button')].find(button => button.textContent?.includes('Add requirement'))!;
        add.click(); fixture.detectChanges(); await fixture.whenStable();
        const description = body.querySelector<HTMLTextAreaElement>('textarea')!;
        description.value = 'Complete the introduction'; description.dispatchEvent(new Event('input')); fixture.detectChanges();
        toggles[0].click(); fixture.detectChanges(); toggles[0].click(); fixture.detectChanges();
        expect(description.value).toBe('Complete the introduction');
        expect(toggles[0].querySelector('.context-panel-count')?.textContent).toBe('1');
        expect(data.rows[0].context?.requirements?.[0].text).toBe('Complete the introduction');
        card.querySelector<HTMLButtonElement>('[aria-label="Delete Wiki"]')!.click(); fixture.detectChanges();
        expect(data.rows.map(row => row.id)).toEqual(['second']);
        expect(save).not.toHaveBeenCalled();
    });
    it('reorders groups by drag position without changing row IDs, ownership, links or completion', async () => {
        const { fixture, component, data, root, entry, save } = setup();
        const rows = structuredClone(data.rows); const progress = structuredClone(entry.storyRowCompletion);
        const source = data.groups![0], target = data.groups![2];
        const button = root.querySelector<HTMLButtonElement>('[data-editor-group="a"] .editor-group-link')!;
        const focus = vi.spyOn(button, 'focus');
        component.startGroupDrag({ dataTransfer: { setData: vi.fn() } } as unknown as DragEvent, source);
        component.groupDropAfter.set(true);
        component.dropGroup({ preventDefault: vi.fn() } as unknown as DragEvent, target);
        fixture.detectChanges(); await fixture.whenStable();
        expect(data.groups!.map(group => group.id)).toEqual(['b', 'c', 'a']);
        expect(component.editorSelection()).toBe('a'); expect(component.draggingGroup()).toBe('');
        expect(focus).toHaveBeenCalledWith({ preventScroll: true });
        expect(data.rows).toEqual(rows); expect(entry.storyRowCompletion).toEqual(progress);
        expect(validPatchOverview(data)).toBe(true); expect(save).not.toHaveBeenCalled();
        component.startGroupDrag({ dataTransfer: { setData: vi.fn() } } as unknown as DragEvent, source); component.endGroupDrag();
        expect(data.groups!.map(group => group.id)).toEqual(['b', 'c', 'a']);
    });
    it('supports keyboard ordering, opens new groups, and keeps removed group content accessible', async () => {
        const { fixture, component, root, data, save } = setup();
        root.querySelector<HTMLButtonElement>('[data-editor-group="b"] .editor-group-link')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', altKey: true, bubbles: true, cancelable: true }));
        fixture.detectChanges(); await fixture.whenStable();
        expect(data.groups!.map(group => group.id)).toEqual(['b', 'a', 'c']); expect(component.editorSelection()).toBe('b');
        root.querySelector<HTMLButtonElement>('.editor-panel-heading .editor-delete-group')!.click(); fixture.detectChanges();
        expect(component.editorSelection()).toBe(''); expect(data.rows.find(row => row.id === 'second')?.groupId).toBeUndefined();
        expect(root.querySelector('.editor-ungrouped-link')).not.toBeNull();
        root.querySelector<HTMLButtonElement>('.editor-add-group')!.click(); fixture.detectChanges();
        expect(component.editorSelection()).toBe(data.groups!.at(-1)!.id);
        expect(root.querySelector('.editor-panel-heading h3')?.textContent).toBe('New group');
        expect(data.rows.map(row => row.id)).toEqual(['first', 'second']); expect(save).not.toHaveBeenCalled();
    });
    it('handles removing an empty group and category changes without stranding the active panel or losing template data', () => {
        const { fixture, component, root, data, entry } = setup();
        component.selectEditorPanel('c'); fixture.detectChanges();
        root.querySelector<HTMLButtonElement>('.editor-panel-heading .editor-delete-group')!.click(); fixture.detectChanges();
        expect(component.editorSelection()).toBe('a');
        component.selectEditorPanel(null);
        const next = { ...entry, category: 'events', eventStory: { ...emptyPatchOverview(), groups: [{ id: 'event', title: 'Challenges' }] } };
        fixture.componentRef.setInput('entry', next); fixture.detectChanges();
        expect(component.data()).toBe(next.eventStory); expect(component.data().groups?.[0].id).toBe('event');
        expect((fixture.nativeElement as HTMLElement).querySelector('.section-editor-template-details gg-story-context-editor input[type=date]')).not.toBeNull();
        expect(next.patchOverview).toBe(data); expect(data.rows).toHaveLength(2);
    });
});

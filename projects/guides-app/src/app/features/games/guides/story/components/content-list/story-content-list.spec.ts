import { TestBed } from '@angular/core/testing';
import { StoryContentList } from "./story-content-list";
import { Entry } from "../../../../../../core/state/workspace.store";
import { emptyPatchOverview } from "@common/quests/story-template";
import type { PatchOverview } from "@lib/types/story-template.type";
import { StoryTrackingMode, StoryRequirementType } from "@lib/enums/story-tracking.enum";
import { storyProgress } from "../../utils/story-progress";

describe('Unified story reading view', () => {
    const base: Entry = { id: 'existing', game: 'genshin', kind: 'story', category: 'main-story', name: 'Existing guide',
        notes: '', order: 0, day: '', rarity: 1, members: [], requirements: [], completed: false, quantity: 0, target: 0 };
    function setup(category = 'main-story') {
        const data: PatchOverview = { ...emptyPatchOverview(), patchVersion: '1.0', groups: [{ id: 'area', title: 'Existing area' }], rows: [
            { id: 'heading', rowType: 'heading' as const, groupId: 'area', content: 'Quest chain', contentType: '', patch: '', notes: '' },
            { id: 'done', groupId: 'area', content: 'First quest', contentUrl: 'https://example.com/quest', contentType: '', patch: '1.0', notes: '* First **note**', notesRight: 'Right note' },
            { id: 'next', groupId: 'area', subQuest: true, content: 'Second quest', contentType: '', patch: '1.1', notes: '' },
        ] };
        const entry = { ...base, category, mainStory: data, storyRowCompletion: { done: true } };
        const fixture = TestBed.createComponent(StoryContentList);
        fixture.componentRef.setInput('entry', entry);
        fixture.componentRef.setInput('data', data);
        fixture.detectChanges();
        return { fixture, data, entry, root: (fixture.nativeElement as HTMLElement) as HTMLElement };
    }
    it.each(['patch-overview', 'main-story', 'side-stories', 'character-information', 'world-quests', 'lore', 'events', 'endgame-activity'])('renders an independently trackable group header in %s and restores the original header when disabled', category => {
        const { fixture, data, entry, root } = setup(category);
        const updated = structuredClone(data);
        updated.groups![0].trackHeaderCompletion = true;
        updated.groups![0].headerTask = { id: 'group-task', content: '', contentType: '', patch: '1.0', notes: 'Header notes' };
        fixture.componentRef.setInput('data', updated);
        fixture.componentRef.setInput('entry', { ...entry, storyContent: updated }); fixture.detectChanges();
        const emitted = vi.fn(); fixture.componentInstance.toggled.subscribe(emitted);
        const checkbox = root.querySelector<HTMLInputElement>('[aria-label="Complete group: Existing area"]')!;
        expect(checkbox).not.toBeNull(); expect(checkbox.disabled).toBe(false);
        checkbox.click(); fixture.detectChanges();
        expect(emitted).toHaveBeenCalledOnce(); expect(emitted.mock.calls[0][0]).toMatchObject({ id: 'group-task', content: 'Existing area' });
        expect(root.querySelectorAll('.guide-content-row input:checked')).toHaveLength(1);
        const disabled = structuredClone(updated); disabled.groups![0].trackHeaderCompletion = false;
        fixture.componentRef.setInput('data', disabled); fixture.componentRef.setInput('entry', { ...entry, storyContent: disabled }); fixture.detectChanges();
        expect(root.querySelector('.guide-tracked-header')).toBeNull();
        expect(disabled.groups![0].headerTask?.notes).toBe('Header notes');
    });
    it('animates only user toggles, waits for the pop to finish, and does not replay on data refresh', () => {
        const { fixture, entry, root } = setup();
        const checkbox = root.querySelector<HTMLInputElement>('#story-row-existing-next input')!;
        expect(checkbox.classList.contains('gg-checkbox-check')).toBe(false);
        checkbox.click(); fixture.detectChanges();
        expect(checkbox.classList.contains('gg-checkbox-check')).toBe(true);
        const finish = (name: string) => {
            const event = new Event('animationend', { bubbles: true });
            Object.defineProperty(event, 'animationName', { value: name });
            checkbox.dispatchEvent(event);
        };
        finish('scoped_gg-checkbox-draw');
        expect(checkbox.classList.contains('gg-checkbox-check')).toBe(true);
        fixture.componentRef.setInput('entry', { ...entry, storyRowCompletion: { done: true, next: true } }); fixture.detectChanges();
        finish('scoped_gg-checkbox-pop');
        expect(checkbox.classList.contains('gg-checkbox-check')).toBe(false);
        fixture.componentRef.setInput('entry', { ...entry, storyRowCompletion: { done: true, next: true } }); fixture.detectChanges();
        expect(checkbox.classList.contains('gg-checkbox-check')).toBe(false);
        checkbox.click(); fixture.detectChanges();
        expect(checkbox.classList.contains('gg-checkbox-uncheck')).toBe(true);
        finish('scoped_gg-checkbox-fade');
        expect(checkbox.classList.contains('gg-checkbox-uncheck')).toBe(false);
    });
    it('respects reduced motion without preventing completion', () => {
        vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })));
        try {
            const { fixture, root } = setup();
            const emitted = vi.fn(); fixture.componentInstance.toggled.subscribe(emitted);
            const checkbox = root.querySelector<HTMLInputElement>('#story-row-existing-next input')!;
            checkbox.click(); fixture.detectChanges();
            expect(emitted).toHaveBeenCalledOnce();
            expect(checkbox.className).not.toContain('gg-checkbox-');
        } finally { vi.unstubAllGlobals(); }
    });
    it('shows partial automatic group completion without changing independent manual header state', () => {
        const { fixture, data, entry, root } = setup();
        const updated = structuredClone(data);
        Object.assign(updated.groups![0], { trackHeaderCompletion: true, headerCompletion: 'all-required', headerTask: { id: 'group-task', content: '', contentType: '', patch: '', notes: '' } });
        fixture.componentRef.setInput('data', updated); fixture.componentRef.setInput('entry', { ...entry, storyContent: updated }); fixture.detectChanges();
        const checkbox = root.querySelector<HTMLInputElement>('.guide-tracked-header input')!;
        expect(checkbox.indeterminate).toBe(true); expect(checkbox.checked).toBe(false); expect(checkbox.disabled).toBe(true);
        const completed = { ...entry, storyContent: updated, storyRowCompletion: { done: true, next: true } };
        fixture.componentRef.setInput('entry', completed); fixture.detectChanges();
        expect(checkbox.indeterminate).toBe(false); expect(checkbox.checked).toBe(true);
        updated.groups![0].headerCompletion = 'manual';
        fixture.componentRef.setInput('data', structuredClone(updated)); fixture.detectChanges();
        expect(checkbox.indeterminate).toBe(false); expect(checkbox.checked).toBe(false);
    });
    it('uses the world group classification instead of repeating the section title without modifying saved titles', () => {
        const { fixture, data, entry, root } = setup('world-quests');
        fixture.componentRef.setInput('entry', { ...entry, name: 'Existing area' }); fixture.detectChanges();
        expect(root.querySelector('.world-group-heading h4')?.textContent?.trim()).toBe('Area Exploration');
        expect(root.querySelector('.world-group-heading h4 small')).toBeNull();
        expect(data.groups![0].title).toBe('Existing area');
    });
    for (const category of ['main-story', 'world-quests']) {
        it('displays shared requirements once without changing progress in ' + category, () => {
            const { fixture, data, entry, root } = setup(category);
            const updated = structuredClone(data);
            const group = updated.groups![0];
            const progress = fixture.componentInstance.groupProgress(group.id);
            expect(root.querySelector('.chain-requirements')).toBeNull();
            group.chainRequirements = [{ type: StoryRequirementType.Prerequisite, text: 'Adventure Rank 8' }];
            fixture.componentRef.setInput('data', updated);
            fixture.componentRef.setInput('entry', { ...entry, storyContent: updated });
            fixture.detectChanges();
            expect(root.querySelectorAll('.chain-requirements')).toHaveLength(1);
            expect(root.querySelector('.chain-requirements')?.textContent).toContain('Adventure Rank 8');
            expect(fixture.componentInstance.groupProgress(group.id)).toEqual(progress);
        });
    }

    it('suppresses duplicate main quest requirements without hiding unique conditions', () => {
        const { fixture, data, entry, root } = setup('side-stories');
        const updated = structuredClone(data);
        const group = updated.groups![0];
        const rank = { type: StoryRequirementType.Prerequisite, text: 'Reach Adventure Rank 5' };
        group.chainRequirements = [rank];
        group.mainQuest = { id: 'parent', content: group.title, contentType: '', patch: '', notes: '',
            context: { requirements: [{ ...rank, text: rank.text + '  ' }] } };
        fixture.componentRef.setInput('data', updated);
        fixture.componentRef.setInput('entry', { ...entry, storyContent: updated });
        fixture.detectChanges();
        expect(root.textContent?.split(rank.text)).toHaveLength(2);
        expect(root.querySelector('.guide-main-quest-details')).toBeNull();
        const next = structuredClone(updated);
        next.groups![0].mainQuest!.context!.requirements!.push({ ...rank, text: 'Finish the prologue' });
        fixture.componentRef.setInput('data', next);
        fixture.componentRef.setInput('entry', { ...entry, storyContent: next });
        fixture.detectChanges();
        expect(root.querySelector('.guide-main-quest-details')?.textContent).toContain('Finish the prologue');
        expect(root.textContent?.split(rank.text)).toHaveLength(2);
    });

    it('shows header-only world quest groups and derives automatic route completion without a writable header', () => {
        const { fixture, data, entry, root } = setup('world-quests');
        const updated = structuredClone(data);
        updated.rows = [];
        updated.groups![0].trackHeaderCompletion = true;
        updated.groups![0].headerTask = { id: 'group-task', content: '', contentType: '', patch: '', notes: '' };
        fixture.componentRef.setInput('data', updated); fixture.componentRef.setInput('entry', { ...entry, storyContent: updated }); fixture.detectChanges();
        expect(root.querySelector('.guide-tracked-header')).not.toBeNull();
        expect(root.querySelector('.guide-tracked-header button')).toBeNull();
        expect(root.querySelector('.guide-tracked-header .guide-header-spacer')?.getAttribute('aria-hidden')).toBe('true');
        expect(root.querySelector('.guide-world-section')).toBeNull();
        expect(root.querySelector('.guide-header-details')).toBeNull();
        expect(root.querySelector('.guide-tracked-header .guide-group-progress strong')?.textContent).toBe('0 / 1');
        fixture.componentRef.setInput('entry', { ...entry, storyContent: updated, storyRowCompletion: { 'group-task': true } });
        fixture.detectChanges();
        expect(root.querySelector('.guide-tracked-header .guide-group-progress strong')?.textContent).toBe('1 / 1');
        const routes = structuredClone(updated);
        routes.groups![0].headerCompletion = 'any-required';
        routes.rows = [ { ...data.rows[1], progressionRole: 'alternative' }, { ...data.rows[2], progressionRole: 'alternative' } ];
        fixture.componentRef.setInput('data', routes); fixture.componentRef.setInput('entry', { ...entry, storyContent: routes }); fixture.detectChanges();
        const header = root.querySelector<HTMLInputElement>('.guide-tracked-header input')!;
        expect(header.checked).toBe(true); expect(header.disabled).toBe(true);
        expect(root.querySelector('.guide-tracked-header .guide-header-spacer')).toBeNull();
        expect(root.querySelector('.guide-group-progression')).toBeNull();
        expect(root.querySelector('.guide-branch-hint')?.textContent).toBe('Complete either route');
    });
    it('keeps automatic header appearance stable while another component saves completion', () => {
        const { fixture, data, entry, root } = setup();
        const updated = structuredClone(data);
        updated.groups![0].trackHeaderCompletion = true;
        updated.groups![0].headerCompletion = 'any-required';
        updated.groups![0].headerTask = { id: 'automatic-header', content: '', contentType: '', patch: '', notes: '' };
        fixture.componentRef.setInput('data', updated);
        fixture.componentRef.setInput('entry', { ...entry, storyContent: updated });
        fixture.detectChanges();
        const header = root.querySelector<HTMLInputElement>('.guide-tracked-header input')!;
        const parent = header.closest('header');
        for (const busy of [true, false]) {
            fixture.componentRef.setInput('busy', busy);
            fixture.detectChanges();
            expect(root.querySelector('.guide-tracked-header input')).toBe(header);
            expect(header.closest('header')).toBe(parent);
            expect(header.disabled).toBe(true);
            expect(header.checked).toBe(true);
            expect(header.hasAttribute('aria-busy')).toBe(false);
        }
    });
    it.each(['patch-overview', 'main-story', 'side-stories', 'character-information', 'world-quests', 'lore', 'events', 'endgame-activity'])('renders reversible routes with independent collapse and original objective identities in %s', category => {
        const { fixture, data, entry, root } = setup(category);
        const updated = structuredClone(data);
        const group = updated.groups![0];
        group.trackHeaderCompletion = true;
        group.headerCompletion = 'all-required';
        group.headerTask = { id: 'header', content: '', contentType: '', patch: '', notes: '' };
        group.routesEnabled = true;
        group.routes = [{ id: 'a', title: 'Tin Castle', contentUrl: 'https://example.com/tin-castle', objectiveIds: ['done'] }, { id: 'b', title: 'Opera House', objectiveIds: ['next'] }];
        fixture.componentRef.setInput('data', updated);
        fixture.componentRef.setInput('entry', { ...entry, storyContent: updated }); fixture.detectChanges();
        const first = root.querySelector<HTMLInputElement>('[aria-label="Route complete: Tin Castle"]')!;
        expect(first.checked).toBe(true); expect(first.disabled).toBe(true);
        const titleLink = root.querySelector<HTMLAnchorElement>('.guide-route-heading h5 a')!;
        expect(titleLink.href).toBe('https://example.com/tin-castle');
        expect(titleLink.target).toBe('_blank');
        expect(titleLink.rel).toBe('noopener noreferrer');
        expect(root.querySelectorAll('.guide-route-heading h5 a')).toHaveLength(1);
        expect(root.querySelector<HTMLInputElement>('[aria-label="Route complete: Opera House"]')!.checked).toBe(false);
        expect(root.querySelectorAll('#story-row-existing-done')).toHaveLength(1);
        const objective = root.querySelector('#story-row-existing-done');
        root.querySelector<HTMLButtonElement>('[aria-label="Toggle route Tin Castle"]')!.click(); fixture.detectChanges();
        expect(root.querySelector('#guide-route-existing-area-a')?.getAttribute('aria-hidden')).toBe('true');
        expect(root.querySelector('#story-row-existing-done')).toBe(objective);
        const disabled = structuredClone(updated); disabled.groups![0].routesEnabled = false;
        fixture.componentRef.setInput('data', disabled); fixture.detectChanges();
        expect(root.querySelector('.guide-route')).toBeNull();
        expect(root.querySelector('#story-row-existing-done')).not.toBeNull();
        expect(disabled.groups![0].routes?.[0].objectiveIds).toEqual(['done']);
    });
    it.each(['main-story', 'world-quests', 'events'])('renders an independent header-only route with its own task details in %s', category => {
        const { fixture, data, entry, root } = setup(category);
        const updated = structuredClone(data), group = updated.groups![0];
        updated.rows = [];
        group.trackHeaderCompletion = true;
        group.headerCompletion = 'all-required';
        group.headerTask = { id: 'group-header', content: '', contentType: '', patch: '', notes: '' };
        group.routesEnabled = true;
        group.routes = [{ id: 'a', title: 'Tin Castle', objectiveIds: [], trackHeaderCompletion: true, headerCompletion: 'manual', headerTask: { id: 'route-task', content: '', contentType: '', patch: '1.0', notes: 'Route notes', context: { subtype: 'Mission', requirements: [{ type: StoryRequirementType.Prerequisite, text: 'Unlock route A' }] } } }];
        fixture.componentRef.setInput('data', updated);
        fixture.componentRef.setInput('entry', { ...entry, storyContent: updated }); fixture.detectChanges();
        const input = root.querySelector<HTMLInputElement>('[aria-label="Route complete: Tin Castle"]')!;
        expect(input.disabled).toBe(false);
        expect(root.querySelector('.guide-route-heading .guide-group-progress strong')?.textContent).toBe('0 / 1');
        expect(root.querySelector('.guide-route-heading .guide-activity-subtype')?.textContent).toBe('Mission');
        expect(root.querySelector('.guide-route .guide-header-details')?.textContent).toContain('Unlock route A');
        const emitted = vi.fn(); fixture.componentInstance.toggled.subscribe(emitted);
        input.click(); fixture.detectChanges();
        expect(emitted).toHaveBeenCalledWith(expect.objectContaining({ id: 'route-task', content: 'Tin Castle' }));
        fixture.componentRef.setInput('entry', { ...entry, storyContent: updated, storyRowCompletion: { 'route-task': true } }); fixture.detectChanges();
        expect(input.checked).toBe(true);
        expect(root.querySelector('.guide-route-heading .guide-group-progress strong')?.textContent).toBe('1 / 1');
        fixture.componentRef.setInput('busy', true); fixture.detectChanges();
        expect(input.getAttribute('aria-busy')).toBe('true');
    });
    it.each(['patch-overview', 'main-story', 'side-stories', 'character-information', 'world-quests', 'lore', 'events', 'endgame-activity'])('allows a custom group icon and restores the default in %s', category => {
        const { fixture, data, root } = setup(category);
        const updated = structuredClone(data);
        if (category === 'main-story' || category === 'side-stories') {updated.groups![0].mainQuest = { ...updated.rows[1], content: 'Parent quest' };}
        updated.groups![0].icon = '/api/games/genshin/images/group.webp';
        fixture.componentRef.setInput('data', updated); fixture.detectChanges();
        expect(root.querySelector('.guide-section-heading .custom-group-icon img')?.getAttribute('src')).toBe(updated.groups![0].icon);
        const symbol = structuredClone(updated); symbol.groups![0].icon = '★';
        fixture.componentRef.setInput('data', symbol); fixture.detectChanges();
        expect(root.querySelector('.guide-section-heading .custom-group-icon')?.textContent?.trim()).toBe('★');
        const preset = structuredClone(symbol); preset.groups![0].icon = 'preset:clipboard';
        fixture.componentRef.setInput('data', preset); fixture.detectChanges();
        expect(root.querySelector('.custom-group-icon svg path')?.getAttribute('d')).toContain('M9 5H6');
        expect(getComputedStyle(root.querySelector('.custom-group-icon')!).marginInlineStart).not.toBe('auto');
        const cleared = structuredClone(symbol); cleared.groups![0].icon = '';
        fixture.componentRef.setInput('data', cleared); fixture.detectChanges();
        expect(root.querySelector('.custom-group-icon')).toBeNull();
        expect(root.querySelector('.guide-section-heading h4')).not.toBeNull();
    });
    it.each(['patch-overview', 'main-story', 'side-stories', 'character-information', 'world-quests', 'lore', 'events', 'endgame-activity'])('renders the shared mission subtype badge in %s without duplicate context text', category => {
        const { fixture, data, root } = setup(category);
        const updated = structuredClone(data);
        updated.rows[1].context = { subtype: 'Important Mission' };
        fixture.componentRef.setInput('data', updated);
        fixture.detectChanges();
        const row = root.querySelector('#story-row-existing-done')!;
        const badge = row.querySelector('.guide-activity-subtype')!;
        expect(badge.textContent).toBe('Important Mission');
        expect(badge.parentElement?.classList.contains('guide-row-tags')).toBe(true);
        expect(row.querySelector('.guide-row-context')).toBeNull();
        expect(root.querySelector('#story-row-existing-next .guide-activity-subtype')).toBeNull();
    });
    it.each(['main-story', 'side-stories', 'endgame-activity'])('shows %s requirements beside the title and keeps notes separately collapsible', category => {
        const { fixture, data, entry, root } = setup(category);
        const updated = structuredClone(data);
        updated.rows[1].context = { requirements: [{ type: StoryRequirementType.Prerequisite, text: 'Complete the prologue', targetId: 'required-quest' }] };
        updated.rows[2].context = { prerequisites: [] };
        fixture.componentRef.setInput('data', updated);
        fixture.componentRef.setInput('relatedEntries', [{ ...entry, id: 'required-quest', name: 'Cradle of Ages' }]);
        fixture.detectChanges();
        const row = root.querySelector('#story-row-existing-done')!;
        const requirements = row.querySelector('.guide-row-with-requirements > .guide-objective-details')!;
        expect(requirements.textContent).toContain('Requirements:');
        expect(requirements.textContent).toContain('Complete the prologue');
        expect(requirements.querySelector('a')?.textContent).toBe('Cradle of Ages');
        expect(requirements.closest('details')).toBeNull();
        expect(row.querySelector('details.guide-row-details')).toBeNull();
        const notes = row.querySelector<HTMLButtonElement>('.guide-notes-toggle')!;
        expect(notes.textContent?.trim()).toBe('Notes');
        expect(notes.getAttribute('aria-expanded')).toBe('false');
        notes.click(); fixture.detectChanges();
        expect(notes.getAttribute('aria-expanded')).toBe('true');
        expect(row.querySelector('.guide-notes-content')?.textContent).not.toContain('Complete the prologue');
        expect(root.querySelector('#story-row-existing-next .guide-objective-details')).toBeNull();
    });
    it('preserves row anchors, Markdown, split notes and sub-quest hierarchy without giving headings checkboxes', () => {
        const { fixture, data, root } = setup();
        expect(root.querySelectorAll('input[type="checkbox"]').length).toBe(2);
        expect(root.querySelector('#story-row-existing-heading input')).toBeNull();
        expect(root.querySelector('#story-row-existing-done .notes-markdown li strong')?.textContent).toBe('note');
        expect(root.querySelector('.guide-split-notes')?.textContent).toContain('Right note');
        expect(root.querySelector('#story-row-existing-next.guide-subquest')).toBeNull();
        expect(root.querySelector('#story-row-existing-done .guide-patch-badge')).toBeNull();
        expect(root.querySelector('#story-row-existing-next .guide-patch-badge')?.textContent).toBe('Patch 1.1');
        const toggled = vi.fn();
        fixture.componentInstance.toggled.subscribe(toggled);
        root.querySelector<HTMLInputElement>('#story-row-existing-next input')!.click();
        expect(toggled).toHaveBeenCalledWith(data.rows[2]);
        expect(data.rows.map(row => row.id)).toEqual(['heading', 'done', 'next']);
    });
    it('uses consumption labels without a local search and preserves incomplete filtering and reveal behavior', () => {
        const { fixture, root, data } = setup('lore');
        expect(root.querySelector('input[type="checkbox"]')?.getAttribute('aria-label')).toBe('Read: First quest');
        expect(root.querySelector('input[type="search"]')).toBeNull();
        fixture.componentInstance.collapsed.set(['area']);
        document.dispatchEvent(new CustomEvent('story-guide-reveal', { detail: 'story-row-existing-done' }));
        fixture.detectChanges();
        expect(fixture.componentInstance.collapsed()).toEqual([]);
        expect(root.querySelector('#story-row-existing-next')).not.toBeNull();
        expect(data.rows.length).toBe(3);
        fixture.componentRef.setInput('incompleteOnly', true);
        fixture.detectChanges();
        expect(root.querySelector('#story-row-existing-done')).toBeNull();
    });
    it('shows cycle-specific stages and keeps progress consistent with dashboard counts', () => {
        const { fixture, data, entry, root } = setup('endgame-activity');
        data.context = { trackingMode: StoryTrackingMode.Recurring, cycleId: 'cycle-2' };
        const activity = { ...entry, eventStory: structuredClone(data), storyRowCompletion: { done: true, 'cycle:cycle-1:next': true } };
        fixture.componentRef.setInput('entry', activity);
        fixture.componentRef.setInput('data', activity.eventStory);
        fixture.detectChanges();
        expect(root.querySelector('.guide-activity')).not.toBeNull();
        expect(fixture.componentInstance.completed()).toBe(0);
        expect(storyProgress([activity])).toEqual({ total: 2, completed: 0, percent: 0 });
    });
    it('collapses without discarding rows and removes hidden content from keyboard navigation', () => {
        const { fixture, root, data } = setup();
        const button = root.querySelector<HTMLButtonElement>('.guide-section-heading button')!;
        const content = root.querySelector<HTMLElement>('.guide-section-content')!;
        button.click();
        fixture.detectChanges();
        expect(button.getAttribute('aria-expanded')).toBe('false');
        expect(content.classList.contains('collapsed')).toBe(true);
        expect(content.hasAttribute('inert')).toBe(true);
        expect(content.getAttribute('aria-hidden')).toBe('true');
        expect(root.querySelectorAll('.guide-content-row').length).toBe(3);
        button.click();
        fixture.detectChanges();
        expect(button.getAttribute('aria-expanded')).toBe('true');
        expect(content.hasAttribute('inert')).toBe(false);
        expect(data.rows[1].notesRight).toBe('Right note');
    });
    it('links the main quest heading independently from collapse controls and tracks only its quests', () => {
        const { fixture, data, root, entry } = setup();
        const parent = { id: 'parent', contentType: '', content: 'Everwinter Without Mercy', contentUrl: 'https://example.com/main', patch: '', notes: '* Parent note' };
        const migrated = { ...data, groups: [{ id: 'area', title: parent.content, mainQuest: parent }] };
        fixture.componentRef.setInput('data', migrated);
        fixture.componentRef.setInput('entry', { ...entry, mainStory: migrated });
        fixture.detectChanges();
        expect(root.querySelector('.guide-main-quest-heading h4 a')?.getAttribute('href')).toBe(parent.contentUrl);
        expect(root.querySelector('#story-row-existing-parent input')).toBeNull();
        expect(root.querySelector('.guide-main-quest-details li')?.textContent).toBe('Parent note');
        expect(root.querySelectorAll('input[type="checkbox"]').length).toBe(2);
        expect(root.querySelector('.guide-main-quest-progress strong')?.textContent).toBe('1 / 2');
        expect(root.querySelector('.guide-main-quest-progress small')?.textContent).toBe('50%');
        expect(getComputedStyle(root.querySelector('.guide-main-quest-progress')!).flexDirection).toBe('row');
        expect(root.querySelector('.guide-main-quest-title p')).toBeNull();
        expect(root.querySelector('.guide-main-quest-title .guide-patch-badge')).toBeNull();
        fixture.componentRef.setInput('incompleteOnly', true);
        fixture.detectChanges();
        expect(root.querySelector('.guide-main-quest-progress strong')?.textContent).toBe('1 / 2');
        root.querySelector<HTMLButtonElement>('.guide-main-quest-heading button')!.click();
        fixture.detectChanges();
        expect(root.querySelector('.guide-section-content')?.hasAttribute('inert')).toBe(true);
    });
    it.each(['genshin', 'endfield', 'zzz'])('renders %s character quests with the shared quest card layout', game => {
        const { fixture, data, entry, root } = setup('side-stories');
        const parent = { id: 'character-quest', contentType: '', content: 'Character chapter', contentUrl: 'https://example.com/character-story', patch: '1.0', notes: '' };
        const story = { ...data, groups: [{ id: 'area', title: parent.content, mainQuest: parent }] };
        fixture.componentRef.setInput('data', story);
        fixture.componentRef.setInput('entry', { ...entry, game, sideStories: story });
        fixture.detectChanges();
        expect(root.querySelector('.primary-quest-reading.patch-reading-view')).not.toBeNull();
        expect(root.querySelector('.guide-main-quest-title p')).toBeNull();
        expect(root.querySelector('.guide-main-quest-heading .quest-heading-icon')).not.toBeNull();
        expect(root.querySelector('.guide-main-quest-heading h4 a')?.getAttribute('href')).toBe(parent.contentUrl);
        expect(root.querySelector('.guide-main-quest-progress strong')?.textContent).toBe('1 / 2');
        expect(root.querySelector('.guide-main-quest-progress small')?.textContent).toBe('50%');
        expect(root.querySelector('.guide-subquest')).toBeNull();
        expect(root.querySelector('#story-row-existing-character-quest input')).toBeNull();
    });
});

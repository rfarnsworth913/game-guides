import { EntityType, generateId } from '@common/workspace/entity-id';
import { Component, ElementRef, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { StoryChecklist, StoryChecklistEntry } from '@lib/types/story-checklist.type';
import type { StoryTableRow } from '@lib/types/story-template.type';
import { bulkChecklistEntries, checklistReference } from '@common/quests/story-checklist';
import { STORY_GROUP_ICONS } from '@lib/constants/story-group-icons.constants';
import { CheckboxDirective } from '../../../../../../shared/directives/checkbox/checkbox';
import { SelectDirective } from '../../../../../../shared/directives/select/select';
import { DialogFocusDirective } from '../../../../../../shared/directives/dialog-focus/dialog-focus';
import { StoryGroupIcon } from '../group-icon/story-group-icon';

@Component({
    selector: 'gg-checklist-editor',
    imports: [FormsModule, CheckboxDirective, SelectDirective, DialogFocusDirective, StoryGroupIcon],
    templateUrl: './checklist-editor.html',
    styleUrl: './checklist-editor.scss',
})
export class ChecklistEditor {
    readonly row = input.required<StoryTableRow | undefined>();
    readonly embedded = input(false);
    readonly created = output<StoryChecklist>();
    readonly icons = STORY_GROUP_ICONS;
    readonly mode = signal<'section' | 'entry' | 'bulk' | 'delete-section' | 'delete-entry' | null>(null);
    readonly selected = signal<string>('');
    readonly sectionDraft = signal<StoryChecklist | null>(null);
    readonly itemDraft = signal<StoryChecklistEntry | null>(null);
    readonly editingItem = signal(false);
    readonly bulk = signal('');
    readonly error = signal('');
    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
    private drag: { sectionId: string; itemId?: string } | null = null;
    sections(): StoryChecklist[] { return this.row()?.checklists ?? []; }
    section(): StoryChecklist | undefined { return this.sections().find(section => section.id === this.selected()); }
    close(): void { this.mode.set(null); this.error.set(''); }
    editSection(section?: StoryChecklist): void {
        this.sectionDraft.set(section ? structuredClone(section) : { id: generateId(EntityType.Checklist), template: 'checklist-grid', title: '', columns: 3,
            collapsible: true, showCount: true, showPercentage: true, includeInParentProgress: false, entries: [] });
        this.error.set(''); this.mode.set('section');
    }
    saveSection(): void {
        const draft = this.sectionDraft();
        if (!draft?.title.trim() || draft.title.length > 300) { this.error.set('Enter a section title of up to 300 characters.'); return; }
        const sections = this.sections();
        const index = sections.findIndex(section => section.id === draft.id);
        if (index < 0 && sections.length >= 100) { this.error.set('A row supports up to 100 checklist sections.'); return; }
        const saved = { ...draft, title: draft.title.trim() };
        const row = this.row();
        if (!row) {
            this.created.emit(saved);
            this.close();
            return;
        }
        row.checklists = index < 0 ? [...sections, saved] : sections.map(section => section.id === draft.id ? { ...saved, entries: section.entries } : section);
        this.close();
    }
    editItem(section: StoryChecklist, item?: StoryChecklistEntry): void {
        this.selected.set(section.id); this.editingItem.set(!!item);
        this.itemDraft.set(item ? structuredClone(item) : { id: generateId(EntityType.ChecklistEntry), title: '' });
        this.error.set(''); this.mode.set('entry');
    }
    saveItem(another = false): void {
        const section = this.section(), draft = this.itemDraft();
        if (!section || !draft) { return; }
        if (!draft.title.trim() || draft.title.length > 1000) { this.error.set('Enter an entry title of up to 1,000 characters.'); return; }
        if (draft.referenceUrl?.trim() && !checklistReference(draft.referenceUrl.trim())) { this.error.set('Reference links must use HTTP or HTTPS.'); return; }
        if ((draft.notes?.length ?? 0) > 4000) { this.error.set('Notes must be no longer than 4,000 characters.'); return; }
        if (!this.editingItem() && section.entries.length >= 1000) { this.error.set('A checklist supports up to 1,000 entries.'); return; }
        const saved: StoryChecklistEntry = { id: draft.id, title: draft.title.trim(), ...(draft.notes?.trim() ? { notes: draft.notes.trim() } : {}),
            ...(draft.referenceUrl?.trim() ? { referenceUrl: draft.referenceUrl.trim() } : {}), ...(draft.missable ? { missable: true } : {}) };
        section.entries = this.editingItem() ? section.entries.map(item => item.id === draft.id ? saved : item) : [...section.entries, saved];
        if (another) {
            this.itemDraft.set({ id: generateId(EntityType.ChecklistEntry), title: '' }); this.editingItem.set(false); this.error.set('');
            queueMicrotask(() => this.host.nativeElement.querySelector<HTMLInputElement>('[data-checklist-title]')?.focus());
        } else { this.close(); }
    }
    openBulk(section: StoryChecklist): void { this.selected.set(section.id); this.bulk.set(''); this.error.set(''); this.mode.set('bulk'); }
    bulkTitles(): string[] { return this.bulk().split(/\r?\n/).map(line => line.trim()).filter(Boolean); }
    saveBulk(): void {
        const section = this.section(); if (!section) { return; }
        const titles = this.bulkTitles();
        if (!titles.length || titles.length + section.entries.length > 1000 || titles.some(title => title.length > 1000)) {
            this.error.set('Enter one title per line, up to 1,000 characters each and 1,000 entries per checklist.'); return;
        }
        section.entries = [...section.entries, ...bulkChecklistEntries(this.bulk())]; this.close();
    }
    duplicate(section: StoryChecklist, item: StoryChecklistEntry): void {
        if (section.entries.length >= 1000) { return; }
        const entries = [...section.entries]; entries.splice(entries.indexOf(item) + 1, 0, { ...structuredClone(item), id: generateId(EntityType.ChecklistEntry) }); section.entries = entries;
    }
    confirmDelete(section: StoryChecklist, item?: StoryChecklistEntry): void {
        this.selected.set(section.id); this.itemDraft.set(item ?? null); this.mode.set(item ? 'delete-entry' : 'delete-section');
    }
    deleteSelected(): void {
        if (this.mode() === 'delete-section') { this.row()!.checklists = this.sections().filter(section => section.id !== this.selected()); }
        else { const section = this.section(); if (section) { section.entries = section.entries.filter(item => item.id !== this.itemDraft()?.id); } }
        this.close();
    }
    moveSection(index: number, delta: number): void { const sections = [...this.sections()]; this.move(sections, index, index + delta); this.row()!.checklists = sections; }
    moveItem(section: StoryChecklist, index: number, delta: number): void { const items = [...section.entries]; this.move(items, index, index + delta); section.entries = items; }
    private move<T>(items: T[], from: number, to: number): void {
        if (from >= 0 && from < items.length && to >= 0 && to < items.length) { const [item] = items.splice(from, 1); items.splice(to, 0, item); }
    }
    submitDialog(event: Event): void {
        if (!(event.target instanceof HTMLInputElement) || event.target.type === 'checkbox') { return; }
        event.preventDefault(); event.stopPropagation();
        if (this.mode() === 'section') { this.saveSection(); }
        else if (this.mode() === 'entry') { this.saveItem(); }
    }
    closeMenu(event: Event, menu: HTMLDetailsElement): void {
        event.stopPropagation(); menu.open = false; menu.querySelector<HTMLElement>('summary')?.focus();
    }
    menuBlur(event: FocusEvent, menu: HTMLDetailsElement): void {
        if (!(event.relatedTarget instanceof Node) || !menu.contains(event.relatedTarget)) { menu.open = false; }
    }
    endDrag(): void { this.drag = null; }
    startDrag(event: DragEvent, section: StoryChecklist, item?: StoryChecklistEntry): void {
        event.stopPropagation(); this.drag = { sectionId: section.id, ...(item ? { itemId: item.id } : {}) };
        event.dataTransfer?.setData('text/plain', item?.id ?? section.id);
    }
    allowDrop(event: DragEvent): void { if (this.drag) { event.preventDefault(); event.stopPropagation(); } }
    drop(event: DragEvent, section: StoryChecklist, item?: StoryChecklistEntry): void {
        event.preventDefault(); event.stopPropagation();
        if (this.drag?.itemId && item && this.drag.sectionId === section.id) {
            const items = [...section.entries]; this.move(items, items.findIndex(entry => entry.id === this.drag?.itemId), items.indexOf(item)); section.entries = items;
        } else if (this.drag && !this.drag.itemId && !item) {
            const sections = [...this.sections()]; this.move(sections, sections.findIndex(entry => entry.id === this.drag?.sectionId), sections.indexOf(section)); this.row()!.checklists = sections;
        }
        this.drag = null;
    }
}

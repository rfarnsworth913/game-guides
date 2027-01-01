import { Component, HostListener, input, output, signal } from '@angular/core';
import type { Entry } from '@lib/types/workspace.type';
import type { StoryTableRow } from '@lib/types/story-template.type';
import type { StoryChecklistEntry, StoryChecklist } from '@lib/types/story-checklist.type';
import { checklistReference, checklistTask } from '@common/quests/story-checklist';
import { storyCompletionKey, storyRowDone } from '@common/quests/story-guide';
import { CheckboxDirective } from '../../../../../../shared/directives/checkbox/checkbox';
import { StoryGroupIcon } from '../group-icon/story-group-icon';

@Component({
    selector: 'gg-checklist-grid',
    imports: [CheckboxDirective, StoryGroupIcon],
    templateUrl: './checklist-grid.html',
    styleUrl: './checklist-grid.scss',
})
export class ChecklistGrid {
    readonly parent = input.required<StoryTableRow>();
    readonly entry = input.required<Entry>();
    readonly disabled = input(false);
    readonly busy = input(false);
    readonly toggled = output<StoryTableRow>();
    readonly collapsed = signal<string[]>([]);
    readonly reference = checklistReference;
    readonly done = (item: StoryChecklistEntry) => storyRowDone(this.entry(), checklistTask(item, this.parent()));
    readonly trackable = (item: StoryChecklistEntry) => storyCompletionKey(this.entry(), checklistTask(item, this.parent())) !== null;
    progress(section: StoryChecklist) {
        const total = section.entries.length, completed = section.entries.filter(this.done).length;
        return { total, completed, remaining: total - completed, percent: total ? Math.round(completed / total * 100) : 0 };
    }
    anchor(item: StoryChecklistEntry): string { return 'story-row-' + this.entry().id + '-' + item.id; }
    @HostListener('document:story-guide-reveal', ['$event'])
    reveal(event: Event): void {
        if (!(event instanceof CustomEvent) || !this.collapsed().length) {return;}
        const section = this.parent().checklists?.find(group => group.entries.some(item => this.anchor(item) === event.detail));
        if (section) {this.collapsed.update(ids => ids.filter(id => id !== section.id));}
    }
    toggleSection(id: string): void { this.collapsed.update(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]); }
    toggle(item: StoryChecklistEntry): void {
        if (!this.disabled() && !this.busy() && this.trackable(item)) { this.toggled.emit(checklistTask(item, this.parent())); }
    }
}

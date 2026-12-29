import { Component, computed, ElementRef, inject, Injectable, input, model, OnDestroy, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { validChainRequirements } from '@common/quests/story-guide';
import { contentResolver } from '@common/quests/content-reference';
import { StoryRequirementType as Type } from '@lib/enums/story-tracking.enum';
import type { ChainRequirement as Requirement } from '@lib/types/story-group.type';
import type { Entry } from '@lib/types/workspace.type';
import { SelectDirective } from '../../../../../../shared/directives/select/select';
import { storyRequirementLinks } from '../../utils/story-requirement-links';
import { RequirementPicker } from './requirement-picker';

const types: Record<Type, { label: string; path: string }> = {
    [Type.Prerequisite]: { label: 'Prerequisite', path: 'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3' },
    [Type.Unlock]: { label: 'Unlock', path: 'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0 M12 14v3' },
    [Type.TimeGate]: { label: 'Time gate', path: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l4 2' },
    [Type.Location]: { label: 'Location', path: 'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13 M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0' },
    [Type.Missable]: { label: 'Missable', path: 'M12 3 2 21h20z M12 9v5m0 3v1' },
    [Type.Spoiler]: { label: 'Spoiler', path: 'M2 12Q12-3 22 12Q12 27 2 12 M3 3l18 18' },
    [Type.Reward]: { label: 'Reward', path: 'M3 8h18v5H3z M5 13v8h14v-8 M12 8v13 M12 8Q2 7 7 3Q10 2 12 8Q14 2 17 3Q22 7 12 8' },
    [Type.Recommendation]: { label: 'Recommendation', path: 'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z' },
};

@Injectable({ providedIn: 'root' })
export class ChainEditState {
    readonly active = signal('');
}

@Component({
    selector: 'gg-chain-requirements',
    imports: [NgTemplateOutlet, FormsModule, SelectDirective, RequirementPicker],
    templateUrl: './chain-requirements.html',
    styleUrl: './chain-requirements.scss',
})
export class ChainRequirements implements OnDestroy {
    readonly items = model<Requirement[]>();
    readonly game = input.required<string>();
    readonly entries = input.required<Entry[]>();
    readonly groupName = input.required<string>();
    readonly state = inject(ChainEditState);
    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
    readonly expanded = signal(false);
    readonly draft = signal<Requirement | null>(null);
    readonly searching = signal(false);
    readonly choices = Object.values(Type);
    readonly types = types;
    readonly links = computed(() => new Map(storyRequirementLinks(this.entries(), this.game()).map(link => [link.id, link])));
    readonly rows = computed(() => this.items() ?? []);
    private readonly resolve = computed(() => contentResolver(this.entries(), this.game()));
    readonly destination = computed(() => this.resolve()(this.draft()?.targetId ?? ''));
    readonly inventory = computed(() => this.destination().target?.kind === 'inventory');
    readonly valid = computed(() => {
        const value = this.draft();
        return !!value?.text.trim() && validChainRequirements([value]) &&
            (!value.relationship || this.destination().status === 'resolved') &&
            (value.relationship !== 'quantity' || this.inventory());
    });
    index = -1;
    deleting = -1;
    dragging = -1;

    private focus(selector: string): void {
        setTimeout(() => this.host.nativeElement.querySelector<HTMLElement>(selector)?.focus());
    }
    begin(index = this.rows().length): void {
        if (this.state.active() || this.deleting >= 0 || index >= 100) {return;}
        this.index = index;
        this.dragging = -1;
        this.expanded.set(true);
        this.state.active.set(this.groupName() || 'Untitled group');
        this.draft.set({ ...(this.rows()[index] ?? { type: Type.Prerequisite, text: '' }) });
        this.focus('textarea');
    }
    change(fields: Partial<Requirement>): void {
        this.draft.update(value => value && { ...value, ...fields });
    }
    relationship(relationship: Requirement['relationship']): void {
        const value = this.draft();
        if (!value) {return;}
        const next = { ...value };
        delete next.amount;
        if (relationship) {next.relationship = relationship;}
        else {delete next.relationship;}
        if (relationship === 'quantity') {next.amount = value.amount ?? 1;}
        this.draft.set(next);
    }
    link(id: string): void {
        const value = this.draft();
        if (!value) {return;}
        const next = { ...value };
        if (id !== value.targetId) {
            delete next.relationship;
            delete next.amount;
        }
        if (id) {
            const title = this.links().get(id)?.name;
            if (title && (!value.text.trim() || (value.targetId && value.text === this.links().get(value.targetId)?.name))) {
                next.text = title;
            }
            next.targetId = id;
            if (id !== value.targetId) {next.relationship = value.type === Type.Prerequisite ? 'prerequisite' : 'reference';}
        } else {delete next.targetId;}
        this.draft.set(next);
        this.searching.set(false);
        this.focus('.link-action');
    }
    search(): void {
        this.searching.set(true);
        this.focus('input[type=search]');
    }
    finish(save: boolean): void {
        const value = this.draft();
        if (!value || (save && !this.valid())) {return;}
        if (save) {
            const rows = [...this.rows()];
            rows[this.index] = { ...value, text: value.text.trim() };
            this.items.set(rows);
        }
        this.draft.set(null);
        this.state.active.set('');
        this.searching.set(false);
        this.focus(this.rows()[this.index] ? '[data-edit="' + this.index + '"]' : '.add');
    }
    confirmDelete(remove: boolean): void {
        if (this.deleting < 0 || this.state.active()) {return;}
        if (remove) {this.items.set(this.rows().filter((_, i) => i !== this.deleting));}
        const index = Math.min(this.deleting, this.rows().length - 1);
        this.deleting = -1;
        this.focus(index < 0 ? '.add' : '[data-delete="' + index + '"]');
    }
    askDelete(index: number): void {
        this.dragging = -1;
        this.deleting = index;
        this.focus('.keep');
    }
    move(from: number, to: number, event: Event): void {
        event.preventDefault();
        event.stopPropagation();
        this.dragging = -1;
        const rows = [...this.rows()];
        if (this.state.active() || this.deleting >= 0 || !rows[from] || !rows[to] || from === to) {return;}
        rows.splice(to, 0, ...rows.splice(from, 1));
        this.items.set(rows);
        this.focus('[data-handle="' + to + '"]');
    }
    ngOnDestroy(): void {
        if (this.draft()) {this.state.active.set('');}
    }
}

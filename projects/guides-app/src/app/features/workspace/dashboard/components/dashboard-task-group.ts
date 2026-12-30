import { LucideDynamicIcon, LucideChevronDown } from '@lucide/angular';
import type { DashboardObjective } from '../../../games/activities/events/utils/event-tasks';
import { eventSubtypeIcon } from '../../../games/activities/events/utils/event-subtype-icon';
import { CheckboxDirective } from '../../../../shared/directives/checkbox/checkbox';
import { Component, computed, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { GameRegistration } from '@lib/types/games.type';
import type { Entry } from '@lib/types/workspace.type';
import { bonusDays } from '@common/events/bonus-days';
import { eventDate, eventRange, eventStatus, eventTiming, eventType, eventTypeLabel } from '../../../games/activities/events/utils/event-calendar';

@Component({ selector: 'gg-dashboard-task-group', imports: [LucideDynamicIcon, LucideChevronDown, CheckboxDirective, RouterLink], templateUrl: './dashboard-task-group.html', styleUrl: './dashboard-task-group.scss' })
export class DashboardTaskGroup {
    readonly game = input.required<GameRegistration>();
    readonly entries = input.required<DashboardObjective[]>();
    readonly now = input<number>();
    readonly previewLimit = input<number>();
    readonly showAll = signal(false);
    readonly visibleEntries = computed(() => {
        const limit = this.previewLimit();
        return limit && !this.showAll() ? this.entries().slice(0, limit) : this.entries();
    });
    readonly groupObjectives = input(false);
    readonly allTasks = input<DashboardObjective[]>([]);
    readonly progress = computed(() => {
        const totals = new Map<string, { done: number; total: number }>();
        for (const task of this.allTasks()) {
            if (!task.parentName) {continue;}
            const counts = totals.get(task.id) ?? { done: 0, total: 0 };
            counts.total++;
            if (task.completed) {counts.done++;}
            totals.set(task.id, counts);
        }
        return totals;
    });
    description(entry: Entry): string {
        const type = this.typeLabel(entry);
        const subtype = entry.eventDefinition?.classification.subType?.trim();
        return subtype && subtype.toLowerCase() !== type.toLowerCase() ? type + ' \u00b7 ' + subtype : type;
    }
    readonly openEvents = signal(new Set<string>());
    readonly taskSections = computed(() => {
        const sections = new Map<string, { key: string; title?: string; rows: DashboardObjective[] }>();
        for (const entry of this.visibleEntries()) {
            const title = this.groupObjectives() ? entry.parentName : undefined;
            const key = JSON.stringify([entry.game, entry.id, title ? null : entry.objectiveKey, !!title]);
            let section = sections.get(key);
            if (!section) {
                section = { key, title, rows: [] };
                sections.set(key, section);
            }
            section.rows.push(entry);
        }
        return [...sections.values()];
    });
    toggleEvent(key: string): void {
        const open = new Set(this.openEvents());
        if (open.has(key)) {open.delete(key);} else {open.add(key);}
        this.openEvents.set(open);
    }
    readonly showHeader = input(true);
    readonly idSuffix = input('');
    readonly disabled = input(false);
    readonly collapsed = signal(false);
    readonly expanded = computed(() => !this.showHeader() || !this.collapsed());
    readonly completed = computed(() => this.entries().filter(entry => entry.completed).length);
    readonly completion = output<{ entry: Entry; checkbox: HTMLInputElement }>();
    typeIcon(entry: Entry) {return eventSubtypeIcon(entry.eventDefinition?.classification.subType ?? '',eventType(entry));}
    typeLabel(entry: Entry): string {return eventTypeLabel(eventType(entry));}
    timing(entry: Entry, now: number) {
        const { label } = eventTiming(entry, now);
        const bonus = bonusDays(entry,now);
        const deadline = bonus ? new Date(bonus.reset) : eventDate(entry.eventDefinition?.schedule.endDate, true);
        const tomorrow = eventRange('today', new Date(now))!.end;
        const remaining = deadline ? deadline.getTime() - now : Infinity;
        return { label, critical: remaining > 0 && remaining <= 3600000 && eventStatus(entry, now) === 'Active', dueToday: !!deadline && deadline < tomorrow && eventStatus(entry, now) === 'Active' };
    }
    change(entry: Entry, checkbox: HTMLInputElement): void {checkbox.checked = entry.completed; this.completion.emit({ entry, checkbox });}
    hideImage(event: Event): void {if (event.target instanceof HTMLImageElement) {event.target.hidden = true;}}
}

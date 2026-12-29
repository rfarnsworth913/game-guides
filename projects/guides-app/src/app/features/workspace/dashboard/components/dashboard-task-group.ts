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
        return { label, dueToday: !!deadline && deadline < tomorrow && eventStatus(entry, now) === 'Active' };
    }
    change(entry: Entry, checkbox: HTMLInputElement): void {checkbox.checked = entry.completed; this.completion.emit({ entry, checkbox });}
    hideImage(event: Event): void {if (event.target instanceof HTMLImageElement) {event.target.hidden = true;}}
}

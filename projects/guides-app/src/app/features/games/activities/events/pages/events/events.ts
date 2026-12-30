import { LucideTicket, LucideCopy, LucideDynamicIcon, LucideCalendar, LucideCalendarPlus, LucideChevronDown, LucideEllipsis } from '@lucide/angular';
import { EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import { RedemptionCodes, RedemptionStore } from './redemption-codes';
import { storyLinks } from '@common/quests/story-links';
import { eventSubtypeIcon, eventTypeIcon } from '../../utils/event-subtype-icon';
import { SelectDirective } from '../../../../../../shared/directives/select/select';
import { SelectComponent } from '../../../../../../shared/components/select/select';
import type { SelectConfig, SelectOption } from '../../../../../../shared/components/select/select.models';
import { CheckboxDirective } from '../../../../../../shared/directives/checkbox/checkbox';
import { Component, computed, DestroyRef, effect, ElementRef, inject, input, output, signal, untracked } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { DialogFocusDirective } from '../../../../../../shared/directives/dialog-focus/dialog-focus';
import { WorkspaceStore, Entry } from "../../../../../../core/state/workspace.store";
import { guideUrl } from "@common/characters/characters";
import { eventDate, eventRange, eventStatus, eventTiming, eventType, eventTypeLabel, monthDays, occursBetween, occursOn, type EventDateRange } from "../../utils/event-calendar";
import { canAccessFeature } from '@common/workspace/game-overview';
import { bonusDays, withBonusProgress } from '@common/events/bonus-days';
import { assignedDays, currentCycle, loginForDay, taskGroups, taskJobs } from '../../utils/event-tasks';
import { balanceDay, balanceKey, type BalancedEvents } from '../../utils/event-balance';
import { readEventSchedule } from '../../utils/event-schedule-preferences';
import { readEventView } from '../../utils/event-view-preferences';
import { eventPlanning } from '../../utils/event-planning';
import { nextEventMove, type EventMove } from '../../utils/event-move';
import { eventProgress, setEventCompletion } from '@common/events/event-progress';
import { compareAvailableEvents } from '../../utils/event-list';

const EVENT_GROUPS_KEY = 'gg-events-groups-v1';

function listPriority(entry: Entry): number {
    const definition = entry.eventDefinition;
    if (definition?.classification.subType === 'Web Login' || entry.name === 'Web Login') {return 0;}
    switch (definition?.schedule.recurrence) {
        case EventRecurrence.Daily: return 1;
        case EventRecurrence.Weekly:
        case EventRecurrence.WeeklyLinked:
        case EventRecurrence.Biweekly: return 2;
        case EventRecurrence.Monthly:
        case EventRecurrence.Custom: return 3;
        default: return 4;
    }
}

@Component({
    providers: [RedemptionStore],
    selector: 'gg-events',
    imports: [LucideTicket, LucideCopy, LucideDynamicIcon, LucideCalendar, LucideCalendarPlus, LucideChevronDown, LucideEllipsis, DatePipe, RedemptionCodes, SelectComponent, SelectDirective, CheckboxDirective, FormsModule, NgTemplateOutlet, DialogFocusDirective],
    templateUrl: "./events.html",
    styleUrls: ["./events.scss", './event-panels.scss', './event-list.scss', './event-list-details.scss', './event-list-insights.scss', './event-planning.scss', './event-controls.scss'],
    host: { '(document:click)': 'closeGroups($event)' },
})
export class Events {
    readonly subtypeIcon = eventSubtypeIcon;
    private readonly route = inject(ActivatedRoute, { optional: true });
    readonly game = input('');
    readonly activity = input('all');
    readonly selectedGame = signal('');
    readonly selectedGroups = signal<string[]>(this.readGroups());
    private readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef);
    readonly edit = output<Entry>();
    readonly remove = output<Entry>();
    readonly store = inject(WorkspaceStore);
    readonly view = signal<'list' | 'calendar'>('list');
    readonly type = signal('');
    readonly status = signal<'all' | 'active'>('all');
    readonly period = signal<EventDateRange>('all');
    readonly periodBounds = computed(() => eventRange(this.period(), new Date(this.now())));
    readonly search = signal('');
    readonly showRowIcons = signal(true);
    readonly expandedTasks = signal(new Set<string>());
    readonly folded = signal(new Set<string>());
    readonly hideDone = signal(false);
    private saveTaskView(): void {
        try {
            sessionStorage.setItem(this.viewScope() + ':tasks', JSON.stringify({
                open:[...this.expandedTasks()], folded:[...this.folded()], hideDone:this.hideDone()
            }));
        } catch { /* Still usable without browser storage. */ }
    }
    private restoreTaskView(scope: string): void {
        this.expandedTasks.set(new Set());
        this.folded.set(new Set());
        this.hideDone.set(false);
        try {
            const saved = JSON.parse(sessionStorage.getItem(scope + ':tasks') ?? '{}') as Record<string, unknown>;
            const keys = (items: unknown) => new Set<string>(Array.isArray(items) ? items.filter(item=>typeof item === 'string') : []);
            this.expandedTasks.set(keys(saved['open']));
            this.folded.set(keys(saved['folded']));
            this.hideDone.set(saved['hideDone'] === true);
        } catch { /* Ignore unreadable preferences. */ }
    }
    toggleSection(key: string): void {
        const folded = new Set(this.folded());
        if (!folded.delete(key)) {folded.add(key);}
        this.folded.set(folded);
        this.saveTaskView();
    }
    toggleHideDone(): void {
        this.hideDone.update(value => !value);
        this.saveTaskView();
    }
    toggleTasks(key: string): void {
        const open = new Set(this.expandedTasks());
        if (!open.delete(key)) {open.add(key);}
        this.expandedTasks.set(open);
        this.saveTaskView();
    }
    readonly showEventTypes = signal(true);
    readonly showCompleted = signal(true);
    readonly showExpired = signal(false);
    readonly now = signal(Date.now());
    readonly balanceEnabled = signal(false);
    readonly filtersOpen = signal(false);
    readonly settingsOpen = signal(false);
    readonly controlsOpen = computed(() => this.filtersOpen() || this.settingsOpen());
    readonly activeFilterCount = computed(() => Number(!!this.selectedGame()) + Number(this.game() ? !!this.type() : this.selectedGroups().length > 0)
        + Number(this.period() !== 'all') + Number(this.status() !== 'all') + Number(!this.showCompleted()) + Number(this.showExpired()));
    readonly summaryFilter = signal<'all' | 'scheduled' | 'completed'>('all');
    readonly collapsedGroups = signal<string[]>([]);
    readonly listSort = signal<'game' | 'deadline'>('game');
    readonly backlogOpen = signal(false);
    readonly selectedDay = signal('');
    readonly backlogSort = signal<'deadline' | 'game' | 'completion'>('deadline');
    readonly manualPins = signal<Record<string, string>>({});
    private readonly latePins = signal<string[]>([]);
    readonly moveWarning = signal<EventMove | null>(null);
    readonly moveError = signal('');
    readonly maxPerDay = signal(0);
    readonly compact = signal(false);
    readonly preferWeekdays = signal(false);
    readonly pinDrafts = signal<Record<string, string>>({});
    readonly completionConfirmation = signal<Entry | null>(null);
    private readonly optimistic = signal<Record<string, boolean>>({});
    private readonly inFlight = signal(false);
    private readonly scheduleScope = signal('');
    private readonly viewScope = signal('');
    readonly eventKey = balanceKey;
    bonus(entry: Entry) {return bonusDays(entry,this.now());}
    dayKeyFromNow() {return balanceDay(new Date(this.now()));}
    progress(entry: Entry) {
        const bonus = this.bonus(entry);
        return bonus ? {total:bonus.total,completed:bonus.completed,canComplete:!!bonus.key,optionalTotal:0,optionalCompleted:0} :
            eventProgress(currentCycle(entry, this.now()));
    }
    readonly balancePlan = signal<BalancedEvents>({ assignments: {}, unscheduled: {}, dailyLimit: 0, start: '', end: '' });
    private lastBalanceKey = '';
    readonly month = signal(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
    readonly error = signal('');
    readonly failedImages = signal(new Set<string>());
    readonly weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    readonly eventType = eventType;
    readonly typeLabel = eventTypeLabel;
    readonly games = computed(() => this.store.games().filter(game => canAccessFeature(game, 'events', this.store.canEdit())).slice().sort((a, b) => a.name.localeCompare(b.name)));
    readonly entries = computed(() => this.store.entries().filter(entry => entry.kind === 'events' &&
        (this.game() ? entry.game === this.game() : this.games().some(game => game.gameId === entry.game))).map(entry => {
            const completed = this.optimistic()[balanceKey(entry)];
            return completed === globalThis.undefined ? withBonusProgress(entry,this.now()) : { ...entry, ...setEventCompletion(entry, completed, entry) };
        }));
    readonly types = computed(() => [...new Set(this.entries().map(eventType))].sort((a, b) => eventTypeLabel(a).localeCompare(eventTypeLabel(b))));
    readonly groupSelectConfig: SelectConfig = { multiple: true, searchable: true, selectAll: true, clearable: true, groupSelection: true, selectionLabel: 'event types', searchPlaceholder: 'Search event types...' };
    readonly groupOptions = computed<SelectOption<string>[]>(() => this.types().map(type => ({
        value: type, label: eventTypeLabel(type), icon: { lucide: this.typeIcon(type) },
        group: ['daily', 'weekly', 'weekly-linked', 'biweekly', 'monthly'].includes(type) ? 'Recurring' : ['permanent', 'end-game', 'story'].includes(type) ? 'Permanent' : 'Limited-time',
    })).sort((a, b) => a.group!.localeCompare(b.group!) || a.label.localeCompare(b.label)));
    readonly groupSelection = computed(() => this.selectedGroups().length ? this.selectedGroups().filter(group => group !== '__none__') : this.types());
    setGroupSelection(value: string[] | string | null): void {
        const selected = Array.isArray(value) ? value : value ? [value] : [];
        this.selectedGroups.set(selected.length === this.types().length ? [] : selected.length ? selected : ['__none__']);
    }
    readonly viewCandidates = computed(() => this.entries().flatMap(entry => {
        const definition = entry.eventDefinition;
        if (this.activity() === 'end-game' && definition?.classification.type !== EventType.EndGame) {return [];}
        if (this.activity() === 'recurring' && (!definition || definition.schedule.recurrence === EventRecurrence.None)) {return [];}
        const cycle = currentCycle(entry, this.now());
        if (cycle === entry) {return [entry];}
        const progress = eventProgress(cycle);
        return progress.total ? [{...entry, completed: progress.completed === progress.total}] : [];
    }).filter(entry =>
        (!this.selectedGame() || entry.game === this.selectedGame()) &&
        (this.showExpired() || eventStatus(entry, this.now()) !== 'Ended') &&
        (this.status() === 'all' || eventStatus(entry, this.now()) === 'Active') &&
        entry.name.toLowerCase().includes(this.search().trim().toLowerCase()),
    ).sort((a, b) => (eventDate(a.eventDefinition?.schedule.endDate, true)?.getTime() ?? Infinity) - (eventDate(b.eventDefinition?.schedule.endDate, true)?.getTime() ?? Infinity) || a.order - b.order || a.name.localeCompare(b.name)));
    readonly typeCandidates = computed(() => this.viewCandidates().filter(entry => this.inDisplayedRange(entry)));
    readonly scopedEvents = computed(() => this.viewCandidates().filter(entry => this.game()
        ? !this.type() || eventType(entry) === this.type()
        : !this.selectedGroups().length || this.selectedGroups().includes(eventType(entry))));
    readonly matching = computed(() => this.scopedEvents().filter(entry => this.inDisplayedRange(entry)));
    readonly visibleEvents = computed(() => this.matching().filter(entry => this.showCompleted() || !entry.completed));
    readonly filtered = computed(() => this.visibleEvents().filter(entry => this.summaryFilter() === 'all' || (this.summaryFilter() === 'completed' ? entry.completed : !!this.plannedDate(entry))));
    readonly redemptions = inject(RedemptionStore);
    readonly activeCodes = computed(() => {
        if (this.activity() !== 'all') {return [];}
        const query = this.search().trim().toLowerCase();
        return this.redemptions.rows().filter(row =>
            (!this.game() || row.game === this.game()) && (!this.selectedGame() || row.game === this.selectedGame()) &&
            (!row.expiresAt || Date.parse(row.expiresAt) > this.now()) &&
            [row.code, row.rewards, row.region, 'redemption codes'].some(text => text.toLowerCase().includes(query))
        ).sort((a,b) => (a.expiresAt ?? 'Z').localeCompare(b.expiresAt ?? 'Z'));
    });
    readonly listGroups = computed(() => this.games().map(game => {
        const entries = this.filtered().filter(entry => entry.game === game.gameId).sort((a, b) =>
            listPriority(a) - listPriority(b) || (this.balanceEnabled() ? this.plannedDate(a).localeCompare(this.plannedDate(b)) : 0) || compareAvailableEvents(a, b, this.now()));
        const gameCodes = this.activeCodes().filter(row => row.game === game.gameId);
        const codes = this.summaryFilter() === 'completed' ? gameCodes.filter(row => row.redeemed)
            : gameCodes.some(row => !row.redeemed) ? gameCodes : [];
        const loginCount = entries.filter(entry => listPriority(entry) === 0).length;
        return { id: game.gameId, title: game.name, entries, codes, loginCount, completed: entries.filter(entry => entry.completed).length,
            deadline: Math.min(...entries.map(entry => this.deadlineTime(entry)).filter(time => time > this.now())) };
    }).filter(group => group.entries.length || group.codes.length).sort((a, b) => this.listSort() === 'deadline'
        ? a.deadline - b.deadline || a.title.localeCompare(b.title)
        : a.title.localeCompare(b.title)));
    readonly listStats = computed(() => {
        const entries = this.matching(), completed = entries.filter(entry => entry.completed).length;
        return { total: entries.length, completed, remaining: entries.length - completed,
            percent: entries.length ? Math.round(completed / entries.length * 100) : 0,
            overdue: entries.filter(entry => !entry.completed && eventStatus(entry, this.now()) === 'Ended').length };
    });
    readonly typeCounts = computed(() => this.types().map(type => ({ type, count: this.typeCandidates().filter(entry => eventType(entry) === type).length })));
    readonly nextDeadlines = computed(() => this.matching().filter(entry => !entry.completed &&
        ['Active', 'Upcoming'].includes(eventStatus(entry, this.now())) && Number.isFinite(this.deadlineTime(entry)))
        .sort((a, b) => this.deadlineTime(a) - this.deadlineTime(b) || a.name.localeCompare(b.name)).slice(0, 5));
    readonly listHeading = computed(() => this.period() === 'today' ? "Today's Items" : 'Your Events');
    readonly listDescription = computed(() => this.period() === 'today' ? 'Tasks and events for ' + this.dayLabel(new Date(this.now()))
        : 'Tasks and events across ' + (this.game() || this.selectedGame() ? this.gameName(this.game() || this.selectedGame()) : 'all your games'));
    readonly planningRange = computed(() => {
        const today = new Date(this.now());
        return { start: new Date(today.getFullYear(), today.getMonth(), today.getDate()), end: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30) };
    });
    private planning(pins = this.manualPins(), latePins = this.latePins()) {return eventPlanning(this.entries(), new Date(this.now()), this.store.auth?.user()?.id ?? 'guest', this.game(), { maxPerDay: this.maxPerDay(), pins, latePins, preferWeekdays: this.preferWeekdays() });}
    private readonly balanceInputs = computed(() => this.planning().signature);
    readonly calendarSpan = signal(4);
    readonly calendarStart = signal<Date | null>(null);
    readonly calendarDates = computed(() => {
        if (!this.calendarSpan()) {return monthDays(this.month());}
        const start = this.calendarStart() ?? (this.period() === 'next-month' ? this.periodBounds()!.start : new Date(this.now()));
        return Array.from({length: this.calendarSpan()}, (_, offset) =>
            new Date(start.getFullYear(), start.getMonth(), start.getDate() + offset));
    });
    readonly calendarLabel = computed(() => {
        if (!this.calendarSpan()) {return this.monthLabel();}
        const dates = this.calendarDates();
        return new Intl.DateTimeFormat(undefined, {month:'short', day:'numeric', year:'numeric'}).formatRange(dates[0], dates[dates.length - 1]);
    });
    calendarDayLabel(date: Date): string {
        return date.toLocaleDateString([], {weekday:'short', month:'short', day:'numeric'});
    }
    shiftCalendar(direction: number): void {
        if (!this.calendarSpan()) {this.changeMonth(direction); return;}
        const start = this.calendarDates()[0];
        const next = new Date(start.getFullYear(), start.getMonth(), start.getDate() + direction * this.calendarSpan());
        this.calendarStart.set(next);
        this.month.set(new Date(next.getFullYear(), next.getMonth(), 1));
    }
    setCalendarSpan(span: number): void {
        if (!this.calendarSpan() && span) {
            const month = this.month(), today = new Date(this.now());
            this.calendarStart.set(month.getMonth() === today.getMonth() && month.getFullYear() === today.getFullYear() ? null : month);
        }
        this.calendarSpan.set(span);
    }
    readonly calendarRows = computed(() => this.games().map(game => ({
        game, cells: this.days().map(day => ({day, entries: day.events.filter(entry => entry.game === game.gameId)}))
    })).filter(row => row.cells.some(cell => cell.entries.length)));
    readonly days = computed(() => this.calendarDates().map(date => ({ date,
        key: this.dayKey(date), currentMonth: date.getMonth() === this.month().getMonth(),
        today: this.dayKey(date) === this.dayKey(new Date(this.now())),
        events: this.periodBounds() && (date < this.periodBounds()!.start || date >= this.periodBounds()!.end) ? [] : this.filtered().filter(entry => this.balanceEnabled() ? this.displayDays(entry).includes(this.dayKey(date)) : occursOn(entry, date)),
    })));
    readonly unscheduled = computed(() => this.scopedEvents().filter(entry => (this.showCompleted() || !entry.completed) &&
        (!this.plannedDate(entry) || taskJobs(entry).some(job => !!this.balancePlan().unscheduled[balanceKey(job)]))));
    readonly plannedCount = computed(() => Object.keys(this.balancePlan().assignments).length);
    readonly scheduledCount = computed(() => this.visibleEvents().filter(entry => !!this.plannedDate(entry)).length);
    readonly remainingCount = computed(() => this.visibleEvents().reduce((total, entry) => {
        if (entry.completed) {return total;}
        const groups = this.tasks(entry);
        return total + (groups.length ? groups.filter(group => group.inView && group.remaining).length : Number(!!this.plannedDate(entry)));
    }, 0));
    readonly completedCount = computed(() => this.matching().filter(entry => entry.completed).length);
    readonly backlog = computed(() => this.unscheduled().slice().sort((a, b) => {
        const order = this.backlogSort() === 'game' ? this.gameName(a.game).localeCompare(this.gameName(b.game)) : this.backlogSort() === 'completion' ? Number(a.completed) - Number(b.completed) : 0;
        return order || compareAvailableEvents(a, b, this.now());
    }));
    readonly dayEvents = computed(() => this.days().find(day => day.key === this.selectedDay())?.events ?? []);
    readonly pinnedEvents = computed(() => this.entries().flatMap(taskJobs).filter(entry => !!this.manualPins()[balanceKey(entry)]));
    readonly undated = computed(() => this.filtered().filter(entry => !eventDate(entry.eventDefinition?.schedule.startDate, false) && !eventDate(entry.eventDefinition?.schedule.endDate, true)));
    readonly weeks = computed(() => Array.from({ length: 6 }, (_, index) => this.days().slice(index * 7, index * 7 + 7)));
    readonly monthLabel = computed(() => this.month().toLocaleDateString([], { month: 'long', year: 'numeric' }));
    readonly busy = computed(() => this.inFlight() || this.store.saving() || this.store.loading() || !this.store.initialized());

    constructor() {
        const onStorage = (event: StorageEvent) => {
            if (event.key === this.scheduleScope()) {
                const saved = readEventSchedule(this.scheduleScope());
                this.manualPins.set(saved.pins);
                this.latePins.set(saved.latePins ?? []);
                this.maxPerDay.set(saved.maxPerDay);
                this.preferWeekdays.set(saved.preferWeekdays);
                this.compact.set(saved.compact);
            } else if (event.key?.startsWith('gg-event-plan-v1:') && this.balanceEnabled()) {
                this.balancePlan.set(this.planning().preview());
            }
        };
        window.addEventListener('storage', onStorage);
        inject(DestroyRef).onDestroy(() => window.removeEventListener('storage', onStorage));
        const timer = setInterval(() => this.now.set(Date.now()), 60000);
        inject(DestroyRef).onDestroy(() => clearInterval(timer));
        effect(() => {
            const game = this.game(), account = this.store.auth?.user()?.id ?? 'guest';
            const scope = `gg-event-view-v1:${account}:${game || 'global'}`;
            untracked(() => {
                const today = new Date();
                const saved = readEventView(scope, { view: game ? 'list' : 'calendar', selectedGame: '', groups: this.readGroups(), type: '', status: 'all', period: 'all', search: '',
                    showCompleted: true, showExpired: false, balanceEnabled: false, filtersOpen: false, month: balanceDay(today).slice(0, 7), backlogSort: 'deadline', settingsOpen: false, summaryFilter: 'all', collapsedGroups: [], listSort: 'game' });
                this.selectedGame.set(game ? '' : saved.selectedGame); this.selectedGroups.set(saved.groups); this.type.set(saved.type);
                this.status.set(saved.status); this.period.set(this.route?.snapshot.queryParamMap.get('period') === 'today' ? 'today' : saved.period); this.view.set(this.route?.snapshot.queryParamMap.get('view') === 'list' ? 'list' : saved.view); this.search.set(saved.search);
                this.showCompleted.set(saved.showCompleted); this.balanceEnabled.set(saved.balanceEnabled); this.filtersOpen.set(saved.filtersOpen); this.backlogSort.set(saved.backlogSort);
                this.showExpired.set(saved.showExpired);
                this.settingsOpen.set(saved.settingsOpen); this.summaryFilter.set(saved.summaryFilter); this.collapsedGroups.set(saved.collapsedGroups);
                this.listSort.set(saved.listSort);
                const [year, month] = saved.month.split('-').map(Number); this.month.set(new Date(year, month - 1, 1));
                this.error.set(''); this.failedImages.set(new Set()); this.closePanels(); this.pinDrafts.set({});
                this.lastBalanceKey = ''; this.viewScope.set(scope);
                this.restoreTaskView(scope);
            });
        });
        effect(() => {
            const scope = this.viewScope();
            if (scope !== `gg-event-view-v1:${this.store.auth?.user()?.id ?? 'guest'}:${this.game() || 'global'}`) {return;}
            const saved = { version: 1, view: this.view(), selectedGame: this.selectedGame(), groups: this.selectedGroups(), type: this.type(), status: this.status(), period: this.period(), search: this.search(),
                showCompleted: this.showCompleted(), showExpired: this.showExpired(), balanceEnabled: this.balanceEnabled(), filtersOpen: this.filtersOpen(), month: balanceDay(this.month()).slice(0, 7), backlogSort: this.backlogSort(),
                settingsOpen: this.settingsOpen(), summaryFilter: this.summaryFilter(), collapsedGroups: this.collapsedGroups(), listSort: this.listSort() };
            try {localStorage.setItem(scope, JSON.stringify(saved));} catch { /* Controls remain usable when browser storage is blocked. */ }
        });
        effect(() => {
            const scope = 'gg-event-schedule-v1:' + (this.store.auth?.user()?.id ?? 'guest');
            const saved = readEventSchedule(scope);
            untracked(() => {this.manualPins.set(saved.pins); this.latePins.set(saved.latePins ?? []); this.maxPerDay.set(saved.maxPerDay); this.compact.set(saved.compact); this.preferWeekdays.set(saved.preferWeekdays); this.scheduleScope.set(scope);});
        });
        effect(() => this.persistSchedule());
        effect(() => {
            if (!this.balanceEnabled() || this.store.loading() || !this.store.initialized()) {this.lastBalanceKey = ''; return;}
            const key = this.balanceInputs();
            if (key === this.lastBalanceKey) {return;}
            this.lastBalanceKey = key;
            untracked(() => this.balancePlan.set(this.planning().resolve()));
        });
    }
    setBalance(enabled: boolean): void {this.balanceEnabled.set(enabled);}
    setControlsOpen(open: boolean): void {this.filtersOpen.set(open); this.settingsOpen.set(open);}
    resetScheduling(): void {
        this.balanceEnabled.set(false); this.maxPerDay.set(0); this.compact.set(false); this.preferWeekdays.set(false);
        this.persistSchedule();
    }
    private persistSchedule(): void {
        const scope = this.scheduleScope();
        if (!scope) {return;}
        const saved = { version: 1, pins: this.manualPins(), latePins: this.latePins(), maxPerDay: this.maxPerDay(), compact: this.compact(), preferWeekdays: this.preferWeekdays() };
        try {localStorage.setItem(scope, JSON.stringify(saved));} catch { /* Scheduling remains usable without storage. */ }
    }
    setPreferWeekdays(enabled: boolean): void {
        this.preferWeekdays.set(enabled);
        // Persist during the input event so an immediate refresh cannot lose the preference.
        this.persistSchedule();
    }
    rebalance(): void {
        this.balancePlan.set(this.planning().resolve(true));
        this.lastBalanceKey = this.balanceInputs();
    }
    inDisplayedRange(entry: Entry): boolean {
        const range = this.periodBounds();
        if (!this.balanceEnabled()) {
            const bonus = this.bonus(entry);
            if (bonus && range) {return bonus.start < range.end.getTime() && bonus.end > range.start.getTime();}
            return !range || occursBetween(entry, range.start, range.end);
        }
        // Keep invalid assignments visible for correction while the cycle is playable.
        if (this.cycleDeadline(entry) && this.tasks(entry).some(group => group.late && group.remaining)) {
            return !range || (range.start.getTime() <= this.now() && this.now() < range.end.getTime());
        }
        return this.displayDays(entry).some(day => !range || (day >= balanceDay(range.start) && day < balanceDay(range.end)));
    }
    private displayDays(entry: Entry): string[] {
        if (currentCycle(entry, this.now()) === entry) {return assignedDays(entry, this.balancePlan());}
        return this.tasks(entry).filter(group => group.day && (entry.completed || group.remaining)).map(group => group.day);
    }
    plannedDate(entry: Entry): string {const days = this.displayDays(entry).sort();
        const range = this.periodBounds();
        return days.find(day => !range || (day >= balanceDay(range.start) && day < balanceDay(range.end))) ?? days[0] ?? '';}
    balanceReason(entry: Entry): string {return taskJobs(entry).map(job => this.balancePlan().unscheduled[balanceKey(job)]).find(Boolean) ?? 'Select Rebalance to add this event to the plan.';}
    plannedDateLabel(entry: Entry): string {return eventDate(this.plannedDate(entry))?.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }) ?? '';}
    remaining(events: Entry[]): number {return events.filter(entry => !entry.completed).length;}
    setGroupOpen(id: string, event: Event): void {
        const open = (event.target as HTMLDetailsElement).open;
        this.collapsedGroups.update(groups => open ? groups.filter(group => group !== id) : groups.includes(id) ? groups : [...groups, id]);
    }
    expandGroups(): void {this.collapsedGroups.set([]);}
    collapseGroups(): void {this.collapsedGroups.set(this.listGroups().map(group => group.id));}
    typeSelected(type: string): boolean {return this.game() ? !this.type() || this.type() === type : !this.selectedGroups().length || this.selectedGroups().includes(type);}
    toggleListType(type: string): void {
        if (this.game()) {this.type.set(this.type() === type ? '' : type); return;}
        const selected = this.selectedGroups().length ? this.selectedGroups().filter(value => value !== '__none__') : this.types();
        const next = selected.includes(type) ? selected.filter(value => value !== type) : [...selected, type];
        // An empty array means All in the existing filter contract; use a sentinel for None.
        this.selectedGroups.set(next.length === this.types().length ? [] : next.length ? next : ['__none__']);
    }
    private cycleDeadline(entry: Entry) {
        const cycle = currentCycle(entry, this.now());
        if (!cycle.eventStory?.rows.some(row => row.context?.endDate)) {return null;}
        const now = this.now();
        let earliest = eventDate(entry.eventDefinition?.schedule.endDate,true)?.getTime() ?? Infinity;
        let deadline: string | null = null;
        for (const row of taskGroups(cycle).flat()) {
            if (!row.end || row.done || row.loginDate || row.blocked || (eventDate(row.start)?.getTime() ?? 0) > now) {continue;}
            const time = eventDate(row.end,true)?.getTime();
            if (time && time > now && time < earliest) {
                earliest = time;
                deadline = row.end;
            }
        }
        return deadline;
    }
    deadlineTime(entry: Entry): number {return (eventStatus(entry, this.now()) === 'Upcoming' ? eventDate(entry.eventDefinition?.schedule.startDate, false) : eventDate(this.cycleDeadline(entry) ?? entry.eventDefinition?.schedule.endDate, true))?.getTime() ?? Infinity;}
    resetLabel(entry: Entry) {
        return ['daily', 'weekly', 'weekly-linked', 'biweekly', 'monthly'].includes(eventType(entry));
    }
    urgentDeadline(end: string | Date) {
        return (eventDate(end,true)?.getTime() ?? Infinity) - this.now() <= 86400000;
    }
    deadlineLabel(entry: Entry): string {
        const label = this.availability(entry);
        return this.resetLabel(entry) ? label.replace('Ends in', 'Resets in') : label;
    }
    gameIcon(id: string): string | null {
        const icon = this.games().find(game => game.gameId === id)?.icon;
        return icon && !this.failedImages().has('game:' + id) && (guideUrl(icon) || /^\/api\/games\/[\w-]+\/images\/[\w.-]+\.(?:webp|png|jpe?g|gif)$/i.test(icon) || /^\/?(?:icons|images|assets)\/[\w/.,% -]+$/i.test(icon)) ? icon : null;
    }
    readonly typeIcon = eventTypeIcon;
    showSummary(filter: 'scheduled' | 'completed'): void {
        this.summaryFilter.set(filter); this.view.set('list');
        if (filter === 'completed') {this.showCompleted.set(true); this.expandGroups();}
    }
    availability(entry: Entry): string {
        const status = eventStatus(entry, this.now());
        if (status === 'Undated') {return 'Unknown availability';}
        if (status === 'Ended') {return 'Ended ' + (eventDate(entry.eventDefinition?.schedule.endDate, false)?.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }) ?? '');}
        return eventDate(entry.eventDefinition?.schedule.endDate, true) ? this.timing(entry).label : status === 'Upcoming' ? this.timing(entry).label : 'No end date';
    }
    gameColor(id: string): string {return this.games().find(game => game.gameId === id)?.color || 'var(--muted)';}
    tooltip(entry: Entry): string {
        const progress = this.progress(entry);
        const subtype = entry.eventDefinition?.classification.subType?.trim();
        return [entry.name, ...(subtype ? [subtype] : []), this.gameName(entry.game), this.plannedDate(entry) ? 'Suggested: ' + this.plannedDateLabel(entry) : 'Dates: ' + this.dateRange(entry),
            'Deadline: ' + (entry.eventDefinition?.schedule.endDate || 'Not specified'), progress.total ? `${progress.completed} / ${progress.total} required objectives` : entry.completed ? 'Completed' : 'Incomplete',
            ...(progress.optionalTotal ? [`${progress.optionalCompleted} / ${progress.optionalTotal} optional objectives`] : [])].join('\n');
    }
    pinInput(entry: Entry): string {return (this.pinDrafts()[balanceKey(entry)] ?? this.manualPins()[balanceKey(entry)] ?? this.plannedDate(entry)) || balanceDay(new Date(this.now()));}
    setPinDraft(entry: Entry, value: string): void {this.pinDrafts.update(values => ({ ...values, [balanceKey(entry)]: value }));}
    pinEvent(entry: Entry): void {
        const value = this.pinInput(entry), day = eventDate(value);
        const today = eventDate(balanceDay(new Date(this.now())))!;
        const start = eventDate(entry.eventDefinition?.schedule.startDate, false), end = eventDate(entry.eventDefinition?.schedule.endDate, true);
        const next = day ? new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1) : null;
        if (!day || !next || day < today || (entry.eventDefinition?.schedule.startDate && !start) || (entry.eventDefinition?.schedule.endDate && !end) || (start && start >= next) || (end && (day >= end || end.getTime() <= this.now()))) {this.error.set('Choose a date during the event availability and before its deadline.'); return;}
        const bounds = this.planningRange();
        if (day < bounds.start || day >= bounds.end) {this.error.set('Choose a date within the next 30 days.'); return;}
        const load = this.entries().filter(other => balanceKey(other) !== balanceKey(entry) && !other.completed && this.plannedDate(other) === value).length;
        if (this.maxPerDay() && load >= this.maxPerDay()) {this.error.set('That day has reached its task limit. Choose another date or increase the limit.'); return;}
        this.latePins.update(keys => keys.filter(key => key !== balanceKey(entry)));
        this.error.set(''); this.manualPins.update(pins => ({ ...pins, [balanceKey(entry)]: value })); this.setBalance(true);
    }
    unpin(entry: Entry): void {
        this.latePins.update(keys => keys.filter(key => key !== balanceKey(entry)));
        this.manualPins.update(pins => {const next = { ...pins }; Reflect.deleteProperty(next, balanceKey(entry)); return next;});
    }
    setDailyLimit(value: number | null): void {
        if (value !== null && (!Number.isInteger(value) || value < 1 || value > 1000)) {this.error.set('Daily limit must be a whole number from 1 to 1000, or empty for automatic.'); return;}
        this.error.set(''); this.maxPerDay.set(value ?? 0);
    }
    closePanels(): void {this.backlogOpen.set(false); this.selectedDay.set(''); this.completionConfirmation.set(null);}
    private readGroups(): string[] {
        try {
            const raw = localStorage.getItem(EVENT_GROUPS_KEY);
            const saved: unknown = raw ? JSON.parse(raw) : null;
            if (saved && typeof saved === 'object' && 'version' in saved && saved.version === 1 && 'types' in saved &&
                Array.isArray(saved.types) && saved.types.length <= 100 &&
                saved.types.every((type: unknown) => typeof type === 'string' && !!type.trim() && type.length <= 160)) {
                return [...new Set(saved.types as string[])];
            }
        } catch { /* Ignore malformed preferences or blocked browser storage. */ }
        return [];
    }
    toggleGroup(group: string): void {this.selectedGroups.update(groups => groups.includes(group) ? groups.filter(value => value !== group) : [...groups, group]);}
    selectPeriod(period: EventDateRange): void {
        this.period.set(period);
        this.calendarStart.set(null);
        if (period === 'all') {return;}
        const anchor = period === 'next-month' ? this.periodBounds()!.start : new Date(this.now());
        this.month.set(new Date(anchor.getFullYear(), anchor.getMonth(), 1));
    }
    closeGroups(event: MouseEvent): void {
        for (const menu of this.hostElement.nativeElement.querySelectorAll<HTMLDetailsElement>('.event-admin-actions[open], .event-schedule-actions[open]')) {
            if (!event.composedPath().includes(menu)) {menu.open = false;}
        }
    }
    gameName(id: string): string {return this.games().find(game => game.gameId === id)?.name ?? id;}
    gameShort(id: string): string {return this.games().find(game => game.gameId === id)?.short ?? id;}
    dayKey(date: Date): string { return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; }
    dayLabel(date: Date): string { return date.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }); }
    changeMonth(offset: number): void { this.month.update(date => new Date(date.getFullYear(), date.getMonth() + offset, 1)); }
    today(): void { this.calendarStart.set(null); const date = new Date(this.now()); this.month.set(new Date(date.getFullYear(), date.getMonth(), 1)); }
    timing(entry: Entry) {
        const endDate = this.cycleDeadline(entry);
        const definition = entry.eventDefinition;
        if (endDate && definition) {
            const timing = eventTiming({...entry,eventDefinition:{...definition,schedule:{...definition.schedule,endDate}}}, this.now());
            return {...timing,label:timing.label.replace('Ends in',currentCycle(entry,this.now()) === entry ? 'Tasks end in' : 'Cycle ends in')};
        }
        return eventTiming(entry, this.now());
    }
    url(entry: Entry): string | null {
        const placement = this.store.entries().find(item => item.kind === 'story' && item.game === entry.game && item.eventId === entry.id);
        if (placement) {return storyLinks(this.store.entries(), entry.game).url(placement);}
        return entry.wikiUrl && guideUrl(entry.wikiUrl) ? entry.wikiUrl : null;
    }
    walkthroughUrl(entry: Entry): string | undefined {
        return entry.eventStory?.rows.find(row =>
            /^https:\/\/grandorder\.gamepress\.gg\/p\/[\w-]*walkthrough[\w-]*\/?$/i.test(row.contentUrl ?? '')
        )?.contentUrl;
    }
    external(entry: Entry): boolean {return /^https?:/.test(this.url(entry) ?? '');}
    image(entry: Entry): string | null {
        const image = entry.icon || entry.eventStory?.imageUrl;
        if (!image || this.failedImages().has(entry.id)) {return null;}
        if (/^\/?(icons|images|assets)\/[\w/.,% -]+$/i.test(image)) {return '/' + image.replace(/^\//, '');}
        return guideUrl(image) ? image : null;
    }
    imageFailed(id: string): void { this.failedImages.update(ids => new Set([...ids, id])); }
    dateRange(entry: Entry): string {
        const format = (value?: string | Date | null) => eventDate(value)?.toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' });
        const start = format(entry.eventDefinition?.schedule.startDate), end = format(entry.eventDefinition?.schedule.endDate);
        return start && end ? `${start} – ${end}` : start ? `From ${start}` : end ? `Until ${end}` : 'Dates unavailable';
    }
    readonly hasAssignedDay = (row: {assignedDay: string}) => !!row.assignedDay;
    shortDate(value: string) {
        const date = eventDate(value);
        return date?.toLocaleDateString([], {month:'short',day:'numeric',
            ...(date.getFullYear() !== new Date(this.now()).getFullYear() ? {year:'numeric'} : {})});
    }
    distinctSubtype(entry: Entry) {
        const subtype = entry.eventDefinition?.classification.subType?.trim();
        return subtype && ![entry.name, this.typeLabel(eventType(entry))].some(label =>
            label.trim().toLowerCase() === subtype.toLowerCase()) ? subtype : '';
    }
    exactDate(value?: string | Date | null, end = true) {
        return eventDate(value,end)?.toLocaleString([], {year:'numeric',month:'short',day:'numeric',
            hour:'numeric',minute:'2-digit',second:'2-digit',timeZoneName:'short'});
    }
    groupDeadline(entry: Entry, end: string | Date, cycle: boolean) {
        const definition = entry.eventDefinition;
        if (!definition) {return '';}
        const timing = eventTiming({...entry,eventDefinition:{...definition,schedule:{...definition.schedule,endDate:end}}},this.now());
        return timing.label.replace('Ends in',cycle ? 'Cycle ends in' : 'Tasks end in');
    }
    readonly taskDay = computed(() => this.backlogOpen() ? '' :
        this.selectedDay() || (this.period() === 'today' ? this.dayKeyFromNow() : ''));

    taskSections(entry: Entry) {
        const batches = this.tasks(entry, this.taskDay());
        const sections: typeof batches = [];
        for (const batch of batches) {
            const last = sections.at(-1);
            if (last && last.category === batch.category && last.day === batch.day &&
                last.rows[0].start === batch.rows[0].start && last.rows[0].end === batch.rows[0].end &&
                !batch.rows[0].step && !batch.hasRoutes && !last.hasRoutes &&
                !batch.rows.some(row=>row.prerequisites.length) && !last.rows.some(row=>row.prerequisites.length)) {
                last.rows.push(...batch.rows);
                last.remaining += batch.remaining;
            } else {
                sections.push(batch);
            }
        }
        return sections.map(section => {
            const key = JSON.stringify([balanceKey(entry), section.rows[0].id]);
            const title = section.category === 'Limited tasks' ? '' : section.category;
            const end = section.cycleEnd ?? section.rows[0].end;
            const deadline = end && section.remaining && !section.rows[0].loginDate &&
                (eventDate(end,true)?.getTime() ?? Infinity) < (eventDate(entry.eventDefinition?.schedule.endDate,true)?.getTime() ?? Infinity)
                ? end : null;
            const categories = this.taskCategories(section).map(category => {
                const count = category.rows.length;
                const rows = this.hideDone() ? category.rows.filter(row=>!row.done) : category.rows;
                const columns = Math.min(3, Math.max(1, Math.ceil(rows.length / 3)));
                return {...category, key:JSON.stringify([key, category.rows[0].id]), count, columns, rows};
            });
            return {...section,key,title,deadline,categories};
        });
    }
    private taskCategories(section: ReturnType<Events['tasks']>[number]) {
        const rows = section.rows;
        const plain = [{label:'', rows, completed:rows.length - section.remaining}];
        if (section.hasRoutes || rows.some(row => row.step || row.loginDate || row.prerequisites.length)) {return plain;}
        const labels = rows.map(({title}) => {
            const explicit = /^\[([^\]]+)\]\s*[:：]\s*(.+)$/u.exec(title);
            if (explicit) {return {label:explicit[1], title:explicit[2], explicit:true};}
            const series = /^(.+?) ((?:[IVX]+|\d+)(?:[:：]\s*.+)?)$/u.exec(title);
            return series && {label:series[1], title:series[2], explicit:false};
        });
        const counts = new Map<string, number>();
        for (const match of labels) {
            if (match) {counts.set(match.label, (counts.get(match.label) ?? 0) + 1);}
        }
        const categories = new Map<string, typeof plain[number]>();
        rows.forEach((row,i) => {
            const match = labels[i];
            const grouped = match && (match.explicit || (counts.get(match.label) ?? 0) > 1);
            const label = grouped ? match.label : '';
            const category: typeof plain[number] = categories.get(label) ?? {label,rows:[],completed:0};
            category.rows.push(grouped ? {...row,title:match.title} : row);
            if (row.done) {category.completed++;}
            categories.set(label, category);
        });
        if (!categories.size || (categories.size === 1 && !labels[0]?.explicit)) {return plain;}
        return [...categories.values()].map(group=>({...group,label:group.label || 'Other tasks'}));
    }
    tasks(entry: Entry, displayDay = '') {
        const jobs = taskJobs(entry);
        const range = this.periodBounds();
        const cycle = currentCycle(entry, this.now());
        const active = cycle === entry ? null : new Set(cycle.eventStory?.rows.map(row => row.id));
        const groups = taskGroups(entry);
        const today = balanceDay(new Date(this.now()));
        const selected = this.selectedDay() || today;
        const login = loginForDay(entry, groups, jobs, selected, this.balanceEnabled() ? this.balancePlan() : null);
        const sections = groups.flatMap((group, i) => {
            const rows = group.filter(row => !row.loginDate || row === login);
            if (!rows.length) {return [];}
            if (active && !active.has(rows[0].id)) {return [];}
            const cycleEnd = active && rows[0].end ? eventDate(rows[0].end, true) : null;
            const assigned = this.balanceEnabled() ? this.balancePlan().assignments[balanceKey(jobs[i])] ?? '' : '';
            const late = !!cycleEnd && assigned > balanceDay(new Date(cycleEnd.getTime()-1));
            const day = late ? '' : assigned;
            // Filter before release windows combine batches from different days.
            if (displayDay && this.balanceEnabled() && !late && day !== displayDay) {return [];}
            const prefix = active && rows[0].title.match(/^Cycle .+? — /)?.[0];
            const heading = prefix && rows.every(row => row.title.startsWith(prefix)) ? prefix : '';
            const inView = !!day && (!range || (day >= balanceDay(range.start) && day < balanceDay(range.end)));
            const objectives = rows.map(row => ({...row, title:row.title.slice(heading.length), assignedDay: day, groupedByRelease:false, locked: row.loginDate ? selected !== today :
                !row.done && (eventDate(row.start ?? group[0].start)?.getTime() ?? 0) > this.now()}));
            return { rows:objectives, cycleEnd, late, hasRoutes: rows.some(row => row.route), category: heading.slice(0,-3) || rows[0].category, day, inView, remaining: rows.filter(row => !row.done).length };
        });
        // Presentation only. Keep planner batches and their saved assignments intact.
        const dated = new Set(sections.flatMap(section => section.rows.map(row => eventDate(row.start)?.getTime())).filter(Boolean));
        if (dated.size < 2 || active || sections.some(section => section.hasRoutes ||
            section.rows.some(row => row.walkthroughDay || row.loginDate || row.category === 'Objectives'))) {return sections;}
        const windows = new Map<number, typeof sections[number]>();
        const byId = new Map(sections.flatMap(section => section.rows.map(row => [row.id, row] as const)));
        let previous = Infinity;
        for (const source of entry.eventStory?.rows ?? []) {
            const row = byId.get(source.id);
            if (!row) {continue;}
            // Untimed walkthrough steps follow the preceding release without inventing a lock.
            const start = eventDate(row.start);
            const time = start?.getTime() ?? (row.step ? previous : Infinity);
            previous = time;
            const section: typeof sections[number] = windows.get(time) ?? {
                category: start ? start.toLocaleString([], {month:'short', day:'numeric',
                    ...(row.start?.includes('T') ? {hour:'numeric', minute:'2-digit', timeZoneName:'short'} : {})}) : 'Release time unknown',
                rows:[], cycleEnd:null, late:false, hasRoutes:false, day:row.assignedDay, remaining:0, inView:false
            };
            section.rows.push({...row, groupedByRelease:true});
            if (!row.done) {section.remaining++;}
            if (row.assignedDay !== section.day) {section.day = '';}
            section.inView ||= !!row.assignedDay && (!range || (row.assignedDay >= balanceDay(range.start) && row.assignedDay < balanceDay(range.end)));
            windows.set(time, section);
        }
        return Array.from(windows.keys()).sort((a,b)=>a-b).map(time=>windows.get(time)!);
    }
    async toggleTask(entry: Entry, key: string | null): Promise<void> {
        if (!key || this.busy()) {return;}
        this.error.set('');
        this.inFlight.set(true);
        try {
            const completion = {...entry.storyRowCompletion, [key]: !entry.storyRowCompletion?.[key]};
            const login = taskGroups(entry).flat().find(row => row.key === key && row.loginDate);
            if (login && !this.tasks(entry).some(group => group.rows.some(row => row.key === key && !row.locked))) {return;}
            const claim = login ? {lastLogin:{day:balanceDay(new Date(this.now())), key}} : {};
            if (!await this.store.save({...this.seasonEntry(entry), ...claim, storyRowCompletion: completion})) {
                this.error.set(this.store.error() || 'Unable to save task.');
            }
        } finally {this.inFlight.set(false);}
    }
    async toggle(entry: Entry, event?: Event): Promise<void> {
        event?.stopPropagation();
        const login = this.loginOnly(entry);
        const claim = login ? this.currentLogin(entry) : null;
        if (event?.target instanceof HTMLInputElement) {event.target.checked = !!claim?.done || entry.completed;}
        if (this.busy()) {return;}
        const bonus = this.bonus(entry);
        if (bonus) {
            if (!bonus.key || (this.selectedDay() && this.selectedDay() !== this.dayKeyFromNow())) {return;}
            this.error.set('');
            this.inFlight.set(true);
            try {
                const storyRowCompletion = {...entry.storyRowCompletion,[bonus.key]:!bonus.done};
                if (!await this.store.save({...entry,completed:false,storyRowCompletion})) {
                    this.error.set(this.store.error() || 'Unable to save daily bonus.');
                }
            } finally {this.inFlight.set(false);}
            return;
        }
        const progress = this.progress(entry);
        if (!progress.canComplete) {this.error.set('Set the event cycle ID before changing completion.'); return;}
        if (login) {
            if (claim) {await this.toggleTask(entry,claim.key);}
            return;
        }
        if (progress.total > 1 || progress.completed < progress.total) {
            this.moveWarning.set(null);
            this.moveError.set('');
            this.completionConfirmation.set(currentCycle(entry, this.now()));
            return;
        }
        await this.complete(entry);
    }
    moveNext(): void {
        const dialog = this.completionConfirmation();
        if (!dialog || this.busy()) {return;}
        const entry = this.entries().find(item => balanceKey(item) === balanceKey(dialog));
        const previous = this.moveWarning();
        this.moveWarning.set(null);
        if (!entry || !this.progress(dialog).total) {
            this.moveError.set('This event has changed. Close this dialog and review its tasks.');
            return;
        }
        const plan = this.planning().preview();
        const move = nextEventMove(entry, this.entries(), plan, new Date(this.now()),
            this.selectedDay() || this.plannedDate(entry), this.maxPerDay());
        if (!move) {
            this.moveError.set('No available day in the 30-day plan. Check the daily limit or task availability.');
            return;
        }
        this.moveError.set('');
        if (move.warnings.length && JSON.stringify(previous) !== JSON.stringify(move)) {
            this.moveWarning.set(move);
            return;
        }
        const pins = {...this.manualPins(), [move.key]: move.day};
        const late = this.latePins().filter(key => key !== move.key);
        if (move.warnings.length) {late.push(move.key);}
        const preview = this.planning(pins, late).preview();
        if (preview.assignments[move.key] !== move.day) {
            this.moveError.set(preview.unscheduled[move.key] ?? 'This task cannot be moved. Check its availability.');
            return;
        }
        this.manualPins.set(pins);
        this.latePins.set(late);
        this.persistSchedule();
        this.setBalance(true);
        this.error.set('');
        this.completionConfirmation.set(null);
    }
    loginOnly(entry: Entry): boolean {
        const rows = taskGroups(entry).flat();
        return rows.length > 0 && rows.every(row => row.loginDate);
    }
    currentLogin(entry: Entry) {
        return this.tasks(entry).flatMap(group => group.rows).find(row => row.loginDate && !row.locked && !row.blocked);
    }
    async confirmCompletion(): Promise<void> {
        const entry = this.completionConfirmation(); this.completionConfirmation.set(null);
        if (entry) {await this.complete(entry);}
    }
    // A changed parent completion flag would cause the store to check every cycle.
    private seasonEntry(entry: Entry): Entry {
        if (currentCycle(entry, this.now()) === entry) {return entry;}
        return this.entries().find(item => item.game === entry.game && item.id === entry.id) ?? entry;
    }
    private async complete(entry: Entry): Promise<void> {
        const completed = !entry.completed, key = balanceKey(entry);
        const cycle = currentCycle(entry, this.now());
        if (cycle !== entry) {
            if (!cycle.eventStory?.rows.length) {this.error.set('The cycle has changed. Review the current tasks.'); return;}
            const season = this.seasonEntry(entry);
            this.error.set('');
            this.inFlight.set(true);
            try {
                const {storyRowCompletion} = setEventCompletion(cycle, completed, season);
                if (!await this.store.save({...season, storyRowCompletion})) {this.error.set(this.store.error() || 'Unable to save cycle.');}
            } catch {this.error.set('Unable to save cycle.');}
            finally {this.inFlight.set(false);}
            return;
        }
        this.error.set('');
        this.inFlight.set(true); this.optimistic.update(values => ({ ...values, [key]: completed }));
        try {
            const state = setEventCompletion(entry, completed, entry);
            if (!await this.store.save({ ...entry, ...state })) {this.error.set(this.store.error() || 'Could not save event completion. Please retry.');}
        } catch (error) {this.error.set(error instanceof Error ? error.message : 'Could not save event completion.');}
        finally {this.optimistic.update(values => {const next = { ...values }; Reflect.deleteProperty(next, key); return next;}); this.inFlight.set(false);}
    }
}

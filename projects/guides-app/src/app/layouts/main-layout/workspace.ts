import { Title } from '@angular/platform-browser';
import { WorkspaceSearch } from '../../features/workspace/search/workspace-search';
import { catalogTypes, generateId } from '@common/workspace/entity-id';
import { eventCollectionIssues } from '@common/events/event-catalog-validation';
import { eventScheduleIssues } from '@common/events/event-schedule-validation';
import { EVENT_SCHEDULES } from '@lib/constants/event-schedules.constants';
import {eventFromCatalog, validEventDefinition} from '@common/events/event-definition';
import { ContentReview } from "../../features/administration/content-review/content-review";
import { ImageUploadScope } from '../../shared/components/image-selector/image-upload-scope';
import { SelectDirective } from '../../shared/directives/select/select';
import { CheckboxDirective } from '../../shared/directives/checkbox/checkbox';
import { DashboardPage } from '../../features/workspace/dashboard/pages/dashboard/dashboard';
import { SettingsPage } from '../../features/workspace/settings/pages/settings/settings';
import { ProgressionPage } from '../../features/games/progression/planner/pages/progression/progression';
import { AccountMenu, accountInitials } from "../../features/workspace/accounts/components/account-menu/account-menu";
import { AuthStore } from "../../core/auth/auth.store";
import { Component, computed, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ThemeService } from "../../core/theme/theme.service";
import { GameTheme } from "../../models/types/index";
import { Entry, GAMES, Kind, validEntries, WorkspaceStore } from "../../core/state/workspace.store";
import { storyLinks } from '@common/quests/story-links';
import { Achievements } from "../../features/games/completion/achievements/pages/achievements/achievements";
import { Story } from "../../features/games/guides/story/pages/story-guide/story";
import { Characters } from "../../features/games/collection/characters/pages/characters/characters";
import { Events } from "../../features/games/activities/events/pages/events/events";
import { Teams } from "../../features/games/progression/teams/pages/teams/teams";
import { Inventory } from "../../features/games/collection/inventory/pages/inventory/inventory";
import { Farming } from "../../features/games/progression/farming/pages/farming/farming";
import { ImageSelector } from "../../shared/components/image-selector/image-selector";
import { EventType, EventRecurrence, EventAvailability } from "@lib/enums/event-types.enum";
import { guideUrl } from "@common/characters/characters";
import { eventDate } from "../../features/games/activities/events/utils/event-calendar";
import { BackToTop } from "../../shared/components/back-to-top/back-to-top";
import { DialogFocusDirective } from "../../shared/directives/dialog-focus/dialog-focus";
import { WorkspaceSidebar } from './components/sidebar/workspace-sidebar';
import { GameManager, type GameManagementRequest } from '../../features/administration/game-configuration/game-manager';
import { canAccessGame, canAccessFeature, featureAlias, GAME_FEATURES } from '@common/workspace/game-overview';
import { GameLibraryPage } from '../../features/workspace/game-library/pages/game-library';

@Component({providers: [ImageUploadScope],
    selector: 'gg-workspace',
    imports: [WorkspaceSearch, RouterLink, ContentReview, SelectDirective, CheckboxDirective, DashboardPage, GameLibraryPage, SettingsPage, ProgressionPage, AccountMenu, FormsModule, DialogFocusDirective, Achievements, Story, Characters, Events, Teams, Inventory, Farming, ImageSelector, BackToTop, WorkspaceSidebar, GameManager],
    templateUrl: "./workspace.html",
    styleUrl: "./workspace.scss",
})
export class Workspace {
    readonly imageUploads = inject(ImageUploadScope);
    readonly eventTypes = Object.values(EventType).sort();
    readonly eventRecurrences = Object.values(EventRecurrence).sort();
    readonly eventAvailabilities = Object.values(EventAvailability).sort();
    private readonly browserTitle = inject(Title);
    private readonly characterPage = viewChild<Characters>('characterPage');
    private readonly router = inject(Router);
    readonly store = inject(WorkspaceStore);
    readonly theme = inject(ThemeService);
    readonly auth = inject(AuthStore);
    readonly accountInitials = accountInitials;
    readonly params = toSignal(inject(ActivatedRoute).paramMap);
    readonly settingsParams = toSignal(inject(ActivatedRoute).queryParamMap);
    readonly settingsTab = computed(() => this.settingsParams()?.get('tab'));
    readonly games = computed(() => this.store.games().slice().sort((a, b) => a.name.localeCompare(b.name)));
    gameManagement: GameManagementRequest | null = null;
    readonly nav = [
        { id:'search', label:'Search', icon:'search' },
        { id: 'dashboard', label: 'Dashboard', icon: '\u25c8' },
        { id: 'games', label: 'Game Library', icon: '\u25a6' },
        ...GAME_FEATURES.map(feature => ({id:feature.id, label:feature.title, icon:feature.icon})),
    ];
    readonly activityViews = [
        {id:'all', title:'All activities'},
        {id:'recurring', title:'Recurring activities'},
        {id:'end-game', title:'End-game'},
    ];
    readonly activity = computed(() => this.context() ?
        this.activityViews.find(view => view.id === this.settingsParams()?.get('activity'))?.id ?? 'all' : 'all');
    readonly planningLinks = computed(() => GAME_FEATURES.filter(feature =>
        ['plans','farming'].includes(feature.id) && canAccessFeature(this.context(),feature.id,this.store.canEdit()))
        .map(feature => ({id:feature.id, title:featureAlias(this.context(), feature.id) ?? feature.title})));

    readonly page = computed(() => this.params()?.get('page') ?? 'dashboard');
    readonly title = computed(() =>
        this.page() === 'content-review' ? 'Content Review' : this.page() === 'library' ? 'Game Library' : this.page() === 'events' && !this.context() ? 'Events Calendar' : this.page() === 'dashboard' && this.context()
            ? 'Overview'
            : featureAlias(this.context(), this.page()) ?? this.nav.find((n) => n.id === this.page())?.label ?? 'Settings',
    );
    readonly context = computed(() => this.games().find((g) => g.gameId === this.params()?.get('game')));
    readonly pageAccessible = computed(() => !this.params()?.get('game') || canAccessFeature(this.context(), this.page(), this.store.canEdit()));
    constructor() {
        effect(() => {
            const game = this.context();
            const tab = this.settingsTab();
            let label = this.title();
            if (this.page() === 'content-review') {
                if (tab === 'sources') {label = 'Data Sources';}
                if (tab === 'objectives') {label = 'Event Objectives';}
            } else if (this.page() === 'settings' && tab === 'data') {
                label = 'Data & Backups';
            } else if (this.page() === 'characters') {
                label = this.characterPage()?.selected()?.name || label;
            }
            this.browserTitle.setTitle(game && this.page() !== 'dashboard'
                ? label + ' ? ' + game.name : (game?.name || label) + ' ? Game Guides');
        });
        effect(()=>{const library=['games','library','dashboard','content-review'].includes(this.page());untracked(()=>{this.store.initialize(library).catch(()=>this.notice.set('Could not initialize game data.'));});});
        effect(() => {
            const game = this.params()?.get('game');
            if (game && !this.context() && this.store.initialized()) {
                this.navigate('/games');
                return;
            }
            const context = this.context();
            if (game && !context) {return;}
            this.theme.setGame((GAMES.some(item => item.id === context?.gameId) ? context!.gameId : 'default') as GameTheme, context?.color);
            if (context && !canAccessGame(context, this.store.canEdit())) {this.navigate('/games');}
            else if (context && !canAccessFeature(context, this.page(), this.store.canEdit())) {this.navigate(`/games/${context.gameId}/dashboard`);}
        });
    }
    sectionLink(page: string): string {
        return this.context() ? `/games/${this.context()!.gameId}/${page}` : '/games';
    }
    readonly scoped = computed(() =>
        this.store.entries().filter((e) => !this.context() || e.game === this.context()!.gameId),
    );
    readonly collectionLinks = computed(() => {
        const game = this.context();
        if (!game || !canAccessFeature(game, 'story', this.store.canEdit())) {return [];}
        const entries = this.scoped();
        const links = storyLinks(entries, game.gameId);
        return entries.filter(entry => entry.kind === 'story').flatMap(entry => {
            const checklists = [entry.storyContent, entry.worldQuests, entry.mainStory, entry.sideStories,
                entry.patchOverview, entry.lore, entry.characterInformation, entry.eventStory]
                .flatMap(template => template?.groups ?? [])
                .filter(group => group.worldQuestMode === 'collectionChecklist');
            if (!checklists.length) {
                return [];
            }
            return [{
                id: entry.id,
                name: entry.name,
                url: links.url(entry),
                titles: checklists.map(group => group.title).join(', '),
            }];
        });
    });
    readonly search = signal('');
    readonly category = signal('');
    readonly rarity = signal('');
    readonly plans = computed(() =>
        this.scoped().filter((e) => e.kind === 'plans' && !e.completed),
    );
    readonly date = new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
    mobile = false;
    editor: Entry | null = null;
    formError = '';
    readonly notice = signal('');
    pendingDelete: Entry | null = null;
    requirementItem = '';
    requirementAmount = 1;
    readonly days = [
        'Any day',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
    ];
    private navigate(path: string): void {
        this.router.navigateByUrl(path).catch(() => {
            this.notice.set('Could not open this page. Please try again.');
        });
    }
    gameName(id: string): string {
        return this.games().find((g) => g.gameId === id)?.name ?? 'All games';
    }
    isExisting(id: string): boolean {
        return this.store.entries().some((e) => e.id === id);
    }
    count(kind: string): number {
        return this.scoped().filter((e) => e.kind === kind && (kind !== 'characters' || e.characterCollection?.owned)).length;
    }
    nameOf(id: string): string {
        return this.store.entries().find((e) => e.id === id)?.name ?? 'Unknown';
    }
    open(kind: string, entry?: Entry): void {
        if (!this.context() && entry?.kind !== 'events') {
            this.navigate(entry ? `/games/${entry.game}/${kind}` : '/games');
            return;
        }
        this.formError = '';
        this.requirementItem = '';
        this.editor = entry
            ? structuredClone(entry)
            : {
                  id: generateId(catalogTypes[kind as Kind]),
                  kind: kind as Kind,
                  game: this.context()?.gameId ?? 'genshin',
                  name: '',
                  notes: '',
                  quantity: 0,
                  target: 90,
                  category: kind === 'story' ? 'Required' : 'Materials',
                  rarity: 5,
                  members: [],
                  requirements: [],
                  completed: false,
                  order: this.count('story') + 1,
                  day: 'Any day',
              };
        if (this.editor.kind === 'events' && !this.editor.eventDefinition) {
            this.editor.eventDefinition = {id:this.editor.id,name:this.editor.name,url:this.editor.wikiUrl ?? '',version:'0',source:'editor',
                classification:{type:EventType.Activity,availability:EventAvailability.Limited},
                schedule:{startDate:null,endDate:null,recurrence:EventRecurrence.None}};
        }
    }
    setEventRecurrence(value:EventRecurrence):void {
        const schedule=this.editor?.eventDefinition?.schedule;
        if (!schedule) {return;}
        schedule.recurrence=value;
        if (value === EventRecurrence.None) { delete schedule.resetClock; }
        else if (value !== EventRecurrence.Custom && !schedule.resetClock && this.editor) {
            const clock = EVENT_SCHEDULES[this.editor.game];
            if (clock) { schedule.resetClock = { ...clock }; }
        }
        if (value !== EventRecurrence.WeeklyLinked && this.editor?.eventDefinition) { delete this.editor.eventDefinition.linkedEventId; }
        if (value === EventRecurrence.Weekly || value === EventRecurrence.WeeklyLinked) {schedule.resetDayOfWeek ??=1;}
        else {delete schedule.resetDayOfWeek;}
        if (value === EventRecurrence.Monthly) {schedule.resetDayOfMonth ??=1;}
        else {delete schedule.resetDayOfMonth;}
    }
    setEventResetClock(enabled:boolean):void {
        const schedule=this.editor?.eventDefinition?.schedule;
        if (!schedule) {return;}
        if (enabled) {schedule.resetClock ??={hour:0,minute:0,second:0,utcOffset:0};}
        else if ([EventRecurrence.None, EventRecurrence.Custom].includes(schedule.recurrence)) {delete schedule.resetClock;}
    }
    eventLinkOptions(): Entry[] {
        return this.store.entries().filter(entry => entry.game === this.editor?.game && entry.kind === 'events'
            && entry.id !== this.editor?.id && entry.eventDefinition?.schedule.recurrence === EventRecurrence.WeeklyLinked);
    }
    eventEditorIssues(): string[] {
        if (this.editor?.kind !== 'events' || !this.editor.eventDefinition) { return []; }
        const event = eventFromCatalog(this.editor);
        const schedules = eventScheduleIssues(event.schedule);
        if (schedules.length) { return schedules; }
        return eventCollectionIssues([...this.store.entries().filter(entry => entry.game === this.editor?.game
            && entry.kind === 'events' && entry.id !== this.editor?.id && entry.eventDefinition).map(entry => eventFromCatalog(entry)), event]);
    }
    options(kind: string): Entry[] {
        return this.store.entries().filter((e) => e.kind === kind && e.game === this.editor?.game);
    }
    changeEditorGame(): void {
        if (this.editor) {
            this.editor.members = [];
            this.editor.requirements = [];
        }
    }
    toggleMember(id: string): void {
        if (this.editor) {
            this.editor.members = this.editor.members.includes(id)
                ? this.editor.members.filter((m) => m !== id)
                : [...this.editor.members, id];
        }
    }
    addRequirement(): void {
        if (
            !this.editor ||
            !this.options('inventory').some((e) => e.id === this.requirementItem) ||
            !Number.isFinite(this.requirementAmount) ||
            this.requirementAmount <= 0
        ) {
            this.formError = 'Choose an inventory item and a positive required quantity.';
            return;
        }
        const existing = this.editor.requirements.find((r) => r.item === this.requirementItem);
        if (existing) {
            existing.amount += this.requirementAmount;
        } else {
            this.editor.requirements.push({
                item: this.requirementItem,
                amount: this.requirementAmount,
            });
        }
        this.formError = '';
    }
    removeRequirement(id: string): void {
        if (this.editor) {
            this.editor.requirements = this.editor.requirements.filter((r) => r.item !== id);
        }
    }
    async save(): Promise<void> {
        if (!this.editor) {
            return;
        }
        this.editor.name = this.editor.name.trim();
        if (this.editor.kind === 'events') {
            const entry = this.editor;
            const issues = this.eventEditorIssues();
            if (issues.length || !validEventDefinition(eventFromCatalog(entry))) {
                this.formError = issues.join(' ') || 'Check the event name, type, availability and URL.';
                return;
            }
            if ((entry.wikiUrl && !guideUrl(entry.wikiUrl)) ||
                (entry.eventDefinition?.schedule.startDate && !eventDate(entry.eventDefinition?.schedule.startDate, false)) ||
                (entry.eventDefinition?.schedule.endDate && !eventDate(entry.eventDefinition?.schedule.endDate, true)) ||
                (entry.eventDefinition?.schedule.startDate && entry.eventDefinition?.schedule.endDate && eventDate(entry.eventDefinition?.schedule.endDate, true)! <= eventDate(entry.eventDefinition?.schedule.startDate, false)!)) {
                this.formError = 'Use an HTTP(S) event URL and valid dates, with the end on or after the start.';
                return;
            }
        }
        if (!this.editor.name || !validEntries([this.editor], this.games().map(game => game.gameId))) {
            this.formError = 'Enter a name and valid non-negative numbers.';
            return;
        }
        try { await this.imageUploads.commit(); } catch (error) { this.formError = error instanceof Error ? error.message : 'Could not upload images.'; return; }
        if (await this.store.save(this.editor)) {
            this.editor = null;
            this.notice.set('Game data saved. Player progress stays on this device.');
        }
    }
    setMaxStack(value: number | null): void {
        if (!this.editor) {return;}
        if (value === null) {delete this.editor.maxStack;}
        else {this.editor.maxStack = value;}
    }
    async remove(): Promise<void> {
        if (this.pendingDelete && (await this.store.remove(this.pendingDelete.id))) {
            this.pendingDelete = null;
        }
    }
}

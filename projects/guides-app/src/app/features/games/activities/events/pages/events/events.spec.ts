import { assignedDays, dashboardObjectives, taskEffort, taskGroups, taskJobs } from '../../utils/event-tasks';
import { StoryRequirementType } from '@lib/enums/story-tracking.enum';
import { eventPlanning } from '../../utils/event-planning';
import { balanceDay, balanceKey } from '../../utils/event-balance';
import { eventFixture } from '@common/testing/event-fixture';
import { eventProgress, setEventCompletion, sharedEventState } from '@common/events/event-progress';
import { EventAvailability, EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import { By } from '@angular/platform-browser';
import { SelectComponent } from '../../../../../../shared/components/select/select';
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Events } from "./events";
import { Entry, WorkspaceStore } from "../../../../../../core/state/workspace.store";
import { eventDate, eventRange, eventStatus, eventTiming, monthDays, occursBetween, occursOn } from "../../utils/event-calendar";
import { defaultGameOverview } from '@common/workspace/game-overview';
import { emptyPatchOverview } from '@common/quests/story-template';

const event: Entry = { id: 'event', game: 'genshin', kind: 'events', name: 'Snowball Fight', notes: '', category: '', rarity: 1, members: [], requirements: [], completed: false, order: 0, day: '', quantity: 0, target: 0, wikiUrl: 'https://example.com/event', eventDefinition: eventFixture('Snowball Fight', { startDate: '2026-10-29', endDate: '2026-11-02', recurrence: 'none' as EventRecurrence }, { id: 'event', classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) };

describe('Event tracking', () => {
    it.each([
        { name: 'Pure Fiction', stages: ['Stage 1', 'Stage 2', 'Stage 3', 'Stage 4'] },
        { name: 'Apocalyptic Shadow', stages: ['Stage 1', 'Stage 2', 'Stage 3', 'Stage 4'] },
        { name: 'Anomaly Arbitration', stages: ['Knight I', 'Knight II', 'Knight III', 'King'] },
    ])('tracks four $name stages independently for each Star Rail rotation', ({ name, stages }) => {
        const rotation = (startDate: string) => ({ ...event, game: 'hsr', name,
            eventDefinition: eventFixture(name, { startDate, recurrence: EventRecurrence.Custom }) });
        const current = rotation('2026-11-30');
        const rows = taskGroups(current).flat();
        expect(rows.map(row => row.title)).toEqual(stages);
        expect(rows.every(row => row.category === 'Stages')).toBe(true);
        const partial = { ...current, storyRowCompletion: { [rows[1].id]: true } };
        expect(eventProgress(partial)).toMatchObject({ completed: 1, total: 4 });
        const complete = setEventCompletion(current, true, partial);
        expect(sharedEventState(current, complete).completed).toBe(true);
        const next = rotation('2027-01-11');
        expect(eventProgress({ ...next, ...sharedEventState(next, complete) })).toMatchObject({ completed: 0, total: 4 });
    });

    const groupsKey = 'gg-events-groups-v1';
    beforeEach(() => {
        const values = new Map<string, string>();
        vi.stubGlobal('localStorage', {
            getItem: (key: string) => values.get(key) ?? null,
            setItem: (key: string, value: string) => values.set(key, value),
            removeItem: (key: string) => values.delete(key) });
    });
    afterEach(() => {vi.restoreAllMocks(); vi.unstubAllGlobals();});
    it('keeps today stable through empty loads and catalog additions until rebalance or rollover', () => {
        const now = new Date(2026, 9, 29, 12);
        const plan = (entries: Entry[]) => eventPlanning(entries, now, 'guest', '', {});
        const first = plan([event]).resolve();
        plan([]).resolve();
        const extra = {...event, id: 'aaa'};
        const refreshed = plan([{...event, completed: true}, extra]).resolve();
        expect(refreshed.assignments[balanceKey(event)]).toBe(first.assignments[balanceKey(event)]);
        expect(refreshed.assignments[balanceKey(extra)]).toBe('2026-10-30');
        expect(plan([extra]).resolve(true).assignments[balanceKey(extra)]).toBe('2026-10-29');
        now.setDate(30);
        expect(plan([extra]).resolve().assignments[balanceKey(extra)]).toBe('2026-10-30');
    });

    function setup() {
        const entries = signal<Entry[]>([structuredClone(event), { ...event, id: 'daily', name: 'Daily Commissions', eventDefinition: eventFixture('Daily Commissions', { ...event.eventDefinition?.schedule, startDate: null, endDate: null, recurrence: 'daily' as EventRecurrence }, { id: 'daily', classification: { type: 'activity' as EventType, availability: 'permanent' as EventAvailability } }) }, { ...event, id: 'other-game', game: 'hsr' }]);
        const save = vi.fn(async (entry: Entry) => { entries.update(values => values.map(value => value.id === entry.id ? entry : value)); return true; });
        const store = { entries, save, auth: { user: signal<{ id: string } | null>(null) }, games: signal(['genshin', 'hsr'].map(id => defaultGameOverview(id))), canEdit: signal(false), saving: signal(false), loading: signal(false), initialized: signal(true), error: signal('Save failed') };
        TestBed.configureTestingModule({ providers: [{ provide: WorkspaceStore, useValue: store }] });
        const fixture = TestBed.createComponent(Events);
        fixture.componentRef.setInput('game', 'genshin');
        fixture.componentInstance.now.set(new Date(2026, 9, 29, 12).getTime());
        fixture.detectChanges();
        return { fixture, store, root: (fixture.nativeElement as HTMLElement) as HTMLElement };
    }
    it('groups events by game and pages the selected number of days across years', () => {
        const {fixture, root} = setup();
        const page = fixture.componentInstance;
        fixture.componentRef.setInput('game', '');
        page.view.set('calendar');
        page.selectPeriod('all');
        page.setBalance(false);
        fixture.detectChanges();
        expect(root.querySelectorAll('.game-board thead time')).toHaveLength(4);
        expect(root.querySelectorAll('.game-board tbody th')).toHaveLength(2);
        expect(root.querySelector('.game-board .event-title strong')?.textContent).toBeTruthy();
        expect(root.querySelector('.game-board .event-meta .event-kind')).not.toBeNull();
        expect(root.querySelector('.game-board .board-status small')).not.toBeNull();
        page.now.set(new Date(2026, 11, 29, 12).getTime());
        root.querySelectorAll<HTMLButtonElement>('[aria-label="Days shown"] button')[3].click();
        fixture.detectChanges();
        expect(page.days()).toHaveLength(7);
        expect(page.days()[6].key).toBe('2027-01-04');
        page.shiftCalendar(1);
        expect(page.days()[0].key).toBe('2027-01-05');
        page.today();
        expect(page.days()[0].key).toBe('2026-12-29');
    });
    it('places game-specific codes after web login and before recurring tasks without scheduling codes', () => {
        const {fixture, store, root} = setup();
        const page = fixture.componentInstance;
        const task = (name: string, recurrence: EventRecurrence): Entry => ({
            ...event, id: name, name, eventDefinition: eventFixture(name, {startDate:null, endDate:null, recurrence}, {id:name})
        });
        store.entries.set([event, task('Weekly', EventRecurrence.Weekly), task('Monthly', EventRecurrence.Monthly),
            task('Daily', EventRecurrence.Daily), task('Web Login', EventRecurrence.Daily)]);
        page.redemptions.rows.set(['genshin','hsr'].map(game => ({
            id:game, game, code:game + '123', region:'Global', status:'active', sourceUrl:'https://example.com', rewards:'', redeemed:false
        })));
        fixture.detectChanges();
        const list = root.querySelector('[data-group="genshin"] .event-list')!;
        expect([...list.querySelectorAll('.event-row:not(.code-item)')].map(row =>
            ['Web Login','Redemption Codes','Daily','Weekly','Monthly','Snowball Fight'].find(name => row.textContent.includes(name))
        )).toEqual(['Web Login','Redemption Codes','Daily','Weekly','Monthly','Snowball Fight']);
        expect(list.textContent).not.toContain('hsr123');
        expect(list.querySelector('.code-item .event-title strong')?.textContent).toBe('genshin123');
        const summary = list.querySelector<HTMLElement>('.code-summary')!;
        summary.click();
        expect(summary.closest('details')?.open).toBe(true);
        list.querySelector<HTMLInputElement>('.code-item .event-completion input')!.click();
        fixture.detectChanges();
        expect(list.querySelector('gg-redemption-codes')).toBeNull();
        expect(page.listStats().total).toBe(5);
        store.entries.set([]);
        fixture.detectChanges();
        expect(root.querySelector('[data-group="genshin"]')).toBeNull();
        page.showSummary('completed');
        fixture.detectChanges();
        expect(root.querySelector('.code-item.is-completed')?.textContent).toContain('genshin123');
        root.querySelector<HTMLInputElement>('.code-item .event-completion input')!.click();
        page.summaryFilter.set('all');
        fixture.detectChanges();
        expect(root.querySelector('.code-summary')?.textContent).toContain('1 available');
    });
    it('includes the active Silver Palace daily in today’s plan after the server reset', () => {
        const now = new Date('2026-12-28T10:00:00Z');
        const daily = {...event,game:'silver-palace',eventDefinition:eventFixture('Daily Activities',{
            recurrence:EventRecurrence.Daily,startDate:'2026-12-28T09:00:00.000Z',endDate:'2026-12-29T08:59:59.000Z'
        })};
        expect(eventStatus(daily,now.getTime())).toBe('Active');
        const plan = eventPlanning([daily],now,'guest','silver-palace',{}).resolve(true);
        expect(plan.assignments[balanceKey(daily)]).toBe(balanceDay(now));
    });

    it('filters activity views without changing the planner catalog', () => {
        const {fixture,store} = setup();
        const page = fixture.componentInstance;
        page.now.set(new Date(2026,9,29,12).getTime());
        const weekly = {...event, id:'weekly', eventDefinition:eventFixture('Weekly', {
            ...event.eventDefinition!.schedule, recurrence:EventRecurrence.Weekly
        })};
        const endgame = {...event, id:'endgame', eventDefinition:{...event.eventDefinition!,
            classification:{...event.eventDefinition!.classification, type:EventType.EndGame}}};
        store.entries.set([event,weekly,endgame]);
        fixture.componentRef.setInput('activity','recurring');
        expect(page.viewCandidates().map(row=>row.id)).toEqual(['weekly']);
        fixture.componentRef.setInput('activity','end-game');
        expect(page.viewCandidates().map(row=>row.id)).toEqual(['endgame']);
        expect(page.entries()).toHaveLength(3);
        fixture.componentRef.setInput('activity','all');
        expect(page.viewCandidates()).toHaveLength(3);
    });

    it('shows the earliest active unfinished deadline and keeps the event expiry available', () => {
        const {fixture} = setup();
        const page = fixture.componentInstance;
        page.now.set(new Date(2026,9,29,12).getTime());
        const rows = ['2026-10-28','2026-10-29','2026-10-30'].map((endDate,i)=>({
            id:'task'+i,content:'Stage '+i,contentType:'Stage',patch:'',notes:'',context:{endDate}
        }));
        const entry = {...event,eventStory:{...emptyPatchOverview(),rows}};
        expect(page.deadlineLabel(entry)).toBe('Tasks end in 11h 59m');
        expect(page.deadlineTime({...entry,storyRowCompletion:{task1:true}})).toBe(new Date(2026,9,30,23,59).getTime());
        expect(page.deadlineTime({...entry,storyRowCompletion:{task1:true,task2:true}})).toBe(new Date(2026,10,2,23,59).getTime());
    });

    it('shows and checks only the active Echoes of War cycle across server resets', async () => {
        const {fixture, store} = setup();
        fixture.componentRef.setInput('game', 'endfield');
        const page = fixture.componentInstance;
        const dates = ['2026-12-15','2026-12-22','2026-12-29','2027-01-06'].map(date => date + 'T09:00:00Z');
        const entry = {...event, game:'endfield', name:'Season of Wariness',
            eventDefinition:eventFixture('Season of Wariness', {startDate:dates[0], endDate:dates[3], recurrence:EventRecurrence.None},
                {classification:{type:EventType.Activity, availability:EventAvailability.Limited, subType:'Echoes of War'}}),
            eventStory:{...emptyPatchOverview(), rows:['I','II','III'].map((id,i) => ({
                id, content:'Cycle ' + id, contentType:'Limited', patch:'', notes:'', context:{startDate:dates[i],endDate:dates[i+1]}
            }))}};
        store.entries.set([entry]);
        page.now.set(Date.parse(dates[2]) - 1);
        fixture.detectChanges();
        expect(page.tasks(entry).flatMap(group => group.rows.map(row => row.title))).toEqual(['Cycle II']);
        expect(page.deadlineLabel(entry)).toBe('Cycle ends in 1m');
        expect(page.deadlineTime(entry)).toBe(Date.parse(dates[2]));
        const jobs = taskJobs(entry);
        page.balanceEnabled.set(true);
        page.balancePlan.set({...page.balancePlan(), assignments:{
            [balanceKey(jobs[1])]:'2026-12-28', [balanceKey(jobs[2])]:'2026-12-30'
        }});
        expect(page.plannedDate(entry)).toBe('2026-12-28');
        const named = {...entry,eventStory:{...entry.eventStory,rows:entry.eventStory.rows.map(row=>({
            ...row,content:row.content+' — Defense File: Shield'
        }))}};
        expect(page.tasks(named)[0].category).toBe('Cycle II');
        expect(page.tasks(named)[0].rows[0].title).toBe('Defense File: Shield');
        page.balancePlan.set({...page.balancePlan(), assignments:{[balanceKey(jobs[1])]:'2026-12-30'}});
        expect(page.plannedDate(entry)).toBe('');
        expect(page.tasks(entry)[0].day).toBe('');
        expect(page.tasks(entry)[0].late).toBe(true);
        expect(page.inDisplayedRange(entry)).toBe(true);
        page.balanceEnabled.set(false);
        expect(page.progress(entry).total).toBe(1);
        await page.toggle(page.viewCandidates()[0]);
        await page.confirmCompletion();
        expect(page.progress(store.entries()[0]).completed).toBe(1);
        expect(Object.keys(store.entries()[0].storyRowCompletion ?? {})).toHaveLength(1);
        page.now.set(Date.parse(dates[2]));
        expect(page.tasks(entry).flatMap(group => group.rows.map(row => row.title))).toEqual(['Cycle III']);
        expect(page.progress(store.entries()[0]).completed).toBe(0);
        page.now.set(Date.parse(dates[3]));
        expect(page.tasks(entry)).toEqual([]);
    });
    it('moves a single unfinished task past a full day without completing it', async () => {
        const {fixture, store, root} = setup();
        const page = fixture.componentInstance;
        const item = {...event, eventStory: {...emptyPatchOverview(), rows:[
            {id:'task', content:'Win', contentType:'Limited', patch:'', notes:''}
        ]}};
        const other = {...event, id:'other'};
        store.entries.set([item,other]);
        page.maxPerDay.set(1);
        page.manualPins.set({[balanceKey(other)]:'2026-10-30',[balanceKey(item)]:'2026-10-29'});
        page.setBalance(true);
        fixture.detectChanges();
        await page.toggle(item);
        fixture.detectChanges();
        expect(root.querySelector('.event-confirm-actions')?.textContent).toContain('Complete All Tasks');
        const button = [...root.querySelectorAll<HTMLButtonElement>('.event-confirm-actions button')].find(b => b.textContent === 'Move to Next Available Day')!;
        button.click();
        fixture.detectChanges();
        expect(page.balancePlan().assignments[balanceKey(item)]).toBe('2026-10-31');
        expect(page.completionConfirmation()).toBeNull();
        expect(store.save).not.toHaveBeenCalled();
    });
    it.each(['event','task'])('requires confirmation before moving beyond the %s deadline', async deadline => {
        const {fixture, store, root} = setup();
        const page = fixture.componentInstance;
        const item = structuredClone(event);
        if (deadline === 'event') {item.eventDefinition!.schedule.endDate = '2026-10-29';}
        item.eventStory = {...emptyPatchOverview(), rows:[
            {id:'task', content:'Win', contentType:'Limited', patch:'', notes:'',
                ...(deadline === 'task' ? {context:{endDate:'2026-10-29'}} : {})}
        ]};
        store.entries.set([item]);
        fixture.detectChanges();
        await page.toggle(item);
        page.moveNext();
        fixture.detectChanges();
        expect(root.querySelector('.event-confirm-dialog [role=alert]')?.textContent).toContain('2026-10-30');
        expect(page.manualPins()).toEqual({});
        root.querySelector<HTMLButtonElement>('.event-confirm-actions button')!.click();
        expect(page.manualPins()).toEqual({});
        await page.toggle(item);
        page.moveNext();
        page.moveNext();
        fixture.detectChanges();
        expect(page.balancePlan().assignments[balanceKey(item)]).toBe('2026-10-30');
        expect(store.save).not.toHaveBeenCalled();
    });
    it('moves a later unfinished group without resetting the finished story group', async () => {
        const {fixture, store} = setup();
        const page = fixture.componentInstance;
        const row = (id:string) => ({id, content:id, contentType:id, patch:'', notes:''});
        const item = {...event, storyRowCompletion:{Story:true}, eventStory:{...emptyPatchOverview(), rows:[row('Story'),row('Limited')]}};
        store.entries.set([item]);
        fixture.detectChanges();
        await page.toggle(item);
        page.moveNext();
        fixture.detectChanges();
        const key = balanceKey(taskJobs(item)[1]);
        expect(page.manualPins()[key]).toBe('2026-10-30');
        expect(page.plannedDate(item)).toBe('2026-10-30');
        expect(store.save).not.toHaveBeenCalled();
        expect(store.entries()[0].storyRowCompletion).toEqual({Story:true});
    });
    it('groups story together, schedules limited work separately and saves individual progress', async () => {
        const {fixture, store} = setup();
        const row = (id: string, contentType: string) => ({id, contentType, content: id, patch: '', notes: ''});
        const entry = {...event, eventStory: {...emptyPatchOverview(), rows: [
            row('one', 'Story'), row('two', 'Main Quest'), row('three', 'Challenge'), {...row('four', 'Extra'), optional: true}
        ]}};
        store.entries.set([entry]);
        const page = fixture.componentInstance;
        page.setBalance(true);
        fixture.detectChanges();
        const groups = page.tasks(entry);
        expect(groups.map(group => group.rows.length)).toEqual([2, 1]);
        expect(groups.map(group => group.day)).toEqual(['2026-10-29', '2026-10-30']);
        await page.toggleTask(entry, 'one');
        expect(store.entries()[0].storyRowCompletion).toEqual({one: true});
    });

    it.each(['Limited','Stage','Limited Mission'])('spreads independent %s objectives over separate days with stable assignments', (contentType) => {
        const {fixture, store} = setup();
        const rows = Array.from({length: 7}, (_, i) => ({
            id: 'stage-' + (7 - i), contentType, content: 'Stage ' + i, patch: '', notes: ''
        }));
        const entry = {...event, eventStory: {...emptyPatchOverview(), rows}};
        store.entries.set([entry]);
        const page = fixture.componentInstance;
        page.setBalance(true);
        fixture.detectChanges();
        const groups = page.tasks(entry);
        expect(groups.map(group => group.rows.length)).toEqual([3, 3, 1]);
        const days = groups.map(group => group.day);
        expect(new Set(days).size).toBe(3);
        page.selectedDay.set(days[1]);
        expect(page.taskSections(entry).flatMap(section => section.rows)).toEqual(groups[1].rows);
        page.selectedDay.set('');
        page.selectPeriod('today');
        expect(page.taskSections(entry).flatMap(section => section.rows))
            .toEqual(groups.filter(group => group.day === page.dayKeyFromNow()).flatMap(group => group.rows));
        page.selectPeriod('all');
        expect(page.taskSections(entry).flatMap(section => section.rows)).toHaveLength(7);
        expect(days).toEqual([...days].sort());
        expect(page.tasks({...entry, storyRowCompletion: {'stage-7': true}}).map(group => group.day))
            .toEqual(groups.map(group => group.day));
    });

    it('shows alternative endings as a single scheduled choice', () => {
        const {fixture, store} = setup();
        const rows = ['shared', 'left', 'right'].map(id => ({
            id, groupId: 'paths', contentType: 'Limited', content: id, patch: '', notes: ''
        }));
        const entry: Entry = {...event, eventStory: {...emptyPatchOverview(), rows, groups: [{
            id: 'paths', title: 'Paths', trackHeaderCompletion: true, headerCompletion: 'all-required',
            headerTask: {...rows[0], id: 'header'}, routesEnabled: true,
            routes: ['left', 'right'].map(id => ({id, title: id, objectiveIds: [id]}))
        }]}};
        store.entries.set([entry]);
        const page = fixture.componentInstance;
        page.setBalance(true);
        fixture.detectChanges();
        const groups = page.tasks(entry);
        expect(groups).toHaveLength(1);
        expect(groups[0].rows.map(row => row.route)).toEqual(['', 'left', 'right']);
        expect(groups[0].day).toBeTruthy();
        const chosen = {...entry,storyRowCompletion:{left:true}};
        expect(page.tasks(chosen)[0].rows[2].blocked).toBe(true);
        expect(dashboardObjectives(chosen,new Date(2026,9,29),null).map(row => row.objectiveKey)).toEqual(['shared','left']);
    });

    it('tracks a bonus once per server day without a dialog or missed-day catch-up', async () => {
        const {fixture,store,root} = setup();
        const page = fixture.componentInstance;
        const item = {...event,name:'Overflowing Favor'};
        store.entries.set([item]);
        const at = (time:string) => {page.now.set(Date.parse(time)); fixture.detectChanges();};
        at('2026-10-29T08:59:59Z');
        expect(page.progress(item).canComplete).toBe(false);
        at('2026-10-29T09:00:00Z');
        expect(root.querySelector('.event-steps')).toBeNull();
        await page.toggle(item);
        expect(page.completionConfirmation()).toBeNull();
        const saved = store.entries()[0];
        expect(page.progress(saved)).toMatchObject({completed:1,total:5});
        const today = dashboardObjectives(saved,new Date(page.now()),null);
        expect(today).toMatchObject([{objectiveKey:'bonus-2026-10-29',completed:true}]);
        at('2026-10-30T08:59:59Z');
        expect(page.entries()[0].completed).toBe(true);
        at('2026-10-30T09:00:00Z');
        expect(page.entries()[0].completed).toBe(false);
        at('2026-10-31T11:00:00Z');
        const plan = eventPlanning([saved],new Date(page.now()),'guest','',{preferWeekdays:true}).resolve();
        expect(assignedDays(saved,plan)).toEqual(['2026-10-31','2026-11-01','2026-11-02']);
        await page.toggle(page.entries()[0]);
        expect(page.progress(store.entries()[0]).completed).toBe(2);
        await page.toggle(page.entries()[0]);
        expect(page.progress(store.entries()[0]).completed).toBe(1);
        at('2026-11-03T09:00:00Z');
        expect(dashboardObjectives(saved,new Date(page.now()),null)).toEqual([]);
    });

    it('uses walkthrough days across time gates and sorts by source step', () => {
        const {fixture} = setup();
        const rows = [29,28,27].map(step=>({id:'step'+step,content:'Task '+step,
            walkthroughStep:step,walkthroughDay:step===29?5:4,contentType:step===27?'Story':'Limited',patch:'',notes:'',
            context:step===29?globalThis.undefined:{startDate:'2026-12-28T'+(step===27?14:20)+':00:00-08:00'}}));
        const groups = fixture.componentInstance.tasks({...event,eventStory:{...emptyPatchOverview(),rows}});
        expect(groups.map(group=>group.rows.map(row=>row.step))).toEqual([[27,28],[29]]);
    });

    it('shows mixed tasks in release order and preserves walkthrough order within a release', () => {
        const {fixture} = setup();
        const rows = [20,14,0,14].map((hour,i)=>({id:'step'+i,content:'Step '+i,
            contentType:i===3?'Limited':'Story',patch:'',notes:'',
            contentUrl:'https://grandorder.gamepress.gg/p/space-phantasmoon-walkthrough',
            context:hour ? {startDate:'2026-12-28T'+hour+':00:00-08:00'} : globalThis.undefined}));
        const groups = fixture.componentInstance.tasks({...event,eventStory:{...emptyPatchOverview(),rows}});
        expect(groups.map(group=>group.rows.map(row=>row.id))).toEqual([['step1','step2','step3'],['step0']]);
        expect(fixture.componentInstance.walkthroughUrl({...event,eventStory:{...emptyPatchOverview(),rows}}))
            .toBe('https://grandorder.gamepress.gg/p/space-phantasmoon-walkthrough');
        expect(groups[0].rows.map(row=>row.step)).toEqual([2,3,4]);
        expect(taskJobs({...event,eventStory:{...emptyPatchOverview(),rows}})).toHaveLength(2);
        expect(dashboardObjectives({...event,eventStory:{...emptyPatchOverview(),rows}},new Date('2026-12-28T21:00Z'),null)).toEqual([]);
    });

    it('groups minigames and numbered series without losing distinct checkboxes', () => {
        const {fixture} = setup();
        const page = fixture.componentInstance;
        page.setBalance(false);
        const rows = ['[Darkjack]: Send 1 emote.', '[Band Uprising]: Send 1 emote.', '[Darkjack]: Play a [Bomb].',
            'Supplies I: Produce', 'Supplies II: Collect', 'Win 1 game.'].map((content,i)=>({
            id:'task'+i,content,contentType:'Limited',patch:'',notes:''}));
        const entry = {...event,eventStory:{...emptyPatchOverview(),rows},storyRowCompletion:{task0:true}};
        const [section] = page.taskSections(entry);
        expect(section.categories.map(c=>[c.label,c.completed,c.rows.map(r=>r.title)])).toEqual([
            ['Darkjack',1,['Send 1 emote.','Play a [Bomb].']],['Band Uprising',0,['Send 1 emote.']],
            ['Supplies',0,['I: Produce','II: Collect']],['Other tasks',0,['Win 1 game.']]
        ]);
        expect(section.rows[0].title).toBe(rows[0].content);
    });

    it('uses three columns for fourteen walkthrough steps even with long titles', () => {
        const {fixture} = setup();
        const page = fixture.componentInstance;
        page.setBalance(false);
        const rows = Array.from({length:14}, (_, i) => ({
            id:'step'+i, content:'Long objective '.repeat(11)+i, contentType:'Limited',
            walkthroughStep:i+1, walkthroughDay:1, patch:'', notes:''
        }));
        const entry = {...event,eventStory:{...emptyPatchOverview(),rows}};
        const category = page.taskSections(entry)[0].categories[0];
        expect(category.columns).toBe(3);
        expect(category.rows.map(row => row.step)).toEqual(rows.map(row => row.walkthroughStep));
    });

    it('opens another column after every three visible tasks up to three columns for both story and stages', () => {
        const {fixture} = setup();
        const page = fixture.componentInstance;
        page.setBalance(false);
        for (const contentType of ['Story', 'Stage']) {
            for (const size of [2, 3, 4, 5, 6, 7, 8, 9, 10]) {
                const rows = Array.from({length:size}, (_,i)=>({id:'task'+i, content:'Task '+i, contentType, patch:'', notes:''}));
                const entry = {...event,eventStory:{...emptyPatchOverview(),rows}};
                expect(page.taskSections(entry)[0].categories[0].columns).toBe(size <= 3 ? 1 : size <= 6 ? 2 : 3);
            }
        }
    });

    it('keeps subgroup toggles independent and totals stable when hiding completed objectives', () => {
        const {fixture,store,root} = setup();
        const rows = Array.from({length:20},(_,i)=>({id:'task'+i,content:'['+(i<10?'First':'Second')+']: Win '+i,
            contentType:'Limited',patch:'',notes:''}));
        store.entries.set([{...event,eventStory:{...emptyPatchOverview(),rows},storyRowCompletion:{task0:true}}]);
        fixture.detectChanges();
        root.querySelector<HTMLButtonElement>('.task-toggle')!.click();
        fixture.detectChanges();
        const toggles = root.querySelectorAll<HTMLButtonElement>('.task-category');
        expect(toggles).toHaveLength(2);
        expect(root.querySelectorAll('.task-grid:not(.columns-one):not(.columns-two)')).toHaveLength(2);
        toggles[1].click();
        fixture.componentInstance.toggleHideDone();
        fixture.detectChanges();
        expect(root.querySelectorAll('.task-item')).toHaveLength(19);
        expect(toggles[0].textContent).toContain('1 / 10');
        expect(toggles[1].getAttribute('aria-expanded')).toBe('false');
        const header = root.querySelector<HTMLButtonElement>('.task-summary')!;
        header.click(); fixture.detectChanges();
        expect(header.getAttribute('aria-expanded')).toBe('false');
        header.click(); fixture.detectChanges();
        expect(toggles[1].getAttribute('aria-expanded')).toBe('false');
        expect(store.save).not.toHaveBeenCalled();
        fixture.componentInstance.toggleHideDone();
        toggles[1].click();
        root.querySelector<HTMLButtonElement>('.task-toggle')!.click();
    });

    it('combines same-day display batches without changing planner jobs', () => {
        const {fixture} = setup();
        const rows = Array.from({length:15}, (_,i)=>({id:'task'+i, content:'Task '+i, contentType:'Limited', patch:'', notes:''}));
        const entry = {...event,eventStory:{...emptyPatchOverview(),rows}};
        const page = fixture.componentInstance;
        page.setBalance(false);
        expect(page.taskSections(entry).map(section=>section.rows.map(row=>row.id))).toEqual([rows.map(row=>row.id)]);
        expect(taskJobs(entry)).toHaveLength(5);
    });

    it('splits nine stages into three sessions and counts only unfinished effort', () => {
        const {fixture} = setup();
        const rows = Array.from({length:11},(_,i) => ({id:'task'+i,content:'Task '+i,
            contentType:i<9?'Stage':'Limited Mission',patch:'',notes:''}));
        const item = {...event,eventStory:{...emptyPatchOverview(),rows},storyRowCompletion:{task0:true}};
        const groups = fixture.componentInstance.tasks(item);
        expect(groups.map(group=>[group.category,group.rows.length,group.remaining])).toEqual([
            ['Stages',3,2],['Stages',3,3],['Stages',3,3],['Limited Missions',2,2]
        ]);
        expect(taskJobs(item)).toHaveLength(4);
        expect(taskGroups(item).map(taskEffort)).toEqual([6,9,9,4]);
    });

    it('keeps story sessions intact and weights them above login claims', () => {
        const rows = Array.from({length:6},(_,i) => ({id:'task'+i,content:'Task '+i,
            contentType:'Story',patch:'',notes:''}));
        const item = {...event,eventStory:{...emptyPatchOverview(),rows}};
        expect(taskGroups(item).map(taskEffort)).toEqual([30]);
        const login = {...rows[0],contentType:'Login',loginDay:1};
        expect(taskGroups({...item,eventStory:{...item.eventStory,rows:[login]}}).map(taskEffort)).toEqual([1]);
    });

    it('catches up missed logins one per day without extending expiry', () => {
        const rows = [1,2,3,4].map(loginDay => ({id:'login'+loginDay,loginDay,content:'Day '+loginDay,contentType:'Login',notes:'',patch:''}));
        const entry = {...event,eventStory:{...emptyPatchOverview(),rows}};
        const today = new Date(2026,9,31,12);
        const plan = eventPlanning([entry],today,'guest','',{}).resolve();
        const ids = taskJobs(entry).map(balanceKey);
        expect(ids.map(id => plan.assignments[id])).toEqual(['2026-10-31','2026-11-01','2026-11-02',globalThis.undefined]);
        expect(plan.unscheduled[ids[3]]).toBeTruthy();
        expect(dashboardObjectives(entry,today,plan).map(item => item.objectiveKey)).toEqual(['login1']);
        const updated = {...entry, storyRowCompletion:{login1:true}};
        expect(eventPlanning([updated],today,'guest','',{}).resolve().assignments).toEqual(plan.assignments);
    });

    it('advances a claimed login to Saturday and Sunday even with weekday preference', () => {
        const rows = [1,2,3].map(loginDay => ({id:'login'+loginDay,loginDay,content:'Day '+loginDay,contentType:'Login',notes:'',patch:''}));
        const entry = {...event,eventStory:{...emptyPatchOverview(),rows}};
        const friday = new Date(2026,9,30,12);
        const options = {preferWeekdays:true};
        const plan = eventPlanning([entry],friday,'guest','',options).resolve();
        const first = {...entry,lastLogin:{day:'2026-10-30',key:'login1'},storyRowCompletion:{login1:true}};
        expect(assignedDays(first,plan)).toEqual(['2026-10-31','2026-11-01']);
        expect(assignedDays(first,eventPlanning([first],friday,'guest','',options).resolve(true))).toEqual(['2026-10-31','2026-11-01']);
        const second = {...entry,lastLogin:{day:'2026-10-31',key:'login2'},storyRowCompletion:{login1:true,login2:true}};
        expect(assignedDays(second,eventPlanning([second],new Date(2026,9,31,12),'guest','',options).resolve())).toEqual(['2026-11-01']);
    });

    it('keeps a dependent objective behind its release-gated prerequisite', () => {
        const rows = [
            {id:'after',content:'Finale',contentType:'Limited',patch:'',notes:'',context:{prerequisites:[
                {targetId:'before',text:'Opening',type:StoryRequirementType.Prerequisite}
            ]}},
            {id:'before',content:'Opening',contentType:'Story',patch:'',notes:'',context:{startDate:'2026-10-31'}}
        ];
        const entry = {...event,eventStory:{...emptyPatchOverview(),rows}};
        const plan = eventPlanning([entry],new Date(2026,9,29,12),'guest','',{}).resolve();
        const [after,before] = taskJobs(entry).map(job => plan.assignments[balanceKey(job)]);
        expect(before >= '2026-10-31' && after >= before).toBe(true);
        const today = new Date(2026,10,1,12);
        expect(dashboardObjectives(entry,today,null)[0].blocked).toBeTruthy();
        expect(dashboardObjectives({...entry,storyRowCompletion:{before:true}},today,null)[0].blocked).toBeFalsy();
    });

    it('shows only one login per day, including after checking off a late claim', async () => {
        const {fixture, store} = setup();
        const entry = {...event, eventStory: {...emptyPatchOverview(), rows: [1, 2].map(day => ({
            id: String(day), contentType: 'Login', content: 'Day ' + day, patch: '', notes: ''
        }))}};
        store.entries.set([entry]);
        fixture.componentInstance.setBalance(true);
        fixture.detectChanges();
        const page = fixture.componentInstance;
        expect(page.tasks(entry).map(group => group.day)).toEqual(['2026-10-29']);
        page.selectedDay.set('2026-10-30');
        expect(page.tasks(entry)[0].rows[0]).toMatchObject({key:'2',locked:true});
        page.selectedDay.set('');
        page.setBalance(false);
        const late = new Date(2026,9,31,12);
        page.now.set(late.getTime());
        fixture.detectChanges();
        const row = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('.event-row')!;
        expect(row.textContent).toContain('2 logins left');
        expect(row.querySelector('.event-steps')).toBeNull();
        await page.toggle(entry);
        expect(page.completionConfirmation()).toBeNull();
        const saved = store.entries()[0];
        expect(saved.storyRowCompletion).toEqual({'1':true});
        expect(page.tasks(saved).flatMap(group => group.rows.map(row => row.key))).toEqual(['1']);
        expect(dashboardObjectives(saved,late,null).map(item => item.objectiveKey)).toEqual(['1']);
        fixture.detectChanges();
        expect(row.textContent).toContain('1 login left');
        expect(row.querySelector('input')!.checked).toBe(true);
        await page.toggle(saved);
        expect(store.entries()[0].storyRowCompletion?.['1']).toBe(false);
        page.now.set(new Date(2026,10,1,12).getTime());
        expect(page.tasks(saved)[0].rows[0].key).toBe('2');
    });

    it('combines filters and scheduling in one expandable bar with status and preserves manual dates on reset', () => {
        const { fixture, root } = setup();
        const component = fixture.componentInstance;
        const toggle = root.querySelector<HTMLButtonElement>('.events-filters-button')!;
        const panel = root.querySelector<HTMLElement>('#events-controls')!;
        expect(toggle.textContent).toContain('Filters & Scheduling');
        expect(panel.hidden).toBe(true);
        toggle.click(); fixture.detectChanges();
        expect(panel.hidden).toBe(false); expect(toggle.getAttribute('aria-expanded')).toBe('true');
        expect(panel.querySelector('[aria-label="Event filters"]')).not.toBeNull();
        expect(panel.querySelector('[aria-label="Scheduling settings"]')).not.toBeNull();
        component.period.set('today'); component.showExpired.set(true); component.showCompleted.set(false);
        component.setBalance(true); component.setDailyLimit(4); component.setPreferWeekdays(true);
        component.manualPins.set({ 'genshin/event': '2026-11-02' }); fixture.detectChanges();
        expect(component.activeFilterCount()).toBe(3);
        expect(root.querySelector('.events-filter-count')?.textContent).toBe('3');
        expect(toggle.classList.contains('scheduling-enabled')).toBe(true);
        root.querySelector<HTMLButtonElement>('.events-reset-scheduling')!.click(); fixture.detectChanges();
        expect(component.balanceEnabled()).toBe(false); expect(component.maxPerDay()).toBe(0); expect(component.preferWeekdays()).toBe(false);
        expect(component.manualPins()).toEqual({ 'genshin/event': '2026-11-02' });
        expect(component.activeFilterCount()).toBe(3);
        toggle.click(); fixture.detectChanges();
        expect(panel.hidden).toBe(true); expect(component.settingsOpen()).toBe(false); expect(component.filtersOpen()).toBe(false);
    });
    it('keeps completed undated events accessible in the backlog unless completed items are hidden', () => {
        const { fixture, store } = setup();
        const undated = { ...event, id: 'undated', completed: true, eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: null, endDate: null }, { id: 'undated', classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) };
        store.entries.set([undated]); fixture.detectChanges();
        expect(fixture.componentInstance.backlog().map(entry => entry.id)).toContain('undated');
        fixture.componentInstance.showCompleted.set(false); fixture.detectChanges();
        expect(fixture.componentInstance.backlog()).toEqual([]);
    });
    it('restores saved categories on reopening the global calendar and remembers All groups', () => {
        const { fixture } = setup();
        fixture.componentRef.setInput('game', ''); fixture.detectChanges();
        fixture.componentInstance.toggleGroup('daily');
        fixture.componentInstance.toggleGroup('temporary'); fixture.detectChanges();
        expect(JSON.parse(localStorage.getItem('gg-event-view-v1:guest:global')!) as unknown).toMatchObject({ version: 1, groups: ['daily', 'temporary'] });
        fixture.destroy();
        const restored = TestBed.createComponent(Events);
        restored.detectChanges();
        expect(restored.componentInstance.selectedGroups()).toEqual(['daily', 'temporary']);
        restored.componentRef.setInput('game', 'hsr'); restored.detectChanges();
        restored.componentRef.setInput('game', ''); restored.detectChanges();
        expect(restored.componentInstance.selectedGroups()).toEqual(['daily', 'temporary']);
        restored.componentInstance.selectedGroups.set([]); restored.detectChanges();
        restored.destroy();
        const allGroups = TestBed.createComponent(Events);
        allGroups.componentInstance.now.set(new Date(2026, 9, 29, 12).getTime()); allGroups.detectChanges();
        expect(allGroups.componentInstance.selectedGroups()).toEqual([]);
        expect(allGroups.componentInstance.filtered()).toHaveLength(3);
    });
    it.each(['not-json', '{"version":2,"types":["daily"]}', '{"version":1,"types":[42]}'])('ignores invalid saved categories: %s', raw => {
        localStorage.setItem(groupsKey, raw);
        const { fixture } = setup();
        fixture.componentRef.setInput('game', ''); fixture.detectChanges();
        expect(fixture.componentInstance.selectedGroups()).toEqual([]);
        expect(fixture.componentInstance.filtered()).toHaveLength(3);
    });
    it('restores calendar controls after refresh and keeps account and game settings separate', () => {
        const { fixture, store } = setup();
        fixture.componentRef.setInput('game', ''); fixture.detectChanges();
        const component = fixture.componentInstance;
        component.selectedGame.set('hsr'); component.selectedGroups.set(['temporary']); component.status.set('active'); component.period.set('month');
        component.search.set('Snowball'); component.showCompleted.set(false); component.setBalance(true); component.filtersOpen.set(true);
        component.setCalendarSpan(0); component.month.set(new Date(2027, 1, 1)); component.backlogSort.set('completion'); component.compact.set(true); component.setDailyLimit(3); component.setPreferWeekdays(true);
        expect(localStorage.getItem('gg-event-schedule-v1:guest')).toContain('"preferWeekdays":true');
        fixture.detectChanges(); fixture.destroy();
        const restored = TestBed.createComponent(Events); restored.detectChanges();
        const calendar = restored.componentInstance;
        expect(calendar.selectedGame()).toBe('hsr'); expect(calendar.selectedGroups()).toEqual(['temporary']);
        expect(calendar.status()).toBe('active'); expect(calendar.period()).toBe('month'); expect(calendar.search()).toBe('Snowball');
        expect(calendar.showCompleted()).toBe(false); expect(calendar.balanceEnabled()).toBe(true); expect(calendar.filtersOpen()).toBe(true);
        expect(calendar.view()).toBe('calendar'); expect(calendar.month()).toEqual(new Date(2027, 1, 1)); expect(calendar.backlogSort()).toBe('completion');
        expect(calendar.compact()).toBe(true); expect(calendar.maxPerDay()).toBe(3); expect(calendar.preferWeekdays()).toBe(true);
        restored.componentRef.setInput('game', 'genshin'); restored.detectChanges();
        expect(calendar.search()).toBe(''); expect(calendar.view()).toBe('list');
        calendar.type.set('daily'); calendar.view.set('calendar'); restored.detectChanges();
        restored.componentRef.setInput('game', ''); restored.detectChanges();
        expect(calendar.search()).toBe('Snowball'); expect(calendar.selectedGame()).toBe('hsr');
        store.auth.user.set({ id: 'alice' }); restored.detectChanges();
        expect(calendar.search()).toBe(''); expect(calendar.balanceEnabled()).toBe(false); expect(calendar.compact()).toBe(false); expect(calendar.preferWeekdays()).toBe(false);
        calendar.search.set('Alice only'); restored.detectChanges();
        store.auth.user.set(null); restored.detectChanges();
        expect(calendar.search()).toBe('Snowball'); expect(calendar.balanceEnabled()).toBe(true); expect(calendar.compact()).toBe(true); expect(calendar.preferWeekdays()).toBe(true);
        restored.componentRef.setInput('game', 'genshin'); restored.detectChanges();
        expect(calendar.type()).toBe('daily'); expect(calendar.view()).toBe('calendar');
    });
    it('validates stored settings and imports legacy group preferences', () => {
        localStorage.setItem(groupsKey, JSON.stringify({ version: 1, types: ['daily'] }));
        localStorage.setItem('gg-event-view-v1:guest:global', JSON.stringify({ version: 1, view: 'unknown', groups: [42], status: 'invalid', period: 'invalid', month: '2026-13', showCompleted: 'false', balanceEnabled: 'true', search: 'Valid search' }));
        const { fixture } = setup(); fixture.componentRef.setInput('game', ''); fixture.detectChanges();
        const component = fixture.componentInstance;
        expect(component.view()).toBe('calendar'); expect(component.selectedGroups()).toEqual(['daily']);
        expect(component.status()).toBe('all'); expect(component.period()).toBe('all');
        expect(component.showCompleted()).toBe(true); expect(component.balanceEnabled()).toBe(false); expect(component.search()).toBe('Valid search');
        fixture.destroy(); localStorage.setItem('gg-event-view-v1:guest:global', 'invalid json');
        const restored = TestBed.createComponent(Events); restored.detectChanges();
        expect(restored.componentInstance.search()).toBe('');
        expect(restored.componentInstance.selectedGroups()).toEqual(['daily']);
    });
    it('keeps filtering usable when browser storage is blocked', () => {
        vi.spyOn(localStorage, 'getItem').mockImplementation(() => {throw new Error('Blocked');});
        vi.spyOn(localStorage, 'setItem').mockImplementation(() => {throw new Error('Blocked');});
        const { fixture } = setup();
        fixture.componentRef.setInput('game', ''); fixture.detectChanges();
        fixture.componentInstance.toggleGroup('daily'); fixture.detectChanges();
        expect(fixture.componentInstance.filtered().map(entry => entry.id)).toEqual(['daily']);
    });
    it('groups events by game and keeps completion in place while sorting availability and deadlines', async () => {
        const { fixture, store, root } = setup();
        const component = fixture.componentInstance;
        component.showExpired.set(true);
        component.now.set(new Date(2026, 9, 29, 12).getTime());
        const make = (id: string, startDate: string, endDate: string, completed = false): Entry => ({ ...event, id, name: id, completed, eventDefinition: eventFixture(id, { ...event.eventDefinition?.schedule, startDate: startDate || null, endDate: endDate || null }, { id: id, classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) });
        store.entries.set([
            make('ended-old', '2026-10-01', '2026-10-10'), make('upcoming-later', '2026-11-10', '2026-11-20'),
            make('active-later', '2026-10-01', '2026-11-08'), make('unknown', '', ''), make('completed-ended', '2026-10-01', '2026-10-15', true),
            make('upcoming-sooner', '2026-11-01', '2026-11-30'), make('active-urgent', '2026-10-01', '2026-10-29'),
            make('ended-recent', '2026-10-01', '2026-10-28'), make('completed-active', '2026-10-01', '2026-11-01', true),
        ]); fixture.detectChanges();
        expect(component.listGroups().map(group => [group.id, group.entries.map(entry => entry.id)])).toEqual([
            ['genshin', ['active-urgent', 'completed-active', 'active-later', 'upcoming-sooner', 'upcoming-later', 'unknown', 'ended-recent', 'completed-ended', 'ended-old']],
        ]);
        expect(root.querySelector<HTMLDetailsElement>('[data-group="genshin"]')!.open).toBe(true);
        expect(root.textContent).toContain('Unknown availability');
        const before = [...root.querySelectorAll('.event-row')];
        await component.toggle(store.entries().find(entry => entry.id === 'active-urgent')!); fixture.detectChanges();
        [...root.querySelectorAll('.event-row')].forEach((row, index) => expect(row).toBe(before[index]));
        expect(before[0].classList.contains('is-completed')).toBe(true);
        expect(component.listGroups()[0].completed).toBe(3);
        await component.toggle(store.entries().find(entry => entry.id === 'active-urgent')!); fixture.detectChanges();
        component.showCompleted.set(false); fixture.detectChanges();
        expect(component.listGroups().map(group => group.id)).toEqual(['genshin']);
        component.search.set('ended-recent'); fixture.detectChanges();
        expect(component.listGroups()[0].entries.map(entry => entry.id)).toEqual(['ended-recent']);
        component.search.set(''); component.status.set('active'); fixture.detectChanges();
        expect(component.listGroups()[0].entries.map(entry => entry.id)).toEqual(['active-urgent', 'active-later']);
    });
    it('shows game groups, a range summary, multi-select type counts and the next real deadlines', () => {
        const { fixture, store, root } = setup();
        fixture.componentRef.setInput('game', ''); fixture.detectChanges();
        const component = fixture.componentInstance;
        component.view.set('list'); component.now.set(new Date(2026, 9, 29, 12).getTime()); component.selectPeriod('today');
        store.entries.set([event, { ...event, id: 'daily', name: 'Daily Training', game: 'hsr', eventDefinition: eventFixture('Daily Training', { ...event.eventDefinition?.schedule, endDate: '2026-10-29', recurrence: 'daily' as EventRecurrence }, { id: 'daily', classification: { type: 'activity' as EventType, availability: 'permanent' as EventAvailability } }) }]);
        fixture.detectChanges();
        expect(component.listGroups().map(group => group.id)).toEqual(['genshin', 'hsr']);
        expect(root.querySelector('.event-list-overview')?.textContent).toContain("Today's Items");
        const overview = root.querySelector('.event-list-overview')!;
        component.view.set('calendar'); fixture.detectChanges();
        expect(root.querySelector('.event-list-overview')).toBe(overview);
        expect(root.querySelector('.event-calendar-toolbar')).not.toBeNull();
        component.view.set('list'); fixture.detectChanges();
        expect(component.listStats()).toEqual({ total: 2, completed: 0, remaining: 2, overdue: 0, percent: 0 });
        expect(component.nextDeadlines().map(entry => entry.id)).toEqual(['daily', 'event']);
        const sidebar = root.querySelector('.event-type-options')!;
        const daily = sidebar.querySelector<HTMLInputElement>('input')!;
        daily.click(); fixture.detectChanges();
        expect(component.filtered().map(entry => entry.id)).toEqual(['event']);
        expect(component.typeCounts().map(item => item.count)).toEqual([1, 1]);
        sidebar.querySelectorAll<HTMLInputElement>('input')[1].click(); fixture.detectChanges();
        expect(component.filtered()).toEqual([]);
        sidebar.querySelectorAll<HTMLInputElement>('input')[0].click(); fixture.detectChanges();
        expect(component.filtered().map(entry => entry.id)).toEqual(['daily']);
        component.selectedGroups.set([]); component.listSort.set('deadline'); component.collapseGroups(); fixture.detectChanges();
        expect(component.listGroups().map(group => group.id)).toEqual(['hsr', 'genshin']);
        expect([...root.querySelectorAll<HTMLDetailsElement>('.event-list-group')].every(group => !group.open)).toBe(true);
        component.expandGroups(); fixture.detectChanges();
        expect([...root.querySelectorAll<HTMLDetailsElement>('.event-list-group')].every(group => group.open)).toBe(true);
        expect(JSON.parse(localStorage.getItem('gg-event-view-v1:guest:global')!) as unknown).toMatchObject({ listSort: 'deadline', collapsedGroups: [] });
        component.collapseGroups(); fixture.detectChanges(); fixture.destroy();
        const restored = TestBed.createComponent(Events); restored.detectChanges();
        expect(restored.componentInstance.listSort()).toBe('deadline');
        expect(restored.componentInstance.collapsedGroups().slice().sort()).toEqual(['genshin', 'hsr']);
        const restoredRoot = restored.nativeElement as HTMLElement;
        expect([...restoredRoot.querySelectorAll<HTMLDetailsElement>('.event-list-group')].every(group => !group.open)).toBe(true);
    });
    it('provides interactive summary counts without rebalancing completion or consuming capacity for completed tasks', async () => {
        const { fixture, store, root } = setup();
        const component = fixture.componentInstance;
        component.now.set(new Date(2026, 9, 29, 12).getTime()); component.setCalendarSpan(0); component.month.set(new Date(2026, 9, 1));
        component.view.set('calendar'); component.setBalance(true); fixture.detectChanges();
        const plan = structuredClone(component.balancePlan().assignments);
        expect(component.scheduledCount()).toBe(1); expect(component.remainingCount()).toBe(1); expect(component.backlog()).toHaveLength(1);
        await component.toggle(event); fixture.detectChanges();
        expect(component.balancePlan().assignments).toEqual(plan); expect(component.scheduledCount()).toBe(1); expect(component.remainingCount()).toBe(0); expect(component.completedCount()).toBe(1);
        root.querySelector<HTMLButtonElement>('.event-list-overview button.is-success')!.click(); fixture.detectChanges();
        expect(component.view()).toBe('list'); expect(component.filtered().map(entry => entry.id)).toEqual(['event']);
        expect(root.querySelector<HTMLDetailsElement>('[data-group="genshin"]')!.open).toBe(true);
        root.querySelector<HTMLButtonElement>('.events-backlog-button')!.click(); fixture.detectChanges(); expect(component.backlogOpen()).toBe(true); component.backlogOpen.set(false); fixture.detectChanges();
        root.querySelector<HTMLButtonElement>('.event-list-tools button')!.click(); fixture.detectChanges(); expect(component.settingsOpen()).toBe(true);
        expect(root.querySelector('#events-secondary-filters input[aria-label="Maximum tasks per day"]')).toBeNull();
        expect(root.querySelector('#events-scheduling-settings input[aria-label="Maximum tasks per day"]')).not.toBeNull();
        component.showSummary('scheduled'); fixture.detectChanges(); expect(component.filtered().map(entry => entry.id)).toEqual(['event']);
        component.summaryFilter.set('all'); await component.toggle(store.entries()[0]); fixture.detectChanges();
        expect(component.remainingCount()).toBe(1); expect(component.balancePlan().assignments).toEqual(plan);
    });
    it('expands and collapses tasks from the progress control without changing completion', () => {
        const {fixture, store, root} = setup();
        const rows = [{id:'one', content:'Objective', contentType:'Limited', patch:'', notes:''}];
        store.entries.set([{...event, eventStory:{...emptyPatchOverview(),rows}}]);
        fixture.detectChanges();
        const button = root.querySelector<HTMLButtonElement>('.event-objectives .task-toggle')!;
        const tasks = root.querySelector('.event-steps')!;
        expect(tasks.hasAttribute('inert')).toBe(true);
        button.click(); fixture.detectChanges();
        expect(button.getAttribute('aria-expanded')).toBe('true');
        expect(tasks.hasAttribute('inert')).toBe(false);
        button.click(); fixture.detectChanges();
        expect(button.getAttribute('aria-expanded')).toBe('false');
        expect(store.save).not.toHaveBeenCalled();
    });

    it('protects partial progress on cancellation and failure and allows recording ended events', async () => {
        const { fixture, store, root } = setup();
        fixture.componentInstance.showExpired.set(true);
        const row = { content: 'Objective', contentType: '', patch: '', notes: '' };
        const partial: Entry = { ...event, eventStory: { ...emptyPatchOverview(), rows: [{ ...row, id: 'one' }, { ...row, id: 'two' }, { ...row, id: 'bonus', optional: true }] }, storyRowCompletion: { one: true, bonus: true } };
        store.entries.set([partial]); fixture.componentInstance.now.set(new Date(2026, 11, 1).getTime()); fixture.detectChanges();
        const checkbox = root.querySelector<HTMLInputElement>('.event-completion input')!;
        expect(checkbox.indeterminate).toBe(true); expect(fixture.componentInstance.listGroups()[0].id).toBe('genshin');
        const bubbled = vi.fn(); root.addEventListener('click', bubbled);
        checkbox.click(); fixture.detectChanges(); expect(bubbled).not.toHaveBeenCalled();
        expect(store.save).not.toHaveBeenCalled();
        const cancel = [...root.querySelectorAll<HTMLButtonElement>('.event-confirm-actions button')].find(button => button.textContent === 'Cancel')!;
        cancel.click(); fixture.detectChanges(); expect(store.entries()[0].storyRowCompletion).toEqual({ one: true, bonus: true });
        await fixture.componentInstance.toggle(partial); store.save.mockResolvedValueOnce(false);
        await fixture.componentInstance.confirmCompletion(); fixture.detectChanges();
        expect(store.entries()[0].storyRowCompletion).toEqual({ one: true, bonus: true }); expect(checkbox.checked).toBe(false);
        await fixture.componentInstance.toggle(partial); await fixture.componentInstance.confirmCompletion(); fixture.detectChanges();
        expect(store.entries()[0].storyRowCompletion).toEqual({ one: true, two: true, bonus: true });
        expect(fixture.componentInstance.listGroups()[0].completed).toBe(1);
    });
    it('limits overflow actions to editors and closes menus on outside click and Escape', () => {
        const { fixture, store, root } = setup();
        expect(root.querySelector('.event-admin-actions')).toBeNull(); store.canEdit.set(true); fixture.detectChanges();
        const actions = root.querySelector('summary[aria-label="Actions for Snowball Fight"]')!.closest('details')!;
        actions.open = true; document.body.click(); expect(actions.open).toBe(false);
        actions.open = true; actions.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); expect(actions.open).toBe(false);
        const edit = vi.fn(); fixture.componentInstance.edit.subscribe(edit);
        actions.querySelector<HTMLButtonElement>('button')!.click(); expect(edit).toHaveBeenCalledWith(expect.objectContaining({ id: event.id }));
        expect(actions.open).toBe(false);
    });
    it('uses game artwork in group headers and activity icons in rows and falls back to initials on error', () => {
        const { fixture, store, root } = setup();
        const icon = '/api/games/genshin/images/test.webp';
        store.games.update(games => games.map(game => ({ ...game, icon })));
        fixture.detectChanges();
        expect(root.querySelector('.event-group-icon img')?.getAttribute('src')).toBe(icon);
        expect(root.querySelector('.event-row .event-game-badge')).toBeNull();
        expect(root.querySelector('.event-row .event-symbol')).toBeTruthy();
        const image = root.querySelector('.event-group-icon img');
        expect(image?.getAttribute('src')).toBe(icon);
        image!.dispatchEvent(new Event('error'));
        fixture.detectChanges();
        expect(root.querySelector('.event-group-icon')?.textContent.trim()).toBe('GI');
    });

    it('shows a subtype in list and calendar views and skips blank values', () => {
        const { fixture, store, root } = setup();
        const entries = structuredClone(store.entries());
        entries[0].eventDefinition!.classification.subType = 'Fun & Games';
        entries[1].eventDefinition!.classification.subType = '   ';
        store.entries.set(entries);
        fixture.detectChanges();
        expect(root.querySelectorAll('.event-row .event-subtype')).toHaveLength(1);
        const badge = root.querySelector('.event-title .event-meta .event-kind + .event-subtype')!;
        expect(root.querySelector('.event-timing .event-subtype')).toBeNull();
        const icon = badge.closest('.event-row')?.querySelector('.event-symbol path')?.getAttribute('d');
        fixture.componentInstance.showRowIcons.set(false);
        fixture.detectChanges();
        expect(root.querySelector('.event-symbol')).toBeNull();
        expect(root.querySelector('.event-row .event-game-badge')).toBeNull();
        expect(badge.textContent.trim()).toContain('Fun & Games');
        expect(icon).toBeTruthy();
        expect(fixture.componentInstance.subtypeIcon('Fun & Games')).not.toBe(fixture.componentInstance.subtypeIcon('Challenge'));
        expect(fixture.componentInstance.subtypeIcon('Unknown', 'weekly')).toBe(fixture.componentInstance.typeIcon('weekly'));
        expect(fixture.componentInstance.subtypeIcon('Character Wish')).toBe(fixture.componentInstance.subtypeIcon('Resonator Convene'));
        fixture.componentInstance.setCalendarSpan(0); fixture.componentInstance.month.set(new Date(2026, 9, 1));
        fixture.componentInstance.view.set('calendar');
        fixture.detectChanges();
        expect(root.querySelector('.calendar-event .event-subtype path')?.getAttribute('d')).toBe(icon);
    });
    it('shows scoped database events, opens their links and persists completion separately', async () => {
        const { fixture, store, root } = setup();
        expect(root.querySelectorAll('.event-row')).toHaveLength(2);
        const link = root.querySelector<HTMLAnchorElement>('.event-body')!;
        expect(link.href).toBe('https://example.com/event');
        expect(link.target).toBe('_blank');
        expect(link.rel).toBe('noopener noreferrer');
        expect(link.querySelector('input')).toBeNull();
        await fixture.componentInstance.toggle(event);
        fixture.detectChanges();
        expect(store.save).toHaveBeenCalledWith({ ...event, completed: true });
        expect(root.querySelector<HTMLInputElement>('input[aria-label="Mark Snowball Fight incomplete"]')!.checked).toBe(true);
        await fixture.componentInstance.toggle(store.entries()[0]);
        expect(store.entries()[0].completed).toBe(false);
    });
    it('opens the global calendar across enabled games and shares game filtering between views', async () => {
        const { fixture, store, root } = setup();
        fixture.componentRef.setInput('game', ''); fixture.detectChanges();
        const component = fixture.componentInstance;
        component.setCalendarSpan(0); component.month.set(new Date(2026, 9, 1)); fixture.detectChanges();
        expect(component.view()).toBe('calendar');
        expect(component.entries()).toHaveLength(3);
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(10);
        expect(root.querySelector('.calendar-event .event-game-badge')?.getAttribute('aria-label')).toBe('Genshin Impact');
        component.backlogOpen.set(true); fixture.detectChanges();
        expect(root.querySelector('.event-backlog .event-game-badge')?.textContent).toBe('GI');
        component.backlogOpen.set(false); fixture.detectChanges();
        component.selectedGame.set('hsr'); fixture.detectChanges();
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(5);
        component.view.set('list'); fixture.detectChanges();
        expect(root.querySelectorAll('.event-row')).toHaveLength(1);
        expect(root.querySelector('.event-group-icon')?.textContent.trim()).toBe('HSR');
        await component.toggle(store.entries().find(entry => entry.game === 'hsr')!);
        expect(store.entries().find(entry => entry.game === 'genshin')?.completed).toBe(false);
        expect(store.entries().find(entry => entry.game === 'hsr')?.completed).toBe(true);
        store.games.update(games => games.map(game => game.gameId === 'hsr' ? { ...game, features: Object.fromEntries(Object.entries(game.features).filter(([feature]) => feature !== 'events')) } : game));
        fixture.detectChanges();
        expect(component.entries().every(entry => entry.game === 'genshin')).toBe(true);
        fixture.componentRef.setInput('game', 'genshin'); fixture.detectChanges();
        expect(component.selectedGame()).toBe('');
        expect(root.querySelector('[aria-label="Filter events by game"]')).toBeNull();
    });
    it('shares type, search and completed filters between list and calendar views', async () => {
        const { fixture, root } = setup();
        const component = fixture.componentInstance;
        component.type.set('temporary'); fixture.detectChanges();
        expect(root.querySelectorAll('.event-row')).toHaveLength(1);
        component.view.set('calendar'); component.setCalendarSpan(0); component.month.set(new Date(2026, 9, 1)); fixture.detectChanges();
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(5);
        expect(root.querySelectorAll('.event-calendar td')).toHaveLength(42);
        component.search.set('missing'); fixture.detectChanges();
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(0);
        expect(root.textContent).toContain('No matching events');
        component.search.set(''); await component.toggle(event); component.showCompleted.set(false); fixture.detectChanges();
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(0);
    });
    it('combines multiple global event groups and keeps the shared dropdown open until dismissed', () => {
        const { fixture, root } = setup();
        fixture.componentRef.setInput('game', ''); fixture.detectChanges();
        const component = fixture.componentInstance;
        component.setCalendarSpan(0); component.month.set(new Date(2026, 9, 1)); fixture.detectChanges();
        const picker = fixture.debugElement.queryAll(By.directive(SelectComponent)).map(node => node.componentInstance as SelectComponent<string>).find(select => select.ariaLabel() === 'Filter event groups')!;
        picker.open(); fixture.detectChanges(); picker.clear(); fixture.detectChanges();
        const choose = (value: string) => { picker.choose(picker.options().find(option => option.value === value)!); fixture.detectChanges(); };
        choose('daily');
        expect(component.selectedGroups()).toEqual(['daily']);
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(0);
        expect(component.backlog().map(entry => entry.id)).toContain('daily');
        expect(picker.opened()).toBe(true);
        choose('temporary');
        expect(component.selectedGroups()).toEqual([]);
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(10);
        component.view.set('list'); component.selectedGame.set('hsr'); fixture.detectChanges();
        expect(root.querySelectorAll('.event-row')).toHaveLength(1);
        choose('temporary'); expect(root.querySelectorAll('.event-row')).toHaveLength(0);
        picker.query.set(''); picker.selectShown(); fixture.detectChanges();
        expect(component.selectedGroups()).toEqual([]);
        expect(root.querySelectorAll('.event-row')).toHaveLength(1);
        document.body.click(); expect(picker.opened()).toBe(false);
        picker.open(); fixture.detectChanges(); picker.keydown(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        expect(picker.opened()).toBe(false); expect(root.querySelector('.event-type-tabs')).toBeNull();
    });
    it('hides expired events or shows only active events in both views and responds as time advances', () => {
        const { fixture, store, root } = setup();
        const component = fixture.componentInstance;
        fixture.componentRef.setInput('game', ''); fixture.detectChanges();
        store.entries.set([
            event,
            { ...event, id: 'expired', eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: '2026-10-27', endDate: '2026-10-28' }, { id: 'expired', classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) },
            { ...event, id: 'upcoming', eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: '2026-11-03', endDate: '2026-11-08' }, { id: 'upcoming', classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) },
            { ...event, id: 'unknown', eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: null, endDate: null }, { id: 'unknown', classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) },
            { ...event, id: 'permanent', eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: null, endDate: null, recurrence: 'none' as EventRecurrence }, { id: 'permanent', classification: { type: 'activity' as EventType, availability: 'permanent' as EventAvailability } }) },
        ]);
        component.now.set(new Date(2026, 9, 29, 12).getTime());
        component.setCalendarSpan(0); component.month.set(new Date(2026, 9, 1));
        fixture.detectChanges();
        expect(component.showExpired()).toBe(false);
        expect(component.filtered().map(entry => entry.id)).not.toContain('expired');
        expect(component.filtered()).toHaveLength(4);
        component.status.set('active'); fixture.detectChanges();
        expect(component.filtered().map(entry => entry.id)).toEqual(['event', 'permanent']);
        expect(component.backlog().some(entry => entry.id === 'permanent')).toBe(true);
        component.view.set('list'); fixture.detectChanges();
        expect(root.querySelectorAll('.event-row')).toHaveLength(2);
        expect(root.querySelector('[aria-label="Filter events by status"]')).not.toBeNull();
        component.selectedGroups.set(['temporary']); component.search.set('missing'); fixture.detectChanges();
        expect(component.filtered()).toHaveLength(0);
        component.search.set(''); component.selectedGroups.set([]);
        component.now.set(new Date(2026, 10, 3, 12).getTime()); fixture.detectChanges();
        expect(component.filtered().map(entry => entry.id)).toEqual(['upcoming', 'permanent']);
        component.status.set('all'); component.showExpired.set(true); fixture.detectChanges();
        expect(component.filtered()).toHaveLength(5);
    });

    it('keeps expired events hidden for old saved filters and remembers an explicit opt-in', () => {
        localStorage.setItem('gg-event-view-v1:guest:genshin', JSON.stringify({version: 1, status: 'all'}));
        const {fixture, root} = setup();
        const component = fixture.componentInstance;
        component.now.set(new Date(2026, 11, 10, 12).getTime()); fixture.detectChanges();
        expect(component.filtered().map(entry => entry.id)).toEqual(['daily']);
        const checkbox = [...root.querySelectorAll<HTMLInputElement>('.events-check-filter input')]
            .find(input => input.parentElement?.textContent?.includes('Show expired'))!;
        expect(checkbox.checked).toBe(false);
        checkbox.click(); fixture.detectChanges();
        expect(component.filtered().map(entry => entry.id)).toContain('event');
        fixture.destroy();
        const restored = TestBed.createComponent(Events);
        restored.componentRef.setInput('game', 'genshin'); restored.detectChanges();
        expect(restored.componentInstance.showExpired()).toBe(true);
        expect(restored.componentInstance.filtered().map(entry => entry.id)).toContain('event');
        restored.componentRef.setInput('game', 'hsr'); restored.detectChanges();
        expect(restored.componentInstance.showExpired()).toBe(false);
    });
    it('filters overlapping periods in both views, clips calendar spillover and jumps to the selected month', () => {
        const { fixture, root } = setup();
        fixture.componentRef.setInput('game', ''); fixture.detectChanges();
        const component = fixture.componentInstance;
        component.now.set(new Date(2026, 9, 29, 12).getTime());
        component.setCalendarSpan(0); component.month.set(new Date(2025, 2, 1));
        component.selectPeriod('month'); fixture.detectChanges();
        expect(component.month().getFullYear()).toBe(2026);
        expect(component.month().getMonth()).toBe(9);
        expect(component.filtered()).toHaveLength(2);
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(6);
        expect(root.querySelector('.undated-title')).toBeNull();
        expect(root.querySelector('[aria-label="Filter events by date range"]')).not.toBeNull();
        component.selectPeriod('week'); fixture.detectChanges();
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(8);
        component.selectPeriod('today'); fixture.detectChanges();
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(2);
        component.selectPeriod('next-month'); fixture.detectChanges();
        expect(component.month().getMonth()).toBe(10);
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(4);
        component.view.set('list'); component.selectedGame.set('hsr'); component.selectedGroups.set(['temporary']); component.status.set('active'); fixture.detectChanges();
        expect(root.querySelectorAll('.event-row')).toHaveLength(1);
        component.search.set('missing'); fixture.detectChanges();
        expect(component.filtered()).toHaveLength(0);
        component.search.set(''); component.selectedGame.set(''); component.selectedGroups.set([]); component.status.set('all'); component.selectPeriod('all'); fixture.detectChanges();
        expect(component.filtered()).toHaveLength(3);
    });
    it('shows balanced events once and preserves assignments when a task is completed', async () => {
        const { fixture, store, root } = setup();
        fixture.componentRef.setInput('game', ''); fixture.detectChanges();
        const component = fixture.componentInstance;
        component.now.set(new Date(2026, 9, 29, 12).getTime());
        component.setCalendarSpan(0); component.month.set(new Date(2026, 9, 1));
        component.setBalance(true); fixture.detectChanges();
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(2);
        expect(component.balancePlan().dailyLimit).toBe(1);
        expect(component.unscheduled().map(entry => entry.id)).toEqual(['daily']);
        const assignments = { ...component.balancePlan().assignments };
        await component.toggle(store.entries().find(entry => entry.id === 'event')!); fixture.detectChanges();
        expect(component.balancePlan().assignments).toEqual(assignments);
        component.showCompleted.set(false); fixture.detectChanges();
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(1);
        expect(component.balancePlan().assignments).toEqual(assignments);
        component.backlogOpen.set(true); fixture.detectChanges();
        expect(root.querySelector('.event-list')?.textContent).toContain('Daily Commissions');
        component.rebalance(); fixture.detectChanges();
        expect(Object.keys(component.balancePlan().assignments)).toHaveLength(1);
        component.setBalance(false); fixture.detectChanges();
        expect(root.querySelectorAll('.calendar-event')).toHaveLength(5);
    });
    it('uses one wider balanced plan for Today, List, Calendar and presentation filters', () => {
        const { fixture, store, root } = setup();
        fixture.componentRef.setInput('game', ''); fixture.detectChanges();
        const component = fixture.componentInstance;
        component.now.set(new Date(2026, 9, 29, 12).getTime()); component.setCalendarSpan(0); component.month.set(new Date(2026, 9, 1));
        store.entries.set(Array.from({ length: 6 }, (_, index) => ({ ...event, id: 'task-' + index, name: 'Task ' + index, eventDefinition: eventFixture('Task ' + index, { ...event.eventDefinition?.schedule, endDate: '2026-11-01' }, { id: 'task-' + index, classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) })));
        component.view.set('list'); component.selectPeriod('today'); fixture.detectChanges();
        root.querySelector<HTMLInputElement>('.event-list-planning input')!.click(); fixture.detectChanges();
        expect(component.view()).toBe('list');
        const plan = structuredClone(component.balancePlan().assignments);
        expect(Object.keys(plan)).toHaveLength(6);
        expect(new Set(Object.values(plan)).size).toBeGreaterThan(1);
        const todayKeys = Object.keys(plan).filter(key => plan[key] === '2026-10-29').sort();
        expect(component.filtered().map(entry => component.eventKey(entry)).sort()).toEqual(todayKeys);
        expect(component.listStats().total).toBe(todayKeys.length);
        expect(component.listStats().total).toBeLessThan(6);
        component.view.set('calendar'); fixture.detectChanges();
        expect(component.days().find(day => day.key === '2026-10-29')!.events.map(entry => component.eventKey(entry)).sort()).toEqual(todayKeys);
        component.view.set('list'); component.selectPeriod('week'); fixture.detectChanges();
        expect(component.balancePlan().assignments).toEqual(plan);
        component.selectPeriod('all'); component.search.set('Task 2'); fixture.detectChanges();
        expect(component.filtered().map(entry => entry.id)).toEqual(['task-2']);
        expect(component.balancePlan().assignments).toEqual(plan);
        component.search.set(''); component.selectedGame.set('hsr'); fixture.detectChanges();
        expect(component.filtered()).toEqual([]); expect(component.balancePlan().assignments).toEqual(plan);
    });
    it('restores the same balanced assignments after completion and refresh', async () => {
        const { fixture, store, root } = setup();
        const component = fixture.componentInstance;
        component.now.set(new Date(2026, 9, 29, 12).getTime()); component.selectPeriod('today');
        store.entries.set(Array.from({ length: 4 }, (_, index) => ({ ...event, id: 'task-' + index, name: 'Task ' + index })));
        component.setBalance(true); fixture.detectChanges();
        const plan = structuredClone(component.balancePlan().assignments);
        const firstRow = root.querySelector('.event-groups .event-row');
        const entry = component.filtered()[0];
        await component.toggle(entry); fixture.detectChanges();
        expect(root.querySelector('.event-groups .event-row')).toBe(firstRow);
        expect(component.balancePlan().assignments).toEqual(plan);
        fixture.destroy();
        const restored = TestBed.createComponent(Events); restored.componentRef.setInput('game', 'genshin');
        restored.componentInstance.now.set(new Date(2026, 9, 29, 12).getTime()); restored.detectChanges();
        expect(restored.componentInstance.view()).toBe('list'); expect(restored.componentInstance.balanceEnabled()).toBe(true);
        expect(restored.componentInstance.balancePlan().assignments).toEqual(plan);
        expect(restored.componentInstance.filtered().find(item => item.id === entry.id)?.completed).toBe(true);
        restored.componentInstance.setDailyLimit(2); restored.detectChanges();
        expect(restored.componentInstance.balancePlan().dailyLimit).toBe(2);
    });
    it('recalculates cached daily assignments made under the old server-reset date policy', () => {
        const { fixture, store } = setup();
        const component = fixture.componentInstance;
        const now = new Date(2026, 9, 29, 12).getTime();
        component.now.set(now);
        store.entries.set([{ ...event, id: 'daily', eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, endDate: event.eventDefinition?.schedule.startDate || null, recurrence: 'daily' as EventRecurrence }, { id: 'daily', classification: { type: 'activity' as EventType, availability: 'permanent' as EventAvailability } }) }]);
        component.selectPeriod('today'); component.setBalance(true); fixture.detectChanges();
        const key = 'gg-event-plan-v1:guest:genshin';
        const cached = JSON.parse(localStorage.getItem(key)!) as { signature: string; plan: { assignments: Record<string, string> } };
        const signature = JSON.parse(cached.signature) as Record<string, unknown>;
        delete signature['datePolicy']; cached.signature = JSON.stringify(signature);
        cached.plan.assignments[balanceKey(store.entries()[0])] = '2026-10-30';
        localStorage.setItem(key, JSON.stringify(cached)); fixture.destroy();
        const restored = TestBed.createComponent(Events); restored.componentRef.setInput('game', 'genshin');
        restored.componentInstance.now.set(now); restored.detectChanges();
        expect(restored.componentInstance.balancePlan().assignments[balanceKey(store.entries()[0])]).toBe('2026-10-29');
        expect(restored.componentInstance.filtered().map(entry => entry.id)).toEqual(['daily']);
        expect(store.save).not.toHaveBeenCalled();
    });
    it('pins from Backlog and row scheduling in List without narrowing the planning window to Today', () => {
        const { fixture, store, root } = setup();
        const component = fixture.componentInstance;
        component.now.set(new Date(2026, 9, 29, 12).getTime()); component.selectPeriod('today');
        store.entries.set([{ ...event, eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: null, endDate: null }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }]);
        component.setBalance(true); fixture.detectChanges();
        expect(component.filtered()).toEqual([]); expect(component.backlog()).toHaveLength(1);
        component.setPinDraft(store.entries()[0], '2026-10-30'); component.pinEvent(store.entries()[0]); fixture.detectChanges();
        expect(component.error()).toBe(''); expect(component.view()).toBe('list');
        expect(component.backlog()).toHaveLength(0); expect(component.filtered()).toEqual([]);
        component.selectPeriod('all'); fixture.detectChanges();
        const menu = root.querySelector<HTMLDetailsElement>('.event-schedule-actions')!;
        menu.open = true; fixture.detectChanges();
        const input = menu.querySelector<HTMLInputElement>('input[type=date]')!;
        input.value = '2026-10-31'; input.dispatchEvent(new Event('input')); fixture.detectChanges();
        menu.querySelector<HTMLButtonElement>('button')!.click(); fixture.detectChanges();
        expect(component.plannedDate(store.entries()[0])).toBe('2026-10-31');
        expect(component.view()).toBe('list'); expect(store.save).not.toHaveBeenCalled();
        expect(store.entries()[0].eventDefinition?.schedule.startDate).toBeNull(); expect(store.entries()[0].eventDefinition?.schedule.endDate).toBeNull();
        document.body.click(); expect(menu.open).toBe(false);
        component.unpin(store.entries()[0]); fixture.detectChanges(); expect(component.backlog()).toHaveLength(1);
    });
    it('keeps undated events accessible and blocks unsafe URLs', () => {
        const { fixture, root } = setup();
        fixture.componentInstance.view.set('calendar'); fixture.componentInstance.backlogOpen.set(true); fixture.detectChanges();
        expect(root.querySelector('.event-list')?.textContent).toContain('Daily Commissions');
        expect(fixture.componentInstance.url({ ...event, wikiUrl: 'data:text/html,invalid' })).toBeNull();
        expect(fixture.componentInstance.url({ ...event, wikiUrl: '' })).toBeNull();
    });
    it('retains completion when saving fails and disables saving while busy', async () => {
        const { fixture, store, root } = setup();
        store.save.mockResolvedValueOnce(false);
        await fixture.componentInstance.toggle(event); fixture.detectChanges();
        expect(root.querySelector('[role="alert"]')?.textContent).toContain('Save failed');
        expect(store.entries()[0].completed).toBe(false);
        store.saving.set(true); fixture.detectChanges();
        expect(root.querySelector<HTMLInputElement>('.event-completion input')!.disabled).toBe(true);
    });
    it('confirms bulk objective changes, updates optimistically and rolls back failed saves', async () => {
        const { fixture, store, root } = setup();
        const entry = { ...event, storyRowCompletion: { first: true, bonus: true }, eventStory: { imageUrl: '', imageAlt: '', sourceName: '', sourceUrl: '', rows: [
            { id: 'first', content: 'First', contentType: '', patch: '', notes: '' }, { id: 'second', content: 'Second', contentType: '', patch: '', notes: '' },
            { id: 'bonus', content: 'Bonus', contentType: '', patch: '', notes: '', optional: true },
        ] } };
        store.entries.set([entry]); fixture.detectChanges();
        const component = fixture.componentInstance;
        await component.toggle(entry); fixture.detectChanges();
        expect(store.save).not.toHaveBeenCalled();
        expect(root.querySelector('[role=dialog]')?.textContent).toContain('Optional objectives stay unchanged');
        let release!: () => void;
        store.save.mockImplementationOnce(async next => {await new Promise<void>(resolve => {release = resolve;}); store.entries.set([next]); return true;});
        const saved = component.confirmCompletion(); fixture.detectChanges();
        expect(root.querySelector<HTMLInputElement>('.event-completion input')!.checked).toBe(true);
        release(); await saved; fixture.detectChanges();
        expect(store.entries()[0].storyRowCompletion).toEqual({ first: true, second: true, bonus: true });
        expect(component.progress(store.entries()[0]).completed).toBe(2);
        store.save.mockResolvedValueOnce(false);
        await component.toggle(store.entries()[0]); await component.confirmCompletion(); fixture.detectChanges();
        expect(root.querySelector<HTMLInputElement>('.event-completion input')!.checked).toBe(true);
        expect(root.querySelector('[role=alert]')?.textContent).toContain('Save failed');
    });
    it('opens day details and pins backlog events without changing source dates', () => {
        const { fixture, store, root } = setup();
        store.entries.set([{ ...event, id: 'undated', eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: null, endDate: null }, { id: 'undated', classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }]);
        const component = fixture.componentInstance;
        component.now.set(new Date(2026, 9, 29, 12).getTime()); component.setCalendarSpan(0); component.month.set(new Date(2026, 9, 1));
        component.setBalance(true); component.backlogOpen.set(true); fixture.detectChanges();
        expect(root.querySelector('.event-backlog')?.textContent).toContain('A valid deadline');
        component.setPinDraft(store.entries()[0], '2026-10-30'); component.pinEvent(store.entries()[0]); fixture.detectChanges();
        expect(component.plannedDate(store.entries()[0])).toBe('2026-10-30');
        expect(component.backlog()).toHaveLength(0);
        expect(store.entries()[0].eventDefinition?.schedule.startDate).toBeNull();
        expect(store.save).not.toHaveBeenCalled();
        component.rebalance(); fixture.detectChanges();
        expect(component.plannedDate(store.entries()[0])).toBe('2026-10-30');
        component.backlogOpen.set(false); component.selectedDay.set('2026-10-30'); fixture.detectChanges();
        expect(root.querySelector('.event-day-dialog')?.textContent).toContain('Snowball Fight');
        expect(localStorage.getItem('gg-event-schedule-v1:guest')).toContain('2026-10-30');
        component.setDailyLimit(0); expect(component.error()).toContain('Daily limit');
        component.setDailyLimit(2); component.compact.set(true); fixture.detectChanges();
        expect(root.querySelector('.events-tracker')?.classList.contains('compact-calendar')).toBe(true);
        component.unpin(store.entries()[0]); fixture.detectChanges();
        expect(component.backlog()).toHaveLength(1);
    });
});

describe('Event calendar dates', () => {
    it('uses Monday weeks, calendar month/year boundaries and inclusive date-only event ends', () => {
        const now = new Date(2026, 10, 17, 12);
        expect(eventRange('all', now)).toBeNull();
        expect(eventRange('today', now)).toEqual({ start: new Date(2026, 10, 17), end: new Date(2026, 10, 18) });
        expect(eventRange('week', now)).toEqual({ start: new Date(2026, 10, 16), end: new Date(2026, 10, 23) });
        expect(eventRange('next-7-days', now)).toEqual({ start: new Date(2026, 10, 17), end: new Date(2026, 10, 24) });
        expect(eventRange('month', now)).toEqual({ start: new Date(2026, 10, 1), end: new Date(2026, 11, 1) });
        expect(eventRange('next-month', new Date(2026, 11, 31))).toEqual({ start: new Date(2027, 0, 1), end: new Date(2027, 1, 1) });
        expect(eventRange('year', now)).toEqual({ start: new Date(2026, 0, 1), end: new Date(2027, 0, 1) });
        expect(eventRange('month', new Date(2028, 1, 29))).toEqual({ start: new Date(2028, 1, 1), end: new Date(2028, 2, 1) });
        const from = new Date(2026, 10, 1), until = new Date(2026, 11, 1);
        expect(occursBetween({ ...event, eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: '2026-10-29', endDate: '2026-11-01' }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }, from, until)).toBe(true);
        expect(occursBetween({ ...event, eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: '2026-12-01', endDate: '2026-12-02' }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }, from, until)).toBe(false);
        expect(occursBetween({ ...event, eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: null, endDate: null }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }, from, until)).toBe(false);
        expect(occursBetween({ ...event, eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: '2026-12-01', endDate: '2026-11-01' }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }, from, until)).toBe(false);
        expect(occursBetween({ ...event, eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: null, endDate: '2026-11-01T00:00:00Z' }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }, new Date('2026-11-01T00:00:00Z'), new Date('2026-11-02T00:00:00Z'))).toBe(false);
    });
    it('classifies exact expiration boundaries without treating unknown dates as active', () => {
        const now = new Date(2026, 9, 29, 12).getTime();
        expect(eventStatus({ eventDefinition: eventFixture('Festival', { startDate: '2026-10-29', endDate: '2026-10-29' }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }, now)).toBe('Active');
        expect(eventStatus({ eventDefinition: eventFixture('Festival', { endDate: '2026-10-29' }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }, new Date(2026, 9, 30).getTime())).toBe('Ended');
        expect(eventStatus({ eventDefinition: eventFixture('Festival', { startDate: '2026-10-30' }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }, now)).toBe('Upcoming');
        expect(eventStatus({}, now)).toBe('Undated');
        expect(eventStatus({ eventDefinition: eventFixture('Festival', { recurrence: 'none' as EventRecurrence }, { classification: { type: 'activity' as EventType, availability: 'permanent' as EventAvailability } }) }, now)).toBe('Active');
        expect(eventStatus({ eventDefinition: eventFixture('Festival', { startDate: '2026-02-30' }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }, now)).toBe('Undated');
        expect(eventStatus({ eventDefinition: eventFixture('Festival', { startDate: '2026-11-02', endDate: '2026-10-29' }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }, now)).toBe('Undated');
        const end = '2026-10-29T12:00:00Z';
        expect(eventStatus({ eventDefinition: eventFixture('Festival', { endDate: end || null }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }, Date.parse(end))).toBe('Ended');
    });
    it('includes end dates, crosses month boundaries, and rejects invalid dates', () => {
        expect(occursOn(event, new Date(2026, 9, 28))).toBe(false);
        expect(occursOn(event, new Date(2026, 9, 29))).toBe(true);
        expect(occursOn(event, new Date(2026, 10, 2))).toBe(true);
        expect(occursOn(event, new Date(2026, 10, 3))).toBe(false);
        expect(eventDate('2026-02-30')).toBeNull();
        expect(eventDate('Indefinite')).toBeNull();
        expect(occursOn({ ...event, eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: null, endDate: null }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) }, new Date(2026, 9, 29))).toBe(false);
        expect(monthDays(new Date(2026, 1, 1))).toHaveLength(42);
        expect(monthDays(new Date(2026, 1, 1))[0].getDay()).toBe(1);
    });
    it('ends date-only events at 23:59 and distinguishes upcoming and ended events', () => {
        const oneDay = { ...event, eventDefinition: eventFixture(event.name, { ...event.eventDefinition?.schedule, startDate: '2026-10-29', endDate: '2026-10-29' }, { classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } }) };
        expect(eventTiming(oneDay, new Date(2026, 9, 29, 12).getTime())).toEqual({ label: 'Ends in 11h 59m', urgent: true });
        expect(eventTiming(oneDay, new Date(2026, 9, 28).getTime()).label).toContain('Starts in');
        expect(eventTiming(oneDay, new Date(2026, 9, 30).getTime()).label).toBe('Ended');
    });
});

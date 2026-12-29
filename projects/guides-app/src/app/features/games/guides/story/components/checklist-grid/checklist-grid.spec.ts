import { signal } from '@angular/core';
import { WorkspaceStore } from '../../../../../../core/state/workspace.store';
import { PatchOverviewTemplate } from '../templates/patch-overview/patch-overview';
import { TestBed } from '@angular/core/testing';
import { storyChecklistFixture } from '@common/testing/story-checklist-fixture';
import { ChecklistGrid } from './checklist-grid';
import { ChecklistEditor } from './checklist-editor';
import { StoryContentList } from '../content-list/story-content-list';

describe('Checklist Grid sub-template', () => {
    beforeEach(() => TestBed.overrideComponent(ChecklistGrid, { set: { styles: [], styleUrl: globalThis.undefined, styleUrls: [] } }));
    function setup() {
        const data=storyChecklistFixture();
        const fixture=TestBed.createComponent(ChecklistGrid);
        fixture.componentRef.setInput('parent',data.row);fixture.componentRef.setInput('entry',data.entry);fixture.detectChanges();
        return {...data,fixture,component:fixture.componentInstance,root:fixture.nativeElement as HTMLElement};
    }
    it('renders the Earth Shrine development fixture in order, with optional notes and a missable label', () => {
        const {root,component,checklist}=setup();
        expect([...root.querySelectorAll('.checklist-copy > label')].map(node=>node.textContent?.trim())).toEqual(checklist.entries.map(item=>item.title));
        expect(root.querySelectorAll('.checklist-copy > p')).toHaveLength(3);
        expect(root.querySelectorAll('.checklist-missable')).toHaveLength(1);
        expect(root.querySelector('.checklist-missable')?.getAttribute('aria-label')).toContain('Missable');
        expect(component.progress(checklist)).toEqual({total:9,completed:0,remaining:9,percent:0});
    });
    it('emits an existing row-progress projection and updates counts without recreating other sections', () => {
        const {root,fixture,component,entry,row,checklist}=setup();
        row.checklists!.push({...checklist,id:'hidden-items',title:'Hidden Items',entries:[{id:'hidden-0',title:'Elixir'}]});fixture.componentRef.setInput('parent',{...row});fixture.detectChanges();
        const second=root.querySelectorAll('section')[1];
        const emitted=vi.fn();component.toggled.subscribe(emitted);
        root.querySelector<HTMLInputElement>('input')!.click();
        expect(emitted).toHaveBeenCalledWith(expect.objectContaining({id:'chest-0',content:'Potion'}));
        expect(entry.storyRowCompletion).toBeUndefined();
        fixture.componentRef.setInput('entry',{...entry,storyRowCompletion:{'chest-0':true}});fixture.detectChanges();
        expect(root.querySelector('.checklist-count')?.textContent).toContain('1 / 9');
        expect(root.querySelector('.checklist-meter')?.getAttribute('aria-valuenow')).toBe('11');
        expect(root.querySelectorAll('section')[1]).toBe(second);
        expect(root.querySelector<HTMLInputElement>('input')!.checked).toBe(true);
        fixture.componentRef.setInput('entry',{...entry,id:'another-user'});fixture.detectChanges();
        expect(root.querySelector<HTMLInputElement>('input')!.checked).toBe(false);
    });
    it('collapses independently and honors optional presentation, empty and disabled states', () => {
        const {root,fixture,component,checklist,row}=setup();
        const emitted=vi.fn();component.toggled.subscribe(emitted);
        root.querySelector<HTMLButtonElement>('.checklist-heading')!.click();fixture.detectChanges();
        expect(root.querySelector('.checklist-content')?.classList.contains('collapsed')).toBe(true);
        expect(root.querySelector('.checklist-content')?.hasAttribute('inert')).toBe(true);
        expect(root.querySelector('.checklist-content')?.getAttribute('aria-hidden')).toBe('true');
        expect(emitted).not.toHaveBeenCalled();
        checklist.collapsible=false;checklist.showCount=false;checklist.showPercentage=false;checklist.columns=1;fixture.componentRef.setInput('parent',{...row});fixture.detectChanges();
        expect(root.querySelector('button')).toBeNull();
        expect(root.querySelector('.checklist-content')?.classList.contains('collapsed')).toBe(false);
        expect(root.querySelector('.checklist-content')?.hasAttribute('inert')).toBe(false);
        expect(root.querySelector('.columns-one')).not.toBeNull();
        expect(root.querySelector('.checklist-count')?.textContent?.trim()).toBe('');
        fixture.componentRef.setInput('disabled',true);fixture.detectChanges();
        expect(root.querySelector<HTMLInputElement>('input')!.disabled).toBe(true);
        checklist.entries=[];fixture.componentRef.setInput('parent',{...row});fixture.detectChanges();expect(root.querySelector('section')).toBeNull();
        expect(component.progress(checklist).percent).toBe(0);
    });
    it('shows safe references without changing completion and suppresses unsafe URLs', () => {
        const {root,fixture,component,checklist,row}=setup();
        checklist.entries[0].referenceUrl='https://example.com/guide';checklist.entries[1].referenceUrl='javascript' + ':alert(1)';fixture.componentRef.setInput('parent',{...row});fixture.detectChanges();
        const emitted=vi.fn();component.toggled.subscribe(emitted);
        const reference=root.querySelector<HTMLAnchorElement>('a')!;
        reference.addEventListener('click',event=>event.preventDefault());reference.click();
        expect(reference.target).toBe('_blank');expect(reference.rel).toContain('noopener');
        expect(root.querySelectorAll('a')).toHaveLength(1);expect(emitted).not.toHaveBeenCalled();
    });
    it('renders through every existing content template while keeping completed parents with incomplete checklists visible', () => {
        for (const category of ['main-story','side-stories','world-quests','lore','patch-overview','character-information','events','endgame-activity']) {
            const {entry,data}=storyChecklistFixture();
            const fixture=TestBed.createComponent(StoryContentList);
            fixture.componentRef.setInput('entry',{...entry,category,storyContent:data,storyRowCompletion:{'earth-shrine':true}});
            fixture.componentRef.setInput('data',data);fixture.componentRef.setInput('incompleteOnly',true);fixture.detectChanges();
            expect((fixture.nativeElement as HTMLElement).querySelectorAll('.checklist-entry')).toHaveLength(9);
            expect((fixture.nativeElement as HTMLElement).querySelector('gg-checklist-editor')).toBeNull();
            fixture.destroy();
        }
    });
    it('renders checklists attached to tracked group and route headers without dropping row checklists', () => {
        const {entry,data,row,checklist}=storyChecklistFixture();
        row.groupId='mission';
        data.groups=[{id:'mission',title:'Mission',trackHeaderCompletion:true,routesEnabled:true,
            headerTask:{id:'mission-header',content:'Mission',contentType:'',patch:'',notes:'',checklists:[{...checklist,id:'group-list',entries:[{id:'group-child',title:'Group objective'}]}]},
            routes:[{id:'route-a',title:'Route A',objectiveIds:[row.id],trackHeaderCompletion:true,
                headerTask:{id:'route-header',content:'Route A',contentType:'',patch:'',notes:'',checklists:[{...checklist,id:'route-list',entries:[{id:'route-child',title:'Route objective'}]}]}}]}];
        const fixture=TestBed.createComponent(StoryContentList);
        fixture.componentRef.setInput('entry',entry);fixture.componentRef.setInput('data',data);fixture.detectChanges();
        expect((fixture.nativeElement as HTMLElement).querySelectorAll('.checklist-entry')).toHaveLength(11);
    });

    it('displays populated checklists on headers with no regular content rows', () => {
        for (const tracked of [true,false]) {
            const {entry,data,row}=storyChecklistFixture();
            data.rows=[];
            data.groups=[{id:'earth-shrine-group',title:'Earth Shrine',...(tracked ? {trackHeaderCompletion:true,headerTask:row} : {mainQuest:row})}];
            const fixture=TestBed.createComponent(StoryContentList);
            fixture.componentRef.setInput('entry',entry);fixture.componentRef.setInput('data',data);fixture.detectChanges();
            const root=fixture.nativeElement as HTMLElement;
            expect(fixture.componentInstance.headerOnly('earth-shrine-group')).toBe(false);
            expect(root.querySelectorAll('.checklist-entry')).toHaveLength(9);
            expect(root.textContent).not.toContain('No content in this section yet.');
            expect(root.querySelector<HTMLButtonElement>('header button[aria-controls]')).not.toBeNull();
            fixture.destroy();
        }
    });

    it('preserves checklist and input nodes through busy and immutable completion updates without disabled-state dimming', () => {
        const {fixture,root,component,entry,row}=setup();
        const section=root.querySelector('section');
        const body=root.querySelector('.checklist-content');
        const inputs=[...root.querySelectorAll<HTMLInputElement>('input')];
        const toggled=vi.fn();component.toggled.subscribe(toggled);
        for (const busy of [true,false]) {
            fixture.componentRef.setInput('busy',busy);
            fixture.componentRef.setInput('entry',{...entry,storyRowCompletion:{'chest-0':true}});
            fixture.componentRef.setInput('parent',structuredClone(row));fixture.detectChanges();
            expect(root.querySelector('section')).toBe(section);
            expect(root.querySelector('.checklist-content')).toBe(body);
            for (const [index,input] of inputs.entries()) {
                expect(root.querySelectorAll('input')[index]).toBe(input);
                expect(input.disabled).toBe(busy);
                expect(input.getAttribute('aria-busy')).toBe(busy?'true':null);
            }
        }
        expect(inputs[0].checked).toBe(true);
        expect(root.querySelector('.checklist-count')?.textContent).toContain('1 / 9');
        expect(toggled).not.toHaveBeenCalled();
        fixture.componentRef.setInput('busy',true);fixture.componentRef.setInput('disabled',true);fixture.detectChanges();
        expect(inputs[0].hasAttribute('aria-busy')).toBe(false);
    });

    it.each([true,false])('keeps header checklists mounted during a delayed save and restores only the clicked item on failure (saved=%s)', async saved => {
        const saving=signal(false);
        let release!:()=>void;
        const request=new Promise<void>(resolve=>{release=resolve;});
        const save=vi.fn(async()=>{saving.set(true);await request;saving.set(false);return saved;});
        TestBed.configureTestingModule({providers:[{provide:WorkspaceStore,useValue:{save,saving,loading:()=>false,error:()=> 'Save failed'}}]});
        const {entry,data,row,checklist}=storyChecklistFixture();
        row.checklists!.push({...checklist,id:'second-list',title:'Hidden Items',entries:[{id:'hidden-item',title:'Elixir'}]});
        data.rows=[];data.groups=[{id:'earth-shrine-group',title:'Earth Shrine',trackHeaderCompletion:true,headerTask:row}];
        const fixture=TestBed.createComponent(PatchOverviewTemplate);
        fixture.componentRef.setInput('entry',entry);fixture.detectChanges();
        const root=fixture.nativeElement as HTMLElement;
        const sections=[...root.querySelectorAll('.checklist-section')];
        const inputs=[...root.querySelectorAll<HTMLInputElement>('.checklist-entry input')];
        const otherHeading=sections[1].querySelector<HTMLButtonElement>('.checklist-heading')!;
        otherHeading.click();fixture.detectChanges();
        const otherBody=sections[1].querySelector('.checklist-content')!;
        inputs[0].click();fixture.detectChanges();
        expect(inputs[0].checked).toBe(true);
        expect(inputs.every(input=>input.disabled&&input.getAttribute('aria-busy')==='true')).toBe(true);
        expect([...root.querySelectorAll('.checklist-section')]).toEqual(sections);
        expect(otherBody.classList.contains('collapsed')).toBe(true);
        if(saved){fixture.componentRef.setInput('entry',{...structuredClone(entry),storyRowCompletion:{'chest-0':true}});}
        release();await save.mock.results[0].value;await fixture.whenStable();fixture.detectChanges();
        expect(save).toHaveBeenCalledTimes(1);
        expect(inputs[0].checked).toBe(saved);
        expect(inputs[1].checked).toBe(false);
        expect(inputs.every(input=>!input.disabled&&!input.hasAttribute('aria-busy'))).toBe(true);
        expect([...root.querySelectorAll('.checklist-entry input')]).toEqual(inputs);
        expect([...root.querySelectorAll('.checklist-section')]).toEqual(sections);
        expect(sections[1].querySelector('.checklist-content')).toBe(otherBody);
        expect(otherBody.classList.contains('collapsed')).toBe(true);
        expect(fixture.componentInstance.completionError()).toBe(saved?'':'Save failed');
    });

});

describe('Checklist Grid editor', () => {
    function setup() {
        const data=storyChecklistFixture();const fixture=TestBed.createComponent(ChecklistEditor);
        fixture.componentRef.setInput('row',data.row);fixture.detectChanges();
        return {...data,fixture,component:fixture.componentInstance,root:fixture.nativeElement as HTMLElement};
    }
    it('creates configurable sections and keeps cancelled edits out of the shared draft', () => {
        const {component,row}=setup();
        component.editSection();component.sectionDraft()!.title='Hidden Items';component.saveSection();
        expect(row.checklists).toHaveLength(2);
        expect(row.checklists![1]).toMatchObject({columns:3,collapsible:true,showCount:true,showPercentage:true,includeInParentProgress:false});
        component.editSection(row.checklists![1]);component.sectionDraft()!.title='Cancelled';component.close();
        expect(row.checklists![1].title).toBe('Hidden Items');
        component.moveSection(1,-1);expect(row.checklists![0].title).toBe('Hidden Items');
    });
    it('bulk-adds duplicate titles, retains IDs on reorder and creates fresh IDs on duplication', () => {
        const {component,checklist}=setup();
        component.openBulk(checklist);component.bulk.set(' Potion \n\nPotion\n Ether ');component.saveBulk();
        expect(checklist.entries).toHaveLength(12);expect(checklist.entries.slice(-3).map(item=>item.title)).toEqual(['Potion','Potion','Ether']);
        const original=checklist.entries[7];component.duplicate(checklist,original);
        const duplicate=checklist.entries[8];expect(duplicate.id).not.toBe(original.id);
        expect(duplicate).toMatchObject({title:original.title,notes:original.notes,missable:true});
        component.moveItem(checklist,8,-1);expect(checklist.entries[7].id).toBe(duplicate.id);
    });
    it('validates links and resets entry-specific fields for Save and Add Another', async () => {
        const {component,checklist,fixture,root}=setup();
        component.editItem(checklist);component.itemDraft()!.title='New';component.itemDraft()!.referenceUrl='javascript' + ':alert(1)';component.saveItem();
        expect(component.error()).toContain('HTTP');expect(checklist.entries).toHaveLength(9);
        component.itemDraft()!.referenceUrl='https://example.com';component.itemDraft()!.missable=true;fixture.detectChanges();
        component.saveItem(true);fixture.detectChanges();await fixture.whenStable();
        expect(checklist.entries).toHaveLength(10);expect(component.itemDraft()).toEqual(expect.objectContaining({title:''}));
        expect(component.itemDraft()!.missable).toBeUndefined();expect(component.itemDraft()!.referenceUrl).toBeUndefined();
        expect(document.activeElement).toBe(root.querySelector('[data-checklist-title]'));
    });
    it('keeps entries until deletion is confirmed and keeps empty sections editable', () => {
        const {component,checklist,row,fixture,root}=setup();
        component.confirmDelete(checklist,checklist.entries[0]);component.close();expect(checklist.entries).toHaveLength(9);
        component.confirmDelete(checklist,checklist.entries[0]);component.deleteSelected();expect(checklist.entries).toHaveLength(8);
        checklist.entries=[];fixture.detectChanges();expect(root.textContent).toContain('Add the first entry');
        component.confirmDelete(checklist);component.deleteSelected();expect(row.checklists).toHaveLength(0);
    });
    it('handles Enter inside the checklist dialog without submitting the outer story form', () => {
        const {component,checklist,fixture,root}=setup();
        component.editItem(checklist);component.itemDraft()!.title='Keyboard entry';fixture.detectChanges();
        const event=new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true});
        root.querySelector<HTMLInputElement>('[data-checklist-title]')!.dispatchEvent(event);
        expect(event.defaultPrevented).toBe(true);
        expect(checklist.entries.at(-1)?.title).toBe('Keyboard entry');
        expect(component.mode()).toBeNull();
    });

});

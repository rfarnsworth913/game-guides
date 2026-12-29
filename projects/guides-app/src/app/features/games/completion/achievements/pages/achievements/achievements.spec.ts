import {TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {ImageSelector} from '../../../../../../shared/components/image-selector/image-selector';
import {AchievementType} from '@lib/enums/achievements.enum';
import {signal} from '@angular/core';
import {Achievements} from './achievements';
import {WorkspaceStore} from '../../../../../../core/state/workspace.store';
import type {Entry} from '@lib/types/workspace.type';

const base:Entry={id:'category',game:'genshin',kind:'achievement-category',name:'Milestones',notes:'',category:'',rarity:1,members:[],requirements:[],order:0,day:'',completed:false,quantity:0,target:0,
    achievementCategory:{id:'category',name:'Milestones',icon:'',url:'',description:'',rewards:[{name:'Gems',amount:10}]}};
const achievement:Entry={...base,id:'achievement',kind:'achievements',name:'Secret path',category:base.id,achievementCategory:globalThis.undefined,
    achievement:{id:'achievement',name:'Secret path',description:'A hidden location',url:'https://example.com/quest',requirements:['Find the entrance','Open the door'],hidden:true,type:AchievementType.Exploration,version:'1.6',rewards:[{name:'Gems',amount:5}]}};
function setup(editor=false){
    const entries=signal([structuredClone(base),structuredClone(achievement)]);
    const save=vi.fn().mockResolvedValue(true);
    TestBed.configureTestingModule({providers:[{provide:WorkspaceStore,useValue:{entries,canEdit:()=>editor,save}}]});
    const fixture=TestBed.createComponent(Achievements);fixture.componentRef.setInput('game','genshin');fixture.detectChanges();
    return {fixture,entries,save,component:fixture.componentInstance,root:fixture.nativeElement as HTMLElement};
}
describe('Achievement definitions',()=>{
    it('hides secret details and search matches until personal completion',()=>{
        const {fixture,entries,component,root}=setup();
        expect(root.textContent).toContain('Hidden achievement');
        expect(root.textContent).not.toContain('A hidden location');expect(root.querySelector('a[href="https://example.com/quest"]')).toBeNull();
        component.setSearch('Secret path');fixture.detectChanges();expect(root.textContent).toContain('No matching achievements');
        entries.update(items=>items.map(item=>item.id===achievement.id?{...item,completed:true}:item));fixture.detectChanges();
        expect(root.textContent).toContain('Secret path');expect(root.textContent).toContain('A hidden location');expect(root.textContent).toContain('5 \u00d7 Gems');
    });
    it('edits typed definitions including requirements and structured rewards without persisting notes',async()=>{
        const {component,save}=setup(true);component.open(base,achievement);
        component.editorDefinition!.name='Changed'; component.setRequirements('First\nSecond');component.addReward();
        component.editorDefinition!.rewards!.at(-1)!.name='Coins';
        await component.save();
        const saved=save.mock.calls[0][0] as Entry;
        expect(saved.name).toBe('Changed');expect(saved.achievement?.requirements).toEqual(['First','Second']);
        expect(saved.achievement?.version).toBe('1.6');expect(saved.notes).toBe('');expect(saved).not.toHaveProperty('rewardIcon');
        expect(saved.achievement?.rewards).toEqual([{name:'Gems',amount:5},{name:'Coins'}]);
    });
    it('rejects invalid definitions before upload or saving',async()=>{
        const {component,save}=setup(true);component.open(base,achievement);component.editorAchievement!.url='javascript'+':alert(1)';
        await component.save();expect(save).not.toHaveBeenCalled();expect(component.error).toContain('HTTP/HTTPS');
    });
    it('edits individual requirements locally and keeps advanced fields collapsed',async()=>{
        const {component,fixture,root,save}=setup(true);
        root.querySelector<HTMLButtonElement>('[aria-label="Edit Secret path"]')!.click();await fixture.whenStable();fixture.detectChanges();
        expect(root.querySelector('.editor-advanced')?.hasAttribute('open')).toBe(false);
        expect(root.querySelectorAll('.editor-requirement-row')).toHaveLength(2);
        root.querySelector<HTMLButtonElement>('.editor-section-heading button')!.click();await fixture.whenStable();fixture.detectChanges();
        const input=root.querySelectorAll<HTMLInputElement>('.editor-requirement-row input')[2];
        input.value='Defeat the guardian';input.dispatchEvent(new Event('input'));fixture.detectChanges();
        root.querySelector<HTMLButtonElement>('[aria-label="Remove requirement 1"]')!.click();await fixture.whenStable();fixture.detectChanges();
        expect(component.editorAchievement?.requirements).toEqual(['Open the door','Defeat the guardian']);
        expect(achievement.achievement?.requirements).toEqual(['Find the entrance','Open the door']);
        expect(save).not.toHaveBeenCalled();
        await component.save();
        expect((save.mock.calls[0][0] as Entry).achievement?.requirements).toEqual(['Open the door','Defeat the guardian']);
    });
    it('blocks invalid reward amounts in the form and shows save failures without closing',async()=>{
        const {component,fixture,root,save}=setup(true);
        root.querySelector<HTMLButtonElement>('[aria-label="Edit Secret path"]')!.click();await fixture.whenStable();fixture.detectChanges();
        const input=root.querySelector<HTMLInputElement>('.editor-reward-row input[type="number"]')!;
        input.value='-1';input.dispatchEvent(new Event('input'));fixture.detectChanges();await fixture.whenStable();
        expect(root.querySelector<HTMLButtonElement>('.achievement-editor button[type="submit"]')?.disabled).toBe(true);
        input.value='5';input.dispatchEvent(new Event('input'));fixture.detectChanges();await fixture.whenStable();
        expect(root.querySelector<HTMLButtonElement>('.achievement-editor button[type="submit"]')?.disabled).toBe(false);
        save.mockResolvedValueOnce(false);
        await component.save();fixture.changeDetectorRef.markForCheck();fixture.detectChanges();
        expect(component.editor).not.toBeNull();expect(component.saving).toBe(false);
        expect(root.querySelector('[role="alert"]')?.textContent).toContain('Could not save changes');
    });
    it('selects a separate icon for each reward and saves it with the reward definition',async()=>{
        const {component,fixture,root,save}=setup(true);
        root.querySelector<HTMLButtonElement>('[aria-label="Edit Secret path"]')!.click();await fixture.whenStable();fixture.detectChanges();
        const selector=fixture.debugElement.query(By.directive(ImageSelector)).componentInstance as ImageSelector;
        expect(selector.preset()).toBe('attribute-icon');expect(selector.game()).toBe('genshin');
        selector.value.set('/api/games/genshin/images/primogem.webp');
        expect(component.editorDefinition?.rewards?.[0].icon).toBe('/api/games/genshin/images/primogem.webp');
        expect(achievement.achievement?.rewards?.[0].icon).toBeUndefined();
        await component.save();
        expect((save.mock.calls[0][0] as Entry).achievement?.rewards?.[0])
            .toEqual({name:'Gems',amount:5,icon:'/api/games/genshin/images/primogem.webp'});
    });
    it('keeps completion personal and preserves a completion change made while the editor was open',async()=>{
        const {component,fixture,root,entries,save}=setup(true);
        root.querySelector<HTMLButtonElement>('[aria-label="Edit Secret path"]')!.click();await fixture.whenStable();fixture.detectChanges();
        expect(root.querySelector('.achievement-editor input[name="completed"]')).toBeNull();
        expect(root.querySelectorAll('.achievement-editor input[type="checkbox"]')).toHaveLength(1);
        entries.update(items=>items.map(item=>item.id===achievement.id?{...item,completed:true}:item));
        await component.save();
        const saved=save.mock.calls[0][0] as Entry;
        expect(saved.completed).toBe(true);expect(saved.achievement).not.toHaveProperty('completed');
    });
});


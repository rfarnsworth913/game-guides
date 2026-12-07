import {TestBed} from '@angular/core/testing';
import {AchievementType} from '@lib/enums/achievements.enum';
import {signal} from '@angular/core';
import {Achievements} from './achievements';
import {WorkspaceStore} from '../../../../../core/state/workspace.store';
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
});


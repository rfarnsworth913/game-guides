import { GameFeature, GameVisibility } from '@lib/enums/games.enum';
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { WorkspaceSidebar } from './workspace-sidebar';
import { WorkspaceStore } from '../../../../core/state/workspace.store';
import { AuthStore } from '../../../../core/auth/auth.store';
import { GameNavigationPreferences } from '../../../../core/state/game-navigation-preferences';
import { defaultGameOverview } from '@common/workspace/game-overview';
@Component({selector:'gg-library-test-target',template:''}) class Target {}
describe('Scalable game navigation',()=>{
 beforeEach(()=>{const values=new Map<string,string>();vi.stubGlobal('localStorage',{getItem:(key:string)=>values.get(key)??null,setItem:(key:string,value:string)=>values.set(key,value)});});
 afterEach(()=>vi.unstubAllGlobals());
 async function setup(active:string|null=null,url='/library') {
    const games=['genshin','hsr','endfield'].map(defaultGameOverview);
    TestBed.configureTestingModule({providers:[provideRouter([{path:'**',component:Target}]),{provide:AuthStore,useValue:null},{provide:WorkspaceStore,useValue:{games:signal(games),entries:signal([]),canEdit:signal(false),initialized:signal(true),loading:signal(false)}}]});
    const router=TestBed.inject(Router);await router.navigateByUrl(active?`/games/${active}/story`:url);
    const fixture=TestBed.createComponent(WorkspaceSidebar);fixture.componentRef.setInput('catalog',games);fixture.componentRef.setInput('activeGameId',active);fixture.detectChanges();await fixture.whenStable();
    return {fixture,component:fixture.componentInstance,root:fixture.nativeElement as HTMLElement,router,prefs:TestBed.inject(GameNavigationPreferences)};
 }
 it('does not render the full catalog and keeps library organization separate from selected-game navigation',async()=>{
    const {fixture,root,prefs}=await setup();
    expect(root.querySelector('.game-list')).toBeNull();expect(root.querySelectorAll('.compact-games a')).toHaveLength(0);
    prefs.togglePin('genshin');prefs.remember('hsr','story');fixture.detectChanges();await fixture.whenStable();
    expect(root.querySelector('[aria-label="Pinned games"]')?.textContent).toContain('Genshin');expect(root.querySelector('[aria-label="Recent games"]')?.textContent).toContain('Honkai');
    fixture.componentRef.setInput('activeGameId','genshin');fixture.detectChanges();
    expect(root.querySelector('a[href="/games/genshin/story"]')).not.toBeNull();expect(root.querySelector('[aria-label="Pinned games"]')).toBeNull();
 });
 it('pins and favorites are independent, recent entries exclude pins and reordering changes only personal state',async()=>{
    const {fixture,component,prefs,root}=await setup();prefs.toggleFavorite('genshin');prefs.togglePin('hsr');prefs.togglePin('endfield');prefs.remember('hsr');fixture.detectChanges();
    expect(prefs.pinnedGameIds()).toEqual(['hsr','endfield']);expect(prefs.favoriteGameIds()).toEqual(['genshin']);expect(root.querySelector('[aria-label="Recent games"]')).toBeNull();
    component.dragging='endfield';component.drop('hsr');expect(prefs.pinnedGameIds()).toEqual(['endfield','hsr']);
    expect(component.catalog()[0].gameId).toBe('genshin');
 });
 it.each(['/dashboard','/events'])('shows workspace links and personal game shortcuts on %s',async(url)=>{
    const {fixture,root,prefs}=await setup(null,url);
    prefs.togglePin('genshin');prefs.remember('hsr','story');fixture.detectChanges();await fixture.whenStable();
    expect(root.querySelector('a[href="/dashboard"]')).not.toBeNull();
    expect(root.querySelector('a[href="/events"]')).not.toBeNull();
    expect(root.querySelector('a[href="/library"] .count')?.textContent).toBe('3');
    expect(root.querySelector('a[href="'+url+'"].active')).not.toBeNull();
    expect(root.querySelector('[aria-label="Pinned games"]')?.textContent).toContain('Genshin');
    expect(root.querySelector('[aria-label="Recent games"]')?.textContent).toContain('Honkai');
    expect(root.querySelectorAll('.section-toggle svg')).toHaveLength(2);
    expect(root.querySelector('a[href="/library/favorites"]')).toBeNull();
    root.querySelector<HTMLButtonElement>('[aria-controls=sidebar-pinned-games]')!.click();fixture.detectChanges();
    expect(root.querySelector('[aria-label="Pinned games"]')).toBeNull();
    expect(prefs.library().preferences.collapsedSections.pinnedGames).toBe(true);
 });
 it('uses the shared feature registry and hides disabled/editor-only features from players',async()=>{
    const {fixture,component,root}=await setup('genshin');
    const game={...defaultGameOverview('genshin'),features:{story:{feature:GameFeature.Story as const,visibility:GameVisibility.Editors as const},characters:{feature:GameFeature.Characters as const,visibility:GameVisibility.Public as const}}};
    fixture.componentRef.setInput('catalog',[game]);fixture.detectChanges();
    expect(root.querySelector('a[href="/games/genshin/story"]')).toBeNull();expect(root.querySelector('a[href="/games/genshin/characters"]')).not.toBeNull();expect(component.workspaceGroups()).toHaveLength(1);
    expect(root.querySelectorAll('.feature-heading')).toHaveLength(1);
 });
 it('links maps once and reserves management for editors',async()=>{
    const {fixture,component,root}=await setup('genshin');
    const row={id:'map',content:'Interactive Map',contentUrl:'https://example.org/map',contentType:'Link',patch:'',notes:''};
    component.navigation.store.entries.set([{id:'story',game:'genshin',kind:'story',storyContent:{rows:[row,row]}} as import('@lib/types/workspace.type').Entry]);
    fixture.detectChanges();
    expect(root.querySelectorAll('a[href="https://example.org/map"]')).toHaveLength(1);
    fixture.componentRef.setInput('canManage',true);
    fixture.detectChanges();
    expect(root.querySelector('.configuration-action')).not.toBeNull();
    expect(root.querySelector('a[href="/content-review"]')).not.toBeNull();
 });
 it('shows only populated game groups in registry order',async()=>{
    const {fixture,root}=await setup('genshin');
    const destinations=()=>Array.from(root.querySelectorAll('.game-navigation a')).map(link=>link.getAttribute('href')?.split('/').pop());
    expect(destinations()).toEqual(['dashboard','events','story','characters','inventory','teams','plans','farming','achievements']);
    expect(Array.from(root.querySelectorAll('.feature-heading'), heading=>heading.textContent)).toEqual(['Activities','Guides','Collection','Progression','Completion']);
    expect(root.querySelector('.configuration-action')).toBeNull();
    expect(root.querySelector('a[href="/content-review"]')).toBeNull();
    fixture.componentRef.setInput('catalog',[{...defaultGameOverview('genshin'),features:{}}]);fixture.detectChanges();
    expect(destinations()).toEqual(['dashboard']);expect(root.querySelector('.feature-heading')).toBeNull();
 });
 it('switches to the current feature when supported, falls back to the previous accessible feature, and retains the route on cancellation',async()=>{
    const {component,router,prefs}=await setup('genshin');
    const spy=vi.spyOn(router,'navigateByUrl').mockResolvedValue(true);await component.navigation.select('hsr');expect(spy).toHaveBeenCalledWith('/games/hsr/story');
    component.navigation.store.games.set([{...defaultGameOverview('hsr'),features:{events:{feature:GameFeature.Events,visibility:GameVisibility.Public}}}]);
    prefs.remember('hsr','events');await component.navigation.select('hsr');expect(spy).toHaveBeenLastCalledWith('/games/hsr/events');
    spy.mockResolvedValue(false);component.navigation.open();await component.navigation.select('hsr');expect(component.navigation.opened()).toBe(true);expect(component.navigation.error()).toContain('cancelled');
 });
});

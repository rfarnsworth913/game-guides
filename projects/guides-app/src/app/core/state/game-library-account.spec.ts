import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AuthStore } from '../auth/auth.store';
import { GameNavigationPreferences } from './game-navigation-preferences';
import { emptyGameLibrary } from '@common/workspace/game-library';
import type { UserGameLibrary } from '@lib/types';
describe('Personal game library synchronization',()=>{
 beforeEach(()=>vi.stubGlobal('localStorage',{getItem:()=>null,setItem:vi.fn()}));afterEach(()=>vi.unstubAllGlobals());
 it('clears a pending account load on logout and ignores its late response',async()=>{
    const user=signal<{id:string}|null>({id:'alice'});
    let finish:(response:Response)=>void=()=>{};
    const request=vi.fn(()=>new Promise<Response>(resolve=>{finish=resolve;}));
    TestBed.configureTestingModule({providers:[{provide:AuthStore,useValue:{user,request}}]});
    const library=TestBed.inject(GameNavigationPreferences);TestBed.tick();
    expect(library.loading()).toBe(true);
    user.set(null);TestBed.tick();expect(library.loading()).toBe(false);
    const stale=emptyGameLibrary();stale.games.push({gameId:'hsr',isFavorite:true,isPinned:false});
    finish(new Response(JSON.stringify(stale)));
    await vi.waitFor(()=>expect(library.loading()).toBe(false));
    expect(library.favoriteGameIds()).toEqual([]);
 });
 async function setup(){
    const user=signal<{id:string}|null>({id:'alice'}),accounts=new Map<string,UserGameLibrary>();let fail=false,conflict=false,alreadyApplied=true;
    const request=vi.fn(async(_url:string,init?:RequestInit)=>{
        const owner=user()!.id;
        if(init?.method==='PUT') {if(fail) {return new Response(JSON.stringify({error:'Library changed in another tab.'}),{status:409});}
            const body=JSON.parse(init.body as string) as UserGameLibrary;
            if(conflict) {
                conflict=false;
                accounts.set(owner,{...body,revision:body.revision+1,games:[...body.games.map(game=>({...game,isFavorite:alreadyApplied && game.isFavorite})),{gameId:'hsr',isFavorite:false,isPinned:true}],pinnedOrder:['hsr'],preferences:{...body.preferences,sortBy:'recently-used'}});
                return new Response(JSON.stringify({error:'Library changed in another tab.'}),{status:409});
            }
            const saved={...body,revision:body.revision+1};accounts.set(owner,saved);return new Response(JSON.stringify(saved));}
        return new Response(JSON.stringify(accounts.get(owner)??emptyGameLibrary()));
    });
    TestBed.configureTestingModule({providers:[{provide:AuthStore,useValue:{user,request}}]});const library=TestBed.inject(GameNavigationPreferences);TestBed.tick();await vi.waitFor(()=>expect(library.loading()).toBe(false));
    return {library,user,accounts,request,fail:()=>{fail=true;},conflict:(applied=true)=>{conflict=true;alreadyApplied=applied;}};
 }
 it('syncs game visits from another tab without showing the loading row',async()=>{
    const {library,accounts}=await setup();
    const latest=emptyGameLibrary();
    latest.revision=1;
    latest.games.push({gameId:'hsr',isFavorite:false,isPinned:false,lastAccessedAt:new Date().toISOString()});
    accounts.set('alice',latest);
    window.dispatchEvent(new StorageEvent('storage',{key:'gg-game-library-v2:alice'}));
    expect(library.loading()).toBe(false);
    await vi.waitFor(()=>expect(library.recentGameIds()).toEqual(['hsr']));
 });
 it('serializes changes without losing favorites or pins and isolates sign-in changes',async()=>{
    const {library,user,accounts}=await setup();library.toggleFavorite('genshin');library.togglePin('hsr');await vi.waitFor(()=>expect(library.saving()).toBe(false));
    expect(accounts.get('alice')?.games.find(game=>game.gameId==='genshin')?.isFavorite).toBe(true);expect(accounts.get('alice')?.pinnedOrder).toEqual(['hsr']);
    user.set({id:'bob'});TestBed.tick();await vi.waitFor(()=>expect(library.loading()).toBe(false));expect(library.favoriteGameIds()).toEqual([]);expect(library.pinnedGameIds()).toEqual([]);
    user.set({id:'alice'});TestBed.tick();await vi.waitFor(()=>expect(library.loading()).toBe(false));expect(library.favoriteGameIds()).toEqual(['genshin']);expect(library.pinnedGameIds()).toEqual(['hsr']);
 });
 it('rolls back optimistic state on failed saves and retains the confirmed account data',async()=>{
    const {library,fail,request}=await setup();library.toggleFavorite('genshin');await vi.waitFor(()=>expect(library.saving()).toBe(false));request.mockClear();fail();library.togglePin('hsr');expect(library.pinnedGameIds()).toEqual(['hsr']);
    await vi.waitFor(()=>expect(library.error()).toContain('another tab'));expect(library.pinnedGameIds()).toEqual([]);expect(library.favoriteGameIds()).toEqual(['genshin']);
    expect(request.mock.calls.filter(([,init])=>init?.method==='PUT')).toHaveLength(2);
    library.remember('hsr','story');await Promise.resolve();expect(request.mock.calls.filter(([,init])=>init?.method==='PUT')).toHaveLength(2);
 });
 it('reads the latest revision before saving and preserves unrelated remote changes',async()=>{
    const {library,accounts,request}=await setup();
    const remote={...emptyGameLibrary(),revision:8,games:[{gameId:'hsr',isFavorite:true,isPinned:true}],pinnedOrder:['hsr']};
    accounts.set('alice',remote);request.mockClear();
    library.toggleFavorite('genshin');await vi.waitFor(()=>expect(library.saving()).toBe(false));
    expect(library.error()).toBe('');expect(library.favoriteGameIds().sort()).toEqual(['genshin','hsr']);expect(library.pinnedGameIds()).toEqual(['hsr']);
    const writes=request.mock.calls.filter(([,init])=>init?.method==='PUT');expect(writes).toHaveLength(1);
    expect((JSON.parse(writes[0][1]!.body as string) as UserGameLibrary).revision).toBe(8);
 });
 it.each([true,false])('rebases a conflicting action without replaying its toggle or losing remote preferences (already applied=%s)',async applied=>{
    const {library,accounts,request,conflict}=await setup();conflict(applied);request.mockClear();
    library.toggleFavorite('genshin');await vi.waitFor(()=>expect(library.saving()).toBe(false));
    expect(library.error()).toBe('');expect(library.favoriteGameIds()).toEqual(['genshin']);expect(library.pinnedGameIds()).toEqual(['hsr']);
    expect(accounts.get('alice')?.preferences.sortBy).toBe('recently-used');
    expect(request.mock.calls.filter(([,init])=>init?.method==='PUT')).toHaveLength(applied?1:2);
 });
});

import { eventFixture } from '@common/testing/event-fixture';
import { EventAvailability, EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import {afterEach,beforeEach,expect,it,vi} from 'vitest';
import {GuestProgressStorage} from './guest-progress-storage';
import {eventCatalogProjection,eventCycle } from '@common/events/event-definition';
import type {CatalogEntry,GameSnapshot} from '@lib/types/workspace.type';

beforeEach(()=>{
    const data=new Map<string,string>();
    vi.stubGlobal('localStorage',{getItem:(key:string)=>data.get(key) ?? null,setItem:(key:string,value:string)=>data.set(key,value)});
});
afterEach(()=>vi.unstubAllGlobals());
it('migrates guest event keys once without changing activity dates or erasing recovery keys',()=>{
    const event=eventFixture('Daily', { startDate: '2026-12-06', endDate: '2026-12-06', recurrence: 'daily' as EventRecurrence }, { id: 'current', url: 'https://example.com', classification: { type: 'activity' as EventType, availability: 'permanent' as EventAvailability } });
    const game:GameSnapshot={id:'genshin',name:'Genshin',revision:1,entries:[eventCatalogProjection(event,'genshin',0) as CatalogEntry],
        eventProgressAliases:{current:[{id:'old',cycle:eventCycle(event)}]}};
    const activity={genshin:'2026-12-01T00:00:00Z'};
    localStorage.setItem('gg-player-v1',JSON.stringify({version:1,state:{'genshin/old':{completed:true,quantity:0,target:90}},gameUpdatedAt:activity}));
    const storage=new GuestProgressStorage();
    expect(storage.migrateEventKeys([game])['genshin/current']).toMatchObject({completed:true,eventCycle:eventCycle(event)});
    expect(storage.read()['genshin/old'].completed).toBe(true);
    expect(storage.activity()).toEqual(activity);
    const first=localStorage.getItem('gg-player-v1');storage.migrateEventKeys([game]);
    expect(localStorage.getItem('gg-player-v1')).toBe(first);
});
it('never restores a retired cycle from browser migration metadata',()=>{
    const event=eventFixture('Daily', { startDate: '2026-12-06', endDate: '2026-12-06', recurrence: 'daily' as EventRecurrence }, { id: 'current', url: 'https://example.com', classification: { type: 'activity' as EventType, availability: 'permanent' as EventAvailability } });
    const game:GameSnapshot={id:'genshin',name:'Genshin',revision:1,entries:[eventCatalogProjection(event,'genshin',0) as CatalogEntry],eventProgressAliases:{current:[{id:'old',cycle:'cycle-2026-12-05'}]}};
    localStorage.setItem('gg-player-v1',JSON.stringify({version:1,state:{'genshin/old':{completed:true,quantity:0,target:90}}}));
    expect(new GuestProgressStorage().migrateEventKeys([game])['genshin/current']).toBeUndefined();
});

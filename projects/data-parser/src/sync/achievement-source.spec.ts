import {describe,it,expect,vi} from 'vitest';
import {parseGenshinAchievementIndex,parseGenshinAchievementCategory,mergeAchievementCategories,syncGenshinAchievements,GENSHIN_ACHIEVEMENT_SOURCE} from './achievement-source';
import type {SourcePage,Cell} from './types';
import {parseOptions} from './runner';
import {PRIMOGEM_ICON} from '@lib/constants/achievement-rewards.constants';
const cell=(text:string,url=''):Cell=>({text,links:url?[{text,url,title:text}]:[]});
const url='https://genshin-impact.fandom.com/wiki/Mortal_Travails:_Series_I';
const index:SourcePage={url:GENSHIN_ACHIEVEMENT_SOURCE,title:'Achievements',text:'',links:[],tables:[{heading:'Achievement Categories[]',headers:['Icon','Category','Total Achievements'],rows:[[cell(''),cell('Mortal Travails: Series I',url),cell('2')]]}]};
const category:SourcePage={url,title:'Mortal Travails',text:'',links:[],tables:[{heading:'Achievement List[]',headers:['','Achievement','Description','Requirements',''],rows:[
    [cell('Hidden'),cell('A tier',url+'#A'),cell('Complete once'),cell('Find the book'),cell('5')],
    [cell(''),cell('A tier',url+'#A'),cell('Complete twice'),cell(''),cell('10')],
]}]};
const version={title:'7.2',url:'https://genshin-impact.fandom.com/wiki/Version/7.2',releaseDate:'2026-12-01'};
const now=new Date('2026-12-08T12:00:00Z');
describe('Genshin achievement source',()=>{
    it('extracts categories separately from navigation and preserves tiered achievements',()=>{
        const sources=parseGenshinAchievementIndex({...index,tables:[...index.tables,{heading:'Navigation',headers:[],rows:[[cell('Noise',url+'/other')]]}]});
        expect(sources).toHaveLength(1);
        const parsed=parseGenshinAchievementCategory(sources[0],category);
        expect(parsed.achievements).toHaveLength(2);
        expect(parsed.achievements[0]).toMatchObject({hidden:true,version:'0',type:'Other',requirements:['Find the book'],rewards:[{name:'Primogem',amount:5,icon:PRIMOGEM_ICON}]});
        expect(parsed.achievements[0].id).not.toBe(parsed.achievements[1].id);
    });
    it('fails closed when expected counts, headings or columns change',()=>{
        expect(()=>parseGenshinAchievementIndex({...index,tables:[]})).toThrow('table missing');
        expect(()=>parseGenshinAchievementCategory({...parseGenshinAchievementIndex(index)[0],count:3},category)).toThrow('expected 3');
        expect(()=>parseGenshinAchievementCategory(parseGenshinAchievementIndex(index)[0],{...category,tables:[]})).toThrow('parsed 0');
    });
    it('reads Hidden?, Type and Version columns without exposing hidden achievements prematurely',()=>{
        const page={...category,tables:[{...category.tables[0],headers:['','Achievement','Description','Requirements','Hidden?','Type','Version',''],rows:[
            [cell(''),cell('Secret',url+'#secret'),cell('Find a secret'),cell(''),cell('Yes'),cell('Exploration'),cell('2.1'),cell('5')],
        ]}]};
        expect(parseGenshinAchievementCategory({...parseGenshinAchievementIndex(index)[0],count:1},page).achievements[0])
            .toMatchObject({hidden:true,type:'Exploration',version:'2.1'});
    });
    it('merges without deleting editor content, reordering existing items or changing their IDs',()=>{
        const parsed=parseGenshinAchievementCategory(parseGenshinAchievementIndex(index)[0],category);
        const existing={...parsed,id:'existing-category',description:'Editor description',achievements:[{...parsed.achievements[0],id:'existing-achievement',version:'1.0'}]};
        const before=structuredClone(existing),result=mergeAchievementCategories([existing],[parsed]);
        expect(result[0].id).toBe('existing-category');
        expect(result[0].achievements[0]).toEqual(before.achievements[0]);
        expect(result[0].achievements).toHaveLength(2);
        expect(existing).toEqual(before);
        expect(mergeAchievementCategories(result,[parsed])).toEqual(result);
    });
    it('crawls once per released patch, and does not checkpoint partial or failed scans',async()=>{
        let checkpoint:string|null=null;
        const read=vi.fn(async(target:string)=>target===GENSHIN_ACHIEVEMENT_SOURCE?index:category);
        const save=vi.fn(async(_categories:unknown,key:string)=>{checkpoint=key;});
        const deps={read,save,previous:async()=>checkpoint};
        expect(await syncGenshinAchievements(version,now,deps)).toEqual({fetched:true,categories:1,achievements:2});
        expect((await syncGenshinAchievements(version,now,deps)).fetched).toBe(false);
        expect(read).toHaveBeenCalledTimes(2);
        await syncGenshinAchievements({...version,title:'7.3',url:version.url+'3',releaseDate:'2026-12-07'},now,deps);
        expect(read).toHaveBeenCalledTimes(4);
        save.mockClear();
        await expect(syncGenshinAchievements({...version,releaseDate:'2027-01-01'},now,deps)).rejects.toThrow('released patch');
        await expect(syncGenshinAchievements(version,now,{read:async()=>index,save})).rejects.toThrow('expected 2');
        expect(save).not.toHaveBeenCalled();
    });
    it('offers an isolated achievement scan and rejects conflicting focused modes',()=>{
        expect(parseOptions(['--game=genshin','--achievements-only']).achievementsOnly).toBe(true);
        expect(()=>parseOptions(['--achievements-only','--videos-only'])).toThrow('one focused');
    });
    it('backfills existing Primogem rewards, including category rewards, without replacing custom icons',()=>{
        const parsed=parseGenshinAchievementCategory(parseGenshinAchievementIndex(index)[0],category);
        parsed.rewards=[{name:'Primogems',amount:20}];
        parsed.achievements[0].rewards=[{name:' primogems ',amount:5}];
        parsed.achievements[1].rewards=[{name:'Primogem',amount:10,icon:'https://example.com/custom.webp'},{name:'Namecard'}];
        const before=structuredClone(parsed),result=mergeAchievementCategories([parsed],[]);
        expect(result[0].rewards?.[0].icon).toBe(PRIMOGEM_ICON);
        expect(result[0].achievements[0].rewards?.[0].icon).toBe(PRIMOGEM_ICON);
        expect(result[0].achievements[1].rewards).toEqual(before.achievements[1].rewards);
        expect(parsed).toEqual(before);
    });
});

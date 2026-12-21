// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { eventFixture } from '@common/testing/event-fixture';
import { validEventDefinition } from '@common/events/event-definition';
import { EventRecurrence } from '@lib/enums/event-types.enum';
import { GAME_PROFILES } from './game-profiles';
import { GameSync } from './game-sync';
import { extractInfobox } from './infobox';
import { detailDuration, durationCandidates, endfieldDuration, enrichEndfieldEvents } from './endfield-event-details';
import { mergeEventDefinitions } from '@common/events/event-import';
import type { ImportService, SourcePage } from './types';

const article = 'https://endfield.wiki.gg/wiki/Survival_Training';
const patch = 'https://endfield.wiki.gg/wiki/Old_Deep_Water_Dies';
const duration = 'Americas / Europe Server\n2026/04/09 12:00 – 2026/04/30 04:00 (UTC-5)\nAsia Server\n2026/04/09 12:00 – 2026/04/30 04:00 (UTC+8)';
const event = () => eventFixture('Survival Training', {startDate:'2026-04-09',endDate:'2026-04-30'}, {url:article});
const detail = (): SourcePage => ({url:article,title:'Survival Training',text:'',links:[],tables:[],infoboxText:duration,
    infobox:[{label:'Type',value:'Challenge'},{label:'Version',value:'Old Deep Water Dies, by Rising Tide It is Denied',links:[{text:'Version name',title:'',url:patch}]}],
    infoboxImages:[{url:'https://endfield.wiki.gg/images/banner.webp',alt:'Survival Training'}]});
const versions: SourcePage = {url:'https://endfield.wiki.gg/wiki/Version',title:'Versions',text:'',links:[],tables:[{
    heading:'Version History',headers:['Version','Name','Release Date'],rows:[[
        {text:'1.1',links:[]},{text:'Old Deep Water Dies, by Rising Tide It is Denied',links:[{text:'Patch',title:'',url:patch}]},
        {text:'2026-03-12',links:[]},
    ]],
}]};

describe('Endfield event infobox extraction', () => {
    it('skips complete archived records even with calendar-only dates', () => {
        const saved = {...event(), banner:'https://example.com/banner.png', version:'1.1'};
        saved.classification.subType = 'Challenge';
        const now = new Date('2026-12-17T12:00:00Z');
        expect(durationCandidates([saved], globalThis.undefined, now)).toEqual([]);
        saved.schedule.startDate = null;
        expect(durationCandidates([saved], globalThis.undefined, now)).toEqual([saved]);
    });
    it('reads the Druid infobox layout verified on the live Endfield wiki', () => {
        document.body.innerHTML = `<div class="druid-infobox druid-container-event">
            <div class="druid-main-image"><img src="https://endfield.wiki.gg/images/banner.png" alt="Banner"></div>
            <div class="druid-row"><div class="druid-label">Version</div><div class="druid-data"><a href="${patch}">Old Deep Water Dies, by Rising Tide It is Denied</a></div></div>
            <div class="druid-row"><div class="druid-label">Type</div><div class="druid-data">Challenge</div></div>
            <div class="druid-row"><div class="druid-label">Americas / Europe Server</div><div class="druid-data">2026/04/09 12:00 – 2026/04/30 04:00 (UTC-5)</div></div>
            <div class="druid-row"><div class="druid-label">Asia Server</div><div class="druid-data">2026/04/09 12:00 – 2026/04/30 04:00 (UTC+8)</div></div></div>`;
        const fields = extractInfobox(document);
        expect(fields.infobox?.find(field=>field.label==='Type')?.value).toBe('Challenge');
        expect(fields.infobox?.find(field=>field.label==='Version')?.links?.[0].url).toBe(patch);
        expect(endfieldDuration(fields.infoboxText!,-300)?.endDate).toBe('2026-04-30T09:00:00.000Z');
        expect(fields.infoboxImages?.[0].url).toBe('https://endfield.wiki.gg/images/banner.png');
    });
    it('captures table infobox links, artwork and regional text without unrelated article dates', () => {
        document.body.innerHTML = `<table class="infobox"><tr><th colspan="2">Survival Training</th></tr>
            <tr><td colspan="2"><img src="https://endfield.wiki.gg/images/banner.webp" alt="Banner"></td></tr>
            <tr><th>Version</th><td><a href="${patch}">Old Deep Water Dies</a></td></tr>
            <tr><th>Type</th><td>Challenge</td></tr><tr><th colspan="2">Duration</th></tr>
            <tr><td colspan="2">${duration}</td></tr></table><p>Unrelated date: 2030/01/01</p>`;
        const fields = extractInfobox(document);
        expect(fields.infobox).toEqual([{label:'Version',value:'Old Deep Water Dies',links:[{text:'Old Deep Water Dies',title:'',url:patch}]},
            {label:'Type',value:'Challenge',links:[]}]);
        expect(fields.infoboxImages?.[0].url).toBe('https://endfield.wiki.gg/images/banner.webp');
        expect(fields.infoboxText).not.toContain('2030');
    });
    it('retains portable-infobox capture used by other sources', () => {
        document.body.innerHTML = '<aside class="portable-infobox"><div class="pi-data"><h3 class="pi-data-label">Type</h3><div class="pi-data-value">Combat</div></div></aside>';
        expect(extractInfobox(document).infobox).toEqual([{label:'Type',value:'Combat',links:[]}]);
    });
    it('keeps confirmed permanent events open after their Americas start', () => {
        const infoboxText = 'Americas / Europe Server\n2026/07/15 23:00 (UTC-5) - Remains available thereafter';
        expect(detailDuration({...detail(), infoboxText}, -300)).toEqual({
            startDate: '2026-07-16T04:00:00.000Z', endDate: null,
        });
    });
    it('prefers Global and otherwise selects Americas even when Asia appears first', () => {
        const regional = 'Asia Server\n2026/09/16 12:00 – 2026/09/30 16:00 (UTC+8)\nAmericas / Europe Server\n2026/09/16 12:00 – 2026/09/30 16:00 (UTC-5)';
        expect(detailDuration({...detail(),infoboxText:regional},-300)).toEqual({
            startDate:'2026-09-16T17:00:00.000Z',endDate:'2026-09-30T21:00:00.000Z',
        });
        const global = regional + '\nGlobal Server\n2026/09/16 12:00 – 2026/09/30 16:00 (UTC+0)';
        expect(detailDuration({...detail(),infoboxText:global},-300)?.endDate).toBe('2026-09-30T16:00:00.000Z');
    });
    it('fills a stored schedule without replacing editor details or requiring a version lookup', async () => {
        const saved = eventFixture('Trial', {}, {source:'editor', url:article});
        const result = await enrichEndfieldEvents([saved], async()=>({...detail(),infobox:[]}), -300, versions, new Set([saved.id]));
        expect(result.events[0]).toEqual({...saved,schedule:{...saved.schedule,startDate:'2026-04-09T17:00:00.000Z',endDate:'2026-04-30T09:00:00.000Z'}});
    });
    it('matches an unlinked editor entry to a unique historic listing and preserves its identity', async () => {
        const saved = eventFixture('Survival Training', {}, {source:'editor', url:'', id:'authored'});
        saved.classification.subType = 'Challenge';
        const page = detail();
        page.tables = [{heading:'Event', headers:['Event','Release date'], rows:[[
            {text:saved.name,links:[{url:article,title:saved.name,text:saved.name}]},
            {text:'2026-04-09 – 2026-04-30',links:[]},
        ]]}];
        const candidates = durationCandidates([saved], page);
        const result = await enrichEndfieldEvents(candidates, async()=>page,-300,versions,new Set([saved.id]));
        const merged = mergeEventDefinitions([saved],result.events,'endfield');
        expect(merged).toEqual([{...saved,url:article,schedule:{...saved.schedule,startDate:'2026-04-09T17:00:00.000Z',endDate:'2026-04-30T09:00:00.000Z'}}]);
        expect(durationCandidates(merged,page)).toEqual([]);
        expect(durationCandidates([saved,{...saved,id:'rerun'}],page)).toEqual([]);
        page.tables[0].rows.push(page.tables[0].rows[0]);
        expect(durationCandidates([saved],page)).toEqual([]);
    });
    it('selects the configured region and converts its explicit offset to UTC', () => {
        expect(endfieldDuration(duration,-300)).toEqual({startDate:'2026-04-09T17:00:00.000Z',endDate:'2026-04-30T09:00:00.000Z'});
        expect(endfieldDuration(duration,480)).toEqual({startDate:'2026-04-09T04:00:00.000Z',endDate:'2026-04-29T20:00:00.000Z'});
        expect(endfieldDuration(duration,0)).toBeUndefined();
        expect(endfieldDuration('2026/02/30 12:00 – 2026/03/30 04:00 (UTC-5)',-300)).toBeUndefined();
        expect(endfieldDuration('2026/04/30 12:00 – 2026/04/09 04:00 (UTC-5)',-300)).toBeUndefined();
        expect(endfieldDuration('2026/04/09 – 2026/04/30',-300)).toBeUndefined();
    });
    it('enriches metadata while retaining IDs, authored content and reviewed exceptions', async () => {
        const original=event(), before=structuredClone(original);
        const page=detail();page.infobox![0].value='Some upstream label';
        const read=vi.fn(async()=>page);
        const result=await enrichEndfieldEvents([original,{...original,id:'another'}],read,-300,versions);
        expect(read).toHaveBeenCalledTimes(1);
        expect(result.failedIds.size).toBe(0);
        expect(result.events[0]).toEqual({...original,version:'1.1',banner:page.infoboxImages![0].url,
            classification:{...original.classification,subType:'Challenge'},schedule:{...original.schedule,startDate:'2026-04-09T17:00:00.000Z',endDate:'2026-04-30T09:00:00.000Z'}});
        expect(validEventDefinition(result.events[0])).toBe(true);
        expect(original).toEqual(before);
    });
    it('accepts new infobox subtype labels without title-specific rules and explicit version numbers', async () => {
        const page=detail();page.infobox=[{label:'Type',value:'A new activity category'},{label:'Version',value:'Version 1.2'}];
        const result=await enrichEndfieldEvents([{...event(),name:'New activity'}],async()=>page,-300);
        expect(result.events[0].classification.subType).toBe('A new activity category');
        expect(result.events[0].version).toBe('1.2');
    });
    it('resolves a named patch through its Version number field and caches that page across events', async () => {
        const secondArticle='https://endfield.wiki.gg/wiki/Other_Activity';
        const read=vi.fn(async(url:string):Promise<SourcePage>=>url===patch?{url:patch,title:'Patch',text:'',links:[],tables:[],infobox:[{label:'Version number',value:'1.1'}]}:{...detail(),url});
        const result=await enrichEndfieldEvents([event(),{...event(),id:'second',name:'Other Activity',url:secondArticle}],read,-300);
        expect(result.failedIds.size).toBe(0);
        expect(result.events.map(item=>item.version)).toEqual(['1.1','1.1']);
        expect(read.mock.calls.filter(([url])=>url===patch)).toHaveLength(1);
    });
    it.each(['blocked','missing infobox','unresolved version','missing region','wrong occurrence'])('reports %s and prevents fallback data from overwriting stored details', async mode => {
        const page=detail();
        if(mode==='blocked') {page.title='Just a moment...';}
        if(mode==='missing infobox') {page.infobox=[];}
        if(mode==='unresolved version') {page.infobox![1].value='Unknown patch';page.infobox![1].links=[];}
        if(mode==='missing region') {page.infoboxText=duration.split('Asia Server')[1];}
        if(mode==='wrong occurrence') {page.infoboxText=duration.replaceAll('2026/04','2027/04');}
        const original=event();
        const result=await enrichEndfieldEvents([original],async()=>page,-300,versions);
        expect(result.events).toEqual([original]);
        expect(result.failedIds.has(original.id)).toBe(true);
        expect(result.outcomes[0].status).toBe('failed');
    });
    it('accepts explicit Echoes of War season redirects but rejects unrelated redirects', async () => {
        const original = {...event(),name:'Season of Scattering',url:'https://endfield.wiki.gg/wiki/Season_of_Scattering'};
        const page = {...detail(),url:'https://endfield.wiki.gg/wiki/Echoes_of_War:_Season_of_Scattering'};
        expect((await enrichEndfieldEvents([original],async()=>page,-300,versions)).failedIds.size).toBe(0);
        page.url = 'https://endfield.wiki.gg/wiki/Other_Activity';
        expect((await enrichEndfieldEvents([original],async()=>page,-300,versions)).failedIds.size).toBe(1);
    });
    it('isolates read failures, caches duplicate reads, and leaves reset schedules and external URLs alone', async () => {
        const read=vi.fn(async()=>{throw new Error('HTTP 403');});
        const original=event();
        const recurring={...original,schedule:{...original.schedule,recurrence:EventRecurrence.Weekly}};
        const external={...original,id:'external',url:'https://example.com/event'};
        const result=await enrichEndfieldEvents([original,{...original,id:'duplicate'},recurring,external],read,-300);
        expect(read).toHaveBeenCalledTimes(1);
        expect(result.failedIds.size).toBe(2);
        expect(result.events.slice(2)).toEqual([recurring,external]);
    });
    it('runs through Endfield sync only and excludes failed detail records from writes', async () => {
        const listing: SourcePage={url:'https://endfield.wiki.gg/wiki/Event/2026',title:'Events',text:'',links:[],tables:[{
            heading:'Events',headers:['Event','Duration'],rows:[[{text:'Survival Training',links:[{text:'Survival Training',title:'',url:article}]},{text:'2026-04-09 – 2026-04-30',links:[]}]],
        }]};
        const config={id:'Arknights: Endfield',sourceList:[{id:'Version',url:versions.url},{id:'Events',url:listing.url}]};
        const addRecords=vi.fn<ImportService['addRecords']>(async()=>{}),updateVersion=vi.fn(async()=>false);
        const read=vi.fn(async(url:string)=>url===versions.url?versions:url===listing.url?listing:detail());
        const dependencies={read,json:vi.fn(),service:{addRecords,updateVersion,disconnect:vi.fn()}};
        const now=new Date('2026-04-20T12:00:00Z');
        const result=await new GameSync(GAME_PROFILES[0],config,dependencies).run(now);
        expect(result.status).toBe('ok');
        expect(result.events?.find(item=>item.name==='Survival Training')?.version).toBe('1.1');
        expect(read).toHaveBeenCalledWith(article);
        const period = listing.tables[0].rows[0][1];
        const original = period.text;
        period.text = '';
        const recovered = await new GameSync(GAME_PROFILES[0],config,dependencies).run(now);
        expect(recovered.status).toBe('ok');
        expect(recovered.events?.find(item=>item.name==='Survival Training')?.schedule.startDate).toBe('2026-04-09T17:00:00.000Z');
        period.text = original;
        read.mockImplementation(async(url:string)=>{if(url===article) {throw new Error('HTTP 403');}return url===versions.url?versions:listing;});
        addRecords.mockClear();
        const failed=await new GameSync(GAME_PROFILES[0],config,dependencies).run(now);
        expect(failed.status).toBe('failed');
        expect(addRecords).toHaveBeenCalled();
        const imported=addRecords.mock.calls[0];
        expect(imported[2].some(item=>item.name==='Survival Training')).toBe(false);
        read.mockClear();
        await new GameSync(GAME_PROFILES[2],config,{read,json:vi.fn()}).run(now);
        expect(read).not.toHaveBeenCalledWith(article);
    });
});

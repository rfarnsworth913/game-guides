import assert from 'node:assert/strict';
import test from 'node:test';
import { eventTasks } from './event-tasks.mjs';
import { eligible, usesRewardPage } from './event-task-policy.mjs';

const event = {id: 'example', name: 'Circle Gifts', classification: {}, url: 'https://example.com/events'};
test('Stygian Onslaught tracks each battlefield once without tips or pass missions', () => {
    const encounter = {...event, name:'Stygian Onslaught: Frostblade Clash', schedule:{recurrence:'custom'}};
    assert.equal(eligible('genshin', {...encounter, name:'Stygian Onslaught'}), true);
    const row = (n, text) => [{text:'Battlefield ' + n}, {text}];
    const page = {tables:[
        {heading:'Summary[]', rows:[row(2,'Guardian Blade of Drifting Snow'), row(1,'Chimeric Shellspinner\nAdvantage: High-frequency DMG Characters'),
            row(3,'Battle-Hardened Glacial Wolf'), row(3,'Battle-Hardened Glacial Wolf')]},
        {heading:'Battle Pass Missions[]', rows:[row(4,'Earn points')]},
    ]};
    const tasks = eventTasks('genshin', encounter, page);
    assert.deepEqual(tasks.map(t => t.candidate.content), ['Battlefield 1 — Chimeric Shellspinner',
        'Battlefield 2 — Guardian Blade of Drifting Snow', 'Battlefield 3 — Battle-Hardened Glacial Wolf']);
    assert.ok(tasks.every(t => t.candidate.contentType === 'Stage'));
    const indexed = {...encounter, content:{rows:tasks.map(t => t.candidate)}};
    assert.ok(eventTasks('genshin', indexed, page).every(t => t.existingId));
});
test('daily bonuses bypass task crawling without excluding unrelated farming activities', () => {
    const activity = {...event,schedule:{recurrence:'none'},classification:{subType:'Farming'}};
    for (const [game,name] of [['genshin','Ley Line Overflow'],['hsr','Realm of the Strange'],['wuwa','Chord Cleansing'],['zzz','Data Bounty: Combat Simulation']]) {
        assert.equal(eligible(game,{...activity,name}),false);
    }
    assert.equal(eligible('nte',activity),true);
    assert.equal(eligible('gf2',{...activity,classification:{subType:'Double Drops Event'}}),false);
});

test('Echoes of War uses the Americas reset at the end of the last playable minute', () => {
    const rows = eventTasks('endfield', {...event, name:'Season of Wariness'}, {
        text:'', tables:[{headers:['Cycle Name'], rows:[[{text:'Cycle II'}, {text:'2026/12/22 04:00 - 2026/12/29 03:59 (Server Time)'}]]}]
    });
    assert.deepEqual(rows[0].candidate.context, {startDate:'2026-12-22T09:00:00.000Z', endDate:'2026-12-29T09:00:00.000Z'});
});
test('changing unlock dates and walkthrough order preserves the objective ID', () => {
    const task = (day,startDate) => eventTasks('fgo', event, {}, false, {
        title:'Circle Gifts - Walkthrough', rows:[{day, candidate:{
            content:'Episode 1',contentType:'Story',context:{startDate}
        }}]
    })[0].candidate;
    assert.equal(task(1,'2026-12-25').id,task(2,'2026-12-26').id);
});
test('skips recurring combat only in Star Rail and defers upcoming events until release', () => {
    const combat = {...event, classification:{subType:'Combat'}, schedule:{recurrence:'custom'}};
    assert.equal(eligible('hsr',combat),false);
    assert.equal(eligible('zzz',combat),true);
    const upcoming = {...event,name:'Strategic Planning: Insightful Inquiry',schedule:{startDate:'2027-01-08'}};
    assert.equal(eligible('genshin',upcoming,new Date(2027,0,7)),false);
    assert.equal(eligible('genshin',upcoming,new Date(2027,0,8)),true);
});
test('uses wiki unlocks in walkthrough order without inventing missing raid times', () => {
    const name = 'Space Phantasmoon (US)';
    const guide = {title:'Space Phantasmoon - Walkthrough',rows:['Ep1-1','Free: Test','Ep2-1'].map((content,i) =>
        ({day:1, step:i+1, candidate:{content,contentType:'Story',context:{startDate:'wrong'}}})).reverse()};
    const page = {tables:[{heading:'Main Quest Release Dates',rows:[
        [{text:'Episode 0 & Episode 1'},{text:'2026-12-24 20:00 PST'}],
        [{text:'Episode 2'},{text:'2026-12-25 20:00 PST'}]
    ]}]};
    const rows = eventTasks('fgo',{...event,name},page,false,guide);
    assert.deepEqual(rows.map(r=>r.candidate.context?.startDate),['2026-12-24T20:00:00-08:00',undefined,'2026-12-25T20:00:00-08:00']);
    assert.equal(rows[1].needsTimingReview,true);
    assert.deepEqual(rows.map(r=>[r.candidate.walkthroughDay,r.candidate.walkthroughStep]),[[1,1],[1,2],[1,3]]);
});
test('orders stage clears before overall missions and keeps existing task identities', () => {
    const stages = {heading:'Stages', headers:['Stage'], rows:['Grand Opening! Projectors!', 'Melee! True Tourney!'].map(text => [{text}])};
    const missions = {heading:'Missions and Rewards', headers:['Mission'], rows:[[{text:'Complete any 4 stages'}]]};
    const single = eventTasks('endfield',event,{tables:[stages]});
    assert.equal(single[0].candidate.contentType,'Limited');
    const rows = eventTasks('endfield',event,{tables:[missions,stages]});
    assert.deepEqual(rows.map(row=>row.candidate.contentType),['Stage','Stage','Limited Mission']);
    assert.deepEqual(rows.slice(0,2).map(row=>row.candidate.id),single.map(row=>row.candidate.id));
});

test('keeps Brainstorm stages scoped to the matching rotation', () => {
    const page = {sections:[{heading:'Hypothesis 1'},{heading:'Brainstorm',text:'until Jan 11'},
        {heading:'Hypothesis 1',text:'Enemy\nTeam 1, level 75'},{heading:'Rewards'}]};
    const tasks = endDate => eventTasks('silver-palace',{...event,name:'Brainstorm: Phase 1',schedule:{endDate}},page);
    assert.equal(tasks('2027-01-10').length,1);
    assert.equal(tasks('2027-01-24').length,0);
});
test('keeps Myriad endings separate and optional stages optional', () => {
    const sections = [1,2].map(n=>({heading:'Ending #'+n+'[]',text:'3-1\nRequired\n3-4\nOptional'}));
    const rows = eventTasks('zzz',{...event,name:'Myriad Endgame'},{sections});
    assert.deepEqual(rows.map(r=>r.route),['Ending #1','Ending #1','Ending #2','Ending #2']);
    assert.equal(rows.filter(r=>r.candidate.optional).length,2);
});
test('matches indexed Delver stages with numbered suffixes while keeping new objectives', () => {
    const delver = {...event, name: 'Delver of the Cryptic: Example',
        content: {rows: [{id: 'first', content: 'Pressure Sensitive'}]}};
    const page = {tables: [{heading: 'Stages', headers: ['Stage'], rows:
        ['Pressure Sensitive (Stage 1)', 'Pressure Sensitive', 'Crane Support (Stage 2)'].map(text => [{text}])}]};
    const pending = eventTasks('endfield', delver, page).filter(row => !row.existingId);
    assert.deepEqual(pending.map(row => row.candidate.content), ['Crane Support (Stage 2)']);
});
test('drops expired, recurring and summoning events, keeping the final calendar day', () => {
    const now = new Date(2026,11,26,13);
    const check = (endDate,recurrence,subType) => eligible('hsr',{...event,schedule:{endDate,recurrence},classification:{subType}},now);
    assert.equal(check('2026-12-26','none','Login'),true);
    assert.equal(check('2026-12-25','none','Login'),false);
    assert.equal(check(null,'weekly-linked','Combat'),false);
    assert.equal(check(null,'none','Light Cone Warp'),false);
});
test('retains the explicit login count and excludes pass objectives', () => {
    const calendar = {...event,name:'FGO Advent Calendar 2026 (US)',classification:{subType:'Login Event'}};
    assert.equal(eventTasks('fgo',calendar,{}).length,25);
    assert.deepEqual(eventTasks('genshin',event,{tables:[{heading:'Battle Pass Missions',headers:['Mission'],rows:[[{text:'Clear quest'}]]}]}),[]);
});
test('Aptitude Showcase retains character variants and falls back to the named roster', () => {
    const trial = {...event, name:'Aptitude Showcase - Ellen, Robin • Summeretto', classification:{subType:'Character Trial'}};
    const page = {tables:[{heading:trial.name, headers:['Character','Party'], rows:[
        [{text:'Ellen'}, {text:'Huohuo'}],
        [{text:'Summeretto', links:[{title:'Wind'}, {title:'Robin • Summeretto'}]}, {text:'Support'}],
    ]}]};
    for (const source of [page, {tables:[]}]) {
        const tasks = eventTasks('hsr',trial,source);
        assert.deepEqual(tasks.map(t=>t.candidate.content), ['Ellen','Robin • Summeretto']);
        assert.ok(tasks.every(t=>t.candidate.contentType === 'Character Trial'));
    }
});
test('extracts the trial roster without support characters', () => {
    const trial = {...event,classification:{subType:'Character Trial'}};
    const page = {tables:[{heading:'Group',headers:['Trial Unit','Party'],rows:[[{text:'Robin\nRobin'},{text:'Support'}]]}]};
    assert.deepEqual(eventTasks('zzz',trial,page).map(t=>t.candidate.content),['Robin']);
});
test('shared patch notes isolate login counts', () => {
    const page = {text: '● Circle Gifts\nDetails: Log in for a total of 7 days to earn rewards.\n● Another\nLog in for 9 days'};
    assert.equal(eventTasks('nte', event, page, true).length, 7);
    assert.deepEqual(eventTasks('nte', {...event, name: 'Unknown'}, page, true), []);
});
test('shared tables match event rows and preserve indexed IDs', () => {
    const page = {tables: [{headers: ['Event', 'Story Quest'], rows: [
        [{text: 'Another'}, {text: 'Wrong'}], [{text: 'Circle Gifts'}, {text: 'The Beginning'}]
    ]}]};
    const rows = eventTasks('genshin', {...event, content: {rows: [{id: 'first', content: 'The Beginning'}]}}, page, true);
    assert.equal(rows.length, 1);
    assert.equal(rows[0].existingId, 'first');
    assert.equal(rows[0].candidate.contentType, 'Story');
});
test('reward columns, generic schedules and login labels do not generate tasks', () => {
    const page = {tables: [{headers: ['Event', 'Period', 'Rewards'], rows: [[{text: 'Circle Gifts'}]]}]};
    assert.deepEqual(eventTasks('hsr', {...event, classification: {subType: 'Login'}}, page), []);
});
test('numbered login calendars and prose deduplicate by day', () => {
    const page = {tables: [{headers: ['Login Day', '1', '2'], rows: []}], text: 'Log in for 2 days'};
    assert.deepEqual(eventTasks('endfield', event, page).map(t => t.day), [1, 2]);
});
test('walkthrough lists separate objectives from navigation and duplicate rows', () => {
    const page = {sections: [{heading: 'Walkthrough', text: 'Contents\n1. Defeat the boss\n2. Defeat the boss'}]};
    assert.equal(eventTasks('wuwa', event, page).length, 1);
});

test('Maximum Decibels keeps the commissions and each difficulty distinct', () => {
    const name = 'Operation Maximum Decibels';
    const page = {url:event.url, story:{links:[{text:name+' - Day 1',url:event.url+'_-_Day_1'}]},
        stages:{url:event.url+'/Stages',tables:[{headers:['Song Title','Difficulty'],
            rows:['Easy','Hard'].map(mode=>[{text:'Triple Threat'},{text:'('+mode+')'}])}]}};
    const tasks = eventTasks('zzz',{...event,name},page);
    assert.ok(tasks.every(task => !task.candidate.contentUrl));
    assert.deepEqual(tasks.map(t=>[t.candidate.contentType,t.candidate.content]), [
        ['Story',name+' - Day 1'],['Stage','Triple Threat (Easy)'],['Stage','Triple Threat (Hard)']
    ]);
});

test('Unbelievable Heart counts exchange sets once and ignores special and total rewards', () => {
    const item = {...event,name:'Unbelievable Heart!',classification:{subType:'Daily Exchange'}};
    const tables = [['S',4],['A',6],['B',4]].map(([tier,count])=>({
        heading:'[Type '+tier+' Reward] '+count+' Sets[]',headers:['Name'],
        rows:Array.from({length:count},(_,i)=>[{text:'Gift '+i}])
    }));
    const tasks = eventTasks('zzz',item,{tables:[...tables,tables[0],{heading:'Special Reward'}]});
    assert.deepEqual(tasks.map(t=>t.candidate.loginDay),Array.from({length:14},(_,i)=>i+1));
    assert.ok(tasks.every(t=>t.candidate.contentType==='Login' && !t.candidate.contentUrl));
    assert.throws(()=>eventTasks('zzz',item,{tables:tables.slice(1)}),/Missing exchange/);
});

test('Opening Act reads the Rewards tab and separates permanent milestones from exclusive tasks', () => {
    const item = {...event, name:'Opening Act: Enter the Knight'};
    assert.ok(usesRewardPage('zzz', item.name));
    const table = (heading,text) => ({heading,headers:['Task','Reward'],rows:[[{text},{text:'Denny'}]]});
    const tasks = eventTasks('zzz',item,{tables:[
        table('Search Challenge - A Rank[]','Achieve 4 A-ratings'),
        table('Event Specials[]','Achieve 12 S-ratings'),
        table('Permanent Rewards[]','Complete all commissions')
    ]});
    assert.deepEqual(tasks.map(task=>task.candidate.contentType),['Limited','Limited','Permanent']);
});

test('Tea Party uses the reward tasks without item totals or individual reference links', () => {
    const item = {...event,name:'Speak Your Mind Tea Party!'};
    const table = (heading,text)=>({heading, headers:['Task','Reward'],
        rows:[[{text,links:[{url:'https://example.com/commission'}]},{text:'Polychrome 60'}]]});
    const rows = eventTasks('zzz',item,{tables:[
        table('Tea & Treats Full of Heart[]','Complete the commission "To Be a Tea Party Master!"'),
        table('Event Specials[]','Complete all event commissions'),
        {heading:'Total',headers:['Reward'],rows:[[{text:'Polychrome 300'}]]}
    ]});
    assert.deepEqual(rows.map(row=>row.candidate.contentType),['Story','Limited']);
    assert.ok(rows.every(row=>!row.candidate.contentUrl));
});

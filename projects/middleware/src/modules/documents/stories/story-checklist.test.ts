import { test } from 'node:test';
import assert from 'node:assert/strict';
import { storyChecklistFixture } from '@common/testing/story-checklist-fixture';
import { bulkChecklistEntries, checklistTasks } from '@common/quests/story-checklist';
import { validPatchOverview, trimPatchOverviewText } from '@common/quests/story-template';
import { storyProgress } from '@common/dashboard/story-progress';
import { storyTemplateProgress } from '@common/quests/story-group-progress';
import { storyCompletionKey } from '@common/quests/story-guide';
import { StoryTrackingMode } from '@lib/enums/story-tracking.enum';
import { fromCatalog, toCatalog } from '@common/workspace/workspace';
import { encodeEntries, decodeEntries } from '../game-document';
import { validateStoryProgress } from './story-progress.service';

await test('checklist definitions roundtrip through shared persistence without player completion', () => {
    const {entry,data} = storyChecklistFixture();
    entry.storyRowCompletion = {'chest-0':true};
    assert.equal(validPatchOverview(data),true);
    const catalog = toCatalog(entry);
    assert.equal('storyRowCompletion' in catalog,false);
    const saved = decodeEntries(encodeEntries([catalog]),entry.game).find(item => item.id === entry.id)!;
    assert.deepEqual(saved.mainStory,data);
    assert.deepEqual(fromCatalog(saved).mainStory,data);
});
await test('independent checklist completion is private and excluded from parent progress by default', () => {
    const {entry,checklist} = storyChecklistFixture();
    entry.storyRowCompletion = {'earth-shrine':true};
    assert.deepEqual(storyProgress([entry]),{total:1,completed:1,percent:100});
    assert.equal(checklistTasks(entry.mainStory).length,9);
    validateStoryProgress(toCatalog(entry),{completed:false,quantity:0,target:0,storyRowCompletion:{'chest-0':true}},{});
    assert.equal(storyProgress([{...entry,storyRowCompletion:{'chest-0':true}}]).completed,0);
    checklist.includeInParentProgress = true;
    assert.deepEqual(storyProgress([entry]),{total:10,completed:1,percent:10});
    entry.storyRowCompletion['chest-0']=true;
    assert.equal(storyProgress([entry]).completed,2);
    assert.equal(fromCatalog(toCatalog(entry), {completed:true,quantity:0,target:0,storyRowCompletion:entry.storyRowCompletion}).completed,false);
});
await test('included checklists contribute to tracked group totals and progression', () => {
    const {entry,data,row,checklist} = storyChecklistFixture();
    row.groupId='mission';checklist.includeInParentProgress=true;
    data.groups=[{id:'mission',title:'Mission',trackHeaderCompletion:true,headerTask:{id:'header',content:'Mission',contentType:'',patch:'',notes:''}}];
    assert.equal(validPatchOverview(data),true);
    assert.equal(storyTemplateProgress(entry,data).total,11);
    assert.equal(storyTemplateProgress(entry,data).progression.total,11);
});
await test('stable checklist keys survive edits, reordering, deletion and recurrence', () => {
    const {entry,row,checklist} = storyChecklistFixture();
    entry.storyRowCompletion={'chest-0':true};
    checklist.entries.reverse();checklist.entries[0].title='Renamed';
    validateStoryProgress(toCatalog(entry),{completed:false,quantity:0,target:0,storyRowCompletion:entry.storyRowCompletion},{});
    checklist.entries=checklist.entries.filter(item=>item.id!=='chest-0');
    assert.doesNotThrow(()=>validateStoryProgress(toCatalog(entry),{completed:false,quantity:0,target:0,storyRowCompletion:entry.storyRowCompletion},{'chest-0':true}));
    assert.throws(()=>validateStoryProgress(toCatalog(entry),{completed:false,quantity:0,target:0,storyRowCompletion:{'chest-0':true}},{}),/unknown rows/);
    row.context={trackingMode:StoryTrackingMode.Recurring,cycleId:'week-1'};
    assert.equal(storyCompletionKey(entry,checklistTasks(entry.mainStory)[0]),'cycle:week-1:chest-8');
});
await test('checklist validation rejects unsafe links, duplicate IDs, shared completion and invalid layouts', () => {
    for (const mutate of [
        (value: ReturnType<typeof storyChecklistFixture>)=>{value.checklist.columns=4 as 3;},
        (value: ReturnType<typeof storyChecklistFixture>)=>{value.checklist.entries[0].referenceUrl='javascript' + ':alert(1)';},
        (value: ReturnType<typeof storyChecklistFixture>)=>{value.checklist.entries[0].id=value.row.id;},
        (value: ReturnType<typeof storyChecklistFixture>)=>{value.checklist.entries.push({...value.checklist.entries[0]});},
        (value: ReturnType<typeof storyChecklistFixture>)=>{Object.assign(value.checklist.entries[0],{completed:true});},
        (value: ReturnType<typeof storyChecklistFixture>)=>{value.checklist.entries[0].title=' ';},
    ]) {
        const fixture=storyChecklistFixture();mutate(fixture);assert.equal(validPatchOverview(fixture.data),false);
    }
    const {data,checklist}=storyChecklistFixture();
    checklist.entries[1].title=checklist.entries[0].title;
    assert.equal(validPatchOverview(data),true);
    checklist.entries=[];assert.equal(validPatchOverview(data),true);
});
await test('bulk entry creation preserves duplicate titles and trims without placeholder optional fields', () => {
    let id=0;
    const entries=bulkChecklistEntries(' Potion\r\n\n Potion\nEther ',()=>`entry-${id++}`);
    assert.deepEqual(entries,[{id:'entry-0',title:'Potion'},{id:'entry-1',title:'Potion'},{id:'entry-2',title:'Ether'}]);
    const {data,checklist}=storyChecklistFixture();checklist.title=' Chests ';checklist.entries[0].notes=' Note ';
    trimPatchOverviewText(data);assert.equal(checklist.title,'Chests');assert.equal(checklist.entries[0].notes,'Note');
});

await test('turning off header tracking preserves its checklist data while excluding hidden tasks from progress', () => {
    const {entry,data,row,checklist}=storyChecklistFixture();
    row.groupId='mission';delete row.checklists;checklist.includeInParentProgress=true;
    const task={id:'header',content:'Mission',contentType:'',patch:'',notes:'',checklists:[checklist]};
    data.groups=[{id:'mission',title:'Mission',trackHeaderCompletion:true,headerTask:task}];
    assert.equal(checklistTasks(data).length,9);
    data.groups[0].trackHeaderCompletion=false;
    assert.equal(checklistTasks(data).length,0);
    assert.equal(storyProgress([entry]).total,1);
    assert.equal(task.checklists[0].entries.length,9);
    assert.equal(validPatchOverview(data),true);
});

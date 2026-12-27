import {test} from 'node:test';
import assert from 'node:assert/strict';
import {eventFixture} from '@common/testing/event-fixture';
import {EventTaskCategory} from '@lib/enums/event-types.enum';
import {decideObjectives, pendingObjectives, type Inbox} from './objectives';

const event = eventFixture();
const tasks = ['one','two'].map(id => ({candidate:{id,content:id,contentType:EventTaskCategory.Limited,patch:'0',notes:''}}));
const inbox: Inbox = {revision:1,events:[event],dismissed:[],batches:[
    {id:event.id,name:event.name,capturedAt:'today',source:event.url,tasks}
]};
const request = {game:'fgo',id:event.id,revision:1,capturedAt:'today',rows:[{id:'one',title:'Edited'}]};

await test('expired events cannot be approved from an open review', () => {
    const expired = {...inbox,events:[eventFixture('Festival',{endDate:'2000-01-01'})]};
    assert.deepEqual(pendingObjectives('fgo','FGO',expired),[]);
    assert.throws(()=>decideObjectives(expired,{...request,action:'approve'}),/changed/);
});

await test('approval appends only selected titles and rejects stale or forged selections', () => {
    const decision = {...request,action:'approve' as const};
    const next = decideObjectives(inbox,decision);
    assert.equal(next.events[0].content?.rows[0].content,'Edited');
    assert.deepEqual(next.batches[0].tasks,[tasks[1]]);
    assert.throws(()=>decideObjectives(next,decision),/changed/);
    assert.throws(()=>decideObjectives(inbox,{...decision,rows:[{id:'bad',title:'New'}]}),/Unknown/);
    assert.deepEqual(pendingObjectives('fgo','FGO',{...next,batches:inbox.batches})[0].tasks,[tasks[1]]);
});

await test('only rejections persist across scans and neither dismissal changes events', () => {
    for (const action of ['reject','ignore'] as const) {
        const next = decideObjectives(inbox,{...request,action});
        assert.equal(next.events,inbox.events);
        assert.equal(next.batches[0].tasks.length,1);
        assert.equal(pendingObjectives('fgo','FGO',{...next,batches:inbox.batches})[0].tasks.length,action === 'reject'?1:2);
    }
});

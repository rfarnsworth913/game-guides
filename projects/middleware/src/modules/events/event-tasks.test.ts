import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EventTaskCategory } from '@lib/enums/event-types.enum';
import type { EventTask } from '@lib/types/events.type';
import { buildEventTaskPreview } from '@common/events/event-tasks';
import { eventCatalogProjection, validEventDefinition } from '@common/events/event-definition';
import { sharedEventState } from '@common/events/event-progress';
import { eventFixture } from '@common/testing/event-fixture';
import { storyCompletionKey } from '@common/quests/story-guide';

const event = eventFixture('Expedition', {startDate:'2026-12-01',endDate:'2026-12-31'});
function task(id: string): EventTask {
    return {id, content:id, contentType:EventTaskCategory.Story, patch:'1', notes:''};
}

await test('one route plus shared work completes a linked event without copying player data', () => {
    const content = buildEventTaskPreview(event, [
        {candidate:task('intro')},
        {candidate:task('a'), route:'A', prerequisiteIds:['intro']},
        {candidate:{...task('extra'), optional:true}, route:'A'},
        {candidate:task('b'), route:'B'},
    ]);
    assert.equal(validEventDefinition({...event,content}),true);
    assert.equal(content.rows[1].context?.prerequisites?.[0].targetId,'intro');
    const base = eventCatalogProjection({...event,content},'zzz',1);
    const player = {completed:false,quantity:0,target:0,storyRowCompletion:{a:true}};
    assert.equal(sharedEventState(base,player).completed,false);
    const state = sharedEventState(base,{...player,storyRowCompletion:{intro:true,a:true}});
    assert.equal(state.completed,true);
    const entry = {...base,...state};
    const placement = {...entry,kind:'story' as const,category:'events',eventId:event.id,id:'placement'};
    assert.equal(storyCompletionKey(entry,content.rows[1]),'a');
    assert.equal(storyCompletionKey(placement,content.rows[1]),'a');
    assert.equal('completed' in content.rows[1],false);
});

await test('rejects ambiguous identities, invalid windows and prerequisite graphs', () => {
    const a = {candidate:task('a')};
    assert.throws(()=>buildEventTaskPreview(event,[a,a]),/Duplicate/);
    assert.throws(()=>buildEventTaskPreview(event,[{...a,prerequisiteIds:['b']}]),/Unknown/);
    assert.throws(()=>buildEventTaskPreview(event,[{...a,prerequisiteIds:['b']},
        {candidate:task('b'),prerequisiteIds:['a']}]),/Circular/);
    assert.throws(()=>buildEventTaskPreview(event,[{candidate:{...task('a'),context:{
        startDate:'2026-12-21',endDate:'2026-12-20'}}}]),/Invalid/);
});

await test('validates login ordinals separately from translated titles', () => {
    const login = {...task('login'),contentType:EventTaskCategory.Login,loginDay:2};
    assert.equal(buildEventTaskPreview(event,[{candidate:login}]).rows[0].loginDay,2);
    assert.throws(()=>buildEventTaskPreview(event,[{candidate:{...login,loginDay:0}}]),/Invalid/);
    assert.throws(()=>buildEventTaskPreview(event,[{candidate:{...task('story'),loginDay:1}}]),/Invalid/);
});

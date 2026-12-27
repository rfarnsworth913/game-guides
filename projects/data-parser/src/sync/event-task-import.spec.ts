import { describe, expect, it } from 'vitest';
import { eventFixture } from '@common/testing/event-fixture';
import { emptyPatchOverview } from '@common/quests/story-template';
import { eventCatalogProjection } from '@common/events/event-definition';
import { sharedEventState } from '@common/events/event-progress';
import { EventTaskCategory } from '@lib/enums/event-types.enum';
import { appendEventTasks } from '@common/events/event-task-import';

const candidate = {id:'content-row-0123456789abcdef01234567', content:'New task', contentType:EventTaskCategory.Limited, patch:'1', notes:''};
const content = {...emptyPatchOverview(), summary:'Editor text', groups:[{id:'group',title:'Keep me'}],
    rows:[{...candidate,id:'old',groupId:'group',content:'Existing task'}]};
const event = eventFixture('Festival', {}, {source:'editor', content});

describe('reviewed event objective imports', () => {
    it('preserves editor fields, matches titles and prevents duplicate writes', () => {
        const drafts = [{candidate},{candidate:{...candidate,id:'duplicate',content:'Existing Task!'}}];
        const result = appendEventTasks(event,drafts);
        expect(result.source).toBe('editor');
        expect(result.content).toEqual({...content,rows:[...content.rows,candidate]});
        expect(content.rows).toHaveLength(1);
        expect(appendEventTasks(result,drafts)).toBe(result);
        expect(appendEventTasks(result,[{candidate:{...candidate,content:'Revised title'}}])).toBe(result);
    });

    it('keeps previous completion, partial progress and explicit unchecks separate', () => {
        const result = eventCatalogProjection(appendEventTasks(event,[{candidate}]),'hsr',0);
        const player = {completed:true,target:0,quantity:0,storyRowCompletion:{old:true}};
        const done = sharedEventState(result,player);
        expect(done.completed).toBe(true);
        expect(done.storyRowCompletion?.[candidate.id]).toBe(true);
        expect(player.storyRowCompletion).toEqual({old:true});
        expect(sharedEventState(result,{...player,completed:false}).completed).toBe(false);
        expect(sharedEventState(result,{...player,storyRowCompletion:{old:true,[candidate.id]:false}}).completed).toBe(false);
    });

    it('adds route objectives without recreating existing groups', () => {
        const first = appendEventTasks(eventFixture(),[{candidate,route:'A'}]);
        const extra = {...candidate,id:'extra',content:'A second objective'};
        const result = appendEventTasks(first,[{candidate:extra,route:'A'}]);
        expect(result.content?.groups).toHaveLength(1);
        expect(result.content?.groups?.[0].routes?.[0].objectiveIds).toEqual([candidate.id,'extra']);
    });
});

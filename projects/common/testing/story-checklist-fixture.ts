import type { StoryChecklist } from '@lib/types/story-checklist.type';
import type { PatchOverview, StoryTableRow } from '@lib/types/story-template.type';
import type { Entry } from '@lib/types/workspace.type';

/** Unverified development examples only. Never seed into a game catalog. */
export function storyChecklistFixture() {
    const checklist: StoryChecklist = { id: 'treasure-chests', template: 'checklist-grid', title: 'Treasure Chests', icon: 'preset:treasure-chest', columns: 3,
        collapsible: true, showCount: true, showPercentage: true, includeInParentProgress: false,
        entries: ['Potion', 'Ether', 'Phoenix Down', '500 Gil', 'Bronze Shield', 'Antidote × 2', 'Tent', 'Iron Sword', '1,000 Gil']
            .map((title, index) => ({ id: `chest-${index}`, title, ...(index === 2 ? {notes:'Hidden passage'} : {}), ...(index === 4 ? {notes:'Requires key'} : {}),
                ...(index === 7 ? {notes:'Before defeating the boss',missable:true} : {}) })) };
    const row: StoryTableRow = { id: 'earth-shrine', content: 'Earth Shrine', contentType: '', notes: '', patch: '', checklists: [checklist] };
    const data: PatchOverview = { imageUrl:'', imageAlt:'', sourceName:'', sourceUrl:'', rows:[row] };
    const entry: Entry = { id:'tailing-truth', name:'Tailing the Truth', game:'test-game', kind:'story', category:'main-story',
        notes:'', order:0, day:'', rarity:0, members:[], requirements:[], completed:false, quantity:0, target:0, mainStory:data };
    return {checklist,row,data,entry};
}

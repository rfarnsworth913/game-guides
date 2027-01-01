import { checklistTasks } from '@common/quests/story-checklist';
import { EventRecurrence, EventTaskCategory } from '@lib/enums/event-types.enum';
import type { StoryTableRow } from '@lib/types/story-template.type';
import {currentEventState, eventCycle, monthlySpiralAbyss} from './event-definition';
import type { Entry, PlayerState } from '@lib/types/workspace.type';
import { storyCompletionKey, storyRowDone } from '@common/quests/story-guide';
import { hasGroupTracking, storyTasks, storyTemplateProgress, storyRowRole } from '@common/quests/story-group-progress';

const numberedStages = ['Stage 1', 'Stage 2', 'Stage 3', 'Stage 4'];
const starRailStages = new Map([
    ['Pure Fiction', numberedStages],
    ['Apocalyptic Shadow', numberedStages],
    ['Anomaly Arbitration', ['Knight I', 'Knight II', 'Knight III', 'King']],
]);

/** Rotation objectives stay separate from permanent guide content. */
export function cycleObjectives(entry: Omit<Entry, keyof PlayerState>): StoryTableRow[] | undefined {
    const event = entry.eventDefinition;
    if (entry.game === 'hsr' && event?.schedule.recurrence === EventRecurrence.Custom) {
        const cycle = eventCycle(event);
        const prefix = event.name.toLowerCase().replaceAll(' ', '-');
        return starRailStages.get(event.name)?.map((content, index) => ({
            id: `${prefix}-${cycle}-stage-${index + 1}`, content,
            contentType: EventTaskCategory.Stage, patch: '', notes: '',
        }));
    }
    if (entry.game !== 'genshin' || !event || !monthlySpiralAbyss(event)) {return globalThis.undefined;}
    const cycle = eventCycle(event);
    return [9, 10, 11, 12].map(floor => ({
        id: 'abyss-' + cycle + '-floor-' + floor, content: 'Floor ' + floor,
        contentType: EventTaskCategory.Stage, patch: '', notes: '',
    }));
}

export const eventObjectives = (entry: Omit<Entry, keyof PlayerState>) => cycleObjectives(entry) ?? permanentObjectives(entry);
const permanentObjectives = (entry: Omit<Entry, keyof PlayerState>) => hasGroupTracking(entry.eventStory) ? storyTasks(entry as Entry, entry.eventStory).filter(row => storyRowRole(entry as Entry, row, entry.eventStory) !== 'optional') : [...entry.eventStory?.rows.filter(row => (!row.rowType || row.rowType === 'quest') && !row.optional) ?? [], ...checklistTasks(entry.eventStory, true)];
export function eventProgress(entry: Entry) {
    const rows = eventObjectives(entry);
    if (hasGroupTracking(entry.eventStory) && !cycleObjectives(entry)) {
        const progression = storyTemplateProgress(entry, entry.eventStory).progression;
        const optional = storyTasks(entry, entry.eventStory).filter(row => storyRowRole(entry, row, entry.eventStory) === 'optional');
        return { total: progression.total, completed: progression.completed, canComplete: rows.every(row => storyCompletionKey(entry, row) !== null), optionalTotal: optional.length, optionalCompleted: optional.filter(row => storyRowDone(entry, row)).length };
    }
    const completed = rows.filter(row => storyRowDone(entry, row)).length;
    const optional = entry.eventStory?.rows.filter(row => (!row.rowType || row.rowType === 'quest') && row.optional) ?? [];
    return { total: rows.length, completed, canComplete: rows.every(row => storyCompletionKey(entry, row) !== null), optionalTotal: optional.length, optionalCompleted: optional.filter(row => storyRowDone(entry, row)).length };
}
export function setEventCompletion(entry: Omit<Entry, keyof PlayerState>, completed: boolean, state: PlayerState): PlayerState {
    const storyRowCompletion = { ...state.storyRowCompletion };
    for (const row of eventObjectives(entry)) {
        const key = storyCompletionKey(entry as Entry, row);
        if (key === null) {throw new Error('Set an event cycle ID before changing its completion.');}
        storyRowCompletion[key] = completed;
    }
    return { ...state, completed, ...(entry.eventDefinition && eventCycle(entry.eventDefinition) ? {eventCycle:eventCycle(entry.eventDefinition)} : {}), ...(eventObjectives(entry).length ? { storyRowCompletion } : {}) };
}

/** Canonical event progress wins; placement history is a read-only fallback until the next save. */
export function sharedEventState(entry: Omit<Entry, keyof PlayerState>, current?: PlayerState, placementStates: PlayerState[] = []): PlayerState {
    current = currentEventState(entry.eventDefinition, current);
    const state: PlayerState = { completed: false, quantity: 0, target: 90, ...current };
    if (current?.storyRowCompletion === globalThis.undefined) {
        const history: Record<string, boolean> = {};
        for (const previous of placementStates) {for (const [id, done] of Object.entries(previous.storyRowCompletion ?? {})) {history[id] = history[id] || done;}}
        if (Object.keys(history).length) {state.storyRowCompletion = history;}
        if (!cycleObjectives(entry) && (current?.completed || (!current && placementStates.some(previous => previous.completed))) && eventObjectives(entry).every(row => storyCompletionKey(entry as Entry, row) !== null)) {
            return setEventCompletion(entry, true, state);
        }
    }
    const rows = eventObjectives(entry);
    // A completed event can acquire parser objectives after its original check-off.
    // Carry completion forward only for missing imported keys, never an explicit uncheck.
    if (current?.completed && current.storyRowCompletion) {
        const history = { ...current.storyRowCompletion };
        for (const row of rows) {
            if (!/^content-row-[a-f0-9]{24}$/.test(row.id)) {continue;}
            const key = storyCompletionKey(entry as Entry, row);
            if (key !== null && !Object.hasOwn(history, key)) {history[key] = true;}
        }
        state.storyRowCompletion = history;
    }
    if (hasGroupTracking(entry.eventStory) && !cycleObjectives(entry)) {
        const progress = storyTemplateProgress({ ...entry, ...state } as Entry, entry.eventStory).progression;
        state.completed = progress.total > 0 && progress.completed === progress.total;
    } else if (rows.length) {state.completed = rows.every(row => storyRowDone({ ...entry, ...state } as Entry, row));}
    return state;
}

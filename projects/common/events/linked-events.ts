import type { Entry, PlayerState } from '@lib/types/workspace.type';
import { EventRecurrence } from '@lib/enums/event-types.enum';
import type { Event } from '@lib/types/events.type';
import { currentEventState, eventCycle, eventDateText } from './event-definition';
import { setEventCompletion } from './event-progress';

/** Source configuration: these two HSR activities share one weekly reward/completion. */
export function configureWeeklyEventLinks(events: readonly Event[], game: string): Event[] {
    if (game !== 'hsr') { return [...events]; }
    const names = ['Currency Wars', 'Simulated Universe'];
    const pair = names.map(name => events.filter(event => event.name === name && event.schedule.recurrence === EventRecurrence.WeeklyLinked));
    if (pair.some(matches => matches.length > 1)) { throw new Error('Ambiguous HSR weekly activities; resolve duplicates before linking.'); }
    if (pair.some(matches => matches.length === 0)) { return [...events]; }
    const [first, second] = pair.map(matches => matches[0]);
    return events.map(event => {
        const target = event.id === first.id ? second : event.id === second.id ? first : null;
        if (!target) { return event; }
        if (event.linkedEventId && event.linkedEventId !== target.id) { throw new Error('HSR weekly activity already has a different completion link.'); }
        return { ...event, linkedEventId: target.id };
    });
}

/** Explicit links are undirected completion relationships, scoped to the same game and weekly cycle. */
function linkedGroups(entries: readonly Omit<Entry, keyof PlayerState>[]): Omit<Entry, keyof PlayerState>[][] {
    const events = entries.filter(entry => entry.kind === 'events' && entry.eventDefinition?.schedule.recurrence === EventRecurrence.WeeklyLinked);
    const key = (entry: Omit<Entry, keyof PlayerState>) => `${entry.game}/${entry.id}`;
    const sameWeek = (a: Event, b: Event) => !!a.schedule.startDate && !!a.schedule.endDate && !!eventCycle(a) && eventCycle(a) === eventCycle(b)
        && eventDateText(a.schedule.endDate) === eventDateText(b.schedule.endDate)
        && a.schedule.resetDayOfWeek === b.schedule.resetDayOfWeek
        && JSON.stringify(a.schedule.resetClock) === JSON.stringify(b.schedule.resetClock);
    const visited = new Set<string>(), groups: Omit<Entry, keyof PlayerState>[][] = [];
    for (const event of events) {
        if (visited.has(key(event))) { continue; }
        const group: Omit<Entry, keyof PlayerState>[] = [], queue = [event];
        while (queue.length) {
            const item = queue.pop()!;
            if (visited.has(key(item))) { continue; }
            visited.add(key(item)); group.push(item);
            queue.push(...events.filter(other => !visited.has(key(other)) && other.game === item.game
                && (item.eventDefinition!.linkedEventId === other.id || other.eventDefinition!.linkedEventId === item.id)
                && sameWeek(item.eventDefinition!, other.eventDefinition!)));
        }
        if (group.length > 1) { groups.push(group); }
    }
    return groups;
}

/** Apply one explicit completion choice atomically, preserving each activity's own quantities and optional objectives. */
export function linkedEventCompletionChanges(entries: readonly Omit<Entry, keyof PlayerState>[], requested: Record<string, PlayerState>, previous: Record<string, PlayerState>): Record<string, PlayerState> {
    const result = { ...requested };
    for (const group of linkedGroups(entries)) {
        const explicit = group.flatMap(entry => requested[`${entry.game}/${entry.id}`] ? [requested[`${entry.game}/${entry.id}`]] : []);
        if (!explicit.length) { continue; }
        if (explicit.some(state => state.eventCycle && state.eventCycle !== eventCycle(group[0].eventDefinition!))) { throw new Error('Linked event has entered a new weekly cycle. Reload before updating completion.'); }
        if (explicit.some(state => state.completed !== explicit[0].completed)) { throw new Error('Conflicting completion updates for linked weekly events.'); }
        for (const entry of group) {
            const key = `${entry.game}/${entry.id}`;
            const current = currentEventState(entry.eventDefinition, result[key] ?? previous[key]) ?? { completed: false, quantity: 0, target: 90 };
            result[key] = requested[key]
                ? { ...requested[key], eventCycle: eventCycle(entry.eventDefinition!) }
                : setEventCompletion(entry, explicit[0].completed, current);
        }
    }
    return result;
}

/** Older same-week progress on either activity restores the pair; previous weeks never carry forward. */
export function linkedEventDisplayStates(entries: readonly Omit<Entry, keyof PlayerState>[], states: Map<string, PlayerState>): Map<string, PlayerState> {
    const result = new Map(states);
    for (const entry of entries.filter(entry => entry.kind === 'events')) {
        const state = currentEventState(entry.eventDefinition, states.get(entry.id));
        if (state) { result.set(entry.id, state); }
    }
    for (const group of linkedGroups(entries)) {
        const completed = group.some(entry => currentEventState(entry.eventDefinition, states.get(entry.id))?.completed);
        if (!completed) { continue; }
        for (const entry of group) {
            const current = currentEventState(entry.eventDefinition, states.get(entry.id)) ?? { completed: false, quantity: 0, target: 90 };
            result.set(entry.id, setEventCompletion(entry, true, current));
        }
    }
    return result;
}

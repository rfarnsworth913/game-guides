import { EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import type { Event, EventClassification } from '@lib/types/events.type';
import { eventDefinitionId } from './source-id';
import { classifyGameEvent, genshinEventTitle } from '@common/events/event-classification';

/** Source adapters supply confirmed dates; only configured reset rules repeat. */
export function sourceEvent(game: string, name: string, url: string, startDate: string, endDate: string | null, classification: EventClassification, banner?: string): Event {
    if (game === 'genshin') {name = genshinEventTitle(name);}
    const recurrence = endDate && classification.type === EventType.EndGame ? EventRecurrence.Custom : EventRecurrence.None;
    return { id: eventDefinitionId(game, name, recurrence === EventRecurrence.None ? `${url}#${startDate}/${endDate}` : url),
        name, url, version: '0', source: 'parser', classification: classifyGameEvent(game, name, classification),
        schedule: { startDate, endDate, recurrence }, ...(banner ? { banner } : {}) };
}

import { emptyPatchOverview } from '@common/quests/story-template';
import { EntityType } from '@common/workspace/entity-id';
import { sourceId } from '@common/workspace/source-id';
import { EventAvailability, EventTaskCategory, EventType } from '@lib/enums/event-types.enum';
import type { Event } from '@lib/types/events.type';
import { sourceEvent } from './event-source';

// The wiki event table omits permanent activities and some reward windows.
export function missingWuwaEvents(known: readonly Event[], now: Date): Event[] {
    const start = '2026-12-22';
    const today = new Date(now.getTime() - 5 * 3600000).toISOString().slice(0,10);
    if (today < start) {return [];}
    const events: Event[] = [];
    const guide = 'https://tooltip.gg/wuthering-waves/events/';
    function add(name: string, subType: string, url: string, end: string | null, type = EventType.Activity) {
        if ((end && today > end) || known.some(item => item.name.trim().toLowerCase() === name.toLowerCase() &&
            (!end || !item.schedule.endDate || new Date(item.schedule.endDate) >= new Date(start)))) {return;}
        const event = sourceEvent('wuwa', name, url, start, end, {
            type, subType, availability: end ? EventAvailability.Limited : EventAvailability.Permanent
        });
        event.version = '4.0';
        events.push(event);
        return event;
    }
    add('Square Up: Game of Fate', 'Limited Rewards', 'https://wutheringwaves.wiki.gg/wiki/Square_Up%3A_Game_of_Fate', '2027-02-01');
    add('Buffalo Gold Rush', 'Exploration', guide + '#:~:text=Buffalo%20Gold%20Rush', null);
    add('New Fed, Old Scars', 'Camera', guide + '#:~:text=New%20Fed%2C%20Old%20Scars', null);
    add('Mechsuit Prime', 'Combat', guide + '#:~:text=Mechsuit%20Prime', null, EventType.Combat);
    add('Tactical Hologram', 'Combat', 'https://wutheringwaves.wiki.gg/wiki/Version/4.0#Tactical_Hologram', null, EventType.EndGame);
    const trial = add('Ascendant Aces', 'Character Trial', 'https://outputlag.com/guides/wuthering-waves-4-0/', '2027-01-14');
    if (trial) {
        trial.content = {...emptyPatchOverview(), rows: ['Anna','Aemeath','Mornye'].map(content => ({
            id: sourceId(EntityType.ContentRow, trial.id + '/' + content), content,
            contentType: EventTaskCategory.CharacterTrial, patch: trial.version, notes: ''
        }))};
    }
    return events;
}

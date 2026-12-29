import { isBonusDrop } from './bonus-drops';
import { EVENT_SCHEDULES } from '@lib/constants/event-schedules.constants';
import { EventAvailability, EventRecurrence } from '@lib/enums/event-types.enum';
import type { Entry } from '@lib/types/workspace.type';

const day = 86400000;
const iso = (time: number) => new Date(time).toISOString().slice(0,10);

export function bonusDays(entry: Pick<Entry,'game'|'name'|'eventDefinition'|'storyRowCompletion'>, now: number) {
    const event = entry.eventDefinition;
    if (!event || event.schedule.recurrence !== EventRecurrence.None || event.classification.availability !== EventAvailability.Limited ||
        !isBonusDrop(entry.game, entry.name, event.classification.subType)) {return null;}
    const {startDate,endDate,resetClock} = event.schedule;
    const clock = resetClock ?? EVENT_SCHEDULES[entry.game];
    if (!startDate || !endDate || !clock) {return null;}
    const offset = ((clock.hour * 60 + clock.minute - clock.utcOffset) * 60 + clock.second) * 1000;
    const boundary = (value: Date | string, end: boolean) => typeof value === 'string' && /^\d{4}-\d\d-\d\d$/.test(value)
        ? Date.parse(value) + offset + (end ? day : 0) : new Date(value).getTime();
    const start = boundary(startDate,false), end = boundary(endDate,true);
    if (!(end > start)) {return null;}
    const first = Math.floor((start-offset)/day), last = Math.floor((end-1-offset)/day);
    const current = Math.floor((now-offset)/day);
    const keyFor = (index: number) => 'bonus-' + iso(index*day);
    const total = last-first+1;
    const active = now >= start && now < end;
    const key = active ? keyFor(current) : null;
    const firstKey = keyFor(first), lastKey = keyFor(last);
    const completed = Object.entries(entry.storyRowCompletion ?? {}).filter(([id,done]) =>
        done && id.startsWith('bonus-') && id >= firstKey && id <= lastKey).length;
    return {start,end,first,last,current,key,total,completed,keyFor,offset,
        done: key ? !!entry.storyRowCompletion?.[key] : completed === total,
        reset: Math.min(end,(current+1)*day+offset)};
}

export function withBonusProgress(entry: Entry, now: number): Entry {
    const bonus = bonusDays(entry,now);
    return bonus ? {...entry,completed:bonus.done} : entry;
}

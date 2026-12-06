import { EventAvailability, EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import type { Event } from '@lib/types/events.type';
export function eventFixture(name = 'Festival', schedule: Partial<Event['schedule']> = {}, patch: Partial<Event> = {}): Event {
    const recurrence = schedule.recurrence ?? EventRecurrence.None;
    const automatic = ![EventRecurrence.None, EventRecurrence.Custom].includes(recurrence);
    return { id: name.toLowerCase().replaceAll(' ', '-'), name, url: 'https://example.com/event', version: '0', source: 'parser',
        classification: { type: EventType.Activity, availability: automatic ? EventAvailability.Permanent : EventAvailability.Limited },
        schedule: { startDate: null, endDate: null, recurrence,
            ...(automatic ? { resetClock: { hour: 4, minute: 0, second: 0, utcOffset: -300 } } : {}),
            ...([EventRecurrence.Weekly, EventRecurrence.WeeklyLinked].includes(recurrence) ? { resetDayOfWeek: 1 } : {}),
            ...(recurrence === EventRecurrence.Monthly ? { resetDayOfMonth: 1 } : {}), ...schedule }, ...patch };
}

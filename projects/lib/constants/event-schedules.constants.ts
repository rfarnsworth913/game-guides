import type { EventSchedule } from '@lib/types/events.type';

/** Shared parser/UI reset clocks. Offsets describe configured servers, not the viewer's timezone. */
export const EVENT_SCHEDULES: Readonly<Record<string, NonNullable<EventSchedule["resetClock"]>>> = {
    endfield: { utcOffset: -300, hour: 4, minute: 0, second: 0 },
    fgo: { utcOffset: 0, hour: 0, minute: 0, second: 0 },
    genshin: { utcOffset: -300, hour: 4, minute: 0, second: 0 },
    gf2: { utcOffset: -240, hour: 5, minute: 0, second: 0 },
    hsr: { utcOffset: -300, hour: 4, minute: 0, second: 0 },
    nte: { utcOffset: -300, hour: 5, minute: 0, second: 0 },
    'silver-palace': { utcOffset: -300, hour: 4, minute: 0, second: 0 },
    wuwa: { utcOffset: -300, hour: 4, minute: 0, second: 0 },
    zzz: { utcOffset: -300, hour: 4, minute: 0, second: 0 },
};

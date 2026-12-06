import { describe, expect, it } from "vitest";
import { eventBoundary } from "@common/events/event-dates";
import { EVENT_SCHEDULES } from "@lib/constants/event-schedules.constants";
import { GAME_PROFILES } from "./game-profiles";
import { recurringEvents } from "./recurring-events";
import { EventRecurrence } from "@lib/enums/event-types.enum";

describe("shared event calendar boundaries", () => {
    it("keeps a server-generated daily on its labeled local calendar day", () => {
        const profile = GAME_PROFILES.find(game => game.id === "fgo")!;
        const now = new Date(2026, 10, 22, 12);
        const daily = recurringEvents(profile, now).find(event => event.schedule.recurrence === EventRecurrence.Daily)!;
        expect(eventBoundary(String(daily.schedule.startDate), false)!.getTime()).toBeLessThanOrEqual(now.getTime());
        expect(eventBoundary(String(daily.schedule.endDate), true)!.getTime()).toBeGreaterThan(now.getTime());
    });
    it.each(Object.keys(EVENT_SCHEDULES))("ends %s date-only tasks at 23:59 without shifting them to another day", game => {
        expect(eventBoundary("2026-11-23", false)).toEqual(new Date(2026, 10, 23));
        expect(eventBoundary("2026-11-23", true)).toEqual(new Date(2026, 10, 23, 23, 59));
        expect(EVENT_SCHEDULES["nte"].hour).toBe(5);
    });
    it("preserves timestamp instants and local-calendar periods", () => {
        expect(eventBoundary("2026-11-21T04:00:00-05:00", true)?.toISOString()).toBe("2026-11-21T09:00:00.000Z");
        expect(eventBoundary("2026-11-21")).toEqual(new Date(2026, 10, 21));
        expect(eventBoundary("2026-11-21", true)).toEqual(new Date(2026, 10, 21, 23, 59));
        expect(eventBoundary("2026-02-30", false)).toBeNull();

    });
});

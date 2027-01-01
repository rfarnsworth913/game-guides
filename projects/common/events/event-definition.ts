import type { Entry, PlayerState } from '@lib/types/workspace.type';
import { eventScheduleIssues } from "./event-schedule-validation";
import { validPatchOverview } from "@common/quests/story-template";
import { guideUrl } from "@common/characters/characters";
import { EventAvailability, EventRecurrence, EventType } from "@lib/enums/event-types.enum";
import type { Event } from "@lib/types/events.type";

const text = (value: unknown): string => (typeof value === 'string' ? value : '');
export const eventDateText = (value: unknown): string => (value instanceof Date ? value.toISOString() : text(value));
/** A period change invalidates personal completion and scheduling without retaining old catalog occurrences. */
export function eventCycle (event: Event): string | undefined {
    return event.schedule.recurrence === EventRecurrence.None ? globalThis.undefined
        : `cycle-${eventDateText(event.schedule.startDate).replace(/[^0-9A-Za-z-]/g, "-") || "undated"}`;
}

/** Calendar filter label derived from classification and recurrence. */
export function eventCategory (event: Event): string {
    const { type, subType, availability } = event.classification;
    if (type === EventType.EndGame) { return "end-game"; }
    if ([EventType.Banner, EventType.BattlePass].includes(type)) { return type; }
    if (event.schedule.recurrence !== EventRecurrence.None) { return event.schedule.recurrence; }
    if (["web", "tcg", "crafting"].includes(subType ?? "")) { return subType!; }
    return availability === EventAvailability.Permanent ? "permanent" : "temporary";
}

/** Validate shared event dates, classification and reset bounds at API boundaries. */
export function validEventDefinition (input: unknown): input is Event {
    if (!input || typeof input !== "object" || Array.isArray(input)) { return false; }
    const event = input as Event;
    const { schedule } = event;
    const allowed = new Set(["id", "name", "url", "version", "banner", "schedule", "classification", "linkedEventId", "content", "source"]);
    if (!Object.keys(event).every(field => allowed.has(field))) { return false; }
    if (event.linkedEventId !== globalThis.undefined && (typeof event.linkedEventId !== "string" || event.linkedEventId.length > 300)) { return false; }

    if (event.content && !validPatchOverview(event.content)) { return false; }
    return typeof event.id === "string" && !!event.id && event.id.length <= 300 && typeof event.name === "string" && !!event.name.trim() && event.name.length <= 500
        && typeof event.url === "string" && event.url.length <= 4000 && (!event.url || guideUrl(event.url)) && typeof event.version === "string" && event.version.length <= 100
        && !!event.classification && Object.values(EventType).includes(event.classification.type) && Object.values(EventAvailability).includes(event.classification.availability)
        && (event.classification.subType === globalThis.undefined || typeof event.classification.subType === "string" && event.classification.subType.length <= 160)
        && eventScheduleIssues(schedule).length === 0
        && (event.source === globalThis.undefined || ["parser", "editor"].includes(event.source))
        && (event.banner === globalThis.undefined || typeof event.banner === "string")
;
}

/** Existing screens use a flat projection; the stored event remains the canonical definition. */
export function eventCatalogProjection (event: Event, game: string, order: number): Omit<Entry, keyof PlayerState> {
    return {
        id: event.id,
        game,
        kind: "events",
        name: event.name,
        notes: event.content?.summary ?? "",
        category: eventCategory(event),
        eventDefinition: event,
        wikiUrl: event.url,
        icon: event.banner ?? "",
        ...event.content ? { eventStory: event.content } : {},
        order,
        rarity: 1,
        members: [],
        requirements: [],
        day: ""
    };
}

export function monthlySpiralAbyss(event?: Event): boolean {
    return event?.name === 'Spiral Abyss' && event.schedule.recurrence === EventRecurrence.Monthly;
}

/** Discard completion from an earlier reset cycle. */
export function currentEventState (event: Event | undefined, state?: PlayerState): PlayerState | undefined {
    const cycle = event && eventCycle(event);
    if (!cycle || state?.eventCycle === cycle) { return state; }
    const reset = { completed: false, quantity: 0, target: state?.target ?? 90, eventCycle: cycle };
    if (monthlySpiralAbyss(event) && state?.storyRowCompletion) {
        // Only the unlock and corridor belong to the permanent guide.
        const permanent = new Set(event?.content?.rows.map(row => row.id));
        return { ...reset, storyRowCompletion: Object.fromEntries(
            Object.entries(state.storyRowCompletion).filter(([id]) => permanent.has(id)),
        ) };
    }
    return reset;
}

/** Editor changes are projected back into the definition, preserving the reset policy and stable ID. */
export function eventFromCatalog (entry: Omit<Entry, keyof PlayerState>): Event {
    const base = entry.eventDefinition;
    if (!base) { throw new Error(`Missing event definition for ${entry.id}.`); }
    const content = entry.eventStory ? { ...structuredClone(entry.eventStory), summary: entry.notes } : base.content;
    return {
        ...base,
        id: entry.id,
        name: entry.name,
        url: entry.wikiUrl ?? base.url,
        ...(entry.icon || content?.imageUrl || base.banner ? { banner: entry.icon || content?.imageUrl || base.banner } : {}),
        ...content ? { content } : {}
    };
}

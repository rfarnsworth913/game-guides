import type { EventAvailability, EventRecurrence, EventTaskCategory, EventType } from "@lib/enums";
import type { PatchOverview, StoryTableRow } from "./story-template.type";

/** Stored in Event.content.rows. A linked Story Guide uses the same eventId and row ID.
 * Dates and prerequisites live in context. Only player progress stores completion. */
export type EventTask = StoryTableRow & {
    contentType: EventTaskCategory;
    rowType?: "quest";
};

/** Input to the review preview. Route labels and local dependencies become story references. */
export type EventTaskDraft = {
    candidate: EventTask;
    route?: string;
    prerequisiteIds?: string[];
};


export type Event = {
    name: string;                                          // The title of the event
    url: string;                                           // The URL of the event
    id: string;                                            // The unique identifier of the event
    version: string;                                       // Version the event was introduced
    source?: "parser" | "editor";                          // Parsers must not replace editor-owned content

    banner?: string;                                       // The banner image URL of the event

    schedule: EventSchedule;                               // The schedule of the event

    classification: EventClassification;                   // The classification of the event
    linkedEventId?: string;                                // Used when a weekly-linked event is associated with another event

    content?: PatchOverview;                               // Shared objectives, groups, requirements and notes
};

export type EventClassification = {
    type: EventType;                                       // Event Type
    subType?: string;                                      // Event Subtype (generally defined by the game)

    availability: EventAvailability;                       // Event Availability
};

export type EventSchedule = {
    startDate: string | Date | null;                       // The start date of the event schedule (current occurrence)
    estimatedEndDate?: true; // Rolling deadline for a started event with an unannounced end.
    endDate: string | Date | null;                         // The end date of the event schedule (current occurrence)

    recurrence: EventRecurrence;                           // The recurrence pattern of the event schedule (if applicable)
    resetDayOfWeek?: number;                               // The day of the week when the event schedule resets (0 = Sunday, 1 = Monday, etc.)
    resetDayOfMonth?: number;                              // The day of the month when the event schedule resets

    resetClock?: {
        hour: number;                                       // The hour when the event schedule resets
        minute: number;                                     // The minute when the event schedule resets
        second: number;                                     // The second when the event schedule resets
        utcOffset: number;                                  // The UTC offset in minutes for the event schedule reset time
    };
};

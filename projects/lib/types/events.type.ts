import { EVENT_SUB_TYPES, EVENT_TYPES } from "../constants/events.constants";


export type Event = {
    name: string;                                          // The title of the event
    url: string;                                           // The URL of the event
    id: string;                                            // The unique identifier of the event
    version: string;                                       // Version the event was introduced

    banner?: string;                                       // The banner image URL of the event

    startDate: string | Date | null;                       // The start date of the event
    endDate: string | Date | null;                         // The end date of the event

    eventType: (typeof EVENT_TYPES)[number];               // The type of the event
    eventSubType: (typeof EVENT_SUB_TYPES)[number];        // The subtype of the event
    linkedEventId?: string;                                // Used when a weekly-linked event is associated with another event
};

import type { GearSourceReview } from "@lib/types/gear-source.type";
import type { Event, Version } from "@lib/types";
import type { CollectibleSourceReview, StorySourceReview, YouTubeStoryReview } from "@lib/types/content-review.type";

export type Recurrence = {
    title: string;
    url: string;
    cadence: "daily" | "weekly" | "monthly" | "biweekly";
    anchor?: string;
    resetClock?: Event["schedule"]["resetClock"];
    day?: number;
    type: Event["classification"]["type"];
    subType?: string;
    linked?: boolean;
};
export type GameProfile = {
    recurringOnly?: boolean;
    id: string;
    name: string;
    resetClock: NonNullable<Event["schedule"]["resetClock"]>;
    recurring: Array<Recurrence>;
};
export type Link = { text: string; url: string; title: string };
export type SourceImage = { url: string; alt: string; rarity?: number };
export type Cell = { text: string; links: Array<Link>; images?: Array<SourceImage> };
export type YouTubeListingScan = { mode: "incremental" | "full"; knownVideoIds: Array<string>; baselineOnly?: boolean };
export type SourcePage = { url: string; title: string; text: string; links: Array<Link>;
    infobox?: Array<{ label: string; value: string; links?: Array<Link> }>;
    infoboxText?: string;
    infoboxImages?: Array<SourceImage>;
    youtubeListing?: { mode: "incremental" | "full"; reachedEnd: boolean; stoppedAtKnown: boolean };
    sections?: Array<{heading: string; level?: number; anchor?: string; text: string; links: Array<Link>; listLinks?: Array<Link>; unlinkedTitles?: Array<string>}>; tables: Array<{
    heading: string; headers: Array<string>; rows: Array<Array<Cell>>; periods?: Array<string>; headerLinks?: Array<Link>; sectionPath?: Array<string>;
}> };
export type SkippedRow = {title: string; period: string; reason: string};
export type SourceOutcome = { id: string; url: string; status: "ok" | "failed"; count: number; error?: string; skipped?: Array<SkippedRow> };
export type GameReport = { game: string; name: string; status: "ok" | "failed"; version?: Version; events?: Array<Event>; gearReviews?: Array<{ review: GearSourceReview; fetched: boolean }>; storySourceReviews?: Array<StorySourceReview>; collectibleReviews?: Array<{ review: CollectibleSourceReview; fetched: boolean }>; videoReview?: YouTubeStoryReview; videoReviews?: Array<YouTubeStoryReview>; recurring: number; dynamic: number; sources: Array<SourceOutcome>; errors: Array<string> };
export type ImportService = {
    storedEvents?: (name: string) => Promise<Event[]>;
    addRecords: (name: string, topic: string, records: Array<Event>) => Promise<void>;
    updateVersion: (name: string, version: Version) => Promise<boolean>;
    disconnect: () => Promise<void>;
};

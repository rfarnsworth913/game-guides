import type { Collectible, CollectibleCategory } from "./collectibles.type";
import type { Version } from "./version.type";
import type { EventTaskDraft } from './events.type';
export type ObjectiveBatch = {
    id: string; name: string; source: string; capturedAt: string;
    tasks: (EventTaskDraft & {needsTimingReview?: boolean})[];
};
export type ObjectiveReview = ObjectiveBatch & {
    game: string; gameName: string; existing: string[]; revision: number;
};
export type ObjectiveDecision = {
    game: string; id: string; revision: number; capturedAt: string;
    action: 'approve' | 'ignore' | 'reject';
    rows: {id: string; title: string}[];
};
/** Read-only discovery evidence. Candidates are not confirmed missing catalog records. */
export type ContentReviewRow = {
    id: string;
    gameId: string;
    gameName: string;
    title: string;
    url: string;
    sourceUrl: string;
    system: string;
    category: string;
    status: "needs-comparison" | "needs-review" | "failed" | "pending";
    capturedAt: string;
    detail: string;
};

export type ContentReviewData = {
    objectives?: ObjectiveReview[];
    scannedAt: string;
    available: boolean;
    games: Array<{ id: string; name: string }>;
    sources: Array<ContentReviewRow>;
    items: Array<ContentReviewRow>;
};

export type CollectibleSourceReview = {
    sourceId: string;
    gameId: string;
    sourceUrl: string;
    description: string;
    patchKey: string;
    version: Version;
    scannedAt: string;
    comparedAt: string;
    category: Omit<CollectibleCategory, "collectibles">;
    items: Array<Collectible & { matched: boolean }>;
};

/** Accumulated public discoveries and per-channel scan coverage. */
export type YouTubeStoryReview = {
    sourceId?: string;
    description?: string;
    category?: string;
    gameId: string;
    sourceUrl: string;
    scannedAt: string;
    coverage: "latest-listings" | "full-history" | "since-last-scan";
    scanMode?: "incremental" | "full";
    fullHistoryScannedAt?: string;
    previousScanAt?: string;
    listingVideoIds?: Record<string, Array<string>>;
    contentPolicy?: "videos-only" | "videos-and-shorts";
    comparisonPerformed: boolean;
    videos: Array<{ videoId: string; title: string; url: string; firstSeenAt: string; matched: boolean | null }>;
};


/** Successful section extraction and URL comparison; no shared story or player writes. */
export type StorySourceReview = {
    sourceId: string;
    gameId: string;
    sourceUrl: string;
    description: string;
    system: string;
    category: string;
    sectionHeading: string;
    unlinkedItems?: Array<{ title: string }>;
    patchKey?: string;
    version?: Version;
    comparedAt?: string;
    scannedAt: string;
    comparisonPerformed: boolean;
    items: Array<{ id: string; title: string; url: string; matched: boolean | null }>;
};

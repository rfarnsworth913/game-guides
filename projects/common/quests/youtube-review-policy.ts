import type { YouTubeStoryReview } from "@lib/types/content-review.type";
import { YOUTUBE_STORY_SOURCES } from "@lib/constants/story-video-sources.constants";
import { STORY_VIDEO_EXCLUSIONS } from "@lib/constants/story-video-exclusions.constants";
import { youtubeVideoId } from "./youtube-video";

export function ignoredYouTubeVideo(url: string): boolean {
    const id = youtubeVideoId(url);
    return id !== null && Object.hasOwn(STORY_VIDEO_EXCLUSIONS, id);
}

/** Shorts are opt-in per managed channel; all other channels retain the default. */
export function includesYouTubeShorts (sourceUrl: string): boolean {
    return YOUTUBE_STORY_SOURCES.some(source => source.url === sourceUrl && "includeShorts" in source && source.includeShorts);
}

/** Existing guide identities remain valid; discovery follows the channel's format policy. */
export function excludedYouTubeFormat(url: string, sourceUrl = ""): boolean {
    if (!youtubeVideoId(url)) { return false; }
    try { return /^\/live(?:\/|$)/.test(new URL(url).pathname) || (!includesYouTubeShorts(sourceUrl) && /^\/shorts(?:\/|$)/.test(new URL(url).pathname)); }
    catch { return false; }
}

/** Filter saved reviews using permitted listing evidence, including channel-specific Shorts. */
export function videosOnlyReview(review: YouTubeStoryReview): YouTubeStoryReview {
    const includeShorts = includesYouTubeShorts(review.sourceUrl);
    const verified = Array.isArray(review.listingVideoIds?.["videos"]) || review.contentPolicy === "videos-only";
    const ids = new Set(review.listingVideoIds?.["videos"] ?? (review.contentPolicy === "videos-only" ? review.videos.map(video => video.videoId) : []));
    if (includeShorts) { for (const id of review.listingVideoIds?.["shorts"] ?? []) { ids.add(id); } }
    const videos = review.videos.filter(video => ids.has(video.videoId) && !excludedYouTubeFormat(video.url, review.sourceUrl) && !ignoredYouTubeVideo(video.url));
    return { ...review, contentPolicy: includeShorts ? "videos-and-shorts" : "videos-only", videos,
        listingVideoIds: { videos: review.listingVideoIds?.["videos"] ?? [...ids], ...(includeShorts && review.listingVideoIds?.["shorts"] ? { shorts: review.listingVideoIds["shorts"] } : {}) },
        fullHistoryScannedAt: verified && (!includeShorts || Array.isArray(review.listingVideoIds?.["shorts"])) ? review.fullHistoryScannedAt : globalThis.undefined,
    };
}

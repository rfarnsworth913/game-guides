import type { YouTubeStoryReview } from "@lib/types/content-review.type";
import { STORY_VIDEO_EXCLUSIONS } from "@lib/constants/story-video-exclusions.constants";
import { youtubeVideoId } from "./youtube-video";

export function ignoredYouTubeVideo(url: string): boolean {
    const id = youtubeVideoId(url);
    return id !== null && Object.hasOwn(STORY_VIDEO_EXCLUSIONS, id);
}

/** URL identities remain supported for existing guide links; discovery excludes these formats. */
export function excludedYouTubeFormat(url: string): boolean {
    if (!youtubeVideoId(url)) { return false; }
    try { return /^\/(?:shorts|live)(?:\/|$)/.test(new URL(url).pathname); }
    catch { return false; }
}

/** Positive Videos-tab evidence takes precedence over overlapping recommendations on other tabs. */
export function videosOnlyReview(review: YouTubeStoryReview): YouTubeStoryReview {
    const verified = Array.isArray(review.listingVideoIds?.["videos"]) || review.contentPolicy === "videos-only";
    const ids = new Set(review.listingVideoIds?.["videos"] ?? (review.contentPolicy === "videos-only" ? review.videos.map(video => video.videoId) : []));
    const videos = review.videos.filter(video => ids.has(video.videoId) && !excludedYouTubeFormat(video.url) && !ignoredYouTubeVideo(video.url));
    return { ...review, contentPolicy: "videos-only", videos,
        listingVideoIds: { videos: [...ids] },
        fullHistoryScannedAt: verified ? review.fullHistoryScannedAt : globalThis.undefined,
    };
}

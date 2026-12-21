import { excludedYouTubeFormat, includesYouTubeShorts, ignoredYouTubeVideo, videosOnlyReview } from "@common/quests/youtube-review-policy";
import { youtubeVideoId, storyVideoIds } from "@common/quests/youtube-video";
import type { YouTubeStoryReview } from "@lib/types/content-review.type";
import type { SourcePage, YouTubeListingScan } from "./types";
import { YOUTUBE_STORY_SOURCES, type YouTubeStorySource } from "./youtube-sources";

export const ENDFIELD_CHANNEL = YOUTUBE_STORY_SOURCES[0].url;
type Dependencies = {
    read: (url: string, scan?: YouTubeListingScan) => Promise<SourcePage>;
    story?: () => Promise<unknown>;
    previous?: () => Promise<YouTubeStoryReview | null>;
    save?: (review: YouTubeStoryReview) => Promise<void>;
};

/** No title matching and no automatic story edits. Failed scans retain the previous findings. */
export async function reviewEndfieldVideos(dependencies: Dependencies, now: Date, mode: "incremental" | "full" = "incremental", source: YouTubeStorySource = YOUTUBE_STORY_SOURCES[0]): Promise<YouTubeStoryReview> {
    const videos = new Map<string, { videoId: string; title: string; url: string; firstSeenAt: string; matched: boolean | null }>();
    const previous = await dependencies.previous?.();
    if (previous && (previous.gameId !== source.gameId || previous.sourceUrl !== source.url)) { throw new Error("Video scan checkpoint belongs to another source."); }
    const allowedPrevious = previous ? videosOnlyReview(previous) : null;
    for (const video of allowedPrevious?.videos ?? []) { videos.set(video.videoId, { ...video }); }
    let found = 0;
    let allReachedEnd = true;
    const listingVideoIds = { ...allowedPrevious?.listingVideoIds };
    const includeShorts = includesYouTubeShorts(source.url);
    const shortsOnly = "shortsOnly" in source && source.shortsOnly;
    if (shortsOnly) { listingVideoIds["videos"] = []; }
    for (const tab of shortsOnly ? ["shorts"] : includeShorts ? ["videos", "shorts"] : ["videos"]) {
        const knownVideoIds = allowedPrevious?.listingVideoIds?.[tab] ?? [];
        const newOnly = mode === "incremental" && "newUploadsOnly" in source && source.newUploadsOnly;
        const baselineOnly = newOnly && !knownVideoIds.length;
        const page = await dependencies.read(`${source.url}/${tab}`, { mode, knownVideoIds, ...(baselineOnly ? { baselineOnly } : {}) });
        if (!page.youtubeListing || page.youtubeListing.mode !== mode || mode === "full" && !page.youtubeListing.reachedEnd) {
            throw new Error(`YouTube ${tab} scan did not confirm the requested ${mode} coverage; previous comparison retained.`);
        }
        allReachedEnd &&= page.youtubeListing.reachedEnd;
        const tabIds = new Set(allowedPrevious?.listingVideoIds?.[tab] ?? []);
        if (newOnly && !baselineOnly && !page.links.some(link => tabIds.has(youtubeVideoId(link.url) ?? ""))) {
            throw new Error("Previous upload checkpoint not found. Review the channel before importing older videos.");
        }
        let tabVideos = 0;
        for (const link of page.links) {
            const id = youtubeVideoId(link.url);
            const title = (link.title || link.text).trim();
            if (!id || !title || excludedYouTubeFormat(link.url, source.url)) { continue; }
            if (shortsOnly && !new URL(link.url).pathname.startsWith("/shorts/")) { continue; }
            tabVideos++;
            // The listing is newest first. Ignore the older tail of the page containing the checkpoint.
            if (newOnly && tabIds.has(id)) { break; }
            tabIds.add(id);
            if (baselineOnly) { continue; }
            // Keep discovery/checkpoint evidence even for intentionally ignored uploads.
            if (ignoredYouTubeVideo(link.url)) { continue; }
            videos.set(id, { videoId: id, title, url: `https://www.youtube.com/watch?v=${id}`, firstSeenAt: videos.get(id)?.firstSeenAt ?? now.toISOString(), matched: null });
        }
        // Videos must contain recognizable uploads rather than a consent/challenge screen.
        if (tab === "videos" && !tabVideos) { throw new Error("YouTube Videos listing contained no recognizable uploads; previous findings were retained."); }
        found += tabVideos;
        listingVideoIds[tab] = [...tabIds];
    }
    if (!found) { throw new Error("No video listings could be read."); }
    const story = dependencies.story ? await dependencies.story() : globalThis.undefined;
    const matched = storyVideoIds(story);
    const review: YouTubeStoryReview = {
        sourceId: source.id, description: source.description, category: source.category,
        gameId: source.gameId, sourceUrl: source.url, scannedAt: now.toISOString(), coverage: allReachedEnd ? "full-history" : "since-last-scan",
        contentPolicy: includeShorts ? "videos-and-shorts" : "videos-only", scanMode: mode, previousScanAt: previous?.scannedAt, listingVideoIds,
        fullHistoryScannedAt: allReachedEnd ? now.toISOString() : allowedPrevious?.fullHistoryScannedAt,
        comparisonPerformed: !!dependencies.story,
        videos: [...videos.values()].map(video => ({ ...video, matched: dependencies.story ? matched.has(video.videoId) : null })),
    };
    if (review.comparisonPerformed) { await dependencies.save?.(review); }
    return review;
}

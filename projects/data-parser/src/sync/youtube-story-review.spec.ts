import { describe, expect, it, vi } from "vitest";
import { ignoredYouTubeVideo, videosOnlyReview } from "@common/quests/youtube-review-policy";
import { youtubeVideoId, storyVideoIds } from "@common/quests/youtube-video";
import { ENDFIELD_CHANNEL, reviewEndfieldVideos } from "./youtube-story-review";
import type { SourcePage } from "./types";
import type { YouTubeStoryReview } from "@lib/types/content-review.type";
import { YOUTUBE_STORY_SOURCES } from "./youtube-sources";

const id = "abcdefghijk", other = "ABCDEFGHIJK";
const page = (ids: string[]): SourcePage => ({ url: ENDFIELD_CHANNEL, title: "Official channel", text: "Videos", youtubeListing: { mode: "incremental", reachedEnd: true, stoppedAtKnown: false }, tables: [], links: ids.map(id => ({ url: `https://www.youtube.com/watch?v=${id}`, title: `Title ${id}`, text: "" })) });
describe("Managed story videos", () => {
    it("baselines kukkikaze and reviews only newer Endfield lore uploads", async () => {
        const source = YOUTUBE_STORY_SOURCES.find(item => item.id === "endfield-kukkikaze")!;
        const read = vi.fn(async () => page([id]));
        const story = async () => [];
        const first = await reviewEndfieldVideos({ read, story }, new Date(), "incremental", source);
        expect(read).toHaveBeenCalledWith("https://www.youtube.com/@kukkikaze/videos", expect.objectContaining({ baselineOnly: true }));
        expect(first).toMatchObject({ gameId: "endfield", category: "Lore videos", videos: [], contentPolicy: "videos-only" });
        const previous = async () => first;
        const next = await reviewEndfieldVideos({ previous, story, read: async () => page([other, id, "12345678901"]) }, new Date(), "incremental", source);
        expect(next.videos.map(video => video.videoId)).toEqual([other]);
        await expect(reviewEndfieldVideos({ previous, story, read: async () => page([other]) }, new Date(), "incremental", source)).rejects.toThrow("checkpoint");
        const full = await reviewEndfieldVideos({
            previous, story, read: async () => ({
                ...page([other, id, "12345678901"]),
                youtubeListing: { mode: "full", reachedEnd: true, stoppedAtKnown: false },
            }),
        }, new Date(), "full", source);
        expect(full.videos.map(video => video.videoId)).toEqual([other, id, "12345678901"]);
    });
    it.each([
        ["FindingPurposes", "variety-findingpurposes"],
        ["GachaGamerYouTube", "variety-gachagamer"],
        ["GachaHubs", "variety-gachahubs"],
    ])("registers %s once globally and matches links from multiple game guides", async (handle, sourceId) => {
        const sources = YOUTUBE_STORY_SOURCES.filter(source => source.url === `https://www.youtube.com/@${handle}`);
        expect(sources).toHaveLength(1);
        expect(sources[0]).toMatchObject({ id: sourceId, gameId: "global" });
        const read = vi.fn(async () => page([id, other]));
        const save = vi.fn();
        const result = await reviewEndfieldVideos({ read, save, story: async () => [
            { story: [{ url: `https://youtu.be/${id}` }] },
            { story: [{ url: `https://www.youtube.com/watch?v=${other}&t=42` }] },
        ] }, new Date(), "incremental", sources[0]);
        expect(result.gameId).toBe("global");
        expect(result.videos.map(video => video.matched)).toEqual([true, true]);
        expect(read).toHaveBeenCalledWith(`${sources[0].url}/videos`, { mode: "incremental", knownVideoIds: [] });
        expect(read).toHaveBeenCalledTimes(sourceId === "variety-gachahubs" ? 2 : 1);
        expect(save).toHaveBeenCalledExactlyOnceWith(result);
    });
    it("includes Shorts only for GachaHubs, excludes live content, and upgrades old history coverage", async () => {
        const source = YOUTUBE_STORY_SOURCES.find(source => source.id === "variety-gachahubs")!;
        const short = "shorts12345", live = "livestream1";
        const previous: YouTubeStoryReview = { gameId: "global", sourceUrl: source.url, scannedAt: "2026-12-03", fullHistoryScannedAt: "2026-12-03", coverage: "full-history", contentPolicy: "videos-only", comparisonPerformed: true, listingVideoIds: { videos: [id] }, videos: [{ videoId: id, title: "Video", url: `https://youtube.com/watch?v=${id}`, firstSeenAt: "2026-12-03", matched: false }] };
        expect(videosOnlyReview(previous).fullHistoryScannedAt).toBeUndefined();
        const read = vi.fn(async (url: string) => ({ ...page([id]), youtubeListing: { mode: "full" as const, reachedEnd: true, stoppedAtKnown: false }, links: url.endsWith("/shorts") ? [
            { url: `https://youtube.com/shorts/${short}`, title: "Short", text: "" },
            { url: `https://youtube.com/live/${live}`, title: "Live", text: "" },
        ] : page([id]).links }));
        const result = await reviewEndfieldVideos({ read, previous: async () => previous, story: async () => ({ url: `https://youtu.be/${short}` }) }, new Date("2026-12-04"), "full", source);
        expect(result.videos.map(video => video.videoId)).toEqual([id, short]);
        expect(result.videos[1].matched).toBe(true);
        expect(result.contentPolicy).toBe("videos-and-shorts");
        expect(result.listingVideoIds?.["shorts"]).toEqual([short]);
        expect(videosOnlyReview(result)).toEqual(result);
        expect(videosOnlyReview({ ...result, sourceUrl: ENDFIELD_CHANNEL }).videos.map(video => video.videoId)).toEqual([id]);
    });
    it("scans only the requested 1paimon Shorts listing and retains its history checkpoint", async () => {
        const source = YOUTUBE_STORY_SOURCES.find(source => source.id === "genshin-1paimon")!;
        const read = vi.fn(async () => ({ ...page([other]), youtubeListing: { mode: "full" as const, reachedEnd: true, stoppedAtKnown: false }, links: [
            ...page([other]).links,
            { url: `https://youtube.com/shorts/${id}`, title: "Paimon Short", text: "" },
            { url: `https://youtube.com/live/livestream1`, title: "Live", text: "" },
        ] }));
        const result = await reviewEndfieldVideos({ read, story: async () => [] }, new Date("2026-12-05"), "full", source);
        expect(read).toHaveBeenCalledExactlyOnceWith(`${source.url}/shorts`, { mode: "full", knownVideoIds: [] });
        expect(result.videos.map(video => video.videoId)).toEqual([id]);
        expect(result.listingVideoIds).toEqual({ videos: [], shorts: [id] });
        expect(videosOnlyReview(result)).toEqual(result);
    });
    it("keeps ignored uploads out of review on subsequent scans without losing checkpoints", async () => {
        const ignored = "dVGsEeKX1BI";
        expect(ignoredYouTubeVideo(`https://youtu.be/${ignored}?t=42`)).toBe(true);
        expect(ignoredYouTubeVideo(`https://youtube.com/watch?v=${id}`)).toBe(false);
        const previous = await reviewEndfieldVideos({ read: async () => page([ignored]), story: async () => [] }, new Date());
        expect(previous.videos).toEqual([]);
        expect(previous.listingVideoIds?.["videos"]).toEqual([ignored]);
        const saved = { ...previous, videos: [{ videoId: ignored, title: "Ignore", url: `https://youtube.com/watch?v=${ignored}`, firstSeenAt: "2026-12-03", matched: false }] };
        expect(videosOnlyReview(saved).videos).toEqual([]);
        const read = vi.fn(async () => page([ignored, id]));
        const next = await reviewEndfieldVideos({ read, previous: async () => saved, story: async () => [] }, new Date());
        expect(next.videos.map(video => video.videoId)).toEqual([id]);
        expect(read.mock.calls).toHaveLength(1);
    });
    it("removes Shorts and live-only history while preserving regular uploads shared across tabs", async () => {
        const short = "shorts12345", live = "livestream1";
        const previous: YouTubeStoryReview = {
            gameId: "endfield", sourceUrl: ENDFIELD_CHANNEL, scannedAt: "2026-12-01",
            coverage: "full-history", fullHistoryScannedAt: "2026-12-01", comparisonPerformed: true,
            listingVideoIds: { videos: [id], shorts: [short, id], streams: [live, id] },
            videos: [id, short, live].map(videoId => ({ videoId, url: `https://youtube.com/watch?v=${videoId}`, title: videoId, firstSeenAt: "2026-12-01", matched: false })),
        };
        const normalized = videosOnlyReview(previous);
        expect(normalized.videos.map(video => video.videoId)).toEqual([id]);
        expect(videosOnlyReview(normalized)).toEqual(normalized);
        expect(previous.videos).toHaveLength(3);
        expect(videosOnlyReview({ ...previous, listingVideoIds: globalThis.undefined }).fullHistoryScannedAt).toBeUndefined();
        const read = vi.fn(async () => ({ ...page([id]), links: [
            ...page([id]).links,
            { url: `https://youtube.com/shorts/${short}`, title: "Short", text: "" },
            { url: `https://youtube.com/live/${live}`, title: "Live", text: "" },
        ] }));
        const result = await reviewEndfieldVideos({ read, previous: async () => previous, story: async () => [] }, new Date());
        expect(result.videos.map(video => video.videoId)).toEqual([id]);
        expect(Object.keys(result.listingVideoIds!)).toEqual(["videos"]);
        expect(read).toHaveBeenCalledExactlyOnceWith(`${ENDFIELD_CHANNEL}/videos`, { mode: "incremental", knownVideoIds: [id] });
    });
    it("registers 12 unique Genshin channels and isolates their checkpoints from Endfield", async () => {
        const sources = YOUTUBE_STORY_SOURCES.filter(source => source.gameId === "genshin");
        expect(sources).toHaveLength(12);
        expect(new Set(sources.map(source => source.url)).size).toBe(12);
        expect(new Set(YOUTUBE_STORY_SOURCES.map(source => source.id)).size).toBe(YOUTUBE_STORY_SOURCES.length);
        const read = vi.fn(async (url: string) => url.endsWith("/shorts") ? { ...page([id]), links: [{ url: `https://youtube.com/shorts/${id}`, title: "Short", text: "" }] } : page([id]));
        const save = vi.fn();
        for (const source of sources) {
            const result = await reviewEndfieldVideos({ read, save, story: async () => ({ url: `https://youtu.be/${id}` }) }, new Date("2026-12-03"), "incremental", source);
            expect(result).toMatchObject({ gameId: "genshin", sourceUrl: source.url, category: "Community videos" });
            expect(result.videos[0].matched).toBe(true);
            await expect(reviewEndfieldVideos({ read, previous: async () => ({ ...result, gameId: "endfield" }) }, new Date(), "incremental", source)).rejects.toThrow("another source");
        }
        expect(save).toHaveBeenCalledTimes(12);
    });
    it("registers Draknus as an incremental Endfield lore source and compares story URLs", async () => {
        const source = YOUTUBE_STORY_SOURCES.find(source => source.id === "endfield-draknus2009")!;
        const read = vi.fn(async () => page([id]));
        const save = vi.fn();
        const result = await reviewEndfieldVideos({ read, save, story: async () => ({ url: `https://youtu.be/${id}` }) }, new Date("2026-12-03"), "incremental", source);
        expect(read.mock.calls).toHaveLength(1);
        expect(result).toMatchObject({ sourceId: "endfield-draknus2009", sourceUrl: "https://www.youtube.com/@draknus2009", gameId: "endfield", category: "Lore videos", scanMode: "incremental" });
        expect(result.videos[0].matched).toBe(true);
        expect(save).toHaveBeenCalledWith(result);
    });
    it("supports independent lore sources without accepting another channel's checkpoint", async () => {
        const source = YOUTUBE_STORY_SOURCES[1];
        const read = vi.fn(async () => page([id]));
        const result = await reviewEndfieldVideos({ read, story: async () => [] }, new Date(), "incremental", source);
        expect(result.sourceUrl).toBe(source.url);
        expect(result.category).toBe("Lore videos");
        expect(result.sourceId).toBe("endfield-adsik-slake");
        expect(read.mock.calls.length).toBe(1);
        await expect(reviewEndfieldVideos({ read, previous: async () => ({ ...result, sourceUrl: ENDFIELD_CHANNEL }) }, new Date(), "full", source)).rejects.toThrow("another source");
    });
    it("matches canonical, short, mobile, embedded and live URLs without accepting lookalike hosts", () => {
        for (const url of [`https://youtube.com/watch?v=${id}&t=42`, `https://youtu.be/${id}?si=test`, `https://m.youtube.com/shorts/${id}`, `https://www.youtube-nocookie.com/embed/${id}`, `https://youtube.com/live/${id}`]) { expect(youtubeVideoId(url)).toBe(id); }
        for (const url of [`https://youtube.com.evil.test/watch?v=${id}`, `https://example.com/${id}`, "https://youtube.com/watch?v=bad", `javascript:https://youtube.com/watch?v=${id}`]) { expect(youtubeVideoId(url)).toBeNull(); }
        expect([...storyVideoIds({ groups: [{ headerTask: { contentUrl: `https://youtu.be/${id}` }, routes: [{ notes: `[video](https://youtube.com/watch?v=${other})` }] }] })]).toEqual([id, other]);
    });
    it("retains earlier discoveries, compares story identities and persists only after the Videos listing succeeds", async () => {
        const previous: YouTubeStoryReview = { gameId: "endfield", sourceUrl: ENDFIELD_CHANNEL, coverage: "latest-listings", listingVideoIds: { videos: [other] }, scannedAt: "2026-11-20", comparisonPerformed: true, videos: [{ videoId: other, title: "Older upload", url: `https://youtube.com/watch?v=${other}`, firstSeenAt: "2026-11-20", matched: false }] };
        const read = vi.fn().mockResolvedValueOnce(page([id, id])).mockResolvedValueOnce(page([])).mockResolvedValueOnce(page([]));
        const save = vi.fn();
        const result = await reviewEndfieldVideos({ read, story: async () => ({ notes: `https://youtu.be/${id}?t=4`, group: { link: `https://youtube.com/watch?v=${other}` } }), previous: async () => previous, save }, new Date("2026-12-02"));
        expect(read.mock.calls.map(call => call[0] as string)).toEqual(["videos"].map(tab => `${ENDFIELD_CHANNEL}/${tab}`));
        expect(result.videos).toHaveLength(2);
        expect(result.videos.every(video => video.matched)).toBe(true);
        expect(result.videos[0].firstSeenAt).toBe("2026-11-20");
        expect(save).toHaveBeenCalledOnce();
        expect(previous.videos[0].matched).toBe(false);
    });
    it("does not overwrite findings on a partial failure or claim comparison in preview mode", async () => {
        const save = vi.fn();
        await expect(reviewEndfieldVideos({ read: vi.fn().mockRejectedValue(new Error("HTTP 403")), save, story: async () => [] }, new Date())).rejects.toThrow("403");
        expect(save).not.toHaveBeenCalled();
        const result = await reviewEndfieldVideos({ read: async () => page([id]), save }, new Date());
        expect(result.comparisonPerformed).toBe(false);
        expect(result.videos[0].matched).toBeNull();
        expect(save).not.toHaveBeenCalled();
        await expect(reviewEndfieldVideos({ read: async () => page([]) }, new Date())).rejects.toThrow("no recognizable uploads");
    });
    it("supports explicit full history, keeps tab checkpoints and rejects incomplete full captures", async () => {
        const read = vi.fn(async (_url: string, scan?: { mode: "incremental" | "full"; knownVideoIds: string[] }) => ({ ...page([id]), youtubeListing: { mode: scan!.mode, reachedEnd: true, stoppedAtKnown: false } }));
        const full = await reviewEndfieldVideos({ read, story: async () => [] }, new Date("2026-12-03"), "full");
        expect(full.coverage).toBe("full-history");
        expect(full.fullHistoryScannedAt).toBe("2026-12-03T00:00:00.000Z");
        expect(full.listingVideoIds?.["videos"]).toEqual([id]);
        read.mockClear();
        await reviewEndfieldVideos({ read, previous: async () => full }, new Date());
        expect(read.mock.calls[0][1]).toEqual({ mode: "incremental", knownVideoIds: [id] });
        const save = vi.fn();
        await expect(reviewEndfieldVideos({ read: async () => ({ ...page([id]), youtubeListing: { mode: "full", reachedEnd: false, stoppedAtKnown: false } }), story: async () => [], save }, new Date(), "full")).rejects.toThrow("did not confirm");
        expect(save).not.toHaveBeenCalled();
    });
});

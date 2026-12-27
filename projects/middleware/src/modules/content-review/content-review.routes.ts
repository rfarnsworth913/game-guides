import type { StoredCharacter } from '../documents/character-document';
import { jsonBody } from '../../core/http/request-body';
import { withAchievementCategoryReviews } from './achievement-category-review';
import { withEventClassificationReviews } from "./event-classification-review";
import { GEAR_SOURCES } from "@lib/constants/gear-sources.constants";
import type { GearSourceReview } from "@lib/types/gear-source.type";
import { excludedYouTubeFormat, ignoredYouTubeVideo, videosOnlyReview } from "@common/quests/youtube-review-policy";
import { STORY_PAGE_SOURCES } from "@lib/constants/story-page-sources.constants";
import { YOUTUBE_STORY_SOURCES } from "@lib/constants/story-video-sources.constants";
import type { IncomingMessage, ServerResponse } from "node:http";
import type { ApiDependencies } from "../../app/app.types";
import { respond } from "../../core/http/response";
import { ContentReviewRepository, withSourceHealth } from "./content-review.repository";
import { ApiError } from "../../core/errors/app-error";
import type { ObjectiveDecision, StorySourceReview, CollectibleSourceReview, ContentReviewData, ContentReviewRow, YouTubeStoryReview } from "@lib/types/content-review.type";

/** A newly configured channel must remain visible before its first successful scan. */
export function withManagedVideoSources(data: ContentReviewData): ContentReviewData {
    const result = { ...data, games: [...data.games], sources: [...data.sources] };
    if (!result.games.some(game => game.id === "global")) { result.games.push({ id: "global", name: "Various Games" }); }
    for (const source of YOUTUBE_STORY_SOURCES) {
        if (result.sources.some(row => row.gameId === source.gameId && row.url === source.url)) { continue; }
        result.sources.push({
            id: `youtube-source:${source.gameId}:${source.id}`, gameId: source.gameId,
            gameName: source.gameId === "global" ? "Various Games" : data.games.find(game => game.id === source.gameId)?.name ?? source.gameId,
            title: source.description, url: source.url, sourceUrl: source.url, system: "youtube",
            category: source.category, status: "pending", capturedAt: "",
            detail: "Managed weekly story source. Initial history scan has not completed successfully.",
        });
    }
    return result;
}

/** Keep persisted weekly comparisons separate from the cached raw discovery projection. */
export function withVideoReviews(data: ContentReviewData, reviews: Array<YouTubeStoryReview>): ContentReviewData {
    const result = { ...data, sources: [...data.sources], items: data.items.filter(item => !excludedYouTubeFormat(item.url, item.sourceUrl) && !ignoredYouTubeVideo(item.url)) };
    for (const review of reviews.filter(item => item.comparisonPerformed).map(videosOnlyReview)) {
        const gameName = review.gameId === "global" ? "Various Games" : data.games.find(game => game.id === review.gameId)?.name ?? review.gameId;
        const source: ContentReviewRow = { id: `youtube:${review.gameId}:${review.sourceUrl}`, gameId: review.gameId, gameName,
            title: review.description ?? "Official YouTube / Story comparison", url: review.sourceUrl, sourceUrl: review.sourceUrl, system: "youtube",
            category: review.category ?? "Official videos", status: "needs-review", capturedAt: review.scannedAt,
            detail: `${review.videos.length} accumulated video IDs compared with story links. Coverage: ${review.coverage}.`,
        };
        result.sources = result.sources.filter(row => row.gameId !== review.gameId || row.url !== review.sourceUrl);
        // A successful history import promotes this source into the weekly
        // comparison workflow. Only its unmatched individual videos need review.
        if (!review.fullHistoryScannedAt) { result.sources.push(source); }
        result.items = result.items.filter(row => row.gameId !== review.gameId || row.sourceUrl !== review.sourceUrl);
        result.items.unshift(...review.videos.filter(video => video.matched === false).map(video => ({ ...source,
            id: `youtube:${review.gameId}:${review.sourceUrl}:${video.videoId}`, title: video.title, url: video.url,
            detail: "No matching YouTube video ID in the source scope's story guides or their referenced character/event records. Review relevance and assign a game before adding.",
        })));
        result.available = true;
        if (review.scannedAt > result.scannedAt) { result.scannedAt = review.scannedAt; }
    }
    return result;
}

export function withCollectibleReviews(data: ContentReviewData, reviews: Array<CollectibleSourceReview>): ContentReviewData {
    const result = { ...data, sources: [...data.sources], items: [...data.items] };
    for (const review of reviews) {
        result.sources = result.sources.filter(row => row.gameId !== review.gameId || row.url !== review.sourceUrl);
        // Replace raw candidates from this source with its managed URL comparison.
        result.items = result.items.filter(row => row.gameId !== review.gameId || row.sourceUrl !== review.sourceUrl);
        const gameName = data.games.find(game => game.id === review.gameId)?.name ?? review.gameId;
        result.items.push(...review.items.filter(item => !item.matched).map(item => ({
            id: `collectible:${review.gameId}:${review.sourceId}:${item.id}`, gameId: review.gameId, gameName,
            title: item.name, url: item.url, sourceUrl: review.sourceUrl, system: "wiki-gg",
            category: `Collectibles / ${review.category.name}`, status: "needs-review" as const, capturedAt: review.scannedAt,
            detail: `No matching URL in the collectible catalog. Captured for released patch: ${review.version.title}.`,
        })));
        result.available = true;
        if (review.scannedAt > result.scannedAt) { result.scannedAt = review.scannedAt; }
    }
    return result;
}

export function withStorySourceReviews(data: ContentReviewData, reviews: Array<StorySourceReview>): ContentReviewData {
    const result = { ...data, sources: [...data.sources], items: [...data.items] };
    for (const source of STORY_PAGE_SOURCES) {
        const review = reviews.find(review => review.sourceId === source.id && review.gameId === source.gameId && review.sourceUrl === source.url && review.comparisonPerformed);
        if (!review) {
            if (!result.sources.some(row => row.gameId === source.gameId && row.url === source.url)) {
                result.sources.push({ id: `story-source:${source.gameId}:${source.id}`, gameId: source.gameId,
                    gameName: data.games.find(game => game.id === source.gameId)?.name ?? source.gameId,
                    title: source.description, url: source.url, sourceUrl: source.url, system: source.system, category: source.category,
                    status: "pending", capturedAt: "", detail: `${source.updatePolicy === "released-patch" ? "Once per released patch" : "Weekly"} story URL comparison. Initial section scan has not succeeded yet.` });
            }
            continue;
        }
        result.sources = result.sources.filter(row => row.gameId !== review.gameId || row.url !== review.sourceUrl);
        result.items = result.items.filter(row => row.gameId !== review.gameId || row.sourceUrl !== review.sourceUrl);
        result.items.push(...review.items.filter(item => item.matched === false).map(item => ({
            id: `story-source:${review.gameId}:${review.sourceId}:${item.id}`, gameId: review.gameId,
            gameName: data.games.find(game => game.id === review.gameId)?.name ?? review.gameId,
            title: item.title, url: item.url, sourceUrl: review.sourceUrl, system: review.system, category: review.category,
            status: "needs-review" as const, capturedAt: review.scannedAt,
            detail: `Entry from '${review.sectionHeading}' has no matching URL in the story guide or its referenced shared records.`,
        })));
        result.items.push(...(review.unlinkedItems ?? []).map(item => ({
            id: `story-source:${review.gameId}:${review.sourceId}:unlinked:${item.title}`, gameId: review.gameId,
            gameName: data.games.find(game => game.id === review.gameId)?.name ?? review.gameId,
            title: item.title, url: `${review.sourceUrl}#${review.sectionHeading.replaceAll(" ", "_")}`, sourceUrl: review.sourceUrl,
            system: review.system, category: review.category, status: "needs-review" as const, capturedAt: review.scannedAt,
            detail: "The source lists this entry without an article URL. Check its guide coverage manually.",
        })));
        result.available = true;
        if (review.scannedAt > result.scannedAt) { result.scannedAt = review.scannedAt; }
    }
    return result;
}

const repository = new ContentReviewRepository();
/** Gear discoveries stay separate from the live inventory catalog and personal counts. */
export function withGearReviews(data: ContentReviewData, reviews: Array<GearSourceReview>): ContentReviewData {
    const result = { ...data, sources: [...data.sources], items: [...data.items] };
    for (const source of GEAR_SOURCES) {
        const review = reviews.find(review => review.sourceId === source.id && review.gameId === source.gameId && review.sourceUrl === source.url);
        const gameName = data.games.find(game => game.id === source.gameId)?.name ?? source.gameId;
        if (!review) {
            if (!result.sources.some(row => row.gameId === source.gameId && row.url === source.url)) {
                result.sources.push({ id: `gear:${source.id}`, gameId: source.gameId, gameName, title: source.description, url: source.url,
                    sourceUrl: source.url, system: source.system, category: "Equipment / Gear", status: "pending", capturedAt: "", detail: "Once per released patch. Initial equipment extraction has not succeeded yet." });
            }
            continue;
        }
        result.sources = result.sources.filter(row => row.gameId !== source.gameId || row.url !== source.url);
        result.items = result.items.filter(row => row.gameId !== source.gameId || row.sourceUrl !== source.url);
        result.items.push(...review.items.filter(item => !item.matched || item.missingFields.length).map(item => ({
            id: `gear:${source.id}:${item.id}`, gameId: source.gameId, gameName, title: item.name, url: item.url, sourceUrl: source.url,
            system: source.system, category: `Equipment / ${item.slot || "Unknown slot"}`, status: "needs-review" as const, capturedAt: review.scannedAt,
            detail: `Max rarity: ${item.rarityMax ?? "unknown"}. Slot: ${item.slot || "unknown"}. Set: ${item.setName || "None"}. ${item.setBonuses.map(bonus => `${bonus.pieces}-piece: ${bonus.description}`).join(" ")} Icon: ${item.icon || "not downloaded"}.${item.missingFields.length ? " Missing: " + item.missingFields.join(", ") : ""}`,
        })));
        result.available = true;
        if (review.scannedAt > result.scannedAt) { result.scannedAt = review.scannedAt; }
    }
    return result;
}

export async function contentReviewRoutes(request: IncomingMessage, response: ServerResponse, url: URL, dependencies: ApiDependencies): Promise<boolean> {
    if (url.pathname === '/api/content-review/objectives' && request.method === 'PUT') {
        await dependencies.security.requireEditor(request);
        if (!dependencies.repository.decide) {throw new ApiError(503,'Objective review unavailable.');}
        await dependencies.repository.decide(await jsonBody(request) as ObjectiveDecision);
        respond(response,200,{saved:true});
        return true;
    }
    if (url.pathname !== "/api/content-review" || request.method !== "GET") { return false; }
    // Same-origin GETs may omit Origin. Authenticate the read without applying
    // write-only origin requirements, then enforce editor authorization.
    const user = await dependencies.security.requireUser(request);
    if (!user.editor) { throw new ApiError(403, "An editor account is required."); }
    const data = withGearReviews(withStorySourceReviews(withCollectibleReviews(withVideoReviews(withManagedVideoSources(await repository.read()), await dependencies.videoReviews?.() ?? []), await dependencies.collectibleReviews?.() ?? []), await dependencies.storySourceReviews?.() ?? []), await dependencies.gearReviews?.() ?? []);
    const games = await dependencies.repository.list?.(true) ?? [];
    const snapshots = await Promise.all(games.map(async game => {
        const parsed = await dependencies.repository.parsed(game.gameId);
        return { id: game.gameId, name: game.name, characters: parsed['characters'] as StoredCharacter[] | undefined, events: parsed['events'], achievements: parsed['achievements'], achievementCheckpoint: parsed['_achievementSourceCheckpoint'] };
    }));
    const result = withEventClassificationReviews(withAchievementCategoryReviews(data, snapshots), snapshots);
    for (const game of snapshots) {
        for (const character of game.characters ?? []) {
            if (!character.reviewRequestedAt) {continue;}
            const url = '/games/' + game.id + '/characters';
            const missing = Object.entries({
                rarity: character.rarityId, weapon: character.weaponTypeId, damage: character.damageTypeId,
                roles: character.roleIds.length, version: character.version, headshot: character.art.headshot,
                artwork: character.art.splashArt, source: character.url, skills: character.skills.length
            }).filter(([,value])=>!value).map(([key])=>key);
            result.items.push({
                id: 'character:' + game.id + ':' + character.id, gameId: game.id, gameName: game.name,
                title: character.name, category: 'Characters', system: 'catalog', url, sourceUrl: character.url || url,
                capturedAt: character.reviewRequestedAt, status: 'needs-review',
                detail: 'Verify migrated character data.' + (missing.length ? ' Missing fields: ' + missing.join(', ') : '')
            });
        }
    }
    result.objectives = (await Promise.all(games.map(async game => await dependencies.repository.objectives?.(game.gameId,game.name) ?? []))).flat();
    respond(response, 200, await withSourceHealth(result));
    return true;
}

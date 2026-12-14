import { isValidAchievementCategory } from "@common/achievements/achievements";
import { ACHIEVEMENT_SOURCES } from "@lib/constants/achievement-sources.constants";
import type { ContentReviewData } from "@lib/types/content-review.type";

type AchievementSnapshot = { id: string; achievements: unknown; achievementCheckpoint?: unknown };

/** Match article identity independently of display names and URL encoding. */
function articleUrl (value: string): string | undefined {
    try {
        const url = new URL(value);
        if (!["http:", "https:"].includes(url.protocol)) { return globalThis.undefined; }
        const path = decodeURIComponent(url.pathname).replaceAll(" ", "_");
        const hash = decodeURIComponent(url.hash).replaceAll(" ", "_");
        return `${url.hostname.toLowerCase()}${path}${hash}`;
    } catch { return globalThis.undefined; }
}

/** Only a successful import for this exact managed source can clear its review row. */
function importedSource (checkpoint: unknown, sourceUrl: string): boolean {
    return !!checkpoint && typeof checkpoint === "object"
        && "sourceUrl" in checkpoint && typeof checkpoint.sourceUrl === "string"
        && articleUrl(checkpoint.sourceUrl) === articleUrl(sourceUrl)
        && "patchKey" in checkpoint && typeof checkpoint.patchKey === "string" && !!checkpoint.patchKey.trim()
        && "scannedAt" in checkpoint && typeof checkpoint.scannedAt === "string"
        && Number.isFinite(Date.parse(checkpoint.scannedAt));
}

/** Hide indexed achievements across discovery pages. Only managed indexes can clear source rows. */
export function withAchievementCategoryReviews (
    data: ContentReviewData, games: ReadonlyArray<AchievementSnapshot>,
): ContentReviewData {
    let result = data;
    for (const snapshot of games) {
        const catalog = snapshot.achievements;
        if (!Array.isArray(catalog) || !catalog.length) { continue; }
        const source = ACHIEVEMENT_SOURCES.find(candidate => candidate.gameId === snapshot.id);
        const indexed = new Set<string>();
        const known: Map<string, number> = new Map();
        for (const category of catalog as Array<unknown>) {
            if (!isValidAchievementCategory(category) || !category.achievements.length) { continue; }
            for (const achievement of category.achievements) {
                const key = articleUrl(achievement.url);
                if (key) { indexed.add(key); }
            }
            const url = articleUrl(category.url);
            if (url) { known.set(url, (known.get(url) ?? 0) + 1); }
        }
        const imported = source && known.size > 0 && importedSource(snapshot.achievementCheckpoint, source.url);
        result = {
            ...result,
            sources: imported ? result.sources.filter(item =>
                item.gameId !== source.gameId || articleUrl(item.url) !== articleUrl(source.url)) : result.sources,
            items: result.items.filter(item => {
                if (item.gameId !== snapshot.id) { return true; }
                const section = item.category.replace(/\[\s*(?:edit)?\s*\]/gi, "").trim().toLowerCase();
                if (section === "achievements") {
                    const key = articleUrl(item.url);
                    return !key || !indexed.has(key);
                }
                if (!source || section !== source.section
                    || articleUrl(item.sourceUrl) !== articleUrl(source.url)) { return true; }
                const url = articleUrl(item.url);
                return !url || known.get(url) !== 1;
            }),
        };
    }
    return result;
}

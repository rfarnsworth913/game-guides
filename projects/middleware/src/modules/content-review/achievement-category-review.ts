import { isValidAchievementCategory } from '@common/achievements/achievements';
import type { ContentReviewData } from '@lib/types/content-review.type';

function articleUrl(value: string): string | undefined {
    try {
        const url = new URL(value);
        if (!['http:', 'https:'].includes(url.protocol)) { return globalThis.undefined; }
        return `${url.hostname.toLowerCase()}${decodeURIComponent(url.pathname).replaceAll(' ', '_')}${decodeURIComponent(url.hash).replaceAll(' ', '_')}`;
    } catch { return globalThis.undefined; }
}

/** Hide already represented category candidates, without changing raw captures or achievement definitions. */
export function withAchievementCategoryReviews(data: ContentReviewData, games: readonly { id: string; achievements: unknown }[]): ContentReviewData {
    const catalog = games.find(game => game.id === 'genshin')?.achievements;
    const known = new Map<string, number>();
    for (const category of Array.isArray(catalog) ? catalog as unknown[] : []) {
        if (!isValidAchievementCategory(category) || !category.achievements.length) { continue; }
        const url = articleUrl(category.url);
        if (url) { known.set(url, (known.get(url) ?? 0) + 1); }
    }
    return { ...data, items: data.items.filter(item => {
        if (item.gameId !== 'genshin' || item.category.replace(/\[\s*(?:edit)?\s*\]/gi, '').trim().toLowerCase() !== 'achievement categories'
            || articleUrl(item.sourceUrl) !== 'genshin-impact.fandom.com/wiki/Achievement') { return true; }
        const url = articleUrl(item.url);
        return !url || known.get(url) !== 1;
    }) };
}

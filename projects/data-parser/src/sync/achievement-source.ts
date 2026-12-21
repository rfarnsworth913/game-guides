import { EntityType } from '@common/workspace/entity-id';
import { sourceId } from '@common/workspace/source-id';
import { ACHIEVEMENT_SOURCES, getAchievementSource } from '@lib/constants/achievement-sources.constants';
import { createHash } from 'node:crypto';
import { parseAchievementCategories } from '@common/achievements/achievement-catalog';
import { addAchievementRewardIcons } from '@common/achievements/achievement-rewards';
import { AchievementType } from '@lib/enums/achievements.enum';
import type { Achievement, AchievementCategory } from '@lib/types/achievements.type';
import type { Version } from '@lib/types/version.type';
import type { SourcePage, Cell } from './types';

export { GENSHIN_ACHIEVEMENT_SOURCE, HSR_ACHIEVEMENT_SOURCE } from '@lib/constants/achievement-sources.constants';

type AchievementSource = typeof ACHIEVEMENT_SOURCES[number];
const heading = (text: string) => text.replace(/\[\s*(?:edit)?\s*\]/gi, '').trim().toLowerCase();
const text = (value: string) => value.replace(/\s+/g, ' ').trim();
const id = (gameId: string, kind: string, key: string) => sourceId(kind === 'category' ? EntityType.AchievementCategory : EntityType.Achievement, `${gameId}-${kind}-${createHash('sha256').update(key).digest('hex').slice(0, 24)}`);
const article = (cell: Cell | undefined, source: AchievementSource) => cell?.links.find(link => {
    try {
        const url = new URL(link.url);
        return url.hostname === new URL(source.url).hostname && url.protocol === 'https:' && url.pathname.startsWith('/wiki/')
            && !/^\/wiki\/(File|Image|Category|Special|Template):/i.test(decodeURIComponent(url.pathname)) && !url.search;
    } catch { return false; }
});
type CategorySource = { name: string; url: string; icon?: string; count: number };

/** Normalize article identity while retaining achievement anchors and tier descriptions separately. */
export function achievementSourceUrl(value: string): string {
    try {
        const url = new URL(value);
        return `${url.hostname.toLowerCase()}${decodeURIComponent(url.pathname).replaceAll(' ', '_')}${decodeURIComponent(url.hash).replaceAll(' ', '_')}`;
    } catch { return value.trim(); }
}

/** Read category links only from the index table, excluding navigation and unrelated wiki links. */
function parseAchievementIndex(source: AchievementSource, page: SourcePage): Array<CategorySource> {
    const table = page.tables.find(table => heading(table.heading) === source.section);
    if (!table) { throw new Error('Achievement index table missing; previous catalog and checkpoint retained.'); }
    // ZZZ uses a footer of totals that the browser reports as the table headers.
    const groups = source.gameId === 'zzz';
    const category = groups ? 0 : table.headers.findIndex(header => /^category$/i.test(header.trim()));
    const total = groups ? 1 : table.headers.findIndex(header => /^total\s*achievements$/i.test(header.trim()));
    const icon = table.headers.findIndex(header => /^icon$/i.test(header.trim()));
    if (category < 0 || total < 0) { throw new Error('Achievement category columns changed.'); }
    const result = new Map<string, CategorySource>();
    for (const row of table.rows) {
        const link = article(row[category], source);
        const count = Number(row[total]?.text.replaceAll(',', '').trim());
        if (!link || !text(link.text) || !Number.isInteger(count) || count < 1) { throw new Error('Unrecognized achievement category row.'); }
        const key = achievementSourceUrl(link.url);
        if (result.has(key)) { throw new Error('Duplicate achievement category URL.'); }
        result.set(key, { name: text(link.text), url: link.url, count, ...(row[icon]?.images?.[0]?.url ? { icon: row[icon].images![0].url } : {}) });
    }
    if (!result.size) { throw new Error('No achievement categories found.'); }
    const listedGroups = groups && page.text.match(/There are\s+([\d,]+)\s+Achievement Groups/i);
    if (listedGroups && result.size !== Number(listedGroups[1].replaceAll(',', ''))) {
        throw new Error('Incomplete achievement group index; previous catalog retained.');
    }
    return [...result.values()];
}

/** Count every achievement tier; do not collapse rows sharing a name or article URL. */
function parseAchievementCategory(profile: AchievementSource, source: CategorySource, page: SourcePage): AchievementCategory {
    const tables = page.tables.filter(table => heading(table.heading) === 'achievement list' || table.headers.some(header => /^(?:achievement|name)$/i.test(header.trim())) && !/navigation|other languages/i.test(table.heading));
    // The ZZZ index can lag behind the counts published on individual group pages.
    const groupCount = profile.gameId === 'zzz' ? page.text.match(/Total\s+Achievements\s+([\d,]+)/i)?.[1] : globalThis.undefined;
    const expected = groupCount ? Number(groupCount.replaceAll(',', '')) : source.count;
    const achievements: Array<Achievement> = [];
    for (const table of tables) {
        const name = table.headers.findIndex(header => /^(?:achievement|name)$/i.test(header.trim()));
        const description = table.headers.findIndex(header => /^description$/i.test(header.trim()));
        const requirements = table.headers.findIndex(header => /^requirements?$/i.test(header.trim()));
        const hidden = table.headers.findIndex(header => /^hidden\??$/i.test(header.trim()));
        const type = table.headers.findIndex(header => /^type$/i.test(header.trim()));
        const bonus = profile.gameId === 'zzz' ? table.headers.findIndex(header => /^reward$/i.test(header.trim())) : -1;
        const version = table.headers.findIndex(header => /^version$/i.test(header.trim()));
        if (name < 0 || description < 0) { throw new Error(`${source.name}: achievement columns changed.`); }
        for (const row of table.rows) {
            const link = article(row[name], profile);
            const title = text(link?.text || row[name]?.text || '');
            const detail = text(row[description]?.text ?? '');
            if (!title || !detail) { throw new Error(`${source.name}: incomplete achievement row.`); }
            const url = link?.url ?? `${source.url}#${encodeURIComponent(title.replaceAll(' ', '_'))}`;
            const secret = hidden >= 0 ? text(row[hidden]?.text ?? '') : text(row[0]?.text ?? '');
            if (hidden >= 0 && !/^(?:yes|no|true|false|hidden|visible|—|-)?$/i.test(secret)) { throw new Error(`${title}: unknown Hidden value.`); }
            const rewardCell = row.at(-1);
            const amount = Number(rewardCell?.text.trim());
            const rewardName = rewardCell?.images?.[0]?.alt.replace(/^Item\s+/i, '') || profile.rewardName;
            const rewards: NonNullable<Achievement['rewards']> = [];
            if (rewardCell && /^\d+$/.test(rewardCell.text.trim()) && Number.isSafeInteger(amount)) {
                rewards.push({ name: rewardName, amount });
            }
            const extra = text(row[bonus]?.text ?? '');
            if (extra && !/^[-\u2014]$/.test(extra)) { rewards.push({ name: extra }); }
            achievements.push({ id: id(profile.gameId, 'achievement', `${achievementSourceUrl(source.url)}/${achievementSourceUrl(url)}/${detail}`),
                name: title, description: detail, url, requirements: requirements >= 0 && text(row[requirements]?.text ?? '') ? [text(row[requirements].text)] : [],
                hidden: /^(yes|true|hidden)$/i.test(secret),
                type: Object.values(AchievementType).find(value=>value.toLowerCase()===text(row[type]?.text??'').toLowerCase()) ?? AchievementType.Other,
                version: version >= 0 && /^\d+(?:\.\d+)*$/.test(row[version]?.text.trim()??'') ? row[version].text.trim() : '0',
                ...(rewards.length ? { rewards } : {}) });
        }
    }
    if (!expected || achievements.length !== expected) { throw new Error(`${source.name}: expected ${expected} achievements, parsed ${achievements.length}; previous catalog retained.`); }
    return addAchievementRewardIcons(profile.gameId, [{ id: id(profile.gameId, 'category', achievementSourceUrl(source.url)), name: source.name, description: '', url: source.url,
        ...(source.icon ? {icon:source.icon} : {}), achievements }])[0];
}

/** Add missing definitions without deleting or overwriting editor data, IDs, ordering or personal progress. */
export function mergeAchievementCategories(existing: Array<AchievementCategory>, incoming: Array<AchievementCategory>, gameId = 'genshin'): Array<AchievementCategory> {
    const result = parseAchievementCategories(existing);
    for (const category of parseAchievementCategories(incoming)) {
        const matches = result.filter(item => item.url && achievementSourceUrl(item.url) === achievementSourceUrl(category.url) || item.name === category.name);
        if (matches.length > 1) { throw new Error(`Ambiguous achievement category: ${category.name}.`); }
        const current = matches[0];
        if (!current) { result.push(structuredClone(category)); continue; }
        for (const achievement of category.achievements) {
            const matches = current.achievements.filter(item => item.id === achievement.id ||
                (item.url && achievementSourceUrl(item.url) === achievementSourceUrl(achievement.url) || item.name === achievement.name) && item.description === achievement.description);
            if (matches.length > 1) { throw new Error(`Ambiguous achievement: ${achievement.name}.`); }
            if (!matches.length) { current.achievements.push(structuredClone(achievement)); }
        }
    }
    return parseAchievementCategories(addAchievementRewardIcons(gameId, result));
}

type Dependencies = { read: (url: string) => Promise<SourcePage>; previous?: () => Promise<string | null>;
    save?: (categories: Array<AchievementCategory>, patchKey: string) => Promise<void> };

/** The weekly runner fetches all categories once per confirmed released patch. Failed scans never advance the checkpoint. */
export async function syncAchievements(gameId: string, version: Version, now: Date, dependencies: Dependencies): Promise<{ fetched: boolean; categories: number; achievements: number }> {
    const profile = getAchievementSource(gameId);
    if (!profile) {throw new Error(`Unsupported achievement source: ${gameId}.`);}
    const released = version.releaseDate ? new Date(version.releaseDate) : null;
    if (!version.title.trim() || !released || !Number.isFinite(released.getTime()) || released > now) { throw new Error('Achievements require a confirmed released patch.'); }
    const patchKey = JSON.stringify([achievementSourceUrl(version.url) || version.title.trim(), released.toISOString().slice(0,10)]);
    if (await dependencies.previous?.() === patchKey) { return {fetched:false,categories:0,achievements:0}; }
    const sources = parseAchievementIndex(profile, await dependencies.read(profile.url));
    const categories: Array<AchievementCategory> = [];
    for (const source of sources) {
        categories.push(parseAchievementCategory(profile, source, await dependencies.read(source.url)));
    }
    const validated = parseAchievementCategories(categories);
    await dependencies.save?.(validated, patchKey);
    return { fetched:true,categories:validated.length,achievements:validated.reduce((sum,category)=>sum+category.achievements.length,0) };
}


// Keep established Genshin entry points and IDs stable while sharing the import pipeline.
export const parseGenshinAchievementIndex = (page: SourcePage) => parseAchievementIndex(ACHIEVEMENT_SOURCES[0], page);
export const parseGenshinAchievementCategory = (source: CategorySource, page: SourcePage) => parseAchievementCategory(ACHIEVEMENT_SOURCES[0], source, page);
export const syncGenshinAchievements = (version: Version, now: Date, dependencies: Dependencies) => syncAchievements('genshin', version, now, dependencies);
export const parseHsrAchievementIndex = (page: SourcePage) => parseAchievementIndex(ACHIEVEMENT_SOURCES[1], page);
export const parseHsrAchievementCategory = (source: CategorySource, page: SourcePage) => parseAchievementCategory(ACHIEVEMENT_SOURCES[1], source, page);

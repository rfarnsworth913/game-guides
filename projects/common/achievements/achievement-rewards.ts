import { PRIMOGEM_ICON, STELLAR_JADE_ICON } from '@lib/constants/achievement-rewards.constants';
import type { AchievementCategory, AchievementReward } from '@lib/types/achievements.type';

/** Resolve known reward artwork without overwriting an editor's chosen icon. */
export function getAchievementRewardIcon(gameId: string, reward: AchievementReward): string | undefined {
    return reward.icon || (gameId === 'genshin' && /^primogems?$/i.test(reward.name.trim()) ? PRIMOGEM_ICON
        : gameId === 'hsr' && /^stellar jade$/i.test(reward.name.trim()) ? STELLAR_JADE_ICON : globalThis.undefined);
}

/** Fill missing reward artwork only; IDs, order, amounts and other definitions stay intact. */
export function addAchievementRewardIcons(gameId: string, categories: Array<AchievementCategory>): Array<AchievementCategory> {
    const result = structuredClone(categories);
    for (const category of result) {
        for (const item of [category, ...category.achievements]) {
            for (const reward of item.rewards ?? []) {
                const icon = getAchievementRewardIcon(gameId, reward);
                if (icon) { reward.icon = icon; }
            }
        }
    }
    return result;
}

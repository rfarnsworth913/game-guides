import type { Achievement, AchievementCategory, AchievementReward } from '@lib/types/achievements.type';
import { AchievementType } from '@lib/enums/achievements.enum';

export const ACHIEVEMENT_TYPES: readonly AchievementType[] = Object.values(AchievementType);

function validUrl(value: unknown): boolean {
    if (value === '') {return true;}
    if (typeof value !== 'string' || value.length > 2048) {return false;}
    try {return ['http:', 'https:'].includes(new URL(value).protocol);} catch {return false;}
}
function validRewards(value: unknown): boolean {
    return value === globalThis.undefined || Array.isArray(value) && value.length <= 100 && value.every(item => {
        if (!item || typeof item !== 'object') {return false;}
        const reward = item as AchievementReward;
        return Object.keys(reward).every(key => ['name', 'amount', 'icon'].includes(key)) && typeof reward.name === 'string' && !!reward.name.trim() && reward.name.length <= 5000 &&
            (reward.amount === globalThis.undefined || typeof reward.amount === 'number' && Number.isFinite(reward.amount) && reward.amount >= 0) && (reward.icon === globalThis.undefined || typeof reward.icon === 'string');
    });
}
function validBase(value: Record<string, unknown>): boolean {
    return typeof value['id'] === 'string' && !!value['id'].trim() && typeof value['name'] === 'string' && !!value['name'].trim() && value['name'].length <= 500 &&
        typeof value['description'] === 'string' && value['description'].length <= 10000 && validUrl(value['url']) && validRewards(value['rewards']);
}
export function validAchievement(input: unknown): input is Achievement {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {return false;}
    const value = input as Record<string, unknown>;
    return Object.keys(value).every(key => ['id', 'name', 'description', 'url', 'requirements', 'hidden', 'type', 'version', 'rewards'].includes(key)) && validBase(value) &&
        typeof value['hidden'] === 'boolean' && ACHIEVEMENT_TYPES.includes(value['type'] as AchievementType) && typeof value['version'] === 'string' && !!value['version'].trim() && value['version'].length <= 80 &&
        Array.isArray(value['requirements']) && value['requirements'].length <= 100 && value['requirements'].every(item => typeof item === 'string' && item.length <= 5000);
}
export function validAchievementCategory(input: unknown): input is AchievementCategory {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {return false;}
    const value = input as Record<string, unknown>;
    return Object.keys(value).every(key => ['id', 'name', 'icon', 'url', 'description', 'rewards', 'achievements'].includes(key)) && validBase(value) && typeof value['icon'] === 'string' &&
        Array.isArray(value['achievements']) && value['achievements'].length <= 20000 && value['achievements'].every(validAchievement);
}

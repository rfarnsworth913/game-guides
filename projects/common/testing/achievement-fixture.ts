import { AchievementType } from '@lib/enums/achievements.enum';
import type { Achievement, AchievementCategory } from '@lib/types/achievements.type';

export function achievementFixture(id = 'achievement', name = id): Achievement {
    return { id, name, description: '', url: '', requirements: [], hidden: false, type: AchievementType.Other, version: '0' };
}
export function achievementCategoryFixture(id = 'category', name = id): AchievementCategory {
    return { id, name, description: '', url: '', icon: '', achievements: [] };
}

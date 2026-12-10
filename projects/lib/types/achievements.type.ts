import { AchievementType } from "@lib/enums";

export type AchievementCategory = {
    name: string;                                // Human-readable label for the achievement category
    icon?: string;                               // Icon representing the achievement category
    description: string;                         // Description of the achievement category
    url: string;                                 // URL for the achievement category

    id: string;                                  // Unique identifier for the achievement category

    rewards?: Array<AchievementReward>;          // Reward given upon completing all achievements in this category

    achievements: Array<Achievement>;            // List of achievements within this category
};

export type Achievement = {
    name: string;                                // Human-readable label for the achievement category
    icon?: string;                               // Icon representing the achievement category
    description: string;                         // Description of the achievement category
    url: string;                                 // URL for the achievement category

    id: string;                                  // Unique identifier for the achievement

    requirements: Array<string>;                 // List of requirements to unlock the achievement
    hidden: boolean;                             // Indicates if the achievement is hidden
    type: AchievementType;                       // Type/category of the achievement
    version: string;                             // Game version in which the achievement was introduced

    rewards?: Array<AchievementReward>;          // List of rewards given upon completing the achievement
};

export type AchievementReward = {
    name: string;                                // Human-readable label for the achievement reward
    icon?: string;                               // Icon representing the achievement reward
    amount?: number;                             // Amount of the achievement reward
};

import type { AchievementCategory } from '@lib/types/achievements.type';
import type { CatalogEntry } from '@lib/types/workspace.type';
import type { PatchOverview } from '@lib/types/story-template.type';
import type { GameDocument } from '@lib/types/games.type';

export type StoredStory = {
    [key: string]: unknown;
    kind?: string;
    game?: string;
    category: {
        [key: string]: unknown;
        _id?: unknown;
        title: string;
        order: number;
        icon?: string;
        imageUrl?: string;
        content: {
            [key: string]: unknown;
            subsections: Array<CatalogEntry & Record<string, unknown>>;
        };
    };
};

export type StoredEvent = Record<string, unknown> & {
    title?: string;
    url?: string;
    icon?: string;
    eventType?: string;
};

export type StoredGameDocument = Record<string, unknown> & {
    gameId?: GameDocument['gameId'];
    gameConfiguration?: GameDocument['gameConfiguration'];
    content?: GameDocument['content'];
    story?: Array<StoredStory>;
    achievements?: Array<AchievementCategory>;
    events?: Array<StoredEvent>;
    characters?: Array<CatalogEntry>;
    inventory?: Array<CatalogEntry>;
    plans?: Array<CatalogEntry>;
    teams?: Array<CatalogEntry>;
    catalog?: Record<string, Array<CatalogEntry>> & { revision?: number };
    version?: Record<string, unknown>;
};

export type StoredQuestEntry = Record<string, unknown> & {
    id?: string;
    name: string;
    category: string;
    mainStory?: PatchOverview;
    sideStories?: PatchOverview;
};

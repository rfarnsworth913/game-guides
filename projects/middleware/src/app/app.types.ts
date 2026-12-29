import type { GearSourceReview } from "@lib/types/gear-source.type";
import type { GameRepository } from '../modules/games/games.repository';
import type { ProgressRepository } from '../modules/progress/progress.repository';
import type { Security } from '../core/auth/auth.types';
import type { GameLibraryRepository } from '../modules/game-library/game-library.repository';
import type { CollectibleSourceReview, StorySourceReview, YouTubeStoryReview } from "@lib/types/content-review.type";

export type CatalogRepository = Pick<GameRepository, 'read' | 'write' | 'parsed'> & Partial<Pick<GameRepository, 'codes' | 'list' | 'saveOverview' | 'archive' | 'objectives' | 'decide'>>;
export type AccountProgressRepository = Pick<ProgressRepository, 'read' | 'patch'>;
export type ApiDependencies = {
    gearReviews?: () => Promise<Array<GearSourceReview>>;
    storySourceReviews?: () => Promise<Array<StorySourceReview>>;
    collectibleReviews?: () => Promise<Array<CollectibleSourceReview>>;
    videoReviews?: () => Promise<Array<YouTubeStoryReview>>;
    repository: CatalogRepository;
    progress?: AccountProgressRepository;
    library?: Pick<GameLibraryRepository,'read'|'save'>;
    security: Security;
    ping: () => Promise<unknown>;
    assetsRoot: string;
};

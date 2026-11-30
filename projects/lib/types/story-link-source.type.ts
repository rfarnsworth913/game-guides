import type { STORY_SOURCE_ICON_PATHS } from '../constants/story-link-sources.constants';

export type StoryLinkSource = {
    name: string;
    kind: string;
    system: string;
    icon: keyof typeof STORY_SOURCE_ICON_PATHS;
    iconImage?: string;
    host: string;
};

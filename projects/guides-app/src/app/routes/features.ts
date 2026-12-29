import { UrlMatcher } from "@angular/router";


import { GameFeature } from '@lib/enums/games.enum';

const featurePages = new Set<string>(['dashboard', ...Object.values(GameFeature)]);


export const featureWorkspaceMatcher: UrlMatcher = (segments) => {
    const offset = segments[0]?.path === "games" ? 1 : 0;
    const count = segments.length - offset;

    if (count !== 2 && count !== 3) {
        return null;
    }

    const game = segments[offset];
    const page = segments[offset + 1];

    if (!featurePages.has(page.path)) {
        return null;
    }

    if (count === 3 && page.path !== "story") {
        return null;
    }

    return {
        consumed: segments,
        posParams: {
            game,
            page,
            ...count === 3 ? { section: segments[offset + 2] } : {},
        },
    };
};

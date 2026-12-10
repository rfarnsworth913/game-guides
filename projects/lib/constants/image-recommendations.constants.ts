/** Suggested upload sizes; images with other dimensions remain supported. */
export const imageRecommendations = {
    thumbnail: '640 × 360 px · 16:9 aspect ratio',
    square: '512 × 512 px · 1:1 aspect ratio',
    icon: '256 × 256 px · 1:1 aspect ratio',
    banner: '1200 × 400 px · 3:1 aspect ratio',
    characterBanner: '1920 × 480 px · 4:1 aspect ratio',
    header: '1200 × 240 px · 5:1 aspect ratio',
    fullArt: '1200 × 1600 px · 3:4 aspect ratio',
} as const;

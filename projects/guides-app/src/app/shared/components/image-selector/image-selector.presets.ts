import type { ImageSelectorConfig } from "./image-selector.models";

const full: ImageSelectorConfig = { variant: "full", recommendedWidth: 1200, recommendedHeight: 400, aspectRatio: 3, objectFit: "cover", previewMaxHeight: 320, assetTypes: ["banner"] };
const icon: ImageSelectorConfig = { variant: "inline", recommendedWidth: 256, recommendedHeight: 256, aspectRatio: 1, objectFit: "contain", preferTransparency: true, assetTypes: ["icon"] };
const artwork: ImageSelectorConfig = { variant: "artwork", recommendedWidth: 1200, recommendedHeight: 1600, aspectRatio: 3 / 4, objectFit: "contain", previewMaxWidth: 320, previewMaxHeight: 360, previewBackground: "transparent", preferTransparency: true, allowPreviewExpansion: true, assetTypes: ["character"] };
export const IMAGE_SELECTOR_PRESETS = {
    "game-icon": { ...icon, variant: "compact", recommendedWidth: 512, recommendedHeight: 512, previewWidth: 112, previewHeight: 112 },
    "attribute-icon": icon,
    "faction-icon": icon,
    "content-group-icon": icon,
    "material-icon": icon,
    "game-banner": full,
    "story-banner": full,
    "patch-banner": full,
    "event-banner": full,
    "header-background": { ...full, recommendedHeight: 240, aspectRatio: 5 },
    "region-banner": { ...full, recommendedHeight: 240, aspectRatio: 5 },
    "character-full-art": artwork,
    "character-portrait": { ...artwork, recommendedWidth: 600, recommendedHeight: 900, aspectRatio: 2 / 3 },
    "character-icon": { ...icon, variant: "compact", previewWidth: 112, previewHeight: 112, assetTypes: ["headshot"] },
    "media-thumbnail": { variant: "compact", recommendedWidth: 1280, recommendedHeight: 720, aspectRatio: 16 / 9, objectFit: "contain", previewWidth: 160, previewHeight: 90 },
    "lore-illustration": { ...artwork, recommendedWidth: 0, recommendedHeight: 0, aspectRatio: 0, assetTypes: ["landscape"] },
    "event-thumbnail": { variant: "compact", recommendedWidth: 640, recommendedHeight: 360, aspectRatio: 16 / 9, objectFit: "contain", previewWidth: 160, previewHeight: 90 },
    "custom": {},
} satisfies Record<string, ImageSelectorConfig>;
export type ImageSelectorPreset = keyof typeof IMAGE_SELECTOR_PRESETS;
export const IMAGE_SELECTOR_DEFAULTS: ImageSelectorConfig = {
    variant: "full",
    allowBrowse: true,
    allowUpload: true,
    allowUrl: true,
    allowRemove: true,
    showMetadata: true,
    showActualDimensions: true,
    showRecommendations: true,
    showFileRestrictions: true,
    maxFileSizeMB: 10,
    acceptedFileTypes: ["image/png", "image/jpeg", "image/webp", "image/gif"],
    uploadMode: "deferred",
    previewBackground: "solid",
    objectFit: "contain",
    previewWidth: 112,
    previewHeight: 112,
};
/**
 *
 */
export function imageSelectorConfig (preset: ImageSelectorPreset, overrides: ImageSelectorConfig = {}): ImageSelectorConfig {
    return { ...IMAGE_SELECTOR_DEFAULTS, ...IMAGE_SELECTOR_PRESETS[preset], ...overrides };
}

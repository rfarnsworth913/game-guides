import type { ImageCategory, ImageDetails } from "@lib/types/game-image.type";

export type ImageSelectorVariant = "full" | "compact" | "inline" | "artwork";
/** UI configuration only; persistent references continue using the existing image URL schema. */
export type ImageSelectorConfig = {
    label?: string;
    description?: string;
    variant?: ImageSelectorVariant;
    recommendedWidth?: number;
    recommendedHeight?: number;
    aspectRatio?: number;
    preferTransparency?: boolean;
    previewWidth?: number;
    previewHeight?: number;
    previewMaxWidth?: number;
    previewMaxHeight?: number;
    previewBackground?: "solid" | "transparent" | "checkerboard";
    previewPosition?: string;
    objectFit?: "contain" | "cover";
    allowPreviewExpansion?: boolean;
    allowBrowse?: boolean;
    allowUpload?: boolean;
    allowUrl?: boolean;
    allowRemove?: boolean;
    allowDragDrop?: boolean;
    showMetadata?: boolean;
    showActualDimensions?: boolean;
    showRecommendations?: boolean;
    showFileRestrictions?: boolean;
    required?: boolean;
    maxFileSizeMB?: number;
    acceptedFileTypes?: ReadonlyArray<string>;
    enforceDimensions?: boolean;
    enforceAspectRatio?: boolean;
    libraryScope?: "global" | "game";
    gameId?: string;
    assetTypes?: ReadonlyArray<ImageCategory>;
    uploadMode?: "immediate" | "deferred";
    disabled?: boolean;
    readonly?: boolean;
};
/** Existing persisted URL plus temporary frontend-only upload state; never serialize the file. */
export type ImageSelection = { reference: string; file?: File; metadata?: ImageDetails } | null;
export type ImageSize = { width: number; height: number };

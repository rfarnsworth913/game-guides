import { storyImageUrl } from "@common/quests/story-template";
import type { ImageSelectorConfig, ImageSize } from "./image-selector.models";

const mimeTypes: Record<string, string> = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp" };
export function imageFileType (file: File): string { return mimeTypes[file.name.split(".").at(-1)?.toLowerCase() ?? ""] ?? file.type.toLowerCase(); }
export function imageFileError (file: File, config: ImageSelectorConfig): string {
    if (!file.size || file.size > (config.maxFileSizeMB ?? 10) * 1024 * 1024) { return `Choose a non-empty image of ${config.maxFileSizeMB ?? 10} MB or smaller.`; }
    const type = imageFileType(file);
    // The existing upload server supports these raster formats. SVG is deliberately excluded.
    if (!Object.values(mimeTypes).includes(type) || !config.acceptedFileTypes?.some(accepted => accepted === type || accepted.toLowerCase() === `.${file.name.split(".").at(-1)?.toLowerCase()}`)) {
        return "Choose a PNG, JPEG, WebP, or GIF image supported by this field.";
    }
    return "";
}
export function imageSizeMessages (size: ImageSize, config: ImageSelectorConfig): { error: string; warning: string } {
    const dimensions = !!config.recommendedWidth && !!config.recommendedHeight && (size.width !== config.recommendedWidth || size.height !== config.recommendedHeight);
    const ratio = !!config.aspectRatio && Math.abs(size.width / size.height - config.aspectRatio) / config.aspectRatio > 0.03;
    return {
        error: dimensions && config.enforceDimensions ? "The image must match the required dimensions." : ratio && config.enforceAspectRatio ? "The image must match the required aspect ratio." : "",
        warning: dimensions || ratio ? "This image differs from the recommended size or aspect ratio; it will keep its original proportions." : "",
    };
}
export async function loadImageSize (url: string): Promise<ImageSize> {
    return new Promise((resolve, reject) => {
        const image = new Image();
        const timer = setTimeout(() => { image.src = ""; reject(new Error("Image preview timed out. Please try again.")); }, 15_000);
        image.onload = () => { clearTimeout(timer); resolve({ width: image.naturalWidth, height: image.naturalHeight }); };
        image.onerror = () => { clearTimeout(timer); reject(new Error("The image could not be decoded. Choose a valid image.")); };
        image.src = url;
    });
}
export async function decodeImageFile (file: File): Promise<ImageSize> {
    if (typeof createImageBitmap === "function") {
        const bitmap = await createImageBitmap(file);
        try { return { width: bitmap.width, height: bitmap.height }; } finally { bitmap.close(); }
    }
    const url = URL.createObjectURL(file);
    try { return await loadImageSize(url); } finally { URL.revokeObjectURL(url); }
}
export function imageUrlError (value: string): string { return value.trim() && !storyImageUrl(value.trim()) ? "Use an HTTP(S) image URL or an existing uploaded image reference." : ""; }

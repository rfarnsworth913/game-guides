/** Match video identities, ignoring tracking parameters and playback timestamps. */
export function youtubeVideoId(value: string): string | null {
    try {
        const url = new URL(value);
        if (!["https:", "http:"].includes(url.protocol)) { return null; }
        const host = url.hostname.toLowerCase().replace(/^(www|m)\./, "");
        const path = url.pathname.split("/").filter(Boolean);
        const id = host === "youtu.be" ? path[0] : ["youtube.com", "youtube-nocookie.com"].includes(host)
            ? path[0] === "watch" ? url.searchParams.get("v") : ["shorts", "embed", "live"].includes(path[0]) ? path[1] : null : null;
        return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    } catch { return null; }
}

/** Includes nested group/route headers, rows, notes and legacy template fields. */
export function storyVideoIds(content: unknown): Set<string> {
    const ids = new Set<string>();
    const visit = (value: unknown): void => {
        if (typeof value === "string") {
            for (const url of value.match(/https?:\/\/[^\s<>"'\])]+/g) ?? []) {
                const id = youtubeVideoId(url);
                if (id) { ids.add(id); }
            }
        } else if (Array.isArray(value)) { value.forEach(visit); }
        else if (value && typeof value === "object") { Object.values(value).forEach(visit); }
    };
    visit(content);
    return ids;
}

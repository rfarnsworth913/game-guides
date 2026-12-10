/** Game8 article identity excludes tracking, fragments and trailing slashes. */
export function game8ArticleUrl(value: string): string | null {
    try {
        const url = new URL(value);
        if (!["https:", "http:"].includes(url.protocol) || url.hostname !== "game8.co") { return null; }
        const path = url.pathname.replace(/\/$/, "");
        if (!/^\/games\/[^/]+\/archives\/\d+$/.test(path)) { return null; }
        return `${url.hostname}${path}`;
    } catch { return null; }
}

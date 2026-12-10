/** MediaWiki article identity: preserve case; normalize spaces, encoding, fragments and tracking. */
export function wikiArticleUrl(value: string): string | null {
    try {
        const url = new URL(value);
        if (!["https:", "http:"].includes(url.protocol) || !url.pathname.startsWith("/wiki/")) { return null; }
        return `${url.host.toLowerCase()}${decodeURIComponent(url.pathname).replaceAll(" ", "_").replace(/\/$/, "")}`;
    } catch { return null; }
}

/** Section inventories must distinguish headings on the same article. */
export function wikiSectionUrl(value: string): string | null {
    const article = wikiArticleUrl(value);
    if (!article) { return null; }
    try {
        const fragment = decodeURIComponent(new URL(value).hash.slice(1)).replaceAll(" ", "_");
        return fragment ? `${article}#${fragment}` : article;
    } catch { return null; }
}

/** Includes row links, group/route headers, Markdown notes and referenced shared records. */
export function storyArticleUrls(content: unknown, preserveFragments = false, identity?: (value: string) => string | null): Set<string> {
    const urls = new Set<string>();
    const add = (value: string) => { const key = identity ? identity(value) : preserveFragments ? wikiSectionUrl(value) : wikiArticleUrl(value); if (key) { urls.add(key); } };
    const visit = (value: unknown): void => {
        if (typeof value === "string") {
            add(value.trim());
            for (let candidate of value.match(/https?:\/\/[^\s<>"\]]+/g) ?? []) {
                candidate = candidate.replace(/[.,;]+$/, "");
                while (candidate.endsWith(")") && (candidate.match(/\)/g)?.length ?? 0) > (candidate.match(/\(/g)?.length ?? 0)) { candidate = candidate.slice(0, -1); }
                add(candidate);
            }
        } else if (Array.isArray(value)) { value.forEach(visit); }
        else if (value && typeof value === "object") { Object.values(value).forEach(visit); }
    };
    visit(content);
    return urls;
}

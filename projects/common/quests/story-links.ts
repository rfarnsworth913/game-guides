import type { Entry } from '@lib/types/workspace.type';

/** Keep existing section paths, including the suffix used for duplicate section names. */
export function storySectionSlug(section: Entry, sections: Entry[]): string {
    const slug = (name: string) => name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
        .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
    const base = slug(section.name);
    return sections.some(item => item.id !== section.id && item.game === section.game &&
        item.kind === 'story-category' && slug(item.name) === base) ? `${base}-${section.id}` : base;
}

/** Reserve internal anchor names for old bookmarks and row-level links. */
function subsectionSlug(name: string): string {
    const base = name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
        .replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'subsection';
    return base.startsWith('story-') ? 'guide-' + base : base;
}

export function storyLinks(entries: Entry[], game: string) {
    const fragments = new Map<string, string>();
    const used = new Map<string, Set<string>>();
    // Assign duplicate suffixes independently of display order and visibility filters.
    const stories = entries.filter(entry => entry.game === game && entry.kind === 'story')
        .sort((a,b) => a.id.localeCompare(b.id, 'en'));
    for (const entry of stories) {
        const section = entry.storySection ?? '';
        const names = used.get(section) ?? new Set<string>();
        used.set(section, names);
        const base = subsectionSlug(entry.name);
        let slug = base;
        for (let number = 2; names.has(slug); number++) { slug = base + '-' + number; }
        names.add(slug);
        fragments.set(entry.id, slug);
    }
    const fragment = (entry: Entry) => fragments.get(entry.id) ?? subsectionSlug(entry.name);
    return {
        fragment,
        url(entry: Entry): string {
            const section = entries.find(item => item.game === game && item.kind === 'story-category' && item.id === entry.storySection);
            const path = section ? '/' + storySectionSlug(section, entries)
                : entry.storySection ? '?section=' + encodeURIComponent(entry.storySection) : '';
            return `/games/${encodeURIComponent(game)}/story${path}#${encodeURIComponent(fragment(entry))}`;
        },
    };
}

import { STORY_LINK_SOURCES } from '@lib/constants/story-link-sources.constants';
import type { StoryLinkSource } from '@lib/types/story-link-source.type';
import { httpUrl } from './story-template';

/** Classify content destinations without fetching them or altering stored URLs. */
export function storyLinkSource(value: string): StoryLinkSource | null {
    const safe = httpUrl(value);
    if (!safe) { return null; }
    const host = new URL(safe).hostname.toLowerCase().replace(/^www\./, '');
    const source = STORY_LINK_SOURCES.find(item => item.hosts.some(domain => host === domain || host.endsWith('.' + domain)));
    if (source) { return { name: source.name, kind: source.kind, system: source.system, icon: source.icon, host, ...('iconImage' in source ? { iconImage: source.iconImage } : {}) }; }
    if (host.endsWith('.wiki')) { return { name: 'Wiki', kind: 'wiki', system: 'Wiki', icon: 'wiki', host }; }
    return { name: host, kind: 'website', system: 'Website', icon: 'website', host };
}

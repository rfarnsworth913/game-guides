import { httpUrl } from '@common/quests/story-template';

/** Use only validated video IDs on recognized YouTube hosts; no API key or page scraping. */
export function youtubeThumbnailUrl(value: string): string | null {
    const safe = httpUrl(value);
    if (!safe) {return null;}
    const url = new URL(safe), host = url.hostname.toLowerCase().replace(/^www\./, '');
    let id = '';
    if (host === 'youtu.be') {id = url.pathname.slice(1);}
    else if (['youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtube-nocookie.com'].includes(host)) {
        id = url.pathname === '/watch' ? url.searchParams.get('v') ?? '' : url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)\/?$/)?.[1] ?? '';
    }
    // The widescreen variant avoids the letterboxing baked into hqdefault.
    return /^[A-Za-z0-9_-]{11}$/.test(id) ? `https://i.ytimg.com/vi/${id}/mqdefault.jpg` : null;
}

import { storyLinkSource } from '@common/quests/story-link-source';
import { STORY_LINK_SOURCES } from '@lib/constants/story-link-sources.constants';

describe('Story content sources', () => {
    it.each(STORY_LINK_SOURCES.flatMap(source => source.hosts.map(host => ({ host, source }))))('classifies $host using the common source registry', ({ host, source }) => {
        expect(storyLinkSource('https://' + host + '/content')).toMatchObject({ name: source.name, kind: source.kind, icon: source.icon });
        expect(storyLinkSource('https://www.' + host + '/content')?.kind).toBe(source.kind);
        expect(storyLinkSource('https://' + host + '.unrelated.example/content')?.kind).toBe('website');
    });
    it('recognizes wiki subdomains before their parent platform and arbitrary wiki domains', () => {
        expect(storyLinkSource('https://genshin-impact.fandom.com/wiki/Books')?.kind).toBe('wiki');
        expect(storyLinkSource('https://endfield.wiki.gg/wiki/Story')?.kind).toBe('wiki');
        expect(storyLinkSource('https://wiki.hoyolab.com/article')?.kind).toBe('wiki');
        expect(storyLinkSource('https://example.wiki/quest')?.kind).toBe('wiki');
        expect(storyLinkSource('https://www.hoyolab.com/article')?.kind).toBe('community');
        expect(storyLinkSource('https://unknown.example/quest')).toMatchObject({ name: 'unknown.example', kind: 'website', icon: 'website' });
    });
    it.each(['', '/games/genshin/story', 'javascript' + ':alert(1)', 'data:text/plain,hi', 'file:///tmp/content'])('rejects non-external sources: %s', value => {
        expect(storyLinkSource(value)).toBeNull();
    });
});

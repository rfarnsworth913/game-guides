import { TestBed } from '@angular/core/testing';
import { StoryContentList } from './story-content-list';
import { emptyPatchOverview } from '@common/quests/story-template';
import type { Entry } from '../../../../../../core/state/workspace.store';
import type { StoryTableRow } from '@lib/types/story-template.type';
import { StoryRequirementType } from '@lib/enums/story-tracking.enum';

describe('Patch overview reading layout', () => {
    const row = (id: string, groupId: string, contentUrl = ''): StoryTableRow => ({ id, groupId, content: id, contentUrl, contentType: '', patch: '1.0', notes: '' });
    function setup() {
        const data = { ...emptyPatchOverview(), groups: [
            { id: 'notes', title: 'Patch Notes', contentUrl: 'https://example.com/notes' },
            { id: 'trailers', title: 'Trailers & Teasers' },
            { id: 'music', title: 'Music & EPs' },
            { id: 'other', title: 'Developer notes' },
            { id: 'clips', title: 'Cutscenes' },
        ], rows: [
            { ...row('notes-row', 'notes'), notes: 'Official **update** information.' },
            { ...row('trailer', 'trailers', 'https://youtu.be/abc'), thumbnailUrl: 'https://example.com/thumb.webp', duration: '02:36' },
            row('song', 'music', 'https://www.bilibili.com/video/abc'), row('other-row', 'other'), row('clip', 'clips'),
        ] };
        const entry: Entry = { id: 'patch', game: 'genshin', kind: 'story', category: 'patch-overview', name: 'Patch', notes: '', order: 0, day: '', rarity: 1, members: [], requirements: [], completed: false, quantity: 0, target: 0, patchOverview: data, storyRowCompletion: { trailer: true } };
        const fixture = TestBed.createComponent(StoryContentList);
        fixture.componentRef.setInput('data', data);
        fixture.componentRef.setInput('entry', entry);
        fixture.detectChanges();
        return { fixture, component: fixture.componentInstance, root: fixture.nativeElement as HTMLElement, data, entry };
    }
    it('renders individual cards without an outer media wrapper or changes to stored ordering and anchors', () => {
        const { component, root, data } = setup();
        const before = structuredClone(data);
        expect(component.groups().map(group => group.id)).toEqual(['notes', 'trailers', 'music', 'other', 'clips']);
        expect(root.querySelector('.patch-media-panel')).toBeNull();
        expect(root.querySelectorAll('.patch-reading-view > .guide-content-section')).toHaveLength(5);
        expect(root.querySelectorAll('.patch-reading-view > .patch-media-group')).toHaveLength(3);
        expect([...root.querySelectorAll('[data-story-row]')].map(item => item.getAttribute('data-story-row'))).toEqual(data.rows.map(item => item.id));
        expect(root.querySelector('#story-row-patch-trailer')).not.toBeNull();
        expect(root.querySelector('.patch-group-heading a')?.getAttribute('href')).toBe('https://example.com/notes');
        expect(root.querySelector('.patch-row-description')?.textContent).toContain('Official update information.');
        expect(data).toEqual(before);
    });
    it('keeps canonical counters when hiding completed rows and emits the original row on toggle', () => {
        const { fixture, component, root, data, entry } = setup();
        const toggled = vi.fn();
        component.toggled.subscribe(toggled);
        const input = root.querySelector<HTMLInputElement>('#story-row-patch-notes-row input')!;
        input.click();
        expect(toggled).toHaveBeenCalledWith(data.rows[0]);
        expect(input.checked).toBe(false);
        fixture.componentRef.setInput('entry', { ...entry, storyRowCompletion: { ...entry.storyRowCompletion, 'notes-row': true } });
        fixture.detectChanges();
        expect(input.checked).toBe(true);
        expect(component.groupProgress('notes')).toEqual({ completed: 1, total: 1, percent: 100 });
        const tracker = root.querySelector('#patch-group-patch-notes .guide-group-progress')!;
        expect(tracker.querySelector('strong')?.textContent).toBe('1 / 1');
        expect(tracker.querySelector('small')?.textContent).toBe('100%');
        expect(getComputedStyle(tracker).flexDirection).toBe('row');
        fixture.componentRef.setInput('incompleteOnly', true);
        fixture.detectChanges();
        expect(root.querySelector('#story-row-patch-trailer')).toBeNull();
        expect(component.groupProgress('trailers')).toEqual({ total: 1, completed: 1, percent: 100 });
        expect(component.groupProgress('music')).toEqual({ total: 1, completed: 0, percent: 0 });
    });
    it('shows thumbnails from saved metadata and collapses accessibly without changing the stored rows', () => {
        const { fixture, root, component, data } = setup();
        const trailer = root.querySelector('#story-row-patch-trailer')!;
        expect(trailer.textContent).toContain('02:36');
        expect(trailer.textContent).toContain('YouTube');
        expect(root.querySelector('.patch-media-thumbnail')).toBeNull();
        expect(trailer.querySelector('img')?.getAttribute('src')).toBe(data.rows[1].thumbnailUrl);
        expect(trailer.querySelector('.patch-media-provider.youtube svg path')).not.toBeNull();
        expect(trailer.querySelector('.patch-media-provider')?.textContent?.trim()).toBe('YouTube');
        expect(data.rows[1].thumbnailUrl).toBe('https://example.com/thumb.webp');
        expect(data.rows[1].duration).toBe('02:36');
        const toggle = root.querySelector<HTMLButtonElement>('[aria-label="Toggle Trailers & Teasers"]')!;
        toggle.click();
        fixture.detectChanges();
        expect(toggle.getAttribute('aria-expanded')).toBe('false');
        expect(root.querySelector('#guide-group-patch-trailers')?.hasAttribute('inert')).toBe(true);
        expect(component.mediaProvider({ ...data.rows[1], contentUrl: 'https://youtube.com.evil.example/video' })?.kind).toBe('website');
        expect(component.mediaProvider({ ...data.rows[1], contentUrl: 'javascript' + ':alert(1)' })).toBeNull();
    });
    it.each(['main-story', 'side-stories', 'world-quests', 'character-information', 'lore', 'events', 'endgame-activity'])('shows recognized video providers and saved thumbnails in %s', category => {
        const { fixture, entry, root, data, component } = setup();
        fixture.componentRef.setInput('entry', { ...entry, category, mainStory: data, sideStories: data, worldQuests: data, characterInformation: data, lore: data, eventStory: data });
        fixture.detectChanges();
        const video = root.querySelector('#story-row-patch-trailer')!;
        expect(video.querySelector('.patch-media-provider.youtube')?.textContent).toContain('YouTube');
        expect(video.querySelector('.patch-media-provider.youtube svg')).not.toBeNull();
        expect(getComputedStyle(video.querySelector('.patch-media-provider.youtube > span')!).backgroundColor).toBe('rgb(237, 22, 38)');
        expect(root.querySelector('.patch-media-provider.bilibili')?.textContent).toContain('Bilibili');
        expect(video.querySelector('img')?.getAttribute('src')).toBe(data.rows[1].thumbnailUrl);
        expect(video.querySelector('.guide-row-title a')?.getAttribute('href')).toBe('https://youtu.be/abc');
        expect(component.mediaRow({ ...data.rows[0], contentUrl: 'https://example.com/wiki' })).toBe(true);
        expect(component.mediaRow({ ...data.rows[0], contentUrl: 'https://youtube.com.evil.example/video' })).toBe(true);
        expect(component.mediaRow({ ...data.rows[0], rowType: 'heading', contentUrl: 'https://youtu.be/abc' })).toBe(false);
    });
    it.each(['patch-overview', 'main-story', 'side-stories', 'world-quests', 'character-information', 'lore', 'events', 'endgame-activity'])('shows consistent row source icons in %s, leaving header links unchanged', category => {
        const { fixture, entry, root, data } = setup();
        const rows = [
            row('wiki-source', 'notes', 'https://endfield.wiki.gg/wiki/Quest'),
            row('guide-source', 'notes', 'https://game8.co/games/Endfield'),
            row('comic-source', 'notes', 'https://mangadex.org/title/abc'),
            row('generic-source', 'notes', 'https://unknown.example/page'),
            row('hoyolab-source', 'notes', 'https://www.hoyolab.com/article/123'),
            row('fextralife-source', 'notes', 'https://granbluefantasyrelink.wiki.fextralife.com/Quests'),
            row('wilds-source', 'notes', 'https://monsterhunterwilds.wiki.fextralife.com/Quests'),
            row('neoseeker-source', 'notes', 'https://www.neoseeker.com/final-fantasy-resonance/Earth_Shrine'),
        ];
        const updated = { ...data, rows };
        fixture.componentRef.setInput('entry', { ...entry, category, patchOverview: updated, mainStory: updated, sideStories: updated, worldQuests: updated, characterInformation: updated, lore: updated, eventStory: updated });
        fixture.componentRef.setInput('data', updated); fixture.detectChanges();
        const badges = [...root.querySelectorAll('.patch-media-provider')];
        expect(badges.map(badge => badge.textContent?.trim())).toEqual(['Wiki', 'Game8', 'MangaDex', 'unknown.example', 'HoYoLAB', 'Fextralife', 'Fextralife', 'Neoseeker']);
        expect(badges.every(badge => badge.closest('[data-story-row]') !== null)).toBe(true);
        expect(root.querySelector('.guide-section-heading .patch-media-provider')).toBeNull();
        expect(badges.every(badge => getComputedStyle(badge.querySelector('span')!).width === '23px')).toBe(true);
        expect(badges.map(badge => getComputedStyle(badge.querySelector('svg, img')!).width)).toEqual(['23px', '26px', '16px', '16px', '26px', '26px', '26px', '26px']);
        expect(badges[6].querySelector('img')?.getAttribute('src')).toBe('source-icons/fextralife.svg');
        expect(badges[7].querySelector('img')?.getAttribute('src')).toBe('source-icons/neoseeker.svg');
        const fextralifeImage = badges[5].querySelector('img')!;
        expect(fextralifeImage.getAttribute('src')).toBe('source-icons/fextralife.svg');
        expect(getComputedStyle(fextralifeImage).height).toBe('26px');
        const game8Image = badges[1].querySelector('img')!;
        expect(game8Image.getAttribute('src')).toBe('source-icons/game8.webp');
        expect(getComputedStyle(game8Image).height).toBe('26px');
        expect(getComputedStyle(game8Image).objectFit).toBe('contain');
        expect(getComputedStyle(badges[1].querySelector('span')!).backgroundColor).toBe('rgba(0, 0, 0, 0)');
        game8Image.dispatchEvent(new Event('error')); fixture.detectChanges();
        expect(badges[1].querySelector('img')).toBeNull();
        expect(badges[1].querySelector('svg')?.getAttribute('viewBox')).toBe('5 2 14 20');
        const hoyolabImage = badges[4].querySelector('img')!;
        expect(hoyolabImage.getAttribute('src')).toBe('source-icons/hoyolab.webp');
        expect(getComputedStyle(hoyolabImage).height).toBe('26px');
        expect(getComputedStyle(hoyolabImage).objectFit).toBe('contain');
        expect(getComputedStyle(badges[4].querySelector('span')!).backgroundColor).toBe('rgba(0, 0, 0, 0)');
        hoyolabImage.dispatchEvent(new Event('error')); fixture.detectChanges();
        expect(badges[4].querySelector('img')).toBeNull();
        expect(badges[4].querySelector('svg')?.getAttribute('viewBox')).toBe('3 3 18 18');
    });
    it('uses the shared group card layout for lore', () => {
        const { fixture, entry, root } = setup();
        fixture.componentRef.setInput('entry', { ...entry, category: 'lore', lore: entry.patchOverview });
        fixture.detectChanges();
        expect(root.querySelector('.patch-media-panel')).toBeNull();
        expect(root.querySelector('.patch-group-heading')).not.toBeNull();
        expect(root.querySelectorAll('.guide-content-section')).toHaveLength(5);
    });
    it.each(['patch-overview', 'main-story', 'side-stories', 'world-quests', 'character-information', 'lore', 'events', 'endgame-activity'])('uses shared density, automatic video thumbnails and header geometry in %s', category => {
        const { fixture, entry, data, root } = setup();
        const rows = [
            row('compact', 'notes'),
            { ...row('detailed', 'notes'), context: { subtype: 'Enemy Ace' } },
            { ...row('auto-video', 'notes', 'https://youtu.be/dQw4w9WgXcQ'), patch: '9.9' },
        ];
        const updated = { ...data, rows };
        const original = structuredClone(updated);
        fixture.componentRef.setInput('entry', { ...entry, category, storyContent: updated });
        fixture.componentRef.setInput('data', updated); fixture.detectChanges();
        expect([...root.querySelectorAll('[data-story-row]')].map(element => element.getAttribute('data-density'))).toEqual(['compact', 'detailed', 'media']);
        const video = root.querySelector('#story-row-patch-auto-video')!;
        expect(video.querySelector('img')?.getAttribute('src')).toBe('https://i.ytimg.com/vi/dQw4w9WgXcQ/mqdefault.jpg');
        const previewStyle = getComputedStyle(video.querySelector('.lore-thumbnail')!);
        expect([previewStyle.width, previewStyle.height]).toEqual(['112px', '63px']);
        // Every media cell, including the patch badge, shares one vertical center.
        const compact = root.querySelector('#story-row-patch-compact')!;
        expect(getComputedStyle(video).alignItems).toBe('center');
        expect(getComputedStyle(video).paddingTop).toBe(getComputedStyle(compact).paddingTop);
        expect(getComputedStyle(video.querySelector('.guide-row-tracking')!).alignSelf).toBe('center');
        expect(getComputedStyle(video.querySelector('.patch-media-provider')!).alignSelf).toBe('center');
        expect(getComputedStyle(video.querySelector('.guide-row-body')!).alignSelf).toBe('center');
        expect(getComputedStyle(video.querySelector('.lore-thumbnail')!).alignSelf).toBe('center');
        expect(getComputedStyle(video.querySelector('gg-patch-badge')!).alignSelf).toBe('center');
        const header = root.querySelector('.guide-section-heading')!;
        expect(getComputedStyle(header).minHeight).toBe('60px');
        expect(root.querySelector('#story-row-patch-detailed .guide-row-tags')?.textContent).toContain('Enemy Ace');
        expect(root.querySelector('#story-row-patch-compact .guide-row-title')?.textContent?.trim()).toBe('compact');
        expect(updated).toEqual(original);
    });
    it('keeps a single visible requirement compact and expands rows with multiple requirements', () => {
        const { fixture, entry, data, root } = setup();
        const prerequisite = { type: StoryRequirementType.Prerequisite, text: 'Adventure Rank 5' };
        const rows = [
            { ...row('single-requirement', 'notes'), context: { requirements: [prerequisite, { ...prerequisite, text: '  ' }] } },
            { ...row('multiple-requirements', 'notes'), context: { requirements: [prerequisite, { ...prerequisite, text: 'Complete the prologue' }] } },
        ];
        const updated = { ...data, rows };
        fixture.componentRef.setInput('entry', { ...entry, category: 'world-quests', storyContent: updated });
        fixture.componentRef.setInput('data', updated); fixture.detectChanges();
        const single = root.querySelector('#story-row-patch-single-requirement')!;
        const multiple = root.querySelector('#story-row-patch-multiple-requirements')!;
        expect(single.getAttribute('data-density')).toBe('compact');
        expect(getComputedStyle(single).minHeight).toBe('52px');
        expect(single.querySelector('.guide-objective-requirements')?.textContent).toContain('Adventure Rank 5');
        expect(multiple.getAttribute('data-density')).toBe('detailed');
        expect(multiple.querySelectorAll('.guide-objective-requirements li')).toHaveLength(2);
    });
    it('adds automatic YouTube and optional wiki thumbnails with stable completion and broken-image fallback', () => {
        const { fixture, entry, root, data, component } = setup();
        const youtube = row('youtube', 'trailers', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
        const wiki = { ...row('wiki', 'notes', 'https://genshin-impact.fandom.com/wiki/Breeze_Amidst_the_Forest'), thumbnailUrl: '/api/games/genshin/images/book.webp' };
        const plainWiki = row('plain-wiki', 'notes', 'https://genshin-impact.wiki.gg/wiki/Books');
        const rows = [youtube, wiki, plainWiki];
        const updated = { ...data, rows };
        const before = structuredClone(updated);
        fixture.componentRef.setInput('data', updated);
        fixture.componentRef.setInput('entry', { ...entry, category: 'lore', lore: updated }); fixture.detectChanges();
        expect(root.querySelector('#story-row-patch-youtube img')?.getAttribute('src')).toBe('https://i.ytimg.com/vi/dQw4w9WgXcQ/mqdefault.jpg');
        expect(root.querySelector('#story-row-patch-wiki img')?.getAttribute('src')).toBe(wiki.thumbnailUrl);
        expect(root.querySelector('#story-row-patch-wiki .patch-media-provider.wiki')?.textContent?.trim()).toBe('Wiki');
        expect(root.querySelector('#story-row-patch-plain-wiki img')).toBeNull();
        expect(root.querySelector('#story-row-patch-plain-wiki .patch-media-provider.wiki')?.textContent?.trim()).toBe('Wiki');
        const input = root.querySelector<HTMLInputElement>('#story-row-patch-youtube input')!;
        root.querySelector<HTMLImageElement>('#story-row-patch-youtube img')!.dispatchEvent(new Event('error')); fixture.detectChanges();
        expect(root.querySelector('#story-row-patch-youtube .lore-thumbnail-unavailable')?.textContent).toBe('No preview');
        expect(root.querySelector('#story-row-patch-youtube input')).toBe(input);
        expect(input.checked).toBe(false);
        expect(updated).toEqual(before);
        expect(component.mediaProvider({ ...plainWiki, contentUrl: 'https://genshin-impact.wiki.gg.evil.example/wiki/Books' })?.kind).toBe('website');
        expect(component.thumbnail({ ...youtube, thumbnailUrl: wiki.thumbnailUrl })).toBe(wiki.thumbnailUrl);
    });
});

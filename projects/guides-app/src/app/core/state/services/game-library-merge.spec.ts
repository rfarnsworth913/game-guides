import { mergeGameLibraryChanges } from './game-library-merge';
import { emptyGameLibrary, validGameLibrary } from '@common/workspace/game-library';

describe('Concurrent library changes', () => {
    it('merges independent collection memberships and nested preferences without mutating snapshots', () => {
        const base = emptyGameLibrary();
        base.collections = [{ id: 'playing', label: 'Playing', icon: '', gameIds: ['genshin'], createdAt: '2026-11-27', updatedAt: '2026-11-27' }];
        const draft = structuredClone(base), latest = structuredClone(base);
        draft.collections[0].gameIds.push('hsr'); draft.preferences.collapsedSections.pinnedGames = true;
        latest.revision = 4; latest.collections[0].label = 'Play next'; latest.collections[0].gameIds.push('endfield');
        latest.preferences.sortBy = 'recently-used'; latest.preferences.collapsedSections.collections = true;
        const merged = mergeGameLibraryChanges(base, draft, latest);
        expect(merged.collections[0]).toMatchObject({ label: 'Play next', gameIds: ['genshin', 'endfield', 'hsr'] });
        expect(merged.preferences).toMatchObject({ sortBy: 'recently-used', collapsedSections: { pinnedGames: true, collections: true } });
        expect(validGameLibrary(merged)).toBe(true);
        expect(base.collections[0].gameIds).toEqual(['genshin']); expect(latest.collections[0].gameIds).toEqual(['genshin', 'endfield']);
    });
    it('preserves a newer visit and remote pins when applying an older favorite change', () => {
        const base = emptyGameLibrary();
        base.games = [{ gameId: 'genshin', isFavorite: false, isPinned: false, lastAccessedAt: '2026-11-26T12:00:00Z', lastVisitedFeatureId: 'story' }];
        const draft = structuredClone(base), latest = structuredClone(base);
        draft.games[0].isFavorite = true;
        latest.games[0] = { ...latest.games[0], isPinned: true, lastAccessedAt: '2026-11-27T12:00:00Z', lastVisitedFeatureId: 'events' }; latest.pinnedOrder = ['genshin'];
        const merged = mergeGameLibraryChanges(base, draft, latest);
        expect(merged.games[0]).toMatchObject({ isFavorite: true, isPinned: true, lastVisitedFeatureId: 'events', lastAccessedAt: '2026-11-27T12:00:00Z' });
        expect(merged.pinnedOrder).toEqual(['genshin']); expect(validGameLibrary(merged)).toBe(true);
    });
});

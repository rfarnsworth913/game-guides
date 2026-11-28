import type { UserGameLibrary, UserGamePreference } from '@lib/types';

/** Reapply the user's original field changes, never replay a toggle against newer server state. */
export function mergeGameLibraryChanges(base: UserGameLibrary, draft: UserGameLibrary, latest: UserGameLibrary): UserGameLibrary {
    const fields = <T extends object>(before: Partial<T>, after: T, current: T): T => {
        const result = { ...current };
        for (const key of new Set([...Object.keys(before), ...Object.keys(after)]) as Set<keyof T>) {
            if (JSON.stringify(before[key]) !== JSON.stringify(after[key])) {
                if (key in after) {result[key] = after[key];} else {Reflect.deleteProperty(result, key);}
            }
        }
        return result;
    };
    const members = (before: string[], after: string[], current: string[]) => [...new Set([
        ...current.filter(id => !before.includes(id) || after.includes(id)), ...after.filter(id => !before.includes(id)),
    ])];
    const result = structuredClone(latest);
    for (const game of draft.games) {
        const before = base.games.find(item => item.gameId === game.gameId) ?? { gameId: game.gameId, isFavorite: false, isPinned: false };
        const index = result.games.findIndex(item => item.gameId === game.gameId);
        const current = index >= 0 ? result.games[index] : before;
        const merged = fields<UserGamePreference>(before, game, current);
        // An older tab's navigation timestamp must not replace a newer visit.
        if ((current.lastAccessedAt ?? '') > (game.lastAccessedAt ?? '')) {
            merged.lastAccessedAt = current.lastAccessedAt;
            merged.lastVisitedFeatureId = current.lastVisitedFeatureId;
        }
        if (index >= 0) {result.games[index] = merged;} else {result.games.push(merged);}
    }
    result.games = result.games.filter(game => !base.games.some(item => item.gameId === game.gameId) || draft.games.some(item => item.gameId === game.gameId));
    for (const collection of draft.collections) {
        const before = base.collections.find(item => item.id === collection.id);
        const index = result.collections.findIndex(item => item.id === collection.id);
        const current = index >= 0 ? result.collections[index] : collection;
        const merged = fields(before ?? {}, collection, current);
        merged.gameIds = members(before?.gameIds ?? [], collection.gameIds, current.gameIds);
        if (index >= 0) {result.collections[index] = merged;} else {result.collections.push(merged);}
    }
    result.collections = result.collections.filter(item => !base.collections.some(old => old.id === item.id) || draft.collections.some(next => next.id === item.id));
    const order = JSON.stringify(base.pinnedOrder) === JSON.stringify(draft.pinnedOrder) ? latest.pinnedOrder : [...draft.pinnedOrder, ...latest.pinnedOrder];
    result.pinnedOrder = [...new Set([...order, ...result.games.filter(game => game.isPinned).map(game => game.gameId)])].filter(id => result.games.some(game => game.gameId === id && game.isPinned));
    result.preferences = fields(base.preferences, draft.preferences, latest.preferences);
    result.preferences.collapsedSections = fields(base.preferences.collapsedSections, draft.preferences.collapsedSections, latest.preferences.collapsedSections);
    return result;
}

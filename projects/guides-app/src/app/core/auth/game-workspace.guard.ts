import { inject, Injector } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { accessDenied, checkWorkspace, workspaceUnavailable } from './workspace-recovery';
import { GameVisibility } from '@lib/enums/games.enum';

/** Protect workspace navigation; public catalog/global views retain their public data access. */
export const gameWorkspaceGuard: CanActivateFn = async (route, state) => {
    const injector = inject(Injector);
    const router = inject(Router);
    const id = route.paramMap.get('game');
    if (!id) {return true;}
    const { WorkspaceStore } = await import('../state/workspace.store');
    const store = injector.get(WorkspaceStore);
    try {
        await checkWorkspace(async () => {
            if (!store.initialized() && !await store.initialize()) {throw new Error('Workspace unavailable');}
            await store.authorizeGameWorkspace(id, route.paramMap.get('page') ?? 'dashboard');
        });
        return true;
    } catch (error) {
        if (store.auth?.reauthenticationRequired()) {return router.parseUrl('/games');}
        if (!accessDenied(error)) {return workspaceUnavailable(router, state.url);}
        const game = store.games?.().find(game => game.gameId === id);
        const fallback = game && (game.visibility === GameVisibility.Public || store.canEdit()) ? `/games/${id}/dashboard` : '/games';
        return router.parseUrl(fallback);
    }
};

import { TestBed } from '@angular/core/testing';
import { convertToParamMap, Router, type ActivatedRouteSnapshot, type RouterStateSnapshot } from '@angular/router';
import { gameWorkspaceGuard } from './game-workspace.guard';
import { WorkspaceStore } from '../state/workspace.store';
import { RequestError } from '../state/services/workspace-api';

describe('Game workspace access', () => {
    it('offers sign-in on the public games page when a session expires', async () => {
        const store = {
            auth: { reauthenticationRequired: () => true },
            initialized: () => true,
            authorizeGameWorkspace: vi.fn().mockRejectedValue(new RequestError(401, 'Expired')),
            games: () => [{ gameId: 'genshin', visibility: 'public' }],
        };
        TestBed.configureTestingModule({ providers: [
            { provide: WorkspaceStore, useValue: store },
            { provide: Router, useValue: { parseUrl: (url: string) => url } },
        ] });
        const route = { paramMap: convertToParamMap({ game: 'genshin', page: 'story' }) } as ActivatedRouteSnapshot;
        const state = { url: '/games/genshin/story' } as RouterStateSnapshot;
        expect(await TestBed.runInInjectionContext(() => gameWorkspaceGuard(route, state))).toEqual('/games');
    });
    it.each([true, false])('preserves the requested tab during a restart (recovered: %s)', async recovered => {
        const initialize = vi.fn().mockResolvedValueOnce(false).mockResolvedValue(recovered);
        const authorizeGameWorkspace = vi.fn();
        TestBed.configureTestingModule({ providers: [
            { provide: WorkspaceStore, useValue: { initialized: () => false, initialize, authorizeGameWorkspace } },
            { provide: Router, useValue: { parseUrl: (url: string) => url } },
        ] });
        const route = { paramMap: convertToParamMap({ game: 'genshin', page: 'story' }) } as ActivatedRouteSnapshot;
        const state = { url: '/games/genshin/story?chapter=2#quest' } as RouterStateSnapshot;
        vi.useFakeTimers();
        try {
            const result = TestBed.runInInjectionContext(() => gameWorkspaceGuard(route, state));
            await vi.waitFor(() => expect(initialize).toHaveBeenCalled());
            await vi.advanceTimersByTimeAsync(3000);
            const redirect: unknown = expect.objectContaining({
                redirectTo: '/error', navigationBehaviorOptions: { browserUrl: state.url },
            });
            expect(await result).toEqual(recovered ? true : redirect);
            expect(authorizeGameWorkspace.mock.calls).toEqual(recovered ? [['genshin', 'story']] : []);
        } finally {vi.useRealTimers();}
    });
    it.each([401, 403, 404])('redirects denied direct game links (%s) before mounting a workspace', async status => {
        const authorize = vi.fn().mockRejectedValue(new RequestError(status, 'Unavailable'));
        TestBed.configureTestingModule({ providers: [
            { provide: WorkspaceStore, useValue: { initialized: () => true, authorizeGameWorkspace: authorize } },
            { provide: Router, useValue: { parseUrl: (url: string) => url } },
        ] });
        const route = { paramMap: convertToParamMap({ game: 'genshin', page: 'story' }) } as ActivatedRouteSnapshot;
        const result = await TestBed.runInInjectionContext(() => gameWorkspaceGuard(route, {} as RouterStateSnapshot));
        expect(result).toBe('/games');
        expect(authorize).toHaveBeenCalledWith('genshin', 'story');
    });
    it('allows a server-authorized workspace', async () => {
        TestBed.configureTestingModule({ providers: [
            { provide: WorkspaceStore, useValue: { initialized: () => true, authorizeGameWorkspace: vi.fn().mockResolvedValue(globalThis.undefined) } },
            { provide: Router, useValue: { parseUrl: (url: string) => url } },
        ] });
        const route = { paramMap: convertToParamMap({ game: 'genshin', page: 'story' }) } as ActivatedRouteSnapshot;
        expect(await TestBed.runInInjectionContext(() => gameWorkspaceGuard(route, {} as RouterStateSnapshot))).toBe(true);
    });
});

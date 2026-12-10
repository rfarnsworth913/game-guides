import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthStore } from '../auth/auth.store';
import { GameNavigation } from './game-navigation';
import { GameNavigationPreferences } from './game-navigation-preferences';
import { WorkspaceStore } from './workspace.store';
import { defaultGameOverview } from '@common/workspace/game-overview';
import { emptyGameLibrary } from '@common/workspace/game-library';

describe('Game visit synchronization', () => {
    it('records actual navigation once and does not turn storage refreshes into new visits', () => {
        const library = signal(emptyGameLibrary()), loading = signal(false), user = signal<{ id: string } | null>({ id: 'alice' });
        const remember = vi.fn(() => {library();});
        TestBed.configureTestingModule({ providers: [provideRouter([]),
            { provide: AuthStore, useValue: { user } },
            { provide: WorkspaceStore, useValue: { games: signal([defaultGameOverview('genshin')]), canEdit: signal(false) } },
            { provide: GameNavigationPreferences, useValue: { library, loading, remember } },
        ] });
        const navigation = TestBed.inject(GameNavigation);
        navigation.currentUrl.set('/games/genshin/story'); TestBed.tick();
        expect(remember).toHaveBeenCalledTimes(1);
        library.set({ ...emptyGameLibrary(), revision: 5 }); TestBed.tick();
        loading.set(true); TestBed.tick(); loading.set(false); TestBed.tick();
        expect(remember).toHaveBeenCalledTimes(1);
        navigation.currentUrl.set('/games/genshin/events'); TestBed.tick();
        expect(remember).toHaveBeenCalledTimes(2);
        user.set({ id: 'bob' }); TestBed.tick();
        expect(remember).toHaveBeenCalledTimes(3);
        navigation.currentUrl.set('/'); TestBed.tick(); navigation.currentUrl.set('/games/genshin/events'); TestBed.tick();
        expect(remember).toHaveBeenCalledTimes(4);
    });
});

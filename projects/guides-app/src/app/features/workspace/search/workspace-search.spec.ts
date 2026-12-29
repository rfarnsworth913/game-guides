import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { defaultGameOverview } from '@common/workspace/game-overview';
import { GameVisibility } from '@lib/enums/games.enum';
import { WorkspaceStore } from '../../../core/state/workspace.store';
import { WorkspaceSearch } from './workspace-search';

it('respects game and feature access, aliases and existing subsection URLs', () => {
    const game = defaultGameOverview('genshin');
    game.features.story!.alias = 'Chronicle';
    game.features.characters!.visibility = GameVisibility.Editors;
    const store = {
        games:signal([game,{...defaultGameOverview('hsr'),visibility:GameVisibility.Editors}]),
        canEdit:signal(false), loading:signal(false),
        entries:signal([
            {game:'genshin',kind:'characters',name:'Test character'},
            {game:'genshin',kind:'achievements',name:'Test secret',achievement:{hidden:true},completed:false},
            {game:'hsr',kind:'events',name:'Test event'},
            {game:'genshin',kind:'story',id:'quest',name:'The Shrine',storySection:'legacy',
                storyContent:{rows:[{content:'Test objective'}]}},
        ]),
    };
    TestBed.configureTestingModule({providers:[provideRouter([]),{provide:WorkspaceStore,useValue:store}]});
    const fixture = TestBed.createComponent(WorkspaceSearch);
    fixture.componentInstance.query.set('test');
    fixture.detectChanges();
    const links = (fixture.nativeElement as HTMLElement).querySelectorAll('a');
    expect(links).toHaveLength(1);
    expect(links[0].textContent).toContain('Chronicle');
    expect(links[0].getAttribute('href')).toBe('/games/genshin/story?section=legacy#the-shrine');
    store.canEdit.set(true);
    expect(fixture.componentInstance.results()).toHaveLength(4);
});

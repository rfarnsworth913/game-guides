import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, type UrlTree } from '@angular/router';
import { storyLinks } from '@common/quests/story-links';
import { storyTemplateFor } from '@common/quests/story-guide';
import { canAccessFeature, canAccessGame, featureAlias, GAME_FEATURES } from '@common/workspace/game-overview';
import { WorkspaceStore } from '../../../core/state/workspace.store';

@Component({
    selector: 'gg-workspace-search',
    imports: [RouterLink],
    templateUrl: './workspace-search.html',
    styles: [`
        :host, label, a { display:grid; gap:8px; min-width:0; }
        input, a, button { padding:14px 16px; color:inherit; background:var(--color-bg-tertiary); border:1px solid var(--line); border-radius:8px; }
        a { gap:4px; text-decoration:none; overflow-wrap:anywhere; }
        a:hover, button:hover { background:var(--color-bg-hover); cursor:pointer; }
        small { color:var(--color-text-secondary); }
    `],
})
export class WorkspaceSearch {
    readonly store = inject(WorkspaceStore);
    private readonly router = inject(Router);
    readonly query = signal('');
    readonly limit = signal(40);
    more(): void { this.limit.update(value => value + 40); }

    readonly index = computed(() => {
        const editor = this.store.canEdit();
        const rows: {title:string; context:string; path:string | UrlTree}[] = [];
        for (const game of this.store.games()) {
            if (!canAccessGame(game, editor)) {continue;}
            const base = '/games/' + game.gameId + '/';
            rows.push({title:game.name, context:'Game overview', path:base+'dashboard'});
            const entries = this.store.entries().filter(entry => entry.game === game.gameId);
            const links = storyLinks(entries, game.gameId);
            for (const feature of GAME_FEATURES) {
                if (!canAccessFeature(game, feature.id, editor)) {continue;}
                const label = featureAlias(game,feature.id) ?? feature.title;
                const path = base + feature.id;
                rows.push({title:label, context:game.name, path});
                const context = game.name + ' · ' + label;
                for (const entry of entries) {
                    if (entry.kind !== String(feature.id)) {continue;}
                    if (entry.achievement?.hidden && !entry.completed && !editor) {continue;}
                    if (entry.kind === 'story') {
                        if (entry.category === 'divider') {continue;}
                        const destination = {path:this.router.parseUrl(links.url(entry))};
                        rows.push({title:entry.name, context, ...destination});
                        for (const row of storyTemplateFor(entry)?.rows ?? []) {
                            if (row.content && row.content !== entry.name) {
                                rows.push({title:row.content, context:context+' · '+entry.name, ...destination});
                            }
                        }
                    } else {
                        rows.push({title:entry.name, context, path});
                    }
                }
            }
        }
        return rows;
    });
    readonly results = computed(() => {
        const query = this.query().trim().toLowerCase();
        return this.index().filter(row => row.title.toLowerCase().includes(query))
            .sort((a,b) => Number(b.title.toLowerCase() === query) - Number(a.title.toLowerCase() === query) ||
                a.title.localeCompare(b.title));
    });
}

import { Component, computed, input } from '@angular/core';
import { STORY_SOURCE_ICON_PATHS } from '@lib/constants/story-link-sources.constants';

@Component({
    selector: 'gg-story-source-icon',
    host: { '[class.wiki-icon]': 'icon() === "wiki"' },
    template: `<svg [attr.viewBox]="icon() === 'wiki' ? '1 3 22 18' : '0 0 24 24'" preserveAspectRatio="none" aria-hidden="true" [attr.fill]="icon() === 'video' ? 'currentColor' : 'none'" [attr.stroke]="icon() === 'video' ? 'none' : 'currentColor'" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">@for (path of paths(); track $index) { <path [attr.d]="path" /> }</svg>`,
    styles: ':host { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; flex: 0 0 16px; } svg { display: block; width: 16px; height: 16px; } :host(.wiki-icon) { width: 23px; height: 18px; flex-basis: 23px; } :host(.wiki-icon) svg { width: 23px; height: 18px; }',
})
export class StorySourceIcon {
    readonly icon = input.required<keyof typeof STORY_SOURCE_ICON_PATHS>();
    readonly paths = computed(() => STORY_SOURCE_ICON_PATHS[this.icon()]);
}

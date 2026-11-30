import { Component, computed, input, signal } from '@angular/core';
import { STORY_SOURCE_ICON_PATHS } from '@lib/constants/story-link-sources.constants';

@Component({
    selector: 'gg-story-source-icon',
    host: { '[class.wiki-icon]': 'icon() === "wiki"', '[class.guide-icon]': 'icon() === "guide"', '[class.community-icon]': 'icon() === "community"' },
    template: `@if (imageSource(); as source) { <img [src]="source" alt="" aria-hidden="true" (error)="failedImage.set(source)" /> } @else { <svg [attr.viewBox]="icon() === 'wiki' ? '1 3 22 18' : icon() === 'guide' ? '5 2 14 20' : icon() === 'community' ? '3 3 18 18' : '0 0 24 24'" preserveAspectRatio="none" aria-hidden="true" [attr.fill]="icon() === 'video' ? 'currentColor' : 'none'" [attr.stroke]="icon() === 'video' ? 'none' : 'currentColor'" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">@for (path of paths(); track $index) { <path [attr.d]="path" /> }</svg> }`,
    styles: 'img { display: block; width: 26px; height: 26px; flex: 0 0 26px; object-fit: contain; } :host { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; flex: 0 0 16px; } svg { display: block; width: 16px; height: 16px; } :host(.wiki-icon), :host(.guide-icon), :host(.community-icon) { width: 23px; height: 18px; flex-basis: 23px; } :host(.wiki-icon) svg, :host(.guide-icon) svg, :host(.community-icon) svg { width: 23px; height: 18px; }',
})
export class StorySourceIcon {
    readonly icon = input.required<keyof typeof STORY_SOURCE_ICON_PATHS>();
    readonly imageUrl = input('');
    readonly failedImage = signal('');
    readonly imageSource = computed(() => this.imageUrl() !== this.failedImage() ? this.imageUrl() : null);
    readonly paths = computed(() => STORY_SOURCE_ICON_PATHS[this.icon()]);
}

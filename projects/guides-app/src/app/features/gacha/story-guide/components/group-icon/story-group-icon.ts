import { Component, computed, input } from '@angular/core';
import { storyGroupIconPreset } from '@lib/constants/story-group-icons.constants';
import { storyImageUrl } from '@common/quests/story-template';

@Component({
    selector: 'gg-story-group-icon',
    template: `@if (preset(); as icon) {
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">@for (path of icon.paths; track $index) { <path [attr.d]="path" /> }</svg>
    } @else if (url(); as source) { <img [src]="source" alt="" /> } @else if (value()) { <span aria-hidden="true">{{ value() }}</span> }
    @else { <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m12 2 10 5-10 5L2 7Zm-10 10 10 5 10-5M2 17l10 5 10-5"/></svg> }`,
    styles: ':host { display: inline-flex; align-items: center; justify-content: center; width: var(--group-icon-size, 24px); height: var(--group-icon-size, 24px); flex: 0 0 var(--group-icon-size, 24px); } svg, img { display: block; width: var(--group-icon-size, 24px); height: var(--group-icon-size, 24px); object-fit: contain; } span { font-size: var(--group-icon-size, 20px); line-height: 1; }',
})
export class StoryGroupIcon {
    readonly value = input('');
    readonly preset = computed(() => storyGroupIconPreset(this.value()));
    readonly url = computed(() => storyImageUrl(this.value()));
}

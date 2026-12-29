import { Component, computed, effect, input, output, signal } from '@angular/core';
import type { CharacterCardViewModel } from '@guides-app/features/games/collection/characters/types/character-display.type';
import { CharacterOwnershipStatus } from '../../enums/characters.enum';

@Component({
    selector: 'gg-character-card',
    templateUrl: './character-card.html',
    styleUrl: './character-card.scss',
    host: { '[class.list-view]': 'list()' },
})
export class CharacterCard {
    readonly status = CharacterOwnershipStatus;
    readonly character = input.required<CharacterCardViewModel>();
    readonly disabled = input(false);
    readonly canAdd = input(true);
    readonly list = input(false);
    readonly open = output<string>();
    readonly ownership = output<string>();
    readonly favorite = output<string>();
    private readonly failed = signal(false);
    private readonly source = computed(() => this.character().art.headshot);
    readonly image = computed(() => this.failed() ? null : this.source());
    constructor() {effect(() => {this.source(); this.failed.set(false);});}
    imageLoaded(event: Event): void {
        const image = event.target as HTMLImageElement;
        if (image.naturalWidth && image.naturalHeight && (image.naturalWidth / image.naturalHeight < .8 || image.naturalWidth / image.naturalHeight > 1.25)) {this.failed.set(true);}
    }
    imageFailed(): void {this.failed.set(true);}
}

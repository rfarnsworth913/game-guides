import { EntityType, generateId } from '@common/workspace/entity-id';
import { SelectDirective } from '../../../../../../shared/directives/select/select';
import { Component, inject, input, output, OnInit } from '@angular/core';
import { ImageUploadScope } from '../../../../../../shared/components/image-selector/image-upload-scope';
import { FormsModule } from '@angular/forms';
import type {
    WorkspaceCharacterRules as CharacterRules,
    Entry
} from '@lib/types/workspace.type';
import { validCharacterRules } from '@common/characters/characters';
import { characterRulesCompatibility } from '@common/characters/character-rules';
import { DialogFocusDirective } from '../../../../../../shared/directives/dialog-focus/dialog-focus';
import {InventoryRulesEditor} from '../../../inventory/components/inventory-rules-editor';
import {emptyInventory,inventoryReferenceIssues} from '@common/inventory/inventory-config';

@Component({
    selector: 'gg-game-rules-editor',
    imports: [SelectDirective, FormsModule, DialogFocusDirective, InventoryRulesEditor],
    templateUrl: './game-rules-editor.html',
    // These are the actual Story Guide editor styles, shared without changing its rendering.
    styleUrls: [
        '../../../../guides/story/pages/story-guide/story-editor-dialog.scss',
        '../../../../guides/story/components/templates/patch-overview/section-editor.scss',
        '../../../../guides/story/components/templates/patch-overview/section-editor-nav.scss',
        './game-rules-editor.scss',
        './inventory-definition-dialog.scss',
    ],
})
export class GameRulesEditor implements OnInit {
    private readonly imageUploads = inject(ImageUploadScope, {optional:true});
    inventoryVisited = false;
    readonly draft = input.required<CharacterRules>();
    readonly game = input.required<string>();
    readonly gameName = input.required<string>();
    readonly initialTab = input('General');
    readonly inventorySection = input<'all' | 'categories' | 'recipes'>('all');
    readonly original = input<CharacterRules>();
    readonly entries = input<Entry[]>([]);
    readonly busy = input(false);
    readonly error = input('');
    readonly save = output<void>();
    readonly dismissed = output<void>();
    readonly tabs = ['General', 'Classifications', 'Progression', 'Inventory'];
    readonly tabIcons: Record<string, string> = {
        Inventory: 'M3 6h18v15H3zM3 6l3-4h12l3 4M9 11h6',
        General: 'M6 3h9l3 3v15H6z M9 10h6 M9 14h6 M9 18h4',
        Classifications: 'M4 6h16 M4 12h16 M4 18h16 M8 3v6 M16 9v6 M10 15v6',
        Progression: 'M4 20V10h4v10 M10 20V6h4v14 M16 20V3h4v17',
    };
    tab = 'General';
    discard = false;
    validation: string[] = [];
    private initial?: string;

    private rulesSnapshot(rules: CharacterRules): string {
        // Rendering the inventory editor initializes these empty lists, without a user edit.
        return JSON.stringify({...rules, inventory: rules.inventory ? {...rules.inventory,rarities:rules.inventory.rarities ?? []} : emptyInventory()});
    }
    snapshot(): void { this.initial ??= this.rulesSnapshot(this.draft()); }
    ngOnInit(): void {
        if (this.tabs.includes(this.initialTab())) {this.tab=this.initialTab();}
        if (this.inventorySection() !== 'all') {this.tab = 'Inventory';}
        this.inventoryVisited = this.tab === 'Inventory';
        this.snapshot();
    }
    close(): void {
        if (this.busy()) {return;}
        if (this.imageUploads?.hasPending() || this.rulesSnapshot(this.draft()) !== (this.initial ?? this.rulesSnapshot(this.original() ?? this.draft()))) {this.discard = true;}
        else {this.dismissed.emit();}
    }
    select(tab: string): void { this.snapshot(); this.tab = tab; if (tab === 'Inventory') {this.inventoryVisited = true;} }
    csv(value: string): string[] { return value.split(',').map(value => value.trim()).filter(Boolean); }
    numbers(value: string): number[] { return this.csv(value).map(Number); }
    addSlot(): void { this.draft().equipmentSlots.push({id: generateId(EntityType.Slot), label: '', limit: 1}); }
    addEnhancement(): void { this.draft().progressionTracks.push({id: generateId(EntityType.Track), label: '', max: 1}); }
    addRank(): void { (this.draft().ascensionRanks ??= []).push({levelCap: this.draft().levelCap, skillLevelCap: 1}); }
    setVersion(value: string): void {
        const version = value.trim();
        if (version) {this.draft().configurationVersion = version;} else {delete this.draft().configurationVersion;}
    }
    submit(): void {
        if (this.busy()) {return;}
        const rules = this.draft();
        this.validation = [];
        if (!validCharacterRules(rules)) {this.validation.push('Check identifiers, required labels, unique options, numeric bounds and rank limits.');}
        this.validation.push(...characterRulesCompatibility(this.original(), rules));
        this.validation.push(...inventoryReferenceIssues(rules.inventory,this.entries().filter(entry => entry.game === this.game())));
        if (!this.validation.length) {this.save.emit();}
    }
}

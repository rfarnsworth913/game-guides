import { Component, input } from '@angular/core';
import { Entry } from "../../../../../../../core/state/workspace.store";
import { PatchOverviewTemplate } from "../patch-overview/patch-overview";

@Component({
    selector: 'gg-world-quests',
    imports: [PatchOverviewTemplate],
    template: '<gg-patch-overview [entry]="entry()" [editing]="editing()" [incompleteOnly]="incompleteOnly()" />',
    styles: ':host { display: block; min-width: 0; }',
})
export class WorldQuestsTemplate {
    readonly entry = input.required<Entry>();
    readonly editing = input(false);
    readonly incompleteOnly = input(false);
}

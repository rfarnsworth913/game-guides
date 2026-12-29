import { EntityType, generateId } from '@common/workspace/entity-id';
import { ACHIEVEMENT_TYPES, isValidAchievement, isValidAchievementCategory } from '@common/achievements/achievements';
import { AchievementType } from '@lib/enums/achievements.enum';
import { requireAchievementDefinition, requireAchievementCategoryDefinition } from '@common/achievements/achievement-catalog';
import { getAchievementRewardIcon } from '@common/achievements/achievement-rewards';
import type { Achievement, AchievementCategory, AchievementReward } from '@lib/types/achievements.type';
import { ImageSelector } from '../../../../../../shared/components/image-selector/image-selector';
import { ImageUploadScope } from '../../../../../../shared/components/image-selector/image-upload-scope';
import { SelectDirective } from '../../../../../../shared/directives/select/select';
import { CheckboxDirective } from '../../../../../../shared/directives/checkbox/checkbox';
import { Component, computed, HostListener, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DialogFocusDirective } from "../../../../../../shared/directives/dialog-focus/dialog-focus";
import { Entry, WorkspaceStore } from "../../../../../../core/state/workspace.store";

@Component({
    selector: 'gg-achievements',
    providers: [ImageUploadScope],
    imports: [ImageSelector, SelectDirective, CheckboxDirective, FormsModule, DialogFocusDirective],
    templateUrl: "./achievements.html",
    styleUrl: './achievements.scss',
})
export class Achievements {
    readonly imageUploads = inject(ImageUploadScope);
    readonly canEdit = computed(() => this.store.canEdit?.() ?? true);
    readonly game = input.required<string>();
    readonly store = inject(WorkspaceStore);
    readonly categories = computed(() =>
        this.store
            .entries()
            .filter((e) => e.game === this.game() && e.kind === 'achievement-category')
            .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name)),
    );
    readonly search = signal('');
    readonly collapsed = signal<string[]>([]);
    readonly visibleCategories = computed(() =>
        this.categories().filter(
            (category) => !this.search().trim() || this.filteredAchievements(category).length > 0,
        ),
    );
    setSearch(value: string): void {
        this.search.set(value);
        if (value.trim()) {
            this.collapsed.set([]);
        }
    }
    toggleCategory(id: string): void {
        this.collapsed.update((ids) =>
            ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id],
        );
    }
    filteredAchievements(category: Entry): Entry[] {
        const query = this.search().trim().toLocaleLowerCase();
        return this.achievements(category.id).filter(achievement => {
            const data = this.definition(achievement);
            if (this.isHidden(achievement)) {return !query;}
            return [category.name, data.name, data.description, ...data.requirements, ...(data.rewards ?? []).map(reward => reward.name)]
                .some(value => value.toLocaleLowerCase().includes(query));
        });
    }
    readonly achievementTypes = ACHIEVEMENT_TYPES;
    readonly definition = requireAchievementDefinition;
    readonly categoryDefinition = requireAchievementCategoryDefinition;
    isHidden(entry: Entry): boolean { return this.definition(entry).hidden && !entry.completed && !this.canEdit(); }
    displayName(entry: Entry): string { return this.isHidden(entry) ? 'Hidden achievement' : entry.name; }
    get editorDefinition(): Achievement | Omit<AchievementCategory, 'achievements'> | null { return this.editor?.achievement ?? this.editor?.achievementCategory ?? null; }
    get editorAchievement(): Achievement | null { return this.editor?.achievement ?? null; }
    rewardText(rewards?: AchievementReward[]): string { return rewards?.map(reward => `${reward.amount === globalThis.undefined ? '' : reward.amount + ' \u00d7 '}${reward.name}`).join(', ') || 'Not specified'; }
    rewardIconUrl(reward: AchievementReward): string | null {
        const icon = getAchievementRewardIcon(this.game(), reward);
        return icon?.startsWith('/api/games/') ? icon : this.wikiLink(icon);
    }
    addReward(): void { const data = this.editorDefinition; if (data) {(data.rewards ??= []).push({name:''});} }
    removeReward(index: number): void { this.editorDefinition?.rewards?.splice(index, 1); }
    setRequirements(value: string): void { if (this.editorAchievement) {this.editorAchievement.requirements = value.split(/\r?\n/).filter(line => line.trim());} }
    addRequirement(): void { this.editorAchievement?.requirements.push(''); }
    removeRequirement(index: number): void { this.editorAchievement?.requirements.splice(index, 1); }
    readonly editorGameName = computed(() => this.store.games?.().find(game => game.gameId === this.game())?.name ?? this.game());
    get editorCategoryName(): string { return this.categories().find(category => category.id === this.editor?.category)?.name ?? ''; }
    get editingExisting(): boolean { return this.store.entries().some(entry => entry.id === this.editor?.id); }

    editor: Entry | null = null;
    deleting: Entry | null = null;
    error = '';
    saving = false;
    readonly dragId = signal('');
    readonly dropId = signal('');
    readonly moveNotice = signal('');
    private drag: { entry: Entry; x: number; y: number; pointer: number } | null = null;

    startDrag(event: PointerEvent, entry: Entry): void {
        if (event.button !== 0) {
            return;
        }
        const handle = event.currentTarget as HTMLElement;
        handle.setPointerCapture(event.pointerId);
        this.drag = { entry, x: event.clientX, y: event.clientY, pointer: event.pointerId };
        this.moveNotice.set('');
    }
    private dropTarget(event: PointerEvent): HTMLElement | null {
        const element = document.elementFromPoint(event.clientX, event.clientY);
        return (
            element?.closest<HTMLElement>(
                this.drag?.entry.kind === 'achievement-category'
                    ? '[data-category-id]'
                    : '[data-achievement-id], [data-category-id]',
            ) ?? null
        );
    }
    @HostListener('document:pointermove', ['$event'])
    dragMove(event: PointerEvent): void {
        if (!this.drag || event.pointerId !== this.drag.pointer) {
            return;
        }
        if (
            Math.hypot(event.clientX - this.drag.x, event.clientY - this.drag.y) < 6 &&
            !this.dragId()
        ) {
            return;
        }
        event.preventDefault();
        this.dragId.set(this.drag.entry.id);
        const target = this.dropTarget(event);
        this.dropId.set(
            target?.getAttribute('data-achievement-id') ??
                target?.getAttribute('data-category-id') ??
                '',
        );
        if (event.clientY < 55) {
            window.scrollBy(0, -20);
        }
        if (event.clientY > window.innerHeight - 55) {
            window.scrollBy(0, 20);
        }
    }
    @HostListener('document:pointerup', ['$event'])
    async finishDrag(event: PointerEvent): Promise<void> {
        if (!this.drag || event.pointerId !== this.drag.pointer) {
            return;
        }
        const source = this.drag.entry;
        const target = this.dragId() ? this.dropTarget(event) : null;
        if (target) {
            const categoryId =
                target.closest('[data-category-id]')?.getAttribute('data-category-id') ?? '';
            const targetId = target.getAttribute(
                source.kind === 'achievement-category' ? 'data-category-id' : 'data-achievement-id',
            );
            const siblings = (
                source.kind === 'achievement-category'
                    ? this.categories()
                    : this.achievements(categoryId)
            ).filter((e) => e.id !== source.id);
            if (targetId !== source.id) {
                const bounds = target.getBoundingClientRect();
                const after = event.clientY > bounds.top + bounds.height / 2;
                const index = siblings.findIndex((e) => e.id === targetId);
                const beforeId = index < 0 ? null : siblings[index + (after ? 1 : 0)]?.id ?? null;
                if (await this.store.reorderAchievement(source.id, beforeId, categoryId)) {
                    this.moveNotice.set(`Moved ${source.name}.`);
                }
            }
        }
        this.cancelDrag();
    }
    @HostListener('document:pointercancel')
    @HostListener('document:keydown.escape')
    cancelDrag(): void {
        this.drag = null;
        this.dragId.set('');
        this.dropId.set('');
    }
    async moveWithKeyboard(event: KeyboardEvent, entry: Entry): Promise<void> {
        if (!['ArrowUp', 'ArrowDown'].includes(event.key)) {
            return;
        }
        event.preventDefault();
        const siblings =
            entry.kind === 'achievement-category'
                ? this.categories()
                : this.achievements(entry.category);
        const index = siblings.findIndex((e) => e.id === entry.id);
        const next = index + (event.key === 'ArrowUp' ? -1 : 1);
        if (next < 0 || next >= siblings.length) {
            return;
        }
        const beforeId =
            event.key === 'ArrowUp' ? siblings[next].id : siblings[next + 1]?.id ?? null;
        if (await this.store.reorderAchievement(entry.id, beforeId)) {
            this.moveNotice.set(`Moved ${entry.name} to position ${next + 1}.`);
        }
    }

    achievements(category: string): Entry[] {
        return this.store
            .entries()
            .filter(
                (e) =>
                    e.game === this.game() && e.kind === 'achievements' && e.category === category,
            )
            .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
    }
    completed(category: string): number {
        return this.achievements(category).filter((e) => e.completed).length;
    }
    progress(category: string): number {
        const count = this.achievements(category).length;
        return count ? (this.completed(category) / count) * 100 : 0;
    }
    wikiLink(url = ''): string | null {
        try {
            const parsed = new URL(url);
            return ['https:', 'http:'].includes(parsed.protocol) ? parsed.href : null;
        } catch {
            return null;
        }
    }
    readonly failedIcons = signal<string[]>([]);
    hideBrokenIcon(url: string): void {
        this.failedIcons.update((urls) => [...urls, url]);
    }
    open(category?: Entry, entry?: Entry): void {
        this.error = '';
        this.editor = entry
            ? structuredClone(entry)
            : {
                  id: generateId(category ? EntityType.Achievement : EntityType.AchievementCategory),
                  game: this.game(),
                  kind: category ? 'achievements' : 'achievement-category',
                  name: '',
                  category: category?.id ?? '',
                  completed: false,
                  notes: '',
                  quantity: 0,
                  target: 0,
                  rarity: 0,
                  order:
                      Math.max(
                          -1,
                          ...(category ? this.achievements(category.id) : this.categories()).map(
                              (e) => e.order,
                          ),
                      ) + 1,
                  day: 'Any day',
                  members: [],
                  requirements: [],
              };
        const draft = this.editor!;
        if (!entry) {
            const definition = {id:draft.id, name:'', description:'', url:''};
            if (draft.kind === 'achievements') {draft.achievement = {...definition, requirements:[], hidden:false, type:AchievementType.Other, version:'0'};}
            else {draft.achievementCategory = {...definition, icon:''};}
        }
    }

    async save(): Promise<void> {
        const entry = this.editor;
        if (!entry || this.saving || this.imageUploads.busy()) {
            return;
        }
        this.error = '';
        const definition = this.editorDefinition!;
        definition.name = definition.name.trim(); definition.url = definition.url.trim(); definition.description = definition.description.trim();
        if (entry.achievement) {entry.achievement.version = entry.achievement.version.trim() || '0';}
        for (const reward of definition.rewards ?? []) {
            const icon = getAchievementRewardIcon(entry.game, reward);
            if (icon) { reward.icon = icon; }
        }
        const valid = entry.achievement ? isValidAchievement(entry.achievement) : isValidAchievementCategory({...entry.achievementCategory, achievements:[]});
        if (!valid) {this.error = 'Check the title, HTTP/HTTPS URL, requirements, type, version, and reward names/amounts.'; return;}
        entry.name = definition.name;
        entry.notes = '';
        if (
            entry.kind === 'achievements' &&
            !this.categories().some((c) => c.id === entry.category)
        ) {
            this.error = 'Choose a category in this game.';
            return;
        }
        this.saving = true;
        try {
            await this.imageUploads.commit();
            const personal = this.store.entries().find(item => item.id === entry.id && item.game === entry.game);
            if (await this.store.save({ ...entry, completed: personal?.completed ?? false })) { this.editor = null; }
            else { this.error = 'Could not save changes. Please try again.'; }
        } catch (error) {
            this.error = error instanceof Error ? error.message : 'Could not save changes. Please try again.';
        } finally { this.saving = false; }
    }
    async toggle(entry: Entry, event: Event): Promise<void> {
        const checkbox = event.target as HTMLInputElement;
        if (!(await this.store.save({ ...entry, completed: checkbox.checked }))) {
            checkbox.checked = entry.completed;
        }
    }
    async remove(): Promise<void> {
        if (this.deleting && (await this.store.remove(this.deleting.id))) {
            this.deleting = null;
        }
    }
}

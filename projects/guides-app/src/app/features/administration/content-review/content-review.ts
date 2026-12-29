import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, computed, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DatePipe } from "@angular/common";
import { AuthStore } from "../../../core/auth/auth.store";
import { WorkspaceApi } from "../../../core/state/services/workspace-api";
import { SelectDirective } from "../../../shared/directives/select/select";
import { CheckboxDirective } from '../../../shared/directives/checkbox/checkbox';
import type { ObjectiveReview, ObjectiveDecision, ContentReviewData, ContentReviewRow } from "@lib/types/content-review.type";

@Component({ selector: "gg-content-review", imports: [FormsModule, SelectDirective, CheckboxDirective, DatePipe], templateUrl: "./content-review.html", styleUrl: "./content-review.scss" })
export class ContentReview {
    readonly auth = inject(AuthStore);
    readonly data = signal<ContentReviewData | null>(null);
    readonly loading = signal(false);
    readonly error = signal("");
    readonly tab = signal<"items" | "sources" | "objectives">("items");
    readonly rejecting = signal<ObjectiveReview | null>(null);
    readonly saving = signal(false);
    readonly selected = signal(new Set<string>());
    readonly objectives = computed(() => (this.data()?.objectives ?? []).filter(batch =>
        (!this.game() || batch.game === this.game()) &&
        [batch.gameName,batch.name,...batch.tasks.map(task => task.candidate.content)].join(' ').toLowerCase().includes(this.search().trim().toLowerCase()))
        .sort((a,b) => a.gameName.localeCompare(b.gameName) || a.name.localeCompare(b.name)));
    key(batch: ObjectiveReview, id: string) {return [batch.game,batch.id,id].join('/');}
    select(batch: ObjectiveReview, ids: string[], checked: boolean) {
        this.rejecting.set(null);
        const next = new Set(this.selected());
        for (const id of ids) {
            if (checked) {next.add(this.key(batch,id));} else {next.delete(this.key(batch,id));}
        }
        this.selected.set(next);
    }
    selectAll(batch: ObjectiveReview, checked: boolean) {
        this.select(batch,batch.tasks.map(task => task.candidate.id),checked);
    }
    chosen(batch: ObjectiveReview) {
        return batch.tasks.filter(task => this.selected().has(this.key(batch,task.candidate.id)));
    }
    async decide(batch: ObjectiveReview, action: ObjectiveDecision['action']) {
        const rows = this.chosen(batch).map(({candidate}) => ({id:candidate.id,title:candidate.content}));
        if (!rows.length || this.saving() || this.loading()) {return;}
        if (action === 'reject' && this.rejecting() !== batch) {this.rejecting.set(batch); return;}
        this.rejecting.set(null);
        this.saving.set(true);
        this.error.set('');
        try {
            const {game,id,revision,capturedAt} = batch;
            await new WorkspaceApi(this.auth).request('content-review/objectives',{game,id,revision,capturedAt,rows,action});
            this.selectAll(batch,false);
            this.data.update(data => data && {...data,objectives:data.objectives?.map(item => {
                if (item.game !== game) {return item;}
                if (item.id !== id) {return {...item,revision:revision+1};}
                return {...item,revision:revision+1,existing:action === 'approve' ? [...item.existing,...rows.map(row => row.title.trim())] : item.existing,
                    tasks:item.tasks.filter(task => !rows.some(row => row.id === task.candidate.id))};
            }).filter(item => item.tasks.length)});
        } catch (error) {this.error.set(error instanceof Error ? error.message : 'Unable to save decisions.');}
        finally {this.saving.set(false);}
    }
    readonly search = signal("");
    readonly game = signal("");
    readonly system = signal("");
    readonly category = signal("");
    readonly status = signal("");
    readonly sort = signal("game");
    readonly limit = signal(50);
    readonly rows = computed(() => this.tab() === 'sources' ? this.data()?.sources ?? [] : this.data()?.items ?? []);
    readonly systems = computed(() => [...new Set(this.rows().map(row => row.system))].sort());
    readonly categories = computed(() => [...new Set(this.rows().map(row => row.category))].sort());
    readonly filtered = computed(() => {
        const query = this.search().trim().toLocaleLowerCase();
        return this.rows().filter(row => (!this.game() || row.gameId === this.game()) && (!this.system() || row.system === this.system()) && (!this.category() || row.category === this.category()) && (!this.status() || row.status === this.status()) && (!query || [row.title, row.gameName, row.category, row.url, row.detail].join(" ").toLocaleLowerCase().includes(query))).sort((a, b) => this.sort() === "title" ? a.title.localeCompare(b.title) : this.sort() === "latest" ? b.capturedAt.localeCompare(a.capturedAt) || a.title.localeCompare(b.title) : a.gameName.localeCompare(b.gameName) || a.title.localeCompare(b.title));
    });
    readonly visible = computed(() => this.filtered().slice(0, this.limit()));
    private readonly router = inject(Router, {optional:true});
    constructor() {
        inject(ActivatedRoute, {optional:true})?.queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
            const tab = params.get('tab');
            this.selectTab(tab === 'sources' || tab === 'objectives' ? tab : 'items');
        });
        this.load().catch(() => this.error.set("Could not load content review.")); }
    async load(): Promise<void> {
        if (!this.auth.user()?.editor || this.loading() || this.saving()) { return; }
        this.selected.set(new Set());
        this.loading.set(true); this.error.set("");
        try { this.data.set(await new WorkspaceApi(this.auth).request("content-review") as ContentReviewData); }
        catch (error) { this.error.set(error instanceof Error ? error.message : "Could not load content review."); }
        finally { this.loading.set(false); }
    }
    switchTab(tab: "items" | "sources" | "objectives"): void {
        this.selectTab(tab);
        this.router?.navigate(['/content-review'], {queryParams: {tab:tab === 'items' ? null : tab}}).catch(() => this.error.set('Unable to open the review tab.'));
    }
    private selectTab(tab: "items" | "sources" | "objectives"): void { this.tab.set(tab); this.category.set(""); this.status.set(""); this.limit.set(50); }
    reset(): void { this.search.set(""); this.game.set(""); this.system.set(""); this.category.set(""); this.status.set(""); this.sort.set("game"); this.limit.set(50); }
    label(status: ContentReviewRow["status"]): string { return { "needs-comparison": "Needs comparison", "needs-review": "Needs review", failed: "Capture failed", pending: "Not scanned" }[status]; }
}

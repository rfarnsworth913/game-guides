import { Component, computed, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DatePipe } from "@angular/common";
import { AuthStore } from "../../../core/auth/auth.store";
import { WorkspaceApi } from "../../../core/state/services/workspace-api";
import { SelectDirective } from "../../../shared/directives/select/select";
import type { ContentReviewData, ContentReviewRow } from "@lib/types/content-review.type";

@Component({ selector: "gg-content-review", imports: [FormsModule, SelectDirective, DatePipe], templateUrl: "./content-review.html", styleUrl: "./content-review.scss" })
export class ContentReview {
    readonly auth = inject(AuthStore);
    readonly data = signal<ContentReviewData | null>(null);
    readonly loading = signal(false);
    readonly error = signal("");
    readonly tab = signal<"items" | "sources">("items");
    readonly search = signal("");
    readonly game = signal("");
    readonly system = signal("");
    readonly category = signal("");
    readonly status = signal("");
    readonly sort = signal("game");
    readonly limit = signal(50);
    readonly rows = computed(() => this.data()?.[this.tab()] ?? []);
    readonly systems = computed(() => [...new Set(this.rows().map(row => row.system))].sort());
    readonly categories = computed(() => [...new Set(this.rows().map(row => row.category))].sort());
    readonly filtered = computed(() => {
        const query = this.search().trim().toLocaleLowerCase();
        return this.rows().filter(row => (!this.game() || row.gameId === this.game()) && (!this.system() || row.system === this.system()) && (!this.category() || row.category === this.category()) && (!this.status() || row.status === this.status()) && (!query || [row.title, row.gameName, row.category, row.url, row.detail].join(" ").toLocaleLowerCase().includes(query))).sort((a, b) => this.sort() === "title" ? a.title.localeCompare(b.title) : this.sort() === "latest" ? b.capturedAt.localeCompare(a.capturedAt) || a.title.localeCompare(b.title) : a.gameName.localeCompare(b.gameName) || a.title.localeCompare(b.title));
    });
    readonly visible = computed(() => this.filtered().slice(0, this.limit()));
    constructor() { this.load().catch(() => this.error.set("Could not load content review.")); }
    async load(): Promise<void> {
        if (!this.auth.user()?.editor || this.loading()) { return; }
        this.loading.set(true); this.error.set("");
        try { this.data.set(await new WorkspaceApi(this.auth).request("content-review") as ContentReviewData); }
        catch (error) { this.error.set(error instanceof Error ? error.message : "Could not load content review."); }
        finally { this.loading.set(false); }
    }
    switchTab(tab: "items" | "sources"): void { this.tab.set(tab); this.category.set(""); this.status.set(""); this.limit.set(50); }
    reset(): void { this.search.set(""); this.game.set(""); this.system.set(""); this.category.set(""); this.status.set(""); this.sort.set("game"); this.limit.set(50); }
    label(status: ContentReviewRow["status"]): string { return { "needs-comparison": "Needs comparison", "needs-review": "Needs review", failed: "Capture failed", pending: "Not scanned" }[status]; }
}

import { signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { AuthStore } from "../../../core/auth/auth.store";
import { ContentReview } from "./content-review";
import { EventTaskCategory } from '@lib/enums/event-types.enum';
import type { ContentReviewData, ContentReviewRow } from "@lib/types/content-review.type";

describe("Content review", () => {
    it('sends selected objectives to the editor API and clears the approved batch', async () => {
        const tasks = ['one','two'].map(id => ({candidate:{id,content:id,contentType:EventTaskCategory.Limited,patch:'0',notes:''}}));
        const batch = {game:'fgo',gameName:'FGO',id:'event',name:'Festival',source:'',capturedAt:'2026-12-27',existing:[],tasks,revision:1};
        const request = vi.fn().mockResolvedValue({ok:true,json:async()=>({objectives:[batch],games:[],items:[],sources:[]})});
        TestBed.configureTestingModule({providers:[{provide:AuthStore,useValue:{user:signal({editor:true}),request}}]});
        const fixture = TestBed.createComponent(ContentReview);
        await fixture.whenStable();
        const page = fixture.componentInstance;
        page.switchTab('objectives');
        fixture.detectChanges();
        expect((fixture.nativeElement as HTMLElement).textContent).toContain('Festival');
        page.selectAll(batch,true);
        await page.decide(batch,'approve');
        expect(request).toHaveBeenLastCalledWith('/api/content-review/objectives',expect.objectContaining({method:'PUT'}));
        expect(page.objectives()).toHaveLength(0);
    });
    afterEach(() => vi.restoreAllMocks());
    const row = (id: string, gameId: string): ContentReviewRow => ({ id, gameId, gameName: gameId, title: id, url: "https://example.com", sourceUrl: "https://example.com", system: "wiki", category: "Quests", status: "needs-comparison", capturedAt: "2026-12-02", detail: "Evidence" });
    it("does not request editor data for non-editors", async () => {
        const request = vi.fn();
        TestBed.configureTestingModule({ providers: [{ provide: AuthStore, useValue: { user: signal(null), request } }] });
        const fixture = TestBed.createComponent(ContentReview);
        fixture.detectChanges(); await fixture.whenStable();
        expect(request).not.toHaveBeenCalled();
        expect((fixture.nativeElement as HTMLElement).textContent).toContain("Editor access is required");
    });
    it("loads both tabs, filters candidates and bounds displayed rows", async () => {
        const data: ContentReviewData = { scannedAt: "2026-12-02", available: true, games: [{ id: "genshin", name: "Genshin" }], items: Array.from({ length: 60 }, (_, i) => row(`Quest ${i}`, i % 2 ? "genshin" : "hsr")), sources: [{ ...row("Source", "genshin"), status: "failed" }] };
        const request = vi.fn().mockResolvedValue({ ok: true, json: async () => data });
        TestBed.configureTestingModule({ providers: [{ provide: AuthStore, useValue: { user: signal({ editor: true }), request } }] });
        const fixture = TestBed.createComponent(ContentReview);
        await fixture.whenStable(); fixture.detectChanges();
        const page = fixture.componentInstance;
        expect(page.visible()).toHaveLength(50);
        page.game.set("genshin"); expect(page.filtered()).toHaveLength(30);
        page.search.set("Quest 11"); expect(page.visible()).toHaveLength(1);
        page.reset(); page.switchTab("sources"); fixture.detectChanges();
        expect(page.visible()[0].status).toBe("failed");
        expect((fixture.nativeElement as HTMLElement).textContent).toContain("Capture failed");
    });
});

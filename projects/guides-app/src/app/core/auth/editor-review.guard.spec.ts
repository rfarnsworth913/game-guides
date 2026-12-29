import { TestBed } from "@angular/core/testing";
import { signal } from "@angular/core";
import { Router, convertToParamMap, type ActivatedRouteSnapshot, type RouterStateSnapshot } from "@angular/router";
import { AuthStore } from "./auth.store";
import { RequestError } from "../state/services/workspace-api";
import { editorReviewGuard } from "./editor-review.guard";

describe("Editor review navigation", () => {
    it("checks initialized editor permissions for direct links and redirects other users", async () => {
        const user = signal<{ editor: boolean } | null>(null);
        const initialize = vi.fn().mockResolvedValue(globalThis.undefined);
        const fallback = {};
        TestBed.configureTestingModule({ providers: [{ provide: AuthStore, useValue: { user, initialize } }, { provide: Router, useValue: { parseUrl: () => fallback } }] });
        const route = { paramMap: convertToParamMap({ page: "content-review" }) } as ActivatedRouteSnapshot;
        const state = {} as RouterStateSnapshot;
        expect(await TestBed.runInInjectionContext(() => editorReviewGuard(route, state))).toBe(fallback);
        user.set({ editor: false });
        expect(await TestBed.runInInjectionContext(() => editorReviewGuard(route, state))).toBe(fallback);
        user.set({ editor: true });
        expect(await TestBed.runInInjectionContext(() => editorReviewGuard(route, state))).toBe(true);
        initialize.mockRejectedValueOnce(new RequestError(401, "Expired session"));
        expect(await TestBed.runInInjectionContext(() => editorReviewGuard(route, state))).toBe(fallback);
    });
});

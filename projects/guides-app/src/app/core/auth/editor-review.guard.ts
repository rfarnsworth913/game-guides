import { inject } from "@angular/core";
import { Router, type CanActivateFn } from "@angular/router";
import { AuthStore } from "./auth.store";

export const editorReviewGuard: CanActivateFn = async route => {
    if (route.paramMap.get("page") !== "content-review") { return true; }
    const auth = inject(AuthStore);
    const router = inject(Router);
    try {
        await auth.initialize();
        return auth.user()?.editor === true || router.parseUrl("/dashboard");
    } catch { return router.parseUrl("/dashboard"); }
};

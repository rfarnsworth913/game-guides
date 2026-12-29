import { inject } from "@angular/core";
import { Router, type CanActivateFn } from "@angular/router";
import { AuthStore } from "./auth.store";
import { accessDenied, checkWorkspace, workspaceUnavailable } from "./workspace-recovery";

export const editorReviewGuard: CanActivateFn = async (route, state) => {
    if (route.paramMap.get("page") !== "content-review") { return true; }
    const auth = inject(AuthStore);
    const router = inject(Router);
    try {
        await checkWorkspace(() => auth.initialize());
        return auth.user()?.editor === true || router.parseUrl("/dashboard");
    } catch (error) {
        return accessDenied(error) ? router.parseUrl("/dashboard") : workspaceUnavailable(router, state.url);
    }
};

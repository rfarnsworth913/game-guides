import { RedirectCommand, type Router } from '@angular/router';
import { RequestError } from '../state/services/workspace-api';

export function accessDenied(error: unknown): boolean {
    return error instanceof RequestError && [401, 403, 404].includes(error.status);
}

export async function checkWorkspace(check: () => Promise<void>): Promise<void> {
    const delays = [750, 2000];
    for (let attempt = 0; ; attempt++) {
        try {
            await check();
            return;
        } catch (error) {
            if (accessDenied(error) || attempt >= delays.length) {throw error;}
            await new Promise<void>(resolve => {setTimeout(resolve, delays[attempt]);});
        }
    }
}

// Render only the error component while leaving this tab's deep link reloadable.
export function workspaceUnavailable(router: Router, url: string): RedirectCommand {
    return new RedirectCommand(router.parseUrl('/error'), { browserUrl: url });
}

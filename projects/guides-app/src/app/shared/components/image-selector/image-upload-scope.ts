import { Injectable, signal } from "@angular/core";

/** One editor save boundary; selectors unregister when their editor closes. */
// Each editor provides its own scope; a root instance would mix unrelated drafts.
// eslint-disable-next-line @angular-eslint/use-injectable-provided-in
@Injectable({ providedIn: null })
export class ImageUploadScope {
    private readonly participants: Set<{ commitPendingUpload: () => Promise<string>; pendingFile?: () => File | null }> = new Set();
    readonly busy = signal(false);
    register (selector: { commitPendingUpload: () => Promise<string>; pendingFile?: () => File | null }): () => void {
        this.participants.add(selector);
        return () => this.participants.delete(selector);
    }

    hasPending(): boolean { return [...this.participants].some(selector => !!selector.pendingFile?.()); }
    async commit (): Promise<void> {
        if (this.busy()) { throw new Error("Images are still uploading. Please wait."); }
        this.busy.set(true);
        try { for (const selector of this.participants) { await selector.commitPendingUpload(); } } finally { this.busy.set(false); }
    }
}

import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ImageSelector } from './image-selector';
import { ImageUploadScope } from './image-upload-scope';

@Component({
    selector: 'gg-image-form-test',
    imports: [ImageSelector, ReactiveFormsModule, FormsModule],
    template: `<gg-image-selector preset="game-icon" [formControl]="control" [config]="{required:true}" />
        <gg-image-selector preset="story-banner" [(ngModel)]="url" />`,
})
class FormHost {
    readonly control = new FormControl<string | null>(null);
    url = '';
}

describe('Image selector forms and save boundaries', () => {
    afterEach(() => vi.unstubAllGlobals());

    it('supports reactive validation, form resets, disabled controls and template forms', async () => {
        const fixture = TestBed.createComponent(FormHost);
        fixture.detectChanges(); await fixture.whenStable();
        const selectors = fixture.debugElement.children.map(child => child.componentInstance as ImageSelector);
        expect(fixture.componentInstance.control.hasError('required')).toBe(true);
        selectors[0].setImageUrl('https://example.com/icon.png');
        fixture.detectChanges(); await fixture.whenStable();
        expect(fixture.componentInstance.control.value).toBe('https://example.com/icon.png');
        expect(fixture.componentInstance.control.valid).toBe(true);
        fixture.componentInstance.control.disable(); fixture.detectChanges();
        selectors[0].removeImage();
        expect(selectors[0].value()).toBe('https://example.com/icon.png');
        fixture.componentInstance.control.enable(); fixture.componentInstance.control.reset();
        fixture.detectChanges();
        expect(selectors[0].value()).toBe('');
        expect(fixture.componentInstance.control.hasError('required')).toBe(true);
        selectors[1].setImageUrl('https://example.com/banner.webp');
        fixture.detectChanges(); await fixture.whenStable();
        expect(fixture.componentInstance.url).toBe('https://example.com/banner.webp');
    });

    it('does not propagate a programmatic write back to the parent', () => {
        const fixture = TestBed.createComponent(ImageSelector), change = vi.fn();
        fixture.componentInstance.registerOnChange(change);
        fixture.componentInstance.writeValue('https://example.com/original.png');
        fixture.detectChanges();
        expect(change).not.toHaveBeenCalled();
    });

    it('rejects invalid URLs and corrupt files without replacing the selected image', async () => {
        const fixture = TestBed.createComponent(ImageSelector), selector = fixture.componentInstance;
        selector.writeValue('https://example.com/original.png');
        selector.iconDraft.set('not an image URL');
        await selector.useUrlDraft();
        expect(selector.error()).not.toBe('');
        expect(selector.value()).toBe('https://example.com/original.png');
        vi.stubGlobal('createImageBitmap',vi.fn().mockRejectedValue(new Error('Corrupt image')));
        await selector.selectFile(new File(['invalid'],'broken.png',{type:'image/png'}));
        expect(selector.error()).toBe('Corrupt image');
        expect(selector.pendingFile()).toBeNull();
        expect(selector.value()).toBe('https://example.com/original.png');
    });

    it('loads a URL preview before replacing the selected reference', async () => {
        class PreviewImage {
            readonly naturalWidth = 1200;
            readonly naturalHeight = 400;
            onload: (() => void) | null = null;
            onerror: (() => void) | null = null;
            set src(_value: string) { queueMicrotask(() => this.onload?.()); }
        }
        vi.stubGlobal('Image', PreviewImage);
        const fixture = TestBed.createComponent(ImageSelector), selector = fixture.componentInstance;
        selector.writeValue('https://example.com/original.png');
        selector.iconDraft.set('https://example.com/replacement.webp');
        const selection = selector.useUrlDraft();
        expect(selector.value()).toBe('https://example.com/original.png');
        await selection;
        expect(selector.value()).toBe('https://example.com/replacement.webp');
        expect(selector.error()).toBe('');
        expect(selector.previewMetadata()).toContain('1200');
        class FailedPreview extends PreviewImage {
            override set src(_value: string) { queueMicrotask(() => this.onerror?.()); }
        }
        vi.stubGlobal('Image', FailedPreview);
        selector.iconDraft.set('https://example.com/unavailable.webp');
        await selector.useUrlDraft();
        expect(selector.error()).toContain('could not be decoded');
        await expect(selector.commitPendingUpload()).resolves.toBe('https://example.com/replacement.webp');
    });

    it('commits registered selectors once, stops on failure and allows a retry', async () => {
        const scope = new ImageUploadScope();
        const first = {commitPendingUpload:vi.fn().mockRejectedValueOnce(new Error('Upload failed')).mockResolvedValue('/saved')};
        const second = {commitPendingUpload:vi.fn().mockResolvedValue('/other')};
        scope.register(first); const unregister = scope.register(second);
        await expect(scope.commit()).rejects.toThrow('Upload failed');
        expect(second.commitPendingUpload).not.toHaveBeenCalled();
        expect(scope.busy()).toBe(false);
        await scope.commit(); expect(second.commitPendingUpload).toHaveBeenCalledTimes(1);
        unregister(); await scope.commit(); expect(second.commitPendingUpload).toHaveBeenCalledTimes(1);
    });
});

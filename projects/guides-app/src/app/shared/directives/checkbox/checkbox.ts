import { DestroyRef, Directive, ElementRef, HostListener, inject } from '@angular/core';

/** Shared presentation only: native checkbox state, forms and events remain owned by consumers. */
@Directive({
    selector: 'input[type=checkbox][ggCheckbox]',
    host: {
        class: 'gg-checkbox',
        style: 'width:20px;height:20px;min-width:20px;min-height:20px;padding:0;margin:0;flex-shrink:0;box-sizing:border-box',
    },
})
export class CheckboxDirective {
    private readonly input = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;
    private readonly destroyRef = inject(DestroyRef);
    private readonly motion = this.input.ownerDocument.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce), (forced-colors: active)');

    constructor() {
        // Capture the requested state before a consumer restores it while saving.
        // Model writes do not emit native change events, so refreshes never replay motion.
        const change = () => {
            this.clearAnimation();
            if (!this.input.disabled && !this.motion?.matches) {
                this.input.classList.add(this.input.checked ? 'gg-checkbox-check' : 'gg-checkbox-uncheck');
            }
        };
        const preferenceChange = () => this.clearAnimation();
        this.input.addEventListener('change', change, true);
        this.motion?.addEventListener?.('change', preferenceChange);
        this.destroyRef.onDestroy(() => {
            this.input.removeEventListener('change', change, true);
            this.motion?.removeEventListener?.('change', preferenceChange);
        });
    }

    @HostListener('animationend', ['$event'])
    finishAnimation(event: AnimationEvent): void {
        if (event.target === this.input && ['gg-checkbox-pop', 'gg-checkbox-fade'].some(name => event.animationName.endsWith(name))) {
            this.clearAnimation();
        }
    }

    @HostListener('animationcancel')
    clearAnimation(): void { this.input.classList.remove('gg-checkbox-check', 'gg-checkbox-uncheck'); }
}

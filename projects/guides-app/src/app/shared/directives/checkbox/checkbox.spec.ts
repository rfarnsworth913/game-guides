import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { CheckboxDirective } from './checkbox';

@Component({
    selector: 'gg-checkbox-test-host',
    imports: [FormsModule, CheckboxDirective],
    template: `<label><input ggCheckbox type="checkbox" [ngModel]="checked()" (ngModelChange)="checked.set($event)" [disabled]="disabled()" [indeterminate]="partial()" (change)="changes = changes + 1" />Enabled</label>`,
})
class CheckboxHost {
    checked = signal(false);
    disabled = signal(false);
    partial = signal(false);
    changes = 0;
}
describe('Shared checkbox directive', () => {
    afterEach(() => vi.unstubAllGlobals());
    async function setup() {
        const fixture = TestBed.createComponent(CheckboxHost);
        fixture.detectChanges(); await fixture.whenStable();
        return { fixture, host: fixture.componentInstance, input: (fixture.nativeElement as HTMLElement).querySelector('input')! };
    }
    it('preserves native toggles, Angular form bindings, disabled behavior and indeterminate state', async () => {
        const { fixture, host, input } = await setup();
        expect(input.classList.contains('gg-checkbox')).toBe(true);
        expect(getComputedStyle(input).width).toBe('20px');
        input.click(); fixture.detectChanges(); await fixture.whenStable();
        expect(host.checked()).toBe(true); expect(host.changes).toBe(1);
        host.disabled.set(true); host.partial.set(true);
        fixture.detectChanges(); await fixture.whenStable();
        expect(input.indeterminate).toBe(true);
        input.click();
        expect(host.checked()).toBe(true); expect(host.changes).toBe(1);
    });
    it('does not animate initial or programmatic values and reads the requested state before consumer handlers restore it', async () => {
        const { fixture, host, input } = await setup();
        host.checked.set(true); fixture.detectChanges(); await fixture.whenStable();
        expect(input.checked).toBe(true); expect(input.className).not.toContain('gg-checkbox-check');
        input.addEventListener('change', () => { input.checked = true; });
        input.click();
        expect(input.classList.contains('gg-checkbox-uncheck')).toBe(true);
        const end = new Event('animationend', { bubbles: true });
        Object.defineProperty(end, 'animationName', { value: 'gg-checkbox-fade' });
        input.dispatchEvent(end);
        expect(input.classList.contains('gg-checkbox-uncheck')).toBe(false);
    });
    it('honors reduced motion and removes listeners when destroyed', async () => {
        const media = Object.assign(new EventTarget(), { matches: true });
        const setMotion = (matches: boolean) => { media.matches = matches; media.dispatchEvent(new Event('change')); };
        const remove = vi.spyOn(media, 'removeEventListener');
        vi.stubGlobal('matchMedia', vi.fn(() => media));
        const { fixture, host, input } = await setup();
        input.click(); fixture.detectChanges();
        expect(host.checked()).toBe(true); expect(input.className).not.toContain('gg-checkbox-check');
        setMotion(false); input.click(); fixture.detectChanges();
        expect(input.classList.contains('gg-checkbox-uncheck')).toBe(true);
        setMotion(true);
        expect(input.classList.contains('gg-checkbox-uncheck')).toBe(false);
        fixture.destroy();
        expect(remove).toHaveBeenCalledWith('change', expect.any(Function));
    });
});

import { afterEveryRender, ComponentRef, DestroyRef, Directive, DoCheck, ElementRef, inject, input, ViewContainerRef } from "@angular/core";
import { SelectComponent } from "../../components/select/select";
import type { SelectConfig, SelectOption } from "../../components/select/select.models";
import { NgControl } from "@angular/forms";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { merge } from "rxjs";

/** Migration adapter: Angular's native value accessor remains authoritative, including ngValue. */
@Directive({ selector: "select[ggSelect]", host: { "class": "gg-select-native", "tabindex": "-1", "aria-hidden": "true" } })
export class SelectDirective implements DoCheck {
    readonly ggSelect = input<SelectConfig | "">("");
    private readonly native = inject<ElementRef<HTMLSelectElement>>(ElementRef).nativeElement;
    private readonly container = inject(ViewContainerRef);
    private component: ComponentRef<SelectComponent<string>> | null = null;
    private snapshot = "";
    private readonly destroyRef = inject(DestroyRef);

    constructor () {
        afterEveryRender(() => this.sync());
        const control = inject(NgControl, { self: true, optional: true })?.control;
        if (control) {
            merge(control.valueChanges, control.statusChanges).pipe(takeUntilDestroyed()).subscribe(() => queueMicrotask(() => {
                if (!this.destroyRef.destroyed) { this.sync(); }
            }));
        }
        const change = () => this.sync();
        const focus = () => this.component?.instance.focus();
        this.native.addEventListener("change", change);
        this.native.addEventListener("focus", focus);
        inject(DestroyRef).onDestroy(() => {
            this.native.removeEventListener("change", change);
            this.native.removeEventListener("focus", focus);
            this.component?.destroy();
        });
    }

    // NgModel writes in a microtask after detection; read options after that write too.
    ngDoCheck (): void {
        queueMicrotask(() => { if (!this.destroyRef.destroyed) { this.sync(); } });
    }

    /**
     *
     */
    private sync (): void {
        const options: Array<SelectOption<string>> = Array.from(this.native.options, option => ({
            value: option.value,
            label: option.label,
            disabled: option.disabled || (option.parentElement instanceof HTMLOptGroupElement && option.parentElement.disabled),
            group: option.parentElement instanceof HTMLOptGroupElement ? option.parentElement.label : globalThis.undefined,
            description: option.dataset["description"],
            icon: option.dataset["icon"] ? { image: option.dataset["icon"] }
                : option.dataset["iconPath"] ? { path: option.dataset["iconPath"] }
                : option.dataset["iconSymbol"] ? { symbol: option.dataset["iconSymbol"] } : globalThis.undefined,
        }));
        const label = this.native.getAttribute("aria-label") || Array.from(this.native.labels ?? [], (element) => {
            const copy = element.cloneNode(true) as HTMLElement;
            for (const control of copy.querySelectorAll("select, gg-select, input, textarea")) { control.remove(); }
            return copy.textContent?.trim();
        }).filter(Boolean).join(" ") || "Select an option";
        const config = this.ggSelect();
        const settings: SelectConfig = { multiple: this.native.multiple, searchable: options.length > 12, selectAll: this.native.multiple, clearable: this.native.multiple, ...typeof config === "object" ? config : {} };
        const values = Array.from(this.native.selectedOptions, option => option.value);
        const invalid = this.native.classList.contains("ng-invalid") && this.native.classList.contains("ng-touched");
        const snapshot = JSON.stringify([options, values, settings, label, invalid, this.native.disabled, this.native.required, this.native.getAttribute("aria-describedby")]);
        if (snapshot === this.snapshot) { return; }
        this.snapshot = snapshot;
        if (!this.component) {
            this.component = this.container.createComponent(SelectComponent<string>);
            const host = this.component.location.nativeElement as HTMLElement;
            host.classList.add("gg-select-adapter");
            this.native.after(host);
            this.component.instance.selectionChange.subscribe((value) => {
                const selected = Array.isArray(value) ? value : value === null || typeof value === "undefined" ? [] : [value];
                for (const option of this.native.options) { option.selected = selected.includes(option.value); }
                this.native.dispatchEvent(new Event("change", { bubbles: true }));
            });
            this.component.instance.closed.subscribe(() => this.native.dispatchEvent(new Event("blur")));
        }
        this.component.setInput("options", options);
        this.component.setInput("config", settings);
        this.component.setInput("ariaLabel", label);
        this.component.setInput("required", this.native.required);
        this.component.setInput("describedBy", this.native.getAttribute("aria-describedby"));
        this.component.setInput("invalid", invalid);
        this.component.instance.setDisabledState(this.native.disabled);
        this.component.instance.writeValue(this.native.multiple ? values : values[0] ?? null);
    }
}

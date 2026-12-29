import { LucideCheck, LucideChevronDown, LucideDynamicIcon } from '@lucide/angular';
import { ChangeDetectionStrategy, Component, computed, effect, ElementRef, forwardRef, inject, Injector, input, OnDestroy, output, signal, TemplateRef, untracked, viewChild, ViewContainerRef } from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from "@angular/forms";
import { createFlexibleConnectedPositionStrategy, createOverlayRef, createRepositionScrollStrategy, type OverlayRef } from "@angular/cdk/overlay";
import { TemplatePortal } from "@angular/cdk/portal";
import { CdkVirtualScrollViewport, ScrollingModule } from "@angular/cdk/scrolling";
import { CheckboxDirective } from "../../directives/checkbox/checkbox";
import type { SelectConfig, SelectIcon, SelectOption, SelectOptionTemplate } from "./select.models";

let nextSelectId = 0;

/** Shared selection UI. Action menus should remain menus. */
@Component({
    selector: "gg-select",
    imports: [LucideCheck, LucideChevronDown, LucideDynamicIcon, NgTemplateOutlet, ScrollingModule, CheckboxDirective],
    templateUrl: "./select.html",
    styleUrl: "./select.scss",
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SelectComponent), multi: true }],
})
export class SelectComponent<valueType = string> implements ControlValueAccessor, OnDestroy {
    protected readonly math = Math;
    readonly options = input<ReadonlyArray<SelectOption<valueType>>>([]);
    readonly config = input<SelectConfig>({});
    readonly placeholder = input("Select an option");
    readonly ariaLabel = input("Select an option");
    readonly describedBy = input<string | null>(null);
    readonly invalid = input(false);
    readonly required = input(false);
    readonly compareWith = input<(left: valueType, right: valueType) => boolean>(Object.is);
    readonly optionTemplate = input<SelectOptionTemplate<valueType> | null>(null);
    readonly selectionChange = output<valueType | Array<valueType> | null>();
    readonly closed = output<void>();
    readonly id = `gg-select-${++nextSelectId}`;
    readonly opened = signal(false);
    readonly disabled = signal(false);
    readonly query = signal("");
    readonly values = signal<ReadonlyArray<valueType>>([]);
    readonly active = signal(-1);
    readonly filtered = computed(() => {
        const query = this.query().trim().toLocaleLowerCase();
        return this.options().filter(option => !query || `${option.label} ${option.description ?? ""} ${option.group ?? ""} ${option.keywords ?? ""}`.toLocaleLowerCase().includes(query));
    });

    readonly selectedOptions = computed(() => this.options().filter(option => this.selected(option)));
    readonly visibleSelected = computed(() => this.selectedOptions().slice(0, this.config().maxVisible ?? 3));
    readonly virtualRows = computed(() => this.filtered().flatMap((option, index) => {
        const row = { option, index, heading: "" };
        return option.group && (index === 0 || this.filtered()[index - 1].group !== option.group)
            ? [{ option, index, heading: option.group }, row] : [row];
    }));

    readonly hasDescriptions = computed(() => this.options().some(option => !!option.description));
    readonly allSelected = computed(() => {
        const enabled = this.filtered().filter(option => !option.disabled);
        return enabled.length > 0 && enabled.every(option => this.selected(option));
    });

    readonly summary = computed(() => {
        const selected = this.selectedOptions();
        if (!selected.length) { return this.placeholder(); }
        if (!this.config().multiple) { return selected[0].label; }
        if ((this.config().display ?? "count") === "count") { return `${selected.length} ${this.config().selectionLabel ?? "items"} selected`; }
        return selected.map(option => option.label).join(", ");
    });

    readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>("trigger");
    private readonly panel = viewChild.required<TemplateRef<unknown>>("panel");
    private readonly viewport = viewChild(CdkVirtualScrollViewport);
    private readonly injector = inject(Injector);
    private readonly container = inject(ViewContainerRef);
    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
    private overlay: OverlayRef | null = null;
    private onChange: (value: valueType | Array<valueType> | null) => void = () => globalThis.undefined;
    private onTouched: () => void = () => globalThis.undefined;
    private typeahead = "";
    private typeaheadAt = 0;

    constructor () {
        effect(() => { if (this.disabled()) { this.close(); } });
        effect(() => {
            this.filtered();
            untracked(() => {
                if (this.opened()) {
                    const selected = this.filtered().findIndex(option => this.selected(option) && !this.limited(option));
                    this.active.set(selected >= 0 ? selected : this.firstEnabled());
                }
            });
        });
    }

    ngOnDestroy (): void { this.opened.set(false); this.overlay?.dispose(); this.overlay = null; }

    /** Restore form values without emitting a user change. */
    writeValue (value: valueType | ReadonlyArray<valueType> | null | undefined): void {
        const next: ReadonlyArray<valueType> = value === null || typeof value === "undefined" ? [] : Array.isArray(value) ? value as Array<valueType> : [value as valueType];
        if (next.length !== this.values().length || next.some((entry, index) => !this.compareWith()(entry, this.values()[index]))) { this.values.set(next); }
    }

    /** Connect the form value callback. */
    registerOnChange (fn: (value: valueType | Array<valueType> | null) => void): void { this.onChange = fn; }
    /** Connect the form touched callback. */
    registerOnTouched (fn: () => void): void { this.onTouched = fn; }
    /** Apply disabled state supplied by Angular forms. */
    setDisabledState (disabled: boolean): void { this.disabled.set(disabled); }
    /** Compare an option against the retained selection. */
    selected (option: SelectOption<valueType>): boolean { return this.values().some(value => this.compareWith()(value, option.value)); }
    /** Prevent disabled choices and additions beyond the selection limit. */
    limited (option: SelectOption<valueType>): boolean { return !!option.disabled || (!this.selected(option) && !!this.config().maxSelections && this.values().length >= this.config().maxSelections!); }
    /** Allow image URLs without accepting executable protocols. */
    safeImage (icon: SelectIcon): string | null { return icon.image && (/^(https?:\/\/|\/[^/]|\.\/|data:image\/(?:png|jpeg|gif|webp);base64,)/i).test(icon.image) ? icon.image : null; }
    /** Focus the visible trigger. */
    focus (): void { this.trigger().nativeElement.focus(); }
    /** Open or dismiss the options panel. */
    toggle (): void { if (this.opened()) { this.close(); } else { this.open(); } }

    /** Position the panel in the active dialog or document top layer. */
    open (): void {
        if (this.disabled() || this.opened()) { return; }
        this.query.set("");
        this.active.set(Math.max(this.filtered().findIndex(option => this.selected(option) && !option.disabled), this.firstEnabled()));
        const trigger = this.trigger().nativeElement;
        const positionStrategy = createFlexibleConnectedPositionStrategy(this.injector, trigger)
            .withPositions([
                { originX: "start", originY: "bottom", overlayX: "start", overlayY: "top", offsetY: 4 },
                { originX: "start", originY: "top", overlayX: "start", overlayY: "bottom", offsetY: -4 },
            ]).withViewportMargin(8)
            .withFlexibleDimensions(true)
            .withPush(true)
            .withPopoverLocation({ type: "parent", element: trigger.closest("dialog") ?? trigger.ownerDocument.body });
        this.overlay = createOverlayRef(this.injector, {
            positionStrategy,
            scrollStrategy: createRepositionScrollStrategy(this.injector),
            width: trigger.getBoundingClientRect().width,
            minWidth: Math.min(240, (trigger.ownerDocument.defaultView?.innerWidth ?? 256) - 16),
            maxWidth: "calc(100vw - 16px)",
            usePopover: true,
        });
        // The portal lives outside the game container, so explicitly inherit its theme tokens.
        const styles = getComputedStyle(trigger);
        for (const name of ["--color-bg-primary", "--color-bg-secondary", "--color-bg-tertiary", "--color-bg-hover", "--color-text-primary", "--color-text-secondary", "--color-text-muted", "--color-border", "--color-primary", "--color-success"]) {
            this.overlay.overlayElement.style.setProperty(name, styles.getPropertyValue(name));
        }
        this.opened.set(true);
        this.overlay.attach(new TemplatePortal(this.panel(), this.container));
        this.overlay.outsidePointerEvents().subscribe((event) => { if (!this.host.nativeElement.contains(event.target as Node)) { this.close(); } });
        queueMicrotask(() => {
            if (!this.opened()) { return; }
            this.overlay?.overlayElement.querySelector<HTMLInputElement>(".select-search")?.focus();
            this.scrollActive();
        });
    }

    /** Dismiss the panel and optionally restore trigger focus. */
    close (restoreFocus = false): void {
        if (!this.opened()) { return; }
        this.opened.set(false);
        this.overlay?.dispose();
        this.overlay = null;
        this.onTouched();
        this.closed.emit();
        if (restoreFocus) { this.focus(); }
    }

    /** Commit a user selection and close single-selection panels. */
    choose (option: SelectOption<valueType>): void {
        if (this.disabled() || this.config().loading || this.limited(option)) { return; }
        const next = this.config().multiple ? this.selected(option) ? this.values().filter(value => !this.compareWith()(value, option.value)) : [...this.values(), option.value] : [option.value];
        this.commit(next);
        if (!this.config().multiple) { this.close(true); }
    }

    /** Remove a chip without opening the options panel. */
    remove (option: SelectOption<valueType>, event: Event): void { event.stopPropagation(); if (!this.disabled()) { this.commit(this.values().filter(value => !this.compareWith()(value, option.value))); } }
    /** Clear a user selection. */
    clear (): void { if (!this.disabled()) { this.commit([]); } }
    /** Toggle enabled, filtered options within the selection limit. */
    selectShown (group?: string): void {
        if (this.disabled() || this.config().loading) { return; }
        const shown = this.filtered().filter(option => !option.disabled && (typeof group === "undefined" || option.group === group));
        const deselect = shown.length > 0 && shown.every(option => this.selected(option));
        let next = [...this.values()];
        for (const option of shown) {
            if (deselect) { next = next.filter(value => !this.compareWith()(value, option.value)); } else if (!next.some(value => this.compareWith()(value, option.value)) && (!this.config().maxSelections || next.length < this.config().maxSelections!)) { next.push(option.value); }
        }
        this.commit(next);
    }

    /** Filter available options while preserving selection. */
    search (event: Event): void { this.query.set((event.target as HTMLInputElement).value); this.active.set(this.firstEnabled()); }
    /** Mark the form touched when focus leaves the control. */
    blur (event: FocusEvent): void {
        if (!this.overlay?.overlayElement.contains(event.relatedTarget as Node)) { this.onTouched(); }
    }

    /** Handle accessible navigation and dismissal. */
    keydown (event: KeyboardEvent): void {
        if (this.disabled()) { return; }
        if (event.key === "Escape" && this.opened()) { event.preventDefault(); event.stopPropagation(); this.close(true); return; }
        if (event.key === "Tab") { if (this.opened()) { this.close(true); } return; }
        if ((event.key === "Enter" || event.key === " ") && event.target instanceof HTMLButtonElement && event.target !== this.trigger().nativeElement) { return; }
        if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
            event.preventDefault();
            if (!this.opened()) { this.open(); return; }
            this.moveActive(event.key); return;
        }
        if (event.key === "Enter" || (event.key === " " && !(event.target instanceof HTMLInputElement))) {
            event.preventDefault();
            if (!this.opened()) { this.open(); } else { const option = this.filtered()[this.active()]; if (option) { this.choose(option); } }
            return;
        }
        if (event.key.length === 1 && !(event.target instanceof HTMLInputElement) && !event.ctrlKey && !event.metaKey && !event.altKey) {
            this.typeahead = Date.now() - this.typeaheadAt > 700 ? event.key : this.typeahead + event.key;
            this.typeaheadAt = Date.now();
            if (!this.opened()) { this.open(); }
            const index = this.filtered().findIndex(option => !this.limited(option) && option.label.toLocaleLowerCase().startsWith(this.typeahead.toLocaleLowerCase()));
            if (index >= 0) { this.active.set(index); this.scrollActive(); }
        }
    }

    /**
     *
     */
    private moveActive (key: string): void {
        const enabled = this.filtered().map((option, index) => ({ option, index })).filter(row => !this.limited(row.option));
        if (!enabled.length || this.config().loading) { this.active.set(-1); return; }
        const current = enabled.findIndex(row => row.index === this.active());
        const direction = key === "ArrowUp" ? -1 : 1;
        const next = key === "Home" ? 0 : key === "End" ? enabled.length - 1 : (current + direction + enabled.length) % enabled.length;
        this.active.set(enabled[next].index); this.scrollActive();
    }

    /** Emit a user change through forms and the standalone output. */
    private commit (values: Array<valueType>): void {
        if (values.length === this.values().length && values.every((value, index) => this.compareWith()(value, this.values()[index]))) { return; }
        this.values.set(values);
        const value = this.config().multiple ? values : values[0] ?? null;
        this.onChange(value); this.selectionChange.emit(value);
    }

    /** Find a keyboard-accessible option. */
    private firstEnabled (): number { return this.filtered().findIndex(option => !this.limited(option)); }
    /** Keep the active option visible in regular and virtual lists. */
    private scrollActive (): void {
        this.viewport()?.scrollToIndex(this.virtualRows().findIndex(row => !row.heading && row.index === this.active()));
        this.overlay?.overlayElement?.querySelector(`#${this.id}-option-${this.active()}`)?.scrollIntoView?.({ block: "nearest" });
    }
}

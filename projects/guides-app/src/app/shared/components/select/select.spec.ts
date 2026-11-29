import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormControl, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { By } from "@angular/platform-browser";
import { SelectComponent } from "./select";
import { SelectDirective } from "../../directives/select/select";
import type { SelectOption } from "./select.models";

@Component({
    selector: "gg-select-test-host",
    imports: [FormsModule, ReactiveFormsModule, SelectComponent, SelectDirective],
    template: `<label>Legacy choice<select ggSelect [ngModel]="choice()" (ngModelChange)="choice.set($event)">@for (option of options(); track option.id) { <option [ngValue]="option">{{ option.name }}</option> }</select></label>
        <gg-select ariaLabel="Reactive choice" [options]="direct" [formControl]="control" />`,
})
class SelectHost {
    readonly options = signal([{ id: 1, name: "First" }, { id: 2, name: "Second" }]);
    readonly choice = signal(this.options()[1]);
    readonly direct = [{ value: 1, label: "One" }, { value: 2, label: "Two" }];
    readonly control = new FormControl(2);
}

describe("Shared select", () => {
    const options: Array<SelectOption<string>> = [
        { value: "daily", label: "Daily", group: "Recurring", icon: { symbol: "D" } },
        { value: "weekly", label: "Weekly", group: "Recurring" },
        { value: "event", label: "Event", description: "Limited activity", group: "Other" },
        { value: "disabled", label: "Unavailable", disabled: true },
    ];
    /** Create a rendered selection control with representative choices. */
    async function setup (config = {}) {
        const fixture = TestBed.createComponent(SelectComponent<string>);
        fixture.componentRef.setInput("options", options);
        fixture.componentRef.setInput("config", config);
        fixture.detectChanges(); await fixture.whenStable();
        return { fixture, select: fixture.componentInstance, root: fixture.nativeElement as HTMLElement };
    }
    it("does not emit during model writes and supports object comparison and delayed options", () => {
        const fixture = TestBed.createComponent(SelectComponent<{ id: number }>);
        const select = fixture.componentInstance, change = vi.fn();
        select.registerOnChange(change);
        fixture.componentRef.setInput("compareWith", (a: { id: number }, b: { id: number }) => a.id === b.id);
        select.writeValue({ id: 1 }); fixture.detectChanges();
        fixture.componentRef.setInput("options", [{ value: { id: 1 }, label: "Loaded later" }]); fixture.detectChanges();
        expect(select.summary()).toBe("Loaded later"); expect(change).not.toHaveBeenCalled();
    });
    it("selects once with arrows and Enter, skips disabled options, closes and touches", async () => {
        const { fixture, select } = await setup();
        const change = vi.fn(), touched = vi.fn(); select.registerOnChange(change); select.registerOnTouched(touched);
        select.writeValue("event"); select.open(); fixture.detectChanges();
        select.keydown(new KeyboardEvent("keydown", { key: "ArrowDown" }));
        expect(select.filtered()[select.active()].value).toBe("daily");
        select.keydown(new KeyboardEvent("keydown", { key: "Enter" }));
        expect(change).toHaveBeenCalledExactlyOnceWith("daily"); expect(touched).toHaveBeenCalledOnce(); expect(select.opened()).toBe(false);
    });
    it("preserves the selection on Escape and Tab, and ignores interactions when disabled", async () => {
        const { fixture, select } = await setup(); select.writeValue("daily");
        select.open(); fixture.detectChanges(); select.keydown(new KeyboardEvent("keydown", { key: "Escape" }));
        expect(select.values()).toEqual(["daily"]); expect(select.opened()).toBe(false);
        select.open(); fixture.detectChanges(); select.keydown(new KeyboardEvent("keydown", { key: "Tab" })); expect(select.opened()).toBe(false);
        select.setDisabledState(true); select.choose(options[1]); select.open();
        expect(select.values()).toEqual(["daily"]); expect(select.opened()).toBe(false);
    });
    it("searches labels, descriptions and groups and selects only shown enabled options", async () => {
        const { select } = await setup({ multiple: true, searchable: true, selectAll: true });
        select.query.set("recurring"); select.selectShown(); expect(select.values()).toEqual(["daily", "weekly"]);
        select.query.set("Limited"); expect(select.filtered().map(option => option.value)).toEqual(["event"]);
        select.selectShown(); expect(select.values()).toEqual(["daily", "weekly", "event"]);
        select.selectShown(); expect(select.values()).toEqual(["daily", "weekly"]);
        select.query.set("missing"); expect(select.filtered()).toEqual([]);
    });
    it("enforces selection limits for individual and bulk selection while allowing removal", async () => {
        const { select } = await setup({ multiple: true, maxSelections: 2 });
        select.selectShown(); expect(select.values()).toEqual(["daily", "weekly"]);
        select.choose(options[2]); expect(select.values()).toHaveLength(2);
        select.choose(options[0]); select.choose(options[2]); expect(select.values()).toEqual(["weekly", "event"]);
        select.clear(); expect(select.values()).toEqual([]);
    });
    it('does not dirty the form when an unchanged value is chosen again', async () => {
        const { select } = await setup(); const change = vi.fn(); select.registerOnChange(change);
        select.writeValue('daily'); select.choose(options[0]);
        expect(change).not.toHaveBeenCalled();
    });
    it("supports group selection without changing another group or disabled options", async () => {
        const { select } = await setup({ multiple: true, groupSelection: true });
        select.writeValue(["event"]); select.selectShown("Recurring"); expect(select.values()).toEqual(["event", "daily", "weekly"]);
        select.selectShown("Recurring"); expect(select.values()).toEqual(["event"]);
    });
    it("renders loading and empty states with an accessible listbox", async () => {
        const { fixture, select } = await setup({ searchable: true, loading: true });
        select.open(); fixture.detectChanges();
        expect(document.querySelector(".select-panel")?.textContent).toContain("Loading options");
        fixture.componentRef.setInput("config", { searchable: true }); select.query.set("missing"); fixture.detectChanges();
        expect(document.querySelector(".select-panel")?.textContent).toContain("No matching options");
        expect(document.querySelector("[role=listbox]")).not.toBeNull();
    });
    it("limits visible chips and supports removing a selected value", async () => {
        const { fixture, select, root } = await setup({ multiple: true, display: "chips", maxVisible: 1, clearable: true });
        select.writeValue(["daily", "weekly"]); fixture.detectChanges();
        expect(root.querySelectorAll(".select-chip")).toHaveLength(1); expect(root.textContent).toContain("+1 more");
        root.querySelector<HTMLButtonElement>("[aria-label=\"Remove Daily\"]")!.click();
        expect(select.values()).toEqual(["weekly"]);
    });
    it("disposes the overlay when destroyed", async () => {
        const { fixture, select } = await setup(); select.open(); fixture.detectChanges();
        expect(document.querySelector(".select-panel")).not.toBeNull(); fixture.destroy(); expect(document.querySelector(".select-panel")).toBeNull();
    });
    it("keeps empty searches keyboard-safe and lets toolbar buttons receive Enter", async () => {
        const { fixture, select } = await setup({ multiple: true, searchable: true, clearable: true });
        select.open(); select.query.set("no result"); fixture.detectChanges();
        expect(() => select.keydown(new KeyboardEvent("keydown", { key: "ArrowDown" }))).not.toThrow();
        expect(select.active()).toBe(-1);
        select.query.set(""); select.writeValue(["daily"]); fixture.detectChanges();
        const button = document.querySelector<HTMLButtonElement>(".select-tools button")!;
        const event = new KeyboardEvent("keydown", { key: "Enter", cancelable: true });
        Object.defineProperty(event, "target", { value: button }); select.keydown(event);
        expect(event.defaultPrevented).toBe(false); expect(select.values()).toEqual(["daily"]);
    });
    it("virtualizes long grouped option lists instead of rendering every option", async () => {
        // jsdom has no scrolling API; CDK uses it when positioning the active row.
        const original = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollTo");
        Object.defineProperty(HTMLElement.prototype, "scrollTo", { configurable: true, value: vi.fn() });
        try {
            const { fixture, select } = await setup({ virtualScroll: true });
            fixture.componentRef.setInput("options", Array.from({ length: 1000 }, (_, value) => ({ value: String(value), label: `Option ${value}`, group: value < 500 ? "First" : "Second" })));
            fixture.detectChanges(); select.open(); fixture.detectChanges(); await fixture.whenStable();
            expect(document.querySelector("cdk-virtual-scroll-viewport")).not.toBeNull();
            expect(document.querySelectorAll(".select-option").length).toBeLessThan(1000);
            fixture.destroy();
        } finally {
            if (original) { Object.defineProperty(HTMLElement.prototype, "scrollTo", original); } else { Reflect.deleteProperty(HTMLElement.prototype, "scrollTo"); }
        }
    });
    it("retains native ngValue objects and programmatic updates, and works with reactive forms", async () => {
        const fixture = TestBed.createComponent(SelectHost);
        fixture.detectChanges(); await fixture.whenStable(); fixture.detectChanges(); await fixture.whenStable();
        const host = fixture.componentInstance;
        const controls = fixture.debugElement.queryAll(By.directive(SelectComponent)).map(element => element.componentInstance as SelectComponent<unknown>);
        const native = (fixture.nativeElement as HTMLElement).querySelector("select")!;
        const legacy = controls.find(control => control.ariaLabel() === "Legacy choice")!;
        expect(legacy.summary()).toBe("Second");
        legacy.choose(legacy.options()[0]); fixture.detectChanges(); await fixture.whenStable();
        expect(host.choice()).toBe(host.options()[0]); expect(native.selectedIndex).toBe(0);
        host.choice.set(host.options()[1]); fixture.detectChanges(); await fixture.whenStable(); expect(legacy.summary()).toBe("Second");
        const reactive = controls.find(control => control.ariaLabel() === "Reactive choice")!;
        reactive.choose(reactive.options()[0]); expect(host.control.value).toBe(1);
        host.control.disable(); fixture.detectChanges(); expect(reactive.disabled()).toBe(true);
    });
});

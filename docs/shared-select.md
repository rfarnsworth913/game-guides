# Shared selection controls

Use `SelectComponent` (`gg-select`) for new single-choice and multiple-choice controls. It lives in `projects/guides-app/src/app/shared/components/select/` and uses the application theme and game accent. Settings menus and action menus remain separate controls.

```ts
import { SelectComponent } from './shared/components/select/select';
import type { SelectConfig, SelectOption } from './shared/components/select/select.models';

readonly options: SelectOption<string>[] = [
    { value: 'daily', label: 'Daily', group: 'Recurring' },
    { value: 'weekly', label: 'Weekly', group: 'Recurring' },
];
readonly config: SelectConfig = {
    multiple: true,
    searchable: true,
    selectAll: true,
    clearable: true,
    display: 'count',
    selectionLabel: 'event types',
};
```

Add `SelectComponent` to the consumer's standalone imports. Bind with `[(ngModel)]`, `[formControl]`, or `formControlName`. In an unrelated parent form, use `[ngModelOptions]="{standalone: true}"`.

```html
<gg-select ariaLabel="Event types" placeholder="Choose event types"
    [options]="options" [config]="config" [(ngModel)]="selectedTypes" />
```

Single selection emits the option's value or `null` when cleared. Multiple selection emits an array; an empty array means nothing is selected. Consumers whose stored filters use an empty array to mean **all** must translate at the boundary, as the Events calendar does. Model writes never emit a new change.

Options support `label`, typed `value`, `description`, `group`, `disabled`, `keywords`, and `icon`. An icon can specify a safe image URL, SVG path data, or a text symbol and optional color. Raw SVG/HTML is not inserted. Use `compareWith` when object values should compare by identifier rather than object identity. Keep option order deliberate; sort the source array where alphabetical ordering is appropriate.

Configuration supports:

- `multiple`, `searchable`, `clearable`, `selectAll`, and `groupSelection`.
- `display`: `count` (filters), `chips` (forms), `icons` (visual choices), or `labels` (short lists).
- `maxVisible` (default 3), `maxSelections`, and `selectionLabel`.
- `size`: `small` (32px), `medium` (40px, default), or `large` (48px).
- `loading`, `searchPlaceholder`, and optional `virtualScroll` for large lists.

Select all acts on enabled options matching the current search; group selection additionally restricts to that group. Bulk actions respect the selection limit. Disabled options cannot be toggled. Selections are retained while options load or a search hides them.

For custom rendering, pass an `optionTemplate` with `let-option` and `let-selected="selected"`. Keep its height within 36px, or 52px when descriptions are present, if virtual scrolling is enabled. Give every control a meaningful `ariaLabel`; optional `describedBy`, `required`, and `invalid` inputs connect help and validation. Reactive forms provide disabled state through the value accessor.

The CDK overlay flips to fit the viewport, follows scrolling, closes on outside click, and uses the browser's popover layer above native dialogs. Arrow keys, Home/End, type-ahead, Enter, Escape, and Tab are supported. Escape dismisses selection before dismissing the parent dialog. Reduced-motion and forced-colors preferences are respected.

## Existing forms

All existing native selection controls have `ggSelect` and import `SelectDirective`. This adapter renders the same `SelectComponent` while retaining Angular's existing native value accessor. It preserves `[ngValue]` objects and numbers, `multiple`, validation, and existing save handlers. The native element is hidden from assistive technology and keyboard navigation. Do not build a second dropdown UI around it.

```html
<select ggSelect [(ngModel)]="value">
    <option [ngValue]="1">One</option>
    <option [ngValue]="2">Two</option>
</select>
```

The adapter enables search for lists longer than 12 options. Pass `[ggSelect]="{searchable: true}"` to configure it explicitly. Native optgroups and disabled options remain supported; optional `data-icon`, `data-icon-path`, and `data-description` attributes supply richer option presentation. Use `gg-select` directly for new screens instead of adding new native adapters.

Tests cover keyboard selection, model-write isolation, reactive forms, native object values, filtering, selection limits, group actions, chip removal, loading/empty states, and disposal. Browser integration also exercises icon presets, image-library overlays inside a native dialog, and the searchable event multi-select.

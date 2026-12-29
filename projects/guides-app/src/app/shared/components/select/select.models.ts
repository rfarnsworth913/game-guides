import type { LucideIcon } from '@lucide/angular';
import type { TemplateRef } from "@angular/core";

export type SelectIcon = { lucide?: LucideIcon; image?: string; path?: string; symbol?: string; color?: string };
export type SelectOption<valueType = string> = {
    value: valueType;
    label: string;
    description?: string;
    icon?: SelectIcon;
    group?: string;
    disabled?: boolean;
    keywords?: string;
};
export type SelectConfig = {
    multiple?: boolean;
    searchable?: boolean;
    clearable?: boolean;
    selectAll?: boolean;
    groupSelection?: boolean;
    display?: "count" | "chips" | "icons" | "labels";
    maxVisible?: number;
    maxSelections?: number;
    size?: "small" | "medium" | "large";
    loading?: boolean;
    virtualScroll?: boolean;
    selectionLabel?: string;
    searchPlaceholder?: string;
};
export type SelectOptionContext<valueType> = { $implicit: SelectOption<valueType>; selected: boolean };
export type SelectOptionTemplate<valueType> = TemplateRef<SelectOptionContext<valueType>>;

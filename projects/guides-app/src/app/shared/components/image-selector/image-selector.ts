import { SelectDirective } from "../../directives/select/select";
import { Component, computed, DestroyRef, effect, ElementRef, forwardRef, inject, input, model, signal, untracked, viewChild } from "@angular/core";
import { AuthStore } from "../../../core/auth/auth.store";
import { NgTemplateOutlet } from "@angular/common";

import { type ControlValueAccessor, FormsModule, NG_VALIDATORS, NG_VALUE_ACCESSOR, type ValidationErrors, type Validator } from "@angular/forms";
import { storyImageUrl } from "@common/quests/story-template";

import type { GameImage, ImageCategory } from "@lib/types/game-image.type";
import { friendlyImageName } from "@common/images/game-images";
import type { imageRecommendations } from "@lib/constants/image-recommendations.constants";
import { IMAGE_CATEGORIES } from "@lib/constants/image-category.constants";
import { fileSizeLabel, imageAspect, imageCategories, imageFormat, type ImageSort, libraryImageCategories, libraryImageCategory } from "./image-library";
import { ImageLibraryService } from "./image-library.service";
import { ImageUploadScope } from "./image-upload-scope";
import { imageSelectorConfig, type ImageSelectorPreset } from "./image-selector.presets";
import type { ImageSelectorConfig } from "./image-selector.models";
import { decodeImageFile, imageFileError, imageFileType, imageSizeMessages, imageUrlError, loadImageSize } from "./image-selector.validation";

@Component({
    selector: "gg-image-selector",
    providers: [
        { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => ImageSelector), multi: true },
        { provide: NG_VALIDATORS, useExisting: forwardRef(() => ImageSelector), multi: true },
    ],
    imports: [SelectDirective, FormsModule, NgTemplateOutlet],
    templateUrl: "./image-selector.html",
    styleUrls: ["./image-selector.scss", "./image-library-card.scss", "./image-library.scss", "./image-library-preview.scss"],
})
export class ImageSelector implements ControlValueAccessor, Validator {
    private readonly auth = inject(AuthStore);
    private readonly libraryService = inject(ImageLibraryService);
    private readonly destroyRef = inject(DestroyRef);
    readonly game = input("");
    readonly label = input("Image");
    readonly preset = input<ImageSelectorPreset>("custom");
    readonly config = input<ImageSelectorConfig>({});
    private readonly uploadScope = inject(ImageUploadScope, { optional: true });
    readonly formDisabled = signal(false);
    readonly warning = signal("");
    readonly previewLoading = signal(false);
    private readonly validatingSelection = signal(false);
    readonly urlOpen = signal(false);
    readonly iconOpen = signal(false);
    private selectorTrigger: HTMLElement | null = null;
    private selectionVersion = 0;
    private lastFormValue = "";
    private onChange: (value: string | null) => void = () => globalThis.undefined;
    private onTouched: () => void = () => globalThis.undefined;
    private validatorChanged: () => void = () => globalThis.undefined;
    readonly effectiveConfig = computed(() => {
        const purpose = this.imagePurpose();
        const legacy: ImageSelectorPreset = this.compact() ? "attribute-icon" : purpose === "fullArt" ? "character-full-art" : purpose === "header" ? "header-background" : purpose === "square" ? "game-icon" : purpose === "thumbnail" ? "event-thumbnail" : this.banner() ? "story-banner" : "custom";
        return imageSelectorConfig(this.preset() === "custom" ? legacy : this.preset(), this.config());
    });

    readonly variant = computed(() => this.effectiveConfig().variant ?? "full");
    readonly displayLabel = computed(() => this.effectiveConfig().label || this.label());
    readonly editable = computed(() => !this.formDisabled() && !this.effectiveConfig().disabled && !this.effectiveConfig().readonly);
    readonly deferred = computed(() => this.deferUploads() ?? this.effectiveConfig().uploadMode === "deferred");
    readonly currentGame = computed(() => this.effectiveConfig().gameId ?? this.game());
    readonly scope = computed(() => this.effectiveConfig().libraryScope ?? "game");
    readonly acceptedTypes = computed(() => this.effectiveConfig().acceptedFileTypes?.join(",") ?? "image/png,image/jpeg,image/webp,image/gif");
    readonly actualImage = computed(() => this.images().find(image => image.url === this.value()));
    readonly sourceHost = computed(() => { try { return new URL(this.sourceUrl() || this.actualImage()?.details?.sourceUrl || "").hostname; } catch { return ""; } });
    readonly restrictions = computed(() => `PNG, JPEG, WebP, GIF · Max ${this.effectiveConfig().maxFileSizeMB ?? 10} MB`);
    readonly value = model("");
    readonly banner = input(false);    readonly compact = input(false);
    readonly imagePurpose = input<keyof typeof imageRecommendations>();
    readonly preferredImageType = input<ImageCategory>();
    readonly allowedImageTypes = input<ReadonlyArray<ImageCategory>>();
    readonly allowedCategories = computed(() => this.allowedImageTypes() ?? this.config().assetTypes);
    readonly allowOtherAspectRatios = input(true);
    readonly recommendedDimensions = computed(() => {
        const c = this.effectiveConfig();
        return c.recommendedWidth && c.recommendedHeight ? `${c.recommendedWidth} × ${c.recommendedHeight} px · ${this.ratioLabel(c.aspectRatio ?? c.recommendedWidth / c.recommendedHeight)} aspect ratio` : "Flexible dimensions";
    });
    readonly deferUploads = input<boolean>();
    readonly libraryAvailable = input(true);
    readonly pendingFile = model<File | null>(null);
    private readonly pendingContentType = signal("");
    private readonly pendingPreview = signal("");
    private readonly pendingSize = signal<{width:number;height:number} | null>(null);
    readonly previewUrl = computed(() => this.pendingPreview() || storyImageUrl(this.value()));
    readonly iconMenuId = `icon-menu-${crypto.randomUUID()}`;
    readonly iconMenu = viewChild<ElementRef<HTMLElement>>("iconMenu");
    readonly iconDraft = signal("");
    readonly description = model("");
    readonly sourceName = model("");
    readonly sourceUrl = model("");
    readonly positionX = model(50);
    readonly positionY = model(50);
    readonly library = viewChild<ElementRef<HTMLDialogElement>>("library");
    readonly pending = signal<GameImage | null>(null);
    readonly search = signal("");
    readonly query = signal("");
    readonly filter = signal("");
    readonly sort = signal<ImageSort>("name-asc");
    readonly pageSize = 48;
    readonly visibleCount = signal(this.pageSize);
    readonly grid = viewChild<ElementRef<HTMLElement>>("imageGrid");
    readonly previewDialog = viewChild<ElementRef<HTMLDialogElement>>("imagePreview");
    readonly previewImage = signal<GameImage | null>(null);
    readonly categories = computed(() => imageCategories.filter(category => !this.allowedCategories() || this.allowedCategories()!.includes(category.id)));
    readonly preferredCategory = computed<ImageCategory>(() => {
        if (this.preferredImageType()) { return this.preferredImageType()!; }
        if (this.effectiveConfig().assetTypes?.[0]) { return this.effectiveConfig().assetTypes![0]; }
        const purpose = this.imagePurpose();
        return purpose === "fullArt" ? "character" : purpose === "square" ? "headshot" : this.compact() || purpose === "icon" ? "icon" : this.banner() || purpose === "banner" || purpose === "header" || purpose === "characterBanner" ? "banner" : "landscape";
    });

    readonly libraryDescription = computed(() => `Select ${["icon", "image"].includes(IMAGE_CATEGORIES[this.preferredCategory()].singular) ? "an" : "a"} ${IMAGE_CATEGORIES[this.preferredCategory()].singular} · Recommended ${this.recommendedDimensions()}. Other sizes are supported.`);
    readonly validSelection = computed(() => {
        const image = this.pending();
        return !!image && !!storyImageUrl(image.url) && this.images().some(item => item.url === image.url)
            && (!this.allowedCategories() || this.allowedCategories()!.some(type => libraryImageCategories(image).includes(type)))
            && (this.allowOtherAspectRatios() || this.matchesRecommendation(image));
    });

    private searchTimer?: ReturnType<typeof setTimeout>;
    private loadVersion = 0;
    private scrollTop = 0;
    private readonly used: Map<string, number> = new Map();
    private readonly contexts: Map<string, { query: string; filter: string; sort: ImageSort; scroll: number; count: number }> = new Map();
    private contextKey = "";
    readonly dimensions = signal<Record<string, { width: number; height: number }>>({});
    readonly previewMetadata = computed(() => {
        const url = this.previewUrl();
        const stored = this.images().find(image => image.url === this.value());
        const file = this.pendingFile();
        const size = file ? this.pendingSize() : this.dimensions()[url ?? ""] ?? (stored ? this.size(stored) : null);
        const extension = (file?.name ?? this.value()).split(/[?#]/)[0].split(".").at(-1)?.toUpperCase();
        return [
            size?.width && size.height ? `${size.width} × ${size.height}` : "",
            fileSizeLabel(file?.size ?? stored?.fileSize),
            extension && ["PNG", "JPG", "JPEG", "WEBP", "GIF"].includes(extension) ? extension === "WEBP" ? "WebP" : extension === "JPG" ? "JPEG" : extension : "",
        ].filter(Boolean).join(" · ");
    });

    readonly title = signal("");
    readonly category = signal<ImageCategory>("banner");
    readonly tags = signal("");
    readonly savingDetails = signal(false);
    readonly message = signal("");
    readonly friendlyName = friendlyImageName;
    readonly filteredImages = computed(() => this.images().filter((image) => {
        const words = [image.name, this.displayName(image), ...Object.values(image.details ?? {}), this.kind(image)].join(" ").toLowerCase();
        return this.search().trim().toLowerCase()
            .split(/\s+/)
            .every(word => words.includes(word))
            && (!this.filter() || this.kind(image) === this.filter() || libraryImageCategories(image).includes(this.filter() as ImageCategory))
            && (!this.allowedCategories() || this.allowedCategories()!.some(type => libraryImageCategories(image).includes(type)));
    }).sort((a, b) => {
        const name = this.displayName(a).localeCompare(this.displayName(b), globalThis.undefined, { numeric: true, sensitivity: "base" }) || a.url.localeCompare(b.url);
        const date = (image: GameImage) => Date.parse(image.createdAt ?? image.updatedAt ?? "") || 0;
        return this.sort() === "name-desc" ? -name : this.sort() === "newest" ? date(b) - date(a) || name
            : this.sort() === "oldest" ? date(a) - date(b) || name : this.sort() === "recent" ? (this.used.get(b.url) ?? 0) - (this.used.get(a.url) ?? 0) || name : name;
    }));

    readonly visibleImages = computed(() => this.filteredImages().slice(0, this.visibleCount()));
    readonly images = signal<Array<GameImage>>([]);
    readonly open = signal(false);
    readonly loading = signal(false);
    readonly uploading = signal(false);
    readonly error = signal("");
    readonly failedPreview = signal("");
    readonly imageUrl = storyImageUrl;
    canSaveLibraryDetails (): boolean { return this.editable() && !!this.auth.user()?.editor && this.value().startsWith(`/api/games/${this.currentGame()}/images/`); }
    prepareUrlDraft (): void { if (!this.urlOpen()) { this.iconDraft.set(this.value()); } }
    urlToggled (event: Event): void { this.urlOpen.set((event.target as HTMLDetailsElement).open); }
    dragOver (event: DragEvent): void { if (this.editable() && this.effectiveConfig().allowDragDrop) { event.preventDefault(); } }
    iconMenuToggled (event: Event): void { this.iconOpen.set((event as ToggleEvent).newState === "open"); }
    previewFailed (url: string): void { this.failedPreview.set(url); this.previewLoading.set(false); }
    retryPreview (): void { this.failedPreview.set(""); this.previewLoading.set(true); }
    async retryUpload (): Promise<void> { try { await this.commitPendingUpload(); } catch { /* The pending file and actionable error remain visible. */ } }
    constructor () {
        const unregister = this.uploadScope?.register(this);
        this.destroyRef.onDestroy(() => { clearTimeout(this.searchTimer); this.loadVersion++; this.selectionVersion++; unregister?.(); });
        effect(() => {
            const value = this.value();
            if (value !== this.lastFormValue) { this.lastFormValue = value; this.onChange(value || null); }
            this.pendingFile(); this.effectiveConfig(); this.validatorChanged();
        });
        effect(() => {
            const value = this.value(), game = value.match(/^\/api\/games\/([^/]+)\/images\//)?.[1];
            if (game && !this.actualImage()) {
                untracked(() => { this.libraryService.list(game).then((images) => { if (!this.destroyRef.destroyed && this.value() === value) { this.images.set(images); } }).catch(() => globalThis.undefined); });
            }
        });
        effect((onCleanup) => {
            const file = this.pendingFile();
            if (!file) { this.pendingPreview.set(""); return; }
            const url = URL.createObjectURL(file);
            this.pendingPreview.set(url);
            onCleanup(() => URL.revokeObjectURL(url));
        });
    }

    writeValue (value: string | null): void { this.selectionVersion++; this.validatingSelection.set(false); this.previewLoading.set(false); this.warning.set(""); this.pendingFile.set(null); this.lastFormValue = value ?? ""; this.value.set(value ?? ""); this.failedPreview.set(""); }
    registerOnChange (callback: (value: string | null) => void): void { this.onChange = callback; }
    registerOnTouched (callback: () => void): void { this.onTouched = callback; }
    setDisabledState (disabled: boolean): void { this.formDisabled.set(disabled); if (disabled) { this.closeIconMenu(); } }
    registerOnValidatorChange (callback: () => void): void { this.validatorChanged = callback; }
    validate (): ValidationErrors | null { return this.editable() && this.effectiveConfig().required && !this.value() && !this.pendingFile() ? { required: true } : null; }
    ratioLabel (ratio: number): string { return ratio === 1 ? "1:1" : ratio === 3 ? "3:1" : ratio === 5 ? "5:1" : Math.abs(ratio - 16 / 9) < 0.01 ? "16:9" : Math.abs(ratio - 3 / 4) < 0.01 ? "3:4" : Math.abs(ratio - 2 / 3) < 0.01 ? "2:3" : `${ratio.toFixed(2)}:1`; }
    async useUrlDraft (): Promise<void> {
        if (!this.editable() || !this.effectiveConfig().allowUrl) { return; }
        const value = this.iconDraft().trim();
        if (this.variant() === 'inline' && value.length < 16 && !/[/:.]/.test(value)) {
            this.setImageUrl(value); this.urlOpen.set(false); return;
        }
        const error = imageUrlError(value);
        if (error) { this.error.set(error); return; }
        const version = ++this.selectionVersion;
        this.previewLoading.set(true); this.validatingSelection.set(true);
        try {
            const size = value ? await loadImageSize(value) : null;
            if (version !== this.selectionVersion || this.destroyRef.destroyed) { return; }
            const validation = size ? imageSizeMessages(size, this.effectiveConfig()) : { error: "", warning: "" };
            if (validation.error) { this.error.set(validation.error); return; }
            this.previewLoading.set(false); this.validatingSelection.set(false);
            this.warning.set(validation.warning); this.setImageUrl(value);
            if (size) { this.dimensions.update(sizes => ({ ...sizes, [value]: size })); }
            this.urlOpen.set(false);
        } catch (error) { if (version === this.selectionVersion) { this.error.set(error instanceof Error ? error.message : "Image preview unavailable."); } } finally { if (version === this.selectionVersion) { this.previewLoading.set(false); this.validatingSelection.set(false); } }
    }

    dropImage (event: DragEvent): void { event.preventDefault(); if (this.effectiveConfig().allowDragDrop && this.editable() && event.dataTransfer?.files[0]) { this.selectFile(event.dataTransfer.files[0]).catch(() => globalThis.undefined); } }
    expandPreview (): void { if (this.previewUrl()) { this.showPreview({ name: this.currentName(), url: this.previewUrl()!, details: { description: this.description() } }); } }
    previewLoaded (event: Event, url: string): void { this.recordSize(event, url); this.previewLoading.set(false); }
    removeImage (): void {
        if (!this.editable() || this.uploading()) { return; }
        this.selectionVersion++; this.onTouched();
        this.previewLoading.set(false); this.validatingSelection.set(false); this.warning.set('');
        this.pendingFile.set(null);
        this.value.set("");
        this.failedPreview.set("");
        this.error.set("");
    }

    setImageUrl (value: string): void {
        if (!this.editable()) { return; }
        const invalid = imageUrlError(value);
        if (invalid && !(this.variant() === "inline" && value.length < 16 && !(/[/:.]/).test(value))) { this.error.set(invalid); return; }
        this.selectionVersion++; this.onTouched();
        this.previewLoading.set(false); this.validatingSelection.set(false);
        this.pendingFile.set(null);
        this.value.set(value.trim());
        this.failedPreview.set("");
        this.error.set("");
    }

    showIconMenu (event: Event): void {
        if (!this.editable()) { return; }
        this.selectorTrigger = event.currentTarget as HTMLElement;
        this.iconOpen.set(true);
        this.iconDraft.set(this.value());
        const menu = this.iconMenu()?.nativeElement;
        if (!menu) { return; }
        const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect();
        menu.style.left = `${Math.max(8, Math.min(bounds.right - 320, window.innerWidth - 336))}px`;
        menu.style.top = `${Math.max(8, Math.min(bounds.bottom + 8, window.innerHeight - 430))}px`;
        menu.showPopover();
    }

    closeIconMenu (): void { this.iconMenu()?.nativeElement.hidePopover?.(); this.iconOpen.set(false); this.selectorTrigger?.focus(); }
    useIconDraft (): void {
        this.setImageUrl(this.iconDraft());
        this.failedPreview.set("");
        this.closeIconMenu();
    }

    selectImage (image: GameImage): void {
        this.pending.set({ ...image, details: { ...image.details } });
    }

    preventLibrarySubmit (event: Event): void {
        const tag = (event.target as HTMLElement).tagName;
        if (tag !== "BUTTON" && tag !== "SELECT") {
            event.preventDefault();
            clearTimeout(this.searchTimer);
            this.search.set(this.query());
            if (this.validSelection()) { this.useSelected(); }
        }
        event.stopPropagation();
    }

    displayName (image: GameImage): string { return image.details?.title || friendlyImageName(image.name); }
    currentName (): string {
        if (this.pendingFile()) { return this.pendingFile()!.name; }
        const image = this.images().find(item => item.url === this.value());
        return image ? this.displayName(image) : friendlyImageName(this.value().split("/").at(-1)
            ?.split("?")[0] || "Image");
    }

    size (image: GameImage) { return image.width && image.height ? { width: image.width, height: image.height } : this.dimensions()[image.url] ?? image.details; }
    kind (image: GameImage): ImageCategory { return libraryImageCategory(image, this.dimensions()[image.url]); }
    readonly format = imageFormat;
    readonly fileSize = fileSizeLabel;
    readonly aspect = imageAspect;
    categoryName (image: GameImage): string { return IMAGE_CATEGORIES[this.kind(image)].label; }
    dimensionLabel (image: GameImage): string { const size = this.size(image); return size?.width && size.height ? `${size.width} × ${size.height}` : "Dimensions unavailable"; }
    matchesRecommendation (image: GameImage): boolean {
        const size = this.size(image);
        if (!size?.width || !size.height) { return false; }
        const [width, height] = this.recommendedDimensions().match(/\d+/g)?.map(Number) ?? [];
        return !!width && !!height && Math.abs(size.width / size.height - width / height) / (width / height) < 0.08;
    }

    ratioWarning (image: GameImage): boolean {
        if (!this.filter()) { return false; }
        const size = this.size(image);
        const ratio = IMAGE_CATEGORIES[this.filter() as ImageCategory]?.ratio;
        return !!ratio && !!size?.width && !!size.height && Math.abs(size.width / size.height - ratio) / ratio > 0.08;
    }

    cover (image: GameImage): boolean { return !!this.filter() && IMAGE_CATEGORIES[this.filter() as ImageCategory]?.fit === "cover" && !this.ratioWarning(image); }
    matchesBanner (image: GameImage): boolean {
        const size = this.size(image);
        return !!size?.width && !!size.height && Math.abs(size.width / size.height - 3) < 0.15;
    }

    recordSize (event: Event, url: string): void {
        const image = event.target as HTMLImageElement;
        this.dimensions.update(sizes => ({ ...sizes, [url]: { width: image.naturalWidth, height: image.naturalHeight } }));
    }

    cancelLibrary (): void {
        if (this.contextKey) { this.contexts.set(this.contextKey, { query: this.query(), filter: this.filter(), sort: this.sort(), scroll: this.scrollTop, count: this.visibleCount() }); }
        this.closePreview();
        this.loadVersion++;
        this.loading.set(false);
        this.library()?.nativeElement.close?.();
        this.open.set(false);
        this.pending.set(null);
    }

    useSelected (): void {
        const image = this.pending();
        if (!this.editable() || !image || !storyImageUrl(image.url) || (this.allowedCategories() && !this.allowedCategories()!.some(type => libraryImageCategories(image).includes(type))) || (!this.allowOtherAspectRatios() && !this.matchesRecommendation(image))) { return; }
        const size = this.size(image);
        if (size?.width && size.height) {
            const messages = imageSizeMessages({ width: size.width, height: size.height }, this.effectiveConfig());
            if (messages.error) { this.error.set(messages.error); return; }
            this.warning.set(messages.warning);
        }
        this.used.set(image.url, Date.now());
        this.setImageUrl(image.url);
        this.description.set(image.details?.description ?? "");
        this.sourceName.set(image.details?.sourceName ?? "");
        this.sourceUrl.set(image.details?.sourceUrl ?? "");
        this.title.set(this.displayName(image));
        this.category.set(image.details?.category || this.kind(image) || (this.banner() ? "banner" : "landscape"));
        this.tags.set(image.details?.tags ?? "");
        this.positionX.set(50);
        this.positionY.set(50);
        this.failedPreview.set("");
        this.cancelLibrary();
    }

    async saveDetails (): Promise<void> {
        if (!this.canSaveLibraryDetails()) { return; }
        if (!this.value().startsWith(`/api/games/${this.currentGame()}/images/`)) { return; }
        this.savingDetails.set(true);
        this.error.set("");
        this.message.set("");
        try {
            const details = {
                title: this.title().trim() || this.currentName(),
                category: this.category(),
                tags: this.tags().trim(),
                description: this.description().trim(),
                sourceName: this.sourceName().trim(),
                sourceUrl: this.sourceUrl().trim(),
                ...this.dimensions()[this.value()]
            };
            const response = await this.auth.request(this.value(), { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(details) });
            const result = await response.json() as GameImage & { error?: string };
            if (!response.ok) { throw new Error(result.error || "Could not save library details."); }
            this.images.update(images => [...images.filter(image => image.url !== result.url), result]);
            this.libraryService.invalidate(this.currentGame());
            this.message.set("Image details saved to the game library.");
        } catch (error) { this.error.set(error instanceof Error ? error.message : "Could not save library details."); } finally { this.savingDetails.set(false); }
    }

    queueSearch (value: string): void {
        this.query.set(value);
        clearTimeout(this.searchTimer);
        this.searchTimer = setTimeout(() => { this.search.set(value); this.resetGrid(); }, 180);
    }

    setFilter (value: string): void { this.filter.set(value); this.resetGrid(); }
    setSort (value: ImageSort): void { this.sort.set(value); this.resetGrid(); }
    resetGrid (): void { this.visibleCount.set(this.pageSize); this.scrollTop = 0; if (this.grid()) { this.grid()!.nativeElement.parentElement!.scrollTop = 0; } }
    gridScroll (event: Event): void { this.scrollTop = (event.target as HTMLElement).scrollTop; }
    gridKey (event: KeyboardEvent, index: number): void {
        if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) { return; }
        const grid = this.grid()?.nativeElement;
        if (!grid) { return; }
        const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
        const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns };
        const next = Math.max(0, Math.min(this.visibleImages().length - 1, event.key === "Home" ? 0 : event.key === "End" ? this.visibleImages().length - 1 : index + steps[event.key]));
        event.preventDefault();
        this.selectImage(this.visibleImages()[next]);
        grid.querySelectorAll<HTMLButtonElement>(".image-select")[next]?.focus();
    }

    showPreview (image: GameImage): void { this.previewImage.set(image); this.previewDialog()?.nativeElement.showModal?.(); }
    closePreview (): void { this.previewDialog()?.nativeElement.close?.(); this.previewImage.set(null); }
    async browse (refresh = false): Promise<void> {
        if (!this.libraryAvailable() || !this.editable() || !this.effectiveConfig().allowBrowse) { return; }
        const version = ++this.loadVersion;
        clearTimeout(this.searchTimer);
        this.closeIconMenu();
        this.open.set(true);
        this.pending.set(null);
        this.images.set([]);
        this.contextKey = `${this.currentGame()}/${this.imagePurpose() ?? this.preferredCategory()}/${this.label()}`;
        const context = this.contexts.get(this.contextKey);
        this.query.set(context?.query ?? "");
        this.search.set(context?.query ?? "");
        this.filter.set(context?.filter ?? this.preferredCategory());
        this.sort.set(context?.sort ?? "name-asc");
        this.visibleCount.set(context?.count ?? this.pageSize);
        this.scrollTop = context?.scroll ?? 0;
        this.library()?.nativeElement.showModal?.();
        this.loading.set(true);
        this.error.set("");
        try {
            const images = this.scope() === "global" ? await this.libraryService.listGlobal(refresh) : await this.libraryService.list(this.currentGame(), refresh);
            if (version !== this.loadVersion || this.destroyRef.destroyed) { return; }
            this.images.set(images);
            const selected = images.find(image => image.url === this.value());
            if (selected) { this.selectImage(selected); }
            setTimeout(() => { if (this.grid() && version === this.loadVersion) { this.grid()!.nativeElement.parentElement!.scrollTop = this.scrollTop; } }, 0);
        } catch (error) {
            if (version === this.loadVersion) { this.error.set(error instanceof Error ? error.message : "Could not load images."); }
        } finally {
            if (version === this.loadVersion) { this.loading.set(false); }
        }
    }

    async upload (event: Event): Promise<void> {
        const input = event.target as HTMLInputElement, file = input.files?.[0]; input.value = "";
        if (file) { await this.selectFile(file); }
    }

    async selectFile (file: File): Promise<void> {
        if (!this.editable() || this.uploading() || !this.effectiveConfig().allowUpload) { return; }
        this.error.set("");
        const error = imageFileError(file, this.effectiveConfig());
        if (error) { this.error.set(error); return; }
        const version = ++this.selectionVersion;
        this.previewLoading.set(true);
        this.validatingSelection.set(true);
        try {
            const size = await decodeImageFile(file);
            if (version !== this.selectionVersion || this.destroyRef.destroyed) { return; }
            const messages = imageSizeMessages(size, this.effectiveConfig());
            if (messages.error) { this.error.set(messages.error); return; }
            this.warning.set(messages.warning);
            this.validatingSelection.set(false);
            this.pendingSize.set(size);
            this.pendingContentType.set(imageFileType(file)); this.pendingFile.set(file);
            this.onChange(this.value() || null); this.onTouched(); this.validatorChanged();
            this.failedPreview.set("");
            this.previewLoading.set(false);
            if (!this.deferred()) { await this.commitPendingUpload(); }
            this.closeIconMenu();
        } catch (error) { if (version === this.selectionVersion) { this.error.set(error instanceof Error ? error.message : "Choose a valid image file."); } } finally { if (version === this.selectionVersion) { this.previewLoading.set(false); this.validatingSelection.set(false); } }
    }

    async commitPendingUpload (): Promise<string> {
        const file = this.pendingFile();
        if (this.validatingSelection()) { throw new Error("Wait for image validation to finish before saving."); }
        if (this.validate()) { throw new Error(`${this.displayLabel()} is required.`); }
        if (!file) { return this.value(); }
        if (!this.currentGame()) { throw new Error("Choose a game before uploading an image."); }
        if (!this.editable()) { throw new Error("Image selection is disabled."); }
        this.error.set("");
        this.uploading.set(true);
        try { return await this.persistFile(file, this.pendingContentType() || imageFileType(file)); } catch (error) {
            this.error.set(error instanceof Error ? error.message : "Could not upload image. Please try again.");
            throw error;
        } finally { this.uploading.set(false); }
    }

    private async persistFile (file: File, contentType: string): Promise<string> {
        const response = await this.auth.request(`/api/games/${this.currentGame()}/images?name=${encodeURIComponent(file.name)}&category=${this.preferredCategory()}`, {
            method: "POST",
            headers: { "Content-Type": contentType },
            body: file,
        });
        const result = await response.json() as GameImage & { error?: string };
        if (!response.ok) { throw new Error(result.error || "Could not upload image."); }
        if (typeof result.url !== "string" || !result.url.startsWith(`/api/games/${this.currentGame()}/images/`) || !storyImageUrl(result.url)) { throw new Error("Invalid image upload response."); }
        this.value.set(result.url);
        this.pendingFile.set(null);
        this.title.set(friendlyImageName(file.name));
        this.category.set(this.preferredCategory());
        this.description.set("");
        this.sourceName.set("");
        this.sourceUrl.set("");
        this.tags.set("");
        this.positionX.set(50);
        this.positionY.set(50);
        this.images.update(images => [...images, result]);
        this.libraryService.invalidate(this.currentGame());
        this.failedPreview.set("");
        this.closeIconMenu();
        if (this.open()) { await this.browse(); }
        return result.url;
    }
}

# Shared image selector

`ImageSelector` (`gg-image-selector`) is the common image control for game settings,
story templates, characters, inventory, achievements and personal collections.
The existing image browser, image API and stored URL references are reused.
No database migration is required.

## Modes and presets

| Mode | Use | Preview |
| --- | --- | --- |
| Full | Banners and header backgrounds | Full width, recommended ratio |
| Compact | Headshots and small landscape images | Small preview beside actions |
| Inline | Attribute, faction, material and category icons | 44px trigger with an anchored popover |
| Artwork | Character illustrations and supporting art | Entire image contained beside actions |

Presets and default dimensions live in
`projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts`.
`config` overrides individual preset properties without changing the preset.
Recommendations warn about different sizes; only `enforceDimensions` or
`enforceAspectRatio` make them mandatory. Artwork preserves its proportions.

```html
<gg-image-selector
    preset="story-banner"
    [game]="gameId"
    label="Header Background"
    [(ngModel)]="imageUrl"
    [config]="{recommendedWidth:1200,recommendedHeight:240,aspectRatio:5}"
/>
```

The control also supports `[formControl]`, `formControlName`, and the existing
`[value]` / `(valueChange)` bindings. Its form value is a persistent URL string
(or `null` for an empty Angular form control). Pending files and object URLs are
frontend-only state; never include them in a database payload.

## Parent saves and uploads

Uploads are deferred by default. Choosing a file validates and decodes it, then
creates a temporary preview. Provide `ImageUploadScope` on the owning editor and
await its `commit()` **after validating the form, before constructing/saving the
final payload**. Selectors register/unregister automatically as editors open and
close. A failed upload rejects the save and retains the file for retry.

```ts
@Component({providers:[ImageUploadScope] /* ... */})
export class Editor {
    readonly images = inject(ImageUploadScope);
    async save(): Promise<void> {
        // Validate the draft first.
        await this.images.commit();
        // Save the draft with the returned persistent image references.
    }
}
```

Game creation creates the owning game first, then explicitly commits its icon
and banner selectors. New uploads require a game ID and the existing server
permissions. Set `config.uploadMode` to `immediate` only for a save flow that
intentionally creates an asset immediately. Files already uploaded remain library
assets if a later parent save fails or is cancelled; removing a selection only
clears its association and never deletes the asset.

PNG, JPEG, WebP and GIF are supported, with a default 10 MB limit. Empty files,
unsupported formats and images that cannot be decoded retain the previous
selection. Selecting a URL validates its scheme and preview before committing it.
Failed stored-image previews retain their references and offer a retry.
Object URLs are revoked on replacement, reset and component destruction.

## Libraries and metadata

Game-scoped browsing is the default. `config.libraryScope: 'global'` aggregates
the existing libraries of accessible games; assets retain their original owner.
It does not create a separate global storage system.

Image Details and Use Image URL start collapsed. Selecting a library image copies
its attribution into any bound instance fields. Reading metadata never writes it.
Editors may explicitly choose **Save Details to Library**, which updates shared
metadata immediately and independently of the parent form. Other users receive
read-only shared metadata. Existing form fields that do not bind attribution keep
only their URL reference.

`disabled` and `readonly` remove editing actions; native popovers/dialogs support
Escape, focus restoration and display above scrolling editor panels. Colors use
the application theme tokens, including light mode. Compact layouts stack on
narrow screens.

## Compatibility and tests

Older `compact`, `banner`, `imagePurpose`, `deferUploads` and metadata bindings
remain accepted while callers migrate to explicit presets/configuration.
Content-group SVG icon presets remain a preset dropdown; they are not uploaded
image assets. Existing custom image references continue to render.

Component, form, validation and upload-scope tests run with `npm run ui:test --
--watch=false`. `npm run ui:e2e` additionally exercises real authenticated image
uploads, parent saves, library selection, cancellation and mobile layouts against
an isolated test database.

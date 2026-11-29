# Story guide navigation

Story Navigation follows the guide's saved subsection order. Patch Overview and Main Story templates form the top level. Each subsequent non-divider subsection appears beneath the preceding top-level entry, in the same order as the guide. Character/story quests remain secondary items. Content before the first top-level entry stays visible as secondary items without an artificial chapter heading.

Chapter titles navigate to the section and expand its children. The chevron expands or collapses without navigating. Chapters initially start collapsed, and opening one closes the previous chapter. A minus button beside Story Navigation appears only while a chapter is expanded and closes that chapter. There is no Expand all action. Keyboard focus is visible, and the active section has `aria-current="location"`.

Children slide and fade during expansion and collapse, with a matching rotating chevron. Collapsed content is inert and hidden from assistive technology immediately, so its links cannot receive keyboard focus during the closing animation. Reduced-motion preferences disable transitions. Content that precedes the first chapter remains visible without a synthetic accordion heading.

Content-type icons precede actual titles at every depth: blue patch overviews, cyan main quests, teal character/story quests, green world quests, pink character information, purple lore and orange events. Unselected rows use neutral surfaces; only the selected row uses the game's highlight color. A collapsed parent represents its selected hidden child. The title and chevron share one row background, while retaining separate navigation and expansion actions.

The vertical connector communicates guide order. Scrolling continues to select the section nearest the center of the visible content area below the sticky header. Dividers remain absent from navigation. Global guide search still searches all navigation categories for the current game; the previous separate Browse Content directory is no longer displayed here.

This redesign changes presentation only. It does not reorder, migrate or delete saved story content or completion data.

## Optional group completion and alternate routes

In the shared content-group editor, **Track group header completion** is off by default. Existing groups, rows and completion keys retain their original behavior. This applies to the existing story-guide templates; it does not introduce a new template or change the separate achievements editor.

Enabling tracking adds a stable `headerTask` row identity with optional subtype, link, patch, Markdown notes and requirements. The group title remains the displayed task name. Completion stays in the account's existing `storyRowCompletion` map, including cycle-specific keys for recurring templates; it never enters shared catalog data. Header-only groups are supported.

- **Manual completion** adds one independent task. Checking it never checks child rows.
- **Any required row** derives the header from any completed required row or required alternative.
- **All required rows** requires every required row plus any one required alternative, when alternatives exist.

Automatic headers are calculated, have a read-only checkbox and do not add another item to completion totals. With no required rows or alternatives, an automatic header remains incomplete.

When tracking is enabled, rows can retain **Default (existing behavior)** or explicitly use Required, Required alternative, Optional or Untracked. All required alternatives within one group form one choice; separate branch decisions should use separate groups. Optional rows remain individually trackable and count toward total completion, but do not block progression. Untracked rows have no completion checkbox or contribution to totals. Activity subtypes remain descriptive and independent of these roles.

One completed alternative out of two produces 100% progression and 50% total completion internally. The reading view shows its normal completion count and a compact alternative-route hint, without a separate progression summary row. Overall guide/dashboard item counts continue to show total completion; a section's completed state uses progression. Required alternatives are not automatically checked or cleared when another route is completed. Subtype and progression-role badges sit alongside the objective title and wrap on smaller screens.

Groups without child content render only their header, without an empty panel or collapse arrow. Trackable headers retain their completion count and percentage. Header metadata remains available in the editor. Group icons use a standard preset dropdown with a preview of the selected icon. Presets are stored as stable `preset:` keys in the existing `icon` field. Previously saved custom image URLs and symbols remain supported and are not replaced unless an editor chooses a preset or Default.

### Named routes within a group

**Organize objectives into routes** is an optional group setting, off by default. Enable it, add named routes, and use each objective's **Route** dropdown to assign it to a path or leave it shared. Routes can be renamed, reordered or removed; removing a route returns its objectives to the ordinary group layout. All edits save with the parent section dialog.

Each route appears as a separate collapsible block with a Route A/B label, title and completion count. An optional **Route Title Link** opens an HTTP/HTTPS guide in a new tab using the same styling and link protections as group titles; the separate arrow controls collapse. Existing routes retain their calculated, read-only checkbox until an editor enables **Track route header completion**.

Route header tracking uses the same options as group headers: Manual completion, Any required row, or All required rows, plus subtype, patch, Markdown notes and requirements. Manual mode creates one stable, independent task and never changes child checkboxes. Any mode accepts one required row or alternative; All mode requires all required rows and one required alternative, if present. Automatic headers do not count as extra tasks. Empty/optional-only automatic routes remain incomplete; manual header-only routes show `0 / 1` or `1 / 1`.

Route header completion uses the account's existing row-completion map, including cycle keys. Turning route header tracking off restores the original derived rule (all required/alternative route objectives) while retaining its task metadata and history. Disabling routes or group tracking also deactivates manual route tasks without deleting history. Optional objectives remain independently trackable and affect total completion. Existing objectives are never duplicated or renamed by this setting.

For automatic group headers, finish one route using its configured completion rule and every shared required objective outside the routes. This route rule takes precedence over the older Any/All required-row setting while routes are enabled. Routes without header tracking continue treating required-alternative rows as required steps. Manual group headers remain independent. Completing other routes remains possible and contributes to total completion; automatic route/group headers are not extra items.

Turn routes off to restore the flat row presentation and previous progression rules without deleting assignments or completion history. Turning header tracking off also disables route behavior. Route configuration survives template conversion. No existing groups are automatically converted or database records rewritten.

### Shared template presentation and thumbnails

Lore content uses the shared collapsible group cards and completion controls. All templates share content-row source badges for wikis, videos, guide sites, communities and other destinations. Header links remain unchanged. See [the source inventory and display rules](story-content-sources.md).

Supported YouTube watch, short-link, Shorts, live and embed URLs display a thumbnail automatically. This uses the video's public thumbnail URL without an API key; it does not import video metadata or duration. Unavailable images show a fixed-size fallback and do not affect completion tracking.

To add a wiki/book image, expand the content row in any template's section editor and open **Optional thumbnail image**. Use the standard game image picker to browse or upload an image. The selected URL saves in the existing `thumbnailUrl` field with the parent section. An explicit image also overrides an automatic YouTube thumbnail; clearing it restores automatic selection for supported video links. Wiki rows without an image remain ordinary text rows. Thumbnails are shared across all templates, including character media; quest and end-game objectives remain text rows unless they have a supported video link or an explicit thumbnail. No catalog migration or bulk rewrite is required.

The shared content list selects compact (52px minimum), detailed (72px minimum), or media (88px minimum) density from the row's actual content. These are minimum heights: wrapping, expanded notes and long requirements grow naturally. Videos use 16:9 previews without stretching; wiki covers use contain. Optional columns collapse when absent, while source/patch positions align within groups. Tags share one muted, wrapping line beneath the title. Existing requirements and notes keep their data and expand/collapse behavior.

Group headers use a shared 60px minimum height, 12px corner radius, 24px group spacing, category-tinted surface and left accent border. Category accents come from the template; game branding remains separate. Completion counters remain inline and aligned with their collapse button. Completed content stays readable. Story checkboxes are 20px; partially completed calculated group headers use an indeterminate state, while manual headers remain independent. The UI does not infer new locks from undocumented requirements or change completion calculations. Existing missing-cycle restrictions remain enforced.

World-quest group names that exactly repeat their section title display their classification (for example Area Exploration) instead. Saved titles, links, IDs, editor fields and navigation are preserved. Nonmatching group names and trackable header task names remain unchanged. Patch/Main Story landscape banners, compact World Quest banners, character illustrations and optional end-game artwork retain their respective layouts.

### Backing out

Turn **Track group header completion** off and save the parent dialog to restore the original group behavior, including the original row-counting rules. Header metadata, roles and private completion history are retained and become active again if tracking is re-enabled. Changing row order does not change identities. Cancel discards local editor changes through the existing parent-dialog flow.

No database migration or bulk update is required, and no existing content is rewritten on deployment. To undo a saved configuration, use the per-group switch rather than deleting groups or rows. If reverting application code to a release predating these optional fields, first back up the catalog and account progress; that older release's strict validators do not understand the new fields.

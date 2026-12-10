# Application rebuild — Story first

Working baseline: 2026-12-08 (America/New_York). Checkout: `dev` at `27ac420e9e39`.

Tasks: **84**; completed: **0**. Filename census: **10532** existing files outside every node_modules directory.

This is a new implementation plan, not a request to delete the current application. Existing refactoring masters and their completed work remain intact. Rebuild completion must be demonstrated; previous refactoring checkmarks are not automatic rebuild sign-off.

## How to execute

- Start with ST0, STR and STE: deliver Story reading, editing and personal completion as the first complete vertical slice.
- Build only the minimal game/auth/storage/UI foundation needed by Story first. Expand that infrastructure in FND after Story parity.
- Keep existing IDs, content, images, source checkpoints and personal history. Use versioned migrations, backups, dry runs and tested rollback.
- Use one temporary opt-in replacement path. Avoid maintaining two permanent applications or broad dual writes.
- Keep work in small reviewable PRs. Re-run relevant gates as each slice lands; do not postpone build and security checks until OPS.
- Treat the current checkout and local branch history as the accepted baseline. This plan does not authorize merges, branch resets, data deletion or deployment.
- MongoDB on the NAS is the only already-deployed component. Application/parser deployment is still planned; no staging environment or internet exposure is assumed.

## Target organization

| Layer | Target responsibility |
| --- | --- |
| projects/lib/types/<domain>, enums, constants | Canonical declarations, DTOs and configuration contracts; no framework or application imports |
| projects/common/<domain> | Pure validation, selectors, calculations, source-independent normalization and domain behavior |
| projects/guides-app/src/app/features/<domain> | Readers, editors, routes and feature stores; remove gacha folder naming as each feature moves |
| guides-app/core and shared | Authentication/API clients, shell, standard controls, themes and image selection |
| middleware/modules/<domain> | HTTP validation, permissions, services and repositories; storage mapping stays outside UI contracts |
| data-parser | Fetch/capture, extraction, normalization, comparison and import as distinct steps |

Proposed paths are targets, not claims that these folders already exist. Preserve explicit module boundaries; do not replace feature contracts with one giant generic workspace record.

Each phase names proposed replacement entry points below. Consolidate or adjust them during design review rather than creating empty scaffolding. Existing files and cross-domain consumers remain the reference for behavior.

## File references and coverage

- [Individual maintained files and assets](rebuild/source-files.md) lists exact paths, an owner phase and a disposition for each file.
- [All existing file paths](rebuild/all-files.csv) also accounts for ignored captures, build output, backups, local secrets and Git metadata. Those paths are lifecycle references, not files to rewrite.
- The census reads names only. It does not read secrets, databases, backup contents or Git object payloads. Symlinks are recorded without following external targets. Read failures abort generation.
- An owner phase is a review obligation, not proof a file needs an edit. Shared consumers must be checked again when dependent contracts change.
- New files are not yet in the census. Record their intended destination in task evidence and regenerate after adding them.

| File class | Count |
| --- | ---: |
| asset | 1294 |
| configuration-or-reference | 53 |
| git-metadata | 5943 |
| local-secret | 1 |
| maintained | 605 |
| recovery-or-database | 192 |
| runtime-output | 2444 |

## Delivery order

| Phase | Depends on | Tasks |
| --- | --- | ---: |
| [ST0: Story: baseline, contracts and a runnable foundation](#phase-st0) | Start here | 5 |
| [STR: Story: reader, navigation and all content templates](#phase-str) | ST0 | 5 |
| [STE: Story: editors, personal progress and reversible cutover](#phase-ste) | STR | 5 |
| [FND: Shared architecture, authentication, UI controls and images](#phase-fnd) | STE | 5 |
| [RLS: Release management and changelog lifecycle](#phase-rls) | FND | 8 |
| [GAM: Games, library navigation and game configuration](#phase-gam) | RLS | 4 |
| [EVT: Events, scheduling and calendars](#phase-evt) | GAM | 5 |
| [PAR: Parser platform, source adapters and synchronization](#phase-par) | EVT | 6 |
| [ACH: Achievements and collectibles](#phase-ach) | PAR | 4 |
| [INV: Inventory, materials, weapons and equipment services](#phase-inv) | ACH | 4 |
| [CHR: Characters, game rules and personal progression](#phase-chr) | INV | 4 |
| [TEAM: Teams and gameplay constraints](#phase-team) | CHR | 3 |
| [FARM: Plans, farming and remaining progression features](#phase-farm) | TEAM | 4 |
| [DASH: Global and game dashboards](#phase-dash) | FARM | 3 |
| [REV: Editor content review, discovery and deltas](#phase-rev) | DASH | 4 |
| [ACC: Accounts, settings, backups and cross-cutting behavior](#phase-acc) | REV | 3 |
| [OPS: Build system, CI, packaging and deployment operations](#phase-ops) | ACC | 8 |
| [CUT: Full application cutover, retirement and maintenance](#phase-cut) | OPS | 4 |

## Acceptance matrix

- Story: every template, group/route policy, requirement, hash link, ordering operation and personal resume case.
- Games: dynamic registrations, feature visibility, pins/favorites/visits and supported routes.
- Events: current occurrences, daily/reset boundaries, stable balanced assignments and linked weekly completion.
- Parsers: each configured source, offline replay, failure checkpoints, idempotency, reviewed exclusions and icon/source persistence.
- Shared catalogs: achievements, collectibles, materials, equipment and characters retain IDs and authored overrides.
- Personal state: ownership, quantities, goals, teams and completion never leak into shared definitions or another account.
- UI: both themes, configured game colors, mobile/zoom, keyboard access, reduced motion and large catalogs.
- Operations: clean checkout, emitted server/parser artifacts, container startup, CI checks, migration, backup restore and rollback.

## Build and tooling priorities

Current CI has lint/test/UI-build jobs, workflow validation, dependency review and a separate browser-integration workflow. Keep those protections. The root scripts type-check middleware/parser code but do not currently expose dedicated production build commands for both runtimes.

- Early Story work: make its focused build/test loop reproducible and retain all existing gates.
- FND: enforce domain imports, centralize API/error handling, and stop coupling browser feature stores through whole-workspace updates.
- PAR: use deterministic captures/replay, structured run reports, source checkpoints and supported browser/container combinations.
- OPS: add explicit middleware/parser build outputs and clean-image smoke tests; verify runtime aliases and copied dependencies.
- OPS: integrate ../eslint-config-personal through a pinned distributable dependency; keep local boundary rules and Vitest/Node adapters.
- OPS: prove hosted rules, required status names, review and auto-merge settings instead of assuming the YAML has configured them.
- CUT: remove obsolete implementations and temporary compatibility only after migration and dormant-progress recovery are proven.

External lint input files (outside the repository census):

- [../eslint-config-personal/package.json](../../../eslint-config-personal/package.json)
- [../eslint-config-personal/README.md](../../../eslint-config-personal/README.md)
- [../eslint-config-personal/eslint/eslint-config-root.mjs](../../../eslint-config-personal/eslint/eslint-config-root.mjs)
- [../eslint-config-personal/eslint/rules-root.mjs](../../../eslint-config-personal/eslint/rules-root.mjs)
- [../eslint-config-personal/eslint/eslint-config-angular.mjs](../../../eslint-config-personal/eslint/eslint-config-angular.mjs)
- [../eslint-config-personal/eslint/rules-angular.mjs](../../../eslint-config-personal/eslint/rules-angular.mjs)
- [../eslint-config-personal/eslint/eslint-config-angular-template.mjs](../../../eslint-config-personal/eslint/eslint-config-angular-template.mjs)
- [../eslint-config-personal/eslint/rules-angular-template.mjs](../../../eslint-config-personal/eslint/rules-angular-template.mjs)
- [../eslint-config-personal/eslint/eslint-config-jest.mjs](../../../eslint-config-personal/eslint/eslint-config-jest.mjs)
- [../eslint-config-personal/eslint/rules-jest.mjs](../../../eslint-config-personal/eslint/rules-jest.mjs)

## Regeneration and evidence

`node docs/work-plans/rebuild/generate.mjs`

`node docs/work-plans/rebuild/generate.mjs --check`

`node --test docs/work-plans/rebuild/generate.test.mjs`

- Edit task definitions in [definition.mjs](rebuild/definition.mjs). Keep IDs stable and append new IDs.
- Mark completion in this master with `- [x]`. Add evidence inside the matching notes markers.
- Regeneration preserves completion, notes and retired task state in [progress.json](rebuild/progress.json). Removing a task does not erase its evidence.
- Use `--date YYYY-MM-DD` to select the reporting date. Refresh after adding files or changing the checkout.
- These files are a separate rebuild queue. They do not change the existing 250-task Todoist batch.

<a id="phase-st0"></a>
## ST0 — Story: baseline, contracts and a runnable foundation

Dependencies: none. [Exact existing files](rebuild/source-files.md#files-st0).

Exit gate: Story contracts and a runnable read-only slice exist before rebuilding the rest of the application.

Proposed replacement entry points (new or relocated):

- `projects/lib/types/story/story-document.type.ts`
- `projects/lib/types/story/content-group.type.ts`
- `projects/common/story/story-validation.ts`
- `projects/common/story/group-progress.ts`

- [ ] **[RB-ST0-001] Record the current Story behavior and recovery baseline**
  - Snapshot representative guides from every template into sanitized test fixtures.
  - Record item IDs, ordering, group and route completion, requirements, references and preserved fields.
  - Create and verify database and uploaded-artwork backups before any migration.
  - Done when: Fixture cases reproduce the current reader, editor and completion behavior; a restore rehearsal succeeds.
  - File scope: [ST0 individual file list](rebuild/source-files.md#files-st0); record exact edits and new paths in evidence.

<!-- notes:RB-ST0-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-ST0-001 -->

- [ ] **[RB-ST0-002] Create an isolated replacement Story slice**
  - Branch from the accepted current checkout; do not reset or reconcile existing branches as a prerequisite.
  - Add an opt-in route or configuration switch for the replacement reader.
  - Reuse minimal existing authentication, game lookup, image serving and shared controls until their dedicated rebuild phases.
  - Done when: The old application still works and the replacement Story route runs against fixtures without modifying the live catalog.
  - File scope: [ST0 individual file list](rebuild/source-files.md#files-st0); record exact edits and new paths in evidence.

<!-- notes:RB-ST0-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-ST0-002 -->

- [ ] **[RB-ST0-003] Define canonical Story contracts**
  - Separate navigation groups, sections, content groups, routes, objectives and external references.
  - Retain stable identities and explicit completion policies; array order is the canonical authored order.
  - Replace Story unknown[] boundaries with validated DTOs and place Story declarations under a domain folder in projects/lib/types.
  - Done when: Every Story fixture validates; serialization round-trips without losing fields or changing IDs.
  - File scope: [ST0 individual file list](rebuild/source-files.md#files-st0); record exact edits and new paths in evidence.

<!-- notes:RB-ST0-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-ST0-003 -->

- [ ] **[RB-ST0-004] Rebuild pure Story services before UI orchestration**
  - Extract selectors, navigation grouping, requirement resolution and completion calculations from components.
  - Define manual, any-required and all-required completion for groups and routes.
  - Keep optional/untracked roles, empty header-only groups and requirement links explicit.
  - Done when: Domain tests cover branches, empty groups, optional items, references and completion totals without Angular or MongoDB.
  - File scope: [ST0 individual file list](rebuild/source-files.md#files-st0); record exact edits and new paths in evidence.

<!-- notes:RB-ST0-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-ST0-004 -->

- [ ] **[RB-ST0-005] Establish the Story build and test loop**
  - Keep the existing strict TypeScript, Angular template, lint and unit-test gates running.
  - Add a focused Story contract/domain test command and deterministic fixtures.
  - Record reproducible install/build commands and required environment names without copying secrets.
  - Done when: A fresh checkout can install and run the Story slice and its checks from documented commands.
  - File scope: [ST0 individual file list](rebuild/source-files.md#files-st0); record exact edits and new paths in evidence.

<!-- notes:RB-ST0-005 -->
_Add evidence or decisions here._
<!-- /notes:RB-ST0-005 -->

<a id="phase-str"></a>
## STR — Story: reader, navigation and all content templates

Dependencies: ST0. [Exact existing files](rebuild/source-files.md#files-str).

Exit gate: All current Story presentations can be read through the replacement renderer without a destructive data conversion.

Proposed replacement entry points (new or relocated):

- `projects/guides-app/src/app/features/story-guide/story-guide.routes.ts`
- `projects/guides-app/src/app/features/story-guide/components/content-group/content-group.ts`
- `projects/guides-app/src/app/features/story-guide/components/story-navigation/story-navigation.ts`

- [ ] **[RB-STR-001] Build one content-group renderer**
  - Use one row layout for status, optional media, title/tags, requirements, source and patch.
  - Share group/route headers, progress summaries and empty-state rules.
  - Keep header-only completion groups compact and align totals with expandable groups.
  - Done when: A single visual contract covers all templates in both themes and at mobile widths.
  - File scope: [STR individual file list](rebuild/source-files.md#files-str); record exact edits and new paths in evidence.

<!-- notes:RB-STR-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-STR-001 -->

- [ ] **[RB-STR-002] Rebuild Patch and primary mission templates**
  - Separate template-specific banner metadata from shared content groups.
  - Retain title links, release information, patch badges and image attribution.
  - Keep internal group completion and remove redundant template summaries.
  - Done when: Patch and main-mission fixtures render correctly with preserved tracking IDs and links.
  - File scope: [STR individual file list](rebuild/source-files.md#files-str); record exact edits and new paths in evidence.

<!-- notes:RB-STR-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-STR-002 -->

- [ ] **[RB-STR-003] Rebuild world quests and character-story missions**
  - Support area exploration, quest chains and collection checklists.
  - Render requirements only when populated; keep notes collapsible and subtypes consistent.
  - Resolve linked main quests and individual objectives by stable reference.
  - Done when: Requirement links and branch completion behave consistently with the domain tests.
  - File scope: [STR individual file list](rebuild/source-files.md#files-str); record exact edits and new paths in evidence.

<!-- notes:RB-STR-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-STR-003 -->

- [ ] **[RB-STR-004] Rebuild remaining Story presentations**
  - Implement character references, lore/media, events, end-game activities and unnamed dividers.
  - Use canonical shared character/event references instead of duplicating their definitions.
  - Keep end-game artwork separate from event availability; retain source badges and optional thumbnails.
  - Done when: Every existing template has a replacement, including header background and side-art combinations.
  - File scope: [STR individual file list](rebuild/source-files.md#files-str); record exact edits and new paths in evidence.

<!-- notes:RB-STR-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-STR-004 -->

- [ ] **[RB-STR-005] Rebuild chronological navigation and search**
  - Use patch overviews and primary missions as top-level anchors.
  - Keep other titles in page order beneath the preceding anchor; handle content before the first anchor explicitly.
  - Support real hash links, browser history, one expanded section, center-based scroll tracking and keyboard access.
  - Done when: Search, back/forward, open-in-new-tab, direct links and scrolling identify the same content.
  - File scope: [STR individual file list](rebuild/source-files.md#files-str); record exact edits and new paths in evidence.

<!-- notes:RB-STR-005 -->
_Add evidence or decisions here._
<!-- /notes:RB-STR-005 -->

<a id="phase-ste"></a>
## STE — Story: editors, personal progress and reversible cutover

Dependencies: STR. [Exact existing files](rebuild/source-files.md#files-ste).

Exit gate: Story reading, editing and personal tracking run end-to-end; the previous path remains recoverable until sign-off.

Proposed replacement entry points (new or relocated):

- `projects/guides-app/src/app/features/story-guide/editor/story-editor.ts`
- `projects/middleware/src/modules/story/story.routes.ts`
- `projects/middleware/src/modules/story/story.service.ts`
- `projects/middleware/scripts/migrations/story-rebuild-migration.ts`

- [ ] **[RB-STE-001] Separate authoring drafts from persisted models**
  - Rebuild the Overview / Template Details / Content Groups editor with local drafts.
  - Validate field-level errors, conditional fields and duplicate submission states.
  - Preserve unknown retained data until an editor explicitly removes it; new sections must not show conversion warnings.
  - Done when: Cancel, template changes and failed saves do not discard or silently persist authored content.
  - File scope: [STE individual file list](rebuild/source-files.md#files-ste); record exact edits and new paths in evidence.

<!-- notes:RB-STE-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-STE-001 -->

- [ ] **[RB-STE-002] Rebuild ordering and group/route editing**
  - Support pointer handles and keyboard ordering for sections, groups, routes and rows.
  - Maintain array order and IDs when moving between valid containers.
  - Center/focus the moved element after save without remounting unrelated components.
  - Done when: Ordering survives refresh, conflict recovery and a keyboard-only workflow.
  - File scope: [STE individual file list](rebuild/source-files.md#files-ste); record exact edits and new paths in evidence.

<!-- notes:RB-STE-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-STE-002 -->

- [ ] **[RB-STE-003] Rebuild personal completion and resume state**
  - Keep completion and last-played timestamps in account/guest state, never shared definitions.
  - Persist stable objective identities and current route/header policies.
  - Preserve unrelated component instances during optimistic updates and reconcile failed writes.
  - Done when: Two accounts stay isolated; guest/account restoration, header completion and refresh persistence pass integration tests.
  - File scope: [STE individual file list](rebuild/source-files.md#files-ste); record exact edits and new paths in evidence.

<!-- notes:RB-STE-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-STE-003 -->

- [ ] **[RB-STE-004] Rebuild the Story API boundary**
  - Use explicit request/response DTOs and runtime validation before MongoDB writes.
  - Keep optimistic revisions, conflict messages and editor authorization at the API boundary.
  - Replace whole-workspace mutation where practical with domain-scoped commands.
  - Done when: Concurrent authoring and progress updates cannot overwrite each other or bypass authorization.
  - File scope: [STE individual file list](rebuild/source-files.md#files-ste); record exact edits and new paths in evidence.

<!-- notes:RB-STE-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-STE-004 -->

- [ ] **[RB-STE-005] Migrate Story and prove rollback**
  - Dry-run a versioned migration on a restored disposable copy and produce counts/ID diffs.
  - Test links, character/event references, guest aliases and per-user progress against the migrated copy.
  - Switch the reader/editor only after parity; rehearse rollback and document the backup location.
  - Done when: All Story acceptance fixtures pass on migrated data, with no unexplained deletions or duplicate progression records.
  - File scope: [STE individual file list](rebuild/source-files.md#files-ste); record exact edits and new paths in evidence.

<!-- notes:RB-STE-005 -->
_Add evidence or decisions here._
<!-- /notes:RB-STE-005 -->

<a id="phase-fnd"></a>
## FND — Shared architecture, authentication, UI controls and images

Dependencies: STE. [Exact existing files](rebuild/source-files.md#files-fnd).

Exit gate: Shared infrastructure is small, reusable and stable before expanding the remaining feature set.

Proposed replacement entry points (new or relocated):

- `projects/guides-app/src/app/core/api/story-api.ts`
- `projects/guides-app/src/app/features/story-guide/state/story.store.ts`
- `projects/lib/types/api/api-error.type.ts`
- `projects/middleware/src/core/validation/request-validation.ts`

- [ ] **[RB-FND-001] Set domain ownership and import boundaries**
  - Retain projects/lib for declarations and projects/common for framework-free domain behavior.
  - Split HTTP DTOs, MongoDB records, shared catalog contracts and user state into clearly named contracts.
  - Move replacement feature folders out of the gacha naming hierarchy without reviving a /gacha route.
  - Done when: Boundary checks reject browser/server cross-imports and framework dependencies in common domain code.
  - File scope: [FND individual file list](rebuild/source-files.md#files-fnd); record exact edits and new paths in evidence.

<!-- notes:RB-FND-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-FND-001 -->

- [ ] **[RB-FND-002] Replace workspace orchestration with feature stores and API clients**
  - Keep a small application shell and game context.
  - Give Story, events, inventory and other domains separate loading/error/save state.
  - Serialize account-library writes, merge conflicts deliberately and avoid refetches on every focus or checkbox click.
  - Done when: Domain changes do not redraw the whole application or create revision-conflict loops.
  - File scope: [FND individual file list](rebuild/source-files.md#files-fnd); record exact edits and new paths in evidence.

<!-- notes:RB-FND-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-FND-002 -->

- [ ] **[RB-FND-003] Rebuild account and permission boundaries**
  - Retain real Auth0 bearer validation, editor allowlists and strict issuer/audience checks.
  - Handle invalid refresh tokens, expired sessions, logout and guest behavior without production bypasses.
  - Apply game/feature visibility consistently in routes, APIs, navigation and dashboards.
  - Done when: Guest, signed-in and editor security tests pass with account isolation and understandable session recovery.
  - File scope: [FND individual file list](rebuild/source-files.md#files-fnd); record exact edits and new paths in evidence.

<!-- notes:RB-FND-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-FND-003 -->

- [ ] **[RB-FND-004] Consolidate shared visual controls**
  - Use the standard select, checkbox, dialogs, tooltips, feedback and loading states.
  - Use theme tokens and the configured game highlight in both themes.
  - Provide focus traps, accessible names, reduced motion and visible keyboard focus.
  - Done when: Story and subsequent features use the same control implementations without feature-specific forks.
  - File scope: [FND individual file list](rebuild/source-files.md#files-fnd); record exact edits and new paths in evidence.

<!-- notes:RB-FND-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-FND-004 -->

- [ ] **[RB-FND-005] Rebuild image/media services**
  - Keep shared image selection presets, dimensions, library metadata, deferred uploads and safe URLs.
  - Separate artwork storage from source URLs and catalog references; test attribution and broken previews.
  - Retain existing images and source icons; define explicit replacement and orphan-cleanup policies.
  - Done when: Uploads are authorized, cancel behavior is explicit, and all existing image references still resolve.
  - File scope: [FND individual file list](rebuild/source-files.md#files-fnd); record exact edits and new paths in evidence.

<!-- notes:RB-FND-005 -->
_Add evidence or decisions here._
<!-- /notes:RB-FND-005 -->

<a id="phase-rls"></a>
## RLS — Release management and changelog lifecycle

Dependencies: FND. [Exact existing files](rebuild/source-files.md#files-rls).

Exit gate: Reviewed changes produce traceable releases with changelogs and tested rollback.

Proposed replacement entry points (new or relocated):

- `CHANGELOG.md`
- `.github/release.yml`
- `.github/workflows/release.yml`
- `docs/operations/release-policy.md`

- [ ] **[RB-RLS-001] Define release version policies**
  - Separate application versions from game patches and catalog revisions.
  - Define compatibility guarantees and release ownership.
  - Record schema and parser release requirements.
  - Done when: Every artifact and data change has a documented version policy.
  - File scope: [RLS individual file list](rebuild/source-files.md#files-rls); record exact edits and new paths in evidence.

<!-- notes:RB-RLS-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-RLS-001 -->

- [ ] **[RB-RLS-002] Establish a canonical changelog**
  - Migrate CHANGLOG.md to CHANGELOG.md without losing history.
  - Define Unreleased and dated release sections.
  - Assign a reviewer for user-facing changes.
  - Done when: The changelog preserves dated entries and has one canonical location.
  - File scope: [RLS individual file list](rebuild/source-files.md#files-rls); record exact edits and new paths in evidence.

<!-- notes:RB-RLS-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-RLS-002 -->

- [ ] **[RB-RLS-003] Collect change notes during development**
  - Choose reviewed PR notes or fragments.
  - Require migration impact and issue references.
  - Exclude credentials and personal data.
  - Done when: Meaningful changes provide reviewed notes before merge.
  - File scope: [RLS individual file list](rebuild/source-files.md#files-rls); record exact edits and new paths in evidence.

<!-- notes:RB-RLS-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-RLS-003 -->

- [ ] **[RB-RLS-004] Generate and approve release notes**
  - Draft notes from approved changes.
  - Require human approval before publication.
  - Move Unreleased entries into the dated version.
  - Done when: A rehearsal produces accurate release notes without fabricated entries.
  - File scope: [RLS individual file list](rebuild/source-files.md#files-rls); record exact edits and new paths in evidence.

<!-- notes:RB-RLS-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-RLS-004 -->

- [ ] **[RB-RLS-005] Create immutable release manifests**
  - Link version tags to tested commit SHAs.
  - Record artifact digests and schema compatibility.
  - Keep CI evidence and data release identifiers.
  - Done when: A published release can be traced to its exact artifacts and tests.
  - File scope: [RLS individual file list](rebuild/source-files.md#files-rls); record exact edits and new paths in evidence.

<!-- notes:RB-RLS-005 -->
_Add evidence or decisions here._
<!-- /notes:RB-RLS-005 -->

- [ ] **[RB-RLS-006] Separate release publication from deployment**
  - Promote verified artifacts without rebuilding.
  - Record destination and deployed version.
  - Verify health and migration outcomes.
  - Done when: Release and deployment records identify their distinct outcomes.
  - File scope: [RLS individual file list](rebuild/source-files.md#files-rls); record exact edits and new paths in evidence.

<!-- notes:RB-RLS-006 -->
_Add evidence or decisions here._
<!-- /notes:RB-RLS-006 -->

- [ ] **[RB-RLS-007] Define hotfix and rollback procedures**
  - Test rollback against compatible data.
  - Merge hotfixes back into development.
  - Document withdrawn releases without deleting history.
  - Done when: An emergency correction preserves traceable release history.
  - File scope: [RLS individual file list](rebuild/source-files.md#files-rls); record exact edits and new paths in evidence.

<!-- notes:RB-RLS-007 -->
_Add evidence or decisions here._
<!-- /notes:RB-RLS-007 -->

- [ ] **[RB-RLS-008] Rehearse the release lifecycle**
  - Run a sample change through notes, checks and approval.
  - Publish a test tag and manifest.
  - Demonstrate deployment verification and rollback.
  - Done when: The full lifecycle is documented and repeatable before production use.
  - File scope: [RLS individual file list](rebuild/source-files.md#files-rls); record exact edits and new paths in evidence.

<!-- notes:RB-RLS-008 -->
_Add evidence or decisions here._
<!-- /notes:RB-RLS-008 -->

<a id="phase-gam"></a>
## GAM — Games, library navigation and game configuration

Dependencies: RLS. [Exact existing files](rebuild/source-files.md#files-gam).

Exit gate: Games can be managed and navigated without static component assumptions about the game list.

Proposed replacement entry points (new or relocated):

- `projects/lib/types/games/game-document.type.ts`
- `projects/guides-app/src/app/features/games/state/game-library.store.ts`
- `projects/common/games/game-visibility.ts`

- [ ] **[RB-GAM-001] Rebuild the GameDocument boundary**
  - Keep gameId, version, gameConfiguration and typed content collections.
  - Represent unsupported features by missing configuration keys; distinguish supported-empty content from unsupported content.
  - Use genres[] and editor/public visibility without duplicate legacy fields.
  - Done when: Game creation and round-trip tests use a single documented document shape.
  - File scope: [GAM individual file list](rebuild/source-files.md#files-gam); record exact edits and new paths in evidence.

<!-- notes:RB-GAM-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-GAM-001 -->

- [ ] **[RB-GAM-002] Rebuild editor game management**
  - Support overview, feature and advanced tabs at a stable dialog size.
  - Validate names, immutable identities, highlight colors, artwork and enabled-feature visibility.
  - Define safe game removal separately from deleting catalogs or user data.
  - Done when: Create/edit/disable operations preserve content and remain editor-only.
  - File scope: [GAM individual file list](rebuild/source-files.md#files-gam); record exact edits and new paths in evidence.

<!-- notes:RB-GAM-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-GAM-002 -->

- [ ] **[RB-GAM-003] Rebuild library discovery and sidebar navigation**
  - Support search, genres, sort, grid/list, favorites, pins, collections and recently visited games.
  - Group per-game navigation as Overview/Events/Story, Characters/Teams/Inventory/Planner, and remaining tools.
  - Expose only supported and visible features; maintain keyboard game switching and unknown-route handling.
  - Done when: Navigation stays correct as games/features are added or hidden.
  - File scope: [GAM individual file list](rebuild/source-files.md#files-gam); record exact edits and new paths in evidence.

<!-- notes:RB-GAM-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-GAM-003 -->

- [ ] **[RB-GAM-004] Rebuild account library persistence**
  - Separate guest preferences from account-backed library state.
  - Coalesce writes and preserve changes from multiple tabs.
  - Test repeated visits, fast pin/favorite actions, conflict retries and refresh restoration.
  - Done when: No duplicate write loops, lost preference edits or repeated 409 spam.
  - File scope: [GAM individual file list](rebuild/source-files.md#files-gam); record exact edits and new paths in evidence.

<!-- notes:RB-GAM-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-GAM-004 -->

<a id="phase-evt"></a>
## EVT — Events, scheduling and calendars

Dependencies: GAM. [Exact existing files](rebuild/source-files.md#files-evt).

Exit gate: Event definitions, personal progress and scheduling have one canonical implementation.

Proposed replacement entry points (new or relocated):

- `projects/lib/types/events/event-definition.type.ts`
- `projects/common/events/balanced-plan.ts`
- `projects/guides-app/src/app/features/events/state/events.store.ts`

- [ ] **[RB-EVT-001] Rebuild canonical events and classification**
  - Separate main type, per-game subtype mapping, retention policy and authored event content.
  - Share event definitions between Story and calendars.
  - Keep URL/identity normalization and deliberate deduplication without merging distinct cycles or rewards.
  - Done when: Current event fixtures validate without legacy metadata/progress containers.
  - File scope: [EVT individual file list](rebuild/source-files.md#files-evt); record exact edits and new paths in evidence.

<!-- notes:RB-EVT-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-EVT-001 -->

- [ ] **[RB-EVT-002] Rebuild recurring occurrences and linked completion**
  - Keep a stable repeating definition with the most recent occurrence and explicit reset clock/timezone.
  - Test daily, weekly, monthly, DST, day/month boundaries and manual schedules.
  - Keep HSR Currency Wars / Simulated Universe shared weekly completion scoped to the current cycle.
  - Done when: Repeating activities appear on the intended workday without duplicating stale occurrences.
  - File scope: [EVT individual file list](rebuild/source-files.md#files-evt); record exact edits and new paths in evidence.

<!-- notes:RB-EVT-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-EVT-002 -->

- [ ] **[RB-EVT-003] Rebuild deterministic balanced scheduling**
  - Persist assignments independently of completion and view filters.
  - Respect deadlines, manual assignments, daily tasks, maximum workload and weekday preference.
  - Require an explicit rebalance to move existing assignments; surface unavoidable overflow.
  - Done when: Finishing today and opening the dashboard or refreshing does not schedule extra tasks for today.
  - File scope: [EVT individual file list](rebuild/source-files.md#files-evt); record exact edits and new paths in evidence.

<!-- notes:RB-EVT-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-EVT-003 -->

- [ ] **[RB-EVT-004] Rebuild list/calendar filters and interactions**
  - Use standard searchable multi-selects for games and event types.
  - Persist view, date range, active/expired/completed filters and scheduling settings in versioned local storage.
  - Keep stable row ordering, strike-through completion, collapsible game groups and quiet save feedback.
  - Done when: List, calendar, Today and dashboard use the same assignments and filter semantics.
  - File scope: [EVT individual file list](rebuild/source-files.md#files-evt); record exact edits and new paths in evidence.

<!-- notes:RB-EVT-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-EVT-004 -->

- [ ] **[RB-EVT-005] Prove event data migration and parity**
  - Dry-run category, source-link, occurrence and user-progress mappings.
  - Retain non-repeating history and authored Story details; clear only policy-approved repeating data.
  - Verify count/identity diffs before switching write paths.
  - Done when: No unreviewed event loss, unexpected deduplication or changed personal completion.
  - File scope: [EVT individual file list](rebuild/source-files.md#files-evt); record exact edits and new paths in evidence.

<!-- notes:RB-EVT-005 -->
_Add evidence or decisions here._
<!-- /notes:RB-EVT-005 -->

<a id="phase-par"></a>
## PAR — Parser platform, source adapters and synchronization

Dependencies: EVT. [Exact existing files](rebuild/source-files.md#files-par).

Exit gate: The parser is an independent, replayable, safe synchronization application rather than a UI/database script collection.

Proposed replacement entry points (new or relocated):

- `projects/data-parser/src/application/run-sync.ts`
- `projects/data-parser/src/sources/source-adapter.ts`
- `projects/data-parser/src/import/achievement-import.ts`
- `projects/data-parser/src/import/catalog-import.ts`

- [ ] **[RB-PAR-001] Inventory every configured game and source capability**
  - Build a matrix from every config and source registry.
  - Record versions, recurring tasks, dynamic events, achievements, collectibles, gear, characters, materials and video support.
  - Keep Final Fantasy XIV outside live scraping unless its scope is explicitly approved.
  - Done when: Every source has an owner, target collection, identity rule, update cadence and unsupported-state explanation.
  - File scope: [PAR individual file list](rebuild/source-files.md#files-par); record exact edits and new paths in evidence.

<!-- notes:RB-PAR-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-PAR-001 -->

- [ ] **[RB-PAR-002] Rebuild fetch, capture and replay adapters**
  - Use Playwright for navigation and browser tests; remove Puppeteer only after validating remaining source requirements.
  - Retain headed/Xvfb support, rate limits, retries, 30–60-second source pacing and diagnostic captures.
  - Make normal tests replay fixtures; treat live-site validation as a separate monitored job.
  - Done when: Source processing can be tested offline and browser failures produce useful reports without bypassing site protection.
  - File scope: [PAR individual file list](rebuild/source-files.md#files-par); record exact edits and new paths in evidence.

<!-- notes:RB-PAR-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-PAR-002 -->

- [ ] **[RB-PAR-003] Separate extraction, normalization, matching and persistence**
  - Keep game/source-specific selectors outside orchestration and MongoDB services.
  - Validate parsed records and compare identities before proposing catalog changes.
  - Make imports idempotent, revision-safe and backed up; failed scans do not advance checkpoints.
  - Done when: Replaying the same capture twice causes no duplicated records or personal-progress changes.
  - File scope: [PAR individual file list](rebuild/source-files.md#files-par); record exact edits and new paths in evidence.

<!-- notes:RB-PAR-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-PAR-003 -->

- [ ] **[RB-PAR-004] Rebuild scheduled event/version synchronization**
  - Generate upcoming recurring definitions for the configured horizon and resolve current occurrences consistently.
  - Reconcile dynamic events through type/subtype and retention rules.
  - Emit run summaries, coverage gaps, dry-run diffs and failure exit codes for Monday execution.
  - Done when: All configured games pass deterministic source fixtures; a controlled live run has an explicit result per source.
  - File scope: [PAR individual file list](rebuild/source-files.md#files-par); record exact edits and new paths in evidence.

<!-- notes:RB-PAR-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-PAR-004 -->

- [ ] **[RB-PAR-005] Rebuild patch-gated and video imports**
  - Scan achievement categories and children once per released patch, preserving tiers, hidden flags, rewards and icons.
  - Gate collectible and equipment sources by released patch; preserve authored overrides and stable IDs.
  - Support incremental/full video scans, URL matching, per-source shorts exceptions and excluded live content.
  - Done when: Source checkpoints cannot suppress an incomplete import or repeatedly recreate reviewed content.
  - File scope: [PAR individual file list](rebuild/source-files.md#files-par); record exact edits and new paths in evidence.

<!-- notes:RB-PAR-005 -->
_Add evidence or decisions here._
<!-- /notes:RB-PAR-005 -->

- [ ] **[RB-PAR-006] Prepare extensible entity extraction contracts**
  - Define typed source DTOs for materials, weapons, equipment, characters, quests, zones, exploration, lore and detailed event tasks.
  - Keep new game categories and rules configurable rather than hard-coded globally.
  - Route uncertain matches to review instead of automatically overwriting shared definitions.
  - Done when: Later domain phases can import data through explicit contracts and evidence-backed review.
  - File scope: [PAR individual file list](rebuild/source-files.md#files-par); record exact edits and new paths in evidence.

<!-- notes:RB-PAR-006 -->
_Add evidence or decisions here._
<!-- /notes:RB-PAR-006 -->

<a id="phase-ach"></a>
## ACH — Achievements and collectibles

Dependencies: PAR. [Exact existing files](rebuild/source-files.md#files-ach).

Exit gate: Achievements and collectibles share reusable catalog/progress infrastructure without sharing personal data globally.

Proposed replacement entry points (new or relocated):

- `projects/lib/types/achievements/achievement-category.type.ts`
- `projects/lib/types/collectibles/collectible-category.type.ts`
- `projects/guides-app/src/app/features/achievements/state/achievements.store.ts`

- [ ] **[RB-ACH-001] Rebuild shared category/item catalogs**
  - Retain validated achievement categories, requirements, rewards, hidden flags and introduction versions.
  - Define collectible categories per game, including audio records, findings and intel.
  - Do not store unlocked/completed state on shared definitions.
  - Done when: Shared contracts reject personal completion fields and preserve category/item identities.
  - File scope: [ACH individual file list](rebuild/source-files.md#files-ach); record exact edits and new paths in evidence.

<!-- notes:RB-ACH-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-ACH-001 -->

- [ ] **[RB-ACH-002] Rebuild achievement reading and editors**
  - Support search, category collapse, accessible ordering and hidden-item behavior.
  - Retain the grouped editor, requirement controls, per-reward image selector and Primogem defaults.
  - Save shared edits without reverting a concurrent personal completion update.
  - Done when: Editor, account and guest tests cover ordering, hidden content and per-user completion.
  - File scope: [ACH individual file list](rebuild/source-files.md#files-ach); record exact edits and new paths in evidence.

<!-- notes:RB-ACH-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-ACH-002 -->

- [ ] **[RB-ACH-003] Connect parser review and personal tracking**
  - Compare source categories/items to the shared catalogs by canonical URL and tier identity.
  - Reuse personal objective tracking for collectibles without duplicating Story completion records.
  - Keep unknown source fields for review rather than silently adding legacy payloads.
  - Done when: A patch import is idempotent and a reviewed collectible has a clear tracking owner.
  - File scope: [ACH individual file list](rebuild/source-files.md#files-ach); record exact edits and new paths in evidence.

<!-- notes:RB-ACH-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-ACH-003 -->

- [ ] **[RB-ACH-004] Migrate and audit achievement/collectible data**
  - Back up catalogs and compare category counts, reward totals and stable IDs.
  - Map account progress explicitly; defaults for missing achievement versions remain 0 and URLs remain empty.
  - Retain rollback artifacts and eliminate old converters only after restoration tests pass.
  - Done when: Existing completion and reviewed icons survive the replacement.
  - File scope: [ACH individual file list](rebuild/source-files.md#files-ach); record exact edits and new paths in evidence.

<!-- notes:RB-ACH-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-ACH-004 -->

<a id="phase-inv"></a>
## INV — Inventory, materials, weapons and equipment services

Dependencies: ACH. [Exact existing files](rebuild/source-files.md#files-inv).

Exit gate: The inventory/equipment model is ready for character builds and farming calculations.

Proposed replacement entry points (new or relocated):

- `projects/lib/types/inventory/material-definition.type.ts`
- `projects/lib/types/equipment/equipment-instance.type.ts`
- `projects/guides-app/src/app/features/inventory/state/inventory.store.ts`

- [ ] **[RB-INV-001] Rebuild shared inventory definitions**
  - Separate material categories, item definitions, rarity artwork, acquisition sources and set bonuses.
  - Represent weapons and equipment slots through game configuration.
  - Keep shared catalog entries separate from account quantities and owned equipment instances.
  - Done when: One definition can be used by inventory, characters, teams and farming without copied item records.
  - File scope: [INV individual file list](rebuild/source-files.md#files-inv); record exact edits and new paths in evidence.

<!-- notes:RB-INV-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-INV-001 -->

- [ ] **[RB-INV-002] Rebuild inventory management UI**
  - Retain compact counters, search, category icons, editor mode and settings menus.
  - Use the dedicated category-definition editor with ordering and correct unchanged-draft behavior.
  - Validate imports, quantities and reset confirmation without clearing shared materials.
  - Done when: Inventory edits are account-scoped; shared item/category authoring remains editor-only.
  - File scope: [INV individual file list](rebuild/source-files.md#files-inv); record exact edits and new paths in evidence.

<!-- notes:RB-INV-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-INV-002 -->

- [ ] **[RB-INV-003] Rebuild weapon/equipment domain services**
  - Support instances, level/refinement, slot compatibility, rarity and set effects.
  - Enforce instance ownership and assignment constraints across characters.
  - Keep services usable without requiring a new equipment UI in the first release.
  - Done when: Domain tests reject invalid slot assignments, shared account leakage and double-equipped unique instances.
  - File scope: [INV individual file list](rebuild/source-files.md#files-inv); record exact edits and new paths in evidence.

<!-- notes:RB-INV-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-INV-003 -->

- [ ] **[RB-INV-004] Connect materials and equipment sources**
  - Import source name, URL, maximum rarity, slot, icon and set bonus through parser DTOs.
  - Retain game-specific icon storage and source attribution.
  - Review uncertain identities and run idempotent backfills with backups.
  - Done when: Imported catalogs can drive inventory counts and progression requirements without changing user quantities.
  - File scope: [INV individual file list](rebuild/source-files.md#files-inv); record exact edits and new paths in evidence.

<!-- notes:RB-INV-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-INV-004 -->

<a id="phase-chr"></a>
## CHR — Characters, game rules and personal progression

Dependencies: INV. [Exact existing files](rebuild/source-files.md#files-chr).

Exit gate: Characters have one shared definition and independently persisted per-user builds.

Proposed replacement entry points (new or relocated):

- `projects/lib/types/characters/character-definition.type.ts`
- `projects/lib/types/characters/character-build.type.ts`
- `projects/guides-app/src/app/features/characters/state/characters.store.ts`

- [ ] **[RB-CHR-001] Rebuild canonical shared character definitions**
  - Use one character identity across collection, planner and Story references.
  - Model rarity, roles, damage/weapon attributes, skills, passives, guides and source links.
  - Keep icon, splash art and optional banner as distinct image purposes.
  - Done when: Editing a shared character updates every reference without copying collection progress.
  - File scope: [CHR individual file list](rebuild/source-files.md#files-chr); record exact edits and new paths in evidence.

<!-- notes:RB-CHR-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-CHR-001 -->

- [ ] **[RB-CHR-002] Rebuild configurable game rules**
  - Define attribute options/icons, progression profiles, bounds, dependencies and upgrade costs.
  - Keep game configuration versions as strings such as 1.6.
  - Validate rule changes against existing characters, owned builds and equipment.
  - Done when: Editors can configure each game without invalidating existing personal data silently.
  - File scope: [CHR individual file list](rebuild/source-files.md#files-chr); record exact edits and new paths in evidence.

<!-- notes:RB-CHR-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-CHR-002 -->

- [ ] **[RB-CHR-003] Rebuild collection and character details**
  - Support add/edit/remove ownership, levels, current/target builds and personal notes where supported.
  - Retain standardized header, image fallbacks, filters, sorting and resources.
  - Use inventory and equipment services for personal builds.
  - Done when: Two users can own the same definition with independent levels, equipment and targets.
  - File scope: [CHR individual file list](rebuild/source-files.md#files-chr); record exact edits and new paths in evidence.

<!-- notes:RB-CHR-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-CHR-003 -->

- [ ] **[RB-CHR-004] Rebuild progression cost calculation and source imports**
  - Calculate upgrade transitions from game rules rather than UI-specific formulas.
  - Import shared character information with source evidence and reviewed conflict rules.
  - Test level caps, promotions, skill dependencies and incomplete source data.
  - Done when: Planner totals reconcile with character goals and do not consume inventory without an explicit action.
  - File scope: [CHR individual file list](rebuild/source-files.md#files-chr); record exact edits and new paths in evidence.

<!-- notes:RB-CHR-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-CHR-004 -->

<a id="phase-team"></a>
## TEAM — Teams and gameplay constraints

Dependencies: CHR. [Exact existing files](rebuild/source-files.md#files-team).

Exit gate: Teams depend on canonical character and equipment services, not duplicated UI state.

Proposed replacement entry points (new or relocated):

- `projects/lib/types/teams/team.type.ts`
- `projects/common/teams/team-validation.ts`
- `projects/guides-app/src/app/features/teams/state/teams.store.ts`

- [ ] **[RB-TEAM-001] Rebuild team definitions and validation**
  - Configure team size, duplicate rules and supported member constraints by game.
  - Reference owned characters/builds and equipment instances by identity.
  - Keep teams and their private notes account-scoped.
  - Done when: Invalid or unowned members cannot be persisted through UI or API.
  - File scope: [TEAM individual file list](rebuild/source-files.md#files-team); record exact edits and new paths in evidence.

<!-- notes:RB-TEAM-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-TEAM-001 -->

- [ ] **[RB-TEAM-002] Rebuild team editing and dependent updates**
  - Support team creation, membership ordering, editing and removal.
  - Show unavailable members without deleting preserved teams after a catalog change.
  - Revalidate after character removal or ownership/equipment changes.
  - Done when: Team and character operations preserve data and produce actionable validation errors.
  - File scope: [TEAM individual file list](rebuild/source-files.md#files-team); record exact edits and new paths in evidence.

<!-- notes:RB-TEAM-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-TEAM-002 -->

- [ ] **[RB-TEAM-003] Add team integration and migration coverage**
  - Test independent accounts, guest restoration and optimistic revision conflicts.
  - Verify team references during shared character migrations.
  - Keep calculation/recommendation extensions behind documented contracts.
  - Done when: Existing teams survive migration and remain isolated by account.
  - File scope: [TEAM individual file list](rebuild/source-files.md#files-team); record exact edits and new paths in evidence.

<!-- notes:RB-TEAM-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-TEAM-003 -->

<a id="phase-farm"></a>
## FARM — Plans, farming and remaining progression features

Dependencies: TEAM. [Exact existing files](rebuild/source-files.md#files-farm).

Exit gate: Plans and farming use shared costs, inventory and character state end-to-end.

Proposed replacement entry points (new or relocated):

- `projects/lib/types/plans/plan.type.ts`
- `projects/common/farming/material-requirements.ts`
- `projects/guides-app/src/app/features/plans/state/plans.store.ts`

- [ ] **[RB-FARM-001] Rebuild plan and goal contracts**
  - Model character upgrades, material goals and other supported plans explicitly.
  - Separate current/target values, progress and shared acquisition definitions.
  - Reject impossible transitions and keep goals account-scoped.
  - Done when: Plans reference existing characters/items and carry validated targets.
  - File scope: [FARM individual file list](rebuild/source-files.md#files-farm); record exact edits and new paths in evidence.

<!-- notes:RB-FARM-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-FARM-001 -->

- [ ] **[RB-FARM-002] Rebuild farming calculations**
  - Aggregate material requirements across plans and subtract personal inventory consistently.
  - Apply game-specific availability, resource and acquisition rules.
  - Expose missing configuration as incomplete calculations rather than guessed totals.
  - Done when: Combined plans do not double-count owned materials or shared equipment.
  - File scope: [FARM individual file list](rebuild/source-files.md#files-farm); record exact edits and new paths in evidence.

<!-- notes:RB-FARM-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-FARM-002 -->

- [ ] **[RB-FARM-003] Rebuild planner/farming UI and APIs**
  - Use shared controls for goals, current/target editing and material summaries.
  - Make completion/consumption actions explicit and reversible where feasible.
  - Reuse event dates and source information without letting a plan overwrite calendar assignments.
  - Done when: Plans, inventory and character progression remain synchronized across refreshes and tabs.
  - File scope: [FARM individual file list](rebuild/source-files.md#files-farm); record exact edits and new paths in evidence.

<!-- notes:RB-FARM-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-FARM-003 -->

- [ ] **[RB-FARM-004] Migrate existing plans and verify edge cases**
  - Preserve plan IDs, archived/finished plan states where they actually exist and item references.
  - Test missing materials, disabled features and partial game configurations.
  - Document unsupported calculations and the next expansion steps.
  - Done when: Existing personal plans survive and unsupported systems are clearly identified.
  - File scope: [FARM individual file list](rebuild/source-files.md#files-farm); record exact edits and new paths in evidence.

<!-- notes:RB-FARM-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-FARM-004 -->

<a id="phase-dash"></a>
## DASH — Global and game dashboards

Dependencies: FARM. [Exact existing files](rebuild/source-files.md#files-dash).

Exit gate: Dashboards are views over canonical feature state rather than a second implementation of business rules.

Proposed replacement entry points (new or relocated):

- `projects/common/dashboard/dashboard-selectors.ts`
- `projects/guides-app/src/app/features/dashboard/global-dashboard.ts`
- `projects/guides-app/src/app/features/dashboard/game-dashboard.ts`

- [ ] **[RB-DASH-001] Build shared dashboard selectors**
  - Compute statistics from domain stores instead of reparsing entire workspace snapshots.
  - Rank Continue Playing by personal progression timestamps, not visits or alphabetical defaults.
  - Use the same balanced Today assignments as the events feature.
  - Done when: Dashboard totals and resume links match their source features.
  - File scope: [DASH individual file list](rebuild/source-files.md#files-dash); record exact edits and new paths in evidence.

<!-- notes:RB-DASH-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-DASH-001 -->

- [ ] **[RB-DASH-002] Rebuild global and per-game layouts**
  - Render only enabled/visible features with responsive cards and compact lower panels.
  - Retain stable banner areas, loading/fallback states, collapsible task groups and aligned actions.
  - Fit typical desktop viewports without hiding content; allow accessible overflow on small/zoomed screens.
  - Done when: Completing a task does not redraw unrelated cards, reload images or shift the page.
  - File scope: [DASH individual file list](rebuild/source-files.md#files-dash); record exact edits and new paths in evidence.

<!-- notes:RB-DASH-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-DASH-002 -->

- [ ] **[RB-DASH-003] Validate dashboard progress and state restoration**
  - Test story resume stability, disabled games/features and account switching.
  - Test initial loading, partial API failure and returning to an already loaded browser tab.
  - Measure selector work and initial bundle/loading budgets.
  - Done when: Both dashboards remain consistent and responsive under realistic catalog sizes.
  - File scope: [DASH individual file list](rebuild/source-files.md#files-dash); record exact edits and new paths in evidence.

<!-- notes:RB-DASH-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-DASH-003 -->

<a id="phase-rev"></a>
## REV — Editor content review, discovery and deltas

Dependencies: DASH. [Exact existing files](rebuild/source-files.md#files-rev).

Exit gate: Content ingestion is reviewable and controlled across every supported catalog domain.

Proposed replacement entry points (new or relocated):

- `projects/lib/types/content-review/review-candidate.type.ts`
- `projects/common/content-review/catalog-comparison.ts`
- `projects/middleware/src/modules/content-review/review-actions.service.ts`

- [ ] **[RB-REV-001] Rebuild source/candidate/evidence contracts**
  - Separate unvalidated raw discovery from normalized entities and catalog comparison results.
  - Retain source cadence, match criteria, excluded sections and game relevance.
  - Distinguish missing, changed, incomplete, ignored and reviewed items with evidence.
  - Done when: A candidate is never advertised as missing catalog data until a comparison actually ran.
  - File scope: [REV individual file list](rebuild/source-files.md#files-rev); record exact edits and new paths in evidence.

<!-- notes:RB-REV-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-REV-001 -->

- [ ] **[RB-REV-002] Rebuild editor review screens and actions**
  - Keep global visibility restricted to editors.
  - Support Individual Content and Data Sources with standard search, multi-select filters, sorting and pagination.
  - Provide actionable accept/link/ignore/retry decisions with audit history and overflow-safe evidence.
  - Done when: Editors can process a candidate without editing raw JSON or accidentally publishing unreviewed data.
  - File scope: [REV individual file list](rebuild/source-files.md#files-rev); record exact edits and new paths in evidence.

<!-- notes:RB-REV-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-REV-002 -->

- [ ] **[RB-REV-003] Integrate all supported discovery domains**
  - Compare quests, zones, exploration, lore, videos, characters, equipment, materials, events, achievements and modes.
  - Respect per-source ignore decisions and shorts/live policies.
  - Remove sources from the generic review queue only after their managed integration is verified.
  - Done when: Every configured source has a known extraction/review/import path and retained evidence.
  - File scope: [REV individual file list](rebuild/source-files.md#files-rev); record exact edits and new paths in evidence.

<!-- notes:RB-REV-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-REV-003 -->

- [ ] **[RB-REV-004] Build controlled local-to-remote publication**
  - Export only reviewed shared catalog data and required artwork.
  - Exclude all private account records, secrets, raw browser profiles and operational backups.
  - Validate destination revisions, dry-run diffs, identity mapping and rollback before publishing.
  - Done when: A publication rehearsal proves selective shared-data transfer without personal-data leakage.
  - File scope: [REV individual file list](rebuild/source-files.md#files-rev); record exact edits and new paths in evidence.

<!-- notes:RB-REV-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-REV-004 -->

<a id="phase-acc"></a>
## ACC — Accounts, settings, backups and cross-cutting behavior

Dependencies: REV. [Exact existing files](rebuild/source-files.md#files-acc).

Exit gate: Account and support workflows are complete before release packaging and final cutover.

Proposed replacement entry points (new or relocated):

- `projects/lib/types/player/personal-export.type.ts`
- `projects/common/player/personal-backup.ts`
- `projects/guides-app/src/app/features/settings/state/preferences.store.ts`

- [ ] **[RB-ACC-001] Rebuild account settings and preference persistence**
  - Retain account menus, appearance, local import and editor access indications.
  - Version local-storage settings and validate malformed/superseded values.
  - Keep database connectivity separate from synchronization/save status.
  - Done when: Refresh, multiple tabs and account changes preserve valid preferences without noisy status flashes.
  - File scope: [ACC individual file list](rebuild/source-files.md#files-acc); record exact edits and new paths in evidence.

<!-- notes:RB-ACC-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-ACC-001 -->

- [ ] **[RB-ACC-002] Rebuild backup/export/import and recovery**
  - Define catalog backups separately from personal progress exports.
  - Validate restore formats, versions, references and duplicate IDs before writing.
  - Rehearse failure recovery without changing valid data or resurrecting runtime legacy handlers.
  - Done when: A restored copy reproduces shared content and isolated personal progress with a documented rollback path.
  - File scope: [ACC individual file list](rebuild/source-files.md#files-acc); record exact edits and new paths in evidence.

<!-- notes:RB-ACC-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-ACC-002 -->

- [ ] **[RB-ACC-003] Complete global UX and support mechanisms**
  - Implement consistent unknown-route 404 and recoverable error pages.
  - Add change log and feedback/reporting workflows with appropriate privacy controls.
  - Review accessibility, keyboard flow, mobile layouts and reduced-motion behavior across all rebuilt features.
  - Done when: Every feature has useful loading, empty, error, forbidden and offline/session-expired states.
  - File scope: [ACC individual file list](rebuild/source-files.md#files-acc); record exact edits and new paths in evidence.

<!-- notes:RB-ACC-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-ACC-003 -->

<a id="phase-ops"></a>
## OPS — Build system, CI, packaging and deployment operations

Dependencies: ACC. [Exact existing files](rebuild/source-files.md#files-ops).

Exit gate: Build/test/deployment work is planned from current scripts and workflows, not from an assumed completed deployment.

Proposed replacement entry points (new or relocated):

- `projects/middleware/tsconfig.build.json`
- `projects/data-parser/tsconfig.build.json`
- `deployment/compose.nas.yml`
- `.github/workflows/deploy-nas.yml`

- [ ] **[RB-OPS-001] Make clean-checkout builds reproducible**
  - Pin compatible Node/npm and browser toolchains; verify package-lock with npm ci.
  - Build browser, middleware and parser artifacts explicitly instead of treating server/parser type checks as deployable builds.
  - Verify aliases and configuration in emitted Node code and container builds from a clean checkout.
  - Done when: Documented commands produce runnable web/API/parser artifacts without global tools or files outside the checkout.
  - File scope: [OPS individual file list](rebuild/source-files.md#files-ops); record exact edits and new paths in evidence.

<!-- notes:RB-OPS-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-OPS-001 -->

- [ ] **[RB-OPS-002] Adopt the primary shared ESLint package**
  - Review ../eslint-config-personal root, Angular and template presets before pinning a distributable dependency.
  - Use scoped Vitest/Node-test adapters rather than importing Jest rules; retain gg selectors and project boundaries.
  - Keep type-aware checks for every source/test project and separate broad formatting changes from behavior changes.
  - Done when: Local and CI lint resolve the same pinned rules without requiring an untracked parent directory.
  - File scope: [OPS individual file list](rebuild/source-files.md#files-ops); record exact edits and new paths in evidence.

<!-- notes:RB-OPS-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-OPS-002 -->

- [ ] **[RB-OPS-003] Simplify and validate test commands**
  - Retain focused domain tests plus all-tests and coverage gates.
  - Keep browser E2E on an explicitly supported OS with disposable MongoDB and a test issuer/JWKS.
  - Assert account isolation, image authorization, completion persistence, concurrency and process/asset cleanup; fix nonzero launcher exits.
  - Done when: All gates pass from a clean checkout; no production authentication bypass or live-site dependency is required.
  - File scope: [OPS individual file list](rebuild/source-files.md#files-ops); record exact edits and new paths in evidence.

<!-- notes:RB-OPS-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-OPS-003 -->

- [ ] **[RB-OPS-004] Improve CI feedback and required checks**
  - Keep lint, unit/security tests, builds, workflow validation, dependency review and browser integration required.
  - Add fresh-container smoke checks, schema/migration checks and useful failure artifacts.
  - Keep untrusted PR jobs read-only; pin actions and container versions/digests under an update policy.
  - Done when: The required check names match branch rules and failures cannot be hidden by continue-on-error.
  - File scope: [OPS individual file list](rebuild/source-files.md#files-ops); record exact edits and new paths in evidence.

<!-- notes:RB-OPS-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-OPS-004 -->

- [ ] **[RB-OPS-005] Configure review, provenance and promotion**
  - Use dev-to-main promotion PRs with protected branches and required approvals/checks.
  - Keep the existing auto-merge safeguards and verify their repository settings; do not assume YAML configures hosted rules.
  - Document AI-assisted work using PR labels/templates and human review, without granting AI authors bypass privileges.
  - Done when: A test PR proves the intended review/merge path without force pushes or rewriting current branch history.
  - File scope: [OPS individual file list](rebuild/source-files.md#files-ops); record exact edits and new paths in evidence.

<!-- notes:RB-OPS-005 -->
_Add evidence or decisions here._
<!-- /notes:RB-OPS-005 -->

- [ ] **[RB-OPS-006] Package and deploy to the LAN-only NAS**
  - Treat MongoDB as the only already-deployed component; app/parser hosting still needs implementation.
  - Build immutable images outside the NAS where practical; use least-privilege networks/users, health checks and persisted asset/report volumes.
  - Deploy through one controlled production-like LAN environment with backups and image rollback; do not assume staging or internet access.
  - Done when: A LAN deployment and rollback rehearsal work without publishing MongoDB or the app to the internet.
  - File scope: [OPS individual file list](rebuild/source-files.md#files-ops); record exact edits and new paths in evidence.

<!-- notes:RB-OPS-006 -->
_Add evidence or decisions here._
<!-- /notes:RB-OPS-006 -->

- [ ] **[RB-OPS-007] Automate Monday parser operations**
  - Schedule one lock-protected NAS run with persistent source checkpoints and reports.
  - Set timezone/reset-clock configuration, output retention, retry policy and failure notifications.
  - Verify browser/Xvfb requirements and avoid overlapping manual/cron runs or blind restarts after partial imports.
  - Done when: An unattended scheduled run succeeds and a simulated failure leaves recoverable data and an actionable report.
  - File scope: [OPS individual file list](rebuild/source-files.md#files-ops); record exact edits and new paths in evidence.

<!-- notes:RB-OPS-007 -->
_Add evidence or decisions here._
<!-- /notes:RB-OPS-007 -->

- [ ] **[RB-OPS-008] Plan remote launch as a later gated release**
  - Compare managed hosting/database options against measured costs and operational needs.
  - Define HTTPS, Auth0 origins, secret management, backups, restore drills, observability and dependency patching.
  - Invite friends through an intentional access mechanism, then publish only reviewed data after a separate release decision.
  - Done when: External launch prerequisites are documented and tested without changing the current LAN-only policy.
  - File scope: [OPS individual file list](rebuild/source-files.md#files-ops); record exact edits and new paths in evidence.

<!-- notes:RB-OPS-008 -->
_Add evidence or decisions here._
<!-- /notes:RB-OPS-008 -->

<a id="phase-cut"></a>
## CUT — Full application cutover, retirement and maintenance

Dependencies: OPS. [Exact existing files](rebuild/source-files.md#files-cut).

Exit gate: The replacement is the application of record, with tested recovery and a maintained ownership inventory.

Proposed replacement entry points (new or relocated):

- `docs/architecture/domain-boundaries.md`
- `docs/operations/rebuild-cutover.md`
- `docs/operations/restore-and-rollback.md`

- [ ] **[RB-CUT-001] Complete file-by-file review and parity sign-off**
  - Review every maintained file in the inventory against its assigned phase.
  - Record rebuild/reuse/replace/retire decisions, replacement paths and evidence.
  - Audit all templates, features, configured games and routes against the acceptance matrix.
  - Done when: No source file or active feature remains unowned or unexplained; all retained assets/data have a lifecycle decision.
  - File scope: [CUT individual file list](rebuild/source-files.md#files-cut); record exact edits and new paths in evidence.

<!-- notes:RB-CUT-001 -->
_Add evidence or decisions here._
<!-- /notes:RB-CUT-001 -->

- [ ] **[RB-CUT-002] Rehearse final migration and rollback**
  - Stop or coordinate writers, capture final backups and apply versioned migrations.
  - Validate catalog IDs/counts, source checkpoints, user progress and links against pre-cutover snapshots.
  - Promote the exact tested artifacts and retain a documented rollback window.
  - Done when: A restored rehearsal proves both forward migration and recovery before live cutover.
  - File scope: [CUT individual file list](rebuild/source-files.md#files-cut); record exact edits and new paths in evidence.

<!-- notes:RB-CUT-002 -->
_Add evidence or decisions here._
<!-- /notes:RB-CUT-002 -->

- [ ] **[RB-CUT-003] Retire the old implementation safely**
  - Remove old code only after import searches, runtime coverage and rollback requirements are reviewed.
  - Keep recovery backups and deliberate guest-progress aliases for the agreed retention period.
  - Delete temporary feature switches and dual writes after sign-off; regenerate file coverage and dependency checks.
  - Done when: There is one active implementation per domain, with no accidental loss of dormant user saves.
  - File scope: [CUT individual file list](rebuild/source-files.md#files-cut); record exact edits and new paths in evidence.

<!-- notes:RB-CUT-003 -->
_Add evidence or decisions here._
<!-- /notes:RB-CUT-003 -->

- [ ] **[RB-CUT-004] Publish durable documentation and maintenance tasks**
  - Update architecture, API/schema, environment, source adapter and operations documentation.
  - Carry unfinished tasks and evidence into the maintained working plans; do not mark work complete because documents were generated.
  - Schedule restore drills, dependency upgrades, source audits and optional release/resume portfolio work.
  - Done when: A new contributor can build, test, operate and extend the replacement application from the repository documentation.
  - File scope: [CUT individual file list](rebuild/source-files.md#files-cut); record exact edits and new paths in evidence.

<!-- notes:RB-CUT-004 -->
_Add evidence or decisions here._
<!-- /notes:RB-CUT-004 -->

## Related working documents

- [Application Refactoring](01-application-refactoring.md)
- [Parser Expansion](02-data-parser-expansion.md)
- [Go-Live and Maintenance](03-go-live.md)
- [Feature Implementation](04-ai-feature-implementation.md)
- [Data types tracker](data-types-tracker.md)
- [Planning policy](planning-policy.md)

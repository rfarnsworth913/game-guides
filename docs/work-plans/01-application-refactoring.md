# Application Refactoring

Refactor the existing application from its game document contracts outward. Preserve identities, stored content and personal progress; change structure through tested adapters and reversible migrations, not a replacement application.

Generated 2026-12-29 (America/New_York), checkout dev @ caae5fb96de0793e300f9beb5899170bb8f04317. **2/110 complete**; 88 tasks in the current combined active batch.

Edit checkboxes and the marked evidence/decision blocks. Regenerate using the [working-plan instructions](README.md); IDs and completed work survive regeneration. A checked baseline task only records its stated acceptance, not completion of its whole feature. Unchecked review tasks may concern code that already works.

This checkout and its existing branches are the accepted starting point. No branch synchronization, reset or recreation is a prerequisite. MongoDB is deployed on the NAS. The app, parsers and deployment automation are not deployed yet. See GL-BAS-003.

Execute the data-type phases first. Complete AR-T01, AR-T02 and AR-T03 before AR-LNT. Then continue with parsers, events, games and story guides. Other masters wait for the shared lint gate.

Tasks describe proposed changes. They do not change code, branches or deployment settings. Expand each phase file list for individual paths. A compatibility-check file only needs an edit if the contract change affects it. Proposed new files are labelled. Update the list before adding implementation files.

See [current implementation status](full-task-list.md#implementation-evidence) for completed schema changes and remaining work. Historical reference chapters below retain their original wording; current status and active task definitions take precedence.

See the [data types tracker](data-types-tracker.md) for declarations in each source file.

## Sequence and files

| Phase | Complete | Individual files |
| --- | ---: | --- |
| 01 - Data Types: Game Overview first | 2/10 | [51 paths](#files-ar-t01) |
| 02 - Data Types: shared content and account contracts | 0/10 | [98 paths](#files-ar-t02) |
| 03 - Data Types: location, constants and runtime boundaries | 0/10 | [105 paths](#files-ar-t03) |
| 04 - Shared personal ESLint configuration | 0/10 | [22 paths](#files-ar-lnt) |
| 05 - Data Parsers: refactor the existing pipeline | 0/10 | [116 paths](#files-ar-par) |
| 06 - Events Management | 0/10 | [59 paths](#files-ar-evt) |
| 07 - Games Management | 0/10 | [29 paths](#files-ar-gam) |
| 08 - Story Guides: contracts and progression | 0/10 | [32 paths](#files-ar-st1) |
| 09 - Story Guides: templates and editors | 0/10 | [91 paths](#files-ar-st2) |
| 10 - Remaining runtime and UI | 0/10 | [452 paths](#files-ar-oth) |
| 11 - Remaining files, tooling and operations | 0/10 | [190 paths](#files-ar-ops) |

Repository coverage: **10982 files** outside every node_modules directory. [File-by-file owner inventory](file-coverage.csv) includes ignored generated files, assets, data/backups and Git metadata as separate lifecycle categories. This is an ownership census, not a claim that every file has already been code-reviewed. No sensitive file contents are read by the generator.

Rebuild order:

- Game Overview types.
- Remaining shared types.
- Type locations, constants and import boundaries.
- Shared personal ESLint integration.
- Parsers.
- Events.
- Games.
- Story Guides.
- Remaining runtime, UI and tooling.

The primary rule source is ../eslint-config-personal. AR-LNT plans its package updates and the thin application adapter. The generator does not install the package or activate new lint rules.

## Checklist

### 01 - Data Types: Game Overview first

<a id="files-ar-t01"></a>
<details><summary>Individual files for AR-T01 (51)</summary>

- [projects/common/workspace/game-library.ts](../../projects/common/workspace/game-library.ts) — Update affected contract consumer.
- [projects/common/workspace/game-overview.ts](../../projects/common/workspace/game-overview.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/core/auth/game-workspace.guard.ts](../../projects/guides-app/src/app/core/auth/game-workspace.guard.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/core/state/game-registry.store.spec.ts](../../projects/guides-app/src/app/core/state/game-registry.store.spec.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/core/state/services/catalog-client.ts](../../projects/guides-app/src/app/core/state/services/catalog-client.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/core/state/workspace.store.ts](../../projects/guides-app/src/app/core/state/workspace.store.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/features/administration/game-configuration/game-manager.spec.ts](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.spec.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/features/games/overview/game-dashboard.ts](../../projects/guides-app/src/app/features/games/overview/game-dashboard.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/features/games/progression/planner/pages/progression/progression.ts](../../projects/guides-app/src/app/features/games/progression/planner/pages/progression/progression.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-task-group.ts](../../projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-task-group.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/features/workspace/dashboard/pages/dashboard/dashboard.spec.ts](../../projects/guides-app/src/app/features/workspace/dashboard/pages/dashboard/dashboard.spec.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/features/workspace/dashboard/pages/dashboard/dashboard.ts](../../projects/guides-app/src/app/features/workspace/dashboard/pages/dashboard/dashboard.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/features/workspace/game-library/components/game-card.ts](../../projects/guides-app/src/app/features/workspace/game-library/components/game-card.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/features/workspace/game-library/pages/game-library.ts](../../projects/guides-app/src/app/features/workspace/game-library/pages/game-library.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/features/workspace/search/workspace-search.spec.ts](../../projects/guides-app/src/app/features/workspace/search/workspace-search.spec.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.spec.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.spec.ts) — Update affected contract consumer.
- [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts) — Update affected contract consumer.
- [projects/lib/enums/games.enum.ts](../../projects/lib/enums/games.enum.ts) — Update affected contract consumer.
- [projects/lib/types/dashboard.type.ts](../../projects/lib/types/dashboard.type.ts) — Update affected contract consumer.
- [projects/lib/types/games.type.ts](../../projects/lib/types/games.type.ts) — Update affected contract consumer.
- [projects/lib/types/version.type.ts](../../projects/lib/types/version.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/workspace.type.ts](../../projects/lib/types/workspace.type.ts) — Update affected contract consumer.
- [projects/middleware/src/modules/dashboard/dashboard.test.ts](../../projects/middleware/src/modules/dashboard/dashboard.test.ts) — Update affected contract consumer.
- [projects/middleware/src/modules/documents/achievements.test.ts](../../projects/middleware/src/modules/documents/achievements.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/character-document.test.ts](../../projects/middleware/src/modules/documents/character-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/character-document.ts](../../projects/middleware/src/modules/documents/character-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/entity-id.test.ts](../../projects/middleware/src/modules/documents/entity-id.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/game-configuration-document.test.ts](../../projects/middleware/src/modules/documents/game-configuration-document.test.ts) — Update affected contract consumer.
- [projects/middleware/src/modules/documents/game-configuration-document.ts](../../projects/middleware/src/modules/documents/game-configuration-document.ts) — Update affected contract consumer.
- [projects/middleware/src/modules/documents/game-document.test.ts](../../projects/middleware/src/modules/documents/game-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/game-document.ts](../../projects/middleware/src/modules/documents/game-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/inventory-document.test.ts](../../projects/middleware/src/modules/documents/inventory-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/inventory-document.ts](../../projects/middleware/src/modules/documents/inventory-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/main-quests/main-quest-document.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/main-quests/main-quest.test.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stored-document.types.ts](../../projects/middleware/src/modules/documents/stored-document.types.ts) — Update affected contract consumer.
- [projects/middleware/src/modules/documents/stories/content-reference.test.ts](../../projects/middleware/src/modules/documents/stories/content-reference.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/content-relationships.test.ts](../../projects/middleware/src/modules/documents/stories/content-relationships.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-checklist.test.ts](../../projects/middleware/src/modules/documents/stories/story-checklist.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-document.test.ts](../../projects/middleware/src/modules/documents/stories/story-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-document.ts](../../projects/middleware/src/modules/documents/stories/story-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-group-progress.test.ts](../../projects/middleware/src/modules/documents/stories/story-group-progress.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-preservation.test.ts](../../projects/middleware/src/modules/documents/stories/story-preservation.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-progress.service.ts](../../projects/middleware/src/modules/documents/stories/story-progress.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-redesign.test.ts](../../projects/middleware/src/modules/documents/stories/story-redesign.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-template.test.ts](../../projects/middleware/src/modules/documents/stories/story-template.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/template-conversion.test.ts](../../projects/middleware/src/modules/documents/stories/template-conversion.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/game-library/game-library.test.ts](../../projects/middleware/src/modules/game-library/game-library.test.ts) — Update affected contract consumer.
- [projects/middleware/src/modules/games/game-registry.test.ts](../../projects/middleware/src/modules/games/game-registry.test.ts) — Update affected contract consumer.
- [projects/middleware/src/modules/games/games.repository.ts](../../projects/middleware/src/modules/games/games.repository.ts) — Update affected contract consumer.

</details>

- [x] **[AR-T01-001] Record the existing GameDocument and GameRegistration baseline**
  - After: Start here.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Read the current GameDocument and GameRegistration declarations.
    - Record the existing fields without resetting their completed baseline.
  - Individual files: [AR-T01 file list](#files-ar-t01).
  - Completion recorded: 2026-12-28. Existing source baseline only; no live deployment or full feature acceptance is implied.
  <!-- notes:AR-T01-001 -->
Reviewed 2026-12-08: games.type.ts imports GameFeature and GameVisibility from games.enum.ts. Consumers, editor bindings, access checks and validators use the enum values. Farming remains supported. JSON/database values remain unchanged, so no data migration is required. Both files and their declarations are marked reviewed in data-types-tracker.md. Validation: 983 tests passed; middleware/parser type checks and UI production build passed; modified files have no lint errors. Repository lint has an unrelated no-bitwise error in projects/data-parser/src/sync/browser-source.ts:124. Remaining unknown content arrays and broader contract refactoring remain open; this review does not complete the Game Overview phase.
  Version review 2026-12-09: projects/lib/types/version.type.ts now documents the Version object and its title, optional versionNumber, optional releaseDate, and parsed patch-notes URL. The declaration and file are marked reviewed in data-types-tracker.md. Field types and optionality are unchanged; no runtime or database migration is required. This documentation review does not complete the broader Game Overview refactor.

**2026-12-28 baseline at 700aa30** — Reviewed `projects/lib/types/games.type.ts`, `projects/lib/types/version.type.ts` and `projects/lib/enums/games.enum.ts`. A question mark marks an optional field.

- `GameDocument` requires `gameId: string`, `version: Version`, `gameConfiguration: GameConfiguration` and `content`.
  - `Version` requires `title` and `url` strings. The optional fields are `version?: string` and `releaseDate?: string | Date | null`. The earlier note called the version field `versionNumber`.
  - All content fields are optional. Typed arrays are `achievements?: AchievementCategory[]`, `collectibles?: CollectibleCategory[]`, `characters?: Character[]` and `events?: Event[]`.
  - `inventory?: Inventory` holds an object. Only `plans`, `story` and `teams` still use `unknown[]`.
- `GameRegistration` adds `gameId: string` to the top-level fields of `GameConfiguration`. It excludes the document's version and content.
  - Required strings are `name`, `short`, `subtitle`, `description`, `icon`, `banner` and `color`. Optional timestamp strings are `createdAt` and `updatedAt`.
  - Other required fields are `genres: string[]`, `revision: number`, `visibility: GameVisibility` and `features: Partial<Record<GameFeature, GameFeatureConfig>>`.
  - Each configured feature requires `feature: GameFeature` and `visibility: GameVisibility`. Optional fields are `alias?: string` and `maps?: Array<{ title: string, url: string }>`.
  - Feature keys are achievements, characters, events, farming, inventory, plans, story and teams. Visibility values are editors and public.
  <!-- /notes:AR-T01-001 -->

- [x] **[AR-T01-002] Document the game configuration ownership boundary**
  - After: AR-T01-001.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Map the stored game document to its API responses.
    - Identify the owner of game identity, configuration and derived display values.
    - Record the contract boundary before changing consumers.
  - Individual files: [AR-T01 file list](#files-ar-t01).
  - Completion recorded: 2026-12-28. See evidence/decisions below.
  <!-- notes:AR-T01-002 -->
**Ownership baseline at dcfe4d7** — Reviewed 2026-12-28 before changing consumers.

| Owner | Stored data | API contract |
| --- | --- | --- |
| Game registry | Root `gameId` identifies the game. MongoDB uses `_gameId` for lookup and `_id` internally. | The same ID appears as `GameRegistration.gameId`, `GameSnapshot.id` and the game route parameter. Renaming a game leaves its ID unchanged. |
| Overview editor | `gameConfiguration` holds names, genres, artwork, color, visibility and feature settings. Middleware normalizes values and manages timestamps and configuration revision. | `GameRegistration` combines the root ID with the configuration. Editor creation uses `POST /api/games`. Updates use `PUT /api/games/:id/overview` with a matching body ID and `overview.revision`. |
| Shared catalog | Root `version`, nested `content`, character rules and catalog revision `_revision` belong to the game. | `GET /api/games/:id` returns a snapshot with `id`, `name`, `overview`, `revision`, decoded `entries` and optional inventory, character rules and event progress aliases. Editors send `revision`, `entries` and optional `characterRules` to `PUT /api/games/:id/catalog`. |
| Player | Account progress and library preferences have separate records. Guest progress stays in browser storage until imported. | `/api/me/progress` owns completion and quantities. `/api/me/game-library` owns personal library choices. Catalog saves reject player state. |

**Read and display rules**

- `GET /api/games` wraps snapshots in `games`. The library and editor registry endpoints under `/api/games` return registration lists instead. Only the registry route requires an editor.
- `GET /api/games/:id/parsed` exposes flattened parser data including version. The standard snapshot omits the root version. Keep the parsed response separate from the overview edit model.
- `GET /api/games/:id/workspace?feature=story` checks game and feature access and returns the game ID and feature. Visibility gates workspace access. Shared catalog reads remain public. Archiving sets editor visibility and preserves content.
- The snapshot name comes from `overview.name`. Navigation and search use a trimmed feature alias with the standard feature title as fallback. Feature groups and icons come from shared configuration code. The UI combines catalog entries with player state to calculate completion.
- Use the revision for the resource being edited. Overview, catalog and account progress each have their own revision. Keep legacy ID and configuration fallbacks in the storage adapter.

**Source files** — Under `projects/` review `lib/types/games.type.ts`, `common/workspace/game-overview.ts`, `common/workspace/workspace.ts` and `guides-app/src/app/layouts/main-layout/workspace.ts`. Under `projects/middleware/src/modules/` review `documents/game-configuration-document.ts`, `documents/game-document.ts`, `games/games.repository.ts`, `games/games.routes.ts`, `games/games.controller.ts`, `games/games.service.ts`, `progress/progress.service.ts` and `game-library/game-library.routes.ts`.
  <!-- /notes:AR-T01-002 -->

- [ ] **[AR-T01-003] Replace unknown game content arrays with domain contracts**
  - After: AR-T01-002.
  - Priority: p1.
  - Active queue: 1.
  - Tasks:
    - Match each content array to an existing domain type.
    - Replace unknown[] in GameDocument.content.
    - Update validators and affected imports.
    - Round-trip representative saved documents.
  - Individual files: [AR-T01 file list](#files-ar-t01).
  <!-- notes:AR-T01-003 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T01-003 -->

- [ ] **[AR-T01-004] Separate omitted features from empty enabled features**
  - After: AR-T01-003.
  - Priority: p1.
  - Active queue: 2.
  - Tasks:
    - Define missing feature keys as disabled.
    - Preserve empty arrays for enabled features.
    - Test enabling and disabling without deleting content.
  - Individual files: [AR-T01 file list](#files-ar-t01).
  <!-- notes:AR-T01-004 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T01-004 -->

- [ ] **[AR-T01-005] Normalize game and feature visibility semantics**
  - After: AR-T01-004.
  - Priority: p1.
  - Active queue: 3.
  - Tasks:
    - Define game visibility and feature visibility separately.
    - Check feature-map keys against embedded feature values.
    - Update the shared declarations and API validators.
  - Individual files: [AR-T01 file list](#files-ar-t01).
  <!-- notes:AR-T01-005 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T01-005 -->

- [ ] **[AR-T01-006] Specify revision and schema version meanings**
  - After: AR-T01-005.
  - Priority: p1.
  - Active queue: 4.
  - Tasks:
    - Name configuration, content and schema revisions.
    - Identify which revision protects each write.
    - Add stale-write fixtures for those boundaries.
  - Individual files: [AR-T01 file list](#files-ar-t01).
  <!-- notes:AR-T01-006 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T01-006 -->

- [ ] **[AR-T01-007] Keep game version values as strings**
  - After: AR-T01-006.
  - Priority: p1.
  - Active queue: 5.
  - Tasks:
    - Keep version identifiers as strings.
    - Test 1.0, 1.10 and named versions.
    - Preserve unknown release dates without inventing a value.
  - Individual files: [AR-T01 file list](#files-ar-t01).
  <!-- notes:AR-T01-007 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T01-007 -->

- [ ] **[AR-T01-008] Design a reversible game-document migration**
  - After: AR-T01-007.
  - Priority: p1.
  - Active queue: 6.
  - Tasks:
    - Specify old-to-new field mappings.
    - Create dry-run and rollback fixtures.
    - Preserve game IDs, content IDs and personal progress.
    - Require a verified backup before applying real data changes.
  - Individual files: [AR-T01 file list](#files-ar-t01).
  <!-- notes:AR-T01-008 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T01-008 -->

- [ ] **[AR-T01-009] Align game document runtime validation and serialization**
  - After: AR-T01-008.
  - Priority: p1.
  - Active queue: 7.
  - Tasks:
    - Align runtime validation with the agreed types.
    - Reject invalid feature keys and visibility values.
    - Round-trip persistence and API payloads.
  - Individual files: [AR-T01 file list](#files-ar-t01).
  <!-- notes:AR-T01-009 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T01-009 -->

- [ ] **[AR-T01-010] GATE review every Game Overview contract consumer**
  - After: AR-T01-009.
  - Priority: p1.
  - Active queue: 8.
  - Tasks:
    - Review every listed Game Overview consumer.
    - Run relevant migration and compatibility tests.
    - Run project type checks.
    - Record decisions in the type tracker and current implementation status.
  - Individual files: [AR-T01 file list](#files-ar-t01).
  <!-- notes:AR-T01-010 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T01-010 -->

### 02 - Data Types: shared content and account contracts

<a id="files-ar-t02"></a>
<details><summary>Individual files for AR-T02 (98)</summary>

- [docs/work-plans/data-types-tracker.md](../../docs/work-plans/data-types-tracker.md) — Review generated tracker.
- [projects/common/characters/character-progression.ts](../../projects/common/characters/character-progression.ts) — Review exported declaration; update affected contracts.
- [projects/common/dashboard/story-dashboard.ts](../../projects/common/dashboard/story-dashboard.ts) — Review exported declaration; update affected contracts.
- [projects/common/images/image-categories.ts](../../projects/common/images/image-categories.ts) — Review exported declaration; update affected contracts.
- [projects/common/inventory/inventory-crafting.ts](../../projects/common/inventory/inventory-crafting.ts) — Review exported declaration; update affected contracts.
- [projects/common/inventory/inventory-requirements.ts](../../projects/common/inventory/inventory-requirements.ts) — Review exported declaration; update affected contracts.
- [projects/common/player/player-progress.ts](../../projects/common/player/player-progress.ts) — Planned edit / compatibility check.
- [projects/common/player/progress-activity.ts](../../projects/common/player/progress-activity.ts) — Planned edit / compatibility check.
- [projects/common/player/teams.ts](../../projects/common/player/teams.ts) — Planned edit / compatibility check.
- [projects/common/quests/content-relationships.ts](../../projects/common/quests/content-relationships.ts) — Review exported declaration; update affected contracts.
- [projects/common/workspace/entity-id.ts](../../projects/common/workspace/entity-id.ts) — Review exported declaration; update affected contracts.
- [projects/common/workspace/game-overview.ts](../../projects/common/workspace/game-overview.ts) — Review exported declaration; update affected contracts.
- [projects/data-parser/src/sync/browser-source.ts](../../projects/data-parser/src/sync/browser-source.ts) — Review exported declaration; update affected contracts.
- [projects/data-parser/src/sync/collectible-review.ts](../../projects/data-parser/src/sync/collectible-review.ts) — Review exported declaration; update affected contracts.
- [projects/data-parser/src/sync/extract.ts](../../projects/data-parser/src/sync/extract.ts) — Review exported declaration; update affected contracts.
- [projects/data-parser/src/sync/runner.ts](../../projects/data-parser/src/sync/runner.ts) — Review exported declaration; update affected contracts.
- [projects/data-parser/src/sync/source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts) — Review exported declaration; update affected contracts.
- [projects/data-parser/src/sync/types.ts](../../projects/data-parser/src/sync/types.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/core/auth/auth.store.ts](../../projects/guides-app/src/app/core/auth/auth.store.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/core/state/workspace.store.ts](../../projects/guides-app/src/app/core/state/workspace.store.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-balance.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-balance.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-calendar.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-calendar.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-list.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-list.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-move.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-move.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-tasks.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-tasks.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-view-preferences.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-view-preferences.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/collection/characters/enums/characters.enum.ts](../../projects/guides-app/src/app/features/games/collection/characters/enums/characters.enum.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/collection/characters/types/character-display.type.ts](../../projects/guides-app/src/app/features/games/collection/characters/types/character-display.type.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/collection/inventory/models/inventory-model.ts](../../projects/guides-app/src/app/features/games/collection/inventory/models/inventory-model.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/guides/story/state/story-position.store.ts](../../projects/guides-app/src/app/features/games/guides/story/state/story-position.store.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-requirement-links.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-requirement-links.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-search.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-search.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/features/games/progression/farming/state/farming-preferences.ts](../../projects/guides-app/src/app/features/games/progression/farming/state/farming-preferences.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/models/types/index.ts](../../projects/guides-app/src/app/models/types/index.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/models/types/theme.type.ts](../../projects/guides-app/src/app/models/types/theme.type.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/shared/components/image-selector/image-library.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-library.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts) — Review exported declaration; update affected contracts.
- [projects/guides-app/src/app/shared/components/select/select.models.ts](../../projects/guides-app/src/app/shared/components/select/select.models.ts) — Review exported declaration; update affected contracts.
- [projects/lib/constants/gear-sources.constants.ts](../../projects/lib/constants/gear-sources.constants.ts) — Review exported declaration; update affected contracts.
- [projects/lib/constants/story-page-sources.constants.ts](../../projects/lib/constants/story-page-sources.constants.ts) — Review exported declaration; update affected contracts.
- [projects/lib/constants/story-video-sources.constants.ts](../../projects/lib/constants/story-video-sources.constants.ts) — Review exported declaration; update affected contracts.
- [projects/lib/enums/achievements.enum.ts](../../projects/lib/enums/achievements.enum.ts) — Review exported declaration; update affected contracts.
- [projects/lib/enums/equipment.enum.ts](../../projects/lib/enums/equipment.enum.ts) — Review exported declaration; update affected contracts.
- [projects/lib/enums/event-types.enum.ts](../../projects/lib/enums/event-types.enum.ts) — Review exported declaration; update affected contracts.
- [projects/lib/enums/games.enum.ts](../../projects/lib/enums/games.enum.ts) — Review exported declaration; update affected contracts.
- [projects/lib/enums/index.ts](../../projects/lib/enums/index.ts) — Planned edit / compatibility check.
- [projects/lib/enums/materials.enum.ts](../../projects/lib/enums/materials.enum.ts) — Review exported declaration; update affected contracts.
- [projects/lib/enums/story-tracking.enum.ts](../../projects/lib/enums/story-tracking.enum.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/achievements.type.ts](../../projects/lib/types/achievements.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/character-progress.type.ts](../../projects/lib/types/character-progress.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/character-rules.type.ts](../../projects/lib/types/character-rules.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/character.type.ts](../../projects/lib/types/character.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/collectibles.type.ts](../../projects/lib/types/collectibles.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/content-reference.type.ts](../../projects/lib/types/content-reference.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/content-review.type.ts](../../projects/lib/types/content-review.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/dashboard.type.ts](../../projects/lib/types/dashboard.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/data-collections.type.ts](../../projects/lib/types/data-collections.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/data-file.type.ts](../../projects/lib/types/data-file.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/event-progress-migration.type.ts](../../projects/lib/types/event-progress-migration.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/events.type.ts](../../projects/lib/types/events.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/farming-config.type.ts](../../projects/lib/types/farming-config.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/farming.type.ts](../../projects/lib/types/farming.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/game-image.type.ts](../../projects/lib/types/game-image.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/game-library.type.ts](../../projects/lib/types/game-library.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/games.type.ts](../../projects/lib/types/games.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/gear-source.type.ts](../../projects/lib/types/gear-source.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/index.ts](../../projects/lib/types/index.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/inventory-progress.type.ts](../../projects/lib/types/inventory-progress.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/inventory.type.ts](../../projects/lib/types/inventory.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/item.type.ts](../../projects/lib/types/item.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/player-progress.type.ts](../../projects/lib/types/player-progress.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/progression-control.type.ts](../../projects/lib/types/progression-control.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/redemption-code.type.ts](../../projects/lib/types/redemption-code.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/story-checklist.type.ts](../../projects/lib/types/story-checklist.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/story-content.type.ts](../../projects/lib/types/story-content.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/story-context.type.ts](../../projects/lib/types/story-context.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/story-group.type.ts](../../projects/lib/types/story-group.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/story-link-source.type.ts](../../projects/lib/types/story-link-source.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/story-template.type.ts](../../projects/lib/types/story-template.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/team.type.ts](../../projects/lib/types/team.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/version.type.ts](../../projects/lib/types/version.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/workspace.type.ts](../../projects/lib/types/workspace.type.ts) — Review exported declaration; update affected contracts.
- [projects/lib/types/world-quest.type.ts](../../projects/lib/types/world-quest.type.ts) — Review exported declaration; update affected contracts.
- [projects/middleware/src/app/app.types.ts](../../projects/middleware/src/app/app.types.ts) — Review exported declaration; update affected contracts.
- [projects/middleware/src/core/auth/auth.types.ts](../../projects/middleware/src/core/auth/auth.types.ts) — Review exported declaration; update affected contracts.
- [projects/middleware/src/modules/content-review/objectives.ts](../../projects/middleware/src/modules/content-review/objectives.ts) — Review exported declaration; update affected contracts.
- [projects/middleware/src/modules/documents/character-document.ts](../../projects/middleware/src/modules/documents/character-document.ts) — Review exported declaration; update affected contracts.
- [projects/middleware/src/modules/documents/stored-document.types.ts](../../projects/middleware/src/modules/documents/stored-document.types.ts) — Review exported declaration; update affected contracts.
- [projects/middleware/src/modules/game-library/game-library.repository.ts](../../projects/middleware/src/modules/game-library/game-library.repository.ts) — Review exported declaration; update affected contracts.
- [projects/middleware/src/modules/images/image-category-migration.ts](../../projects/middleware/src/modules/images/image-category-migration.ts) — Review exported declaration; update affected contracts.
- [projects/middleware/src/modules/progress/character-progress-document.ts](../../projects/middleware/src/modules/progress/character-progress-document.ts) — Review exported declaration; update affected contracts.
- [projects/middleware/src/modules/progress/progress.repository.ts](../../projects/middleware/src/modules/progress/progress.repository.ts) — Review exported declaration; update affected contracts.
- [projects/middleware/src/tests/helpers/cookie-auth.ts](../../projects/middleware/src/tests/helpers/cookie-auth.ts) — Review exported declaration; update affected contracts.

</details>

- [ ] **[AR-T02-001] Inventory every shared type and declaration export**
  - After: AR-T01-010.
  - Priority: p1.
  - Active queue: 9.
  - Tasks:
    - List exported declarations in every type file.
    - Record consumers and supporting validators.
    - Identify duplicate names and mixed responsibilities.
  - Individual files: [AR-T02 file list](#files-ar-t02).
  <!-- notes:AR-T02-001 -->
2026-12-09: Completed the achievements.type.ts review. AchievementCategory, Achievement and AchievementReward are marked reviewed in data-types-tracker.md. Achievement.type uses the shared AchievementType enum; shared definitions do not store per-user completion. This records file review completion; the broader shared-type inventory and refactoring gates remain open.

2026-12-09: Completed collectibles.type.ts review.
- CollectibleCategory and Collectible are marked reviewed in data-types-tracker.md.
- Category URLs, optional metadata preservation and introduced-version semantics are implemented.
- Validation: 217 parser tests; 15 Content Review tests; parser/middleware type checks; affected-file lint.
- Broader shared-type inventory and refactoring gates remain open.

2026-12-10: Completed events.type.ts review.
- Event, EventClassification and EventSchedule are marked reviewed in data-types-tracker.md.
- Review covers the shared event definition, classification, current-occurrence schedule and reset-clock fields.
- Broader event mapping/content review and shared-type refactoring tasks remain open.
  <!-- /notes:AR-T02-001 -->

- [ ] **[AR-T02-002] Split shared definitions from personal instances**
  - After: AR-T01-010, AR-T02-001.
  - Priority: p1.
  - Active queue: 10.
  - Tasks:
    - Separate shared definitions from account instances.
    - Document the owner of every stored field.
    - Test that shared imports cannot overwrite personal state.
  - Individual files: [AR-T02 file list](#files-ar-t02).
  <!-- notes:AR-T02-002 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T02-002 -->

- [ ] **[AR-T02-003] Name canonical material and inventory contracts**
  - After: AR-T01-010, AR-T02-002.
  - Priority: p1.
  - Active queue: 11.
  - Tasks:
    - Define material identities, quantities and categories.
    - Separate catalog definitions from owned counts.
    - Document any temporary Entry adapters.
  - Individual files: [AR-T02 file list](#files-ar-t02).
  <!-- notes:AR-T02-003 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T02-003 -->

- [ ] **[AR-T02-004] Name weapon and equipment definition and instance contracts**
  - After: AR-T01-010, AR-T02-003.
  - Priority: p1.
  - Active queue: 12.
  - Tasks:
    - Reuse existing equipment definitions and owned-copy IDs.
    - Separate weapon definitions from equipped instances.
    - Express game-specific slot and progression rules.
  - Individual files: [AR-T02 file list](#files-ar-t02).
  <!-- notes:AR-T02-004 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T02-004 -->

- [ ] **[AR-T02-005] Normalize character definition and collection contracts**
  - After: AR-T01-010, AR-T02-004.
  - Priority: p1.
  - Active queue: 13.
  - Tasks:
    - Separate shared character definitions from personal builds.
    - Review artwork, skills, ranks and experience costs against the shared character rules.
    - Round-trip incomplete imports through unrelated saves.
    - Preserve metadata, artwork, role IDs and review flags when rarity is unknown.
    - Preserve story and planner character references.
  - Individual files: [AR-T02 file list](#files-ar-t02).
  <!-- notes:AR-T02-005 -->
2026-12-14 - Migrated character cards, filters and details to feature-local display types. Cards emit IDs and use ownership and goal enums. Verified artwork fallbacks, classification filters and level progress. Follow the [character data unification checklist](character-unification.md) for contract design and mapping. 2026-12-15 - Removed character-editor.type.ts and migrated all imports. Covered rank IDs, EXP, rarity, skill types and equipment restrictions with round-trip tests.
  <!-- /notes:AR-T02-005 -->

- [ ] **[AR-T02-006] Normalize event definition and occurrence contracts**
  - After: AR-T01-010, AR-T02-005.
  - Priority: p1.
  - Active queue: 14.
  - Tasks:
    - Review canonical events.type.ts, enum authority and current consumers.
    - Separate broad type, subtype, recurrence, availability and retention.
    - Specify definitions, occurrences, server reset clocks and personal assignments.
    - Define per-game classification labels and source mappings.
    - Reuse stable content groups and row IDs for event objectives.
    - Preserve migration backups and read-only guest-progress recovery.
  - Individual files: [AR-T02 file list](#files-ar-t02).
  <!-- notes:AR-T02-006 -->
2026-12-10: Completed events.type.ts review.
- Event, EventClassification and EventSchedule are marked reviewed in data-types-tracker.md.
- Review covers the shared event definition, classification, current-occurrence schedule and reset-clock fields.
- Broader event mapping/content review and shared-type refactoring tasks remain open.
  <!-- /notes:AR-T02-006 -->

- [ ] **[AR-T02-007] Normalize quest group route and completion contracts**
  - After: AR-T01-010, AR-T02-006.
  - Priority: p1.
  - Active queue: 15.
  - Tasks:
    - Define row, header and route identities.
    - Define requirements and progression roles.
    - Preserve stored completion keys through adapters.
  - Individual files: [AR-T02 file list](#files-ar-t02).
  <!-- notes:AR-T02-007 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T02-007 -->

- [ ] **[AR-T02-008] Normalize team plan farming and dashboard contracts**
  - After: AR-T01-010, AR-T02-007.
  - Priority: p1.
  - Active queue: 16.
  - Tasks:
    - Separate team definitions, plans and farming projections.
    - Identify editable account goals.
    - Keep calculated shortages out of authoritative inventory counts.
  - Individual files: [AR-T02 file list](#files-ar-t02).
  <!-- notes:AR-T02-008 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T02-008 -->

- [ ] **[AR-T02-009] Validate account revision and conflict response contracts**
  - After: AR-T01-010, AR-T02-008.
  - Priority: p1.
  - Active queue: 17.
  - Tasks:
    - Define revision fields on write requests.
    - Define recoverable conflict responses.
    - Keep ownership authority on the server.
  - Individual files: [AR-T02 file list](#files-ar-t02).
  <!-- notes:AR-T02-009 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T02-009 -->

- [ ] **[AR-T02-010] GATE publish the shared content contract map**
  - After: AR-T01-010, AR-T02-009.
  - Priority: p1.
  - Active queue: 18.
  - Tasks:
    - Review every shared declaration and listed consumer.
    - Link each boundary type to its runtime validator.
    - Run old-save compatibility fixtures.
    - Publish the agreed contract map.
  - Individual files: [AR-T02 file list](#files-ar-t02).
  <!-- notes:AR-T02-010 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T02-010 -->

### 03 - Data Types: location, constants and runtime boundaries

<a id="files-ar-t03"></a>
<details><summary>Individual files for AR-T03 (105)</summary>

- [projects/common/achievements/achievement-catalog.ts](../../projects/common/achievements/achievement-catalog.ts) — Planned edit / compatibility check.
- [projects/common/achievements/achievement-rewards.ts](../../projects/common/achievements/achievement-rewards.ts) — Planned edit / compatibility check.
- [projects/common/achievements/achievements.ts](../../projects/common/achievements/achievements.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-catalog.ts](../../projects/common/characters/character-catalog.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-details.ts](../../projects/common/characters/character-details.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-equipment.ts](../../projects/common/characters/character-equipment.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-extension.ts](../../projects/common/characters/character-extension.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-materials.ts](../../projects/common/characters/character-materials.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-progression.ts](../../projects/common/characters/character-progression.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-rules.ts](../../projects/common/characters/character-rules.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-story.ts](../../projects/common/characters/character-story.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-values.ts](../../projects/common/characters/character-values.ts) — Planned edit / compatibility check.
- [projects/common/characters/characters.ts](../../projects/common/characters/characters.ts) — Planned edit / compatibility check.
- [projects/common/dashboard/dashboard-summary.ts](../../projects/common/dashboard/dashboard-summary.ts) — Planned edit / compatibility check.
- [projects/common/dashboard/story-dashboard.ts](../../projects/common/dashboard/story-dashboard.ts) — Planned edit / compatibility check.
- [projects/common/dashboard/story-progress.ts](../../projects/common/dashboard/story-progress.ts) — Planned edit / compatibility check.
- [projects/common/events/bonus-days.ts](../../projects/common/events/bonus-days.ts) — Planned edit / compatibility check.
- [projects/common/events/bonus-drops.ts](../../projects/common/events/bonus-drops.ts) — Planned edit / compatibility check.
- [projects/common/events/event-catalog-validation.ts](../../projects/common/events/event-catalog-validation.ts) — Planned edit / compatibility check.
- [projects/common/events/event-classification-review.ts](../../projects/common/events/event-classification-review.ts) — Planned edit / compatibility check.
- [projects/common/events/event-classification.ts](../../projects/common/events/event-classification.ts) — Planned edit / compatibility check.
- [projects/common/events/event-dates.ts](../../projects/common/events/event-dates.ts) — Planned edit / compatibility check.
- [projects/common/events/event-definition.ts](../../projects/common/events/event-definition.ts) — Planned edit / compatibility check.
- [projects/common/events/event-import.ts](../../projects/common/events/event-import.ts) — Planned edit / compatibility check.
- [projects/common/events/event-occurrence.ts](../../projects/common/events/event-occurrence.ts) — Planned edit / compatibility check.
- [projects/common/events/event-progress-migration.ts](../../projects/common/events/event-progress-migration.ts) — Planned edit / compatibility check.
- [projects/common/events/event-progress.ts](../../projects/common/events/event-progress.ts) — Planned edit / compatibility check.
- [projects/common/events/event-schedule-validation.ts](../../projects/common/events/event-schedule-validation.ts) — Planned edit / compatibility check.
- [projects/common/events/event-story.ts](../../projects/common/events/event-story.ts) — Planned edit / compatibility check.
- [projects/common/events/event-task-import.ts](../../projects/common/events/event-task-import.ts) — Planned edit / compatibility check.
- [projects/common/events/event-tasks.ts](../../projects/common/events/event-tasks.ts) — Planned edit / compatibility check.
- [projects/common/events/linked-events.ts](../../projects/common/events/linked-events.ts) — Planned edit / compatibility check.
- [projects/common/events/nte-classification.ts](../../projects/common/events/nte-classification.ts) — Planned edit / compatibility check.
- [projects/common/events/wuwa-classification.ts](../../projects/common/events/wuwa-classification.ts) — Planned edit / compatibility check.
- [projects/common/events/zzz-classification.ts](../../projects/common/events/zzz-classification.ts) — Planned edit / compatibility check.
- [projects/common/farming/farming-config.ts](../../projects/common/farming/farming-config.ts) — Planned edit / compatibility check.
- [projects/common/farming/farming.ts](../../projects/common/farming/farming.ts) — Planned edit / compatibility check.
- [projects/common/images/game-images.ts](../../projects/common/images/game-images.ts) — Planned edit / compatibility check.
- [projects/common/images/image-categories.ts](../../projects/common/images/image-categories.ts) — Planned edit / compatibility check.
- [projects/common/inventory/inventory-config.ts](../../projects/common/inventory/inventory-config.ts) — Planned edit / compatibility check.
- [projects/common/inventory/inventory-crafting.ts](../../projects/common/inventory/inventory-crafting.ts) — Planned edit / compatibility check.
- [projects/common/inventory/inventory-requirements.ts](../../projects/common/inventory/inventory-requirements.ts) — Planned edit / compatibility check.
- [projects/common/player/player-progress.ts](../../projects/common/player/player-progress.ts) — Planned edit / compatibility check.
- [projects/common/player/progress-activity.ts](../../projects/common/player/progress-activity.ts) — Planned edit / compatibility check.
- [projects/common/player/teams.ts](../../projects/common/player/teams.ts) — Planned edit / compatibility check.
- [projects/common/quests/content-reference.ts](../../projects/common/quests/content-reference.ts) — Planned edit / compatibility check.
- [projects/common/quests/content-relationships.ts](../../projects/common/quests/content-relationships.ts) — Planned edit / compatibility check.
- [projects/common/quests/game8-article-url.ts](../../projects/common/quests/game8-article-url.ts) — Planned edit / compatibility check.
- [projects/common/quests/main-quest.ts](../../projects/common/quests/main-quest.ts) — Planned edit / compatibility check.
- [projects/common/quests/shared-progress.ts](../../projects/common/quests/shared-progress.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-checklist.ts](../../projects/common/quests/story-checklist.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-content-types.ts](../../projects/common/quests/story-content-types.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-group-progress.ts](../../projects/common/quests/story-group-progress.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-guide.ts](../../projects/common/quests/story-guide.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-link-source.ts](../../projects/common/quests/story-link-source.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-links.ts](../../projects/common/quests/story-links.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-preservation.ts](../../projects/common/quests/story-preservation.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-template.ts](../../projects/common/quests/story-template.ts) — Planned edit / compatibility check.
- [projects/common/quests/template-conversion.ts](../../projects/common/quests/template-conversion.ts) — Planned edit / compatibility check.
- [projects/common/quests/wiki-article-url.ts](../../projects/common/quests/wiki-article-url.ts) — Planned edit / compatibility check.
- [projects/common/quests/world-quest.ts](../../projects/common/quests/world-quest.ts) — Planned edit / compatibility check.
- [projects/common/quests/youtube-review-policy.ts](../../projects/common/quests/youtube-review-policy.ts) — Planned edit / compatibility check.
- [projects/common/quests/youtube-video.ts](../../projects/common/quests/youtube-video.ts) — Planned edit / compatibility check.
- [projects/common/testing/achievement-fixture.ts](../../projects/common/testing/achievement-fixture.ts) — Planned edit / compatibility check.
- [projects/common/testing/event-fixture.ts](../../projects/common/testing/event-fixture.ts) — Planned edit / compatibility check.
- [projects/common/testing/story-checklist-fixture.ts](../../projects/common/testing/story-checklist-fixture.ts) — Planned edit / compatibility check.
- [projects/common/tsconfig.common.json](../../projects/common/tsconfig.common.json) — Planned edit / compatibility check.
- [projects/common/tsconfig.lint.json](../../projects/common/tsconfig.lint.json) — Planned edit / compatibility check.
- [projects/common/workspace/entity-id.ts](../../projects/common/workspace/entity-id.ts) — Planned edit / compatibility check.
- [projects/common/workspace/game-library.ts](../../projects/common/workspace/game-library.ts) — Planned edit / compatibility check.
- [projects/common/workspace/game-overview.ts](../../projects/common/workspace/game-overview.ts) — Planned edit / compatibility check.
- [projects/common/workspace/source-id.ts](../../projects/common/workspace/source-id.ts) — Planned edit / compatibility check.
- [projects/common/workspace/workspace.ts](../../projects/common/workspace/workspace.ts) — Planned edit / compatibility check.
- [projects/lib/constants/achievement-rewards.constants.ts](../../projects/lib/constants/achievement-rewards.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/achievement-sources.constants.ts](../../projects/lib/constants/achievement-sources.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/auth0-config.constants.ts](../../projects/lib/constants/auth0-config.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/date.constants.ts](../../projects/lib/constants/date.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/event-schedules.constants.ts](../../projects/lib/constants/event-schedules.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/gear-sources.constants.ts](../../projects/lib/constants/gear-sources.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/image-category.constants.ts](../../projects/lib/constants/image-category.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/image-recommendations.constants.ts](../../projects/lib/constants/image-recommendations.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/index.ts](../../projects/lib/constants/index.ts) — Planned edit / compatibility check.
- [projects/lib/constants/story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/story-group-icons.constants.ts](../../projects/lib/constants/story-group-icons.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/story-link-sources.constants.ts](../../projects/lib/constants/story-link-sources.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/story-page-sources.constants.ts](../../projects/lib/constants/story-page-sources.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/story-preservation.constants.ts](../../projects/lib/constants/story-preservation.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/story-requirements.constants.ts](../../projects/lib/constants/story-requirements.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/story-video-exclusions.constants.ts](../../projects/lib/constants/story-video-exclusions.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/story-video-sources.constants.ts](../../projects/lib/constants/story-video-sources.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/team.constants.ts](../../projects/lib/constants/team.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/wiki-domains.ts](../../projects/lib/constants/wiki-domains.ts) — Planned edit / compatibility check.
- [projects/lib/constants/workspace.constants.ts](../../projects/lib/constants/workspace.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/world-quest.constants.ts](../../projects/lib/constants/world-quest.constants.ts) — Planned edit / compatibility check.
- [projects/lib/enums/achievements.enum.ts](../../projects/lib/enums/achievements.enum.ts) — Planned edit / compatibility check.
- [projects/lib/enums/equipment.enum.ts](../../projects/lib/enums/equipment.enum.ts) — Planned edit / compatibility check.
- [projects/lib/enums/event-types.enum.ts](../../projects/lib/enums/event-types.enum.ts) — Planned edit / compatibility check.
- [projects/lib/enums/games.enum.ts](../../projects/lib/enums/games.enum.ts) — Planned edit / compatibility check.
- [projects/lib/enums/index.ts](../../projects/lib/enums/index.ts) — Planned edit / compatibility check.
- [projects/lib/enums/materials.enum.ts](../../projects/lib/enums/materials.enum.ts) — Planned edit / compatibility check.
- [projects/lib/enums/story-tracking.enum.ts](../../projects/lib/enums/story-tracking.enum.ts) — Planned edit / compatibility check.
- [projects/lib/types/index.ts](../../projects/lib/types/index.ts) — Planned edit / compatibility check.
- [tooling/eslint/project-boundaries.mjs](../../tooling/eslint/project-boundaries.mjs) — Planned edit / compatibility check.
- [tooling/eslint/project-boundaries.test.mjs](../../tooling/eslint/project-boundaries.test.mjs) — Planned edit / compatibility check.
- [tsconfig.json](../../tsconfig.json) — Planned edit / compatibility check.

</details>

- [ ] **[AR-T03-001] Agree domain folder and naming conventions**
  - After: AR-T02-010.
  - Priority: p1.
  - Active queue: 19.
  - Tasks:
    - Choose domain folders for declarations and constants.
    - Choose locations for pure helpers and adapters.
    - Record naming rules before moving files.
  - Individual files: [AR-T03 file list](#files-ar-t03).
  <!-- notes:AR-T03-001 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T03-001 -->

- [ ] **[AR-T03-002] Move declarations into owned lib domains incrementally**
  - After: AR-T02-010, AR-T03-001.
  - Priority: p1.
  - Active queue: 20.
  - Tasks:
    - Move one domain at a time.
    - Update imports and public exports.
    - Retain temporary compatibility shims where required.
  - Individual files: [AR-T03 file list](#files-ar-t03).
  <!-- notes:AR-T03-002 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T03-002 -->

- [ ] **[AR-T03-003] Separate compatibility Entry from canonical models**
  - After: AR-T02-010, AR-T03-002.
  - Priority: p1.
  - Active queue: 21.
  - Tasks:
    - List remaining Entry consumers.
    - Move each consumer through an explicit adapter.
    - Give the compatibility type an evidence-based retirement condition.
  - Individual files: [AR-T03 file list](#files-ar-t03).
  <!-- notes:AR-T03-003 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T03-003 -->

- [ ] **[AR-T03-004] Consolidate duplicate constants and enum terminology**
  - After: AR-T02-010, AR-T03-003.
  - Priority: p1.
  - Active queue: 22.
  - Tasks:
    - Find repeated feature, event, icon and date definitions.
    - Choose one authority for each concern.
    - Update consumers and remove proven duplicates.
  - Individual files: [AR-T03 file list](#files-ar-t03).
  <!-- notes:AR-T03-004 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T03-004 -->

- [ ] **[AR-T03-005] Review type barrels and import cycles**
  - After: AR-T02-010, AR-T03-004.
  - Priority: p1.
  - Active queue: 23.
  - Tasks:
    - Review barrel exports.
    - Check import cycles.
    - Keep backend and Angular runtime code out of shared declarations.
  - Individual files: [AR-T03 file list](#files-ar-t03).
  <!-- notes:AR-T03-005 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T03-005 -->

- [ ] **[AR-T03-006] Make boundary validation authoritative**
  - After: AR-T02-010, AR-T03-005.
  - Priority: p1.
  - Active queue: 24.
  - Tasks:
    - Identify external JSON, storage and database boundaries.
    - Validate unknown input at each boundary.
    - Replace unchecked casts with validated conversions.
  - Individual files: [AR-T03 file list](#files-ar-t03).
  <!-- notes:AR-T03-006 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T03-006 -->

- [ ] **[AR-T03-007] Replace unsafe any and misleading unknown casts**
  - After: AR-T02-010, AR-T03-006.
  - Priority: p1.
  - Active queue: 25.
  - Tasks:
    - Find unsafe any values and unknown-to-domain assertions.
    - Add narrow predicates for external payloads.
    - Keep unresolved payloads unknown until validated.
  - Individual files: [AR-T03 file list](#files-ar-t03).
  <!-- notes:AR-T03-007 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T03-007 -->

- [ ] **[AR-T03-008] Keep per-game rules data-driven**
  - After: AR-T02-010, AR-T03-007.
  - Priority: p1.
  - Active queue: 26.
  - Tasks:
    - Move per-game limits and progression rules into shared configuration.
    - Remove duplicated UI assumptions.
    - Test unsupported and missing-rule cases.
  - Individual files: [AR-T03 file list](#files-ar-t03).
  <!-- notes:AR-T03-008 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T03-008 -->

- [ ] **[AR-T03-009] Update aliases build configs and type-check scopes**
  - After: AR-T02-010, AR-T03-008.
  - Priority: p1.
  - Active queue: 27.
  - Tasks:
    - Verify @lib and @common resolution in each project.
    - Update lint and test TSConfigs after moves.
    - Check the packaged application and parser imports.
  - Individual files: [AR-T03 file list](#files-ar-t03).
  <!-- notes:AR-T03-009 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T03-009 -->

- [ ] **[AR-T03-010] GATE close the declaration and constants pass**
  - After: AR-T02-010, AR-T03-009.
  - Priority: p1.
  - Active queue: 28.
  - Tasks:
    - Review the declaration and constant file lists.
    - Run lint, type checks, tests and builds.
    - Record unresolved compatibility exceptions.
    - Approve stable contracts before parser or feature refactoring.
  - Individual files: [AR-T03 file list](#files-ar-t03).
  <!-- notes:AR-T03-010 -->
_Add evidence or decisions here._
  <!-- /notes:AR-T03-010 -->

### 04 - Shared personal ESLint configuration

<a id="files-ar-lnt"></a>
<details><summary>Individual files for AR-LNT (22)</summary>

- [../eslint-config-personal/eslint/eslint-config-angular-template.mjs](../../../eslint-config-personal/eslint/eslint-config-angular-template.mjs) — Update shared package.
- [../eslint-config-personal/eslint/eslint-config-angular.mjs](../../../eslint-config-personal/eslint/eslint-config-angular.mjs) — Update shared package.
- [../eslint-config-personal/eslint/eslint-config-root.mjs](../../../eslint-config-personal/eslint/eslint-config-root.mjs) — Update shared package.
- [../eslint-config-personal/eslint/eslint-config-vitest.mjs](../../../eslint-config-personal/eslint/eslint-config-vitest.mjs) — Proposed new file (not created yet).
- [../eslint-config-personal/eslint/rules-angular-template.mjs](../../../eslint-config-personal/eslint/rules-angular-template.mjs) — Update shared package.
- [../eslint-config-personal/eslint/rules-angular.mjs](../../../eslint-config-personal/eslint/rules-angular.mjs) — Update shared package.
- [../eslint-config-personal/eslint/rules-root.mjs](../../../eslint-config-personal/eslint/rules-root.mjs) — Update shared package.
- [../eslint-config-personal/eslint/rules-vitest.mjs](../../../eslint-config-personal/eslint/rules-vitest.mjs) — Proposed new file (not created yet).
- [../eslint-config-personal/package.json](../../../eslint-config-personal/package.json) — Update shared package.
- [../eslint-config-personal/README.md](../../../eslint-config-personal/README.md) — Update shared package.
- [../eslint-config-personal/test/config.test.mjs](../../../eslint-config-personal/test/config.test.mjs) — Proposed new file (not created yet).
- [eslint.config.js](../../eslint.config.js) — Planned edit / compatibility check.
- [package-lock.json](../../package-lock.json) — Planned edit / compatibility check.
- [package.json](../../package.json) — Planned edit / compatibility check.
- [projects/common/tsconfig.lint.json](../../projects/common/tsconfig.lint.json) — Planned edit / compatibility check.
- [projects/data-parser/tsconfig.lint.json](../../projects/data-parser/tsconfig.lint.json) — Planned edit / compatibility check.
- [projects/guides-app/tsconfig.lint.json](../../projects/guides-app/tsconfig.lint.json) — Planned edit / compatibility check.
- [projects/lib/tsconfig.lint.json](../../projects/lib/tsconfig.lint.json) — Planned edit / compatibility check.
- [projects/middleware/tsconfig.lint.json](../../projects/middleware/tsconfig.lint.json) — Planned edit / compatibility check.
- [tooling/eslint/project-boundaries.mjs](../../tooling/eslint/project-boundaries.mjs) — Planned edit / compatibility check.
- [tooling/eslint/project-boundaries.test.mjs](../../tooling/eslint/project-boundaries.test.mjs) — Planned edit / compatibility check.
- [tooling/eslint/shared-config.test.mjs](../../tooling/eslint/shared-config.test.mjs) — Proposed new file (not created yet).

</details>

- [ ] **[AR-LNT-001] Record the shared ESLint package as the primary rule source**
  - After: AR-T03-010.
  - Priority: p2.
  - Active queue: 29.
  - Tasks:
    - Use ../eslint-config-personal as the development source.
    - Record its existing exports and installed-version differences.
    - Keep the application config as a thin adapter.
  - Individual files: [AR-LNT file list](#files-ar-lnt).
  <!-- notes:AR-LNT-001 -->
_Add evidence or decisions here._
  <!-- /notes:AR-LNT-001 -->

- [ ] **[AR-LNT-002] Make shared-config installation reproducible**
  - After: AR-T03-010, AR-LNT-001.
  - Priority: p2.
  - Active queue: 30.
  - Tasks:
    - Choose a published version or immutable Git commit.
    - Update package.json and package-lock.json.
    - Prove npm ci works without the sibling checkout or personal SSH state.
  - Individual files: [AR-LNT file list](#files-ar-lnt).
  <!-- notes:AR-LNT-002 -->
_Add evidence or decisions here._
  <!-- /notes:AR-LNT-002 -->

- [ ] **[AR-LNT-003] Update shared package dependencies and compatibility**
  - After: AR-T03-010, AR-LNT-002.
  - Priority: p2.
  - Active queue: 31.
  - Tasks:
    - Align supported ESLint, TypeScript, angular-eslint and JSDoc versions.
    - Declare directly imported packages.
    - Test the exported config arrays before adopting them.
  - Individual files: [AR-LNT file list](#files-ar-lnt).
  <!-- notes:AR-LNT-003 -->
_Add evidence or decisions here._
  <!-- /notes:AR-LNT-003 -->

- [ ] **[AR-LNT-004] Scope Angular rules to the Angular app**
  - After: AR-T03-010, AR-LNT-003.
  - Priority: p2.
  - Active queue: 32.
  - Tasks:
    - Apply Angular presets only to guides-app TypeScript and templates.
    - Keep inline-template extraction.
    - Override app selector defaults with the existing gg conventions.
  - Individual files: [AR-LNT file list](#files-ar-lnt).
  <!-- notes:AR-LNT-004 -->
_Add evidence or decisions here._
  <!-- /notes:AR-LNT-004 -->

- [ ] **[AR-LNT-005] Preserve typed linting for every TypeScript project**
  - After: AR-T03-010, AR-LNT-004.
  - Priority: p2.
  - Active queue: 33.
  - Tasks:
    - Set tsconfigRootDir in the consumer.
    - Test shared lib, common, middleware, parser and UI TSConfigs.
    - Include tests.
    - Keep type-aware checking enabled.
  - Individual files: [AR-LNT file list](#files-ar-lnt).
  <!-- notes:AR-LNT-005 -->
_Add evidence or decisions here._
  <!-- /notes:AR-LNT-005 -->

- [ ] **[AR-LNT-006] Provide the correct Vitest and Node test adapters**
  - After: AR-T03-010, AR-LNT-005.
  - Priority: p2.
  - Active queue: 34.
  - Tasks:
    - Add a Vitest export to the shared package.
    - Scope Vitest globals and rules to Vitest files.
    - Keep Node test files separate.
    - Do not import the Jest preset here.
  - Individual files: [AR-LNT file list](#files-ar-lnt).
  <!-- notes:AR-LNT-006 -->
_Add evidence or decisions here._
  <!-- /notes:AR-LNT-006 -->

- [ ] **[AR-LNT-007] Keep local boundary and environment rules explicit**
  - After: AR-T03-010, AR-LNT-006.
  - Priority: p2.
  - Active queue: 35.
  - Tasks:
    - Retain project-boundaries.mjs after shared presets.
    - Define Node and browser globals by file scope.
    - Exclude dependencies, builds, databases, backups and caches.
  - Individual files: [AR-LNT file list](#files-ar-lnt).
  <!-- notes:AR-LNT-007 -->
_Add evidence or decisions here._
  <!-- /notes:AR-LNT-007 -->

- [ ] **[AR-LNT-008] Replace copied application rules with narrow overrides**
  - After: AR-T03-010, AR-LNT-007.
  - Priority: p2.
  - Active queue: 36.
  - Tasks:
    - Import the shared root and Angular exports.
    - Remove duplicate local rule blocks.
    - Document each remaining override and its owner.
  - Individual files: [AR-LNT file list](#files-ar-lnt).
  <!-- notes:AR-LNT-008 -->
_Add evidence or decisions here._
  <!-- /notes:AR-LNT-008 -->

- [ ] **[AR-LNT-009] Resolve rule failures without hiding correctness problems**
  - After: AR-T03-010, AR-LNT-008.
  - Priority: p2.
  - Active queue: 37.
  - Tasks:
    - Fix parser and project-association failures first.
    - Apply the agreed shared style rules in isolated changes.
    - Record warnings explicitly.
    - Do not disable required CI failures.
  - Individual files: [AR-LNT file list](#files-ar-lnt).
  <!-- notes:AR-LNT-009 -->
_Add evidence or decisions here._
  <!-- /notes:AR-LNT-009 -->

- [ ] **[AR-LNT-010] GATE accept the shared ESLint integration**
  - After: AR-T03-010, AR-LNT-009.
  - Priority: p1.
  - Active queue: 38.
  - Tasks:
    - Print effective configs for representative files.
    - Run lint, type checks, tests and builds.
    - Verify clean installation and no Jest-only rules in this app.
  - Individual files: [AR-LNT file list](#files-ar-lnt).
  <!-- notes:AR-LNT-010 -->
_Add evidence or decisions here._
  <!-- /notes:AR-LNT-010 -->

### 05 - Data Parsers: refactor the existing pipeline

<a id="files-ar-par"></a>
<details><summary>Individual files for AR-PAR (116)</summary>

- [projects/common/events/bonus-days.ts](../../projects/common/events/bonus-days.ts) — Planned edit / compatibility check.
- [projects/common/events/bonus-drops.ts](../../projects/common/events/bonus-drops.ts) — Planned edit / compatibility check.
- [projects/common/events/event-catalog-validation.ts](../../projects/common/events/event-catalog-validation.ts) — Planned edit / compatibility check.
- [projects/common/events/event-classification-review.ts](../../projects/common/events/event-classification-review.ts) — Planned edit / compatibility check.
- [projects/common/events/event-classification.ts](../../projects/common/events/event-classification.ts) — Planned edit / compatibility check.
- [projects/common/events/event-dates.ts](../../projects/common/events/event-dates.ts) — Planned edit / compatibility check.
- [projects/common/events/event-definition.ts](../../projects/common/events/event-definition.ts) — Planned edit / compatibility check.
- [projects/common/events/event-import.ts](../../projects/common/events/event-import.ts) — Planned edit / compatibility check.
- [projects/common/events/event-occurrence.ts](../../projects/common/events/event-occurrence.ts) — Planned edit / compatibility check.
- [projects/common/events/event-progress-migration.ts](../../projects/common/events/event-progress-migration.ts) — Planned edit / compatibility check.
- [projects/common/events/event-progress.ts](../../projects/common/events/event-progress.ts) — Planned edit / compatibility check.
- [projects/common/events/event-schedule-validation.ts](../../projects/common/events/event-schedule-validation.ts) — Planned edit / compatibility check.
- [projects/common/events/event-story.ts](../../projects/common/events/event-story.ts) — Planned edit / compatibility check.
- [projects/common/events/event-task-import.ts](../../projects/common/events/event-task-import.ts) — Planned edit / compatibility check.
- [projects/common/events/event-tasks.ts](../../projects/common/events/event-tasks.ts) — Planned edit / compatibility check.
- [projects/common/events/linked-events.ts](../../projects/common/events/linked-events.ts) — Planned edit / compatibility check.
- [projects/common/events/nte-classification.ts](../../projects/common/events/nte-classification.ts) — Planned edit / compatibility check.
- [projects/common/events/wuwa-classification.ts](../../projects/common/events/wuwa-classification.ts) — Planned edit / compatibility check.
- [projects/common/events/zzz-classification.ts](../../projects/common/events/zzz-classification.ts) — Planned edit / compatibility check.
- [projects/data-parser/config/arknights-endfield.json](../../projects/data-parser/config/arknights-endfield.json) — Planned edit / compatibility check.
- [projects/data-parser/config/fate-grand-order.json](../../projects/data-parser/config/fate-grand-order.json) — Planned edit / compatibility check.
- [projects/data-parser/config/genshin-impact.json](../../projects/data-parser/config/genshin-impact.json) — Planned edit / compatibility check.
- [projects/data-parser/config/girls-frontline-2.json](../../projects/data-parser/config/girls-frontline-2.json) — Planned edit / compatibility check.
- [projects/data-parser/config/honkai-star-rail.json](../../projects/data-parser/config/honkai-star-rail.json) — Planned edit / compatibility check.
- [projects/data-parser/config/neverness-to-everness.json](../../projects/data-parser/config/neverness-to-everness.json) — Planned edit / compatibility check.
- [projects/data-parser/config/silver-palace.json](../../projects/data-parser/config/silver-palace.json) — Planned edit / compatibility check.
- [projects/data-parser/config/wuthering-waves.json](../../projects/data-parser/config/wuthering-waves.json) — Planned edit / compatibility check.
- [projects/data-parser/config/zenless-zone-zero.json](../../projects/data-parser/config/zenless-zone-zero.json) — Planned edit / compatibility check.
- [projects/data-parser/Dockerfile](../../projects/data-parser/Dockerfile) — Planned edit / compatibility check.
- [projects/data-parser/scripts/endfield-items.mjs](../../projects/data-parser/scripts/endfield-items.mjs) — Planned edit / compatibility check.
- [projects/data-parser/scripts/event-task-policy.mjs](../../projects/data-parser/scripts/event-task-policy.mjs) — Planned edit / compatibility check.
- [projects/data-parser/scripts/event-task-scope.mjs](../../projects/data-parser/scripts/event-task-scope.mjs) — Planned edit / compatibility check.
- [projects/data-parser/scripts/event-tasks.mjs](../../projects/data-parser/scripts/event-tasks.mjs) — Planned edit / compatibility check.
- [projects/data-parser/scripts/event-tasks.test.mjs](../../projects/data-parser/scripts/event-tasks.test.mjs) — Planned edit / compatibility check.
- [projects/data-parser/scripts/fgo-walkthrough.mjs](../../projects/data-parser/scripts/fgo-walkthrough.mjs) — Planned edit / compatibility check.
- [projects/data-parser/scripts/fgo-walkthrough.test.mjs](../../projects/data-parser/scripts/fgo-walkthrough.test.mjs) — Planned edit / compatibility check.
- [projects/data-parser/scripts/import-event-tasks.mjs](../../projects/data-parser/scripts/import-event-tasks.mjs) — Planned edit / compatibility check.
- [projects/data-parser/scripts/redemption-codes.mjs](../../projects/data-parser/scripts/redemption-codes.mjs) — Planned edit / compatibility check.
- [projects/data-parser/scripts/review-event-tasks.mjs](../../projects/data-parser/scripts/review-event-tasks.mjs) — Planned edit / compatibility check.
- [projects/data-parser/sources/collectibles.json](../../projects/data-parser/sources/collectibles.json) — Planned edit / compatibility check.
- [projects/data-parser/src/main.ts](../../projects/data-parser/src/main.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/services/data-service.spec.ts](../../projects/data-parser/src/services/data-service.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/services/data-service.ts](../../projects/data-parser/src/services/data-service.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/services/index.ts](../../projects/data-parser/src/services/index.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/services/logger.ts](../../projects/data-parser/src/services/logger.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/services/schema-validator.spec.ts](../../projects/data-parser/src/services/schema-validator.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/services/schema-validator.ts](../../projects/data-parser/src/services/schema-validator.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/services/utils.spec.ts](../../projects/data-parser/src/services/utils.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/services/utils.ts](../../projects/data-parser/src/services/utils.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/achievement-source.spec.ts](../../projects/data-parser/src/sync/achievement-source.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/achievement-source.ts](../../projects/data-parser/src/sync/achievement-source.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/browser-source.ts](../../projects/data-parser/src/sync/browser-source.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/collectible-review.spec.ts](../../projects/data-parser/src/sync/collectible-review.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/collectible-review.ts](../../projects/data-parser/src/sync/collectible-review.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/endfield-event-details.spec.ts](../../projects/data-parser/src/sync/endfield-event-details.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/endfield-event-details.ts](../../projects/data-parser/src/sync/endfield-event-details.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/endfield-items.spec.ts](../../projects/data-parser/src/sync/endfield-items.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/endfield-items.ts](../../projects/data-parser/src/sync/endfield-items.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/event-dates.spec.ts](../../projects/data-parser/src/sync/event-dates.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/event-source.ts](../../projects/data-parser/src/sync/event-source.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/event-task-import.spec.ts](../../projects/data-parser/src/sync/event-task-import.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/extract.ts](../../projects/data-parser/src/sync/extract.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/game-profiles.ts](../../projects/data-parser/src/sync/game-profiles.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/game-sync.ts](../../projects/data-parser/src/sync/game-sync.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/gear-icons.spec.ts](../../projects/data-parser/src/sync/gear-icons.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/gear-icons.ts](../../projects/data-parser/src/sync/gear-icons.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/gear-review.spec.ts](../../projects/data-parser/src/sync/gear-review.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/gear-review.ts](../../projects/data-parser/src/sync/gear-review.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/genshin-event-types.spec.ts](../../projects/data-parser/src/sync/genshin-event-types.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/genshin-event-types.ts](../../projects/data-parser/src/sync/genshin-event-types.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/hsr-achievement-source.spec.ts](../../projects/data-parser/src/sync/hsr-achievement-source.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/index-sources.ts](../../projects/data-parser/src/sync/index-sources.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/infobox.ts](../../projects/data-parser/src/sync/infobox.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/recurring-events.ts](../../projects/data-parser/src/sync/recurring-events.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/redemption-codes.spec.ts](../../projects/data-parser/src/sync/redemption-codes.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/redemption-codes.ts](../../projects/data-parser/src/sync/redemption-codes.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/retry-queue.spec.ts](../../projects/data-parser/src/sync/retry-queue.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/retry-queue.ts](../../projects/data-parser/src/sync/retry-queue.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/run-report.spec.ts](../../projects/data-parser/src/sync/run-report.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/run-report.ts](../../projects/data-parser/src/sync/run-report.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/runner.ts](../../projects/data-parser/src/sync/runner.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/silver-palace.spec.ts](../../projects/data-parser/src/sync/silver-palace.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/silver-palace.ts](../../projects/data-parser/src/sync/silver-palace.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/source-archive.spec.ts](../../projects/data-parser/src/sync/source-archive.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/source-archive.ts](../../projects/data-parser/src/sync/source-archive.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/source-health.spec.ts](../../projects/data-parser/src/sync/source-health.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/source-health.ts](../../projects/data-parser/src/sync/source-health.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/source-id.ts](../../projects/data-parser/src/sync/source-id.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/story-source-review.spec.ts](../../projects/data-parser/src/sync/story-source-review.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/story-source-review.ts](../../projects/data-parser/src/sync/story-source-review.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/sync.spec.ts](../../projects/data-parser/src/sync/sync.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/types.ts](../../projects/data-parser/src/sync/types.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/weekly-review.spec.ts](../../projects/data-parser/src/sync/weekly-review.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/weekly-review.ts](../../projects/data-parser/src/sync/weekly-review.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/wuwa-event-types.spec.ts](../../projects/data-parser/src/sync/wuwa-event-types.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/wuwa-event-types.ts](../../projects/data-parser/src/sync/wuwa-event-types.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/wuwa-supplement.ts](../../projects/data-parser/src/sync/wuwa-supplement.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/youtube-sources.ts](../../projects/data-parser/src/sync/youtube-sources.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/youtube-story-review.spec.ts](../../projects/data-parser/src/sync/youtube-story-review.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/youtube-story-review.ts](../../projects/data-parser/src/sync/youtube-story-review.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/zzz-achievement-source.spec.ts](../../projects/data-parser/src/sync/zzz-achievement-source.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/zzz-event-types.spec.ts](../../projects/data-parser/src/sync/zzz-event-types.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/zzz-event-types.ts](../../projects/data-parser/src/sync/zzz-event-types.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/zzz-source-subtype.ts](../../projects/data-parser/src/sync/zzz-source-subtype.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/test/browser-smoke.ts](../../projects/data-parser/src/test/browser-smoke.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/test/mocks/chalk.ts](../../projects/data-parser/src/test/mocks/chalk.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/test/mocks/puppeteer.ts](../../projects/data-parser/src/test/mocks/puppeteer.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/weekly.ts](../../projects/data-parser/src/weekly.ts) — Planned edit / compatibility check.
- [projects/data-parser/tsconfig.app.json](../../projects/data-parser/tsconfig.app.json) — Planned edit / compatibility check.
- [projects/data-parser/tsconfig.json](../../projects/data-parser/tsconfig.json) — Planned edit / compatibility check.
- [projects/data-parser/tsconfig.lint.json](../../projects/data-parser/tsconfig.lint.json) — Planned edit / compatibility check.
- [projects/data-parser/tsconfig.spec.json](../../projects/data-parser/tsconfig.spec.json) — Planned edit / compatibility check.
- [projects/data-parser/vitest.config.ts](../../projects/data-parser/vitest.config.ts) — Planned edit / compatibility check.
- [projects/lib/types/data-collections.type.ts](../../projects/lib/types/data-collections.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/data-file.type.ts](../../projects/lib/types/data-file.type.ts) — Planned edit / compatibility check.

</details>

- [ ] **[AR-PAR-001] Record active sync versus legacy parser entry points**
  - After: AR-T03-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 79.
  - Tasks:
    - main.ts delegates to sync/runner.ts.
    - Unused legacy/parsers has been removed.
    - record the active adapters, fixture coverage and retained browser executable dependencies.
  - Individual files: [AR-PAR file list](#files-ar-par).
  <!-- notes:AR-PAR-001 -->
2026-12-06: main.ts delegates to sync/runner.ts. Active adapters emit canonical Event definitions. The unused legacy parser directory was removed after reference checks.
  <!-- /notes:AR-PAR-001 -->

- [ ] **[AR-PAR-002] Centralize parser configuration and capability schemas**
  - After: AR-T03-010, AR-LNT-010, AR-PAR-001.
  - Priority: p2.
  - Active queue: 80.
  - Tasks:
    - Every configuration file maps to a registered game, source list and declared supported capabilities.
    - unknown games fail explicitly.
  - Individual files: [AR-PAR file list](#files-ar-par).
  <!-- notes:AR-PAR-002 -->
_Add evidence or decisions here._
  <!-- /notes:AR-PAR-002 -->

- [ ] **[AR-PAR-003] Separate browser acquisition from extraction**
  - After: AR-T03-010, AR-LNT-010, AR-PAR-002.
  - Priority: p2.
  - Active queue: 81.
  - Tasks:
    - Saved source documents can be parsed without network access and extraction functions return structured outcomes.
  - Individual files: [AR-PAR file list](#files-ar-par).
  <!-- notes:AR-PAR-003 -->
_Add evidence or decisions here._
  <!-- /notes:AR-PAR-003 -->

- [ ] **[AR-PAR-004] Separate normalization reconciliation and persistence**
  - After: AR-T03-010, AR-LNT-010, AR-PAR-003.
  - Priority: p2.
  - Active queue: 82.
  - Tasks:
    - Adapters emit canonical candidates.
    - reconciliation produces a reviewable change set before import applies it.
  - Individual files: [AR-PAR file list](#files-ar-par).
  <!-- notes:AR-PAR-004 -->
_Add evidence or decisions here._
  <!-- /notes:AR-PAR-004 -->

- [ ] **[AR-PAR-005] Unify version and release-date extraction**
  - After: AR-T03-010, AR-LNT-010, AR-PAR-004.
  - Priority: p2.
  - Active queue: 83.
  - Tasks:
    - Configured adapters preserve source meaning, region and precision.
    - absence is reported instead of substituting another version kind silently.
  - Individual files: [AR-PAR file list](#files-ar-par).
  <!-- notes:AR-PAR-005 -->
_Add evidence or decisions here._
  <!-- /notes:AR-PAR-005 -->

- [ ] **[AR-PAR-006] Make recurring generation deterministic**
  - After: AR-T03-010, AR-LNT-010, AR-PAR-005.
  - Priority: p2.
  - Active queue: 84.
  - Tasks:
    - A supplied clock/server calendar generates two months reproducibly, with boundary tests and no duplicate occurrences.
    - Verify one Endfield Daily Activities and Weekly Routine per reset.
    - Check the FGO weekly mission link.
    - Confirm four weekly tasks and alternating Expansion Drills and Extreme Peak resets for Girls Frontline 2.
  - Individual files: [AR-PAR file list](#files-ar-par).
  <!-- notes:AR-PAR-006 -->
_Add evidence or decisions here._
  <!-- /notes:AR-PAR-006 -->

- [ ] **[AR-PAR-007] Protect catalog and personal data during imports**
  - After: AR-T03-010, AR-LNT-010, AR-PAR-006.
  - Priority: p1.
  - Active queue: 85.
  - Tasks:
    - Parser writes cannot modify personal progress, manually owned fields or unrelated shared features.
    - recurring retention is explicitly bounded.
  - Individual files: [AR-PAR file list](#files-ar-par).
  <!-- notes:AR-PAR-007 -->
_Add evidence or decisions here._
  <!-- /notes:AR-PAR-007 -->

- [ ] **[AR-PAR-008] Make partial source coverage visible**
  - After: AR-T03-010, AR-LNT-010, AR-PAR-007.
  - Priority: p2.
  - Active queue: 86.
  - Tasks:
    - Empty, blocked, malformed, unpublished and genuinely no-current-events outcomes have different report states and exit policies.
  - Individual files: [AR-PAR file list](#files-ar-par).
  <!-- notes:AR-PAR-008 -->
_Add evidence or decisions here._
  <!-- /notes:AR-PAR-008 -->

- [ ] **[AR-PAR-009] Retire legacy parser code only after parity evidence**
  - After: AR-T03-010, AR-LNT-010, AR-PAR-008.
  - Priority: p2.
  - Active queue: 87.
  - Tasks:
    - Each legacy file has a mapped replacement, fixture parity or explicit retirement reason.
    - remove unused dependencies only after reference checks.
  - Individual files: [AR-PAR file list](#files-ar-par).
  <!-- notes:AR-PAR-009 -->
2026-12-06: Removed unused legacy parser implementations and tests. Kept Puppeteer because active browser executable discovery still imports it. Unit suites pass; canonical parser coverage remains active.
  <!-- /notes:AR-PAR-009 -->

- [ ] **[AR-PAR-010] GATE review every parser file and script**
  - After: AR-T03-010, AR-LNT-010, AR-PAR-009.
  - Priority: p1.
  - Active queue: 88.
  - Tasks:
    - All assigned parser/config/Docker/test files are reviewed.
    - fixtures, type checks, parser browser checks and dry-run preservation tests pass.
  - Individual files: [AR-PAR file list](#files-ar-par).
  <!-- notes:AR-PAR-010 -->
_Add evidence or decisions here._
  <!-- /notes:AR-PAR-010 -->

### 06 - Events Management

<a id="files-ar-evt"></a>
<details><summary>Individual files for AR-EVT (59)</summary>

- [projects/common/events/bonus-days.ts](../../projects/common/events/bonus-days.ts) — Planned edit / compatibility check.
- [projects/common/events/bonus-drops.ts](../../projects/common/events/bonus-drops.ts) — Planned edit / compatibility check.
- [projects/common/events/event-catalog-validation.ts](../../projects/common/events/event-catalog-validation.ts) — Planned edit / compatibility check.
- [projects/common/events/event-classification-review.ts](../../projects/common/events/event-classification-review.ts) — Planned edit / compatibility check.
- [projects/common/events/event-classification.ts](../../projects/common/events/event-classification.ts) — Planned edit / compatibility check.
- [projects/common/events/event-dates.ts](../../projects/common/events/event-dates.ts) — Planned edit / compatibility check.
- [projects/common/events/event-definition.ts](../../projects/common/events/event-definition.ts) — Planned edit / compatibility check.
- [projects/common/events/event-import.ts](../../projects/common/events/event-import.ts) — Planned edit / compatibility check.
- [projects/common/events/event-occurrence.ts](../../projects/common/events/event-occurrence.ts) — Planned edit / compatibility check.
- [projects/common/events/event-progress-migration.ts](../../projects/common/events/event-progress-migration.ts) — Planned edit / compatibility check.
- [projects/common/events/event-progress.ts](../../projects/common/events/event-progress.ts) — Planned edit / compatibility check.
- [projects/common/events/event-schedule-validation.ts](../../projects/common/events/event-schedule-validation.ts) — Planned edit / compatibility check.
- [projects/common/events/event-story.ts](../../projects/common/events/event-story.ts) — Planned edit / compatibility check.
- [projects/common/events/event-task-import.ts](../../projects/common/events/event-task-import.ts) — Planned edit / compatibility check.
- [projects/common/events/event-tasks.ts](../../projects/common/events/event-tasks.ts) — Planned edit / compatibility check.
- [projects/common/events/linked-events.ts](../../projects/common/events/linked-events.ts) — Planned edit / compatibility check.
- [projects/common/events/nte-classification.ts](../../projects/common/events/nte-classification.ts) — Planned edit / compatibility check.
- [projects/common/events/wuwa-classification.ts](../../projects/common/events/wuwa-classification.ts) — Planned edit / compatibility check.
- [projects/common/events/zzz-classification.ts](../../projects/common/events/zzz-classification.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/_event-disclosure.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/_event-disclosure.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/event-controls.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/event-controls.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/event-list-details.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/event-list-details.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/event-list-insights.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/event-list-insights.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/event-list.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/event-list.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/event-panels.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/event-panels.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/event-planning.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/event-planning.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/events.html](../../projects/guides-app/src/app/features/games/activities/events/pages/events/events.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/events.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/events.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/events.spec.ts](../../projects/guides-app/src/app/features/games/activities/events/pages/events/events.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/events.ts](../../projects/guides-app/src/app/features/games/activities/events/pages/events/events.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.html](../../projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.ts](../../projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/state/events.store.spec.ts](../../projects/guides-app/src/app/features/games/activities/events/state/events.store.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-balance.spec.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-balance.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-balance.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-balance.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-calendar.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-calendar.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-list.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-list.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-move.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-move.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-plan-preferences.spec.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-plan-preferences.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-plan-preferences.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-plan-preferences.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-planning.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-planning.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.spec.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-subtype-icon.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-subtype-icon.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-tasks.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-tasks.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-view-preferences.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-view-preferences.ts) — Planned edit / compatibility check.
- [projects/lib/constants/event-schedules.constants.ts](../../projects/lib/constants/event-schedules.constants.ts) — Planned edit / compatibility check.
- [projects/lib/enums/event-types.enum.ts](../../projects/lib/enums/event-types.enum.ts) — Planned edit / compatibility check.
- [projects/lib/types/data-collections.type.ts](../../projects/lib/types/data-collections.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/events.type.ts](../../projects/lib/types/events.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/player-progress.type.ts](../../projects/lib/types/player-progress.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/story-group.type.ts](../../projects/lib/types/story-group.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/story-template.type.ts](../../projects/lib/types/story-template.type.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/events/event-import.test.ts](../../projects/middleware/src/modules/events/event-import.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/events/event-schedule-validation.test.ts](../../projects/middleware/src/modules/events/event-schedule-validation.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/events/event-story.test.ts](../../projects/middleware/src/modules/events/event-story.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/events/event-tasks.test.ts](../../projects/middleware/src/modules/events/event-tasks.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/events/linked-events.test.ts](../../projects/middleware/src/modules/events/linked-events.test.ts) — Planned edit / compatibility check.

</details>

- [ ] **[AR-EVT-001] Map event definitions occurrences and story references**
  - After: AR-PAR-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 109.
  - Tasks:
    - A single identity map explains dashboard, calendar and story placements without creating duplicate completion records.
  - Individual files: [AR-EVT file list](#files-ar-evt).
  <!-- notes:AR-EVT-001 -->
_Add evidence or decisions here._
  <!-- /notes:AR-EVT-001 -->

- [ ] **[AR-EVT-002] Centralize date precision and server-day semantics**
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-001.
  - Priority: p2.
  - Active queue: 110.
  - Tasks:
    - Distinguish availability timestamps, labeled calendar dates, server reset clocks and personal assigned dates.
    - Document current 23:59 date-only display behavior.
    - Test DST, server offsets and inclusive boundaries.
    - Renaming EventSchedule must preserve serialized metadata.
    - Test biweekly anchors, reset boundaries and schedule audits against parser output.
  - Individual files: [AR-EVT file list](#files-ar-evt).
  <!-- notes:AR-EVT-002 -->
_Add evidence or decisions here._
  <!-- /notes:AR-EVT-002 -->

- [ ] **[AR-EVT-003] Unify event classification and source normalization**
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-002.
  - Priority: p2.
  - Active queue: 111.
  - Tasks:
    - Choose one canonical enum authority for stable classifications.
    - Map per-game and per-source labels without guessing unknown subtypes.
    - Keep recurrence and deletion policy independent.
    - Preserve ZZZ aliases and distinct event occurrences.
  - Individual files: [AR-EVT file list](#files-ar-evt).
  <!-- notes:AR-EVT-003 -->
_Add evidence or decisions here._
  <!-- /notes:AR-EVT-003 -->

- [ ] **[AR-EVT-004] Make balanced scheduling a shared pure service**
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-003.
  - Priority: p2.
  - Active queue: 112.
  - Tasks:
    - Dashboard and calendar use the same persisted assignments, explicit rebalance operation, manual pins and weekday preference semantics.
    - Check seven-day lead times against short windows, daily limits and manual assignments.
  - Individual files: [AR-EVT file list](#files-ar-evt).
  <!-- notes:AR-EVT-004 -->
_Add evidence or decisions here._
  <!-- /notes:AR-EVT-004 -->

- [ ] **[AR-EVT-005] Stabilize completion updates and conflict recovery**
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-004.
  - Priority: p2.
  - Active queue: 113.
  - Tasks:
    - Checking one item preserves other rows, schedule assignments and component identity.
    - concurrent account writes recover without retry loops.
  - Individual files: [AR-EVT file list](#files-ar-evt).
  <!-- notes:AR-EVT-005 -->
_Add evidence or decisions here._
  <!-- /notes:AR-EVT-005 -->

- [ ] **[AR-EVT-006] Normalize filter and calendar preference persistence**
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-005.
  - Priority: p2.
  - Active queue: 114.
  - Tasks:
    - Game scope, categories, date range, status, balance settings and schema-versioned localStorage restore consistently.
  - Individual files: [AR-EVT file list](#files-ar-evt).
  <!-- notes:AR-EVT-006 -->
_Add evidence or decisions here._
  <!-- /notes:AR-EVT-006 -->

- [ ] **[AR-EVT-007] Separate event view models from account write models**
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-006.
  - Priority: p2.
  - Active queue: 115.
  - Tasks:
    - Calendar/list/dashboard projections do not accidentally persist computed progress, presentation flags or sorting state.
    - Verify game artwork fallbacks, subtype icons, countdown alignment and display toggles in both themes.
  - Individual files: [AR-EVT file list](#files-ar-evt).
  <!-- notes:AR-EVT-007 -->
_Add evidence or decisions here._
  <!-- /notes:AR-EVT-007 -->

- [ ] **[AR-EVT-008] Harden event reconciliation migrations**
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-007.
  - Priority: p1.
  - Active queue: 116.
  - Tasks:
    - Completed event migration commands are retired.
    - Preserve backups, canonical IDs and read-only guest-progress aliases.
    - Test current-cycle rollover and retain non-repeating definitions.
    - do not recreate pruning of one-time events.
  - Individual files: [AR-EVT file list](#files-ar-evt).
  <!-- notes:AR-EVT-008 -->
_Add evidence or decisions here._
  <!-- /notes:AR-EVT-008 -->

- [ ] **[AR-EVT-009] Consolidate event tests and browser scenarios**
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-008.
  - Priority: p2.
  - Active queue: 117.
  - Tasks:
    - Shared fixtures cover active/upcoming/expired, partial objectives, recurring resets, timezone edges and stable navigation.
  - Individual files: [AR-EVT file list](#files-ar-evt).
  <!-- notes:AR-EVT-009 -->
_Add evidence or decisions here._
  <!-- /notes:AR-EVT-009 -->

- [ ] **[AR-EVT-010] GATE review every events-management file**
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-009.
  - Priority: p1.
  - Active queue: 118.
  - Tasks:
    - All assigned shared/backend/frontend event files have owners and evidence.
    - current regression suites and calendar browser checks pass.
  - Individual files: [AR-EVT file list](#files-ar-evt).
  <!-- notes:AR-EVT-010 -->
_Add evidence or decisions here._
  <!-- /notes:AR-EVT-010 -->

### 07 - Games Management

<a id="files-ar-gam"></a>
<details><summary>Individual files for AR-GAM (29)</summary>

- [projects/common/workspace/entity-id.ts](../../projects/common/workspace/entity-id.ts) — Planned edit / compatibility check.
- [projects/common/workspace/game-library.ts](../../projects/common/workspace/game-library.ts) — Planned edit / compatibility check.
- [projects/common/workspace/game-overview.ts](../../projects/common/workspace/game-overview.ts) — Planned edit / compatibility check.
- [projects/common/workspace/source-id.ts](../../projects/common/workspace/source-id.ts) — Planned edit / compatibility check.
- [projects/common/workspace/workspace.ts](../../projects/common/workspace/workspace.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-navigation.ts](../../projects/guides-app/src/app/core/state/game-navigation.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/game-configuration/game-manager.html](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/game-configuration/game-manager.scss](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/game-configuration/game-manager.spec.ts](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/components/game-card.html](../../projects/guides-app/src/app/features/workspace/game-library/components/game-card.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/components/game-card.scss](../../projects/guides-app/src/app/features/workspace/game-library/components/game-card.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/components/game-card.ts](../../projects/guides-app/src/app/features/workspace/game-library/components/game-card.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/pages/game-library.html](../../projects/guides-app/src/app/features/workspace/game-library/pages/game-library.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/pages/game-library.scss](../../projects/guides-app/src/app/features/workspace/game-library/pages/game-library.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/pages/game-library.spec.ts](../../projects/guides-app/src/app/features/workspace/game-library/pages/game-library.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/pages/game-library.ts](../../projects/guides-app/src/app/features/workspace/game-library/pages/game-library.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/game-library/game-library.repository.ts](../../projects/middleware/src/modules/game-library/game-library.repository.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/game-library/game-library.routes.ts](../../projects/middleware/src/modules/game-library/game-library.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/game-library/game-library.test.ts](../../projects/middleware/src/modules/game-library/game-library.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/games/game-registry.test.ts](../../projects/middleware/src/modules/games/game-registry.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/games/games.controller.ts](../../projects/middleware/src/modules/games/games.controller.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/games/games.repository.ts](../../projects/middleware/src/modules/games/games.repository.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/games/games.routes.ts](../../projects/middleware/src/modules/games/games.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/games/games.service.test.ts](../../projects/middleware/src/modules/games/games.service.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/games/games.service.ts](../../projects/middleware/src/modules/games/games.service.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-navigation-preferences.spec.ts](../../projects/guides-app/src/app/core/state/game-navigation-preferences.spec.ts) — Review with AR-GAM-010.
- [projects/guides-app/src/app/core/state/game-navigation-preferences.ts](../../projects/guides-app/src/app/core/state/game-navigation-preferences.ts) — Review with AR-GAM-010.
- [projects/guides-app/src/app/core/state/game-navigation.spec.ts](../../projects/guides-app/src/app/core/state/game-navigation.spec.ts) — Review with AR-GAM-010.

</details>

- [ ] **[AR-GAM-001] Consolidate game registry and configuration adapters**
  - After: AR-EVT-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 129.
  - Tasks:
    - Game creation/update/read paths use the canonical contracts while retaining stable gameId and old document compatibility.
  - Individual files: [AR-GAM file list](#files-ar-gam).
  <!-- notes:AR-GAM-001 -->
_Add evidence or decisions here._
  <!-- /notes:AR-GAM-001 -->

- [ ] **[AR-GAM-002] Audit editor-only publication configuration**
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-001.
  - Priority: p2.
  - Active queue: 130.
  - Tasks:
    - Editors control game/feature visibility.
    - shared data remains public as intended and route visibility is not mistaken for data confidentiality.
  - Individual files: [AR-GAM file list](#files-ar-gam).
  <!-- notes:AR-GAM-002 -->
_Add evidence or decisions here._
  <!-- /notes:AR-GAM-002 -->

- [ ] **[AR-GAM-003] Separate personal library state from shared game state**
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-002.
  - Priority: p2.
  - Active queue: 131.
  - Tasks:
    - Pins, favorites, collections, recently visited and last progression position update only their owning account records.
  - Individual files: [AR-GAM file list](#files-ar-gam).
  <!-- notes:AR-GAM-003 -->
_Add evidence or decisions here._
  <!-- /notes:AR-GAM-003 -->

- [ ] **[AR-GAM-004] Unify feature-aware navigation and route guards**
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-003.
  - Priority: p2.
  - Active queue: 132.
  - Tasks:
    - Enabled visible features consistently determine sidebar links, library shortcuts, dashboard sections and unsupported-route behavior.
  - Individual files: [AR-GAM file list](#files-ar-gam).
  <!-- notes:AR-GAM-004 -->
_Add evidence or decisions here._
  <!-- /notes:AR-GAM-004 -->

- [ ] **[AR-GAM-005] Remove duplicate game metadata projections**
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-004.
  - Priority: p2.
  - Active queue: 133.
  - Tasks:
    - Names, genres, icon, banner and highlight colors resolve from one registry through explicit read models.
  - Individual files: [AR-GAM file list](#files-ar-gam).
  <!-- notes:AR-GAM-005 -->
_Add evidence or decisions here._
  <!-- /notes:AR-GAM-005 -->

- [ ] **[AR-GAM-006] Refactor game editor validation and upload save boundaries**
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-005.
  - Priority: p2.
  - Active queue: 134.
  - Tasks:
    - Create/edit, deferred media, fixed-height tabs and retry/cancel behavior remain consistent and tested.
  - Individual files: [AR-GAM file list](#files-ar-gam).
  <!-- notes:AR-GAM-006 -->
_Add evidence or decisions here._
  <!-- /notes:AR-GAM-006 -->

- [ ] **[AR-GAM-007] Serialize personal library saves across tabs**
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-006.
  - Priority: p2.
  - Active queue: 135.
  - Tasks:
    - Visits and preferences merge by intent and revision.
    - repeated 409 writes and stale full-snapshot overwrites are prevented.
  - Individual files: [AR-GAM file list](#files-ar-gam).
  <!-- notes:AR-GAM-007 -->
_Add evidence or decisions here._
  <!-- /notes:AR-GAM-007 -->

- [ ] **[AR-GAM-008] Audit game lifecycle reference preservation**
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-007.
  - Priority: p2.
  - Active queue: 136.
  - Tasks:
    - Removing or disabling a game/feature has documented reversible behavior for catalogs, images, favorites and personal progress.
  - Individual files: [AR-GAM file list](#files-ar-gam).
  <!-- notes:AR-GAM-008 -->
_Add evidence or decisions here._
  <!-- /notes:AR-GAM-008 -->

- [ ] **[AR-GAM-009] Align game collection list search and sorting models**
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-008.
  - Priority: p2.
  - Active queue: 137.
  - Tasks:
    - Shared selectors, alpha ordering, accessible keyboard switching and bounded recent lists use one tested navigation contract.
  - Individual files: [AR-GAM file list](#files-ar-gam).
  <!-- notes:AR-GAM-009 -->
_Add evidence or decisions here._
  <!-- /notes:AR-GAM-009 -->

- [ ] **[AR-GAM-010] GATE review every game-management consumer**
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-009.
  - Priority: p1.
  - Active queue: 138.
  - Tasks:
    - Assigned game registry, navigation, manager, library and persistence files have passing account-isolation and feature-visibility evidence.
  - Individual files: [AR-GAM file list](#files-ar-gam).
  <!-- notes:AR-GAM-010 -->
_Add evidence or decisions here._
  <!-- /notes:AR-GAM-010 -->

### 08 - Story Guides: contracts and progression

<a id="files-ar-st1"></a>
<details><summary>Individual files for AR-ST1 (32)</summary>

- [projects/common/quests/content-reference.ts](../../projects/common/quests/content-reference.ts) — Planned edit / compatibility check.
- [projects/common/quests/content-relationships.ts](../../projects/common/quests/content-relationships.ts) — Planned edit / compatibility check.
- [projects/common/quests/game8-article-url.ts](../../projects/common/quests/game8-article-url.ts) — Planned edit / compatibility check.
- [projects/common/quests/main-quest.ts](../../projects/common/quests/main-quest.ts) — Planned edit / compatibility check.
- [projects/common/quests/shared-progress.ts](../../projects/common/quests/shared-progress.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-checklist.ts](../../projects/common/quests/story-checklist.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-content-types.ts](../../projects/common/quests/story-content-types.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-group-progress.ts](../../projects/common/quests/story-group-progress.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-guide.ts](../../projects/common/quests/story-guide.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-link-source.ts](../../projects/common/quests/story-link-source.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-links.ts](../../projects/common/quests/story-links.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-preservation.ts](../../projects/common/quests/story-preservation.ts) — Planned edit / compatibility check.
- [projects/common/quests/story-template.ts](../../projects/common/quests/story-template.ts) — Planned edit / compatibility check.
- [projects/common/quests/template-conversion.ts](../../projects/common/quests/template-conversion.ts) — Planned edit / compatibility check.
- [projects/common/quests/wiki-article-url.ts](../../projects/common/quests/wiki-article-url.ts) — Planned edit / compatibility check.
- [projects/common/quests/world-quest.ts](../../projects/common/quests/world-quest.ts) — Planned edit / compatibility check.
- [projects/common/quests/youtube-review-policy.ts](../../projects/common/quests/youtube-review-policy.ts) — Planned edit / compatibility check.
- [projects/common/quests/youtube-video.ts](../../projects/common/quests/youtube-video.ts) — Planned edit / compatibility check.
- [projects/lib/types/story-content.type.ts](../../projects/lib/types/story-content.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/story-group.type.ts](../../projects/lib/types/story-group.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/world-quest.type.ts](../../projects/lib/types/world-quest.type.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/content-reference.test.ts](../../projects/middleware/src/modules/documents/stories/content-reference.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/content-relationships.test.ts](../../projects/middleware/src/modules/documents/stories/content-relationships.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-checklist.test.ts](../../projects/middleware/src/modules/documents/stories/story-checklist.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-document.test.ts](../../projects/middleware/src/modules/documents/stories/story-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-document.ts](../../projects/middleware/src/modules/documents/stories/story-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-group-progress.test.ts](../../projects/middleware/src/modules/documents/stories/story-group-progress.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-preservation.test.ts](../../projects/middleware/src/modules/documents/stories/story-preservation.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-progress.service.ts](../../projects/middleware/src/modules/documents/stories/story-progress.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-redesign.test.ts](../../projects/middleware/src/modules/documents/stories/story-redesign.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-template.test.ts](../../projects/middleware/src/modules/documents/stories/story-template.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/template-conversion.test.ts](../../projects/middleware/src/modules/documents/stories/template-conversion.test.ts) — Planned edit / compatibility check.

</details>

- [ ] **[AR-ST1-001] Map canonical content and story placement identities**
  - After: AR-GAM-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 139.
  - Tasks:
    - Shared characters/events, quest records and chronological placements have separate stable IDs and explicit links.
    - Validate parentRowId within one group.
    - Reject missing parents, nested grandchildren and grids below child quests.
  - Individual files: [AR-ST1 file list](#files-ar-st1).
  <!-- notes:AR-ST1-001 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST1-001 -->

- [ ] **[AR-ST1-002] Consolidate template-to-domain adapters**
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-001.
  - Priority: p2.
  - Active queue: 140.
  - Tasks:
    - Main, character, world, patch, lore, event, endgame and divider templates project shared contracts without duplicating editable records.
  - Individual files: [AR-ST1 file list](#files-ar-st1).
  <!-- notes:AR-ST1-002 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST1-002 -->

- [ ] **[AR-ST1-003] Centralize completion totals and eligibility**
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-002.
  - Priority: p2.
  - Active queue: 141.
  - Tasks:
    - Manual headers, automatic headers, routes, alternatives, optional and untracked rows calculate consistently without double counting.
    - Count child quests once.
    - Test grid inclusion settings, route assignment and preserved completion after parent removal.
  - Individual files: [AR-ST1 file list](#files-ar-st1).
  <!-- notes:AR-ST1-003 -->
2026-12-10: Checklist Grid entries use existing private row-completion keys and recurring-cycle rules. Parent totals opt in; IDs survive edits and reordering. Shared validation/persistence and retired-history behavior have regression coverage. This feature does not complete the full progression consolidation task.
  <!-- /notes:AR-ST1-003 -->

- [ ] **[AR-ST1-004] Make requirements lookup use canonical references**
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-003.
  - Priority: p2.
  - Active queue: 142.
  - Tasks:
    - Main quest/group headers and individual quests are searchable by title.
    - unresolved IDs preserve readable fallback text.
    - Review chainRequirements and older quest references.
    - Suppress duplicate prerequisites while retaining unique links and notes.
  - Individual files: [AR-ST1 file list](#files-ar-st1).
  <!-- notes:AR-ST1-004 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST1-004 -->

- [ ] **[AR-ST1-005] Specify branching route rules and reversibility**
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-004.
  - Priority: p2.
  - Active queue: 143.
  - Tasks:
    - Header/route metadata, any/all rules, optional objectives and disabling tracking preserve saved history and traditional defaults.
  - Individual files: [AR-ST1 file list](#files-ar-st1).
  <!-- notes:AR-ST1-005 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST1-005 -->

- [ ] **[AR-ST1-006] Isolate template conversion and preserved-content logic**
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-005.
  - Priority: p2.
  - Active queue: 144.
  - Tasks:
    - Switching and undoing templates preserve incompatible fields deliberately.
    - explicit removals stay removed after repeated save/reload.
  - Individual files: [AR-ST1 file list](#files-ar-st1).
  <!-- notes:AR-ST1-006 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST1-006 -->

- [ ] **[AR-ST1-007] Unify character and event reference editing**
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-006.
  - Priority: p2.
  - Active queue: 145.
  - Tasks:
    - Editing a referenced shared record updates the canonical definition while placement order and account completion remain independent.
  - Individual files: [AR-ST1 file list](#files-ar-st1).
  <!-- notes:AR-ST1-007 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST1-007 -->

- [ ] **[AR-ST1-008] Remove obsolete sub-quest and split-note behavior safely**
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-007.
  - Priority: p2.
  - Active queue: 146.
  - Tasks:
    - Legacy fields are inventoried and adapted.
    - removal follows fixtures and backups rather than dropping historical data.
  - Individual files: [AR-ST1 file list](#files-ar-st1).
  <!-- notes:AR-ST1-008 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST1-008 -->

- [ ] **[AR-ST1-009] Validate catalog reference graphs on the server**
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-008.
  - Priority: p2.
  - Active queue: 147.
  - Tasks:
    - Cross-game links, missing targets and invalid requirement cycles are reported without inventing access conditions.
  - Individual files: [AR-ST1 file list](#files-ar-st1).
  <!-- notes:AR-ST1-009 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST1-009 -->

- [ ] **[AR-ST1-010] GATE close story contract and progression migration**
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-009.
  - Priority: p1.
  - Active queue: 148.
  - Tasks:
    - Every assigned shared story/validator/migration file is reviewed and old/new fixture totals, IDs and completion histories agree.
  - Individual files: [AR-ST1 file list](#files-ar-st1).
  <!-- notes:AR-ST1-010 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST1-010 -->

### 09 - Story Guides: templates and editors

<a id="files-ar-st2"></a>
<details><summary>Individual files for AR-ST2 (91)</summary>

- [docs/work-plans/01-application-refactoring.md](../../docs/work-plans/01-application-refactoring.md) — Regenerate reference chapter.
- [projects/common/dashboard/story-progress.ts](../../projects/common/dashboard/story-progress.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.html](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.scss](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.ts](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.html](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.scss](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.ts](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/_section-heading.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/_section-heading.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/activity-subtype.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/activity-subtype.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/group-tracking.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/group-tracking.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/patch-media.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/patch-media.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/patch-reading.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/patch-reading.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/patch-reading.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/patch-reading.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/primary-quest-reading.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/primary-quest-reading.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/routes.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/routes.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/shared-presentation.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/shared-presentation.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/shared-thumbnails.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/shared-thumbnails.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.html](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.ts](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/world-quest-reading.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/world-quest-reading.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/chain-requirements.html](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/chain-requirements.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/chain-requirements.scss](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/chain-requirements.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/chain-requirements.ts](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/chain-requirements.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.html](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.scss](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.ts](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-editor.html](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-editor.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-editor.scss](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-editor.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-editor.ts](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-editor.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-panels.scss](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-panels.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-subtype-editor.ts](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-subtype-editor.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/group-icon/story-group-icon.ts](../../projects/guides-app/src/app/features/games/guides/story/components/group-icon/story-group-icon.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.html](../../projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.scss](../../projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.ts](../../projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-progress.scss](../../projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-progress.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-toolbar.scss](../../projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-toolbar.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/source-icon/story-source-icon.ts](../../projects/guides-app/src/app/features/games/guides/story/components/source-icon/story-source-icon.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/character-information/character-information.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/character-information/character-information.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/divider/divider.html](../../projects/guides-app/src/app/features/games/guides/story/components/templates/divider/divider.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/divider/divider.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/divider/divider.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/divider/divider.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/divider/divider.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/event-template.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/event-template.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/lore/lore.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/lore/lore.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/character-profile.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/character-profile.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/character-profile.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/character-profile.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/endgame-activity.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/endgame-activity.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/endgame-activity.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/endgame-activity.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/event-reading.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/event-reading.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/group-editor-cards.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/group-editor-cards.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-hero.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-hero.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.html](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/primary-quest-hero.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/primary-quest-hero.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/primary-quest.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/primary-quest.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/row-editor-fields.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/row-editor-fields.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/row-editor-list.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/row-editor-list.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/section-editor-nav.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/section-editor-nav.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/section-editor.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/section-editor.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/section-editor.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/section-editor.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/world-quest-title.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/world-quest-title.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/world-quests/world-quests.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/world-quests/world-quests.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/navigation-group-dialog.scss](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/navigation-group-dialog.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story-editor-dialog.scss](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story-editor-dialog.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story-navigation.scss](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story-navigation.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.html](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.scss](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.ts](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/template-conversion.scss](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/template-conversion.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/state/story-position.store.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/state/story-position.store.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/state/story-position.store.ts](../../projects/guides-app/src/app/features/games/guides/story/state/story-position.store.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-content-types.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-content-types.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-dashboard.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-dashboard.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-dashboard.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-dashboard.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-link-source.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-link-source.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-progress.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-progress.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-progress.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-progress.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-requirement-links.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-requirement-links.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-search.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-search.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-search.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-search.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/world-quest.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/world-quest.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/youtube-thumbnail.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/youtube-thumbnail.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/youtube-thumbnail.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/youtube-thumbnail.ts) — Planned edit / compatibility check.

</details>

- [ ] **[AR-ST2-001] Split the oversized story editor by responsibility**
  - After: AR-ST1-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 149.
  - Tasks:
    - Overview, Template Details, groups, rows, requirements and route editing have owned components with a single parent draft/save boundary.
    - Test isolated requirement drafts, linked descriptions, keyboard ordering and cancellation.
    - Block parent saves during unfinished edits.
  - Individual files: [AR-ST2 file list](#files-ar-st2).
  <!-- notes:AR-ST2-001 -->
2026-12-10: Added reusable Checklist Grid reader and editor components under the existing parent story draft/save boundary. Supports multiple sections, bulk add, duplicate, reorder and confirmed deletion. Broader story editor splitting remains open.
  <!-- /notes:AR-ST2-001 -->

- [ ] **[AR-ST2-002] Share content row and header presentation consistently**
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-001.
  - Priority: p2.
  - Active queue: 150.
  - Tasks:
    - Every template uses the same source identifiers, checkbox, patch badge, subtype, requirements and notes alignment rules.
    - Check the shared quest editor, child quest controls and Checklist Grid menu.
    - Verify parent moves keep children together and deletion retains independent rows.
  - Individual files: [AR-ST2 file list](#files-ar-st2).
  <!-- notes:AR-ST2-002 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST2-002 -->

- [ ] **[AR-ST2-003] Keep shared selector configuration centralized**
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-002.
  - Priority: p2.
  - Active queue: 151.
  - Tasks:
    - Image and dropdown presets replace local variants.
    - pending uploads survive panel switches and failed saves.
    - Verify embedded banner legends, group icon previews, sidebar defaults and reference URL actions.
  - Individual files: [AR-ST2 file list](#files-ar-st2).
  <!-- notes:AR-ST2-003 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST2-003 -->

- [ ] **[AR-ST2-004] Make navigation reflect page order and hash links**
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-003.
  - Priority: p2.
  - Active queue: 152.
  - Tasks:
    - Top-level patch/main quests and ordered secondary content support right-click/new-window links and no empty expand controls.
  - Individual files: [AR-ST2 file list](#files-ar-st2).
  <!-- notes:AR-ST2-004 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST2-004 -->

- [ ] **[AR-ST2-005] Stabilize scroll position and active-section detection**
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-004.
  - Priority: p2.
  - Active queue: 153.
  - Tasks:
    - Viewport-based highlighting and drag/drop centering coexist with collapsed navigation and the compact header.
  - Individual files: [AR-ST2 file list](#files-ar-st2).
  <!-- notes:AR-ST2-005 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST2-005 -->

- [ ] **[AR-ST2-006] Preserve DOM identity during completion saves**
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-005.
  - Priority: p2.
  - Active queue: 154.
  - Tasks:
    - Stable keys and targeted state updates prevent unrelated header/row flicker across templates and routes.
  - Individual files: [AR-ST2 file list](#files-ar-st2).
  <!-- notes:AR-ST2-006 -->
2026-12-10: Checklist completion preserves DOM identity and collapse state during delayed successful/failed saves. Busy checkboxes retain normal opacity. Added header-only rendering and independent-checklist filtering regressions. This records Checklist Grid coverage, not completion of the cross-template refactoring task.
  <!-- /notes:AR-ST2-006 -->

- [ ] **[AR-ST2-007] Consolidate story search and completion filters**
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-006.
  - Priority: p2.
  - Active queue: 155.
  - Tasks:
    - Current-game search, incomplete-only rules, suggestions and keyboard handling preserve the same eligibility model.
  - Individual files: [AR-ST2 file list](#files-ar-st2).
  <!-- notes:AR-ST2-007 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST2-007 -->

- [ ] **[AR-ST2-008] Audit light dark and responsive template styling**
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-007.
  - Priority: p2.
  - Active queue: 156.
  - Tasks:
    - Header contrast, image credits, text shadows, full-width distinctions and reduced-motion behavior match shared tokens.
    - Review Group Settings switches, expandable requirement rows and nested editors at mobile widths.
  - Individual files: [AR-ST2 file list](#files-ar-st2).
  <!-- notes:AR-ST2-008 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST2-008 -->

- [ ] **[AR-ST2-009] Replace brittle browser selectors with behavior contracts**
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-008.
  - Priority: p2.
  - Active queue: 157.
  - Tasks:
    - E2E scenarios use accessible names or stable test hooks.
    - visual assertions target meaningful layout behavior.
  - Individual files: [AR-ST2 file list](#files-ar-st2).
  <!-- notes:AR-ST2-009 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST2-009 -->

- [ ] **[AR-ST2-010] GATE review every story UI and associated style file**
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-009.
  - Priority: p1.
  - Active queue: 158.
  - Tasks:
    - All assigned template/component/spec/style files pass legacy-save, keyboard, mobile, cancellation and completion regression scenarios.
  - Individual files: [AR-ST2 file list](#files-ar-st2).
  <!-- notes:AR-ST2-010 -->
_Add evidence or decisions here._
  <!-- /notes:AR-ST2-010 -->

### 10 - Remaining runtime and UI

<a id="files-ar-oth"></a>
<details><summary>Individual files for AR-OTH (452)</summary>

- [projects/common/characters/character-catalog.ts](../../projects/common/characters/character-catalog.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-details.ts](../../projects/common/characters/character-details.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-equipment.ts](../../projects/common/characters/character-equipment.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-extension.ts](../../projects/common/characters/character-extension.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-materials.ts](../../projects/common/characters/character-materials.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-progression.ts](../../projects/common/characters/character-progression.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-rules.ts](../../projects/common/characters/character-rules.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-story.ts](../../projects/common/characters/character-story.ts) — Planned edit / compatibility check.
- [projects/common/characters/character-values.ts](../../projects/common/characters/character-values.ts) — Planned edit / compatibility check.
- [projects/common/characters/characters.ts](../../projects/common/characters/characters.ts) — Planned edit / compatibility check.
- [projects/common/farming/farming-config.ts](../../projects/common/farming/farming-config.ts) — Planned edit / compatibility check.
- [projects/common/farming/farming.ts](../../projects/common/farming/farming.ts) — Planned edit / compatibility check.
- [projects/common/inventory/inventory-config.ts](../../projects/common/inventory/inventory-config.ts) — Planned edit / compatibility check.
- [projects/common/inventory/inventory-crafting.ts](../../projects/common/inventory/inventory-crafting.ts) — Planned edit / compatibility check.
- [projects/common/inventory/inventory-requirements.ts](../../projects/common/inventory/inventory-requirements.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/auth/auth.store.spec.ts](../../projects/guides-app/src/app/core/auth/auth.store.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/auth/auth.store.ts](../../projects/guides-app/src/app/core/auth/auth.store.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/auth/editor-review.guard.spec.ts](../../projects/guides-app/src/app/core/auth/editor-review.guard.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/auth/editor-review.guard.ts](../../projects/guides-app/src/app/core/auth/editor-review.guard.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/auth/game-workspace.guard.spec.ts](../../projects/guides-app/src/app/core/auth/game-workspace.guard.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/auth/game-workspace.guard.ts](../../projects/guides-app/src/app/core/auth/game-workspace.guard.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-library-account.spec.ts](../../projects/guides-app/src/app/core/state/game-library-account.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-navigation-preferences.spec.ts](../../projects/guides-app/src/app/core/state/game-navigation-preferences.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-navigation-preferences.ts](../../projects/guides-app/src/app/core/state/game-navigation-preferences.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-navigation.spec.ts](../../projects/guides-app/src/app/core/state/game-navigation.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-navigation.ts](../../projects/guides-app/src/app/core/state/game-navigation.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-registry.store.spec.ts](../../projects/guides-app/src/app/core/state/game-registry.store.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-switcher-control.spec.ts](../../projects/guides-app/src/app/core/state/game-switcher-control.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-switcher-control.ts](../../projects/guides-app/src/app/core/state/game-switcher-control.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/linked-events.spec.ts](../../projects/guides-app/src/app/core/state/linked-events.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/merge-updates.ts](../../projects/guides-app/src/app/core/state/merge-updates.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/account-progress-client.ts](../../projects/guides-app/src/app/core/state/services/account-progress-client.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/catalog-client.ts](../../projects/guides-app/src/app/core/state/services/catalog-client.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/character-edits.ts](../../projects/guides-app/src/app/core/state/services/character-edits.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/game-library-merge.spec.ts](../../projects/guides-app/src/app/core/state/services/game-library-merge.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/game-library-merge.ts](../../projects/guides-app/src/app/core/state/services/game-library-merge.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/guest-progress-storage-migration.spec.ts](../../projects/guides-app/src/app/core/state/services/guest-progress-storage-migration.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/guest-progress-storage.spec.ts](../../projects/guides-app/src/app/core/state/services/guest-progress-storage.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/guest-progress-storage.ts](../../projects/guides-app/src/app/core/state/services/guest-progress-storage.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/inventory-edits.ts](../../projects/guides-app/src/app/core/state/services/inventory-edits.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/team-edits.ts](../../projects/guides-app/src/app/core/state/services/team-edits.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/workspace-api.ts](../../projects/guides-app/src/app/core/state/services/workspace-api.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/workspace.store.spec.ts](../../projects/guides-app/src/app/core/state/workspace.store.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/workspace.store.ts](../../projects/guides-app/src/app/core/state/workspace.store.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/theme/theme.service.spec.ts](../../projects/guides-app/src/app/core/theme/theme.service.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/theme/theme.service.ts](../../projects/guides-app/src/app/core/theme/theme.service.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/content-review/content-review.html](../../projects/guides-app/src/app/features/administration/content-review/content-review.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/content-review/content-review.scss](../../projects/guides-app/src/app/features/administration/content-review/content-review.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/content-review/content-review.spec.ts](../../projects/guides-app/src/app/features/administration/content-review/content-review.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/content-review/content-review.ts](../../projects/guides-app/src/app/features/administration/content-review/content-review.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/game-configuration/game-manager.html](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/game-configuration/game-manager.scss](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/game-configuration/game-manager.spec.ts](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/_event-disclosure.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/_event-disclosure.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/event-controls.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/event-controls.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/event-list-details.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/event-list-details.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/event-list-insights.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/event-list-insights.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/event-list.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/event-list.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/event-panels.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/event-panels.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/event-planning.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/event-planning.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/events.html](../../projects/guides-app/src/app/features/games/activities/events/pages/events/events.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/events.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/events.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/events.spec.ts](../../projects/guides-app/src/app/features/games/activities/events/pages/events/events.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/events.ts](../../projects/guides-app/src/app/features/games/activities/events/pages/events/events.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.html](../../projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.scss](../../projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.ts](../../projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/state/events.store.spec.ts](../../projects/guides-app/src/app/features/games/activities/events/state/events.store.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-balance.spec.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-balance.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-balance.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-balance.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-calendar.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-calendar.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-list.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-list.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-move.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-move.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-plan-preferences.spec.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-plan-preferences.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-plan-preferences.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-plan-preferences.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-planning.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-planning.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.spec.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-subtype-icon.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-subtype-icon.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-tasks.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-tasks.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/activities/events/utils/event-view-preferences.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-view-preferences.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-card/character-card.html](../../projects/guides-app/src/app/features/games/collection/characters/components/character-card/character-card.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-card/character-card.scss](../../projects/guides-app/src/app/features/games/collection/characters/components/character-card/character-card.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-card/character-card.ts](../../projects/guides-app/src/app/features/games/collection/characters/components/character-card/character-card.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-catalog-fields.html](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-catalog-fields.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-catalog-fields.spec.ts](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-catalog-fields.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-catalog-fields.ts](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-catalog-fields.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details-fields.scss](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details-fields.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details-header-actions.scss](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details-header-actions.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details-header-facts.scss](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details-header-facts.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details-header.scss](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details-header.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details-shell.scss](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details-shell.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details.html](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details.scss](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details.spec.ts](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details.ts](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-resources.html](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-resources.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-resources.ts](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-resources.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-track-editor.html](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-track-editor.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-track-editor.ts](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-track-editor.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/game-rules-editor/game-rules-editor.html](../../projects/guides-app/src/app/features/games/collection/characters/components/game-rules-editor/game-rules-editor.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/game-rules-editor/game-rules-editor.scss](../../projects/guides-app/src/app/features/games/collection/characters/components/game-rules-editor/game-rules-editor.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/game-rules-editor/game-rules-editor.spec.ts](../../projects/guides-app/src/app/features/games/collection/characters/components/game-rules-editor/game-rules-editor.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/game-rules-editor/game-rules-editor.ts](../../projects/guides-app/src/app/features/games/collection/characters/components/game-rules-editor/game-rules-editor.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/components/game-rules-editor/inventory-definition-dialog.scss](../../projects/guides-app/src/app/features/games/collection/characters/components/game-rules-editor/inventory-definition-dialog.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/enums/characters.enum.ts](../../projects/guides-app/src/app/features/games/collection/characters/enums/characters.enum.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/pages/characters/character-controls.scss](../../projects/guides-app/src/app/features/games/collection/characters/pages/characters/character-controls.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/pages/characters/character-editor-images.scss](../../projects/guides-app/src/app/features/games/collection/characters/pages/characters/character-editor-images.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/pages/characters/character-editor.scss](../../projects/guides-app/src/app/features/games/collection/characters/pages/characters/character-editor.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/pages/characters/character-inventory.scss](../../projects/guides-app/src/app/features/games/collection/characters/pages/characters/character-inventory.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/pages/characters/characters.html](../../projects/guides-app/src/app/features/games/collection/characters/pages/characters/characters.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/pages/characters/characters.scss](../../projects/guides-app/src/app/features/games/collection/characters/pages/characters/characters.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/pages/characters/characters.spec.ts](../../projects/guides-app/src/app/features/games/collection/characters/pages/characters/characters.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/pages/characters/characters.ts](../../projects/guides-app/src/app/features/games/collection/characters/pages/characters/characters.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/state/characters.store.spec.ts](../../projects/guides-app/src/app/features/games/collection/characters/state/characters.store.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/types/character-display.type.ts](../../projects/guides-app/src/app/features/games/collection/characters/types/character-display.type.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/characters/utils/character-inventory.ts](../../projects/guides-app/src/app/features/games/collection/characters/utils/character-inventory.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/components/inventory-rules-editor.html](../../projects/guides-app/src/app/features/games/collection/inventory/components/inventory-rules-editor.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/components/inventory-rules-editor.scss](../../projects/guides-app/src/app/features/games/collection/inventory/components/inventory-rules-editor.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/components/inventory-rules-editor.spec.ts](../../projects/guides-app/src/app/features/games/collection/inventory/components/inventory-rules-editor.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/components/inventory-rules-editor.ts](../../projects/guides-app/src/app/features/games/collection/inventory/components/inventory-rules-editor.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/models/inventory-counts.spec.ts](../../projects/guides-app/src/app/features/games/collection/inventory/models/inventory-counts.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/models/inventory-counts.ts](../../projects/guides-app/src/app/features/games/collection/inventory/models/inventory-counts.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/models/inventory-model.ts](../../projects/guides-app/src/app/features/games/collection/inventory/models/inventory-model.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory-cards.scss](../../projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory-cards.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory-header.scss](../../projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory-header.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory-materials.scss](../../projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory-materials.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory.html](../../projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory.scss](../../projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory.spec.ts](../../projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory.ts](../../projects/guides-app/src/app/features/games/collection/inventory/pages/inventory/inventory.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/collection/inventory/state/inventory.store.spec.ts](../../projects/guides-app/src/app/features/games/collection/inventory/state/inventory.store.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/completion/achievements/pages/achievements/achievements.html](../../projects/guides-app/src/app/features/games/completion/achievements/pages/achievements/achievements.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/completion/achievements/pages/achievements/achievements.scss](../../projects/guides-app/src/app/features/games/completion/achievements/pages/achievements/achievements.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/completion/achievements/pages/achievements/achievements.spec.ts](../../projects/guides-app/src/app/features/games/completion/achievements/pages/achievements/achievements.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/completion/achievements/pages/achievements/achievements.ts](../../projects/guides-app/src/app/features/games/completion/achievements/pages/achievements/achievements.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.html](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.scss](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.ts](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.html](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.scss](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.ts](../../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/_section-heading.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/_section-heading.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/activity-subtype.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/activity-subtype.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/group-tracking.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/group-tracking.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/patch-media.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/patch-media.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/patch-reading.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/patch-reading.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/patch-reading.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/patch-reading.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/primary-quest-reading.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/primary-quest-reading.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/routes.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/routes.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/shared-presentation.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/shared-presentation.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/shared-thumbnails.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/shared-thumbnails.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.html](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.ts](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/content-list/world-quest-reading.scss](../../projects/guides-app/src/app/features/games/guides/story/components/content-list/world-quest-reading.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/chain-requirements.html](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/chain-requirements.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/chain-requirements.scss](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/chain-requirements.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/chain-requirements.ts](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/chain-requirements.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.html](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.scss](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.ts](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/requirement-picker.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-editor.html](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-editor.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-editor.scss](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-editor.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-editor.ts](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-editor.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-panels.scss](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-context-panels.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-subtype-editor.ts](../../projects/guides-app/src/app/features/games/guides/story/components/context-editor/story-subtype-editor.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/group-icon/story-group-icon.ts](../../projects/guides-app/src/app/features/games/guides/story/components/group-icon/story-group-icon.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.html](../../projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.scss](../../projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.ts](../../projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-header.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-progress.scss](../../projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-progress.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-toolbar.scss](../../projects/guides-app/src/app/features/games/guides/story/components/header/story-guide-toolbar.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/source-icon/story-source-icon.ts](../../projects/guides-app/src/app/features/games/guides/story/components/source-icon/story-source-icon.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/character-information/character-information.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/character-information/character-information.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/divider/divider.html](../../projects/guides-app/src/app/features/games/guides/story/components/templates/divider/divider.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/divider/divider.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/divider/divider.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/divider/divider.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/divider/divider.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/event-template.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/event-template.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/lore/lore.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/lore/lore.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/character-profile.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/character-profile.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/character-profile.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/character-profile.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/endgame-activity.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/endgame-activity.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/endgame-activity.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/endgame-activity.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/event-reading.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/event-reading.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/group-editor-cards.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/group-editor-cards.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-hero.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-hero.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.html](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/primary-quest-hero.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/primary-quest-hero.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/primary-quest.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/primary-quest.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/row-editor-fields.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/row-editor-fields.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/row-editor-list.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/row-editor-list.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/section-editor-nav.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/section-editor-nav.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/section-editor.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/section-editor.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/section-editor.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/section-editor.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/world-quest-title.scss](../../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/world-quest-title.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/components/templates/world-quests/world-quests.ts](../../projects/guides-app/src/app/features/games/guides/story/components/templates/world-quests/world-quests.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/navigation-group-dialog.scss](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/navigation-group-dialog.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story-editor-dialog.scss](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story-editor-dialog.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story-navigation.scss](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story-navigation.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.html](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.scss](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.ts](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/pages/story-guide/template-conversion.scss](../../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/template-conversion.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/state/story-position.store.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/state/story-position.store.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/state/story-position.store.ts](../../projects/guides-app/src/app/features/games/guides/story/state/story-position.store.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-content-types.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-content-types.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-dashboard.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-dashboard.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-dashboard.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-dashboard.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-link-source.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-link-source.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-progress.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-progress.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-progress.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-progress.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-requirement-links.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-requirement-links.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-search.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-search.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/story-search.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-search.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/world-quest.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/world-quest.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/youtube-thumbnail.spec.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/youtube-thumbnail.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/guides/story/utils/youtube-thumbnail.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/youtube-thumbnail.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/overview/game-dashboard.html](../../projects/guides-app/src/app/features/games/overview/game-dashboard.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/overview/game-dashboard.scss](../../projects/guides-app/src/app/features/games/overview/game-dashboard.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/overview/game-dashboard.spec.ts](../../projects/guides-app/src/app/features/games/overview/game-dashboard.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/overview/game-dashboard.ts](../../projects/guides-app/src/app/features/games/overview/game-dashboard.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/farming/components/farming-data-editor/farming-data-editor.html](../../projects/guides-app/src/app/features/games/progression/farming/components/farming-data-editor/farming-data-editor.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/farming/components/farming-data-editor/farming-data-editor.scss](../../projects/guides-app/src/app/features/games/progression/farming/components/farming-data-editor/farming-data-editor.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/farming/components/farming-data-editor/farming-data-editor.ts](../../projects/guides-app/src/app/features/games/progression/farming/components/farming-data-editor/farming-data-editor.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/farming/pages/farming/farming.html](../../projects/guides-app/src/app/features/games/progression/farming/pages/farming/farming.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/farming/pages/farming/farming.scss](../../projects/guides-app/src/app/features/games/progression/farming/pages/farming/farming.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/farming/pages/farming/farming.spec.ts](../../projects/guides-app/src/app/features/games/progression/farming/pages/farming/farming.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/farming/pages/farming/farming.ts](../../projects/guides-app/src/app/features/games/progression/farming/pages/farming/farming.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/farming/state/farming-preferences.ts](../../projects/guides-app/src/app/features/games/progression/farming/state/farming-preferences.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/planner/pages/progression/progression.html](../../projects/guides-app/src/app/features/games/progression/planner/pages/progression/progression.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/planner/pages/progression/progression.spec.ts](../../projects/guides-app/src/app/features/games/progression/planner/pages/progression/progression.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/planner/pages/progression/progression.ts](../../projects/guides-app/src/app/features/games/progression/planner/pages/progression/progression.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.html](../../projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.scss](../../projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.spec.ts](../../projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.ts](../../projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/shared/components/material-tile/farming-material.html](../../projects/guides-app/src/app/features/games/shared/components/material-tile/farming-material.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/shared/components/material-tile/farming-material.scss](../../projects/guides-app/src/app/features/games/shared/components/material-tile/farming-material.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/shared/components/material-tile/farming-material.ts](../../projects/guides-app/src/app/features/games/shared/components/material-tile/farming-material.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/shared/components/patch-badge/patch-badge.ts](../../projects/guides-app/src/app/features/games/shared/components/patch-badge/patch-badge.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/accounts/components/account-menu/account-menu.html](../../projects/guides-app/src/app/features/workspace/accounts/components/account-menu/account-menu.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/accounts/components/account-menu/account-menu.scss](../../projects/guides-app/src/app/features/workspace/accounts/components/account-menu/account-menu.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/accounts/components/account-menu/account-menu.spec.ts](../../projects/guides-app/src/app/features/workspace/accounts/components/account-menu/account-menu.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/accounts/components/account-menu/account-menu.ts](../../projects/guides-app/src/app/features/workspace/accounts/components/account-menu/account-menu.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-artwork.spec.ts](../../projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-artwork.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-artwork.ts](../../projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-artwork.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-loading.ts](../../projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-loading.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-progress.ts](../../projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-progress.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-section.css](../../projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-section.css) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-section.html](../../projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-section.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-section.ts](../../projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-section.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-task-group.html](../../projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-task-group.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-task-group.scss](../../projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-task-group.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-task-group.ts](../../projects/guides-app/src/app/features/workspace/dashboard/components/dashboard-task-group.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/pages/dashboard/dashboard.html](../../projects/guides-app/src/app/features/workspace/dashboard/pages/dashboard/dashboard.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/pages/dashboard/dashboard.scss](../../projects/guides-app/src/app/features/workspace/dashboard/pages/dashboard/dashboard.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/pages/dashboard/dashboard.spec.ts](../../projects/guides-app/src/app/features/workspace/dashboard/pages/dashboard/dashboard.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/pages/dashboard/dashboard.ts](../../projects/guides-app/src/app/features/workspace/dashboard/pages/dashboard/dashboard.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/state/dashboard-data.spec.ts](../../projects/guides-app/src/app/features/workspace/dashboard/state/dashboard-data.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/dashboard/state/dashboard-data.ts](../../projects/guides-app/src/app/features/workspace/dashboard/state/dashboard-data.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/errors/error-page.html](../../projects/guides-app/src/app/features/workspace/errors/error-page.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/errors/error-page.ts](../../projects/guides-app/src/app/features/workspace/errors/error-page.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/errors/error-pages.scss](../../projects/guides-app/src/app/features/workspace/errors/error-pages.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/errors/not-found-page.html](../../projects/guides-app/src/app/features/workspace/errors/not-found-page.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/errors/not-found-page.ts](../../projects/guides-app/src/app/features/workspace/errors/not-found-page.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/components/game-card.html](../../projects/guides-app/src/app/features/workspace/game-library/components/game-card.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/components/game-card.scss](../../projects/guides-app/src/app/features/workspace/game-library/components/game-card.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/components/game-card.ts](../../projects/guides-app/src/app/features/workspace/game-library/components/game-card.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/pages/game-library.html](../../projects/guides-app/src/app/features/workspace/game-library/pages/game-library.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/pages/game-library.scss](../../projects/guides-app/src/app/features/workspace/game-library/pages/game-library.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/pages/game-library.spec.ts](../../projects/guides-app/src/app/features/workspace/game-library/pages/game-library.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/game-library/pages/game-library.ts](../../projects/guides-app/src/app/features/workspace/game-library/pages/game-library.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/search/workspace-search.html](../../projects/guides-app/src/app/features/workspace/search/workspace-search.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/search/workspace-search.spec.ts](../../projects/guides-app/src/app/features/workspace/search/workspace-search.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/search/workspace-search.ts](../../projects/guides-app/src/app/features/workspace/search/workspace-search.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/settings/pages/settings/settings.html](../../projects/guides-app/src/app/features/workspace/settings/pages/settings/settings.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/settings/pages/settings/settings.spec.ts](../../projects/guides-app/src/app/features/workspace/settings/pages/settings/settings.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/workspace/settings/pages/settings/settings.ts](../../projects/guides-app/src/app/features/workspace/settings/pages/settings/settings.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.html](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.scss](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.spec.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/event-schedule-editor.spec.ts](../../projects/guides-app/src/app/layouts/main-layout/event-schedule-editor.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/workspace.html](../../projects/guides-app/src/app/layouts/main-layout/workspace.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/workspace.scss](../../projects/guides-app/src/app/layouts/main-layout/workspace.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/workspace.ts](../../projects/guides-app/src/app/layouts/main-layout/workspace.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/_checklist-layout.scss](../../projects/guides-app/src/app/shared/_checklist-layout.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/back-to-top/back-to-top.scss](../../projects/guides-app/src/app/shared/components/back-to-top/back-to-top.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/back-to-top/back-to-top.ts](../../projects/guides-app/src/app/shared/components/back-to-top/back-to-top.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/game-switcher/game-switcher.html](../../projects/guides-app/src/app/shared/components/game-switcher/game-switcher.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/game-switcher/game-switcher.scss](../../projects/guides-app/src/app/shared/components/game-switcher/game-switcher.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/game-switcher/game-switcher.spec.ts](../../projects/guides-app/src/app/shared/components/game-switcher/game-switcher.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/game-switcher/game-switcher.ts](../../projects/guides-app/src/app/shared/components/game-switcher/game-switcher.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-library-card.scss](../../projects/guides-app/src/app/shared/components/image-selector/image-library-card.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-library-preview.scss](../../projects/guides-app/src/app/shared/components/image-selector/image-library-preview.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-library.scss](../../projects/guides-app/src/app/shared/components/image-selector/image-library.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-library.service.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-library.service.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-library.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-library.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-selector.forms.spec.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.forms.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-selector.html](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-selector.scss](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-selector.spec.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-selector.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-selector.validation.spec.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.validation.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-selector.validation.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.validation.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/image-selector/image-upload-scope.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-upload-scope.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/select/select.html](../../projects/guides-app/src/app/shared/components/select/select.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/select/select.models.ts](../../projects/guides-app/src/app/shared/components/select/select.models.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/select/select.scss](../../projects/guides-app/src/app/shared/components/select/select.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/select/select.spec.ts](../../projects/guides-app/src/app/shared/components/select/select.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/components/select/select.ts](../../projects/guides-app/src/app/shared/components/select/select.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/directives/checkbox/checkbox.spec.ts](../../projects/guides-app/src/app/shared/directives/checkbox/checkbox.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/directives/checkbox/checkbox.ts](../../projects/guides-app/src/app/shared/directives/checkbox/checkbox.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/directives/dialog-focus/dialog-focus.ts](../../projects/guides-app/src/app/shared/directives/dialog-focus/dialog-focus.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/directives/select/select.ts](../../projects/guides-app/src/app/shared/directives/select/select.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/pipes/markdown/markdown.spec.ts](../../projects/guides-app/src/app/shared/pipes/markdown/markdown.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/shared/pipes/markdown/markdown.ts](../../projects/guides-app/src/app/shared/pipes/markdown/markdown.ts) — Planned edit / compatibility check.
- [projects/common/achievements/achievement-catalog.ts](../../projects/common/achievements/achievement-catalog.ts) — Review with AR-OTH-010.
- [projects/common/achievements/achievement-rewards.ts](../../projects/common/achievements/achievement-rewards.ts) — Review with AR-OTH-010.
- [projects/common/achievements/achievements.ts](../../projects/common/achievements/achievements.ts) — Review with AR-OTH-010.
- [projects/common/dashboard/dashboard-summary.ts](../../projects/common/dashboard/dashboard-summary.ts) — Review with AR-OTH-010.
- [projects/common/dashboard/story-dashboard.ts](../../projects/common/dashboard/story-dashboard.ts) — Review with AR-OTH-010.
- [projects/common/dashboard/story-progress.ts](../../projects/common/dashboard/story-progress.ts) — Review with AR-OTH-010.
- [projects/common/images/game-images.ts](../../projects/common/images/game-images.ts) — Review with AR-OTH-010.
- [projects/common/images/image-categories.ts](../../projects/common/images/image-categories.ts) — Review with AR-OTH-010.
- [projects/common/player/player-progress.ts](../../projects/common/player/player-progress.ts) — Review with AR-OTH-010.
- [projects/common/player/progress-activity.ts](../../projects/common/player/progress-activity.ts) — Review with AR-OTH-010.
- [projects/common/player/teams.ts](../../projects/common/player/teams.ts) — Review with AR-OTH-010.
- [projects/common/testing/achievement-fixture.ts](../../projects/common/testing/achievement-fixture.ts) — Review with AR-OTH-010.
- [projects/common/testing/event-fixture.ts](../../projects/common/testing/event-fixture.ts) — Review with AR-OTH-010.
- [projects/common/testing/story-checklist-fixture.ts](../../projects/common/testing/story-checklist-fixture.ts) — Review with AR-OTH-010.
- [projects/common/tsconfig.common.json](../../projects/common/tsconfig.common.json) — Review with AR-OTH-010.
- [projects/common/tsconfig.lint.json](../../projects/common/tsconfig.lint.json) — Review with AR-OTH-010.
- [projects/guides-app/src/app/app.config.ts](../../projects/guides-app/src/app/app.config.ts) — Review with AR-OTH-010.
- [projects/guides-app/src/app/app.html](../../projects/guides-app/src/app/app.html) — Review with AR-OTH-010.
- [projects/guides-app/src/app/app.routes.spec.ts](../../projects/guides-app/src/app/app.routes.spec.ts) — Review with AR-OTH-010.
- [projects/guides-app/src/app/app.routes.ts](../../projects/guides-app/src/app/app.routes.ts) — Review with AR-OTH-010.
- [projects/guides-app/src/app/app.scss](../../projects/guides-app/src/app/app.scss) — Review with AR-OTH-010.
- [projects/guides-app/src/app/app.ts](../../projects/guides-app/src/app/app.ts) — Review with AR-OTH-010.
- [projects/guides-app/src/app/games/registry/game-themes.ts](../../projects/guides-app/src/app/games/registry/game-themes.ts) — Review with AR-OTH-010.
- [projects/guides-app/src/app/models/types/index.ts](../../projects/guides-app/src/app/models/types/index.ts) — Review with AR-OTH-010.
- [projects/guides-app/src/app/models/types/theme.type.ts](../../projects/guides-app/src/app/models/types/theme.type.ts) — Review with AR-OTH-010.
- [projects/guides-app/src/app/routes/features.ts](../../projects/guides-app/src/app/routes/features.ts) — Review with AR-OTH-010.
- [projects/guides-app/src/app/routes/global.ts](../../projects/guides-app/src/app/routes/global.ts) — Review with AR-OTH-010.
- [projects/guides-app/src/app/routes/index.ts](../../projects/guides-app/src/app/routes/index.ts) — Review with AR-OTH-010.
- [projects/middleware/e2e/auth0-config.ts](../../projects/middleware/e2e/auth0-config.ts) — Review with AR-OTH-010.
- [projects/middleware/e2e/stack-smoke.ts](../../projects/middleware/e2e/stack-smoke.ts) — Review with AR-OTH-010.
- [projects/middleware/e2e/tsconfig.json](../../projects/middleware/e2e/tsconfig.json) — Review with AR-OTH-010.
- [projects/middleware/README.md](../../projects/middleware/README.md) — Review with AR-OTH-010.
- [projects/middleware/scripts/audits/content-reference-migration.ts](../../projects/middleware/scripts/audits/content-reference-migration.ts) — Review with AR-OTH-010.
- [projects/middleware/scripts/audits/story-link-sources.ts](../../projects/middleware/scripts/audits/story-link-sources.ts) — Review with AR-OTH-010.
- [projects/middleware/scripts/database.mjs](../../projects/middleware/scripts/database.mjs) — Review with AR-OTH-010.
- [projects/middleware/scripts/migrate.ts](../../projects/middleware/scripts/migrate.ts) — Review with AR-OTH-010.
- [projects/middleware/scripts/migrations/character-story-migration.ts](../../projects/middleware/scripts/migrations/character-story-migration.ts) — Review with AR-OTH-010.
- [projects/middleware/scripts/migrations/entity-ids.ts](../../projects/middleware/scripts/migrations/entity-ids.ts) — Review with AR-OTH-010.
- [projects/middleware/scripts/migrations/event-schedule-audit.ts](../../projects/middleware/scripts/migrations/event-schedule-audit.ts) — Review with AR-OTH-010.
- [projects/middleware/scripts/migrations/image-category-migration.ts](../../projects/middleware/scripts/migrations/image-category-migration.ts) — Review with AR-OTH-010.
- [projects/middleware/scripts/migrations/main-quest-migration.ts](../../projects/middleware/scripts/migrations/main-quest-migration.ts) — Review with AR-OTH-010.
- [projects/middleware/scripts/stack-smoke.mjs](../../projects/middleware/scripts/stack-smoke.mjs) — Review with AR-OTH-010.
- [projects/middleware/scripts/start.mjs](../../projects/middleware/scripts/start.mjs) — Review with AR-OTH-010.
- [projects/middleware/scripts/test.mjs](../../projects/middleware/scripts/test.mjs) — Review with AR-OTH-010.
- [projects/middleware/src/app/app.ts](../../projects/middleware/src/app/app.ts) — Review with AR-OTH-010.
- [projects/middleware/src/app/app.types.ts](../../projects/middleware/src/app/app.types.ts) — Review with AR-OTH-010.
- [projects/middleware/src/app/routes.ts](../../projects/middleware/src/app/routes.ts) — Review with AR-OTH-010.
- [projects/middleware/src/app/server.ts](../../projects/middleware/src/app/server.ts) — Review with AR-OTH-010.
- [projects/middleware/src/config/cors.ts](../../projects/middleware/src/config/cors.ts) — Review with AR-OTH-010.
- [projects/middleware/src/config/environment.ts](../../projects/middleware/src/config/environment.ts) — Review with AR-OTH-010.
- [projects/middleware/src/core/auth/auth.middleware.ts](../../projects/middleware/src/core/auth/auth.middleware.ts) — Review with AR-OTH-010.
- [projects/middleware/src/core/auth/auth.types.ts](../../projects/middleware/src/core/auth/auth.types.ts) — Review with AR-OTH-010.
- [projects/middleware/src/core/auth/providers/auth0.provider.test.ts](../../projects/middleware/src/core/auth/providers/auth0.provider.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/core/auth/providers/auth0.provider.ts](../../projects/middleware/src/core/auth/providers/auth0.provider.ts) — Review with AR-OTH-010.
- [projects/middleware/src/core/database/connection.ts](../../projects/middleware/src/core/database/connection.ts) — Review with AR-OTH-010.
- [projects/middleware/src/core/errors/app-error.ts](../../projects/middleware/src/core/errors/app-error.ts) — Review with AR-OTH-010.
- [projects/middleware/src/core/errors/error-handler.ts](../../projects/middleware/src/core/errors/error-handler.ts) — Review with AR-OTH-010.
- [projects/middleware/src/core/http/rate-limit.ts](../../projects/middleware/src/core/http/rate-limit.ts) — Review with AR-OTH-010.
- [projects/middleware/src/core/http/request-body.ts](../../projects/middleware/src/core/http/request-body.ts) — Review with AR-OTH-010.
- [projects/middleware/src/core/http/response.ts](../../projects/middleware/src/core/http/response.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/auth/auth.routes.ts](../../projects/middleware/src/modules/auth/auth.routes.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/characters/character-details.test.ts](../../projects/middleware/src/modules/characters/character-details.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/characters/character-extension.test.ts](../../projects/middleware/src/modules/characters/character-extension.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/characters/character-rules.test.ts](../../projects/middleware/src/modules/characters/character-rules.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/characters/character-story-migration.ts](../../projects/middleware/src/modules/characters/character-story-migration.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/characters/character-story.test.ts](../../projects/middleware/src/modules/characters/character-story.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/characters/characters.routes.test.ts](../../projects/middleware/src/modules/characters/characters.routes.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/characters/characters.routes.ts](../../projects/middleware/src/modules/characters/characters.routes.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/characters/characters.service.ts](../../projects/middleware/src/modules/characters/characters.service.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/characters/characters.test.ts](../../projects/middleware/src/modules/characters/characters.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/content-review/achievement-category-review.ts](../../projects/middleware/src/modules/content-review/achievement-category-review.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/content-review/content-review.repository.ts](../../projects/middleware/src/modules/content-review/content-review.repository.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/content-review/content-review.routes.ts](../../projects/middleware/src/modules/content-review/content-review.routes.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/content-review/content-review.test.ts](../../projects/middleware/src/modules/content-review/content-review.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/content-review/event-classification-review.ts](../../projects/middleware/src/modules/content-review/event-classification-review.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/content-review/objectives.test.ts](../../projects/middleware/src/modules/content-review/objectives.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/content-review/objectives.ts](../../projects/middleware/src/modules/content-review/objectives.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/dashboard/dashboard.routes.ts](../../projects/middleware/src/modules/dashboard/dashboard.routes.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/dashboard/dashboard.test.ts](../../projects/middleware/src/modules/dashboard/dashboard.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/documents/achievements.test.ts](../../projects/middleware/src/modules/documents/achievements.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/documents/character-document.test.ts](../../projects/middleware/src/modules/documents/character-document.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/documents/character-document.ts](../../projects/middleware/src/modules/documents/character-document.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/documents/entity-id.test.ts](../../projects/middleware/src/modules/documents/entity-id.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/documents/game-configuration-document.test.ts](../../projects/middleware/src/modules/documents/game-configuration-document.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/documents/game-configuration-document.ts](../../projects/middleware/src/modules/documents/game-configuration-document.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/documents/game-document.test.ts](../../projects/middleware/src/modules/documents/game-document.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/documents/game-document.ts](../../projects/middleware/src/modules/documents/game-document.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/documents/inventory-document.test.ts](../../projects/middleware/src/modules/documents/inventory-document.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/documents/inventory-document.ts](../../projects/middleware/src/modules/documents/inventory-document.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/documents/main-quests/main-quest-document.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest-document.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/documents/main-quests/main-quest.test.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/documents/stored-document.types.ts](../../projects/middleware/src/modules/documents/stored-document.types.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/farming/farming.test.ts](../../projects/middleware/src/modules/farming/farming.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/health/health.routes.ts](../../projects/middleware/src/modules/health/health.routes.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/images/image-category-migration.test.ts](../../projects/middleware/src/modules/images/image-category-migration.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/images/image-category-migration.ts](../../projects/middleware/src/modules/images/image-category-migration.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/images/images.controller.ts](../../projects/middleware/src/modules/images/images.controller.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/images/images.repository.test.ts](../../projects/middleware/src/modules/images/images.repository.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/images/images.repository.ts](../../projects/middleware/src/modules/images/images.repository.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/images/images.routes.ts](../../projects/middleware/src/modules/images/images.routes.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/images/images.schema.ts](../../projects/middleware/src/modules/images/images.schema.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/images/images.service.ts](../../projects/middleware/src/modules/images/images.service.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/inventory/inventory-management.test.ts](../../projects/middleware/src/modules/inventory/inventory-management.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/inventory/inventory.routes.ts](../../projects/middleware/src/modules/inventory/inventory.routes.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/inventory/inventory.service.ts](../../projects/middleware/src/modules/inventory/inventory.service.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/inventory/inventory.test.ts](../../projects/middleware/src/modules/inventory/inventory.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/progress/character-progress-document.ts](../../projects/middleware/src/modules/progress/character-progress-document.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/progress/progress.controller.ts](../../projects/middleware/src/modules/progress/progress.controller.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/progress/progress.repository.ts](../../projects/middleware/src/modules/progress/progress.repository.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/progress/progress.routes.ts](../../projects/middleware/src/modules/progress/progress.routes.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/progress/progress.service.test.ts](../../projects/middleware/src/modules/progress/progress.service.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/progress/progress.service.ts](../../projects/middleware/src/modules/progress/progress.service.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/progress/redemption.test.ts](../../projects/middleware/src/modules/progress/redemption.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/progress/redemption.ts](../../projects/middleware/src/modules/progress/redemption.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/progress/shared-progress.test.ts](../../projects/middleware/src/modules/progress/shared-progress.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/teams/teams.service.ts](../../projects/middleware/src/modules/teams/teams.service.ts) — Review with AR-OTH-010.
- [projects/middleware/src/modules/teams/teams.test.ts](../../projects/middleware/src/modules/teams/teams.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/tests/helpers/cookie-auth.ts](../../projects/middleware/src/tests/helpers/cookie-auth.ts) — Review with AR-OTH-010.
- [projects/middleware/src/tests/helpers/test-support.ts](../../projects/middleware/src/tests/helpers/test-support.ts) — Review with AR-OTH-010.
- [projects/middleware/src/tests/integration/auth.integration.test.ts](../../projects/middleware/src/tests/integration/auth.integration.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/tests/integration/games.integration.test.ts](../../projects/middleware/src/tests/integration/games.integration.test.ts) — Review with AR-OTH-010.
- [projects/middleware/src/tests/integration/images.integration.test.ts](../../projects/middleware/src/tests/integration/images.integration.test.ts) — Review with AR-OTH-010.
- [projects/middleware/tsconfig.json](../../projects/middleware/tsconfig.json) — Review with AR-OTH-010.
- [projects/middleware/tsconfig.lint.json](../../projects/middleware/tsconfig.lint.json) — Review with AR-OTH-010.

</details>

- [ ] **[AR-OTH-001] Refactor authentication and transport ownership**
  - After: AR-ST2-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Auth0 recovery, token handling, HTTP errors, request cancellation and retry policy have one explicit owner with no authentication bypass.
  - Individual files: [AR-OTH file list](#files-ar-oth).
  <!-- notes:AR-OTH-001 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OTH-001 -->

- [ ] **[AR-OTH-002] Split workspace state into domain facades**
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-001.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Shared catalog data, personal progress and UI preferences use typed boundaries and avoid full-layout replacement on small writes.
  - Individual files: [AR-OTH file list](#files-ar-oth).
  <!-- notes:AR-OTH-002 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OTH-002 -->

- [ ] **[AR-OTH-003] Refactor global and game dashboards into read models**
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-002.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Continue Playing uses progression timestamps.
    - task completion preserves stable cards and common scheduling assignments.
  - Individual files: [AR-OTH file list](#files-ar-oth).
  <!-- notes:AR-OTH-003 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OTH-003 -->

- [ ] **[AR-OTH-004] Refactor inventory and equipment adapters**
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-003.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Existing quantities, owned copies, recipes and assignment APIs consume canonical contracts without redesigning their working UI.
  - Individual files: [AR-OTH file list](#files-ar-oth).
  <!-- notes:AR-OTH-004 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OTH-004 -->

- [ ] **[AR-OTH-005] Refactor character collection and rules adapters**
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-004.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Shared definitions, personal progression, game rules and image references are separated and tested through current dialogs.
  - Individual files: [AR-OTH file list](#files-ar-oth).
  <!-- notes:AR-OTH-005 -->
Follow the [character data unification checklist](character-unification.md) for adapter retirement and cutover. The workspace API still uses compatibility projections pending a separate stored-data audit.
  <!-- /notes:AR-OTH-005 -->

- [ ] **[AR-OTH-006] Refactor team and planner state adapters**
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-005.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Membership, owned assignments and goals remain account-specific.
    - derived plan totals are not saved as shared content.
  - Individual files: [AR-OTH file list](#files-ar-oth).
  <!-- notes:AR-OTH-006 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OTH-006 -->

- [ ] **[AR-OTH-007] Refactor farming source and cost calculations**
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-006.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Sources, availability, transition costs and missing-data diagnostics share pure helpers with inventory and characters.
  - Individual files: [AR-OTH file list](#files-ar-oth).
  <!-- notes:AR-OTH-007 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OTH-007 -->

- [ ] **[AR-OTH-008] Audit every remaining Angular component and utility**
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-007.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - All assigned app/core/layout/shared/feature files receive a retain/refactor/remove decision including pipes, directives, assets hooks, specs and styles.
  - Individual files: [AR-OTH file list](#files-ar-oth).
  <!-- notes:AR-OTH-008 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OTH-008 -->

- [ ] **[AR-OTH-009] Consolidate application accessibility and design primitives**
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-008.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Shared dropdowns, checkboxes, dialogs, loading states, focus and keyboard interactions replace remaining divergent controls.
  - Individual files: [AR-OTH file list](#files-ar-oth).
  <!-- notes:AR-OTH-009 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OTH-009 -->

- [ ] **[AR-OTH-010] GATE close remaining runtime and UI refactoring**
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-009.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - All assigned common/runtime/frontend files pass isolated domain tests, application build and representative browser regressions.
  - Individual files: [AR-OTH file list](#files-ar-oth).
  <!-- notes:AR-OTH-010 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OTH-010 -->

### 11 - Remaining files, tooling and operations

<a id="files-ar-ops"></a>
<details><summary>Individual files for AR-OPS (190)</summary>

- [.env.example](../../.env.example) — Review contract only.
- [.github/dependabot.yml](../../.github/dependabot.yml) — Planned edit / compatibility check.
- [.github/pull_request_template.md](../../.github/pull_request_template.md) — Planned edit / compatibility check.
- [.github/rulesets/protected-branches.json](../../.github/rulesets/protected-branches.json) — Planned edit / compatibility check.
- [.github/workflows/auto-merge.yml](../../.github/workflows/auto-merge.yml) — Planned edit / compatibility check.
- [.github/workflows/browser-integration.yml](../../.github/workflows/browser-integration.yml) — Planned edit / compatibility check.
- [.github/workflows/ci.yml](../../.github/workflows/ci.yml) — Planned edit / compatibility check.
- [.github/workflows/dependency-audit.yml](../../.github/workflows/dependency-audit.yml) — Planned edit / compatibility check.
- [angular.json](../../angular.json) — Planned edit / compatibility check.
- [docs/dependency-upgrade-2026-12-10.md](../../docs/dependency-upgrade-2026-12-10.md) — Planned edit / compatibility check.
- [docs/operations/release-policy.md](../../docs/operations/release-policy.md) — Planned edit / compatibility check.
- [docs/README.md](../../docs/README.md) — Planned edit / compatibility check.
- [package.json](../../package.json) — Planned edit / compatibility check.
- [projects/middleware/e2e/auth0-config.ts](../../projects/middleware/e2e/auth0-config.ts) — Planned edit / compatibility check.
- [projects/middleware/e2e/stack-smoke.ts](../../projects/middleware/e2e/stack-smoke.ts) — Planned edit / compatibility check.
- [projects/middleware/e2e/tsconfig.json](../../projects/middleware/e2e/tsconfig.json) — Planned edit / compatibility check.
- [projects/middleware/README.md](../../projects/middleware/README.md) — Planned edit / compatibility check.
- [projects/middleware/scripts/audits/content-reference-migration.ts](../../projects/middleware/scripts/audits/content-reference-migration.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/audits/story-link-sources.ts](../../projects/middleware/scripts/audits/story-link-sources.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/database.mjs](../../projects/middleware/scripts/database.mjs) — Planned edit / compatibility check.
- [projects/middleware/scripts/migrate.ts](../../projects/middleware/scripts/migrate.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/migrations/character-story-migration.ts](../../projects/middleware/scripts/migrations/character-story-migration.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/migrations/entity-ids.ts](../../projects/middleware/scripts/migrations/entity-ids.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/migrations/event-schedule-audit.ts](../../projects/middleware/scripts/migrations/event-schedule-audit.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/migrations/image-category-migration.ts](../../projects/middleware/scripts/migrations/image-category-migration.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/migrations/main-quest-migration.ts](../../projects/middleware/scripts/migrations/main-quest-migration.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/stack-smoke.mjs](../../projects/middleware/scripts/stack-smoke.mjs) — Planned edit / compatibility check.
- [projects/middleware/scripts/start.mjs](../../projects/middleware/scripts/start.mjs) — Planned edit / compatibility check.
- [projects/middleware/scripts/test.mjs](../../projects/middleware/scripts/test.mjs) — Planned edit / compatibility check.
- [projects/middleware/src/app/app.ts](../../projects/middleware/src/app/app.ts) — Planned edit / compatibility check.
- [projects/middleware/src/app/app.types.ts](../../projects/middleware/src/app/app.types.ts) — Planned edit / compatibility check.
- [projects/middleware/src/app/routes.ts](../../projects/middleware/src/app/routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/app/server.ts](../../projects/middleware/src/app/server.ts) — Planned edit / compatibility check.
- [projects/middleware/src/config/cors.ts](../../projects/middleware/src/config/cors.ts) — Planned edit / compatibility check.
- [projects/middleware/src/config/environment.ts](../../projects/middleware/src/config/environment.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/auth/auth.middleware.ts](../../projects/middleware/src/core/auth/auth.middleware.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/auth/auth.types.ts](../../projects/middleware/src/core/auth/auth.types.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/auth/providers/auth0.provider.test.ts](../../projects/middleware/src/core/auth/providers/auth0.provider.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/auth/providers/auth0.provider.ts](../../projects/middleware/src/core/auth/providers/auth0.provider.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/database/connection.ts](../../projects/middleware/src/core/database/connection.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/errors/app-error.ts](../../projects/middleware/src/core/errors/app-error.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/errors/error-handler.ts](../../projects/middleware/src/core/errors/error-handler.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/http/rate-limit.ts](../../projects/middleware/src/core/http/rate-limit.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/http/request-body.ts](../../projects/middleware/src/core/http/request-body.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/http/response.ts](../../projects/middleware/src/core/http/response.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/auth/auth.routes.ts](../../projects/middleware/src/modules/auth/auth.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-details.test.ts](../../projects/middleware/src/modules/characters/character-details.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-extension.test.ts](../../projects/middleware/src/modules/characters/character-extension.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-rules.test.ts](../../projects/middleware/src/modules/characters/character-rules.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-story-migration.ts](../../projects/middleware/src/modules/characters/character-story-migration.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-story.test.ts](../../projects/middleware/src/modules/characters/character-story.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/characters.routes.test.ts](../../projects/middleware/src/modules/characters/characters.routes.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/characters.routes.ts](../../projects/middleware/src/modules/characters/characters.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/characters.service.ts](../../projects/middleware/src/modules/characters/characters.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/characters.test.ts](../../projects/middleware/src/modules/characters/characters.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/achievement-category-review.ts](../../projects/middleware/src/modules/content-review/achievement-category-review.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/content-review.repository.ts](../../projects/middleware/src/modules/content-review/content-review.repository.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/content-review.routes.ts](../../projects/middleware/src/modules/content-review/content-review.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/content-review.test.ts](../../projects/middleware/src/modules/content-review/content-review.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/event-classification-review.ts](../../projects/middleware/src/modules/content-review/event-classification-review.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/objectives.test.ts](../../projects/middleware/src/modules/content-review/objectives.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/objectives.ts](../../projects/middleware/src/modules/content-review/objectives.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/dashboard/dashboard.routes.ts](../../projects/middleware/src/modules/dashboard/dashboard.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/dashboard/dashboard.test.ts](../../projects/middleware/src/modules/dashboard/dashboard.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/achievements.test.ts](../../projects/middleware/src/modules/documents/achievements.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/character-document.test.ts](../../projects/middleware/src/modules/documents/character-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/character-document.ts](../../projects/middleware/src/modules/documents/character-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/entity-id.test.ts](../../projects/middleware/src/modules/documents/entity-id.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/game-configuration-document.test.ts](../../projects/middleware/src/modules/documents/game-configuration-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/game-configuration-document.ts](../../projects/middleware/src/modules/documents/game-configuration-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/game-document.test.ts](../../projects/middleware/src/modules/documents/game-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/game-document.ts](../../projects/middleware/src/modules/documents/game-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/inventory-document.test.ts](../../projects/middleware/src/modules/documents/inventory-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/inventory-document.ts](../../projects/middleware/src/modules/documents/inventory-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/main-quests/main-quest-document.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/main-quests/main-quest.test.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stored-document.types.ts](../../projects/middleware/src/modules/documents/stored-document.types.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/content-reference.test.ts](../../projects/middleware/src/modules/documents/stories/content-reference.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/content-relationships.test.ts](../../projects/middleware/src/modules/documents/stories/content-relationships.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-checklist.test.ts](../../projects/middleware/src/modules/documents/stories/story-checklist.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-document.test.ts](../../projects/middleware/src/modules/documents/stories/story-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-document.ts](../../projects/middleware/src/modules/documents/stories/story-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-group-progress.test.ts](../../projects/middleware/src/modules/documents/stories/story-group-progress.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-preservation.test.ts](../../projects/middleware/src/modules/documents/stories/story-preservation.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-progress.service.ts](../../projects/middleware/src/modules/documents/stories/story-progress.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-redesign.test.ts](../../projects/middleware/src/modules/documents/stories/story-redesign.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-template.test.ts](../../projects/middleware/src/modules/documents/stories/story-template.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/template-conversion.test.ts](../../projects/middleware/src/modules/documents/stories/template-conversion.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/events/event-import.test.ts](../../projects/middleware/src/modules/events/event-import.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/events/event-schedule-validation.test.ts](../../projects/middleware/src/modules/events/event-schedule-validation.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/events/event-story.test.ts](../../projects/middleware/src/modules/events/event-story.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/events/event-tasks.test.ts](../../projects/middleware/src/modules/events/event-tasks.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/events/linked-events.test.ts](../../projects/middleware/src/modules/events/linked-events.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/farming/farming.test.ts](../../projects/middleware/src/modules/farming/farming.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/game-library/game-library.repository.ts](../../projects/middleware/src/modules/game-library/game-library.repository.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/game-library/game-library.routes.ts](../../projects/middleware/src/modules/game-library/game-library.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/game-library/game-library.test.ts](../../projects/middleware/src/modules/game-library/game-library.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/games/game-registry.test.ts](../../projects/middleware/src/modules/games/game-registry.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/games/games.controller.ts](../../projects/middleware/src/modules/games/games.controller.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/games/games.repository.ts](../../projects/middleware/src/modules/games/games.repository.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/games/games.routes.ts](../../projects/middleware/src/modules/games/games.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/games/games.service.test.ts](../../projects/middleware/src/modules/games/games.service.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/games/games.service.ts](../../projects/middleware/src/modules/games/games.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/health/health.routes.ts](../../projects/middleware/src/modules/health/health.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/images/image-category-migration.test.ts](../../projects/middleware/src/modules/images/image-category-migration.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/images/image-category-migration.ts](../../projects/middleware/src/modules/images/image-category-migration.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/images/images.controller.ts](../../projects/middleware/src/modules/images/images.controller.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/images/images.repository.test.ts](../../projects/middleware/src/modules/images/images.repository.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/images/images.repository.ts](../../projects/middleware/src/modules/images/images.repository.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/images/images.routes.ts](../../projects/middleware/src/modules/images/images.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/images/images.schema.ts](../../projects/middleware/src/modules/images/images.schema.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/images/images.service.ts](../../projects/middleware/src/modules/images/images.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/inventory/inventory-management.test.ts](../../projects/middleware/src/modules/inventory/inventory-management.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/inventory/inventory.routes.ts](../../projects/middleware/src/modules/inventory/inventory.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/inventory/inventory.service.ts](../../projects/middleware/src/modules/inventory/inventory.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/inventory/inventory.test.ts](../../projects/middleware/src/modules/inventory/inventory.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/progress/character-progress-document.ts](../../projects/middleware/src/modules/progress/character-progress-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/progress/progress.controller.ts](../../projects/middleware/src/modules/progress/progress.controller.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/progress/progress.repository.ts](../../projects/middleware/src/modules/progress/progress.repository.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/progress/progress.routes.ts](../../projects/middleware/src/modules/progress/progress.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/progress/progress.service.test.ts](../../projects/middleware/src/modules/progress/progress.service.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/progress/progress.service.ts](../../projects/middleware/src/modules/progress/progress.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/progress/redemption.test.ts](../../projects/middleware/src/modules/progress/redemption.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/progress/redemption.ts](../../projects/middleware/src/modules/progress/redemption.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/progress/shared-progress.test.ts](../../projects/middleware/src/modules/progress/shared-progress.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/teams/teams.service.ts](../../projects/middleware/src/modules/teams/teams.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/teams/teams.test.ts](../../projects/middleware/src/modules/teams/teams.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/tests/helpers/cookie-auth.ts](../../projects/middleware/src/tests/helpers/cookie-auth.ts) — Planned edit / compatibility check.
- [projects/middleware/src/tests/helpers/test-support.ts](../../projects/middleware/src/tests/helpers/test-support.ts) — Planned edit / compatibility check.
- [projects/middleware/src/tests/integration/auth.integration.test.ts](../../projects/middleware/src/tests/integration/auth.integration.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/tests/integration/games.integration.test.ts](../../projects/middleware/src/tests/integration/games.integration.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/tests/integration/images.integration.test.ts](../../projects/middleware/src/tests/integration/images.integration.test.ts) — Planned edit / compatibility check.
- [projects/middleware/tsconfig.json](../../projects/middleware/tsconfig.json) — Planned edit / compatibility check.
- [projects/middleware/tsconfig.lint.json](../../projects/middleware/tsconfig.lint.json) — Planned edit / compatibility check.
- [tooling/eslint/project-boundaries.mjs](../../tooling/eslint/project-boundaries.mjs) — Planned edit / compatibility check.
- [tooling/eslint/project-boundaries.test.mjs](../../tooling/eslint/project-boundaries.test.mjs) — Planned edit / compatibility check.
- [tooling/planning/catalog.mjs](../../tooling/planning/catalog.mjs) — Planned edit / compatibility check.
- [tooling/planning/changelog.test.mjs](../../tooling/planning/changelog.test.mjs) — Planned edit / compatibility check.
- [tooling/planning/character-files.mjs](../../tooling/planning/character-files.mjs) — Planned edit / compatibility check.
- [tooling/planning/current-state.json](../../tooling/planning/current-state.json) — Planned edit / compatibility check.
- [tooling/planning/data-types.mjs](../../tooling/planning/data-types.mjs) — Planned edit / compatibility check.
- [tooling/planning/file-reviews.mjs](../../tooling/planning/file-reviews.mjs) — Planned edit / compatibility check.
- [tooling/planning/generate-plans.mjs](../../tooling/planning/generate-plans.mjs) — Planned edit / compatibility check.
- [tooling/planning/generate-plans.test.mjs](../../tooling/planning/generate-plans.test.mjs) — Planned edit / compatibility check.
- [tooling/planning/plan-details.mjs](../../tooling/planning/plan-details.mjs) — Planned edit / compatibility check.
- [tooling/planning/reference-material.json](../../tooling/planning/reference-material.json) — Planned edit / compatibility check.
- [tooling/planning/reference-material.mjs](../../tooling/planning/reference-material.mjs) — Planned edit / compatibility check.
- [tooling/planning/tracking-summary.mjs](../../tooling/planning/tracking-summary.mjs) — Planned edit / compatibility check.
- [tooling/README.md](../../tooling/README.md) — Planned edit / compatibility check.
- [tsconfig.json](../../tsconfig.json) — Planned edit / compatibility check.
- [.dockerignore](../../.dockerignore) — Review with AR-OPS-002.
- [.editorconfig](../../.editorconfig) — Review with AR-OPS-002.
- [.gitignore](../../.gitignore) — Review with AR-OPS-002.
- [.node-version](../../.node-version) — Review with AR-OPS-002.
- [.vscode/extensions.json](../../.vscode/extensions.json) — Review with AR-OPS-002.
- [.vscode/launch.json](../../.vscode/launch.json) — Review with AR-OPS-002.
- [.vscode/mcp.json](../../.vscode/mcp.json) — Review with AR-OPS-002.
- [.vscode/tasks.json](../../.vscode/tasks.json) — Review with AR-OPS-002.
- [CHANGELOG.md](../../CHANGELOG.md) — Review with AR-OPS-009.
- [eslint.config.js](../../eslint.config.js) — Review with AR-OPS-002.
- [package-lock.json](../../package-lock.json) — Review with AR-OPS-002.
- [projects/guides-app/proxy.conf.cjs](../../projects/guides-app/proxy.conf.cjs) — Review with AR-OPS-002.
- [projects/guides-app/public/favicon.svg](../../projects/guides-app/public/favicon.svg) — Review with AR-OPS-002.
- [projects/guides-app/public/source-icons/fextralife.svg](../../projects/guides-app/public/source-icons/fextralife.svg) — Review with AR-OPS-002.
- [projects/guides-app/public/source-icons/game8.webp](../../projects/guides-app/public/source-icons/game8.webp) — Review with AR-OPS-002.
- [projects/guides-app/public/source-icons/hoyolab.webp](../../projects/guides-app/public/source-icons/hoyolab.webp) — Review with AR-OPS-002.
- [projects/guides-app/public/source-icons/neoseeker.svg](../../projects/guides-app/public/source-icons/neoseeker.svg) — Review with AR-OPS-002.
- [projects/guides-app/src/index.html](../../projects/guides-app/src/index.html) — Review with AR-OPS-002.
- [projects/guides-app/src/main.ts](../../projects/guides-app/src/main.ts) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/_form-controls.scss](../../projects/guides-app/src/styles/_form-controls.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/_story-layout.scss](../../projects/guides-app/src/styles/_story-layout.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/_story-reading.scss](../../projects/guides-app/src/styles/_story-reading.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/_workspace.scss](../../projects/guides-app/src/styles/_workspace.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/components/_checkbox.scss](../../projects/guides-app/src/styles/components/_checkbox.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/components/_dropdown-control.scss](../../projects/guides-app/src/styles/components/_dropdown-control.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/components/_dropdown.scss](../../projects/guides-app/src/styles/components/_dropdown.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/components/_select.scss](../../projects/guides-app/src/styles/components/_select.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/styles.scss](../../projects/guides-app/src/styles/styles.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/themes/_dark-theme.scss](../../projects/guides-app/src/styles/themes/_dark-theme.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/themes/_game-themes.scss](../../projects/guides-app/src/styles/themes/_game-themes.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/themes/_light-theme.scss](../../projects/guides-app/src/styles/themes/_light-theme.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/themes/_story-topics.scss](../../projects/guides-app/src/styles/themes/_story-topics.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/themes/_theme-mixin.scss](../../projects/guides-app/src/styles/themes/_theme-mixin.scss) — Review with AR-OPS-002.
- [projects/guides-app/src/styles/themes/_variables.scss](../../projects/guides-app/src/styles/themes/_variables.scss) — Review with AR-OPS-002.
- [projects/guides-app/tsconfig.app.json](../../projects/guides-app/tsconfig.app.json) — Review with AR-OPS-002.
- [projects/guides-app/tsconfig.lint.json](../../projects/guides-app/tsconfig.lint.json) — Review with AR-OPS-002.
- [projects/guides-app/tsconfig.spec.json](../../projects/guides-app/tsconfig.spec.json) — Review with AR-OPS-002.
- [projects/lib/tsconfig.lib.json](../../projects/lib/tsconfig.lib.json) — Review with AR-OPS-002.
- [projects/lib/tsconfig.lint.json](../../projects/lib/tsconfig.lint.json) — Review with AR-OPS-002.
- [README.md](../../README.md) — Review with AR-OPS-003.

</details>

- [ ] **[AR-OPS-001] Audit tooling aliases lint and test runner configuration**
  - After: AR-OTH-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Every maintained configuration/tooling file has an owner.
    - build/type/lint/test tasks use consistent project boundaries and direct dependencies.
  - Individual files: [AR-OPS file list](#files-ar-ops).
  <!-- notes:AR-OPS-001 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OPS-001 -->

- [ ] **[AR-OPS-002] Audit root project and editor configuration**
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-001.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Package scripts, lockfile, Node/npm declarations, Angular configs, tsconfigs, editor settings and ignores have a retain/refactor/remove decision.
  - Individual files: [AR-OPS file list](#files-ar-ops).
  <!-- notes:AR-OPS-002 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OPS-002 -->

- [ ] **[AR-OPS-003] Reconcile all documentation with implemented behavior**
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-002.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Each documentation/changelog file is current, superseded with a link, or retained as dated evidence.
    - completed work is not rewritten as future work.
  - Individual files: [AR-OPS file list](#files-ar-ops).
  <!-- notes:AR-OPS-003 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OPS-003 -->

- [ ] **[AR-OPS-004] Audit environment contract without exposing secrets**
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-003.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Every .env.example key has a consumer/default/scope entry.
    - live .env contents remain private and are never copied into plans or exports.
  - Individual files: [AR-OPS file list](#files-ar-ops).
  <!-- notes:AR-OPS-004 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OPS-004 -->

- [ ] **[AR-OPS-005] Audit database binaries backups and migrations**
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-004.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Binary/data/backup paths are accounted for as operational assets.
    - retention and recovery are reviewed without modifying live data during cleanup.
  - Individual files: [AR-OPS file list](#files-ar-ops).
  <!-- notes:AR-OPS-005 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OPS-005 -->

- [ ] **[AR-OPS-006] Audit every image asset and sidecar**
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-005.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Local assets, metadata, DB-owned references, licenses and orphan candidates are reconciled.
    - absence from code alone never authorizes deletion.
  - Individual files: [AR-OPS file list](#files-ar-ops).
  <!-- notes:AR-OPS-006 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OPS-006 -->

- [ ] **[AR-OPS-007] Audit VCS metadata and branch housekeeping**
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-006.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - .git internals are inventory-only managed artifacts.
    - review hooks/attributes/branch policy without hand-editing objects, refs or logs.
  - Individual files: [AR-OPS file list](#files-ar-ops).
  <!-- notes:AR-OPS-007 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OPS-007 -->

- [ ] **[AR-OPS-008] Audit ignored generated output and local caches**
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-007.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - dist, coverage, tmp and .angular files have lifecycle/retention rules.
    - generated artifacts are accounted for rather than refactored as source code.
  - Individual files: [AR-OPS file list](#files-ar-ops).
  <!-- notes:AR-OPS-008 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OPS-008 -->

- [ ] **[AR-OPS-009] Resolve unassigned files and record refactoring debt**
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-008.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - The complete file inventory has zero unassigned rows.
    - new or changed maintained files under completed scopes create explicit follow-up work.
  - Individual files: [AR-OPS file list](#files-ar-ops).
  <!-- notes:AR-OPS-009 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OPS-009 -->

- [ ] **[AR-OPS-010] GATE rebuild the whole application from a clean checkout**
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-009.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - npm ci, lint, full tests, production build and disposable browser integration pass.
    - all file coverage owners and type checklist updates are recorded.
  - Individual files: [AR-OPS file list](#files-ar-ops).
  <!-- notes:AR-OPS-010 -->
_Add evidence or decisions here._
  <!-- /notes:AR-OPS-010 -->

## Reference evidence

- Consolidated references: [docs/application-type-checklist.md](01-application-refactoring.md#reference-docs-application-type-checklist-md), [docs/code-organization.md](01-application-refactoring.md#reference-docs-code-organization-md), [docs/data-parsers.md](02-data-parser-expansion.md#reference-docs-data-parsers-md), [docs/parser-validation-2026-11-21.md](02-data-parser-expansion.md#reference-docs-parser-validation-2026-11-21-md).
- [docs/deployment-roadmap-2026-11-24.md](03-go-live.md#reference-docs-deployment-roadmap-2026-11-24-md) is historical planning input; this plan owns active cross-project sequencing and status. Re-check older factual claims against current code and actual infrastructure.
- [Todoist CSV format and manual import](https://www.todoist.com/help/account-and-billing/security/import-or-export-a-project-as-a-csv-file-in-todoist-YC8YvN) (consulted 2026-12-29; recheck before implementation).
- [GitHub protected PR auto-merge](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/automatically-merging-a-pull-request) (consulted 2026-12-29; recheck before implementation).
- [Playwright Docker/version and browser guidance](https://playwright.dev/docs/docker) (consulted 2026-12-29; recheck before implementation).
- [MongoDB backup/tool compatibility](https://www.mongodb.com/docs/database-tools/mongodump/) (consulted 2026-12-29; recheck before implementation).

<!-- reference-material:start -->

## Consolidated reference material

The following chapters retain the full imported documentation, including original examples, checklists and dated findings. They are reference material, not additional active tasks. Historical completion marks are not imported into the new progress ledger. The active checklist and its acceptance criteria above govern new work; dated claims below require revalidation. Original paths identify provenance and do not require keeping those files.

- [CHANGLOG.md](#reference-changlog-md)
- [docs/application-type-checklist.md](#reference-docs-application-type-checklist-md)
- [docs/code-organization.md](#reference-docs-code-organization-md)
- [docs/dashboard-redesign.md](#reference-docs-dashboard-redesign-md)
- [docs/event-tracking.md](#reference-docs-event-tracking-md)
- [docs/game-library.md](#reference-docs-game-library-md)
- [docs/game-management.md](#reference-docs-game-management-md)
- [docs/genshin-story-broken-images-2026-11-21.csv](#reference-docs-genshin-story-broken-images-2026-11-21-csv)
- [docs/image-library.md](#reference-docs-image-library-md)
- [docs/legacy-code.md](#reference-docs-legacy-code-md)
- [docs/README.md](#reference-docs-readme-md)
- [docs/shared-image-selector.md](#reference-docs-shared-image-selector-md)
- [docs/shared-select.md](#reference-docs-shared-select-md)
- [docs/shared-story-characters.md](#reference-docs-shared-story-characters-md)
- [docs/shared-story-events.md](#reference-docs-shared-story-events-md)
- [docs/story-content-sources.md](#reference-docs-story-content-sources-md)
- [docs/story-dividers.md](#reference-docs-story-dividers-md)
- [docs/story-guide-header.md](#reference-docs-story-guide-header-md)
- [docs/story-navigation.md](#reference-docs-story-navigation-md)
- [README.md](#reference-readme-md)
- [THEME.md](#reference-theme-md)

<a id="reference-changlog-md"></a>
### Reference: CHANGLOG.md

Imported 2026-11-29. Stored reference SHA-256: `050fdcad4596eb4f006506e195b39added52c6f3e830c2d7c26fed1848c73b0c`.

<a id="reference-changlog-md--change-log"></a>
### Change Log #

<a id="reference-changlog-md--2026-11-26"></a>
#### 2026-11-26 ##

<a id="reference-changlog-md--data-parsers"></a>
##### Data Parsers ###
* Added schema validation for data files before processing them in the data parser.


<a id="reference-docs-application-type-checklist-md"></a>
### Reference: docs/application-type-checklist.md

Imported 2026-11-29. Stored reference SHA-256: `3e9d0e977c7edcf77e5eb9b37888b620ce32d51156a79c93f1fb770fbb6e5208`.

<a id="reference-docs-application-type-checklist-md--application-type-checklist"></a>
### Application type checklist

Inventory date: November 26, 2026. This is a review checklist of existing definitions, not a list of missing features. The six checked contracts from `games.type.ts` and the personal game-library contracts have been integrated into storage, validation, editors and workspace access. Other checkboxes remain open for the later domain-type review; they do not mean those types are unimplemented.

Original inventory scope: **157 named TypeScript type/interface/enum declarations** under `projects`: **150 application/tooling declarations** and **7 test-only declarations**. The navigation refactor adds six personal library contracts and one persistence alias, replacing the old browser-only `Preferences` alias. Counts include private aliases and repeated migration-local names, but not barrel re-exports. Classes, inferred anonymous shapes, generic parameters and external-library types are not counted as separate declarations.

Each entry describes its purpose, defining fields/options and named application contracts it depends on. Supporting module links identify the relevant defaults, enums, constants, validation or runtime helpers. These links describe relationships, not proof that every field is displayed by every UI. TypeScript declarations disappear at runtime; validators and API checks enforce stored/input data.

<a id="reference-docs-application-type-checklist-md--how-the-main-concepts-fit-together"></a>
#### How the main concepts fit together

- Game definitions: `GameDocument` holds `gameConfiguration` and `content`; `GameConfiguration` enables `GameFeature` modules with workspace visibility. `GameRegistration` pairs configuration with an ID for existing registry/editor consumers. `GameSnapshot` still carries the existing shared content projection.
- Shared versus personal: character/event/inventory definitions belong to the catalog. `PlayerState` and `ProgressSnapshot` hold account progress. `Entry` combines both for existing editor/UI code and is explicitly deprecated.
- Story guides: `StoryContentType` selects presentation; `PatchOverview` is the common payload, containing `StoryGroup`, `StoryTableRow` and `StoryContext`. The name `PatchOverview` does not limit it to patches. `StoryLinkSource` is a derived presentation contract (`name`, `kind`, `system`, `icon`, `host`) in [story-link-source.type.ts](../../projects/lib/types/story-link-source.type.ts), supported by [the source/icon registry](../../projects/lib/constants/story-link-sources.constants.ts) and [URL classification](../../projects/common/quests/story-link-source.ts); it does not add database fields.
- Characters: `CharacterDefinition` and `CharacterExtension` describe shared information; `CharacterRules` defines game-wide mechanics; `CharacterCollection` holds individual ownership/current/target progression.
- Events: parser `Event` and `Version` records feed the shared catalog; `EventCatalogEntry` is the application event record. Balance/calendar types represent derived scheduling and browser preferences.

<a id="reference-docs-application-type-checklist-md--content-classifications-to-review"></a>
#### Content classifications to review

These are values within types rather than additional named TypeScript declarations. Game display terminology is defined by `GAME_STORY_NAMES`; saved template IDs remain stable.

- [ ] **Workspace kinds:** inventory, characters, teams, plans, story, events, achievements, achievement-category, story-category. Defined by `Kind`; compatibility array mapping is `LEGACY_CATALOG_FIELDS`.
- [ ] **Game features:** story, characters, teams, inventory, plans, events, farming, achievements. `GameFeature` defines the IDs; `GAME_FEATURES` supplies labels, explanations and icons.
- [ ] **Story templates:** character-information, divider, endgame-activity, events, lore, main-story, patch-overview, side-stories, world-quests. Defined by `STORY_CONTENT_TYPES`; conversion/preservation is handled by `template-conversion.ts` and `story-preservation.ts`.
- [ ] **World-quest groups:** region → Area Exploration; questChain → Quest Chain; collectionChecklist → Collection Checklist. Labels and suggestions live in `world-quest.constants.ts`; subtype suggestions are not an exhaustive enforced union.
- [ ] **Image categories:** banner, headshot, character (Splash Art), icon, landscape (Other). `IMAGE_CATEGORIES` defines labels, ratios and fit; `imageRecommendations` defines suggested upload sizes.
- [ ] **Character attributes:** string, number, boolean, enum, multi-select. `CharacterAttributeDefinition` supplies field schemas; selected values live in shared character attributes.
- [ ] **Progression tracks:** level, ascension, skill, unlock, enhancement, equipment, custom. `ProgressionTrackDefinition` supplies bounds, dependencies and costs.
- [ ] **Rows and groups:** rowType is quest/heading/note; groupType is quest/content. These organize presentation and tracking without creating a second completion record.

<a id="reference-docs-application-type-checklist-md--personal-game-library-contracts"></a>
#### Personal game-library contracts

Source: [game-library.type.ts](../../projects/lib/types/game-library.type.ts). Supporting modules: [validation and navigation](../../projects/common/workspace/game-library.ts), [account state](../../projects/guides-app/src/app/core/state/game-navigation-preferences.ts), [repository](../../projects/middleware/src/modules/game-library/game-library.repository.ts).

- [x] **GameLibraryView** — Names the all, favorites, pinned, recent, collection and editor management views.
- [x] **GameLibrarySort** — Name ascending/descending, recent use, recent addition, game type and manual ordering.
- [x] **GameLibraryPreferences** — Grid/list mode, sorting and collapsed sidebar sections.
- [x] **UserGamePreference** — Game ID, independent favorite/pin flags, last access time and last visited feature.
- [x] **UserGameCollection** — Stable collection ID, label, icon, ordered game membership and creation/update timestamps.
- [x] **UserGameLibrary** — Personal snapshot combining game preferences, pin order, collections, UI preferences and concurrency revision.
- [x] **LibraryDocument** — Middleware persistence alias adding the authenticated owner's MongoDB `_id` to `UserGameLibrary`; ownership never comes from submitted JSON.

<a id="reference-docs-application-type-checklist-md--shared-library-contracts-original-inventory-74"></a>
#### Shared library contracts (original inventory: 74)

<a id="reference-docs-application-type-checklist-md--dashboard-read-models-implemented"></a>
##### Dashboard read models (implemented)

Source: [dashboard.type.ts](../../projects/lib/types/dashboard.type.ts). Supporting modules: [summary projections](../../projects/common/dashboard/dashboard-summary.ts), [dashboard API](../../projects/middleware/src/modules/dashboard/dashboard.routes.ts), [Angular data adapter](../../projects/guides-app/src/app/features/global/dashboard/state/dashboard-data.ts).

- [x] **DashboardProgress** - Completed and eligible totals; zero eligible items render an unavailable state.
- [x] **DashboardLink** - A compact story/patch/activity navigation target with progress and an optional section/fragment.
- [x] **DashboardPlan** - Personal goal summary, optional existing character portrait and target label, and its existing character/planner destination.
- [x] **DashboardGame** - Personal progression update timestamp/history eligibility, feature-scoped game metadata and current version number, weighted progress and story-start state, goal-prioritized character portraits, achievement category totals, aggregate material sufficiency/calculation issues, goals and resource links. These optional additions remain derived API data.
- [x] **DashboardSummary** - Derived game summaries and per-game retrieval errors, with a generation timestamp.
- [x] **DashboardEvents** - Relevant calendar event definitions with canonical personal progress and per-game errors; uses the existing `Entry` compatibility projection for calendar interoperability.

These contracts are read models, not new database collections. `StoryPosition` also has a pure shared declaration in `common/dashboard/story-dashboard.ts` so server projections do not import Angular services.

<a id="reference-docs-application-type-checklist-md--character-displaytypets"></a>
##### [character-display.type.ts](../../projects/guides-app/src/app/features/gacha/characters/types/character-display.type.ts)

Source: `projects/guides-app/src/app/features/gacha/characters/types/character-display.type.ts`.

Supporting modules: [characters.ts](../../projects/common/characters/characters.ts), [character-extension.ts](../../projects/common/characters/character-extension.ts), [character-progression.ts](../../projects/common/characters/character-progression.ts), [character-equipment.ts](../../projects/common/characters/character-equipment.ts), [character-catalog.ts](../../projects/common/characters/character-catalog.ts), [character-story.ts](../../projects/common/characters/character-story.ts).

- [x] **CharacterCardViewModel** uses the character ID, artwork, classifications, ownership, goal status and search text.
- [x] **CharacterLevelViewModel** groups the current level, optional target, maximum and percentage.
- [x] **CharacterOwnershipStatus** and **CharacterGoalStatus** belong to the character feature.

<a id="reference-docs-application-type-checklist-md--character-extensiontypets"></a>
##### [character-extension.type.ts](../../projects/lib/types/character-extension.type.ts)

Source: `projects/lib/types/character-extension.type.ts`.

Supporting modules: [characters.ts](../../projects/common/characters/characters.ts), [character-extension.ts](../../projects/common/characters/character-extension.ts), [character-progression.ts](../../projects/common/characters/character-progression.ts), [character-equipment.ts](../../projects/common/characters/character-equipment.ts), [character-catalog.ts](../../projects/common/characters/character-catalog.ts), [character-story.ts](../../projects/common/characters/character-story.ts).

- [ ] **CharacterAttributeDefinition** (type) — Editor-defined attribute schema with value type, options, display order, filtering and visibility rules.
  Fields: `id`, `label`, `type`, `options?`, `displayOrder`, `filterable`, `visibleInHeader`, `searchable?`, `visibleInDetails?`, `required?`.

- [ ] **CharacterResource** (type) — Categorized external or internal character resource with attribution and display metadata.
  Fields: `id`, `category`, `title`, `sourceType`, `url?`, `contentId?`, `description?`, `creator?`, `language?`, `tags?`, `isOfficial?`, `sortOrder?`.

- [ ] **CharacterAbility** (type) — Extended ability definition with optional icon, source, progression track and unlock requirements.
  Fields: `id`, `name`, `category`, `description?`, `icon?`, `sourceUrl?`, `progressionTrackId?`, `unlockRequirements?`.

- [ ] **ProgressionDependency** (type) — Required value on another progression track before an upgrade is allowed.
  Fields: `trackId`, `requiredValue`.

- [ ] **UpgradeCost** (type) — Material quantities for a specific transition between progression values.
  Fields: `fromValue`, `toValue`, `materials`.

- [ ] **ProgressionTrackDefinition** (type) — Configurable leveling/unlock/upgrade track with bounds, dependencies, costs and optional binding to existing progress fields.
  Fields: `id`, `label`, `type`, `minValue?`, `maxValue?`, `levels?`, `displayOrder`, `abilityId?`, `dependencies?`, `upgradeCosts?`, `storage?`. Related contracts: `ProgressionDependency`, `UpgradeCost`.

- [ ] **CharacterProgressionProfile** (type) — Named per-game set of progression tracks assignable to characters.
  Fields: `id`, `gameId`, `tracks`. Related contracts: `ProgressionTrackDefinition`.

- [ ] **CharacterNodeState** (type) — Personal unlocked state of a progression node.
  Fields: `unlocked`.

- [ ] **CharacterExtension** (type) — Additive shared character metadata: artwork, attributes, abilities, resources and progression configuration.
  Fields: `headshot?`, `banner?`, `alternateNames?`, `schemaVersion?`, `attributes?`, `abilities?`, `resources?`, `progressionProfileId?`, `progressionOverrides?`. Related contracts: `CharacterAbility`, `CharacterResource`, `ProgressionTrackDefinition`.

- [ ] **CharacterCatalogRecord** (type) — Normalized schema-v2 character read model combining identity, classification, media and progression references; not a claim that the database has already migrated to this shape.
  Fields: `id`, `gameId`, `identity`, `classification`, `media`, `abilities`, `resources`, `progressionProfileId`, `progressionOverrides?`, `metadata`. Related contracts: `CharacterAbility`, `CharacterResource`, `ProgressionTrackDefinition`.

<a id="reference-docs-application-type-checklist-md--charactertypets"></a>
##### [character.type.ts](../../projects/lib/types/character.type.ts)

Source: `projects/lib/types/character.type.ts`.

Supporting modules: [characters.ts](../../projects/common/characters/characters.ts), [character-extension.ts](../../projects/common/characters/character-extension.ts), [character-progression.ts](../../projects/common/characters/character-progression.ts), [character-equipment.ts](../../projects/common/characters/character-equipment.ts), [character-catalog.ts](../../projects/common/characters/character-catalog.ts), [character-story.ts](../../projects/common/characters/character-story.ts).

- [ ] **CharacterSkill** (type) — Basic shared skill/passive definition with an optional maximum level.
  Fields: `id?`, `name`, `description`, `maxLevel?`.

- [ ] **AscensionRank** (type) — Level and skill caps associated with a promotion rank.
  Fields: `levelCap`, `skillLevelCap`.

- [ ] **CharacterGuide** (type) — Named strategy/reference link attached to shared character information or a personal collection.
  Fields: `title`, `url`.

- [ ] **CharacterDefinition** (type) — Shared weapon type, damage type, roles, skills, passives, guides and optional upgrade recipes; extended by the newer character contracts.
  Fields: `recipes?`, `weaponType`, `damageType`, `roles`, `skills`, `passiveSkills`, `guides`. Related contracts: `CharacterExtension`, `UpgradeRecipe`, `CharacterSkill`, `CharacterGuide`.

- [ ] **CharacterRules** (type) — Game-wide configuration for character attributes, progression, equipment, rarities, inventory, farming and team limits.
  Fields: `inventory?`, `configurationVersion?`, `description?`, `defaultProgressionProfileId?`, `rarityLabels?`, `attributes?`, `resourceCategories?`, `progressionProfiles?`, `farming?`, `teamSize?`, `levelCap`, `ascensionRanks?`, `rarities`, `weaponTypes`, `damageTypes`, `roles`, `enhancementCategories?`, `equipmentSlots`, `progressionTracks`. Related contracts: `InventoryConfig`, `CharacterAttributeDefinition`, `CharacterProgressionProfile`, `FarmingConfig`, `AscensionRank`.

- [ ] **CharacterProgression** (type) — Invested current or target character/equipment progression, including levels, skills, gear and custom tracks.
  Fields: `trackValues?`, `nodeStates?`, `level`, `ascensionRank?`, `skillLevels?`, `gear`, `progression`. Related contracts: `CharacterNodeState`.

- [ ] **CharacterCollection** (type) — Personal ownership, favorite state, progression, goals, notes and personal guides for a character.
  Fields: `completedGoals?`, `favorite?`, `owned`, `target?`, `notes?`, `personalGuides?`. Related contracts: `CharacterProgression`, `CharacterGuide`.

<a id="reference-docs-application-type-checklist-md--data-collectionstypets"></a>
##### [data-collections.type.ts](../../projects/lib/types/data-collections.type.ts)

Source: `projects/lib/types/data-collections.type.ts`.

Supporting modules: [event-dates.ts](../../projects/common/events/event-dates.ts), [event-progress.ts](../../projects/common/events/event-progress.ts), [event-schedules.constants.ts](../../projects/lib/constants/event-schedules.constants.ts).

- [ ] **RootDocument** (type) — Open MongoDB parser document keyed by ObjectId and game name, preserving additional fields.
  Fields: `_id`, `name`.

- [ ] **Event** (type) — Parser event transfer shape with dates, URL, category and optional reset provenance; distinct from EventCatalogEntry and the browser DOM Event.
  Fields: `title`, `startDate`, `endDate`, `url`, `icon?`, `eventType`, `completed?`, `eventSchedule?`. Related contracts: `EventType`, `EventSchedule`.

- [ ] **Version** (type) — Parser version result containing title, optional numeric version, release date and source URL.
  Fields: `title`, `versionNumber?`, `releaseDate?`, `url`.

<a id="reference-docs-application-type-checklist-md--data-filetypets"></a>
##### [data-file.type.ts](../../projects/lib/types/data-file.type.ts)

Source: `projects/lib/types/data-file.type.ts`.

Supporting modules: [schema-validator.ts](../../projects/data-parser/src/services/schema-validator.ts), [game-profiles.ts](../../projects/data-parser/src/sync/game-profiles.ts), [source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts), [recurring-events.ts](../../projects/data-parser/src/sync/recurring-events.ts).

- [ ] **DataFile** (type) — Parser configuration selecting a game, source list and optional configuration. The display-name id is deprecated for matching in favor of gameId.
  Fields: `id`, `gameId?`, `sourceList`, `configuration?`. Related contracts: `DataSource`.

- [ ] **DataSource** (type) — Named upstream source URL used by parser configurations.
  Fields: `id`, `url`.

<a id="reference-docs-application-type-checklist-md--equipmenttypets"></a>
##### [equipment.type.ts](../../projects/lib/types/equipment.type.ts)

Source: `projects/lib/types/equipment.type.ts`.

Supporting modules: [characters.ts](../../projects/common/characters/characters.ts), [character-extension.ts](../../projects/common/characters/character-extension.ts), [character-progression.ts](../../projects/common/characters/character-progression.ts), [character-equipment.ts](../../projects/common/characters/character-equipment.ts), [character-catalog.ts](../../projects/common/characters/character-catalog.ts), [character-story.ts](../../projects/common/characters/character-story.ts).

- [ ] **EquipmentStat** (type) — Named equipment stat and its display value.
  Fields: `name`, `value`.

- [ ] **EquipmentDefinition** (type) — Shared equipment classification, progression, stats and set bonuses.
  Fields: `typeId`, `weaponType?`, `progressionTracks?`, `stats?`, `setId?`, `setBonuses?`. Related contracts: `ProgressionTrackDefinition`, `EquipmentStat`.

- [ ] **EquipmentInstance** (type) — One personal owned equipment copy with its own progression, target and rolled stats; equipping does not remove the inventory copy.
  Fields: `id`, `current`, `target?`, `mainStat?`, `substats?`. Related contracts: `CharacterProgression`, `EquipmentStat`.

<a id="reference-docs-application-type-checklist-md--event-scheduletypets"></a>
##### [event-schedule.type.ts](../../projects/lib/types/event-schedule.type.ts)

Source: `projects/lib/types/event-schedule.type.ts`.

Supporting modules: [event-dates.ts](../../projects/common/events/event-dates.ts), [event-progress.ts](../../projects/common/events/event-progress.ts), [event-schedules.constants.ts](../../projects/lib/constants/event-schedules.constants.ts).

- [ ] **EventSchedule** (type) — Server reset-clock provenance used to interpret calendar task boundaries correctly.
  Fields: `offsetMinutes`, `resetHour`.

<a id="reference-docs-application-type-checklist-md--farming-configtypets"></a>
##### [farming-config.type.ts](../../projects/lib/types/farming-config.type.ts)

Source: `projects/lib/types/farming-config.type.ts`.

Supporting modules: [farming.ts](../../projects/common/farming/farming.ts), [farming-config.ts](../../projects/common/farming/farming-config.ts).

- [ ] **MaterialCost** (type) — Quantity of a material needed by an upgrade recipe.
  Fields: `item`, `amount`.

- [ ] **UpgradeRecipe** (type) — Level, ascension, skill or progression transition and its material costs.
  Fields: `kind`, `key?`, `from`, `to`, `materials`. Related contracts: `MaterialCost`.

- [ ] **FarmingSource** (type) — Location/activity that yields specified materials, with days, URL and restrictions.
  Fields: `id`, `name`, `category`, `region`, `location`, `materialIds`, `days?`, `url`, `restrictions`.

- [ ] **FarmingServer** (type) — Named server time zone and reset clock for availability calculations.
  Fields: `id`, `name`, `timeZone`, `resetHour`, `resetMinute`.

- [ ] **FarmingConfig** (type) — Game-wide farming sources and servers.
  Fields: `sources`, `servers`. Related contracts: `FarmingSource`, `FarmingServer`.

<a id="reference-docs-application-type-checklist-md--farmingtypets"></a>
##### [farming.type.ts](../../projects/lib/types/farming.type.ts)

Source: `projects/lib/types/farming.type.ts`.

Supporting modules: [farming.ts](../../projects/common/farming/farming.ts), [farming-config.ts](../../projects/common/farming/farming-config.ts).

- [ ] **CostIssue** (type) — Material-calculation problem associated with a character.
  Fields: `characterId`, `message`.

- [ ] **CharacterCost** (type) — Aggregated material costs and calculation issues for progression.
  Fields: `costs`, `issues`.

- [ ] **FarmingMaterial** (type) — Derived material shortage with character and plan attribution.
  Fields: `item`, `required`, `owned`, `missing`, `characters`, `plans`. Related contracts: `Entry`.

- [ ] **FarmingGroup** (type) — Materials grouped by a farming source, including unassigned sources.
  Fields: `id`, `source`, `materials`, `characters`. Related contracts: `FarmingSource`, `FarmingMaterial`.

<a id="reference-docs-application-type-checklist-md--game-imagetypets"></a>
##### [game-image.type.ts](../../projects/lib/types/game-image.type.ts)

Source: `projects/lib/types/game-image.type.ts`.

Supporting modules: [image-category.constants.ts](../../projects/lib/constants/image-category.constants.ts), [image-recommendations.constants.ts](../../projects/lib/constants/image-recommendations.constants.ts), [image-categories.ts](../../projects/common/images/image-categories.ts).

- [ ] **ImageCategory** (type) — Image purpose key derived from IMAGE_CATEGORIES for library filtering and metadata.
  Derived from `IMAGE_CATEGORIES`.

- [ ] **ImageDetails** (type) — Reusable image metadata: names, purpose categories, tags, attribution and dimensions.
  Fields: `title?`, `category?`, `categories?`, `tags?`, `description?`, `sourceName?`, `sourceUrl?`, `width?`, `height?`. Related contracts: `ImageCategory`.

- [ ] **GameImage** (type) — Library asset response including URLs, metadata, dimensions, format, size and timestamps.
  Fields: `name`, `url`, `details?`, `thumbnailUrl?`, `width?`, `height?`, `format?`, `fileSize?`, `createdAt?`, `updatedAt?`. Related contracts: `ImageDetails`.

<a id="reference-docs-application-type-checklist-md--gamestypets"></a>
##### [games.type.ts](../../projects/lib/types/games.type.ts)

Source: `projects/lib/types/games.type.ts`.

Supporting modules: [game-overview.ts](../../projects/common/workspace/game-overview.ts), [workspace.constants.ts](../../projects/lib/constants/workspace.constants.ts).

- [x] **GameDocument** (type) — Top-level shared game contract: stable gameId, version, gameConfiguration and nested content arrays. Existing domain payloads remain unchanged for the later type cleanup.
  Fields: `gameId`, `version`, `gameConfiguration`, `content`. Related contracts: `Version`, `GameConfiguration`.

- [x] **GameConfiguration** (type) — Shared game presentation, genre, enabled feature map, configuration revision and public/editor workspace visibility; contains no archive flag or duplicate game ID.
  Fields: `name`, `short`, `subtitle`, `description`, `genres` (string array), `icon`, `banner`, `color`, `features`, `revision`, `visibility`; optional `createdAt`, `updatedAt`. Related contracts: `GameFeature`, `GameFeatureConfig`, `GameVisibility`. The former singular genre and search-alias fields are retired.

- [x] **GameFeatureConfig** (type) — Configuration for one enabled feature. Its feature ID must match the map key; visibility is public or editors. Missing map keys mean the feature is unused.
  Fields: `feature`, `visibility`. Related contracts: `GameFeature`, `GameVisibility`.

- [x] **GameVisibility** (type) — Public versus editor-only access to a game or feature workspace. Global shared catalog data remains public.
  Options: `public`, `editors`.

- [x] **GameFeature** (type) — Supported feature IDs used to enable game navigation and capabilities.
  Options: `story`, `characters`, `teams`, `inventory`, `plans`, `events`, `farming`, `achievements`.

- [x] **GameRegistration** (type) — Registry/editor/API projection pairing GameConfiguration with its immutable gameId; not a second database configuration.
  Fields: `gameId`. Related contracts: `GameConfiguration`.

<a id="reference-docs-application-type-checklist-md--inventorytypets"></a>
##### [inventory.type.ts](../../projects/lib/types/inventory.type.ts)

Source: `projects/lib/types/inventory.type.ts`.

Supporting modules: [inventory-config.ts](../../projects/common/inventory/inventory-config.ts), [inventory-requirements.ts](../../projects/common/inventory/inventory-requirements.ts), [inventory-crafting.ts](../../projects/common/inventory/inventory-crafting.ts).

- [ ] **InventoryCategory** (type) — Editor-defined inventory grouping with label, icon, order, optional parent and enabled state.
  Fields: `id`, `label`, `icon?`, `displayOrder`, `parentCategoryId?`, `enabled`.

- [ ] **InventoryRecipe** (type) — Shared crafting recipe with output, ingredients, currency costs and optional unlock references.
  Fields: `id`, `outputItemId`, `outputQuantity`, `ingredients`, `currencyCosts?`, `unlockContentIds?`, `enabled`.

- [ ] **InventoryConfig** (type) — Game-wide inventory categories, rarity colors and crafting recipes.
  Fields: `categories`, `rarities`, `recipes`. Related contracts: `InventoryCategory`, `InventoryRecipe`.

- [ ] **InventoryMetadata** (type) — Item search aliases, tags, category memberships and enabled state.
  Fields: `aliases`, `tags`, `categoryIds`, `enabled`.

- [ ] **CraftRequest** (type) — Requested batch quantity, chaining behavior and recipe choices for a crafting operation.
  Fields: `recipeId`, `quantity`, `chained`, `recipeChoices`.

<a id="reference-docs-application-type-checklist-md--player-progresstypets"></a>
##### [player-progress.type.ts](../../projects/lib/types/player-progress.type.ts)

Source: `projects/lib/types/player-progress.type.ts`.

Supporting modules: [workspace.ts](../../projects/common/workspace/workspace.ts), [player-progress.ts](../../projects/common/player/player-progress.ts).

- [ ] **ProgressSnapshot** (type) — Versioned account-progress response containing personal state indexed by record ID.
  Fields: `revision`, `state`. Related contracts: `PlayerState`.

<a id="reference-docs-application-type-checklist-md--story-contenttypets"></a>
##### [story-content.type.ts](../../projects/lib/types/story-content.type.ts)

Source: `projects/lib/types/story-content.type.ts`.

Supporting modules: [story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts), [story-template.ts](../../projects/common/quests/story-template.ts), [story-guide.ts](../../projects/common/quests/story-guide.ts), [world-quest.ts](../../projects/common/quests/world-quest.ts).

- [ ] **StoryContentType** (type) — Stable guide-template ID derived from STORY_CONTENT_TYPES; game-specific labels do not change saved IDs.
  Derived from `STORY_CONTENT_TYPES`.

<a id="reference-docs-application-type-checklist-md--story-contexttypets"></a>
##### [story-context.type.ts](../../projects/lib/types/story-context.type.ts)

Source: `projects/lib/types/story-context.type.ts`.

Supporting modules: [story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts), [story-template.ts](../../projects/common/quests/story-template.ts), [story-guide.ts](../../projects/common/quests/story-guide.ts), [world-quest.ts](../../projects/common/quests/world-quest.ts).

- [ ] **StoryContext** (type) — Optional quest/activity metadata, prerequisite state, requirement links and related content. Some retained compatibility fields are deliberately absent from newer editor forms.
  Fields: `trackingMode?`, `availability?`, `startDate?`, `endDate?`, `cycleId?`, `resetSchedule?`, `chapter?`, `region?`, `area?`, `chain?`, `subtype?`, `difficulty?`, `requirements?`, `prerequisites?`, `requirementsOperator?`, `relatedContentIds?`. Related contracts: `StoryTrackingMode`, `StoryAvailability`, `StoryRequirementType`.

<a id="reference-docs-application-type-checklist-md--story-grouptypets"></a>
##### [story-group.type.ts](../../projects/lib/types/story-group.type.ts)

Source: `projects/lib/types/story-group.type.ts`.

Supporting modules: [story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts), [story-template.ts](../../projects/common/quests/story-template.ts), [story-guide.ts](../../projects/common/quests/story-guide.ts), [world-quest.ts](../../projects/common/quests/world-quest.ts).

- [ ] **StoryGroup** (type) — Ordered content group or overarching quest heading, with default patch, optional title link and objective memberships.
  Fields: `id`, `title`, `icon?`, `description?`, `contentUrl?`, `defaultPatch?`, `groupType?`, `worldQuestMode?`, `objectiveIds?`, `mainQuest?`, `trackHeaderCompletion?`, `headerCompletion?`, `headerTask?`, `routesEnabled?`, `routes?`. Header tracking is opt-in and uses a stable row identity for private progress. Named routes reference existing objectives and are off by default; disabling them preserves assignments. Icon presets use the stable keys in [story-group-icons.constants.ts](../../projects/lib/constants/story-group-icons.constants.ts); existing URL/symbol values remain valid. Related contracts: `WorldQuestGroupType`, `StoryTableRow`, `StoryRoute`.

- [ ] **StoryRoute** (type) — A named alternative path within a content group, with `id`, `title`, optional external `contentUrl`, `objectiveIds`, optional `trackHeaderCompletion`, `headerCompletion` and `headerTask`. Default completion is derived from existing objectives. Opt-in header rules support an independent manual task or automatic Any/All required-row completion, with the same row-style metadata and private history as group headers. Shared helpers in [story-group-progress.ts](../../projects/common/quests/story-group-progress.ts) calculate progression without duplicating automatic header totals.

<a id="reference-docs-application-type-checklist-md--story-templatetypets"></a>
##### [story-template.type.ts](../../projects/lib/types/story-template.type.ts)

Source: `projects/lib/types/story-template.type.ts`.

Supporting modules: [story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts), [story-template.ts](../../projects/common/quests/story-template.ts), [story-guide.ts](../../projects/common/quests/story-guide.ts), [world-quest.ts](../../projects/common/quests/world-quest.ts).

- [ ] **StoryTableRow** (type) — Quest, heading or note row with content, patch, notes, optional context and group membership. Retains older fields such as subQuest/notesRight for compatibility.
  Fields: `context?`, `id`, `subQuest?`, `optional?`, `progressionRole?`, `rowType?`, `groupId?`, `contentUrl?`, `thumbnailUrl?`, `duration?`, `contentType`, `content`, `patch`, `notes`, `notesRight?`. Progression roles apply only while the owning group has header tracking enabled. Related contracts: `StoryContext`.

- [ ] **PatchOverview** (type) — Shared story-template payload used beyond patch overviews: images, attribution, summary, groups, rows and preserved template drafts.
  Fields: `preservedTemplates?`, `title?`, `context?`, `imagePositionX?`, `imagePositionY?`, `characterName?`, `damageType?`, `damageTypeIcon?`, `faction?`, `factionIcon?`, `region?`, `subtitle?`, `versionImageUrl?`, `patchVersion?`, `patchTitle?`, `releaseDate?`, `summary?`, `groups?`, `imageUrl`, `imageAlt`, `sourceName`, `sourceUrl`, `rows`. Related contracts: `StoryContext`, `StoryGroup`, `StoryTableRow`.

<a id="reference-docs-application-type-checklist-md--teamtypets"></a>
##### [team.type.ts](../../projects/lib/types/team.type.ts)

Source: `projects/lib/types/team.type.ts`.

- [ ] **Team** (type) — Personal named team containing character IDs and notes.
  Fields: `id`, `name`, `members`, `notes`.

<a id="reference-docs-application-type-checklist-md--workspacetypets"></a>
##### [workspace.type.ts](../../projects/lib/types/workspace.type.ts)

Source: `projects/lib/types/workspace.type.ts`.

Supporting modules: [workspace.ts](../../projects/common/workspace/workspace.ts), [player-progress.ts](../../projects/common/player/player-progress.ts).

- [ ] **Kind** (type) — Discriminates workspace record kinds, including category records; drives catalog conversion and feature editors.
  Options: `inventory`, `characters`, `teams`, `plans`, `story`, `events`, `achievements`, `achievement-category`, `story-category`.

- [ ] **Entry** (type) — Deprecated combined catalog/player editor view. Still used extensively by UI projections; do not treat it as the preferred shared persistence contract.
  Fields: `inventoryMetadata?`, `equipmentDefinition?`, `equipmentInstances?`, `region?`, `maxStack?`, `startDate?`, `endDate?`, `eventType?`, `eventSchedule?`, `characterDefinition?`, `characterCollection?`, `patchOverview?`, `mainStory?`, `sideStories?`, `eventStory?`, `worldQuests?`, `lore?`, `characterInformation?`, `storyContent?`, `removedPreservedFields?`, `characterId?`, `eventId?`, `storyRowCompletion?`, `storySection?`, `icon?`, `sectionImageUrl?`, `wikiUrl?`, `reward?`, `rewardIcon?`, `description?`, `requirementText?`, `id`, `game`, `kind`, `name`, `notes`, `quantity`, `target`, `category`, `rarity`, `members`, `requirements`, `completed`, `order`, `day`. Related contracts: `InventoryMetadata`, `EquipmentDefinition`, `EquipmentInstance`, `EventSchedule`, `CharacterDefinition`, `CharacterCollection`, `PatchOverview`, `Kind`.

- [ ] **PlayerState** (type) — Personal completion, quantities, targets, character collections, owned equipment and teams; kept separate from shared definitions.
  Fields: `completed`, `quantity`, `target`, `storyRowCompletion?`, `characterCollection?`, `equipmentInstances?`, `teams?`. Related contracts: `CharacterCollection`, `EquipmentInstance`, `Team`.

- [ ] **LegacyCatalogEntry** (type) — Deprecated flat shared-data compatibility shape used by adapters and editor projections.
  Related contracts: `Entry`, `PlayerState`.

- [ ] **DomainField** (type) — Private list of domain-specific fields used to constrain each catalog variant.
  Options: `characterDefinition`, `characterInformation`, `inventoryMetadata`, `equipmentDefinition`, `maxStack`, `patchOverview`, `mainStory`, `sideStories`, `eventStory`, `worldQuests`, `lore`, `characterId`, `eventId`.

- [ ] **CatalogFields** (type) — Private shared catalog fields with personal state, the discriminator and domain-specific fields omitted.
  Related contracts: `Entry`, `PlayerState`, `DomainField`.

- [ ] **DomainFields** (type) — Private generic helper allowing a catalog variant only its permitted domain fields.
  Related contracts: `DomainField`, `Entry`.

- [ ] **CharacterCatalogEntry** (type) — Shared character catalog variant containing character definition and story information.
  Fields: `kind`. Related contracts: `CatalogFields`, `DomainFields`.

- [ ] **EventCatalogEntry** (type) — Shared event catalog variant containing the canonical event story/objectives.
  Fields: `kind`. Related contracts: `CatalogFields`, `DomainFields`.

- [ ] **StoryCatalogEntry** (type) — Shared guide placement, template data and optional references to canonical characters/events.
  Fields: `kind`. Related contracts: `CatalogFields`, `DomainFields`.

- [ ] **InventoryCatalogEntry** (type) — Shared material/equipment catalog variant with inventory metadata and equipment definitions.
  Fields: `kind`. Related contracts: `CatalogFields`, `DomainFields`.

- [ ] **OtherCatalogEntry** (type) — Private mapped union covering teams, plans, achievements and category records through their kind discriminator.
  Related contracts: `Kind`, `CatalogFields`, `DomainFields`.

- [ ] **CatalogEntry** (type) — Discriminated union for shared catalog records exchanged and validated independently of player state.
  Related contracts: `CharacterCatalogEntry`, `EventCatalogEntry`, `StoryCatalogEntry`, `InventoryCatalogEntry`, `OtherCatalogEntry`.

- [ ] **GameSnapshot** (type) — Versioned per-game catalog response, including entries, optional character rules and game overview.
  Fields: `id`, `name`, `revision`, `entries`, `characterRules?`, `overview?`. Related contracts: `CatalogEntry`, `CharacterRules`, `GameRegistration`.

<a id="reference-docs-application-type-checklist-md--world-questtypets"></a>
##### [world-quest.type.ts](../../projects/lib/types/world-quest.type.ts)

Source: `projects/lib/types/world-quest.type.ts`.

Supporting modules: [story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts), [story-template.ts](../../projects/common/quests/story-template.ts), [story-guide.ts](../../projects/common/quests/story-guide.ts), [world-quest.ts](../../projects/common/quests/world-quest.ts).

- [ ] **WorldQuestGroupType** (type) — World-quest organization mode determining the grouping label/icon: area exploration, quest chain or collection checklist.
  Options: `region`, `questChain`, `collectionChecklist`.

- [ ] **WorldQuestSection** (type) — Derived world-quest subsection with optional linked heading and objective rows.
  Fields: `id`, `title`, `heading?`, `rows`. Related contracts: `StoryTableRow`.

- [ ] **WorldQuestGroup** (type) — Derived world-quest group containing its organization mode, sections and canonical rows.
  Fields: `id`, `title`, `contentUrl?`, `mode`, `sections`, `rows`. Related contracts: `WorldQuestGroupType`, `WorldQuestSection`, `StoryTableRow`.

<a id="reference-docs-application-type-checklist-md--shared-enums-4"></a>
#### Shared enums (4)

<a id="reference-docs-application-type-checklist-md--event-typesenumts"></a>
##### [event-types.enum.ts](../../projects/lib/enums/event-types.enum.ts)

Source: `projects/lib/enums/event-types.enum.ts`.

Supporting modules: [event-dates.ts](../../projects/common/events/event-dates.ts), [event-progress.ts](../../projects/common/events/event-progress.ts), [event-schedules.constants.ts](../../projects/lib/constants/event-schedules.constants.ts).

- [ ] **EventType** (enum) — Parser event classification covering banners, recurring tasks, endgame and other event sources.
  Values: `banner`, `battle-pass`, `crafting`, `daily`, `end-game`, `monthly`, `permanent`, `tcg`, `temporary`, `web`, `weekly`, `weekly-linked`.

<a id="reference-docs-application-type-checklist-md--story-trackingenumts"></a>
##### [story-tracking.enum.ts](../../projects/lib/enums/story-tracking.enum.ts)

Source: `projects/lib/enums/story-tracking.enum.ts`.

Supporting modules: [story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts), [story-template.ts](../../projects/common/quests/story-template.ts), [story-guide.ts](../../projects/common/quests/story-guide.ts), [world-quest.ts](../../projects/common/quests/world-quest.ts).

- [ ] **StoryTrackingMode** (enum) — Defines whether a row is completed, viewed, read, collected or recurring.
  Values: `completed`, `viewed`, `read`, `collected`, `recurring`.

- [ ] **StoryAvailability** (enum) — Retained availability classification for permanent, limited, recurring or retired content.
  Values: `permanent`, `limited`, `recurring`, `retired`.

- [ ] **StoryRequirementType** (enum) — Requirement/context classification, including prerequisite and advisory categories; not every category represents an access condition.
  Values: `prerequisite`, `unlock`, `time-gate`, `location`, `missable`, `spoiler`, `reward`, `recommendation`.

<a id="reference-docs-application-type-checklist-md--shared-runtime-helper-contracts-5"></a>
#### Shared runtime helper contracts (5)

<a id="reference-docs-application-type-checklist-md--character-progressionts"></a>
##### [character-progression.ts](../../projects/common/characters/character-progression.ts)

Source: `projects/common/characters/character-progression.ts`.

Supporting modules: [characters.ts](../../projects/common/characters/characters.ts), [character-extension.ts](../../projects/common/characters/character-extension.ts), [character-equipment.ts](../../projects/common/characters/character-equipment.ts), [character-catalog.ts](../../projects/common/characters/character-catalog.ts), [character-story.ts](../../projects/common/characters/character-story.ts).

- [ ] **CharacterProgressIssue** (type) — Validation problem tied to a progression track and current/target state.
  Fields: `trackId`, `state`, `message`.

<a id="reference-docs-application-type-checklist-md--image-categoriests"></a>
##### [image-categories.ts](../../projects/common/images/image-categories.ts)

Source: `projects/common/images/image-categories.ts`.

Supporting modules: [image-category.constants.ts](../../projects/lib/constants/image-category.constants.ts), [image-recommendations.constants.ts](../../projects/lib/constants/image-recommendations.constants.ts).

- [ ] **ImageUse** (type) — Detected reference to an image in game data, including its field path and content title.
  Fields: `filename`, `path`, `title`, `game`.

<a id="reference-docs-application-type-checklist-md--inventory-requirementsts"></a>
##### [inventory-requirements.ts](../../projects/common/inventory/inventory-requirements.ts)

Source: `projects/common/inventory/inventory-requirements.ts`.

Supporting modules: [inventory-config.ts](../../projects/common/inventory/inventory-config.ts), [inventory-crafting.ts](../../projects/common/inventory/inventory-crafting.ts).

- [ ] **MaterialUsage** (type) — An inventory demand source, its required quantity and associated characters.
  Fields: `id`, `name`, `quantity`, `characters`.

- [ ] **InventoryItemView** (type) — Derived inventory row combining the item, owned/required/missing amounts and usage breakdown.
  Fields: `item`, `owned`, `required`, `missing`, `usages`. Related contracts: `Entry`, `MaterialUsage`.

<a id="reference-docs-application-type-checklist-md--game-overviewts"></a>
##### [game-overview.ts](../../projects/common/workspace/game-overview.ts)

Source: `projects/common/workspace/game-overview.ts`.

Supporting modules: [workspace.constants.ts](../../projects/lib/constants/workspace.constants.ts).

- [ ] **GameOverviewField** (type) — Game editor field names used to associate validation errors with controls, including form-wide errors.
  Options: `id`, `name`, `short`, `description`, `genres`, `icon`, `banner`, `features`, `color`, `form`.

<a id="reference-docs-application-type-checklist-md--angular-ui-and-browser-state-23"></a>
#### Angular UI and browser state (23)

<a id="reference-docs-application-type-checklist-md--authstorets"></a>
##### [auth.store.ts](../../projects/guides-app/src/app/core/auth/auth.store.ts)

Source: `projects/guides-app/src/app/core/auth/auth.store.ts`.

- [ ] **Account** (type) — Frontend signed-in account summary and editor flag.
  Fields: `id`, `name`, `editor`.

The former browser-only `Preferences` alias was replaced by `UserGameLibrary`, documented below. Existing browser favorites remain available for explicit import into an account.

<a id="reference-docs-application-type-checklist-md--guest-progress-storagets"></a>
##### [guest-progress-storage.ts](../../projects/guides-app/src/app/core/state/services/guest-progress-storage.ts)

Source: `projects/guides-app/src/app/core/state/services/guest-progress-storage.ts`.

- [ ] **State** (type) — Private map of entry IDs to guest PlayerState records.
  Related contracts: `PlayerState`.

<a id="reference-docs-application-type-checklist-md--character-detailsts"></a>
##### [character-details.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.ts)

Source: `projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.ts`.

Supporting modules: [characters.ts](../../projects/common/characters/characters.ts), [character-extension.ts](../../projects/common/characters/character-extension.ts), [character-progression.ts](../../projects/common/characters/character-progression.ts), [character-equipment.ts](../../projects/common/characters/character-equipment.ts), [character-catalog.ts](../../projects/common/characters/character-catalog.ts), [character-story.ts](../../projects/common/characters/character-story.ts).

- [ ] **EquipmentCopy** (type) — Character Details pairing of a shared inventory entry and a specific owned equipment instance.
  Fields: `item`, `instance`. Related contracts: `Entry`, `EquipmentInstance`.

<a id="reference-docs-application-type-checklist-md--event-balancets"></a>
##### [event-balance.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-balance.ts)

Source: `projects/guides-app/src/app/features/gacha/events/utils/event-balance.ts`.

Supporting modules: [event-dates.ts](../../projects/common/events/event-dates.ts), [event-progress.ts](../../projects/common/events/event-progress.ts), [event-schedules.constants.ts](../../projects/lib/constants/event-schedules.constants.ts).

- [ ] **Job** (type) — Private balancing candidate with permissible scheduling window and preferred day.
  Fields: `key`, `first`, `last`, `preferred`.

- [ ] **BalancedEvents** (type) — Computed daily assignments, unscheduled reasons, capacity, date window and optional conflicts.
  Fields: `assignments`, `unscheduled`, `dailyLimit`, `start`, `end`, `conflicts?`.

- [ ] **BalanceOptions** (type) — Optional daily capacity and manually pinned assignments supplied to the balancing algorithm.
  Fields: `maxPerDay?`, `pins?`.

<a id="reference-docs-application-type-checklist-md--event-calendarts"></a>
##### [event-calendar.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-calendar.ts)

Source: `projects/guides-app/src/app/features/gacha/events/utils/event-calendar.ts`.

Supporting modules: [event-dates.ts](../../projects/common/events/event-dates.ts), [event-progress.ts](../../projects/common/events/event-progress.ts), [event-schedules.constants.ts](../../projects/lib/constants/event-schedules.constants.ts).

- [ ] **EventDateRange** (type) — Supported calendar/list date windows, including today, week, month and year.
  Options: `all`, `today`, `week`, `next-7-days`, `month`, `next-month`, `year`.

<a id="reference-docs-application-type-checklist-md--event-listts"></a>
##### [event-list.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-list.ts)

Source: `projects/guides-app/src/app/features/gacha/events/utils/event-list.ts`.

Supporting modules: [event-dates.ts](../../projects/common/events/event-dates.ts), [event-progress.ts](../../projects/common/events/event-progress.ts), [event-schedules.constants.ts](../../projects/lib/constants/event-schedules.constants.ts).

- [ ] **EventGroupId** (type) — Display buckets for active, completed and ended events.
  Options: `active`, `completed`, `ended`.

<a id="reference-docs-application-type-checklist-md--event-schedule-preferencests"></a>
##### [event-schedule-preferences.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-schedule-preferences.ts)

Source: `projects/guides-app/src/app/features/gacha/events/utils/event-schedule-preferences.ts`.

Supporting modules: [event-dates.ts](../../projects/common/events/event-dates.ts), [event-progress.ts](../../projects/common/events/event-progress.ts), [event-schedules.constants.ts](../../projects/lib/constants/event-schedules.constants.ts).

- [ ] **EventSchedulePreferences** (type) — Saved scheduling pins, daily limit and compact-layout preference.
  Fields: `pins`, `maxPerDay`, `compact`.

<a id="reference-docs-application-type-checklist-md--event-view-preferencests"></a>
##### [event-view-preferences.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-view-preferences.ts)

Source: `projects/guides-app/src/app/features/gacha/events/utils/event-view-preferences.ts`.

Supporting modules: [event-dates.ts](../../projects/common/events/event-dates.ts), [event-progress.ts](../../projects/common/events/event-progress.ts), [event-schedules.constants.ts](../../projects/lib/constants/event-schedules.constants.ts).

- [ ] **EventViewPreferences** (type) — Saved event filters, date window, view, balancing, sorting and expanded/collapsed UI state.
  Fields: `view`, `selectedGame`, `groups`, `type`, `status`, `period`, `search`, `showCompleted`, `balanceEnabled`, `filtersOpen`, `month`, `backlogSort`, `settingsOpen`, `summaryFilter`, `collapsedGroups`, `listSort`. Related contracts: `EventDateRange`.

<a id="reference-docs-application-type-checklist-md--farming-preferencests"></a>
##### [farming-preferences.ts](../../projects/guides-app/src/app/features/gacha/farming/state/farming-preferences.ts)

Source: `projects/guides-app/src/app/features/gacha/farming/state/farming-preferences.ts`.

Supporting modules: [farming.ts](../../projects/common/farming/farming.ts), [farming-config.ts](../../projects/common/farming/farming-config.ts).

- [ ] **FarmingPreferences** (type) — Browser UI choices for selected goals, filters, server, sorting and farming view.
  Fields: `selected`, `includeOther`, `includeUnassigned`, `mode`, `category`, `region`, `rarity`, `missingOnly`, `ownedOnly`, `availableOnly`, `view`, `sort`, `server`.

<a id="reference-docs-application-type-checklist-md--story-positionstorets"></a>
##### [story-position.store.ts](../../projects/guides-app/src/app/features/gacha/story-guide/state/story-position.store.ts)

Source: `projects/guides-app/src/app/features/gacha/story-guide/state/story-position.store.ts`.

Supporting modules: [story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts), [story-template.ts](../../projects/common/quests/story-template.ts), [story-guide.ts](../../projects/common/quests/story-guide.ts), [world-quest.ts](../../projects/common/quests/world-quest.ts).

- [ ] **StoryPosition** (type) — Per-game last-visited guide entry/row and timestamp used to resume reading.
  Fields: `entryId`, `rowId?`, `visitedAt`.

<a id="reference-docs-application-type-checklist-md--story-requirement-linksts"></a>
##### [story-requirement-links.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-requirement-links.ts)

Source: `projects/guides-app/src/app/features/gacha/story-guide/utils/story-requirement-links.ts`.

Supporting modules: [story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts), [story-template.ts](../../projects/common/quests/story-template.ts), [story-guide.ts](../../projects/common/quests/story-guide.ts), [world-quest.ts](../../projects/common/quests/world-quest.ts).

- [ ] **RequirementLink** (type) — Searchable quest/content-link result with its ID, title, context and destination.
  Fields: `id`, `name`, `detail`, `url`.

<a id="reference-docs-application-type-checklist-md--story-searchts"></a>
##### [story-search.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.ts)

Source: `projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.ts`.

Supporting modules: [story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts), [story-template.ts](../../projects/common/quests/story-template.ts), [story-guide.ts](../../projects/common/quests/story-guide.ts), [world-quest.ts](../../projects/common/quests/world-quest.ts).

- [ ] **StorySearchResult** (type) — Live guide-search hit with section/row identity, location and matching text.
  Fields: `id`, `title`, `context`, `excerpt`, `sectionId`, `target`.

<a id="reference-docs-application-type-checklist-md--game-managerts"></a>
##### [game-manager.ts](../../projects/guides-app/src/app/layouts/main-layout/components/game-manager/game-manager.ts)

Source: `projects/guides-app/src/app/layouts/main-layout/components/game-manager/game-manager.ts`.

- [ ] **GameManagementRequest** (type) — Request to open game management for add, edit or list actions.
  Fields: `action`, `id?`.

- [ ] **EditorTab** (type) — Private game management tab selector for overview or advanced settings.
  Options: `overview`, `features`, `advanced`.

<a id="reference-docs-application-type-checklist-md--workspace-sidebarts"></a>
##### [workspace-sidebar.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts)

Source: `projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts`.

- [ ] **SidebarLink** (type) — Workspace/game navigation item with label, icon and optional separator.
  Fields: `id`, `label`, `icon`, `divider?`.

- [ ] **SidebarMode** (type) — Private sidebar mode selecting workspace navigation or game selection.
  Options: `workspace`, `game-selection`.

- [ ] **GameFilter** (type) — Private game-list filter for all, favorites or recently used games.
  Options: `all`, `favorites`, `recent`.

<a id="reference-docs-application-type-checklist-md--themetypets"></a>
##### [theme.type.ts](../../projects/guides-app/src/app/models/types/theme.type.ts)

Source: `projects/guides-app/src/app/models/types/theme.type.ts`.

- [ ] **GlobalTheme** (type) — Application light/dark preference.
  Options: `light`, `dark`.

- [ ] **GameTheme** (type) — Supported game-specific presentation theme IDs and default theme.
  Options: `default`, `endfield`, `ffxiv`, `genshin`, `hsr`, `nte`, `wuwa`, `zzz`.

<a id="reference-docs-application-type-checklist-md--image-libraryts"></a>
##### [image-library.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-library.ts)

Source: `projects/guides-app/src/app/shared/components/image-selector/image-library.ts`.

Supporting modules: [image-category.constants.ts](../../projects/lib/constants/image-category.constants.ts), [image-recommendations.constants.ts](../../projects/lib/constants/image-recommendations.constants.ts), [image-categories.ts](../../projects/common/images/image-categories.ts).

- [ ] **ImageSort** (type) — Available image-library ordering choices.
  Options: `name-asc`, `name-desc`, `newest`, `oldest`, `recent`.

<a id="reference-docs-application-type-checklist-md--parser-pipeline-14"></a>
#### Parser pipeline (14)

<a id="reference-docs-application-type-checklist-md--browser-sourcets"></a>
##### [browser-source.ts](../../projects/data-parser/src/sync/browser-source.ts)

Source: `projects/data-parser/src/sync/browser-source.ts`.

Supporting modules: [schema-validator.ts](../../projects/data-parser/src/services/schema-validator.ts), [game-profiles.ts](../../projects/data-parser/src/sync/game-profiles.ts), [source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts), [recurring-events.ts](../../projects/data-parser/src/sync/recurring-events.ts).

- [ ] **BrowserOptions** (type) — Optional scraper executable, diagnostics and source-snapshot output configuration.
  Fields: `diagnosticsDirectory?`, `snapshotsDirectory?`, `executablePath?`, `pause?`.

<a id="reference-docs-application-type-checklist-md--extractts"></a>
##### [extract.ts](../../projects/data-parser/src/sync/extract.ts)

Source: `projects/data-parser/src/sync/extract.ts`.

Supporting modules: [schema-validator.ts](../../projects/data-parser/src/services/schema-validator.ts), [game-profiles.ts](../../projects/data-parser/src/sync/game-profiles.ts), [source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts), [recurring-events.ts](../../projects/data-parser/src/sync/recurring-events.ts).

- [ ] **EventExtraction** (type) — Dynamic event extraction result plus undated, recognized-table and skipped-row diagnostics.
  Fields: `events`, `undated`, `recognizedTables`, `skipped?`. Related contracts: `Event`, `SkippedRow`.

<a id="reference-docs-application-type-checklist-md--game-syncts"></a>
##### [game-sync.ts](../../projects/data-parser/src/sync/game-sync.ts)

Source: `projects/data-parser/src/sync/game-sync.ts`.

Supporting modules: [schema-validator.ts](../../projects/data-parser/src/services/schema-validator.ts), [game-profiles.ts](../../projects/data-parser/src/sync/game-profiles.ts), [source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts), [recurring-events.ts](../../projects/data-parser/src/sync/recurring-events.ts).

- [ ] **Dependencies** (type) — Injected page reader, JSON reader and optional import service used by the game-sync orchestrator.
  Fields: `read`, `json`, `service?`. Related contracts: `SourcePage`, `ImportService`.

<a id="reference-docs-application-type-checklist-md--runnerts"></a>
##### [runner.ts](../../projects/data-parser/src/sync/runner.ts)

Source: `projects/data-parser/src/sync/runner.ts`.

Supporting modules: [schema-validator.ts](../../projects/data-parser/src/services/schema-validator.ts), [game-profiles.ts](../../projects/data-parser/src/sync/game-profiles.ts), [source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts), [recurring-events.ts](../../projects/data-parser/src/sync/recurring-events.ts).

- [ ] **Options** (type) — Parsed CLI options for games, dry run, month horizon, report path and browser/headless mode.
  Fields: `games`, `dryRun`, `months`, `now`, `report`, `headless`, `browser`.

<a id="reference-docs-application-type-checklist-md--source-adaptersts"></a>
##### [source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts)

Source: `projects/data-parser/src/sync/source-adapters.ts`.

Supporting modules: [schema-validator.ts](../../projects/data-parser/src/services/schema-validator.ts), [game-profiles.ts](../../projects/data-parser/src/sync/game-profiles.ts), [recurring-events.ts](../../projects/data-parser/src/sync/recurring-events.ts).

- [ ] **SourceDependencies** (type) — Injected page and JSON readers used by source-specific adapters.
  Fields: `read`, `json`. Related contracts: `SourcePage`.

<a id="reference-docs-application-type-checklist-md--typests"></a>
##### [types.ts](../../projects/data-parser/src/sync/types.ts)

Source: `projects/data-parser/src/sync/types.ts`.

Supporting modules: [schema-validator.ts](../../projects/data-parser/src/services/schema-validator.ts), [game-profiles.ts](../../projects/data-parser/src/sync/game-profiles.ts), [source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts), [recurring-events.ts](../../projects/data-parser/src/sync/recurring-events.ts).

- [ ] **Recurrence** (type) — Static daily/weekly/monthly activity rule used to generate future event instances.
  Fields: `title`, `url`, `cadence`, `day?`, `eventType`. Related contracts: `Event`.

- [ ] **GameProfile** (type) — Parser game identity, server reset offset/hour and recurrence definitions.
  Fields: `id`, `name`, `offsetMinutes`, `resetHour`, `recurring`. Related contracts: `Recurrence`.

- [ ] **Link** (type) — Extracted upstream anchor text, destination URL and title.
  Fields: `text`, `url`, `title`.

- [ ] **Cell** (type) — Extracted table-cell text and links.
  Fields: `text`, `links`. Related contracts: `Link`.

- [ ] **SourcePage** (type) — Browser-extracted upstream page containing text, links, sections and tables.
  Fields: `url`, `title`, `text`, `links`, `sections?`, `tables`. Related contracts: `Link`, `Cell`.

- [ ] **SkippedRow** (type) — Source row excluded from import, with its period and reason for diagnostics.
  Fields: `title`, `period`, `reason`.

- [ ] **SourceOutcome** (type) — Per-source success/failure, imported count, errors and skipped rows in a parser report.
  Fields: `id`, `url`, `status`, `count`, `error?`, `skipped?`. Related contracts: `SkippedRow`.

- [ ] **GameReport** (type) — Per-game parser result with version, events, recurring/dynamic counts and source outcomes.
  Fields: `game`, `name`, `status`, `version?`, `events?`, `recurring`, `dynamic`, `sources`, `errors`. Related contracts: `Version`, `Event`, `SourceOutcome`.

- [ ] **ImportService** (type) — Persistence contract for adding parsed events, updating a version and disconnecting.
  Fields: `addRecords`, `updateVersion`, `disconnect`. Related contracts: `Event`, `Version`.

<a id="reference-docs-application-type-checklist-md--middleware-and-migration-tooling-30"></a>
#### Middleware and migration tooling (30)

<a id="reference-docs-application-type-checklist-md--character-story-migrationts"></a>
##### [character-story-migration.ts](../../projects/middleware/scripts/migrations/character-story-migration.ts)

Source: `projects/middleware/scripts/migrations/character-story-migration.ts`.

Supporting modules: [characters.ts](../../projects/common/characters/characters.ts), [character-extension.ts](../../projects/common/characters/character-extension.ts), [character-progression.ts](../../projects/common/characters/character-progression.ts), [character-equipment.ts](../../projects/common/characters/character-equipment.ts), [character-catalog.ts](../../projects/common/characters/character-catalog.ts), [character-story.ts](../../projects/common/characters/character-story.ts), [story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts), [story-template.ts](../../projects/common/quests/story-template.ts), [story-guide.ts](../../projects/common/quests/story-guide.ts), [world-quest.ts](../../projects/common/quests/world-quest.ts).

- [ ] **Document** (type) — Private open database-document shape used by the owning adapter/migration to preserve unknown fields.
  Fields: `_id?`, `name?`, `_revision?`.

- [ ] **BackupCollection** (type) — Migration backup manifest entry with filename, count, checksum and indexes.
  Fields: `name`, `filename`, `count`, `sha256`, `indexes`. Related contracts: `Document`.

- [ ] **BackupManifest** (type) — Migration backup metadata describing database, catalog, timestamp and backed-up collections.
  Fields: `createdAt`, `database`, `catalog`, `collections`. Related contracts: `BackupCollection`.

<a id="reference-docs-application-type-checklist-md--event-story-migrationts"></a>
##### [event-story-migration.ts](../../projects/middleware/scripts/migrations/event-story-migration.ts)

Source: `projects/middleware/scripts/migrations/event-story-migration.ts`.

Supporting modules: [story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts), [story-template.ts](../../projects/common/quests/story-template.ts), [story-guide.ts](../../projects/common/quests/story-guide.ts), [world-quest.ts](../../projects/common/quests/world-quest.ts), [event-dates.ts](../../projects/common/events/event-dates.ts), [event-progress.ts](../../projects/common/events/event-progress.ts), [event-schedules.constants.ts](../../projects/lib/constants/event-schedules.constants.ts).

- [ ] **Document** (type) — Private open database-document shape used by the owning adapter/migration to preserve unknown fields.
  Fields: `_id?`, `name?`, `_revision?`.

- [ ] **BackupCollection** (type) — Migration backup manifest entry with filename, count, checksum and indexes.
  Fields: `name`, `filename`, `count`, `sha256`, `indexes`. Related contracts: `Document`.

- [ ] **BackupManifest** (type) — Migration backup metadata describing database, catalog, timestamp and backed-up collections.
  Fields: `createdAt`, `database`, `catalog`, `collections`. Related contracts: `BackupCollection`.

<a id="reference-docs-application-type-checklist-md--main-quest-migrationts"></a>
##### [main-quest-migration.ts](../../projects/middleware/scripts/migrations/main-quest-migration.ts)

Source: `projects/middleware/scripts/migrations/main-quest-migration.ts`.

- [ ] **Document** (type) — Private open database-document shape used by the owning adapter/migration to preserve unknown fields.
  Fields: `_id?`, `name?`, `_revision?`.

- [ ] **BackupCollection** (type) — Migration backup manifest entry with filename, count, checksum and indexes.
  Fields: `name`, `filename`, `count`, `sha256`, `indexes`. Related contracts: `Document`.

- [ ] **BackupManifest** (type) — Migration backup metadata describing database, catalog, timestamp and backed-up collections.
  Fields: `createdAt`, `database`, `catalog`, `collections`. Related contracts: `BackupCollection`.

<a id="reference-docs-application-type-checklist-md--apptypests"></a>
##### [app.types.ts](../../projects/middleware/src/app/app.types.ts)

Source: `projects/middleware/src/app/app.types.ts`.

- [ ] **CatalogRepository** (type) — API-facing catalog repository capabilities, with optional game management operations.

- [ ] **AccountProgressRepository** (type) — API-facing account progress read/patch repository contract.

- [ ] **ApiDependencies** (type) — Dependencies supplied to API route composition, including repositories, origins and security.
  Fields: `repository`, `progress?`, `security`, `ping`, `assetsRoot`. Related contracts: `CatalogRepository`, `AccountProgressRepository`, `Security`.

<a id="reference-docs-application-type-checklist-md--authtypests"></a>
##### [auth.types.ts](../../projects/middleware/src/core/auth/auth.types.ts)

Source: `projects/middleware/src/core/auth/auth.types.ts`.

- [ ] **AuthConfig** (type) — Retained legacy OIDC session-service configuration; the active runtime uses Auth0Config instead.
  Fields: `origin`, `issuer`, `clientId`, `clientSecret`, `editors`.

- [ ] **Identity** (type) — Server-authorized user identity, editor permission and retained CSRF field shared by security implementations.
  Fields: `id`, `name`, `editor`, `csrf`.

- [ ] **SessionDocument** (type) — Legacy session authentication database record, retained for compatibility/security regression behavior.
  Fields: `_id`, `user`, `subject`, `name`, `csrf`, `expiresAt`, `idleAt`.

- [ ] **LoginDocument** (type) — Legacy OIDC authorization handshake state, including PKCE verifier, nonce and expiry.
  Fields: `_id`, `verifier`, `state`, `nonce`, `returnTo`, `expiresAt`.

- [ ] **Security** (type) — Server security interface for request handling, signed-in access and editor authorization.
  Fields: `handle`, `requireUser`, `requireEditor`. Related contracts: `Identity`.

- [ ] **Auth0Config** (type) — Active bearer-token validation settings: origin, domain, client, audience and editor allowlist.
  Fields: `origin`, `domain`, `clientId`, `audience`, `editors`.

<a id="reference-docs-application-type-checklist-md--game-documentts"></a>
##### [game-document.ts](../../projects/middleware/src/modules/documents/game-document.ts)

Source: `projects/middleware/src/modules/documents/game-document.ts`.

- [ ] **Document** (type) — Private open database-document shape used by the owning adapter/migration to preserve unknown fields.

- [ ] **GameArrays** (type) — Private normalized per-game arrays used while adapting stored game documents.
  Fields: `story`, `achievements`, `events`, `characters`, `inventory`, `plans`, `teams`. Related contracts: `StoredStory`, `StoredAchievement`, `StoredEvent`, `CatalogEntry`.

<a id="reference-docs-application-type-checklist-md--main-quest-documentts"></a>
##### [main-quest-document.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest-document.ts)

Source: `projects/middleware/src/modules/documents/main-quests/main-quest-document.ts`.

- [ ] **Document** (type) — Private open database-document shape used by the owning adapter/migration to preserve unknown fields.

<a id="reference-docs-application-type-checklist-md--stored-documenttypests"></a>
##### [stored-document.types.ts](../../projects/middleware/src/modules/documents/stored-document.types.ts)

Source: `projects/middleware/src/modules/documents/stored-document.types.ts`.

- [ ] **StoredAchievementRow** (type) — Permissive stored achievement row preserving optional legacy fields and unknown data.
  Fields: `_id?`, `title?`, `order?`, `icon?`, `reward?`, `rewardIcon?`, `description?`, `url?`, `notes?`, `requirements?`.

- [ ] **StoredAchievement** (type) — Stored achievement category/parent with nested achievement rows.
  Fields: `achievements`. Related contracts: `StoredAchievementRow`.

- [ ] **StoredStory** (type) — Nested stored story category with ordered subsections and preserved unknown fields.
  Fields: `kind?`, `game?`, `category`. Related contracts: `CatalogEntry`.

- [ ] **StoredEvent** (type) — Permissive stored parser/event shape used during catalog adaptation.
  Fields: `title?`, `url?`, `icon?`, `eventType?`.

- [ ] **StoredGameDocument** (type) — Permissive MongoDB game document spanning current arrays and older nested catalog/version fields.
  Fields: `gameId?`, `gameConfiguration?`, `content?`, `story?`, `achievements?`, `events?`, `characters?`, `inventory?`, `plans?`, `teams?`, `catalog?`, `version?`. Related contracts: `GameDocument`, `StoredStory`, `StoredAchievement`, `StoredEvent`, `CatalogEntry`.

- [ ] **StoredQuestEntry** (type) — Stored main/character quest record accepted by quest migration/adaptation.
  Fields: `id?`, `name`, `category`, `mainStory?`, `sideStories?`. Related contracts: `PatchOverview`.

<a id="reference-docs-application-type-checklist-md--image-category-migrationts"></a>
##### [image-category-migration.ts](../../projects/middleware/src/modules/images/image-category-migration.ts)

Source: `projects/middleware/src/modules/images/image-category-migration.ts`.

Supporting modules: [image-category.constants.ts](../../projects/lib/constants/image-category.constants.ts), [image-recommendations.constants.ts](../../projects/lib/constants/image-recommendations.constants.ts), [image-categories.ts](../../projects/common/images/image-categories.ts).

- [ ] **ImageCategoryPlan** (type) — Auditable proposed image metadata change including prior category, evidence, checksum and changed state.
  Fields: `folder`, `filename`, `previous`, `next`, `reason`, `uses`, `sha256`, `changed`. Related contracts: `ImageDetails`, `ImageUse`.

<a id="reference-docs-application-type-checklist-md--imagesrepositoryts"></a>
##### [images.repository.ts](../../projects/middleware/src/modules/images/images.repository.ts)

Source: `projects/middleware/src/modules/images/images.repository.ts`.

Supporting modules: [image-category.constants.ts](../../projects/lib/constants/image-category.constants.ts), [image-recommendations.constants.ts](../../projects/lib/constants/image-recommendations.constants.ts), [image-categories.ts](../../projects/common/images/image-categories.ts).

- [ ] **FileInfo** (type) — Image repository projection containing dimensions, format, byte size and timestamps.
  Related contracts: `GameImage`.

<a id="reference-docs-application-type-checklist-md--progressrepositoryts"></a>
##### [progress.repository.ts](../../projects/middleware/src/modules/progress/progress.repository.ts)

Source: `projects/middleware/src/modules/progress/progress.repository.ts`.

- [ ] **ProgressDocument** (type) — Account ProgressSnapshot with MongoDB document identity.
  Fields: `_id`. Related contracts: `ProgressSnapshot`.

<a id="reference-docs-application-type-checklist-md--test-only-helpers-7"></a>
#### Test-only helpers (7)

<a id="reference-docs-application-type-checklist-md--genshin-impactspects"></a>
##### [genshin-impact.spec.ts](../../projects/data-parser/src/legacy/parsers/genshin-impact.spec.ts)

Source: `projects/data-parser/src/legacy/parsers/genshin-impact.spec.ts`.

- [ ] **ParserFixture** (type; legacy regression code) — Legacy parser-test fixture exposing the parser state/methods required by its regression tests.
  Fields: `parser`, `service`.

- [ ] **ParserMethod** (type; legacy regression code) — Legacy parser-test method-name union used to call or spy on fixture methods.
  Options: `getVersionInfo`, `parseEvents`, `createStaticEvents`, `parseSummonBanners`, `parseSourceData`.

<a id="reference-docs-application-type-checklist-md--honkai-star-railspects"></a>
##### [honkai-star-rail.spec.ts](../../projects/data-parser/src/legacy/parsers/honkai-star-rail.spec.ts)

Source: `projects/data-parser/src/legacy/parsers/honkai-star-rail.spec.ts`.

- [ ] **ParserFixture** (type; legacy regression code) — Legacy parser-test fixture exposing the parser state/methods required by its regression tests.
  Fields: `parser`, `service`.

- [ ] **ParserMethod** (type; legacy regression code) — Legacy parser-test method-name union used to call or spy on fixture methods.
  Options: `getVersionInfo`, `parseEvents`, `parseTreasuresLightward`, `parseSourceData`, `createStaticEvents`.

<a id="reference-docs-application-type-checklist-md--wuthering-wavesspects"></a>
##### [wuthering-waves.spec.ts](../../projects/data-parser/src/legacy/parsers/wuthering-waves.spec.ts)

Source: `projects/data-parser/src/legacy/parsers/wuthering-waves.spec.ts`.

- [ ] **ParserFixture** (type; legacy regression code) — Legacy parser-test fixture exposing the parser state/methods required by its regression tests.
  Fields: `parser`, `service`.

- [ ] **ParserMethod** (type; legacy regression code) — Legacy parser-test method-name union used to call or spy on fixture methods.
  Options: `createStaticEvents`, `parseSourceData`, `parseEvents`, `doubledPawnsMatrix`, `parseTowerOfAdversity`, `parseWhimperingWastes`.

<a id="reference-docs-application-type-checklist-md--chalkts"></a>
##### [chalk.ts](../../projects/data-parser/src/test/mocks/chalk.ts)

Source: `projects/data-parser/src/test/mocks/chalk.ts`.

- [ ] **ChalkFn** (type) — Callable chainable chalk mock used by parser tests without terminal-color behavior.
  Fields: `bold`.

<a id="reference-docs-application-type-checklist-md--compatibility-and-modeling-notes"></a>
#### Compatibility and modeling notes

- [ ] **Deprecated does not mean unused:** `Entry` and `LegacyCatalogEntry` remain active in editor projections/adapters. Replace call sites before removal.
- [ ] **Legacy authentication stays distinct:** `AuthConfig`, `SessionDocument` and `LoginDocument` support retained OIDC/session code; `Auth0Config` describes the active bearer-token path.
- [ ] **No dedicated types for every feature:** plans, achievements, navigation categories and several substructures use `Kind`/`CatalogEntry` plus inline fields or stored adapters. Do not infer separate `Plan` or `Achievement` interfaces where none are declared.
- [ ] **Repeated names have local scope:** `Document`, `BackupCollection`, `BackupManifest` and legacy parser test fixtures are listed per source file; identical names are not a single shared definition.
- [ ] **Types are not validation:** consult supporting validators before changing required fields, enum values, IDs or persistence shapes. Preserve account identities and completion keys when changing shared contracts.

For ownership and import rules, see [code organization](01-application-refactoring.md#reference-docs-code-organization-md). This inventory describes source declarations and supporting code; it is not a database field-usage audit or a guarantee that every optional field is populated.

<a id="reference-docs-application-type-checklist-md--progress-activity-metadata-implemented"></a>
#### Progress activity metadata (implemented)

- [x] **GameProgressDates** (`player-progress.type.ts`) - Per-game ISO timestamps for actual personal progress changes. Server-owned for accounts and device-owned for guests. Supporting helper: `common/player/progress-activity.ts`.
- [x] **ProgressSnapshot.gameUpdatedAt** - Optional additive metadata alongside `state` and `revision`; saved atomically with progress and returned in personal dashboard projections. Older snapshots remain readable without it.


<a id="reference-docs-code-organization-md"></a>
### Reference: docs/code-organization.md

Imported 2026-11-29. Stored reference SHA-256: `3c37e8901608084d818bbcc888f622f935aa17fb134b48d03e974809fccf7cca`.

<a id="reference-docs-code-organization-md--code-organization"></a>
### Code organization

Shared declarations live in `projects/lib`; shared runtime behavior lives in `projects/common`.

```text
projects/
  lib/
    constants/     Date formats, game registry, public Auth0 settings, story labels
    enums/         Event and story tracking enums
    types/         Shared data models, interfaces, and type aliases
  common/
    characters/    Character defaults, validation, and game-rule checks
    farming/       Recipe validation, material calculations, and reset schedules
    images/        Shared image helpers
    player/        Player progress validation and team helpers
    quests/        Quest adapters, story validation, tracking, and display helpers
    workspace/     Catalog conversion, validation, backup parsing, and migrations
```

<a id="reference-docs-code-organization-md--library-declarations"></a>
#### Library declarations

- Use `lib/constants/*.constants.ts` for shared values such as `GAMES`, `DATE_FORMAT`, and `AUTH0_PUBLIC`. Function factories such as `emptyPatchOverview()` belong in `common`, even when declared with `const`.
- Use `lib/enums/*.enum.ts` for enums. Enum names and members use PascalCase.
- Use `lib/types/*.type.ts` for shared types and interfaces. Group declarations by domain and use PascalCase names, such as `CharacterRules`, `StoryTableRow`, and `ProgressSnapshot`.
- Each folder has an `index.ts` barrel. The types barrel uses type-only exports, and type dependencies use `import type` so models do not introduce runtime imports.
- `lib` may reference its own declarations and external library types; it must not depend on runtime functions in `common`, Angular components, or middleware services. Credentials and private settings do not belong here. `AUTH0_PUBLIC` contains public SDK settings only.

<a id="reference-docs-code-organization-md--shared-behavior"></a>
#### Shared behavior

Keep cross-application functions and validators in the appropriate `common` domain folder. Functions import their data contracts and constants from `lib`. Do not add compatibility copies of types to runtime modules; import the declaration from its canonical location.

Keep implementation-private types beside their code until they are shared. UI-only component types remain inside the Angular project, and server-only service types remain inside middleware. This split does not turn browser/server-specific code into shared code.

For example:

```ts
import type { StoryTableRow } from '../../lib/types/story-template.type';
import { StoryTrackingMode } from '../../lib/enums/story-tracking.enum';
import { worldQuestObjectives } from '../../common/quests/world-quest';
```

Relative paths depend on the importing file. The root TypeScript configuration provides `@lib/*` for `projects/lib/*` and `@common/*` for `projects/common/*`. The parser Vitest configuration supports these aliases. Angular application and test configurations inherit these paths instead of overriding them. The Angular application's `@models/*` alias points to its UI-only `src/app/models/*`; cross-application contracts remain in `projects/lib`.

<a id="reference-docs-code-organization-md--project-checks"></a>
#### Project checks

Both shared folders have dedicated TypeScript and lint configurations. `npm run lint:ci` includes both, with `lib:lint` and `common:lint` available separately. Type-aware rules remain enabled; existing lint policy and formatting findings are tracked separately.

Run `npm test`, `npm run ui:build`, and `npm run ui:e2e` after changes affecting shared contracts or runtime code. Moving files does not require a database migration: stored shapes, IDs, and values remain the same.

<a id="reference-docs-code-organization-md--angular-application"></a>
#### Angular application

The Angular app follows feature ownership under `projects/guides-app/src/app`:

```text
core/
  auth/                      Auth0-backed account state
  state/                     Shared catalog/account synchronization and merge handling
  theme/                     Global theme service and preferences
shared/
  components/                Back-to-top, image selector and shared controls
  directives/                Dialog focus handling
  pipes/                     Safe Markdown rendering
models/types/                UI-only theme types; imported with @models/*
games/registry/              Game-specific presentation configuration
features/
  global/
    accounts/                Account dropdown, profile, and data actions
    dashboard/               Dashboard, game collection, and their shared read model
    settings/                Appearance and backup import/export
  gacha/
    achievements/
    characters/
    events/
    farming/
    inventory/
    progression/
    story-guide/
    teams/
    shared/components/       Domain UI such as material tiles and patch badges
layouts/
  main-layout/               Active workspace shell, navigation, and common entry editor
```

Feature components, templates, styles, local state, utilities, models, and tests stay together. Larger features such as story guides separate their page, template components, utilities, and position state. Smaller features do not need empty service/model folders.

The active shell composes pages; dashboard, game collection, settings, and progression are standalone feature components. Major views are loaded through Angular deferred blocks only when selected. Game routes keep the shell mounted when changing story sections. The unused alternate game layout and placeholder overview have been removed; game dashboards use the maintained dashboard feature.

`core/state/WorkspaceStore` coordinates the shared catalog and account-progress lifecycle across features. Feature-specific view state and preferences stay in the feature, rather than moving every service into core. The repository-level `projects/common` and `projects/lib` split is unchanged; Angular-specific UI declarations belong in app models or their owning feature.

No empty traditional-game features, game adapters, guards, or interceptors were introduced. Add them when there is real behavior to own. Current game mechanics remain shared data-driven rules from the API, without duplicating a planner for each game.

Global SCSS now lives in `projects/guides-app/src/styles`, with the Angular build pointing to that entry. Component styles stay beside components. Uploaded assets keep their existing `src/assets/<game>/` storage paths and API URLs: reorganizing code does not require rewriting stored image URLs or moving database-managed uploads.

<a id="reference-docs-code-organization-md--shared-checkboxes"></a>
##### Shared checkboxes

Every native checkbox uses `CheckboxDirective` from `shared/directives/checkbox/checkbox.ts`. Import it in the owning standalone component and add `ggCheckbox` to the input:

```html
<input ggCheckbox type="checkbox" [(ngModel)]="enabled" />
```

The directive adds the shared class and user-triggered check/uncheck motion. It does not implement a value accessor or modify checked/disabled/indeterminate values, form bindings, labels, keyboard behavior or application events. State updates and initial rendering never start an animation. Native change events are observed in capture phase so saving handlers can restore optimistic state without reversing the animation. Reduced motion and forced colors suppress motion; listeners are removed on destruction.

The directive fixes the 20px geometry and resets input spacing so page-specific text-input styles cannot resize checkboxes. `styles/components/_checkbox.scss` owns the outlined shape, focus indicator, checkmark, indeterminate dash, disabled/busy states and animation. Colors come from `--guide-complete` or the theme success/primary tokens; `--gg-checkbox-color` provides an optional local override. Use this shared styling instead of page-specific checkbox sizes. Switch buttons retain their existing switch presentation.

The same test commands continue to work. Browser integration additionally checks dashboard, game collection, settings, progression, and every main game-feature route after deferred loading. Hosted-provider login remains outside the isolated test harness.


<a id="reference-docs-code-organization-md--middleware"></a>
#### Middleware

Middleware is organized into `src/app`, `src/config`, `src/core`, and domain-specific `src/modules`, with HTTP integration tests in `src/tests/integration` and helpers in `src/tests/helpers`. Operational launchers and migrations live in `projects/middleware/scripts`; the disposable browser harness remains in `projects/middleware/e2e`. See the [middleware architecture](03-go-live.md#reference-projects-middleware-readme-md--middleware-architecture) for ownership, moved files, commands, and deferred work.

<a id="reference-docs-code-organization-md--enforced-boundaries-and-current-implementation"></a>
#### Enforced boundaries and current implementation

- `tooling/eslint/project-boundaries.mjs` resolves aliases and relative imports. It rejects application dependencies from `lib`/`common`, browser/server implementation imports, and production imports of deprecated parser implementations retained for regression tests. `npm run tooling:test` verifies the restrictions.
- Current source imports use `@lib/*` and `@common/*`; the unused `@shared-lib/*` alias has been removed. Native filesystem paths are not import aliases.
- `CatalogEntry` is a discriminated union of character, event, story, inventory and other catalog records. `PlayerState` is an independent account contract. Legacy combined editor projections remain behind explicitly labeled conversion/decoding adapters; stored IDs and the flat database/API format have not changed.
- `WorkspaceStore` remains the public facade. `core/state/services/` owns request handling, catalog validation/concurrency, account-progress retries, validated guest storage, and detached character/inventory/team edit operations. Feature components continue using the existing store interface.
- Sidebar navigation styles live beside the sidebar. Shell headers and navigation use explicit classes, and story section heading geometry uses a shared Sass mixin. Remaining global workspace feature rules are marked legacy compatibility styles.
- Production parsers enter through `src/main.ts` → `sync/runner.ts`. `source-adapters.ts` owns source dispatch/extraction, `game-sync.ts` coordinates scheduling and import outcomes, and `legacy/parsers/` retains deprecated implementations with regression tests.
- Parser configurations use stable `gameId`; legacy name-only configurations are still readable. Configuration validation accepts `unknown`, compiles its schema once, and reports field paths. Database connections are explicitly opened/closed by the runner, never started by constructors.
- The runner writes atomic report checkpoints after each processed game. `complete: false` and `success: false` identify unfinished runs; final reports explicitly distinguish completion from success. Reports may include successful imports alongside source errors.
- `event-schedules.constants.ts` owns configured fixed server offsets/reset hours used to generate recurring periods. Date-only event dates display on their labeled local days, from 00:00 through 23:59, so balancing cannot postpone a daily task past midnight. `eventSchedule` remains source metadata; explicit timestamp dates retain their exact absolute deadlines.
- `npm test` now includes middleware and parser TypeScript checks, architectural tooling tests, middleware tests, Angular tests and parser tests. CI still separately runs lint, production builds, parser browser fixtures and isolated browser integration. No production database or live wiki scraping is required by the normal test gate.

See [legacy-code.md](01-application-refactoring.md#reference-docs-legacy-code-md) for retained compatibility code and removal conditions. Uploaded-image storage is unchanged by this refactor.

Production build budgets use a 650 kB initial warning limit (1 MB error) and an 8 kB per-style warning limit (10 kB error). These reflect the current Angular/Auth0 runtime and existing complex feature styles, rather than the former small-app baseline. Compiler diagnostics remain enabled. Shared quest-row selectors use `:is()` to avoid emitting repeated style rules for each supported template.

<a id="reference-docs-code-organization-md--shared-selection-controls"></a>
#### Shared selection controls

Use `SelectComponent` (`gg-select`) for new selection fields and filters. Existing native selects use `SelectDirective` (`ggSelect`) to render that same component while retaining their current Angular form bindings. Keep action menus separate. See [shared-select.md](01-application-refactoring.md#reference-docs-shared-select-md) for configuration, accessibility, typed options, and migration details.

The [shared image selector](01-application-refactoring.md#reference-docs-shared-image-selector-md) provides image presets, four presentation modes and editor-scoped deferred uploads.


<a id="reference-docs-dashboard-redesign-md"></a>
### Reference: docs/dashboard-redesign.md

Imported 2026-11-29. Stored reference SHA-256: `1e44d895cf4ff787250ae872bd6226e4cce35af8f95c3d46c6aa7ac71a62b668`.

<a id="reference-docs-dashboard-redesign-md--dashboard-redesign"></a>
### Dashboard redesign

Implemented November 26, 2026. The supplied dashboard guide is the primary proposal; routes, feature IDs and progress identities remain compatible with the application.

<a id="reference-docs-dashboard-redesign-md--global-and-game-responsibilities"></a>
#### Global and game responsibilities

The global dashboard has one statistics bar, up to four Continue Playing cards, Today's Tasks, Ending Soon and compact personal goal summaries. The old Your Worlds, Story Progress and Quick Actions panels are removed. Continue Playing ranks games by the user's most recent actual progression changes, with a four-game limit; pins and browsing recency do not affect this order. Games with older saved progress but no timestamps remain eligible with a stable name-order fallback. Untouched games are excluded. An empty progression history links to Game Library.

Each game dashboard uses its configured identity/artwork, feature availability and workspace permissions. It can show Continue Story, today's calendar tasks, active events, patch progress, owned characters, inventory sufficiency, missing farming materials, achievements, personal goals, permanent end-game objectives and existing character guide links. Missing optional data does not create placeholder resource/activity/patch panels. Empty enabled features use compact states.

Statistics sum eligible story items and completions across games, rather than averaging percentages. Zero eligible items display N/A and no progress bar. Permanent end-game objectives stay in story progress; recurring activities stay in event progress.

Game Library and sidebar pinned/recent links open game dashboards. The quick game switcher retains its existing feature-preserving behavior. Visiting a dashboard updates game recency without overwriting the last meaningful feature. Continue Story uses the existing section and fragment links and account-scoped browser reading position.

<a id="reference-docs-dashboard-redesign-md--data-loading-and-permissions"></a>
#### Data loading and permissions

Dashboards initialize only game registry metadata in WorkspaceStore. They never put partial catalogs into WorkspaceStore or use a partial catalog for editor writes. Other feature pages retain their existing full loading/editing flow.

Two independent, read-only projection endpoints allow events to load or fail separately from progression summaries:

| Endpoint | Purpose |
| --- | --- |
| `POST /api/dashboard/summary` | Accessible game statistics, resume targets and compact feature summaries |
| `POST /api/dashboard/summary/:gameId` | The same projection scoped to one accessible game |
| `POST /api/dashboard/events` | Calendar events relevant to the current planning horizon |
| `POST /api/dashboard/events/:gameId` | Relevant events for one accessible game |

These use POST to accept device-local guest progress and reading positions without putting them in URLs. They do not save either payload. Authenticated requests always use the verified subject's ProgressRepository state; submitted state cannot override another account. Game and feature workspace permissions are applied on the server. Existing public catalog endpoints retain their established policy.

The browser receives aggregate story/achievement/collection/material counts and bounded summaries, not entire story, character, inventory or historical event catalogs. Middleware processes game snapshots with at most four concurrent game reads; one failed game does not suppress other games. Event windows include a small timezone margin and are interpreted by the same browser date helpers as the calendar. Optional version lookup failures do not hide progression summaries.

The projection endpoint is not an invalidatable persisted cache. No schema migration, new collection, record deletion or completion-key change is required. At substantially larger scale, MongoDB field projections/server aggregation or an invalidatable server cache can further reduce middleware work; browsers already avoid full catalog transfers.

<a id="reference-docs-dashboard-redesign-md--calendar-and-completion-integration"></a>
#### Calendar and completion integration

`event-planning.ts` is shared by the calendar and dashboard. It supplies the same 30-day horizon, manual pins, daily capacity, balance algorithm and saved-plan signature. Completion is excluded from the signature, preserving row placement after checking a task. The signature includes the calendar date policy so obsolete reset-day assignments are invalidated once; manual pins and settings are preserved.

Today's Tasks follows the corresponding global or game calendar's balance preference. When balanced, it shows only assignments to today; otherwise it uses the existing calendar availability rule for Today. Other calendar browsing filters do not silently remove dashboard tasks. Completed tasks remain visible and muted. View Schedule opens the existing list/Today calendar view. Ending Soon uses actual expiry, excludes completed/expired/upcoming events, defaults to three days, and is limited to five; `deadlineDays` is a configurable dashboard input.

Completion uses AccountProgressClient with its existing conflict handling, or GuestProgressStorage for guests. It updates the same canonical event and required-objective keys as the calendar, with local error display and no database-status/saving-message flashing. Navigating back loads current feature state. Dashboard projections refresh after writes, explicit retry and dashboard/account scope changes. Returning focus to the browser tab does not fetch or replace widgets. Cross-tab calendar-setting changes update scheduling selectors without reloading data. Superseded reads are canceled and responses from old scopes are discarded.

<a id="reference-docs-dashboard-redesign-md--existing-planner-limitations"></a>
#### Existing planner limitations

Legacy planner definitions are shared catalog records. They are not automatically counted as a user's personal plans. Dashboard goals include owned characters with saved targets and legacy plan definitions with an explicit saved personal target. Character goal percentages use the same configured progression-track calculation as character details. No personal-plan persistence system is invented by this redesign.

Global Create Plan therefore opens Game Library to choose a game; game-level Manage Goals opens the existing planner or character collection. Detailed materials remain game-specific. Resource links are existing shared character guides, not fabricated game links.

<a id="reference-docs-dashboard-redesign-md--presentation-and-verification"></a>
#### Presentation and verification

Both contexts share section and progress components and a single scoped page/data adapter, rather than duplicate global/game widget implementations. Neutral theme surfaces, restrained accents, independent column heights, compact rows and lazy-loaded artwork match existing dialogs/pages. The desktop layout (at least 1100px wide and 700px tall) fits the available viewport: the welcome/statistics bars are compact, four short Continue Playing cards share one row, and long task lists or widget columns scroll internally. Smaller windows and mobile keep natural page scrolling so content stays accessible. Container queries still adapt the natural-flow layout to narrower content widths. Broken banner images are hidden rather than leaving a broken-image strip.

Coverage includes weighted progress/N/A, pins/recent ordering, feature visibility, game scope, actual deadlines, stable balanced completion, local failures, canonical guest/account writes, API account isolation, and permanent activity separation. Browser integration checks existing feature routes, no full catalog request from dashboards, bounded game cards, mobile overflow, and account completion restoration. Screenshots are generated in ignored `tmp/e2e-artifacts/dashboard-*.png`.

No dashboard customization editor, fabricated activity history, new scheduler, or second set of feature flags is introduced.

<a id="reference-docs-dashboard-redesign-md--progression-recency-metadata"></a>
#### Progression recency metadata

`ProgressSnapshot.gameUpdatedAt` stores an optional per-game timestamp map alongside account state. ProgressRepository updates it atomically with successful revision-checked progress saves, using the server clock; no-op saves and untouched default projections do not update recency. The map is isolated by the existing account document ID. Clients cannot submit account timestamps through progress updates. GuestProgressStorage records the same metadata in the existing device-local progress envelope. Dashboard summary requests accept guest timestamps only for guest projections; authenticated summaries always read the authenticated account's map.

Existing progress records and IDs are unchanged. Historical update times cannot be reconstructed, so there is no invented backfill. A game receives an authoritative recency timestamp on its next progress change.

<a id="reference-docs-dashboard-redesign-md--task-group-presentation"></a>
#### Task group presentation

Today's Tasks uses distinct game title bars with icons, completed/total counts and the standard chevron. Each group expands or collapses independently with a short animation and reduced-motion support. Collapsed content is inert for keyboard navigation. Rows and their completion state remain mounted while collapsed; toggling presentation does not write progress. In a game dashboard the redundant game header is omitted.

Lower panels use consistent group/row spacing and only grow to their content height; longer content remains constrained by the desktop layout. Continue Playing reserves consistent artwork space, including missing or failed banners, and aligns its action links along the bottom of each card.

Dashboard statistics, panels and banner artwork show accessible loading spinners while their data or images load. Content fades into place without replacing existing panel contents; unavailable artwork settles to the reserved neutral background. Reduced-motion preferences disable these transitions. Continue Playing uses slightly taller desktop banners and compact, right-aligned Continue Story links. The empty Plans & Farming panel places its message and action on one responsive row.

<a id="reference-docs-dashboard-redesign-md--game-specific-dashboard"></a>
#### Game-specific dashboard

`components/game-dashboard` owns the game presentation, while the existing dashboard page owns scope, calendar assignments and data loading. Both use the same `DashboardData` instance and shared section/progress/artwork/task components. The global layout remains separate; no additional endpoint, collection, dependency or migration is required.

The compact banner header integrates current version metadata and links to the patch matching its version number when configured. If no matching patch exists, version text remains unlinked. Editors receive the compact configuration control. Content-backed story and achievement statistics are hidden when no definitions exist, and all statistics obey feature visibility. Story resume uses the canonical saved location or next incomplete item, with distinct start/resume/review states.

Game widgets use independent 55/45 desktop stacks with internal scrolling and a single column on mobile. Today's Tasks uses existing date/balance/manual assignments, with incomplete tasks first and a closed completed group that supports reversing completion. Active Events shows at most five timed events ordered by deadline, omits daily/weekly/monthly/permanent entries and today's assigned task IDs, and offers upcoming and completed views. These exclusions affect presentation only, not aggregate timed event counts or underlying records.

Characters use configured headshots before existing icons, prioritize active goals, and link directly to the existing details query parameter. There is currently no per-character visit history in the application; characters without goals use stable name ordering rather than fabricated recency. A maximum of six are shown. Plans, inventory and farming share one panel while retaining separate feature routes and permissions. Material counts use the existing aggregate inventory requirement calculation, exclude unneeded materials and do not reuse the same owned quantity independently for each plan. Recipe/configuration issues remain visible rather than implying that missing cost definitions mean no requirements.

Permanent activities derive from existing Story Guide objectives, with four incomplete activities ordered by started progress and a collapsible completed group. They exclude event references and reset-clock records. Achievement categories prioritize partial progress, capped at three; resources reuse explicitly configured guide URLs and remain hidden when absent. Loading, request failure, empty and completed states remain distinct. Game changes filter every projection by ID and abort previous requests through the existing adapter.

Validation covers version/header integration, scope and permissions, empty-feature combinations, task reversal, timed-event deduplication, active/upcoming sorting, permanent objective priority, aggregate shared materials and configured character images. Browser integration checks desktop height, mobile overflow, task completion reversal and continued global dashboard operation.


<a id="reference-docs-event-tracking-md"></a>
### Reference: docs/event-tracking.md

Imported 2026-11-29. Stored reference SHA-256: `7fd6e04e0f5564086779fac4a9c5cc241f766f7c2ff26815b4fe10c2064a553c`.

<a id="reference-docs-event-tracking-md--event-tracking"></a>
### Event tracking

Open **Events** within a game. The tracker reads the existing game catalog, including parser-produced records in the database's `events` array.

The global **Events Calendar** at `/events` combines enabled games and supports game, category, status, and date-range filters. Calendar settings are remembered in localStorage per account, with separate preferences for the global calendar and each game's events page (`gg-event-view-v1:<account-id>:<game-id-or-global>`). These include list/calendar view, selected game and categories, event type, status, date range, search, completion visibility, balance mode, expanded filters and scheduling settings, summary selection, list-group collapse state, displayed month, and backlog sort order. Existing saved category preferences are retained as a fallback. Dialogs and unsaved date drafts are not reopened after refresh.

<a id="reference-docs-event-tracking-md--balance-events"></a>
#### Balance events

Enable **Balance events** to suggest one completion day for each remaining event instead of repeating it on every available calendar day. The planner uses the selected date range, or the next 30 local calendar days for **All dates**. Past days are excluded.

Each event counts as one task. Earliest-deadline scheduling finds the smallest feasible maximum number of tasks per day within that window, then moves flexible tasks away from crowded days without increasing that maximum. Set **Maximum tasks/day** to impose a limit, or leave it empty for automatic capacity. The planner targets seven days before the deadline when feasible without raising capacity, and falls back to the actual deadline when needed. It respects start dates and deadlines, including the full final day for date-only deadlines. It does not estimate play time or infer additional repeat cycles.

Daily counts show remaining planned tasks. Completing an event preserves the other suggested days. Use **Rebalance** to rebuild the plan around the remaining tasks. Changing filters, event dates, the account, or the current day also rebuilds it. Month navigation alone does not move assignments.

Events with expired or missing deadlines, invalid dates, or no available day in the window remain accessible in **Backlog**, with an explanation. Sort the drawer by deadline, game, or completion. It also provides access to completed unscheduled events when **Show completed** is enabled.

Use a date's button to open day details. Both day details and Backlog allow a manual date to be pinned or removed. Pins must respect availability, deadlines, the planning window, and the configured capacity. An undated event can be explicitly pinned without changing its source dates. Automatic rebalancing preserves pins and surfaces conflicts if a later limit or event-date change makes them incompatible.

Pins, daily capacity, and compact density are stored per account in this browser under `gg-event-schedule-v1:<account-id>` (or `guest`), separately from completion and calculated assignments. Balance mode is restored after refresh, and calculated suggestions are rebuilt from current events, progress, filters, and saved pins. Completed events are omitted when generating a new plan. Unchecking an event restores its incomplete status; use Rebalance to assign it if it has no existing suggested day. Objective-level scheduling remains a future enhancement.

<a id="reference-docs-event-tracking-md--views-and-tracking"></a>
#### Views and tracking

- **List** groups filtered events into **Active & Upcoming** (initially expanded), **Completed**, and **Ended / Archived** (initially collapsed). Completion takes precedence over availability. Active events sort by deadline, followed by upcoming events by start date and unknown-date events. Ended entries sort by most recently ended first. Completed entries use existing event dates as a fallback because progress has no completion timestamp. Empty groups are omitted. Group titles show filtered counts.
- Rows are shared across the list, backlog, and day details. They show completion, game accents, title, availability, and required-objective progress. Partial progress uses a mixed checkbox and a textual Partial label. Completed titles remain muted and struck through. Unknown dates show Unknown availability; redundant Limited-time text is omitted. Editor-only Edit/Delete actions are inside an overflow menu, with Escape and outside-click dismissal.
- **Calendar** shows a Monday-first month grid, month navigation, and a Today button. Multi-day events appear on every available day unless balancing is enabled. Chips use subtle game-color accents, completion checkboxes, deadline warnings, and detail tooltips. Compact density reduces cell spacing. Date buttons open day details; undated entries remain accessible in Backlog.
- Primary controls hold view, search, game, Filters, and Backlog. **Filters** contains ordinary event filters only. The **Tasks per day** summary opens separate scheduling settings for balancing, capacity, calendar density, and saved manual pins. Compact density is offered only in Calendar view.
- Four interactive summary cards show **Scheduled** (events with suggested assignments), **Unscheduled** (visible events without assignments), **Completed**, and **Tasks per day**. Scheduled opens assigned entries in the list, Unscheduled opens Backlog, Completed reveals and expands completed entries, and Tasks per day opens settings. **Show all events** clears a summary selection. Counts respect ordinary filters but do not depend on the summary selection. Scheduled and Unscheduled respect Show completed; Completed reports completed matches even while that group is hidden. Scheduled assignments and remaining incomplete tasks are counted separately. Availability dates alone do not count as suggested assignments.
- Backlog uses the same filters and can include dated entries without suggested assignments, including historical and completed entries. Default sorting prioritizes active deadlines, upcoming starts, unknown dates, then ended entries. Scheduling errors come from the existing scheduler; when balancing is off, guidance explains how to assign a day.
- Type filters, search, and **Show completed** apply to both views.
- Select an event's title to open its linked Story Guide page when one exists, otherwise its attached HTTP(S) URL. Completion controls are separate and do not navigate. Events without a valid URL remain visible.
- Completion uses existing per-account player progress, or `gg-player-v1` browser storage for guests. Linked guide placements share the event's canonical progress. Event completion toggles all required objectives, with confirmation for multi-objective actions, and leaves optional objectives untouched. Failed saves restore the prior state and display an error. It does not change a database event's shared completion flag.

Parser records retain their original shape. The API exposes their title, URL, icon, type, and dates through the shared catalog adapter, without copying them into editable event records when another catalog item is saved. Parser event IDs are deterministic and include the event period, keeping completion stable across reloads and fresh for a newly parsed period. The UI does not invent recurrence schedules or reset dates independently of the parser.

Date-only start and end values use local calendar days, from 00:00 on the first day until 23:59 on the last day. Server reset metadata does not shift these calendar-only task dates into another local day. Explicit timestamp values retain their time zone and exact deadline. Countdown labels refresh every minute. Editors can add custom events with a type, dates, and URL; existing custom records retain edit/delete controls in the list view. Parser event definitions remain managed by the parser. This policy is applied when reading dates, preserving stored records and completion IDs. Cached balanced plans include a date-policy version so older assignments are recalculated automatically without removing manual pins or other preferences.


<a id="reference-docs-game-library-md"></a>
### Reference: docs/game-library.md

Imported 2026-11-29. Stored reference SHA-256: `7d152cf62a2255055896b48536b07accff8a4c67d5f679de36365644c3ee6fa5`.

<a id="reference-docs-game-library-md--game-library-and-navigation"></a>
### Game Library and navigation

The library is the full game directory; the sidebar is immediate navigation. This replaces the old flat sidebar list without changing game IDs, image references, content or personal progress.

<a id="reference-docs-game-library-md--reused-and-replaced-code"></a>
#### Reused and replaced code

- Shared `GameRegistration`/`GameConfiguration`, `GAME_FEATURES`, workspace visibility checks, Auth0 authentication and all `/games/:game/:feature` routes remain authoritative.
- The existing three-tab Create/Edit Game dialog and standard image picker are reused.
- `GameLibraryPage` replaces the old dashboard-derived `GameCollectionPage`. `/games` remains a compatible library entry point, and `/library` is the canonical library URL.
- `GameCard` supplies grid/list presentation and accessible feature links. Feature icons and the game sidebar both use `GAME_FEATURES` and `canAccessFeature`.
- `GameNavigationPreferences` now owns account-scoped organization; `GameNavigation` owns feature-aware switching. `GameSwitcherControl` is deliberately lightweight so the root keyboard shortcut does not eagerly load workspace/catalog code.

<a id="reference-docs-game-library-md--views-and-behavior"></a>
#### Views and behavior

Use `/library`, `/library/favorites`, `/library/pinned`, `/library/recent`, `/library/collections/:id`, and `/library/manage`. Browser history and refresh preserve the selected view. Grid/list and sort settings persist with personal preferences. Search matches titles, abbreviations, fuzzy subsequences and any of a game’s genres. Types and sort controls use existing form styling.

Cards show a neutral banner fallback and abbreviation fallback when artwork is absent or fails to load. Feature links honor enabled features and editor visibility. Card actions open the existing editor, change personal pins/favorites, or assign a game to multiple collections. Shared management controls are absent for players; the server continues to enforce editor authorization.

Library rendering starts with 48 cards/rows and offers additional batches. The responsive grid supports small screens; list view uses the same filtering/sorting logic. No virtualization package is needed for the current catalog. Search and filters reset the visible batch where appropriate.

The sidebar starts with Workspace (Dashboard and Events Calendar), then Games (Find a game and Game Library with an accessible-game count). Global pages show collapsible Pinned Games and Recently Used sections. Pins are manually ordered, initially showing eight with Show More; recent history shows five unpinned games. Selected-game pages retain their feature navigation below the workspace/game links. Favorites, collection management and editor game management remain in the library instead of adding more sidebar sections. Drag pin/collection handles to reorder, or use Alt + Up/Down. Collections reference games; removing one does not delete any shared or personal game data. Collection dialogs retain drafts until Save and ask to discard only changed drafts.

Ctrl/Cmd + K opens one global quick switcher, including on non-workspace pages. Arrow keys select a result, Enter opens it, Escape dismisses it and focus returns to the trigger. Search is focused on open. Recent games precede pins without duplicates for an empty query. The shortcut does not open a second navigation dialog over an existing editor: finish or cancel editing first, protecting local drafts.

Switching retains the current feature when accessible, then tries the destination game's last accessible feature, then Overview. New feature URLs never inherit another game's story fragments or query parameters. Reselecting the current game keeps the complete current URL. Game accents continue to come from the existing workspace theme logic. History is recorded after navigation, not when editing shared settings.

<a id="reference-docs-game-library-md--persistence-and-api"></a>
#### Persistence and API

| Endpoint | Purpose |
| --- | --- |
| `GET /api/games/library` | Public lightweight shared metadata; no game content arrays, character rules or progress. The UI filters workspaces according to visibility. |
| `GET /api/me/game-library` | Authenticated user's personal library snapshot. |
| `PUT /api/me/game-library` | Atomic revision-checked replacement of the authenticated user's preferences, memberships and ordering. |

The middleware derives ownership from authenticated credentials, never from a request body. New records use MongoDB `_id = user subject` in `${DB_COLLECTION}_game_libraries`, separate from shared games and `${DB_COLLECTION}_player_progress`. Existing database documents need no destructive migration. No live production data rewrite is required.

The proposed many small PATCH endpoints are consolidated into one validated GET/PUT snapshot contract to make multi-collection membership and ordering atomic. Duplicate pin IDs, memberships and collection IDs are rejected. Referenced game IDs must exist. Conflicting revisions return 409, including racing initial writes. The UI serializes optimistic saves and rolls back failed changes to confirmed state with a visible Reload action. Account changes clear the in-memory snapshot, abort old requests and ignore stale responses. Storage events refresh other tabs; server revision checks prevent overwriting concurrent edits. Removed games are pruned from returned personal references.

Guests retain browser-local navigation preferences under `gg-game-library-v2:guest`. Signed-in data is persisted on the account and cached under a subject-scoped browser key. Existing `gg-game-navigation-v1` favorites/recent history migrate into the guest library; favorites do not become pins. The old key remains intact. Because the legacy key has no owner, signed-in users explicitly choose **Import Browser Favorites** to associate it with their account. This avoids silently sharing another user's preferences on a shared browser.

Shared game configuration uses one required `genres: string[]` field (empty for unclassified games), plus optional `createdAt` and `updatedAt`. Search aliases are removed. Stored singular `genre` values are merged into the array on reads and during the backed-up `game-genres-v1` startup cleanup; retired `genre` and `searchAliases` fields are removed from canonical configurations. Creation stamps `createdAt`; subsequent edits preserve it and update `updatedAt`. Recently Added falls back to name order for legacy records without a documented creation date; no historical dates are invented.

<a id="reference-docs-game-library-md--compatibility-decisions"></a>
#### Compatibility decisions

- All current game feature URLs and API responsibilities are retained. The library does not rename `story`, `plans` or `dashboard` routes.
- Shared deletion remains non-destructive: the context action **Restrict to Editors** requires confirmation and preserves the game. Permanent deletion and cascading removal are intentionally not introduced as navigation functionality.
- Library browsing initializes only the lightweight metadata transport. Existing global dashboards and feature workspaces retain their established full-catalog snapshot transport while those domain stores are refactored separately. This keeps existing progress, migration and editing behavior intact.
- Collections support the existing compact icon picker, including symbol/URL/library selection. Uploading a new shared image still requires an editor; personal collection ownership does not grant shared upload permissions.

<a id="reference-docs-game-library-md--validation"></a>
#### Validation

Middleware tests cover ownership, authentication, reference validation, stale/racing revisions, search and feature fallback. Frontend tests cover a 300-game catalog, shared grid/list filters, route-driven collection/favorite views, personal pin ordering, disabled features, save rollback and account switching. Browser integration exercises lightweight loading, persistent favorites/pins/membership, account isolation, keyboard switching, mobile layout and existing shared game editing.

Run `npm test`, `npm run ui:build`, `npm run lint:ci`, and `npm run ui:e2e` with its isolated database prerequisite. The browser harness drops its temporary database, including personal library collections, during cleanup.

Verified November 26, 2026: tooling (1), middleware (117), Angular (409) and parser (227) tests pass. Production build and full isolated browser integration pass, including mobile overlay bounds, shared game editing and expired-session recovery. ESLint reports no errors; existing non-blocking warning cleanup remains separate. The initial production bundle is approximately 615 kB, within the existing budget.

<a id="reference-docs-game-library-md--acceptance-coverage"></a>
#### Acceptance coverage

| Guide criteria | Implementation / verification |
| --- | --- |
| GL-01–03 | Compact context sidebar, lightweight library metadata, shared grid/list filtering and sorting; 300-game rendering test. |
| GL-04–09 | Independent favorites and pins, manual pin/collection ordering, automatic recent history, multi-collection membership, non-destructive collection deletion; persistence and account-isolation tests. |
| GL-10–12 | Global Ctrl/Cmd+K, name/abbreviation/genre/fuzzy matching, dialog-scoped keyboard handling and focus restoration; repeated-open keyboard regression test and mobile browser check. |
| GL-13–14 | Existing feature permissions/registry and workspace theme service drive navigation and accents; retain current accessible feature, otherwise remembered feature or Overview. |
| GL-15–18 | Account persistence with revision checks, editor-only shared mutations, unchanged identifiers/content, lazy artwork and missing-image fallbacks. |
| GL-19–22 | Bounded initial card rendering, existing feature routes retained, regression suite covering current workspaces, authenticated personal API unable to modify shared definitions. |

Deployment requires the updated middleware and frontend together. Restarting the middleware makes the new endpoints available; personal library documents are created on first authenticated save. Creation/update timestamps are written when games are edited. The startup genre cleanup backs up and updates only configurations with retired fields or a missing genres array; content and progress are untouched.


<a id="reference-docs-game-management-md"></a>
### Reference: docs/game-management.md

Imported 2026-11-29. Stored reference SHA-256: `1a8968fa2a6591338187bba7db5c60f3ab30f92269d4e403c56016ff9d83cc8b`.

<a id="reference-docs-game-management-md--shared-game-management"></a>
### Shared game management

Editors use **Add Game** or **Manage Games** in the [Game Library](01-application-refactoring.md#reference-docs-game-library-md), a game card's **Edit Game** action, or **Game Configuration** in the selected-game sidebar. All entry points reuse the same dialog. The API independently requires editor authorization for creation, configuration updates and the management registry.

The Overview tab contains title, comma-separated genres, description, highlight color and icon/banner pickers. Genres are stored as one array; an empty array means unclassified. The Features tab lists modules alphabetically in full-width rows with a checkbox, icon, description and Public/Editors only selector. Visibility controls remain visible but disabled for unused features. The Advanced tab contains the immutable game ID, short name and game visibility. Missing feature keys mean the game does not use that module. Disabling a module preserves its content and personal progress. The dialog keeps its height when switching tabs; arrow keys, Home and End move between tabs without resetting drafts.

The editor has a fixed height of 90% of the viewport across all tabs. Its fields scroll independently while the header, tabs and bottom Save/Cancel actions remain visible.

Artwork selections preview in the editor. New uploads remain local until Save; creation precedes upload so images have a valid game owner. If an upload fails, the dialog retains the created game and draft for retry instead of creating a duplicate. An uploaded library asset remains if a later configuration save fails.

Validation checks required text, length limits, safe image URLs, unique/reserved IDs, supported feature keys, matching feature IDs, public/editor visibility and opaque highlight colors. Fields show errors and a focusable summary. Configuration revision conflicts return 409 without overwriting another editor's changes.

<a id="reference-docs-game-management-md--game-document-and-configuration"></a>
#### Game document and configuration

The shared contract is `GameDocument` in `projects/lib/types/games.type.ts`:

```text
gameId
version
gameConfiguration
  name, short, subtitle, description, genres: string[]
  icon, banner, color
  features: { story?: { feature: "story", visibility: "public" | "editors" }, ... }
  revision, visibility
content
  achievements?, characters?, events?, inventory?, plans?, story?, teams?
```

The content array element types intentionally remain `unknown` pending the separate domain-type refactor. Existing nested achievements/story payloads remain intact. Character rules stay in their existing storage field for now; personal progress remains in the separate account collection or guest localStorage.

`GameRegistration`, defined alongside the other game contracts in `games.type.ts`, pairs configuration with `gameId` for registry/editor responses and save requests. It is a projection, not a second stored configuration. `GameSnapshot` remains the API's catalog projection during this transition and retains its own `id` field. The middleware adds MongoDB `_id`, `_schemaVersion: 3` and catalog `_revision`; configuration has its own independent `revision`. Legacy `name` and `_gameId` lookup fields remain for parser/image compatibility. Game-title edits do not change identity, image folders or account keys.

<a id="reference-docs-game-management-md--workspace-visibility-and-public-global-data"></a>
#### Workspace visibility and public global data

- A public game dashboard is accessible to guests and signed-in players.
- An editor-only game requires an editor account, even if its feature configuration says Public.
- An editor-only feature requires an editor account within an otherwise public game.
- A missing feature is unavailable even to editors through normal workspace navigation.
- Sidebars and the game collection omit inaccessible games/features. Direct URLs are checked before a workspace mounts; access changes also hide an already-mounted feature and redirect.
- Shared catalogs, parsed data and image assets remain public, including data from restricted workspaces. Visibility is a workspace access rule, not confidentiality for shared definitions. Global calendars can continue using shared data from every game.
- Personal account data and all shared-data writes keep their existing authentication/authorization requirements.

There is no new game archive state or archive/restore editor action. Change visibility to Editors only to withdraw a workspace from public navigation. This does not remove its public shared data. The old DELETE endpoint is retained as a compatibility operation that changes visibility to Editors only.

<a id="reference-docs-game-management-md--existing-database-upgrade"></a>
#### Existing database upgrade

On middleware startup, `GameRepository.initialize()` first performs existing compatibility migrations, then converts pre-v3 documents:

1. Determine the stable game ID, including known parser-only game identities.
2. Save the complete pre-v3 document in `<DB_COLLECTION>_schema_v1_backup`, identified by `migration: "game-configuration-v3"` and `originalId`. Its `original` field contains the backed-up document. Earlier schema backups are retained separately in that collection.
3. Convert `_gameOverview` into `gameConfiguration`, convert existing `gameType`/`genre` values to the `genres` array, and convert the feature array into a keyed map with public visibility.
4. Move existing game arrays into `content`, retaining row IDs, ordering, unknown payload fields and relationships. Only after the backup succeeds are the superseded top-level arrays and `_gameOverview` removed.
5. Map an old archived game to editor-only visibility; retain all its records and account progress.
6. Mark schema version 3 and preserve catalog/configuration revisions. Guarded writes reject concurrent changes; subsequent startups skip completed conversions.

Existing v3 configurations also receive an idempotent genre cleanup on startup. The complete original document is backed up with `migration: "game-genres-v1"` before the configuration is updated. Singular `genre` values are merged into `genres`, exact duplicates are removed, and retired `searchAliases` fields are removed. Content, identifiers and revisions remain unchanged. Reads adapt older configurations too; write requests accept only the new shape.

Malformed configurations/content cause conversion to fail instead of silently replacing them with empty data. Take a complete database and uploaded-assets backup before upgrading production; the startup copy supplements it. Validation uses disposable test databases, not the configured application database.

Parser event append/cleanup supports nested `content.events` and legacy arrays. Version updates remain at the root. The maintained character/event/main-quest migration commands also select the appropriate old/new content paths.

<a id="reference-docs-game-management-md--api"></a>
#### API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/games` | Public shared game snapshots, including restricted-workspace definitions |
| GET | `/api/games/:id` | Public shared catalog projection |
| GET | `/api/games/:id/parsed` | Public parsed/shared document projection |
| GET | `/api/games/:id/workspace?feature=story` | Workspace access check; defaults to dashboard; unavailable feature 404, unauthenticated restriction 401, non-editor restriction 403 |
| GET | `/api/games/registry` | Editor-only configuration registry |
| POST | `/api/games` | Editor-only creation with a validated registration |
| PUT | `/api/games/:id/overview` | Editor-only configuration update with current configuration revision |
| DELETE | `/api/games/:id` | Legacy compatibility: set visibility to Editors only; body contains current configuration revision |

Creating a game does not automatically implement a parser for it. See the [application type checklist](01-application-refactoring.md#reference-docs-application-type-checklist-md) for completed game contract definitions and the types retained for later cleanup.


<a id="reference-docs-genshin-story-broken-images-2026-11-21-csv"></a>
### Reference: docs/genshin-story-broken-images-2026-11-21.csv

Imported 2026-11-29. Stored reference SHA-256: `8c44ce4ea36bba57a031fb57f626832de86ca96f2cee8266ab333dcb7055b09b`.

Historical/evidence dataset; this is not the current Todoist import. A byte-preserving copy is available at [reference-data/genshin-story-broken-images-2026-11-21.csv](reference-data/genshin-story-broken-images-2026-11-21.csv).

```csv
﻿"Status","Regions","Affected titles","Stored fields","Broken image URL","Existing file with same asset ID"
"File missing; no same-ID replacement found","Liyue","A New Star Approaches","story.3.category.content.subsections.69.patchOverview.imageUrl","/api/games/genshin/images/a-new-star-approaches-e5a735e6-5a16-432d-9701-6ce4953386de.webp",""
"File missing; no same-ID replacement found","Liyue","A New Star Approaches","story.3.category.content.subsections.38.mainStory.imageUrl","/api/games/genshin/images/a-new-star-approaches-quest-19a0f950-47ad-4345-9dd1-6c4a46797e53.webp",""
"Renamed file found","Liyue","Albedo","characters.12.icon","/api/games/genshin/images/albedo-a81f97ad-cb85-4474-ab41-48bff4123ddb.webp","/api/games/genshin/images/albedo-character-icon-a81f97ad-cb85-4474-ab41-48bff4123ddb.webp"
"Renamed file found","Snezhnaya","Alyosha","characters.7.icon","/api/games/genshin/images/alyosha-1138e849-01ff-46f0-ae18-1741406e9b02.webp","/api/games/genshin/images/alyosha-character-icon-1138e849-01ff-46f0-ae18-1741406e9b02.webp"
"Renamed file found","Mondstadt","Amber","characters.2.icon","/api/games/genshin/images/amber-523469fc-351e-48eb-bf87-2436fabfe73e.webp","/api/games/genshin/images/amber-character-icon-523469fc-351e-48eb-bf87-2436fabfe73e.webp"
"Renamed file found","Liyue | Snezhnaya","Venti | Jean | Vesna","characters.21.characterInformation.damageTypeIcon | characters.10.characterInformation.damageTypeIcon | characters.0.characterInformation.damageTypeIcon","/api/games/genshin/images/anemo-e4ef8f84-80f5-4831-b21d-b81c40961bea.webp","/api/games/genshin/images/element-anemo-e4ef8f84-80f5-4831-b21d-b81c40961bea.webp"
"File missing; no same-ID replacement found","Liyue","Beyond This World's Stars","story.3.category.content.subsections.7.sideStories.imageUrl","/api/games/genshin/images/beyond-this-worlds-stars-b38c2961-cddc-4f82-85cd-589257293dc5.webp",""
"Renamed file found","Liyue | Mondstadt | Snezhnaya","Rosaria | Qiqi | Diona | Kaeya | Odette","characters.26.characterInformation.damageTypeIcon | characters.25.characterInformation.damageTypeIcon | characters.14.characterInformation.damageTypeIcon | characters.3.characterInformation.damageTypeIcon | characters.8.characterInformation.damageTypeIcon","/api/games/genshin/images/cryo-04de537f-6ad1-4e0b-98e6-c5d548941cd7.webp","/api/games/genshin/images/element-cryo-04de537f-6ad1-4e0b-98e6-c5d548941cd7.webp"
"File missing; no same-ID replacement found","Mondstadt","Darknight Hero's Alibi","story.5.category.content.subsections.31.sideStories.imageUrl","/api/games/genshin/images/darknight-heros-alibi-e2c47a4c-e3da-43fc-9258-b9afd7a8b973.webp",""
"Renamed file found","Mondstadt","Diluc","characters.20.icon","/api/games/genshin/images/diluc-ea274376-ee3b-4af6-a58e-a58602356965.webp","/api/games/genshin/images/diluc-character-icon-ea274376-ee3b-4af6-a58e-a58602356965.webp"
"Renamed file found","Liyue","Diona","characters.14.icon","/api/games/genshin/images/diona-460e838b-2714-4954-b66b-625bf1335a53.webp","/api/games/genshin/images/diona-character-icon-460e838b-2714-4954-b66b-625bf1335a53.webp"
"Renamed file found","Liyue | Mondstadt | Snezhnaya","Fischl | Keqing | Lisa | Razor | Valeriy | Alyosha | Mitya","characters.23.characterInformation.damageTypeIcon | characters.24.characterInformation.damageTypeIcon | characters.15.characterInformation.damageTypeIcon | characters.22.characterInformation.damageTypeIcon | characters.27.characterInformation.damageTypeIcon | characters.7.characterInformation.damageTypeIcon | characters.28.characterInformation.damageTypeIcon","/api/games/genshin/images/electro-f4f152af-5823-41d2-97df-80d9a80689c5.webp","/api/games/genshin/images/element-electro-f4f152af-5823-41d2-97df-80d9a80689c5.webp"
"Renamed file found","Liyue","Fischl","characters.23.icon","/api/games/genshin/images/fischl-4fc8291c-55be-41b9-846b-ca585841b26b.webp","/api/games/genshin/images/fischl-character-icon-4fc8291c-55be-41b9-846b-ca585841b26b.webp"
"File missing; no same-ID replacement found","Liyue","Genius Invokation TCG","events.39.eventStory.imageUrl","/api/games/genshin/images/genius-invokation-tcg-e82c0315-dc92-474d-91df-13b7ea2aed55.webp",""
"Renamed file found","Liyue","Noelle | Albedo","characters.17.characterInformation.damageTypeIcon | characters.12.characterInformation.damageTypeIcon","/api/games/genshin/images/geo-868500f3-88a1-45d0-95cf-f522be7258f4.webp","/api/games/genshin/images/element-geo-868500f3-88a1-45d0-95cf-f522be7258f4.webp"
"Renamed file found","Liyue","Mona | Xingqiu","characters.19.characterInformation.damageTypeIcon | characters.18.characterInformation.damageTypeIcon","/api/games/genshin/images/hydro-73597609-beca-47e7-b9d3-4e83a8a8742e.webp","/api/games/genshin/images/element-hydro-73597609-beca-47e7-b9d3-4e83a8a8742e.webp"
"File missing; no same-ID replacement found","Liyue","Imaginarium Theater","events.42.eventStory.imageUrl","/api/games/genshin/images/imaginarium-theater-208fcdb2-13c1-453c-b590-7dd0e6b0f7df.webp",""
"Renamed file found","Liyue","Jean","characters.10.icon","/api/games/genshin/images/jean-81eeab3a-db5c-4c64-bca0-03a8f8f9aa0a.webp","/api/games/genshin/images/jean-character-icon-81eeab3a-db5c-4c64-bca0-03a8f8f9aa0a.webp"
"Renamed file found","Liyue","Keqing","characters.24.icon","/api/games/genshin/images/keqing-dbbe20bc-944a-444b-b843-3680a120b535.webp","/api/games/genshin/images/keqing-character-icon-dbbe20bc-944a-444b-b843-3680a120b535.webp"
"Renamed file found","Liyue","Klee","characters.4.icon","/api/games/genshin/images/klee-4c994c7b-bd6d-42cd-a7c2-2ea5c2c974fd.webp","/api/games/genshin/images/klee-character-icon-4c994c7b-bd6d-42cd-a7c2-2ea5c2c974fd.webp"
"Renamed file found","Mondstadt","Kaeya | Amber","characters.3.characterInformation.factionIcon | characters.2.characterInformation.factionIcon","/api/games/genshin/images/knights-of-favonius-5063edfc-828e-40f0-a0e7-7008f948ed70.webp","/api/games/genshin/images/knights-of-favonius-icon-5063edfc-828e-40f0-a0e7-7008f948ed70.webp"
"Renamed file found","Mondstadt","Lisa","characters.15.icon","/api/games/genshin/images/lisa-45d51342-013c-4d7f-8347-9ab39c29af6a.webp","/api/games/genshin/images/lisa-character-icon-45d51342-013c-4d7f-8347-9ab39c29af6a.webp"
"File missing; no same-ID replacement found","Mondstadt","Miliastra Wonderland","events.37.eventStory.imageUrl","/api/games/genshin/images/miliastra-wonderland-9ccce52f-5d66-4888-bdca-70cbe2a6a75d.webp",""
"Renamed file found","Snezhnaya","Mitya","characters.28.icon","/api/games/genshin/images/mitya-df40a13a-263e-4128-8690-5f13255a02cb.webp","/api/games/genshin/images/mitya-character-icon-df40a13a-263e-4128-8690-5f13255a02cb.webp"
"Renamed file found","Liyue","Mona","characters.19.icon","/api/games/genshin/images/mona-ca420944-92d9-43c3-8a24-4089627557ad.webp","/api/games/genshin/images/mona-character-icon-ca420944-92d9-43c3-8a24-4089627557ad.webp"
"Renamed file found","Liyue","Noelle","characters.17.icon","/api/games/genshin/images/noelle-33ec3da9-d085-48b1-8cbe-26399ca17076.webp","/api/games/genshin/images/noelle-character-icon-33ec3da9-d085-48b1-8cbe-26399ca17076.webp"
"Renamed file found","Snezhnaya","Odette","characters.8.icon","/api/games/genshin/images/odette-4bd7d700-438c-455a-a0ea-1c0f45fb500d.webp","/api/games/genshin/images/odette-character-icon-4bd7d700-438c-455a-a0ea-1c0f45fb500d.webp"
"Renamed file found","Liyue | Mondstadt","Yanfei | Klee | Xiangling | Diluc | Amber","characters.11.characterInformation.damageTypeIcon | characters.4.characterInformation.damageTypeIcon | characters.16.characterInformation.damageTypeIcon | characters.20.characterInformation.damageTypeIcon | characters.2.characterInformation.damageTypeIcon","/api/games/genshin/images/pyro-2c11c7df-143b-4ad9-89d1-cf9f19fce8da.webp","/api/games/genshin/images/element-pyro-2c11c7df-143b-4ad9-89d1-cf9f19fce8da.webp"
"Renamed file found","Liyue","Qiqi","characters.25.icon","/api/games/genshin/images/qiqi-9898fb36-c9e4-4f4b-9fc3-72798d9b7888.webp","/api/games/genshin/images/qiqi-character-icon-9898fb36-c9e4-4f4b-9fc3-72798d9b7888.webp"
"Renamed file found","Mondstadt","Razor","characters.22.icon","/api/games/genshin/images/razor-39a74061-4df8-4a93-b84d-1f06a27870e5.webp","/api/games/genshin/images/razor-character-icon-39a74061-4df8-4a93-b84d-1f06a27870e5.webp"
"Renamed file found","Liyue","Rosaria","characters.26.icon","/api/games/genshin/images/rosaria-6f1fef17-8a92-4eb4-b35a-2ce2a59b6137.webp","/api/games/genshin/images/rosaria-character-icon-6f1fef17-8a92-4eb4-b35a-2ce2a59b6137.webp"
"File missing; no same-ID replacement found","Liyue","Serenitea Pot","events.30.eventStory.imageUrl","/api/games/genshin/images/serenitea-pot-32f22fe6-afb5-4d29-8e26-4ffca9567b06.webp",""
"File missing; no same-ID replacement found","Liyue","Should You Be Trapped in a Windless Land","story.3.category.content.subsections.24.sideStories.imageUrl","/api/games/genshin/images/should-you-be-trapped-in-a-windless-land-a7fa6c94-1581-417f-ab97-a30963ef1535.webp",""
"File missing; no same-ID replacement found","Mondstadt","Song of the Dragon and Freedom","story.5.category.content.subsections.32.mainStory.imageUrl","/api/games/genshin/images/song-of-dragon-and-freedom-0b9e72f8-77fa-4ab9-b1ce-d189d76f8d70.webp",""
"File missing; no same-ID replacement found","Mondstadt","Spiral Abyss","events.41.eventStory.imageUrl","/api/games/genshin/images/spiral-abyss-355ec544-f2d7-4a2f-b3fb-cb44bd24120d.webp",""
"File missing; no same-ID replacement found","Snezhnaya","Swords and Secrets","story.7.category.content.subsections.5.sideStories.imageUrl","/api/games/genshin/images/swords-and-secrets-d30c6531-32c9-4855-8b3f-a69fe67399af.webp",""
"File missing; no same-ID replacement found","Liyue","The Cat and the Cocktail","story.3.category.content.subsections.34.sideStories.imageUrl","/api/games/genshin/images/the-cat-and-the-cocktail-7d701ff7-a0db-4343-bb29-1c281f209d3e.webp",""
"File missing; no same-ID replacement found","Liyue","The Chalk Prince and the Dragon","events.32.eventStory.imageUrl","/api/games/genshin/images/the-chalk-prince-and-the-dragon-69787fc8-a64f-49b7-a22d-d27554f34cc5.webp",""
"File missing; no same-ID replacement found","Mondstadt","The Meaning of Lupical","story.5.category.content.subsections.9.sideStories.imageUrl","/api/games/genshin/images/the-meaning-of-lupical-9365be0f-6260-484f-8c2b-8f5f9b4675c5.webp",""
"File missing; no same-ID replacement found","Liyue","Traveler Observation Report","story.3.category.content.subsections.45.sideStories.imageUrl","/api/games/genshin/images/traveler-observation-report-1229b32f-fc80-458e-9cbb-9f989afd280f.png",""
"File missing; no same-ID replacement found","Mondstadt","Troublesome Work","story.5.category.content.subsections.23.sideStories.imageUrl","/api/games/genshin/images/troublesome-work-494aa99f-142d-40b7-b05e-6218ab0081c7.webp",""
"File missing; no same-ID replacement found","Liyue","Unreconciled Stars","events.34.eventStory.imageUrl","/api/games/genshin/images/unreconciled-stars-3d5a8d83-4be2-4417-9384-e4b1891e2c4c.webp",""
"Renamed file found","Snezhnaya","Valeriy","characters.27.characterInformation.imageUrl | characters.27.icon","/api/games/genshin/images/valeriy-65afbcbc-2c65-4199-90d1-d8ce8b37a402.webp","/api/games/genshin/images/valeriy-character-icon-65afbcbc-2c65-4199-90d1-d8ce8b37a402.webp"
"Renamed file found","Liyue","Venti","characters.21.characterInformation.imageUrl | characters.21.icon","/api/games/genshin/images/venti-73dc1329-4232-40cc-a93a-cd7ee46f7325.webp","/api/games/genshin/images/venti-character-icon-73dc1329-4232-40cc-a93a-cd7ee46f7325.webp"
"Renamed file found","Snezhnaya","Vesna","characters.0.icon","/api/games/genshin/images/vesna-1ba5d71a-d376-4c3f-80f1-be080f5d95a9.webp","/api/games/genshin/images/vesna-character-icon-1ba5d71a-d376-4c3f-80f1-be080f5d95a9.webp"
"File missing; no same-ID replacement found","Snezhnaya","Vesna","characters.0.characterDefinition.banner","/api/games/genshin/images/vesna-banner-7a4fe823-bbb9-4f96-819b-fe1d4f52611f.webp",""
"Renamed file found","Snezhnaya","Vodyanitsa","characters.9.characterInformation.imageUrl | characters.9.icon","/api/games/genshin/images/vodyanitsa-22f125bc-0a31-4e9c-9480-3ff8cfd4da15.webp","/api/games/genshin/images/vodyanitsa-character-icon-22f125bc-0a31-4e9c-9480-3ff8cfd4da15.webp"
"File missing; no same-ID replacement found","Mondstadt","Welcome to Teyvat","story.5.category.content.subsections.19.patchOverview.imageUrl","/api/games/genshin/images/welcome-to-teyvat-b48822b5-cef1-4384-bcbc-fc560ebf86eb.webp",""
"File missing; no same-ID replacement found","Mondstadt","Wind, Courage and Wings","story.5.category.content.subsections.30.sideStories.imageUrl | story.5.category.content.subsections.30.mainStory.imageUrl","/api/games/genshin/images/wind-courage-wings-48dc31f7-9e34-43c7-ae4e-af473bc84015.jpg",""
"File missing; no same-ID replacement found","Liyue","Wishful Drops","events.33.eventStory.imageUrl","/api/games/genshin/images/wishful-drops-8f5fea7d-6a3b-40b8-b4f9-80078c228820.webp",""
"Renamed file found","Mondstadt","Xiangling","characters.16.characterInformation.imageUrl | characters.16.icon","/api/games/genshin/images/xiangling-94a4e15a-b330-4a5d-8176-fa9dd9d3d4d6.webp","/api/games/genshin/images/xiangling-character-icon-94a4e15a-b330-4a5d-8176-fa9dd9d3d4d6.webp"
"Renamed file found","Liyue","Xingqiu","characters.18.characterInformation.imageUrl | characters.18.icon","/api/games/genshin/images/xingqiu-b19c6305-6deb-4449-870f-1ae0d31e671e.webp","/api/games/genshin/images/xingqiu-character-icon-b19c6305-6deb-4449-870f-1ae0d31e671e.webp"
"Renamed file found","Liyue","Yanfei","characters.11.characterInformation.imageUrl | characters.11.icon","/api/games/genshin/images/yanfei-70f8cf70-f159-457b-9cc8-2fd45d6ca7c0.webp","/api/games/genshin/images/yanfei-character-icon-70f8cf70-f159-457b-9cc8-2fd45d6ca7c0.webp"

```

<a id="reference-docs-image-library-md"></a>
### Reference: docs/image-library.md

Imported 2026-11-29. Stored reference SHA-256: `80aac8c3d3de9a28470d8120538c55c27e2d90be80cd5c469026aaf9251aaa7f`.

<a id="reference-docs-image-library-md--shared-image-library-browser"></a>
### Shared image library browser

Every `gg-image-selector` uses the same image browser. Browse Library opens existing images for the current game; upload controls remain in the parent picker. Selecting or previewing an image never saves the parent entity or edits library metadata. Cancel preserves its original reference and attribution.

Full-size pickers show the selected image name beneath the preview by default. Navigation group banners opt into separate translucent image-name and metadata overlays and a guidance bar. Compact icon buttons retain their small selector/popover layout and visible size recommendations.

<a id="reference-docs-image-library-md--browsing-and-selection"></a>
#### Browsing and selection

- The fixed header describes the image selector and its recommended dimensions. Search and sort share a toolbar; category tabs replace the old image-type dropdown.
- Search matches names, filenames and stored metadata, including descriptions and tags containing character/region names. Input is debounced. Sort by name, creation time or images used in the current selector session.
- Categories come from `projects/lib/constants/image-category.constants.ts`. Existing `banner`, `character`, `icon` and `landscape` values remain valid; `character` displays as Splash Art and `landscape` as Other. The additive `headshot` category identifies portraits. Explicit categories take priority over aspect ratio, including square splash art. An image used in multiple roles can have secondary `categories` and appears in each matching tab.
- The relevant category opens initially. Users may switch to All. Reopening the same selector preserves its query, category, sort, loaded page count and scroll position for that editing session.
- Click a card to select; double-click or press Enter on it to confirm. Arrow keys move through the grid. The parent receives the existing image URL and stored attribution, then controls when the entity is saved.
- The enlarge action opens a read-only preview with dimensions, aspect ratio, format, file size and available source metadata. Escape closes that preview first; Escape in the browser cancels it. There are no upload, rename, delete or metadata-editing actions inside the browser.

Different aspect ratios remain selectable by default, with a warning and proportional thumbnail. Optional `allowedImageTypes` and `allowOtherAspectRatios` picker inputs support stricter callers. Images render in batches of 48 with lazy-loaded thumbnails. The fixed footer shows the selected name and confirmation controls.

<a id="reference-docs-image-library-md--storage-and-compatibility"></a>
#### Storage and compatibility

Existing original-image URLs and metadata sidecars remain authoritative. `GET /api/games/:game/images` adds optional file dimensions, size, format, timestamps and a thumbnail URL. Original downloads return unchanged bytes.

<a id="reference-docs-image-library-md--existing-asset-classification"></a>
#### Existing asset classification

On November 25, 2026, all 322 game-library images received metadata sidecars. Classification uses shared catalog references, descriptive filenames and dimensions. Unreferenced assets were checked separately; the unreferenced Herta portrait and Etchings event artwork have explicit reviewed classifications. Tags include game and content titles where catalog references exist. Images can appear in several filters: 133 banners, 102 headshots, 98 splash-art images and 54 icons. These counts overlap.

Run `npm run middleware:image-categories -- --plan` to audit without changing files, or `--apply` to write missing metadata. The command reads the configured shared catalog but never writes database records. Apply creates a backup manifest in `backups/image-categories-<timestamp>/manifest.json`, checks the whole plan for concurrent changes, writes sidecars atomically and verifies every original image's SHA-256 hash. Reports are in `tmp/image-category-audit/`. A second plan after this migration reports zero changes.

The backup manifest records each sidecar's exact previous text (or `null` when absent). To restore metadata, restore that text to the corresponding `.json` sidecar, removing only sidecars whose previous value was `null`; leave original image files untouched. Existing attribution and custom tags are preserved. Future uploads receive the category of their picker automatically. The browser sort control uses the shared form-select styling.

`GET /api/games/:game/images/:filename?thumbnail=1` returns a WebP derivative bounded to 480 × 360, preserving proportions and transparency. Sharp generates these derivatives without rewriting originals. In-process thumbnail and metadata caches are bounded; the UI caches library lists briefly and invalidates them after upload/metadata updates or account changes. Full-resolution artwork is fetched only for a selected parent preview or the enlarged browser preview, rather than for each grid thumbnail.

The image decoder limits thumbnail input to 40 million pixels. A file that cannot be decoded returns a preview error rather than deleting the original. Existing source images and metadata remain available for repair. Desktop/mobile browser checks and image integration tests cover selection isolation, metadata, thumbnails and preservation of original bytes.


<a id="reference-docs-legacy-code-md"></a>
### Reference: docs/legacy-code.md

Imported 2026-11-29. Stored reference SHA-256: `1de447a5d7f0f1b60e7c8bad61fb43d6c5f4a1c7ed3f434b62173405bd852ce6`.

<a id="reference-docs-legacy-code-md--legacy-and-compatibility-code"></a>
### Legacy and compatibility code

Legacy code is retained where removing it could lose regression coverage, break older URLs/backups, or discard stored information. Deprecated implementations must not receive new production features.

| Location | Status | Replacement / removal condition |
| --- | --- | --- |
| `projects/data-parser/src/legacy/parsers/` | Deprecated classes and regression tests | `src/sync/`; port any remaining relevant fixtures before removal. Production imports are blocked by ESLint. |
| `projects/middleware/src/core/auth/auth.service.ts` (`AuthService`) | Deprecated cookie/OIDC provider retained by security regressions | Production uses `providers/auth0.provider.ts`. Do not remove shared return-URL helpers or regressions along with the class. |
| `Entry`, `LegacyCatalogEntry` in `projects/lib/types/workspace.type.ts` | Deprecated combined editor / wire compatibility shapes | New shared contracts use discriminated `CatalogEntry` variants and independent `PlayerState`. |
| `fromCatalog` / `toCatalog`, stored-document decoders | Active legacy compatibility adapters | Keep until old editor projections and persisted records have an explicit migration. Preserve unknown historical fields and stable IDs. |
| `migrateAchievements`, story/character/event migration helpers and guest catalog import | Active legacy data migration paths | Keep until supported backup/browser versions have a documented retirement policy. A function that migrates legacy data remains supported code. |
| `styles/_workspace.scss` | Labeled legacy feature compatibility styling | Sidebar navigation is now component-owned. Move remaining feature rules as their owning components are maintained; explicit shell selectors prevent header/sidebar leakage. |
| Existing date-only event records | Compatible calendar dates | Displayed from local 00:00 through 23:59 without rewriting stored values or IDs. Parser reset metadata remains available as provenance; it no longer shifts calendar-only task dates into a different local day. |

Unused alternate layout/overview components and their orphaned header/theme-switcher components, unreferenced Endfield/ZZZ parser classes and the unused `@shared-lib/*` alias have been removed. The active shell still owns its appearance controls. Use `@lib/*` and `@common/*` for shared imports.

Superseded deployment checklists, old parser reviews and the obsolete lint-count snapshot have been removed. The [deployment roadmap](03-go-live.md#reference-docs-deployment-roadmap-2026-11-24-md) is the current rollout plan; the [parser guide](02-data-parser-expansion.md#reference-docs-data-parsers-md) describes current operation and remaining source gaps. The dated parser validation report and broken-image CSV remain useful evidence and repair work, not current architecture specifications. See [code organization](01-application-refactoring.md#reference-docs-code-organization-md) for ownership rules and the [documentation index](01-application-refactoring.md#reference-docs-readme-md) for maintained guides.


<a id="reference-docs-readme-md"></a>
### Reference: docs/README.md

Imported 2026-11-29. Stored reference SHA-256: `466786601a65fe2bea9dccd1ce1cfa8fdbd731c36661c912644d13b20053d8ab`.

<a id="reference-docs-readme-md--documentation"></a>
### Documentation

Use this index to find maintained guides. Deployment proposals describe work to implement; feature guides describe the existing application. Dated validation reports are evidence from a particular run, not a guarantee about today's data or test results.

<a id="reference-docs-readme-md--development-and-operations"></a>
#### Development and operations

| Guide | Purpose |
| --- | --- |
| [Project README](01-application-refactoring.md#reference-readme-md) | Local startup, storage and standard check commands |
| [Environment configuration](03-go-live.md#reference-docs-environment-md) | Root `.env` fields, defaults, Auth0 editor access and parser/test overrides |
| [Code organization](01-application-refactoring.md#reference-docs-code-organization-md) | Project ownership, imports and enforced boundaries |
| [Application type checklist](01-application-refactoring.md#reference-docs-application-type-checklist-md) | Named types/enums, defining fields, supporting modules and compatibility notes |
| [Middleware](03-go-live.md#reference-projects-middleware-readme-md) | API, authentication, persistence and migrations |
| [Browser integration](03-go-live.md#reference-docs-browser-integration-md) | Isolated E2E setup, coverage and limitations |
| [Continuous integration](03-go-live.md#reference-docs-continuous-integration-md) | Required checks, coverage artifacts, dependency maintenance and protected dev-to-main promotion setup |
| [Data parsers](02-data-parser-expansion.md#reference-docs-data-parsers-md) | Active parser pipeline, CLI, reports and unresolved source gaps |
| [Retained compatibility code](01-application-refactoring.md#reference-docs-legacy-code-md) | Why particular adapters, migrations and regression implementations remain |
| [Theme](01-application-refactoring.md#reference-theme-md) | Shared styling and game highlight colors |

<a id="reference-docs-readme-md--deployment"></a>
#### Deployment

The [regenerable working plans](README.md) are the current master checklists for application refactoring, parser expansion, go-live and AI feature implementation. They include one combined 250-task Todoist batch, stable task IDs, preserved completion/notes and a repository file-coverage inventory.

The [November 24 deployment roadmap](03-go-live.md#reference-docs-deployment-roadmap-2026-11-24-md) and its [Todoist CSV](03-go-live.md#reference-docs-deployment-roadmap-todoist-2026-11-24-csv) remain historical planning input. Use the new working plans for active tracking; importing both creates overlapping work.

The older implementation guide, NAS/parser task exports and historical lint/parser reviews were superseded and removed. Do not interpret GitHub workflow files or this roadmap as proof that remote branch protections or deployment services are configured.

<a id="reference-docs-readme-md--feature-guides"></a>
#### Feature guides

| Area | Guides |
| --- | --- |
| Games | [Game management](01-application-refactoring.md#reference-docs-game-management-md) |
| Game navigation | [Game Library, personal collections and quick switching](01-application-refactoring.md#reference-docs-game-library-md) |
| Shared image selectors | [Image library browser](01-application-refactoring.md#reference-docs-image-library-md) |
| Characters | [Character management](04-ai-feature-implementation.md#reference-docs-character-management-md), [progression contracts and game rules](04-ai-feature-implementation.md#reference-docs-character-management-extension-md), [Character Details](04-ai-feature-implementation.md#reference-docs-character-details-md) |
| Inventory and planning | [Inventory management](04-ai-feature-implementation.md#reference-docs-inventory-management-md), [farming planner](04-ai-feature-implementation.md#reference-docs-farming-planner-md), [teams](04-ai-feature-implementation.md#reference-docs-teams-md) |
| Events | [Event tracking and calendar](01-application-refactoring.md#reference-docs-event-tracking-md), [shared story events](01-application-refactoring.md#reference-docs-shared-story-events-md) |
| Story guides | [Navigation](01-application-refactoring.md#reference-docs-story-navigation-md), [header](01-application-refactoring.md#reference-docs-story-guide-header-md), [dividers](01-application-refactoring.md#reference-docs-story-dividers-md), [shared characters](01-application-refactoring.md#reference-docs-shared-story-characters-md) |

<a id="reference-docs-readme-md--evidence-and-outstanding-repairs"></a>
#### Evidence and outstanding repairs

- [November 21 parser validation](02-data-parser-expansion.md#reference-docs-parser-validation-2026-11-21-md) preserves live-run findings, data-preservation checks and known coverage gaps. Use the parser guide for current commands and date semantics.
- [Genshin broken-image inventory](01-application-refactoring.md#reference-docs-genshin-story-broken-images-2026-11-21-csv) retains actionable missing/renamed asset references. Recheck each record against current storage before applying a repair; database-managed image files must not be deleted based only on source-code reference searches.


<a id="reference-docs-shared-image-selector-md"></a>
### Reference: docs/shared-image-selector.md

Imported 2026-11-29. Stored reference SHA-256: `554803d342bf3045065d08daf668ba7862e92b1f9f8df62d721e62ed0999fbb5`.

<a id="reference-docs-shared-image-selector-md--shared-image-selector"></a>
### Shared image selector

`ImageSelector` (`gg-image-selector`) is the common image control for game settings,
story templates, characters, inventory, achievements and personal collections.
The existing image browser, image API and stored URL references are reused.
No database migration is required.

<a id="reference-docs-shared-image-selector-md--modes-and-presets"></a>
#### Modes and presets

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

<a id="reference-docs-shared-image-selector-md--parent-saves-and-uploads"></a>
#### Parent saves and uploads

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

<a id="reference-docs-shared-image-selector-md--libraries-and-metadata"></a>
#### Libraries and metadata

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

<a id="reference-docs-shared-image-selector-md--compatibility-and-tests"></a>
#### Compatibility and tests

Older `compact`, `banner`, `imagePurpose`, `deferUploads` and metadata bindings
remain accepted while callers migrate to explicit presets/configuration.
Content-group SVG icon presets remain a preset dropdown; they are not uploaded
image assets. Existing custom image references continue to render.

Component, form, validation and upload-scope tests run with `npm run ui:test --
--watch=false`. `npm run ui:e2e` additionally exercises real authenticated image
uploads, parent saves, library selection, cancellation and mobile layouts against
an isolated test database.


<a id="reference-docs-shared-select-md"></a>
### Reference: docs/shared-select.md

Imported 2026-11-29. Stored reference SHA-256: `5aca9699b8f9ff0d65ae3a150091c625ec65b02ba66670387445b0efcab1c0ee`.

<a id="reference-docs-shared-select-md--shared-selection-controls"></a>
### Shared selection controls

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

<a id="reference-docs-shared-select-md--existing-forms"></a>
#### Existing forms

All existing native selection controls have `ggSelect` and import `SelectDirective`. This adapter renders the same `SelectComponent` while retaining Angular's existing native value accessor. It preserves `[ngValue]` objects and numbers, `multiple`, validation, and existing save handlers. The native element is hidden from assistive technology and keyboard navigation. Do not build a second dropdown UI around it.

```html
<select ggSelect [(ngModel)]="value">
    <option [ngValue]="1">One</option>
    <option [ngValue]="2">Two</option>
</select>
```

The adapter enables search for lists longer than 12 options. Pass `[ggSelect]="{searchable: true}"` to configure it explicitly. Native optgroups and disabled options remain supported; optional `data-icon`, `data-icon-path`, and `data-description` attributes supply richer option presentation. Use `gg-select` directly for new screens instead of adding new native adapters.

Tests cover keyboard selection, model-write isolation, reactive forms, native object values, filtering, selection limits, group actions, chip removal, loading/empty states, and disposal. Browser integration also exercises icon presets, image-library overlays inside a native dialog, and the searchable event multi-select.


<a id="reference-docs-shared-story-characters-md"></a>
### Reference: docs/shared-story-characters.md

Imported 2026-11-29. Stored reference SHA-256: `a6291e570ab0eed13c8e34cde1acee8957fb2da9e739bcaee66e2f9901b0cd6c`.

<a id="reference-docs-shared-story-characters-md--shared-character-records-and-story-references"></a>
### Shared character records and story references

Characters used by collections, character planning and story guides now live in the existing per-game `characters` catalog. A story guide placement retains its ID, category, navigation group and order, and stores `characterId` instead of a copied `characterInformation` object.

```json
{
  "characters": [{
    "id": "character-id",
    "kind": "characters",
    "game": "endfield",
    "name": "Example operator",
    "notes": "Shared character description",
    "characterDefinition": {
      "weaponType": "", "damageType": "Physical", "roles": [],
      "skills": [], "passiveSkills": [], "guides": []
    },
    "characterInformation": {
      "imageUrl": "https://example.com/art.webp",
      "imageAlt": "Operator artwork", "sourceName": "Official", "sourceUrl": "https://example.com",
      "faction": "Example faction", "patchVersion": "1.0",
      "groups": [], "rows": []
    }
  }],
  "guidePlacement": {
    "id": "existing-guide-id", "kind": "story", "category": "character-information",
    "name": "Guide navigation title", "storySection": "existing-navigation-group", "order": 3,
    "characterId": "character-id"
  }
}
```

These fragments omit the unchanged workspace envelope fields. `characterDefinition` remains optional for imported profiles whose rarity, weapon, skills and progression data have not been configured. New imports use `rarity: 0`, displayed as “Rarity not set”; an editor must choose the verified rarity before saving a full definition. The migration does not invent those values or automatically add characters to anyone's collection. Until a full definition is configured, imported damage-type information remains in the same character's profile and is available to the character manager.

The shared catalog name and description (`notes`, matching the existing character editor) override the profile's former `characterName` and `summary` fields. A configured definition's damage type is authoritative. Artwork, attribution, icons, faction, patch, content groups, links, row metadata and notes are retained in the character profile.

<a id="reference-docs-shared-story-characters-md--editing-and-tracking"></a>
#### Editing and tracking

- The character story editor offers a **Shared Character** selector. An existing character can be selected; saving a new character section creates or matches a character in that game.
- Editing the header, full art, metadata or content groups through a guide changes the shared character. Changes remain local until the parent form is saved. Cancel does not mutate the catalog or another placement.
- Catalog edits to character name, description and damage type appear in its guide references after the workspace refreshes its snapshot.
- Story placement names and navigation order remain independent of the catalog character name.
- Story completion remains keyed by the existing game/placement ID and original row IDs. Repeated placements share content, but retain their own completion records. Existing histories are preserved; additional shared rows start unchecked in other placements.
- Owned state, levels, targets, equipment, skill levels and personal guides remain in player progress. The planner and collection continue using the same existing character IDs.
- The API rejects missing or cross-game character references. A referenced character must be unlinked from its guide placements before its catalog record can be deleted. Removing a guide placement leaves the character available to collections and plans.
- Hydrated profiles in the browser are independent draft copies. Catalog writes strip the projection from the story placement, so the database stores the profile only once.

<a id="reference-docs-shared-story-characters-md--migration-procedure"></a>
#### Migration procedure

Run from the repository root with the intended database configured in `.env`. No automatic startup migration is performed.

```powershell
npm run middleware:characters -- --backup
npm run middleware:characters -- --plan backups/<verified-backup-directory>
npm run middleware:characters -- --apply backups/<verified-backup-directory>
npm run middleware:characters -- --verify backups/<verified-backup-directory>
```

The backup contains all non-system collections, their indexes, BSON-preserving EJSON, document counts and SHA-256 checksums. It is verified before planning or applying. Backup files are gitignored and should be retained privately.

The migration matches names only within a game using Unicode normalization, whitespace normalization and case-insensitive exact matching. It reuses existing character IDs, creates stable IDs for new characters, merges distinct groups/rows without changing IDs, and replaces each character guide payload with a reference. Ambiguous matches, conflicting metadata or conflicting row IDs stop the migration before writes. No fuzzy identity matching is attempted.

Apply checks every affected game's revision and original story/character arrays before beginning. Each game updates those two arrays atomically with a revision increment; unrelated parser fields and personal-progress collections are untouched. Every successful game is journaled and read back for verification. Repeating an already completed apply is safe. If a concurrent change prevents later games from being updated, retain the backup and journal, inspect completed games, and create a fresh backup before retrying.

For rollback, stop catalog writers and restore the affected game's original `story` and `characters` arrays from its verified EJSON backup with revision checks. Do not replace player-progress collections or blindly restore whole game documents over newer parser data. Refresh/restart clients after applying or rolling back so they use the current revision.

Initial migration plan: 105 character guide placements across Genshin Impact, Honkai: Star Rail, Wuthering Waves, Arknights: Endfield and Neverness to Everness; 103 new catalog characters and two matches to existing characters.

Applied and verified against `backups/shared-characters-2026-11-17T02-56-50-141Z-69911519`. All five games matched the planned story/character arrays after writing; unrelated game fields and all six other backed-up collections were unchanged. Retain this backup and its migration journal.


<a id="reference-docs-shared-story-events-md"></a>
### Reference: docs/shared-story-events.md

Imported 2026-11-29. Stored reference SHA-256: `c355ae3c3ece066ced42408dcfa3865a2f11f0cd5ebe896ed5db75790131a4ff`.

<a id="reference-docs-shared-story-events-md--shared-events-and-story-guide-references"></a>
### Shared events and story-guide references

Events now use one shared definition in each game's event catalog. Calendars and dashboards read that definition. Event guide placements store `eventId` rather than their own copy of `eventStory`.

The event owns its name, description, dates, event type, artwork and attribution, introduced patch, requirements, content groups, and rows. Artwork is stored in `eventStory`; event lists and dashboards use it when the event has no separate icon. Dates are stored on the event and projected into the template context for reading and editing.

Guide placement IDs, navigation groups, ordering, and row IDs are retained. Calendar, list, dashboard, and linked guide completion use the canonical event ID in player-owned progress. Checking an event completes its required objectives; unchecking clears those objectives. Optional objectives and historical cycle keys stay unchanged. Bulk actions with multiple required objectives require confirmation. Events with no objectives retain a simple completion flag.

Legacy placement progress is a read-only fallback until the account next saves that event. An existing canonical row map takes precedence, including explicit unchecked values. Legacy keys are retained rather than deleted. Completion uses the existing account progress endpoint and revisions, with optimistic calendar feedback and rollback on failure. Guest progress remains in browser storage; guest imports also recognize legacy placements. Linking or editing shared content does not alter the shared catalog's completion state.

<a id="reference-docs-shared-story-events-md--editing"></a>
#### Editing

In an event guide's **Template Details**, select a **Shared Event**, or leave the creation option selected to create a shared event from the section when saving. Options show dates to distinguish periods with the same name. Edits to shared content affect every guide placement for that event. Removing a placement retains the event. Deleting a referenced event is rejected until its references are removed or changed.

Legacy unlinked event guides are converted when an editor saves them. Bulk conversion uses the migration below. Endgame activity guide templates are deliberately excluded: their repeatable objectives retain their existing cycle semantics.

<a id="reference-docs-shared-story-events-md--parser-retention-and-import-identity"></a>
#### Parser retention and import identity

Expired non-repeating records are retained, including temporary events, banners, web events, battle passes, TCG events, and permanent events. Cleanup is restricted to parser-owned records explicitly typed `daily`, `weekly`, `weekly-linked`, `monthly`, or `end-game`. Canonical editor-owned definitions are never removed by parser cleanup, even when their source period expires.

Cleanup matches the exact title, type, start date, and end date; it cannot remove a renewed period or a non-repeating event merely because it shares the title. Event imports are deduplicated by title/name and period, with equivalent dates normalized. A later run of an event can therefore be captured while retaining earlier runs. Generic non-event imports continue using title identity.

Original parser records remain intact as import provenance. A shared definition linked to a parser event keeps that event's existing stable period ID. Database decoding exposes the shared definition once, rather than listing both the source and its editable definition. Subsequent catalog saves retain both the original source and the shared definition. Parser changes do not silently overwrite editor-authored content.

<a id="reference-docs-shared-story-events-md--backup-and-migration"></a>
#### Backup and migration

```powershell
npm run middleware:events -- --backup
npm run middleware:events -- --plan <backup-directory>
npm run middleware:events -- --apply <backup-directory>
npm run middleware:events -- --verify <backup-directory>
```

The backup includes all collections, their indexes, counts, and EJSON checksums. Apply checks revisions and source arrays before writing. It changes only event definitions, guide references, and catalog revisions. A journal records each applied game. Verification checks migrated arrays, unrelated game fields, and every other collection against the backup.

Matching uses normalized English event titles within the same game. Multiple matching periods, incompatible dates, conflicting content, and ID collisions stop migration without discarding records. Resolve ambiguous matches explicitly before retrying. Dates, URLs, notes, requirements, attribution, group and row IDs are preserved.

Applied on November 17, 2026: **50 placements**, **43 newly created shared events**, **7 reused events**, across four games. Backup: `backups/shared-events-2026-11-17T23-43-56-966Z-2d841b3d`. Verification confirmed unrelated game fields and other collections unchanged.

After updating a running development app, restart it and reload open tabs so both server and browser use reference-aware code.

<a id="reference-docs-shared-story-events-md--activity-presentation-and-template-conversion"></a>
#### Activity presentation and template conversion

End-Game Activity uses a compact header and shared objective tables beside optional supporting artwork. Artwork keeps its aspect ratio and attribution; missing or failed artwork gives content the full width. Groups collapse independently, retain existing IDs and can include descriptions, icons and external references. Mobile layouts stack the columns.

Template changes now operate on detached editor drafts. Compatible content moves into the additive `storyContent` profile; legacy records remain readable without bulk migration. Distinct older template drafts are retained in `preservedTemplates`, while unsupported attributes remain inspectable in Preserved Content. Editors can copy retained fields into the summary, restore archived content, or explicitly remove it with confirmation. Undo restores the draft before conversion; Cancel never writes it.

End-Game Activity is a story-guide content template, separate from Events. Its editor provides activity details, artwork, objective groups and requirements, without availability, dates, cycles, reset controls or an Event selector. Creating or saving a new End-Game Activity does not create an Event/calendar record. Older `eventStory` activity content remains readable; new editor drafts use `storyContent`.

Event and character references inherited from earlier conversions remain compatible so existing account completion and calendar assignments keep the same IDs. Conversion does not delete the original records, rebalance assignments, change dates or regenerate tasks. Event-only metadata retained from a conversion is available in Preserved Content and is not displayed in the End-Game Activity header. Existing ISO deadlines and previous-cycle history remain stored for compatibility; recurring Event periods continue to come from parser schedules independently of this story template.

Explicit field removals are recorded on the story placement in `removedPreservedFields`. Shared Event/Character projections respect those removals on subsequent saves and reloads, including availability and dates inferred from the original Event. Context removals track individual properties so adding an Activity Type later does not restore old availability. Explicitly entering a new value restores that field; empty editor scaffolding does not. The original Event type, dates, character identity and account completion remain intact.


<a id="reference-docs-story-content-sources-md"></a>
### Reference: docs/story-content-sources.md

Imported 2026-11-29. Stored reference SHA-256: `270d4377138d3a3035f530bcb2807f13111c5c73616ad349821cb2ba0608481a`.

<a id="reference-docs-story-content-sources-md--story-guide-content-sources"></a>
### Story-guide content sources

Inventory: November 28, 2026. Read-only scan of all games' stored story guides: **30 domains, 1,512 URL references**. Counts include repeated URLs, group/header links, Markdown links and artwork attribution; they are not counts of distinct pages or tasks. No catalog records were changed.

<a id="reference-docs-story-content-sources-md--content-destinations"></a>
#### Content destinations

| Domain | System | Badge | References |
| --- | --- | --- | ---: |
| acecombat.fandom.com | Wiki (Fandom / MediaWiki) | Wiki | 46 |
| endfield.wiki.gg | Wiki (wiki.gg / MediaWiki) | Wiki | 28 |
| game8.co | Guides | Game8 | 320 |
| genshin-impact.fandom.com | Wiki (Fandom / MediaWiki) | Wiki | 676 |
| honkai-star-rail.fandom.com | Wiki (Fandom / MediaWiki) | Wiki | 12 |
| mangadex.org | Manga / comics | MangaDex | 1 |
| neoseeker.com | Guides / walkthroughs | Neoseeker | 41 |
| neverness-to-everness.fandom.com | Wiki (Fandom / MediaWiki) | Wiki | 24 |
| powerpyx.com | Guides / walkthroughs | PowerPyx | 3 |
| reddit.com | Community | Reddit | 4 |
| seiya-saiga.com | Guides / walkthroughs | Seiya-Saiga | 1 |
| wutheringwaves.fandom.com | Wiki (Fandom / MediaWiki) | Wiki | 64 |
| youtube.com | Video | YouTube | 196 |
| zenless-zone-zero.fandom.com | Wiki (Fandom / MediaWiki) | Wiki | 54 |

Some of these counts also include artwork attribution and notes. The following domains currently occur only in artwork source URLs or icon URLs:

| Domain | System | Badge if used as a content link | References |
| --- | --- | --- | ---: |
| genshin.hoyoverse.com | Official game website | HoYoverse | 2 |
| genshinresource.tumblr.com | Community blog | Tumblr | 2 |
| hoyolab.com | Community | HoYoLAB | 4 |
| ibb.co | Image hosting | ImgBB | 1 |
| nte.perfectworld.com | Official game website | Perfect World | 1 |
| ourplay.net | Gaming website | OurPlay | 1 |
| pixiewall.com | Artwork / wallpapers | PixieWall | 1 |
| pixiv.net | Artwork | Pixiv | 12 |
| playground.ru | Gaming website | PlayGround | 1 |
| rare-gallery.com | Artwork / wallpapers | Rare Gallery | 1 |
| static.wikia.nocookie.net | Wiki image hosting | Wikia Images | 6 |
| vsthemes.org | Artwork / themes | VSThemes | 1 |
| wall.alphacoders.com | Artwork / wallpapers | Alpha Coders | 3 |
| wiki.hoyolab.com | Wiki | Wiki | 1 |
| x.com | Social | X | 4 |
| zenless.hoyoverse.com | Official game website | HoYoverse | 1 |

<a id="reference-docs-story-content-sources-md--shared-display-rules"></a>
#### Shared display rules

All story-guide templates use the same source classifier and vector icons for ordinary content rows, including objectives inside routes. Linked group titles, main-quest headers, secondary headings, route titles and artwork attribution retain their existing presentation; source badges are not inserted into header links.

Badges retain the source name and expose the system/domain in their tooltip. Wiki sources share an open-book icon; guide sites use a document; videos use a play icon; manga uses panels; community/social sites use a message bubble; official sites use a shield; artwork sites use an image; unknown sites use a globe and their hostname. Every icon occupies the same **23 × 18 px badge**. The wiki book fills that space so its visible outline matches the YouTube badge; other inner glyphs use 16 × 16 px. Neutral icons use theme colors; YouTube and Bilibili retain their recognizable provider colors.

Known domains match only exact hosts or their subdomains. Lookalike hosts such as `youtube.com.unrelated.example` use the generic website badge. HTTP/HTTPS links are supported; non-web URLs and internal navigation do not create source badges. New unknown domains work immediately with the website fallback. Additional supported platforms include Bilibili, Vimeo, Twitch, Wikipedia, Miraheze, `.wiki` sites and IOP Wiki.

The source registry and icon paths live in `projects/lib/constants/story-link-sources.constants.ts`; `StoryLinkSource` lives in `projects/lib/types/story-link-source.type.ts`; classification lives in `projects/common/quests/story-link-source.ts`. The shared `StorySourceIcon` renders inline SVGs without downloading favicons or changing stored URLs. Thumbnails and row density are independent of the source badge and shared across templates; see [shared template presentation](01-application-refactoring.md#reference-docs-story-navigation-md--shared-template-presentation-and-thumbnails).

To refresh the inventory against the configured database:

```powershell
npx tsx projects/middleware/scripts/audits/story-link-sources.ts
```

This script reads shared story content only and reports domains, systems, counts, game IDs and field names. It does not fetch remote pages, mutate the database or read account progress.


<a id="reference-docs-story-dividers-md"></a>
### Reference: docs/story-dividers.md

Imported 2026-11-29. Stored reference SHA-256: `c40b89ea861fe5a995c5a7bb64cbebbee9b7b4235763b41762bc52b135e1e737`.

<a id="reference-docs-story-dividers-md--story-guide-dividers"></a>
### Story guide dividers

In edit mode, choose **Add subsection → Content Template → Divider**, choose a navigation category, then create it. Dividers have a stable internal ID and order, with no title to enter.

Reading mode shows a minimal ornament between fading horizontal lines. Its color follows the game's highlight. Edit mode adds the usual drag handle and edit/delete actions; keyboard reordering uses the same Up/Down controls as other subsections.

Dividers are decorative. They are excluded from completion totals, subsection counts, search, navigation directories and resume locations, and are hidden by Show incomplete only. They persist in the existing story catalog with category `divider` and an empty name. Other content still requires a title. No migration or deletion of existing database content is needed.


<a id="reference-docs-story-guide-header-md"></a>
### Reference: docs/story-guide-header.md

Imported 2026-11-29. Stored reference SHA-256: `66e186f60841ff46ec43f0f3ccb077e35b4190b40836a63dff58e60851a8f41d`.

<a id="reference-docs-story-guide-header-md--story-guide-header"></a>
### Story guide header

The expanded Story Guide header owns the page title, date, region tabs, overview, optional category statistics, search, incomplete filter and editor controls. It scrolls away normally. A compact toolbar replaces it after the expanded area leaves the top of the viewport. It shares region selection, progress, search and edit state with the page; it does not fetch or save separate copies of guide data.

Editors configure artwork through **Edit mode → Edit section → Region Header Background**, using the existing image picker. This reuses the navigation category's `sectionImageUrl` (stored as the category `imageUrl`), independently of its icon. Existing configured images immediately become header artwork. Missing or failed images fall back to a dark gradient. No database migration is required, and no quest images, ordering or completion records are changed.

The desktop compact toolbar is 72px tall. Its actual height is measured for navigation offsets, including mobile search expansion. The large artwork, statistics and overview never remain sticky. The toolbar occupies a stable zero-height overlay slot so switching modes does not move quest content. Native region selectors replace tabs on narrow screens; a search/filter button reveals compact mobile controls.

Click the compact percentage/progress button to open overall and category details without returning to the top. The panel uses the same live statistics as the expanded header, has internal scrolling on smaller screens, and does not move quest content. Click again, click outside, or press Escape to close it. Changing regions or returning to the expanded header also closes the panel. Region selectors and their options use explicit theme-aware text and solid background colors for readability.

An IntersectionObserver watches the entire expanded header, rather than a small marker that could be skipped by a large mobile scroll. A ResizeObserver measures the toolbar. Both are disconnected on destruction. Inactive header controls are inert, and reduced-motion preferences disable transitions. The existing game-wide search and all editor authorization rules remain in force.

The Last Updated label retains the date supplied by the existing workspace; this change does not introduce a new catalog timestamp or alter its meaning.


<a id="reference-docs-story-navigation-md"></a>
### Reference: docs/story-navigation.md

Imported 2026-11-29. Stored reference SHA-256: `123d343f10ed0fbab5558cb6486837fa10bdb940f5ebfb9a787c144d73da0027`.

<a id="reference-docs-story-navigation-md--story-guide-navigation"></a>
### Story guide navigation

Story Navigation follows the guide's saved subsection order. Patch Overview and Main Story templates form the top level. Each subsequent non-divider subsection appears beneath the preceding top-level entry, in the same order as the guide. Character/story quests remain secondary items. Content before the first top-level entry stays visible as secondary items without an artificial chapter heading.

Chapter titles navigate to the section and expand its children. The chevron expands or collapses without navigating. Chapters initially start collapsed, and opening one closes the previous chapter. A minus button beside Story Navigation appears only while a chapter is expanded and closes that chapter. There is no Expand all action. Keyboard focus is visible, and the active section has `aria-current="location"`.

Children slide and fade during expansion and collapse, with a matching rotating chevron. Collapsed content is inert and hidden from assistive technology immediately, so its links cannot receive keyboard focus during the closing animation. Reduced-motion preferences disable transitions. Content that precedes the first chapter remains visible without a synthetic accordion heading.

Content-type icons precede actual titles at every depth: blue patch overviews, cyan main quests, teal character/story quests, green world quests, pink character information, purple lore and orange events. Unselected rows use neutral surfaces; only the selected row uses the game's highlight color. A collapsed parent represents its selected hidden child. The title and chevron share one row background, while retaining separate navigation and expansion actions.

The vertical connector communicates guide order. Scrolling continues to select the section nearest the center of the visible content area below the sticky header. Dividers remain absent from navigation. Global guide search still searches all navigation categories for the current game; the previous separate Browse Content directory is no longer displayed here.

This redesign changes presentation only. It does not reorder, migrate or delete saved story content or completion data.

<a id="reference-docs-story-navigation-md--optional-group-completion-and-alternate-routes"></a>
#### Optional group completion and alternate routes

In the shared content-group editor, **Track group header completion** is off by default. Existing groups, rows and completion keys retain their original behavior. This applies to the existing story-guide templates; it does not introduce a new template or change the separate achievements editor.

Enabling tracking adds a stable `headerTask` row identity with optional subtype, link, patch, Markdown notes and requirements. The group title remains the displayed task name. Completion stays in the account's existing `storyRowCompletion` map, including cycle-specific keys for recurring templates; it never enters shared catalog data. Header-only groups are supported.

- **Manual completion** adds one independent task. Checking it never checks child rows.
- **Any required row** derives the header from any completed required row or required alternative.
- **All required rows** requires every required row plus any one required alternative, when alternatives exist.

Automatic headers are calculated, have a read-only checkbox and do not add another item to completion totals. With no required rows or alternatives, an automatic header remains incomplete.

When tracking is enabled, rows can retain **Default (existing behavior)** or explicitly use Required, Required alternative, Optional or Untracked. All required alternatives within one group form one choice; separate branch decisions should use separate groups. Optional rows remain individually trackable and count toward total completion, but do not block progression. Untracked rows have no completion checkbox or contribution to totals. Activity subtypes remain descriptive and independent of these roles.

One completed alternative out of two produces 100% progression and 50% total completion internally. The reading view shows its normal completion count and a compact alternative-route hint, without a separate progression summary row. Overall guide/dashboard item counts continue to show total completion; a section's completed state uses progression. Required alternatives are not automatically checked or cleared when another route is completed. Subtype and progression-role badges sit alongside the objective title and wrap on smaller screens.

Groups without child content render only their header, without an empty panel or collapse arrow. Trackable headers retain their completion count and percentage. Header metadata remains available in the editor. Group icons use a standard preset dropdown with a preview of the selected icon. Presets are stored as stable `preset:` keys in the existing `icon` field. Previously saved custom image URLs and symbols remain supported and are not replaced unless an editor chooses a preset or Default.

<a id="reference-docs-story-navigation-md--named-routes-within-a-group"></a>
##### Named routes within a group

**Organize objectives into routes** is an optional group setting, off by default. Enable it, add named routes, and use each objective's **Route** dropdown to assign it to a path or leave it shared. Routes can be renamed, reordered or removed; removing a route returns its objectives to the ordinary group layout. All edits save with the parent section dialog.

Each route appears as a separate collapsible block with a Route A/B label, title and completion count. An optional **Route Title Link** opens an HTTP/HTTPS guide in a new tab using the same styling and link protections as group titles; the separate arrow controls collapse. Existing routes retain their calculated, read-only checkbox until an editor enables **Track route header completion**.

Route header tracking uses the same options as group headers: Manual completion, Any required row, or All required rows, plus subtype, patch, Markdown notes and requirements. Manual mode creates one stable, independent task and never changes child checkboxes. Any mode accepts one required row or alternative; All mode requires all required rows and one required alternative, if present. Automatic headers do not count as extra tasks. Empty/optional-only automatic routes remain incomplete; manual header-only routes show `0 / 1` or `1 / 1`.

Route header completion uses the account's existing row-completion map, including cycle keys. Turning route header tracking off restores the original derived rule (all required/alternative route objectives) while retaining its task metadata and history. Disabling routes or group tracking also deactivates manual route tasks without deleting history. Optional objectives remain independently trackable and affect total completion. Existing objectives are never duplicated or renamed by this setting.

For automatic group headers, finish one route using its configured completion rule and every shared required objective outside the routes. This route rule takes precedence over the older Any/All required-row setting while routes are enabled. Routes without header tracking continue treating required-alternative rows as required steps. Manual group headers remain independent. Completing other routes remains possible and contributes to total completion; automatic route/group headers are not extra items.

Turn routes off to restore the flat row presentation and previous progression rules without deleting assignments or completion history. Turning header tracking off also disables route behavior. Route configuration survives template conversion. No existing groups are automatically converted or database records rewritten.

<a id="reference-docs-story-navigation-md--shared-template-presentation-and-thumbnails"></a>
##### Shared template presentation and thumbnails

Lore content uses the shared collapsible group cards and completion controls. All templates share content-row source badges for wikis, videos, guide sites, communities and other destinations. Header links remain unchanged. See [the source inventory and display rules](01-application-refactoring.md#reference-docs-story-content-sources-md).

Supported YouTube watch, short-link, Shorts, live and embed URLs display a thumbnail automatically. This uses the video's public thumbnail URL without an API key; it does not import video metadata or duration. Unavailable images show a fixed-size fallback and do not affect completion tracking.

To add a wiki/book image, expand the content row in any template's section editor and open **Optional thumbnail image**. Use the standard game image picker to browse or upload an image. The selected URL saves in the existing `thumbnailUrl` field with the parent section. An explicit image also overrides an automatic YouTube thumbnail; clearing it restores automatic selection for supported video links. Wiki rows without an image remain ordinary text rows. Thumbnails are shared across all templates, including character media; quest and end-game objectives remain text rows unless they have a supported video link or an explicit thumbnail. No catalog migration or bulk rewrite is required.

The shared content list selects compact (52px minimum), detailed (72px minimum), or media (88px minimum) density from the row's actual content. These are minimum heights: wrapping, expanded notes and long requirements grow naturally. Videos use 16:9 previews without stretching; wiki covers use contain. Optional columns collapse when absent, while source/patch positions align within groups. Tags share one muted, wrapping line beneath the title. Existing requirements and notes keep their data and expand/collapse behavior.

Group headers use a shared 60px minimum height, 12px corner radius, 24px group spacing, category-tinted surface and left accent border. Category accents come from the template; game branding remains separate. Completion counters remain inline and aligned with their collapse button. Completed content stays readable. Story checkboxes are 20px; partially completed calculated group headers use an indeterminate state, while manual headers remain independent. The UI does not infer new locks from undocumented requirements or change completion calculations. Existing missing-cycle restrictions remain enforced.

World-quest group names that exactly repeat their section title display their classification (for example Area Exploration) instead. Saved titles, links, IDs, editor fields and navigation are preserved. Nonmatching group names and trackable header task names remain unchanged. Patch/Main Story landscape banners, compact World Quest banners, character illustrations and optional end-game artwork retain their respective layouts.

<a id="reference-docs-story-navigation-md--backing-out"></a>
##### Backing out

Turn **Track group header completion** off and save the parent dialog to restore the original group behavior, including the original row-counting rules. Header metadata, roles and private completion history are retained and become active again if tracking is re-enabled. Changing row order does not change identities. Cancel discards local editor changes through the existing parent-dialog flow.

No database migration or bulk update is required, and no existing content is rewritten on deployment. To undo a saved configuration, use the per-group switch rather than deleting groups or rows. If reverting application code to a release predating these optional fields, first back up the catalog and account progress; that older release's strict validators do not understand the new fields.


<a id="reference-readme-md"></a>
### Reference: README.md

Imported 2026-11-29. Stored reference SHA-256: `7d9052f7996c0249eb60a67cb06d2511c8765b5eeadef8900a2ca912fdae9ad9`.

<a id="reference-readme-md--game-guides"></a>
### Game Guides

A multi-game progression workspace for Genshin Impact, Honkai: Star Rail, Wuthering Waves,
Zenless Zone Zero, and Arknights: Endfield.

<a id="reference-readme-md--start-the-application"></a>
#### Start the application

```sh
npm install
npm start
```

`npm start` (also `npm run ui:start`) starts MongoDB, waits for the middleware API, then
launches Angular at **http://localhost:4200**. Ctrl+C stops the processes it started.
An already-running MongoDB instance is reused and is not stopped when the app exits.

The root `.env` is shared with the data parsers. The existing configuration is used without
modification. For a new checkout, copy `.env.example` to `.env` and set:

```dotenv
DB_CONN_STRING=mongodb://127.0.0.1:27017
DB_NAME=gamesData
DB_COLLECTION=games
MIDDLEWARE_PORT=3001
UI_PORT=4200
```

See the [environment configuration reference](03-go-live.md#reference-docs-environment-md) for all supported fields,
Auth0 editor access, defaults, parser overrides and troubleshooting. Do not commit your `.env`.

MongoDB is launched from `projects/database/mongod.exe` on Windows when present, otherwise
from `MONGOD_PATH` or `mongod` on PATH. The launcher uses the existing
`projects/database/mongod.cfg`; if absent, it uses `projects/database/db`. A configured
remote MongoDB instance must already be running. Startup checks port availability and
reports configuration/startup failures rather than silently launching a partial stack.

<a id="reference-readme-md--data-storage"></a>
#### Data storage

Each game has one document in the same MongoDB collection used by the parsers. The
middleware stores `gameId`, `version`, `gameConfiguration`, and a `content` object containing
the achievement, character, event, inventory, plan, story and team arrays. Existing catalog documents
migrate automatically at startup, with originals retained in `<DB_COLLECTION>_schema_v1_backup`.
See [game management](01-application-refactoring.md#reference-docs-game-management-md) for schema-v3 backups, workspace visibility and public shared-data behavior.
Parser events and version information are preserved. Honkai: Star Rail uses the parser's
existing document name, `Honkai Star Rail`.

- MongoDB stores game definitions: inventory items, characters, teams, plans, story steps,
  events, achievement categories, achievements, their descriptions/rewards, and ordering.
- Guests keep player state in localStorage. Signed-in players sync completion, owned quantities
  and targets to a separate MongoDB collection. Auth0 SDK sign-in uses public settings in `projects/lib/constants/auth0-config.constants.ts`, with editor access configured
  through the root .env; see [authentication setup](03-go-live.md#reference-projects-middleware-readme-md--authentication-and-account-progress).
  Without provider configuration, catalog/image edits are locked and guest completion still works.
- Existing `gg-workspace-v1` data migrates on the first successful connection. Missing
  catalog entries are added for editor accounts, existing server definitions win, and player progress moves to
  `gg-player-v1`. The old key is removed only after every game has migrated successfully.
- Settings & backups, in the avatar menu, exports both definitions and local progress.
  Import updates shared game definitions in MongoDB and player state in this browser.
  Multi-game imports save one game at a time; an error identifies possible partial success.
- Shared-data saves use revisions. A stale session is asked to reload instead of overwriting
  another session's edits. If the backend is unavailable, definition changes are not reported
  as saved. Completion changes on already-loaded data remain local.

Use the same frontend origin (hostname and port) to retain the same local player profile.
`localhost` and `127.0.0.1` have separate browser storage.

<a id="reference-readme-md--features"></a>
#### Features

Choose a game to open `/games/:game/:page`. Each game owns its inventory, characters,
teams, planner, events, farming, story guide, and achievements. The dashboard summarizes
progress across games. Global and game dashboards share compact widgets, calendar tasks,
deadline lists, and permission-scoped summaries; see [dashboard design and data flow](01-application-refactoring.md#reference-docs-dashboard-redesign-md).
Material requirements are entered manually and farming shortages
are calculated against owned quantities.

Achievements support categories, reference links, descriptions, icon URLs, reward icons,
live search, collapse/expand, and drag ordering. Categories and achievements can be reordered
using drag handles or arrow keys; achievements can move between categories within a game.
Completing a plan removes its farming requirements without consuming inventory.

<a id="reference-readme-md--development-and-checks"></a>
#### Development and checks

| Command | Purpose |
| --- | --- |
| `npm test` | Standard suite: middleware type checking, API/security tests, frontend/account-sync tests, and parser tests |
| `npm run test:ci` | The standard checks with middleware, Angular and parser coverage reports under `coverage/` |
| `npm run test:security` | Run the backend authentication and authorization security tests alone |
| `npm start` / `npm run ui:start` | Launch the complete application |
| `npm run ui:only` | Angular only (requires middleware/database already running) |
| `npm run middleware:start` | Middleware only |
| `npm run db:start` | Start or reuse MongoDB |
| `npm run parser:start` | Run the existing data parsers |
| `npm run ui:build` | Production frontend build |
| `npm run ui:test -- --watch=false` | Frontend/store tests |
| `npm run middleware:check` | Middleware TypeScript check |
| `npm run middleware:test` | API validation and security tests |
| `npm run ui:e2e` | Type-check, build, and run browser integration tests with a disposable database, uploads, and browser profiles |

See [continuous integration](03-go-live.md#reference-docs-continuous-integration-md) for required branch checks, build/coverage artifacts, dependency auditing and one-time auto-merge setup.

Security tests are mandatory in `npm test`, discovered by the middleware's recursive `*.test.ts` discovery.
They cover Auth0 token signatures, issuer/audience/expiry and authorized client checks, legacy session regressions, editor permissions,
account isolation, and conflicting progress writes. Frontend tests also check account sync and guest
import isolation. The standard suite runs once, exits nonzero on failure, and needs no live provider
credentials or running MongoDB. VS Code's default test task runs the same command.

Run `npm run ui:e2e` separately with MongoDB available on `127.0.0.1:27017`, or set
`E2E_MONGODB_URI` to a test instance. It verifies signed-token validation, guest progress,
account restoration and isolation, editor permissions, shared edits, uploads, concurrent writes,
and SDK logout. Logging out clears browser credentials; previously issued JWTs remain valid until expiry.

The harness creates and removes a random test database, including its schema backups and private
progress, plus temporary uploads and isolated browser profiles. It does not read the normal `.env`.
The unused historical smoke scripts have been removed; the maintained suite lives in
`projects/middleware/e2e/`. See [browser integration](03-go-live.md#reference-docs-browser-integration-md) for setup,
coverage, and provider-login limitations. Legacy migration and parser preservation are covered
by the normal middleware/parser tests.

See [middleware documentation](03-go-live.md#reference-projects-middleware-readme-md) for the document schema and API.

See the [documentation index](01-application-refactoring.md#reference-docs-readme-md) for maintained feature and operations guides.

Use the [deployment roadmap](03-go-live.md#reference-docs-deployment-roadmap-2026-11-24-md) for protected dev-to-main promotion, private NAS deployment, parser scheduling, friend review and eventual cloud launch. Its [Todoist CSV](03-go-live.md#reference-docs-deployment-roadmap-todoist-2026-11-24-csv) contains the matching implementation checklist. These are planned steps, not claims that deployment automation is already configured.


<a id="reference-theme-md"></a>
### Reference: THEME.md

Imported 2026-11-29. Stored reference SHA-256: `3b701f3012e3971dab3a04b19fa8c2c403efd846862aa8697a1f4514b2ebc8e8`.

<a id="reference-theme-md--theme-system-documentation"></a>
### Theme System Documentation

This guide explains how to use the custom theme system in the Guides App.

<a id="reference-theme-md--overview"></a>
#### Overview

The theme system provides a flexible, maintainable way to implement light and dark themes based on GitHub's color scheme. It uses:

- **SCSS CSS Custom Properties (Variables)** for dynamic theme switching
- **Angular Service** for theme state management
- **Modern Angular 21** patterns with signals
- **LocalStorage** for theme persistence

<a id="reference-theme-md--architecture"></a>
#### Architecture

<a id="reference-theme-md--scss-theme-files"></a>
##### SCSS Theme Files

Located in `projects/guides-app/styles/themes/`:

- **`_variables.scss`** - Defines the light ($light-theme) and dark ($dark-theme) color palettes
- **`_theme-mixin.scss`** - Provides the `apply-theme()` mixin to convert SCSS maps to CSS custom properties
- **`_light-theme.scss`** - Applies light theme to `:root` and `[data-theme='light']`
- **`_dark-theme.scss`** - Applies dark theme to `:root` and `[data-theme='dark']`

<a id="reference-theme-md--typescript-service"></a>
##### TypeScript Service

**`ThemeService`** (`src/app/services/theme.service.ts`):
- Manages theme state using Angular signals
- Persists theme preference to localStorage
- Applies theme by setting classes/attributes on the document root
- Exposes `theme$` Observable for template subscriptions

<a id="reference-theme-md--ui-component"></a>
##### UI Component

**`ThemeSwitcherComponent`** (`src/app/common/theme-switcher/theme-switcher.component.ts`):
- Displays a button to toggle between light/dark themes
- Responsive SVG icons (sun/moon)
- Accessible with proper ARIA labels

<a id="reference-theme-md--using-theme-colors-in-components"></a>
#### Using Theme Colors in Components

<a id="reference-theme-md--in-templates"></a>
##### In Templates

Use CSS custom properties directly in your component styles:

```scss
// component.scss
.my-element {
  background-color: var(--color-bg-primary);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
}
```

<a id="reference-theme-md--using-the-theme-mixin"></a>
##### Using the Theme Mixin

For more complex scenarios, use the SCSS mixin:

```scss
@use './styles/themes/theme-mixin' as mixin;

.my-element {
  @include mixin.theme-colors(color, text-primary);
  @include mixin.theme-colors(background-color, bg-secondary);
}
```

<a id="reference-theme-md--available-css-custom-properties"></a>
##### Available CSS Custom Properties

All color variables are automatically available throughout your app:

<a id="reference-theme-md--primary-colors"></a>
###### Primary Colors
- `--color-primary` - Main brand color
- `--color-primary-light` - Lighter variant
- `--color-primary-dark` - Darker variant

<a id="reference-theme-md--background-colors"></a>
###### Background Colors
- `--color-bg-primary` - Main background
- `--color-bg-secondary` - Secondary background
- `--color-bg-tertiary` - Tertiary background

<a id="reference-theme-md--text-colors"></a>
###### Text Colors
- `--color-text-primary` - Main text color
- `--color-text-secondary` - Secondary text
- `--color-text-muted` - Muted/disabled text

<a id="reference-theme-md--ui-elements"></a>
###### UI Elements
- `--color-border` - Border color
- `--color-shadow` - Shadow color

<a id="reference-theme-md--status-colors"></a>
###### Status Colors
- `--color-success` - Success state
- `--color-warning` - Warning state
- `--color-error` - Error state
- `--color-info` - Info state

<a id="reference-theme-md--using-the-theme-service"></a>
#### Using the Theme Service

<a id="reference-theme-md--getting-current-theme"></a>
##### Getting Current Theme

```typescript
import { ThemeService } from './services/theme.service';
import { inject } from '@angular/core';

export class MyComponent {
  private themeService = inject(ThemeService);

  getCurrentTheme() {
    return this.themeService.getCurrentTheme(); // 'light' | 'dark'
  }
}
```

<a id="reference-theme-md--subscribing-to-theme-changes"></a>
##### Subscribing to Theme Changes

```typescript
ngOnInit() {
  this.themeService.theme$.subscribe(theme => {
    console.log('Theme changed to:', theme);
    // React to theme changes
  });
}
```

<a id="reference-theme-md--changing-theme"></a>
##### Changing Theme

```typescript
// Set specific theme
this.themeService.setTheme('dark');
this.themeService.setTheme('light');

// Toggle between themes
this.themeService.toggleTheme();
```

<a id="reference-theme-md--how-it-works"></a>
#### How It Works

<a id="reference-theme-md--theme-preload-no-flash"></a>
##### Theme Preload (No Flash)

The `index.html` includes a preload script that runs before Angular loads:

```html
<script>
  // This script runs immediately and applies the saved theme
  // preventing white flash on page load
  (function () {
    const savedTheme = localStorage.getItem('gg-theme');
    const theme = savedTheme === 'dark' || savedTheme === 'light'
      ? savedTheme
      : window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    document.documentElement.classList.add('theme-' + theme);
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.style.colorScheme = 'dark';
    }
  })();
</script>
```

This script:
1. Checks localStorage for saved theme
2. Falls back to system preference via `prefers-color-scheme`
3. Defaults to 'light' if no preference found
4. Applies the theme before Angular renders

<a id="reference-theme-md--theme-application"></a>
##### Theme Application

The service applies themes by:
1. Adding/removing `theme-light` or `theme-dark` class on `<html>`
2. Setting `data-theme` attribute on the document root
3. Setting `color-scheme` CSS property for browser UI integration

The SCSS theme files use these selectors:
```scss
:root.theme-light,
[data-theme='light'] {
  @include apply-theme($light-theme);
}
```

This ensures both mechanisms work correctly.

<a id="reference-theme-md--color-palettes"></a>
#### Color Palettes

<a id="reference-theme-md--light-theme-github"></a>
##### Light Theme (GitHub)
- Primary: `#0969da` (GitHub Blue)
- Background: `#ffffff` (White)
- Text: `#24292f` (Dark Gray)
- Borders: `#d0d7de` (Light Gray)

<a id="reference-theme-md--dark-theme-github"></a>
##### Dark Theme (GitHub)
- Primary: `#58a6ff` (GitHub Light Blue)
- Background: `#0d1117` (Very Dark)
- Text: `#c9d1d9` (Light Gray)
- Borders: `#30363d` (Dark Gray)

<a id="reference-theme-md--adding-new-theme-colors"></a>
#### Adding New Theme Colors

To add new colors to both themes:

1. **Update `_variables.scss`:**
   ```scss
   $light-theme: (
     // ... existing colors
     custom-color: #your-color,
   );

   $dark-theme: (
     // ... existing colors
     custom-color: #your-color,
   );
   ```

2. **Update the mixin in `_theme-mixin.scss`:**
   ```scss
   @mixin apply-theme($theme-map) {
     // ... existing properties
     --color-custom: #{map.get($theme-map, custom-color)};
   }
   ```

3. **Use in your components:**
   ```scss
   .element {
     color: var(--color-custom);
   }
   ```

<a id="reference-theme-md--bootstrap-integration"></a>
#### Bootstrap Integration

The theme system automatically overrides Bootstrap's default colors using CSS custom properties:

```scss
body {
  background-color: var(--color-bg-primary);
  color: var(--color-text-primary);
}

a {
  color: var(--color-primary);
  &:hover {
    color: var(--color-primary-light);
  }
}
```

Bootstrap's utility classes also use theme colors:
- `.btn-primary` - Uses `--color-primary`
- `.border` - Uses `--color-border`
- `.text-muted` - Uses `--color-text-muted`
- `.text-secondary` - Uses `--color-text-secondary`

<a id="reference-theme-md--example-component"></a>
#### Example Component

```typescript
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <h2>Current Theme: {{ themeService.getCurrentTheme() }}</h2>
      <button (click)="themeService.toggleTheme()">Toggle Theme</button>
    </div>
  `,
  styles: [`
    .card {
      background-color: var(--color-bg-secondary);
      color: var(--color-text-primary);
      border: 1px solid var(--color-border);
      padding: 1rem;
      border-radius: 6px;
    }

    button {
      background-color: var(--color-primary);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;

      &:hover {
        background-color: var(--color-primary-light);
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExampleComponent {
  themeService = inject(ThemeService);
}
```

<a id="reference-theme-md--browser-storage"></a>
#### Browser Storage

The theme preference is stored in localStorage with the key `gg-theme`:

```javascript
localStorage.getItem('gg-theme'); // Returns 'light' or 'dark'
localStorage.setItem('gg-theme', 'dark');
```

The preference persists across browser sessions.

<a id="reference-theme-md--system-preference-detection"></a>
#### System Preference Detection

If no theme is saved in localStorage, the system respects the user's OS preference:

```javascript
window.matchMedia('(prefers-color-scheme: dark)').matches
```

This ensures a good experience for users who have set their system to dark mode.

<a id="reference-theme-md--performance-considerations"></a>
#### Performance Considerations

1. **No Flash of Unstyled Content**: The preload script in `index.html` applies the theme before Angular renders
2. **No Layout Shift**: CSS transition on `<html>` element smooths theme changes
3. **Minimal Reflow**: CSS custom properties update efficiently
4. **Small Bundle Size**: SCSS compiles to minimal CSS

<a id="reference-theme-md--troubleshooting"></a>
#### Troubleshooting

<a id="reference-theme-md--theme-not-persisting"></a>
##### Theme Not Persisting

Check that localStorage is enabled in your browser and the localStorage API is working:

```javascript
localStorage.setItem('gg-theme', 'dark');
console.log(localStorage.getItem('gg-theme')); // Should log 'dark'
```

<a id="reference-theme-md--colors-not-updating"></a>
##### Colors Not Updating

1. Verify you're using CSS custom properties (`var(--color-*)`)
2. Check browser DevTools to see if CSS variables are set on `:root`
3. Ensure components are using the service correctly

<a id="reference-theme-md--white-flash-on-load"></a>
##### White Flash on Load

If you see a white flash on page load:

1. Verify the preload script is in `index.html`
2. Check that localStorage has a saved theme
3. Ensure the CSS is loaded before DOM rendering

<a id="reference-theme-md--references"></a>
#### References

- [GitHub's VS Code Theme](https://github.com/primer/github-vscode-theme)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [Angular 21 Signals](https://angular.io/guide/signals)
- [prefers-color-scheme Media Query](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme)

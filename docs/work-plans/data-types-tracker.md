# Data types tracker

Generated 2026-12-29 (America/New_York). **119 files; 274 declarations.**

- Covers type aliases, interfaces and enums in maintained TypeScript files throughout the repository, including tests and local declarations.
- Includes shared type barrels even when they only re-export declarations. Imports and runtime classes are not counted as data-type declarations.
- Excludes dependencies, generated output, caches, database files, assets and symbolic links using the planning file census.
- Usages count symbol-resolved reference occurrences in maintained TypeScript, including tests. Declarations, imports and re-exports are excluded; references through barrels and aliases count.
- Zero usages flag review candidates, not proof of safe deletion. Angular template-only enum access, external consumers, runtime reflection and generated code are outside this count.
- Check the file review box after reviewing ownership, naming, validation and consumers. Change a declaration review cell from ☐ to ☑ when reviewed.
- Regenerate with `npm run plans:generate`. File and declaration checkmarks survive regeneration; inspect changes even in previously checked files.
- Follow the data-type phases in [Application Refactoring](01-application-refactoring.md). See [current implementation status](full-task-list.md#implementation-evidence).

| File | Declarations |
| --- | ---: |
| [projects/common/characters/character-progression.ts](#types-projects-common-characters-character-progression-ts) | 1 |
| [projects/common/characters/character-story.ts](#types-projects-common-characters-character-story-ts) | 1 |
| [projects/common/dashboard/story-dashboard.ts](#types-projects-common-dashboard-story-dashboard-ts) | 1 |
| [projects/common/events/event-classification.ts](#types-projects-common-events-event-classification-ts) | 1 |
| [projects/common/images/image-categories.ts](#types-projects-common-images-image-categories-ts) | 1 |
| [projects/common/inventory/inventory-crafting.ts](#types-projects-common-inventory-inventory-crafting-ts) | 1 |
| [projects/common/inventory/inventory-requirements.ts](#types-projects-common-inventory-inventory-requirements-ts) | 2 |
| [projects/common/quests/content-relationships.ts](#types-projects-common-quests-content-relationships-ts) | 1 |
| [projects/common/quests/shared-progress.ts](#types-projects-common-quests-shared-progress-ts) | 2 |
| [projects/common/workspace/entity-id.ts](#types-projects-common-workspace-entity-id-ts) | 1 |
| [projects/common/workspace/game-overview.ts](#types-projects-common-workspace-game-overview-ts) | 1 |
| [projects/data-parser/src/sync/achievement-source.ts](#types-projects-data-parser-src-sync-achievement-source-ts) | 3 |
| [projects/data-parser/src/sync/browser-source.ts](#types-projects-data-parser-src-sync-browser-source-ts) | 2 |
| [projects/data-parser/src/sync/collectible-review.ts](#types-projects-data-parser-src-sync-collectible-review-ts) | 2 |
| [projects/data-parser/src/sync/endfield-items.ts](#types-projects-data-parser-src-sync-endfield-items-ts) | 2 |
| [projects/data-parser/src/sync/extract.ts](#types-projects-data-parser-src-sync-extract-ts) | 1 |
| [projects/data-parser/src/sync/game-sync.ts](#types-projects-data-parser-src-sync-game-sync-ts) | 2 |
| [projects/data-parser/src/sync/gear-review.ts](#types-projects-data-parser-src-sync-gear-review-ts) | 1 |
| [projects/data-parser/src/sync/genshin-event-types.ts](#types-projects-data-parser-src-sync-genshin-event-types-ts) | 1 |
| [projects/data-parser/src/sync/index-sources.ts](#types-projects-data-parser-src-sync-index-sources-ts) | 4 |
| [projects/data-parser/src/sync/retry-queue.ts](#types-projects-data-parser-src-sync-retry-queue-ts) | 1 |
| [projects/data-parser/src/sync/runner.ts](#types-projects-data-parser-src-sync-runner-ts) | 1 |
| [projects/data-parser/src/sync/source-adapters.ts](#types-projects-data-parser-src-sync-source-adapters-ts) | 1 |
| [projects/data-parser/src/sync/source-archive.ts](#types-projects-data-parser-src-sync-source-archive-ts) | 2 |
| [projects/data-parser/src/sync/source-health.ts](#types-projects-data-parser-src-sync-source-health-ts) | 1 |
| [projects/data-parser/src/sync/story-source-review.ts](#types-projects-data-parser-src-sync-story-source-review-ts) | 1 |
| [projects/data-parser/src/sync/types.ts](#types-projects-data-parser-src-sync-types-ts) | 11 |
| [projects/data-parser/src/sync/wuwa-event-types.ts](#types-projects-data-parser-src-sync-wuwa-event-types-ts) | 1 |
| [projects/data-parser/src/sync/youtube-story-review.ts](#types-projects-data-parser-src-sync-youtube-story-review-ts) | 1 |
| [projects/data-parser/src/sync/zzz-event-types.ts](#types-projects-data-parser-src-sync-zzz-event-types-ts) | 1 |
| [projects/data-parser/src/test/mocks/chalk.ts](#types-projects-data-parser-src-test-mocks-chalk-ts) | 1 |
| [projects/guides-app/src/app/core/auth/auth.store.ts](#types-projects-guides-app-src-app-core-auth-auth-store-ts) | 1 |
| [projects/guides-app/src/app/core/state/services/guest-progress-storage.ts](#types-projects-guides-app-src-app-core-state-services-guest-progress-storage-ts) | 1 |
| [projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts](#types-projects-guides-app-src-app-features-administration-game-configuration-game-manager-ts) | 2 |
| [projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.ts](#types-projects-guides-app-src-app-features-games-activities-events-pages-events-redemption-codes-ts) | 1 |
| [projects/guides-app/src/app/features/games/activities/events/utils/event-balance.ts](#types-projects-guides-app-src-app-features-games-activities-events-utils-event-balance-ts) | 3 |
| [projects/guides-app/src/app/features/games/activities/events/utils/event-calendar.ts](#types-projects-guides-app-src-app-features-games-activities-events-utils-event-calendar-ts) | 1 |
| [projects/guides-app/src/app/features/games/activities/events/utils/event-list.ts](#types-projects-guides-app-src-app-features-games-activities-events-utils-event-list-ts) | 1 |
| [projects/guides-app/src/app/features/games/activities/events/utils/event-move.ts](#types-projects-guides-app-src-app-features-games-activities-events-utils-event-move-ts) | 1 |
| [projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.ts](#types-projects-guides-app-src-app-features-games-activities-events-utils-event-schedule-preferences-ts) | 1 |
| [projects/guides-app/src/app/features/games/activities/events/utils/event-tasks.ts](#types-projects-guides-app-src-app-features-games-activities-events-utils-event-tasks-ts) | 1 |
| [projects/guides-app/src/app/features/games/activities/events/utils/event-view-preferences.ts](#types-projects-guides-app-src-app-features-games-activities-events-utils-event-view-preferences-ts) | 1 |
| [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details.ts](#types-projects-guides-app-src-app-features-games-collection-characters-components-character-details-character-details-ts) | 1 |
| [projects/guides-app/src/app/features/games/collection/characters/enums/characters.enum.ts](#types-projects-guides-app-src-app-features-games-collection-characters-enums-characters-enum-ts) | 2 |
| [projects/guides-app/src/app/features/games/collection/characters/types/character-display.type.ts](#types-projects-guides-app-src-app-features-games-collection-characters-types-character-display-type-ts) | 2 |
| [projects/guides-app/src/app/features/games/guides/story/state/story-position.store.ts](#types-projects-guides-app-src-app-features-games-guides-story-state-story-position-store-ts) | 1 |
| [projects/guides-app/src/app/features/games/guides/story/utils/story-requirement-links.ts](#types-projects-guides-app-src-app-features-games-guides-story-utils-story-requirement-links-ts) | 1 |
| [projects/guides-app/src/app/features/games/guides/story/utils/story-search.ts](#types-projects-guides-app-src-app-features-games-guides-story-utils-story-search-ts) | 1 |
| [projects/guides-app/src/app/features/games/progression/farming/state/farming-preferences.ts](#types-projects-guides-app-src-app-features-games-progression-farming-state-farming-preferences-ts) | 1 |
| [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts](#types-projects-guides-app-src-app-layouts-main-layout-components-sidebar-workspace-sidebar-ts) | 1 |
| [projects/guides-app/src/app/models/types/theme.type.ts](#types-projects-guides-app-src-app-models-types-theme-type-ts) | 2 |
| [projects/guides-app/src/app/shared/components/image-selector/image-library.ts](#types-projects-guides-app-src-app-shared-components-image-selector-image-library-ts) | 1 |
| [projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts](#types-projects-guides-app-src-app-shared-components-image-selector-image-selector-models-ts) | 4 |
| [projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts](#types-projects-guides-app-src-app-shared-components-image-selector-image-selector-presets-ts) | 1 |
| [projects/guides-app/src/app/shared/components/select/select.models.ts](#types-projects-guides-app-src-app-shared-components-select-select-models-ts) | 5 |
| [projects/lib/constants/gear-sources.constants.ts](#types-projects-lib-constants-gear-sources-constants-ts) | 1 |
| [projects/lib/constants/story-page-sources.constants.ts](#types-projects-lib-constants-story-page-sources-constants-ts) | 1 |
| [projects/lib/constants/story-video-sources.constants.ts](#types-projects-lib-constants-story-video-sources-constants-ts) | 1 |
| [projects/lib/enums/achievements.enum.ts](#types-projects-lib-enums-achievements-enum-ts) | 1 |
| [projects/lib/enums/equipment.enum.ts](#types-projects-lib-enums-equipment-enum-ts) | 1 |
| [projects/lib/enums/event-types.enum.ts](#types-projects-lib-enums-event-types-enum-ts) | 4 |
| [projects/lib/enums/games.enum.ts](#types-projects-lib-enums-games-enum-ts) | 3 |
| [projects/lib/enums/materials.enum.ts](#types-projects-lib-enums-materials-enum-ts) | 2 |
| [projects/lib/enums/story-tracking.enum.ts](#types-projects-lib-enums-story-tracking-enum-ts) | 3 |
| [projects/lib/types/achievements.type.ts](#types-projects-lib-types-achievements-type-ts) | 3 |
| [projects/lib/types/character-progress.type.ts](#types-projects-lib-types-character-progress-type-ts) | 3 |
| [projects/lib/types/character-rules.type.ts](#types-projects-lib-types-character-rules-type-ts) | 5 |
| [projects/lib/types/character.type.ts](#types-projects-lib-types-character-type-ts) | 7 |
| [projects/lib/types/collectibles.type.ts](#types-projects-lib-types-collectibles-type-ts) | 2 |
| [projects/lib/types/content-reference.type.ts](#types-projects-lib-types-content-reference-type-ts) | 2 |
| [projects/lib/types/content-review.type.ts](#types-projects-lib-types-content-review-type-ts) | 8 |
| [projects/lib/types/dashboard.type.ts](#types-projects-lib-types-dashboard-type-ts) | 6 |
| [projects/lib/types/data-collections.type.ts](#types-projects-lib-types-data-collections-type-ts) | 1 |
| [projects/lib/types/data-file.type.ts](#types-projects-lib-types-data-file-type-ts) | 2 |
| [projects/lib/types/equipment.type.ts](#types-projects-lib-types-equipment-type-ts) | 8 |
| [projects/lib/types/event-progress-migration.type.ts](#types-projects-lib-types-event-progress-migration-type-ts) | 1 |
| [projects/lib/types/events.type.ts](#types-projects-lib-types-events-type-ts) | 5 |
| [projects/lib/types/farming-config.type.ts](#types-projects-lib-types-farming-config-type-ts) | 5 |
| [projects/lib/types/farming.type.ts](#types-projects-lib-types-farming-type-ts) | 4 |
| [projects/lib/types/game-image.type.ts](#types-projects-lib-types-game-image-type-ts) | 3 |
| [projects/lib/types/game-library.type.ts](#types-projects-lib-types-game-library-type-ts) | 6 |
| [projects/lib/types/games.type.ts](#types-projects-lib-types-games-type-ts) | 4 |
| [projects/lib/types/gear-source.type.ts](#types-projects-lib-types-gear-source-type-ts) | 2 |
| [projects/lib/types/index.ts](#types-projects-lib-types-index-ts) | 0 |
| [projects/lib/types/inventory-progress.type.ts](#types-projects-lib-types-inventory-progress-type-ts) | 1 |
| [projects/lib/types/inventory.type.ts](#types-projects-lib-types-inventory-type-ts) | 7 |
| [projects/lib/types/item.type.ts](#types-projects-lib-types-item-type-ts) | 4 |
| [projects/lib/types/player-progress.type.ts](#types-projects-lib-types-player-progress-type-ts) | 2 |
| [projects/lib/types/progression-control.type.ts](#types-projects-lib-types-progression-control-type-ts) | 2 |
| [projects/lib/types/redemption-code.type.ts](#types-projects-lib-types-redemption-code-type-ts) | 1 |
| [projects/lib/types/story-checklist.type.ts](#types-projects-lib-types-story-checklist-type-ts) | 2 |
| [projects/lib/types/story-content.type.ts](#types-projects-lib-types-story-content-type-ts) | 1 |
| [projects/lib/types/story-context.type.ts](#types-projects-lib-types-story-context-type-ts) | 1 |
| [projects/lib/types/story-group.type.ts](#types-projects-lib-types-story-group-type-ts) | 3 |
| [projects/lib/types/story-link-source.type.ts](#types-projects-lib-types-story-link-source-type-ts) | 1 |
| [projects/lib/types/story-template.type.ts](#types-projects-lib-types-story-template-type-ts) | 2 |
| [projects/lib/types/team.type.ts](#types-projects-lib-types-team-type-ts) | 1 |
| [projects/lib/types/version.type.ts](#types-projects-lib-types-version-type-ts) | 1 |
| [projects/lib/types/workspace.type.ts](#types-projects-lib-types-workspace-type-ts) | 18 |
| [projects/lib/types/world-quest.type.ts](#types-projects-lib-types-world-quest-type-ts) | 3 |
| [projects/middleware/scripts/migrations/character-story-migration.ts](#types-projects-middleware-scripts-migrations-character-story-migration-ts) | 3 |
| [projects/middleware/scripts/migrations/entity-ids.ts](#types-projects-middleware-scripts-migrations-entity-ids-ts) | 3 |
| [projects/middleware/scripts/migrations/main-quest-migration.ts](#types-projects-middleware-scripts-migrations-main-quest-migration-ts) | 3 |
| [projects/middleware/src/app/app.types.ts](#types-projects-middleware-src-app-app-types-ts) | 3 |
| [projects/middleware/src/core/auth/auth.types.ts](#types-projects-middleware-src-core-auth-auth-types-ts) | 3 |
| [projects/middleware/src/modules/content-review/achievement-category-review.ts](#types-projects-middleware-src-modules-content-review-achievement-category-review-ts) | 1 |
| [projects/middleware/src/modules/content-review/content-review.repository.ts](#types-projects-middleware-src-modules-content-review-content-review-repository-ts) | 3 |
| [projects/middleware/src/modules/content-review/event-classification-review.ts](#types-projects-middleware-src-modules-content-review-event-classification-review-ts) | 1 |
| [projects/middleware/src/modules/content-review/objectives.ts](#types-projects-middleware-src-modules-content-review-objectives-ts) | 1 |
| [projects/middleware/src/modules/documents/character-document.ts](#types-projects-middleware-src-modules-documents-character-document-ts) | 3 |
| [projects/middleware/src/modules/documents/game-document.ts](#types-projects-middleware-src-modules-documents-game-document-ts) | 2 |
| [projects/middleware/src/modules/documents/main-quests/main-quest-document.ts](#types-projects-middleware-src-modules-documents-main-quests-main-quest-document-ts) | 1 |
| [projects/middleware/src/modules/documents/stored-document.types.ts](#types-projects-middleware-src-modules-documents-stored-document-types-ts) | 4 |
| [projects/middleware/src/modules/game-library/game-library.repository.ts](#types-projects-middleware-src-modules-game-library-game-library-repository-ts) | 1 |
| [projects/middleware/src/modules/images/image-category-migration.ts](#types-projects-middleware-src-modules-images-image-category-migration-ts) | 1 |
| [projects/middleware/src/modules/images/images.repository.ts](#types-projects-middleware-src-modules-images-images-repository-ts) | 1 |
| [projects/middleware/src/modules/progress/character-progress-document.ts](#types-projects-middleware-src-modules-progress-character-progress-document-ts) | 2 |
| [projects/middleware/src/modules/progress/progress.repository.ts](#types-projects-middleware-src-modules-progress-progress-repository-ts) | 1 |
| [projects/middleware/src/tests/helpers/cookie-auth.ts](#types-projects-middleware-src-tests-helpers-cookie-auth-ts) | 3 |

<!-- type-file:projects/common/characters/character-progression.ts -->
<a id="types-projects-common-characters-character-progression-ts"></a>
## [projects/common/characters/character-progression.ts](../../projects/common/characters/character-progression.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EquipmentProgressIssue | type | exported | 2 | [17](../../projects/common/characters/character-progression.ts#L17) |

<!-- type-file:projects/common/characters/character-story.ts -->
<a id="types-projects-common-characters-character-story-ts"></a>
## [projects/common/characters/character-story.ts](../../projects/common/characters/character-story.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | CharacterStorySource | type | local / ambient | 3 | [7](../../projects/common/characters/character-story.ts#L7) |

<!-- type-file:projects/common/dashboard/story-dashboard.ts -->
<a id="types-projects-common-dashboard-story-dashboard-ts"></a>
## [projects/common/dashboard/story-dashboard.ts](../../projects/common/dashboard/story-dashboard.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | StoryPosition | type | exported | 3 | [4](../../projects/common/dashboard/story-dashboard.ts#L4) |

<!-- type-file:projects/common/events/event-classification.ts -->
<a id="types-projects-common-events-event-classification-ts"></a>
## [projects/common/events/event-classification.ts](../../projects/common/events/event-classification.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EventReview | type | local / ambient | 3 | [28](../../projects/common/events/event-classification.ts#L28) |

<!-- type-file:projects/common/images/image-categories.ts -->
<a id="types-projects-common-images-image-categories-ts"></a>
## [projects/common/images/image-categories.ts](../../projects/common/images/image-categories.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | ImageUse | type | exported | 5 | [4](../../projects/common/images/image-categories.ts#L4) |

<!-- type-file:projects/common/inventory/inventory-crafting.ts -->
<a id="types-projects-common-inventory-inventory-crafting-ts"></a>
## [projects/common/inventory/inventory-crafting.ts](../../projects/common/inventory/inventory-crafting.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | CraftRequest | type | exported | 6 | [3](../../projects/common/inventory/inventory-crafting.ts#L3) |

<!-- type-file:projects/common/inventory/inventory-requirements.ts -->
<a id="types-projects-common-inventory-inventory-requirements-ts"></a>
## [projects/common/inventory/inventory-requirements.ts](../../projects/common/inventory/inventory-requirements.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | MaterialRequirementBreakdown | type | exported | 2 | [27](../../projects/common/inventory/inventory-requirements.ts#L27) |
| ☐ | InventoryItemView | type | exported | 10 | [28](../../projects/common/inventory/inventory-requirements.ts#L28) |

<!-- type-file:projects/common/quests/content-relationships.ts -->
<a id="types-projects-common-quests-content-relationships-ts"></a>
## [projects/common/quests/content-relationships.ts](../../projects/common/quests/content-relationships.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | ContentEdge | type | exported | 3 | [10](../../projects/common/quests/content-relationships.ts#L10) |

<!-- type-file:projects/common/quests/shared-progress.ts -->
<a id="types-projects-common-quests-shared-progress-ts"></a>
## [projects/common/quests/shared-progress.ts](../../projects/common/quests/shared-progress.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | States | type | local / ambient | 2 | [9](../../projects/common/quests/shared-progress.ts#L9) |
| ☐ | Slot | type | local / ambient | 1 | [10](../../projects/common/quests/shared-progress.ts#L10) |

<!-- type-file:projects/common/workspace/entity-id.ts -->
<a id="types-projects-common-workspace-entity-id-ts"></a>
## [projects/common/workspace/entity-id.ts](../../projects/common/workspace/entity-id.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EntityType | enum | exported | 95 | [3](../../projects/common/workspace/entity-id.ts#L3) |

<!-- type-file:projects/common/workspace/game-overview.ts -->
<a id="types-projects-common-workspace-game-overview-ts"></a>
## [projects/common/workspace/game-overview.ts](../../projects/common/workspace/game-overview.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | GameOverviewField | type | exported | 9 | [20](../../projects/common/workspace/game-overview.ts#L20) |

<!-- type-file:projects/data-parser/src/sync/achievement-source.ts -->
<a id="types-projects-data-parser-src-sync-achievement-source-ts"></a>
## [projects/data-parser/src/sync/achievement-source.ts](../../projects/data-parser/src/sync/achievement-source.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | AchievementSource | type | local / ambient | 3 | [14](../../projects/data-parser/src/sync/achievement-source.ts#L14) |
| ☐ | CategorySource | type | local / ambient | 5 | [25](../../projects/data-parser/src/sync/achievement-source.ts#L25) |
| ☐ | Dependencies | type | local / ambient | 2 | [126](../../projects/data-parser/src/sync/achievement-source.ts#L126) |

Re-exports:

- `export { GENSHIN_ACHIEVEMENT_SOURCE, HSR_ACHIEVEMENT_SOURCE } from '@lib/constants/achievement-sources.constants';`

<!-- type-file:projects/data-parser/src/sync/browser-source.ts -->
<a id="types-projects-data-parser-src-sync-browser-source-ts"></a>
## [projects/data-parser/src/sync/browser-source.ts](../../projects/data-parser/src/sync/browser-source.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | SourceCapture | type | exported | 4 | [14](../../projects/data-parser/src/sync/browser-source.ts#L14) |
| ☐ | BrowserOptions | type | local / ambient | 1 | [16](../../projects/data-parser/src/sync/browser-source.ts#L16) |

<!-- type-file:projects/data-parser/src/sync/collectible-review.ts -->
<a id="types-projects-data-parser-src-sync-collectible-review-ts"></a>
## [projects/data-parser/src/sync/collectible-review.ts](../../projects/data-parser/src/sync/collectible-review.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | CollectibleSource | type | exported | 4 | [19](../../projects/data-parser/src/sync/collectible-review.ts#L19) |
| ☐ | Dependencies | type | local / ambient | 1 | [33](../../projects/data-parser/src/sync/collectible-review.ts#L33) |

<!-- type-file:projects/data-parser/src/sync/endfield-items.ts -->
<a id="types-projects-data-parser-src-sync-endfield-items-ts"></a>
## [projects/data-parser/src/sync/endfield-items.ts](../../projects/data-parser/src/sync/endfield-items.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Directory | type | local / ambient | 2 | [118](../../projects/data-parser/src/sync/endfield-items.ts#L118) |
| ☐ | Item | type | local / ambient | 1 | [119](../../projects/data-parser/src/sync/endfield-items.ts#L119) |

<!-- type-file:projects/data-parser/src/sync/extract.ts -->
<a id="types-projects-data-parser-src-sync-extract-ts"></a>
## [projects/data-parser/src/sync/extract.ts](../../projects/data-parser/src/sync/extract.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EventExtraction | type | exported | 12 | [85](../../projects/data-parser/src/sync/extract.ts#L85) |

<!-- type-file:projects/data-parser/src/sync/game-sync.ts -->
<a id="types-projects-data-parser-src-sync-game-sync-ts"></a>
## [projects/data-parser/src/sync/game-sync.ts](../../projects/data-parser/src/sync/game-sync.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | CategoryReader | type | local / ambient | 1 | [14](../../projects/data-parser/src/sync/game-sync.ts#L14) |
| ☐ | Dependencies | type | local / ambient | 1 | [22](../../projects/data-parser/src/sync/game-sync.ts#L22) |

<!-- type-file:projects/data-parser/src/sync/gear-review.ts -->
<a id="types-projects-data-parser-src-sync-gear-review-ts"></a>
## [projects/data-parser/src/sync/gear-review.ts](../../projects/data-parser/src/sync/gear-review.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Dependencies | type | local / ambient | 1 | [94](../../projects/data-parser/src/sync/gear-review.ts#L94) |

<!-- type-file:projects/data-parser/src/sync/genshin-event-types.ts -->
<a id="types-projects-data-parser-src-sync-genshin-event-types-ts"></a>
## [projects/data-parser/src/sync/genshin-event-types.ts](../../projects/data-parser/src/sync/genshin-event-types.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Index | type | local / ambient | 5 | [23](../../projects/data-parser/src/sync/genshin-event-types.ts#L23) |

<!-- type-file:projects/data-parser/src/sync/index-sources.ts -->
<a id="types-projects-data-parser-src-sync-index-sources-ts"></a>
## [projects/data-parser/src/sync/index-sources.ts](../../projects/data-parser/src/sync/index-sources.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Source | type | local / ambient | 2 | [8](../../projects/data-parser/src/sync/index-sources.ts#L8) |
| ☐ | Registry | type | local / ambient | 1 | [9](../../projects/data-parser/src/sync/index-sources.ts#L9) |
| ☐ | Result | type | local / ambient | 2 | [10](../../projects/data-parser/src/sync/index-sources.ts#L10) |
| ☐ | Report | type | local / ambient | 2 | [11](../../projects/data-parser/src/sync/index-sources.ts#L11) |

<!-- type-file:projects/data-parser/src/sync/retry-queue.ts -->
<a id="types-projects-data-parser-src-sync-retry-queue-ts"></a>
## [projects/data-parser/src/sync/retry-queue.ts](../../projects/data-parser/src/sync/retry-queue.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Pending | type | local / ambient | 3 | [5](../../projects/data-parser/src/sync/retry-queue.ts#L5) |

<!-- type-file:projects/data-parser/src/sync/runner.ts -->
<a id="types-projects-data-parser-src-sync-runner-ts"></a>
## [projects/data-parser/src/sync/runner.ts](../../projects/data-parser/src/sync/runner.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Options | type | exported | 3 | [31](../../projects/data-parser/src/sync/runner.ts#L31) |

<!-- type-file:projects/data-parser/src/sync/source-adapters.ts -->
<a id="types-projects-data-parser-src-sync-source-adapters-ts"></a>
## [projects/data-parser/src/sync/source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | SourceDependencies | type | exported | 1 | [11](../../projects/data-parser/src/sync/source-adapters.ts#L11) |

<!-- type-file:projects/data-parser/src/sync/source-archive.ts -->
<a id="types-projects-data-parser-src-sync-source-archive-ts"></a>
## [projects/data-parser/src/sync/source-archive.ts](../../projects/data-parser/src/sync/source-archive.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Sources | type | local / ambient | 1 | [7](../../projects/data-parser/src/sync/source-archive.ts#L7) |
| ☐ | Snapshot | type | local / ambient | 4 | [8](../../projects/data-parser/src/sync/source-archive.ts#L8) |

<!-- type-file:projects/data-parser/src/sync/source-health.ts -->
<a id="types-projects-data-parser-src-sync-source-health-ts"></a>
## [projects/data-parser/src/sync/source-health.ts](../../projects/data-parser/src/sync/source-health.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Health | type | local / ambient | 4 | [9](../../projects/data-parser/src/sync/source-health.ts#L9) |

<!-- type-file:projects/data-parser/src/sync/story-source-review.ts -->
<a id="types-projects-data-parser-src-sync-story-source-review-ts"></a>
## [projects/data-parser/src/sync/story-source-review.ts](../../projects/data-parser/src/sync/story-source-review.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Dependencies | type | local / ambient | 4 | [11](../../projects/data-parser/src/sync/story-source-review.ts#L11) |

<!-- type-file:projects/data-parser/src/sync/types.ts -->
<a id="types-projects-data-parser-src-sync-types-ts"></a>
## [projects/data-parser/src/sync/types.ts](../../projects/data-parser/src/sync/types.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Recurrence | type | exported | 6 | [5](../../projects/data-parser/src/sync/types.ts#L5) |
| ☐ | GameProfile | type | exported | 4 | [16](../../projects/data-parser/src/sync/types.ts#L16) |
| ☐ | Link | type | exported | 9 | [23](../../projects/data-parser/src/sync/types.ts#L23) |
| ☐ | SourceImage | type | exported | 2 | [24](../../projects/data-parser/src/sync/types.ts#L24) |
| ☐ | Cell | type | exported | 8 | [25](../../projects/data-parser/src/sync/types.ts#L25) |
| ☐ | YouTubeListingScan | type | exported | 3 | [26](../../projects/data-parser/src/sync/types.ts#L26) |
| ☐ | SourcePage | type | exported | 95 | [27](../../projects/data-parser/src/sync/types.ts#L27) |
| ☐ | SkippedRow | type | exported | 3 | [35](../../projects/data-parser/src/sync/types.ts#L35) |
| ☐ | SourceOutcome | type | exported | 6 | [36](../../projects/data-parser/src/sync/types.ts#L36) |
| ☐ | GameReport | type | exported | 9 | [37](../../projects/data-parser/src/sync/types.ts#L37) |
| ☐ | ImportService | type | exported | 2 | [38](../../projects/data-parser/src/sync/types.ts#L38) |

<!-- type-file:projects/data-parser/src/sync/wuwa-event-types.ts -->
<a id="types-projects-data-parser-src-sync-wuwa-event-types-ts"></a>
## [projects/data-parser/src/sync/wuwa-event-types.ts](../../projects/data-parser/src/sync/wuwa-event-types.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Index | type | local / ambient | 5 | [31](../../projects/data-parser/src/sync/wuwa-event-types.ts#L31) |

<!-- type-file:projects/data-parser/src/sync/youtube-story-review.ts -->
<a id="types-projects-data-parser-src-sync-youtube-story-review-ts"></a>
## [projects/data-parser/src/sync/youtube-story-review.ts](../../projects/data-parser/src/sync/youtube-story-review.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Dependencies | type | local / ambient | 1 | [8](../../projects/data-parser/src/sync/youtube-story-review.ts#L8) |

<!-- type-file:projects/data-parser/src/sync/zzz-event-types.ts -->
<a id="types-projects-data-parser-src-sync-zzz-event-types-ts"></a>
## [projects/data-parser/src/sync/zzz-event-types.ts](../../projects/data-parser/src/sync/zzz-event-types.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Index | type | local / ambient | 4 | [33](../../projects/data-parser/src/sync/zzz-event-types.ts#L33) |

<!-- type-file:projects/data-parser/src/test/mocks/chalk.ts -->
<a id="types-projects-data-parser-src-test-mocks-chalk-ts"></a>
## [projects/data-parser/src/test/mocks/chalk.ts](../../projects/data-parser/src/test/mocks/chalk.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | ChalkFn | type | local / ambient | 2 | [1](../../projects/data-parser/src/test/mocks/chalk.ts#L1) |

<!-- type-file:projects/guides-app/src/app/core/auth/auth.store.ts -->
<a id="types-projects-guides-app-src-app-core-auth-auth-store-ts"></a>
## [projects/guides-app/src/app/core/auth/auth.store.ts](../../projects/guides-app/src/app/core/auth/auth.store.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Account | type | exported | 2 | [4](../../projects/guides-app/src/app/core/auth/auth.store.ts#L4) |

<!-- type-file:projects/guides-app/src/app/core/state/services/guest-progress-storage.ts -->
<a id="types-projects-guides-app-src-app-core-state-services-guest-progress-storage-ts"></a>
## [projects/guides-app/src/app/core/state/services/guest-progress-storage.ts](../../projects/guides-app/src/app/core/state/services/guest-progress-storage.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | State | type | local / ambient | 6 | [8](../../projects/guides-app/src/app/core/state/services/guest-progress-storage.ts#L8) |

<!-- type-file:projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts -->
<a id="types-projects-guides-app-src-app-features-administration-game-configuration-game-manager-ts"></a>
## [projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | GameManagementRequest | type | exported | 5 | [13](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts#L13) |
| ☐ | EditorTab | type | local / ambient | 3 | [14](../../projects/guides-app/src/app/features/administration/game-configuration/game-manager.ts#L14) |

<!-- type-file:projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.ts -->
<a id="types-projects-guides-app-src-app-features-games-activities-events-pages-events-redemption-codes-ts"></a>
## [projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.ts](../../projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Row | type | local / ambient | 4 | [6](../../projects/guides-app/src/app/features/games/activities/events/pages/events/redemption-codes.ts#L6) |

<!-- type-file:projects/guides-app/src/app/features/games/activities/events/utils/event-balance.ts -->
<a id="types-projects-guides-app-src-app-features-games-activities-events-utils-event-balance-ts"></a>
## [projects/guides-app/src/app/features/games/activities/events/utils/event-balance.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-balance.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Job | type | local / ambient | 10 | [9](../../projects/guides-app/src/app/features/games/activities/events/utils/event-balance.ts#L9) |
| ☐ | BalancedEvents | type | exported | 11 | [10](../../projects/guides-app/src/app/features/games/activities/events/utils/event-balance.ts#L10) |
| ☐ | BalanceOptions | type | exported | 2 | [11](../../projects/guides-app/src/app/features/games/activities/events/utils/event-balance.ts#L11) |

<!-- type-file:projects/guides-app/src/app/features/games/activities/events/utils/event-calendar.ts -->
<a id="types-projects-guides-app-src-app-features-games-activities-events-utils-event-calendar-ts"></a>
## [projects/guides-app/src/app/features/games/activities/events/utils/event-calendar.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-calendar.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EventDateRange | type | exported | 5 | [10](../../projects/guides-app/src/app/features/games/activities/events/utils/event-calendar.ts#L10) |

<!-- type-file:projects/guides-app/src/app/features/games/activities/events/utils/event-list.ts -->
<a id="types-projects-guides-app-src-app-features-games-activities-events-utils-event-list-ts"></a>
## [projects/guides-app/src/app/features/games/activities/events/utils/event-list.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-list.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EventGroupId | type | exported | 1 | [4](../../projects/guides-app/src/app/features/games/activities/events/utils/event-list.ts#L4) |

<!-- type-file:projects/guides-app/src/app/features/games/activities/events/utils/event-move.ts -->
<a id="types-projects-guides-app-src-app-features-games-activities-events-utils-event-move-ts"></a>
## [projects/guides-app/src/app/features/games/activities/events/utils/event-move.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-move.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EventMove | type | exported | 2 | [6](../../projects/guides-app/src/app/features/games/activities/events/utils/event-move.ts#L6) |

<!-- type-file:projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.ts -->
<a id="types-projects-guides-app-src-app-features-games-activities-events-utils-event-schedule-preferences-ts"></a>
## [projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EventSchedulePreferences | type | exported | 2 | [1](../../projects/guides-app/src/app/features/games/activities/events/utils/event-schedule-preferences.ts#L1) |

<!-- type-file:projects/guides-app/src/app/features/games/activities/events/utils/event-tasks.ts -->
<a id="types-projects-guides-app-src-app-features-games-activities-events-utils-event-tasks-ts"></a>
## [projects/guides-app/src/app/features/games/activities/events/utils/event-tasks.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-tasks.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | DashboardObjective | type | exported | 4 | [127](../../projects/guides-app/src/app/features/games/activities/events/utils/event-tasks.ts#L127) |

<!-- type-file:projects/guides-app/src/app/features/games/activities/events/utils/event-view-preferences.ts -->
<a id="types-projects-guides-app-src-app-features-games-activities-events-utils-event-view-preferences-ts"></a>
## [projects/guides-app/src/app/features/games/activities/events/utils/event-view-preferences.ts](../../projects/guides-app/src/app/features/games/activities/events/utils/event-view-preferences.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EventViewPreferences | type | exported | 2 | [3](../../projects/guides-app/src/app/features/games/activities/events/utils/event-view-preferences.ts#L3) |

<!-- type-file:projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details.ts -->
<a id="types-projects-guides-app-src-app-features-games-collection-characters-components-character-details-character-details-ts"></a>
## [projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details.ts](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EquipmentCopy | type | local / ambient | 4 | [29](../../projects/guides-app/src/app/features/games/collection/characters/components/character-details/character-details.ts#L29) |

<!-- type-file:projects/guides-app/src/app/features/games/collection/characters/enums/characters.enum.ts -->
<a id="types-projects-guides-app-src-app-features-games-collection-characters-enums-characters-enum-ts"></a>
## [projects/guides-app/src/app/features/games/collection/characters/enums/characters.enum.ts](../../projects/guides-app/src/app/features/games/collection/characters/enums/characters.enum.ts)

- [x] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☑ | CharacterOwnershipStatus | enum | exported | 10 | [1](../../projects/guides-app/src/app/features/games/collection/characters/enums/characters.enum.ts#L1) |
| ☑ | CharacterGoalStatus | enum | exported | 6 | [7](../../projects/guides-app/src/app/features/games/collection/characters/enums/characters.enum.ts#L7) |

<!-- type-file:projects/guides-app/src/app/features/games/collection/characters/types/character-display.type.ts -->
<a id="types-projects-guides-app-src-app-features-games-collection-characters-types-character-display-type-ts"></a>
## [projects/guides-app/src/app/features/games/collection/characters/types/character-display.type.ts](../../projects/guides-app/src/app/features/games/collection/characters/types/character-display.type.ts)

- [x] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☑ | CharacterCardViewModel | type | exported | 2 | [6](../../projects/guides-app/src/app/features/games/collection/characters/types/character-display.type.ts#L6) |
| ☑ | CharacterLevelViewModel | type | exported | 1 | [27](../../projects/guides-app/src/app/features/games/collection/characters/types/character-display.type.ts#L27) |

<!-- type-file:projects/guides-app/src/app/features/games/guides/story/state/story-position.store.ts -->
<a id="types-projects-guides-app-src-app-features-games-guides-story-state-story-position-store-ts"></a>
## [projects/guides-app/src/app/features/games/guides/story/state/story-position.store.ts](../../projects/guides-app/src/app/features/games/guides/story/state/story-position.store.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | StoryPosition | type | exported | 4 | [4](../../projects/guides-app/src/app/features/games/guides/story/state/story-position.store.ts#L4) |

<!-- type-file:projects/guides-app/src/app/features/games/guides/story/utils/story-requirement-links.ts -->
<a id="types-projects-guides-app-src-app-features-games-guides-story-utils-story-requirement-links-ts"></a>
## [projects/guides-app/src/app/features/games/guides/story/utils/story-requirement-links.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-requirement-links.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | RequirementLink | type | exported | 3 | [7](../../projects/guides-app/src/app/features/games/guides/story/utils/story-requirement-links.ts#L7) |

<!-- type-file:projects/guides-app/src/app/features/games/guides/story/utils/story-search.ts -->
<a id="types-projects-guides-app-src-app-features-games-guides-story-utils-story-search-ts"></a>
## [projects/guides-app/src/app/features/games/guides/story/utils/story-search.ts](../../projects/guides-app/src/app/features/games/guides/story/utils/story-search.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | StorySearchResult | type | exported | 5 | [5](../../projects/guides-app/src/app/features/games/guides/story/utils/story-search.ts#L5) |

<!-- type-file:projects/guides-app/src/app/features/games/progression/farming/state/farming-preferences.ts -->
<a id="types-projects-guides-app-src-app-features-games-progression-farming-state-farming-preferences-ts"></a>
## [projects/guides-app/src/app/features/games/progression/farming/state/farming-preferences.ts](../../projects/guides-app/src/app/features/games/progression/farming/state/farming-preferences.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | FarmingPreferences | type | exported | 4 | [1](../../projects/guides-app/src/app/features/games/progression/farming/state/farming-preferences.ts#L1) |

<!-- type-file:projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts -->
<a id="types-projects-guides-app-src-app-layouts-main-layout-components-sidebar-workspace-sidebar-ts"></a>
## [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | SidebarLink | type | exported | 1 | [9](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts#L9) |

<!-- type-file:projects/guides-app/src/app/models/types/theme.type.ts -->
<a id="types-projects-guides-app-src-app-models-types-theme-type-ts"></a>
## [projects/guides-app/src/app/models/types/theme.type.ts](../../projects/guides-app/src/app/models/types/theme.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | GlobalTheme | type | exported | 8 | [1](../../projects/guides-app/src/app/models/types/theme.type.ts#L1) |
| ☐ | GameTheme | type | exported | 5 | [2](../../projects/guides-app/src/app/models/types/theme.type.ts#L2) |

<!-- type-file:projects/guides-app/src/app/shared/components/image-selector/image-library.ts -->
<a id="types-projects-guides-app-src-app-shared-components-image-selector-image-library-ts"></a>
## [projects/guides-app/src/app/shared/components/image-selector/image-library.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-library.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | ImageSort | type | exported | 3 | [5](../../projects/guides-app/src/app/shared/components/image-selector/image-library.ts#L5) |

<!-- type-file:projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts -->
<a id="types-projects-guides-app-src-app-shared-components-image-selector-image-selector-models-ts"></a>
## [projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | ImageSelectorVariant | type | exported | 1 | [3](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts#L3) |
| ☐ | ImageSelectorConfig | type | exported | 10 | [5](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts#L5) |
| ☐ | ImageSelection | type | exported | 0 | [43](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts#L43) |
| ☐ | ImageSize | type | exported | 3 | [44](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts#L44) |

<!-- type-file:projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts -->
<a id="types-projects-guides-app-src-app-shared-components-image-selector-image-selector-presets-ts"></a>
## [projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | ImageSelectorPreset | type | exported | 3 | [26](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts#L26) |

<!-- type-file:projects/guides-app/src/app/shared/components/select/select.models.ts -->
<a id="types-projects-guides-app-src-app-shared-components-select-select-models-ts"></a>
## [projects/guides-app/src/app/shared/components/select/select.models.ts](../../projects/guides-app/src/app/shared/components/select/select.models.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | SelectIcon | type | exported | 2 | [4](../../projects/guides-app/src/app/shared/components/select/select.models.ts#L4) |
| ☐ | SelectOption | type | exported | 9 | [5](../../projects/guides-app/src/app/shared/components/select/select.models.ts#L5) |
| ☐ | SelectConfig | type | exported | 4 | [14](../../projects/guides-app/src/app/shared/components/select/select.models.ts#L14) |
| ☐ | SelectOptionContext | type | exported | 1 | [29](../../projects/guides-app/src/app/shared/components/select/select.models.ts#L29) |
| ☐ | SelectOptionTemplate | type | exported | 1 | [30](../../projects/guides-app/src/app/shared/components/select/select.models.ts#L30) |

<!-- type-file:projects/lib/constants/gear-sources.constants.ts -->
<a id="types-projects-lib-constants-gear-sources-constants-ts"></a>
## [projects/lib/constants/gear-sources.constants.ts](../../projects/lib/constants/gear-sources.constants.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | GearSource | type | exported | 2 | [9](../../projects/lib/constants/gear-sources.constants.ts#L9) |

<!-- type-file:projects/lib/constants/story-page-sources.constants.ts -->
<a id="types-projects-lib-constants-story-page-sources-constants-ts"></a>
## [projects/lib/constants/story-page-sources.constants.ts](../../projects/lib/constants/story-page-sources.constants.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | StoryPageSource | type | exported | 4 | [20](../../projects/lib/constants/story-page-sources.constants.ts#L20) |

<!-- type-file:projects/lib/constants/story-video-sources.constants.ts -->
<a id="types-projects-lib-constants-story-video-sources-constants-ts"></a>
## [projects/lib/constants/story-video-sources.constants.ts](../../projects/lib/constants/story-video-sources.constants.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | YouTubeStorySource | type | exported | 1 | [24](../../projects/lib/constants/story-video-sources.constants.ts#L24) |

<!-- type-file:projects/lib/enums/achievements.enum.ts -->
<a id="types-projects-lib-enums-achievements-enum-ts"></a>
## [projects/lib/enums/achievements.enum.ts](../../projects/lib/enums/achievements.enum.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | AchievementType | enum | exported | 12 | [1](../../projects/lib/enums/achievements.enum.ts#L1) |

<!-- type-file:projects/lib/enums/equipment.enum.ts -->
<a id="types-projects-lib-enums-equipment-enum-ts"></a>
## [projects/lib/enums/equipment.enum.ts](../../projects/lib/enums/equipment.enum.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EquipmentSystem | enum | exported | 1 | [1](../../projects/lib/enums/equipment.enum.ts#L1) |

<!-- type-file:projects/lib/enums/event-types.enum.ts -->
<a id="types-projects-lib-enums-event-types-enum-ts"></a>
## [projects/lib/enums/event-types.enum.ts](../../projects/lib/enums/event-types.enum.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EventTaskCategory | enum | exported | 17 | [2](../../projects/lib/enums/event-types.enum.ts#L2) |
| ☐ | EventType | enum | exported | 130 | [13](../../projects/lib/enums/event-types.enum.ts#L13) |
| ☐ | EventRecurrence | enum | exported | 158 | [23](../../projects/lib/enums/event-types.enum.ts#L23) |
| ☐ | EventAvailability | enum | exported | 99 | [33](../../projects/lib/enums/event-types.enum.ts#L33) |

<!-- type-file:projects/lib/enums/games.enum.ts -->
<a id="types-projects-lib-enums-games-enum-ts"></a>
## [projects/lib/enums/games.enum.ts](../../projects/lib/enums/games.enum.ts)

- [x] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☑ | GameFeature | enum | exported | 43 | [1](../../projects/lib/enums/games.enum.ts#L1) |
| ☑ | GameVisibility | enum | exported | 51 | [12](../../projects/lib/enums/games.enum.ts#L12) |
| ☐ | GameFeatureGroup | enum | exported | 10 | [17](../../projects/lib/enums/games.enum.ts#L17) |

<!-- type-file:projects/lib/enums/materials.enum.ts -->
<a id="types-projects-lib-enums-materials-enum-ts"></a>
## [projects/lib/enums/materials.enum.ts](../../projects/lib/enums/materials.enum.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | MaterialUsage | enum | exported | 18 | [1](../../projects/lib/enums/materials.enum.ts#L1) |
| ☐ | MaterialSourceType | enum | exported | 14 | [19](../../projects/lib/enums/materials.enum.ts#L19) |

<!-- type-file:projects/lib/enums/story-tracking.enum.ts -->
<a id="types-projects-lib-enums-story-tracking-enum-ts"></a>
## [projects/lib/enums/story-tracking.enum.ts](../../projects/lib/enums/story-tracking.enum.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | StoryTrackingMode | enum | exported | 18 | [1](../../projects/lib/enums/story-tracking.enum.ts#L1) |
| ☐ | StoryAvailability | enum | exported | 16 | [9](../../projects/lib/enums/story-tracking.enum.ts#L9) |
| ☐ | StoryRequirementType | enum | exported | 64 | [16](../../projects/lib/enums/story-tracking.enum.ts#L16) |

<!-- type-file:projects/lib/types/achievements.type.ts -->
<a id="types-projects-lib-types-achievements-type-ts"></a>
## [projects/lib/types/achievements.type.ts](../../projects/lib/types/achievements.type.ts)

- [x] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☑ | AchievementCategory | type | exported | 22 | [3](../../projects/lib/types/achievements.type.ts#L3) |
| ☑ | Achievement | type | exported | 10 | [16](../../projects/lib/types/achievements.type.ts#L16) |
| ☑ | AchievementReward | type | exported | 5 | [32](../../projects/lib/types/achievements.type.ts#L32) |

<!-- type-file:projects/lib/types/character-progress.type.ts -->
<a id="types-projects-lib-types-character-progress-type-ts"></a>
## [projects/lib/types/character-progress.type.ts](../../projects/lib/types/character-progress.type.ts)

- [x] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☑ | CharacterProgress | type | exported | 4 | [2](../../projects/lib/types/character-progress.type.ts#L2) |
| ☑ | CharacterProgression | type | exported | 3 | [14](../../projects/lib/types/character-progress.type.ts#L14) |
| ☑ | SkillProgression | type | exported | 1 | [24](../../projects/lib/types/character-progress.type.ts#L24) |

<!-- type-file:projects/lib/types/character-rules.type.ts -->
<a id="types-projects-lib-types-character-rules-type-ts"></a>
## [projects/lib/types/character-rules.type.ts](../../projects/lib/types/character-rules.type.ts)

- [x] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☑ | CharacterRules | type | exported | 5 | [6](../../projects/lib/types/character-rules.type.ts#L6) |
| ☐ | ExperienceTable | type | exported | 2 | [37](../../projects/lib/types/character-rules.type.ts#L37) |
| ☑ | AscensionRank | type | exported | 1 | [47](../../projects/lib/types/character-rules.type.ts#L47) |
| ☑ | CharacterRole | type | exported | 1 | [57](../../projects/lib/types/character-rules.type.ts#L57) |
| ☑ | SkillType | type | exported | 1 | [67](../../projects/lib/types/character-rules.type.ts#L67) |

<!-- type-file:projects/lib/types/character.type.ts -->
<a id="types-projects-lib-types-character-type-ts"></a>
## [projects/lib/types/character.type.ts](../../projects/lib/types/character.type.ts)

- [x] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☑ | Character | type | exported | 8 | [5](../../projects/lib/types/character.type.ts#L5) |
| ☑ | CharacterArt | type | exported | 3 | [31](../../projects/lib/types/character.type.ts#L31) |
| ☑ | CharacterGuide | type | exported | 2 | [37](../../projects/lib/types/character.type.ts#L37) |
| ☑ | CharacterAscension | type | exported | 1 | [42](../../projects/lib/types/character.type.ts#L42) |
| ☑ | CharacterEnhancement | type | exported | 1 | [47](../../projects/lib/types/character.type.ts#L47) |
| ☑ | Skill | type | exported | 6 | [61](../../projects/lib/types/character.type.ts#L61) |
| ☑ | SkillLevel | type | exported | 1 | [74](../../projects/lib/types/character.type.ts#L74) |

<!-- type-file:projects/lib/types/collectibles.type.ts -->
<a id="types-projects-lib-types-collectibles-type-ts"></a>
## [projects/lib/types/collectibles.type.ts](../../projects/lib/types/collectibles.type.ts)

- [x] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☑ | CollectibleCategory | type | exported | 6 | [1](../../projects/lib/types/collectibles.type.ts#L1) |
| ☑ | Collectible | type | exported | 2 | [12](../../projects/lib/types/collectibles.type.ts#L12) |

<!-- type-file:projects/lib/types/content-reference.type.ts -->
<a id="types-projects-lib-types-content-reference-type-ts"></a>
## [projects/lib/types/content-reference.type.ts](../../projects/lib/types/content-reference.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | ContentTarget | type | exported | 18 | [3](../../projects/lib/types/content-reference.type.ts#L3) |
| ☐ | ContentReference | type | exported | 6 | [10](../../projects/lib/types/content-reference.type.ts#L10) |

<!-- type-file:projects/lib/types/content-review.type.ts -->
<a id="types-projects-lib-types-content-review-type-ts"></a>
## [projects/lib/types/content-review.type.ts](../../projects/lib/types/content-review.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | ObjectiveBatch | type | exported | 3 | [4](../../projects/lib/types/content-review.type.ts#L4) |
| ☐ | ObjectiveReview | type | exported | 8 | [8](../../projects/lib/types/content-review.type.ts#L8) |
| ☐ | ObjectiveDecision | type | exported | 4 | [11](../../projects/lib/types/content-review.type.ts#L11) |
| ☐ | ContentReviewRow | type | exported | 8 | [17](../../projects/lib/types/content-review.type.ts#L17) |
| ☐ | ContentReviewData | type | exported | 23 | [31](../../projects/lib/types/content-review.type.ts#L31) |
| ☐ | CollectibleSourceReview | type | exported | 13 | [40](../../projects/lib/types/content-review.type.ts#L40) |
| ☐ | YouTubeStoryReview | type | exported | 19 | [54](../../projects/lib/types/content-review.type.ts#L54) |
| ☐ | StorySourceReview | type | exported | 19 | [73](../../projects/lib/types/content-review.type.ts#L73) |

<!-- type-file:projects/lib/types/dashboard.type.ts -->
<a id="types-projects-lib-types-dashboard-type-ts"></a>
## [projects/lib/types/dashboard.type.ts](../../projects/lib/types/dashboard.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | DashboardProgress | type | exported | 10 | [5](../../projects/lib/types/dashboard.type.ts#L5) |
| ☐ | DashboardLink | type | exported | 6 | [6](../../projects/lib/types/dashboard.type.ts#L6) |
| ☐ | DashboardPlan | type | exported | 2 | [7](../../projects/lib/types/dashboard.type.ts#L7) |
| ☐ | DashboardGame | type | exported | 7 | [8](../../projects/lib/types/dashboard.type.ts#L8) |
| ☐ | DashboardSummary | type | exported | 8 | [28](../../projects/lib/types/dashboard.type.ts#L28) |
| ☐ | DashboardEvents | type | exported | 6 | [30](../../projects/lib/types/dashboard.type.ts#L30) |

<!-- type-file:projects/lib/types/data-collections.type.ts -->
<a id="types-projects-lib-types-data-collections-type-ts"></a>
## [projects/lib/types/data-collections.type.ts](../../projects/lib/types/data-collections.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | RootDocument | type | exported | 8 | [4](../../projects/lib/types/data-collections.type.ts#L4) |

<!-- type-file:projects/lib/types/data-file.type.ts -->
<a id="types-projects-lib-types-data-file-type-ts"></a>
## [projects/lib/types/data-file.type.ts](../../projects/lib/types/data-file.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | DataFile | type | exported | 11 | [1](../../projects/lib/types/data-file.type.ts#L1) |
| ☐ | DataSource | type | exported | 2 | [10](../../projects/lib/types/data-file.type.ts#L10) |

<!-- type-file:projects/lib/types/equipment.type.ts -->
<a id="types-projects-lib-types-equipment-type-ts"></a>
## [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts)

- [x] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☑ | EquipmentStat | type | exported | 4 | [3](../../projects/lib/types/equipment.type.ts#L3) |
| ☑ | EquipmentDefinition | type | exported | 3 | [5](../../projects/lib/types/equipment.type.ts#L5) |
| ☑ | EquipmentInstance | type | exported | 8 | [14](../../projects/lib/types/equipment.type.ts#L14) |
| ☑ | Equipment | type | exported | 0 | [25](../../projects/lib/types/equipment.type.ts#L25) |
| ☑ | EquipmentCategory | type | exported | 1 | [39](../../projects/lib/types/equipment.type.ts#L39) |
| ☑ | EquipmentSlot | type | exported | 2 | [45](../../projects/lib/types/equipment.type.ts#L45) |
| ☑ | EquipmentSet | type | exported | 0 | [56](../../projects/lib/types/equipment.type.ts#L56) |
| ☐ | EquipmentProgression | type | exported | 2 | [68](../../projects/lib/types/equipment.type.ts#L68) |

<!-- type-file:projects/lib/types/event-progress-migration.type.ts -->
<a id="types-projects-lib-types-event-progress-migration-type-ts"></a>
## [projects/lib/types/event-progress-migration.type.ts](../../projects/lib/types/event-progress-migration.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EventProgressAliases | type | exported | 3 | [2](../../projects/lib/types/event-progress-migration.type.ts#L2) |

<!-- type-file:projects/lib/types/events.type.ts -->
<a id="types-projects-lib-types-events-type-ts"></a>
## [projects/lib/types/events.type.ts](../../projects/lib/types/events.type.ts)

- [x] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EventTask | type | exported | 2 | [6](../../projects/lib/types/events.type.ts#L6) |
| ☐ | EventTaskDraft | type | exported | 3 | [12](../../projects/lib/types/events.type.ts#L12) |
| ☑ | Event | type | exported | 103 | [19](../../projects/lib/types/events.type.ts#L19) |
| ☑ | EventClassification | type | exported | 5 | [36](../../projects/lib/types/events.type.ts#L36) |
| ☑ | EventSchedule | type | exported | 2 | [43](../../projects/lib/types/events.type.ts#L43) |

<!-- type-file:projects/lib/types/farming-config.type.ts -->
<a id="types-projects-lib-types-farming-config-type-ts"></a>
## [projects/lib/types/farming-config.type.ts](../../projects/lib/types/farming-config.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | MaterialCost | type | exported | 2 | [2](../../projects/lib/types/farming-config.type.ts#L2) |
| ☐ | UpgradeRecipe | type | exported | 9 | [3](../../projects/lib/types/farming-config.type.ts#L3) |
| ☐ | FarmingSource | type | exported | 8 | [10](../../projects/lib/types/farming-config.type.ts#L10) |
| ☐ | FarmingServer | type | exported | 4 | [21](../../projects/lib/types/farming-config.type.ts#L21) |
| ☐ | FarmingConfig | type | exported | 6 | [28](../../projects/lib/types/farming-config.type.ts#L28) |

<!-- type-file:projects/lib/types/farming.type.ts -->
<a id="types-projects-lib-types-farming-type-ts"></a>
## [projects/lib/types/farming.type.ts](../../projects/lib/types/farming.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | CostIssue | type | exported | 2 | [4](../../projects/lib/types/farming.type.ts#L4) |
| ☐ | CharacterCost | type | exported | 3 | [5](../../projects/lib/types/farming.type.ts#L5) |
| ☐ | FarmingMaterial | type | exported | 8 | [6](../../projects/lib/types/farming.type.ts#L6) |
| ☐ | FarmingGroup | type | exported | 3 | [14](../../projects/lib/types/farming.type.ts#L14) |

<!-- type-file:projects/lib/types/game-image.type.ts -->
<a id="types-projects-lib-types-game-image-type-ts"></a>
## [projects/lib/types/game-image.type.ts](../../projects/lib/types/game-image.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | ImageCategory | type | exported | 21 | [3](../../projects/lib/types/game-image.type.ts#L3) |
| ☐ | ImageDetails | type | exported | 13 | [4](../../projects/lib/types/game-image.type.ts#L4) |
| ☐ | GameImage | type | exported | 29 | [15](../../projects/lib/types/game-image.type.ts#L15) |

<!-- type-file:projects/lib/types/game-library.type.ts -->
<a id="types-projects-lib-types-game-library-type-ts"></a>
## [projects/lib/types/game-library.type.ts](../../projects/lib/types/game-library.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | GameLibraryView | type | exported | 0 | [1](../../projects/lib/types/game-library.type.ts#L1) |
| ☐ | GameLibrarySort | type | exported | 2 | [2](../../projects/lib/types/game-library.type.ts#L2) |
| ☐ | GameLibraryPreferences | type | exported | 1 | [3](../../projects/lib/types/game-library.type.ts#L3) |
| ☐ | UserGamePreference | type | exported | 4 | [7](../../projects/lib/types/game-library.type.ts#L7) |
| ☐ | UserGameCollection | type | exported | 6 | [8](../../projects/lib/types/game-library.type.ts#L8) |
| ☐ | UserGameLibrary | type | exported | 21 | [10](../../projects/lib/types/game-library.type.ts#L10) |

<!-- type-file:projects/lib/types/games.type.ts -->
<a id="types-projects-lib-types-games-type-ts"></a>
## [projects/lib/types/games.type.ts](../../projects/lib/types/games.type.ts)

- [x] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☑ | GameDocument | type | exported | 6 | [14](../../projects/lib/types/games.type.ts#L14) |
| ☑ | GameConfiguration | type | exported | 2 | [35](../../projects/lib/types/games.type.ts#L35) |
| ☑ | GameFeatureConfig | type | exported | 1 | [54](../../projects/lib/types/games.type.ts#L54) |
| ☑ | GameRegistration | type | exported | 51 | [64](../../projects/lib/types/games.type.ts#L64) |

<!-- type-file:projects/lib/types/gear-source.type.ts -->
<a id="types-projects-lib-types-gear-source-type-ts"></a>
## [projects/lib/types/gear-source.type.ts](../../projects/lib/types/gear-source.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | GearSourceItem | type | exported | 11 | [5](../../projects/lib/types/gear-source.type.ts#L5) |
| ☐ | GearSourceReview | type | exported | 13 | [20](../../projects/lib/types/gear-source.type.ts#L20) |

<!-- type-file:projects/lib/types/index.ts -->
<a id="types-projects-lib-types-index-ts"></a>
## [projects/lib/types/index.ts](../../projects/lib/types/index.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| — | No direct declarations; export surface only | — | — | — | — |

Re-exports:

- `export type * from "@lib/types/achievements.type";`
- `export type * from "@lib/types/character.type";`
- `export type * from "@lib/types/character-rules.type";`
- `export type * from "@lib/types/character-progress.type";`
- `export type * from "@lib/types/item.type";`
- `export type * from "@lib/types/equipment.type";`
- `export type * from "@lib/types/data-collections.type";`
- `export type * from "@lib/types/events.type";`
- `export type * from "@lib/types/data-file.type";`
- `export type * from "@lib/types/farming-config.type";`
- `export type * from "@lib/types/farming.type";`
- `export type * from "@lib/types/game-image.type";`
- `export type * from "@lib/types/player-progress.type";`
- `export type * from "@lib/types/story-content.type";`
- `export type * from "@lib/types/story-context.type";`
- `export type * from "@lib/types/story-group.type";`
- `export type * from "@lib/types/story-template.type";`
- `export type * from "@lib/types/team.type";`
- `export type * from "@lib/types/workspace.type";`
- `export type * from "@lib/types/world-quest.type";`
- `export type * from "@lib/types/games.type";`
- `export type * from "@lib/types/game-library.type";`
- `export type * from "@lib/types/version.type";`
- `export type * from "@lib/types/dashboard.type";`
- `export type * from "@lib/types/collectibles.type";`
- `export type * from "@lib/types/gear-source.type";`
- `export type * from "@lib/types/inventory-progress.type";`
- `export type * from "@lib/types/story-checklist.type";`
- `export type * from "./inventory.type";`

<!-- type-file:projects/lib/types/inventory-progress.type.ts -->
<a id="types-projects-lib-types-inventory-progress-type-ts"></a>
## [projects/lib/types/inventory-progress.type.ts](../../projects/lib/types/inventory-progress.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | InventoryProgress | type | exported | 1 | [1](../../projects/lib/types/inventory-progress.type.ts#L1) |

<!-- type-file:projects/lib/types/inventory.type.ts -->
<a id="types-projects-lib-types-inventory-type-ts"></a>
## [projects/lib/types/inventory.type.ts](../../projects/lib/types/inventory.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Inventory | type | exported | 24 | [5](../../projects/lib/types/inventory.type.ts#L5) |
| ☐ | InventoryCategory | type | exported | 2 | [13](../../projects/lib/types/inventory.type.ts#L13) |
| ☐ | Material | type | exported | 6 | [23](../../projects/lib/types/inventory.type.ts#L23) |
| ☐ | MaterialExperience | type | exported | 1 | [46](../../projects/lib/types/inventory.type.ts#L46) |
| ☐ | MaterialFamily | type | exported | 1 | [53](../../projects/lib/types/inventory.type.ts#L53) |
| ☐ | MaterialSource | type | exported | 2 | [61](../../projects/lib/types/inventory.type.ts#L61) |
| ☐ | MaterialRecipe | type | exported | 4 | [73](../../projects/lib/types/inventory.type.ts#L73) |

<!-- type-file:projects/lib/types/item.type.ts -->
<a id="types-projects-lib-types-item-type-ts"></a>
## [projects/lib/types/item.type.ts](../../projects/lib/types/item.type.ts)

- [x] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☑ | ItemRequirement | type | exported | 8 | [2](../../projects/lib/types/item.type.ts#L2) |
| ☑ | Rarity | type | exported | 2 | [7](../../projects/lib/types/item.type.ts#L7) |
| ☑ | WeaponType | type | exported | 1 | [16](../../projects/lib/types/item.type.ts#L16) |
| ☑ | DamageType | type | exported | 1 | [22](../../projects/lib/types/item.type.ts#L22) |

<!-- type-file:projects/lib/types/player-progress.type.ts -->
<a id="types-projects-lib-types-player-progress-type-ts"></a>
## [projects/lib/types/player-progress.type.ts](../../projects/lib/types/player-progress.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | GameProgressDates | type | exported | 5 | [4](../../projects/lib/types/player-progress.type.ts#L4) |
| ☐ | ProgressSnapshot | type | exported | 22 | [5](../../projects/lib/types/player-progress.type.ts#L5) |

<!-- type-file:projects/lib/types/progression-control.type.ts -->
<a id="types-projects-lib-types-progression-control-type-ts"></a>
## [projects/lib/types/progression-control.type.ts](../../projects/lib/types/progression-control.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | ControlValues | type | exported | 13 | [2](../../projects/lib/types/progression-control.type.ts#L2) |
| ☐ | ProgressionTrackDefinition | type | exported | 31 | [12](../../projects/lib/types/progression-control.type.ts#L12) |

<!-- type-file:projects/lib/types/redemption-code.type.ts -->
<a id="types-projects-lib-types-redemption-code-type-ts"></a>
## [projects/lib/types/redemption-code.type.ts](../../projects/lib/types/redemption-code.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | RedemptionCode | type | exported | 4 | [1](../../projects/lib/types/redemption-code.type.ts#L1) |

<!-- type-file:projects/lib/types/story-checklist.type.ts -->
<a id="types-projects-lib-types-story-checklist-type-ts"></a>
## [projects/lib/types/story-checklist.type.ts](../../projects/lib/types/story-checklist.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | StoryChecklist | type | exported | 17 | [2](../../projects/lib/types/story-checklist.type.ts#L2) |
| ☐ | StoryChecklistEntry | type | exported | 13 | [16](../../projects/lib/types/story-checklist.type.ts#L16) |

<!-- type-file:projects/lib/types/story-content.type.ts -->
<a id="types-projects-lib-types-story-content-type-ts"></a>
## [projects/lib/types/story-content.type.ts](../../projects/lib/types/story-content.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | StoryContentType | type | exported | 3 | [3](../../projects/lib/types/story-content.type.ts#L3) |

<!-- type-file:projects/lib/types/story-context.type.ts -->
<a id="types-projects-lib-types-story-context-type-ts"></a>
## [projects/lib/types/story-context.type.ts](../../projects/lib/types/story-context.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | StoryContext | type | exported | 21 | [4](../../projects/lib/types/story-context.type.ts#L4) |

<!-- type-file:projects/lib/types/story-group.type.ts -->
<a id="types-projects-lib-types-story-group-type-ts"></a>
## [projects/lib/types/story-group.type.ts](../../projects/lib/types/story-group.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | ChainRequirement | type | exported | 8 | [6](../../projects/lib/types/story-group.type.ts#L6) |
| ☐ | StoryRoute | type | exported | 12 | [12](../../projects/lib/types/story-group.type.ts#L12) |
| ☐ | StoryGroup | type | exported | 26 | [24](../../projects/lib/types/story-group.type.ts#L24) |

<!-- type-file:projects/lib/types/story-link-source.type.ts -->
<a id="types-projects-lib-types-story-link-source-type-ts"></a>
## [projects/lib/types/story-link-source.type.ts](../../projects/lib/types/story-link-source.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | StoryLinkSource | type | exported | 1 | [3](../../projects/lib/types/story-link-source.type.ts#L3) |

<!-- type-file:projects/lib/types/story-template.type.ts -->
<a id="types-projects-lib-types-story-template-type-ts"></a>
## [projects/lib/types/story-template.type.ts](../../projects/lib/types/story-template.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | StoryTableRow | type | exported | 98 | [5](../../projects/lib/types/story-template.type.ts#L5) |
| ☐ | PatchOverview | type | exported | 67 | [31](../../projects/lib/types/story-template.type.ts#L31) |

<!-- type-file:projects/lib/types/team.type.ts -->
<a id="types-projects-lib-types-team-type-ts"></a>
## [projects/lib/types/team.type.ts](../../projects/lib/types/team.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Team | type | exported | 18 | [1](../../projects/lib/types/team.type.ts#L1) |

<!-- type-file:projects/lib/types/version.type.ts -->
<a id="types-projects-lib-types-version-type-ts"></a>
## [projects/lib/types/version.type.ts](../../projects/lib/types/version.type.ts)

- [x] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☑ | Version | type | exported | 20 | [4](../../projects/lib/types/version.type.ts#L4) |

<!-- type-file:projects/lib/types/workspace.type.ts -->
<a id="types-projects-lib-types-workspace-type-ts"></a>
## [projects/lib/types/workspace.type.ts](../../projects/lib/types/workspace.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | CharacterResource | type | exported | 6 | [18](../../projects/lib/types/workspace.type.ts#L18) |
| ☐ | WorkspaceCharacterSkill | type | exported | 9 | [25](../../projects/lib/types/workspace.type.ts#L25) |
| ☐ | WorkspaceCharacterDefinition | type | exported | 16 | [27](../../projects/lib/types/workspace.type.ts#L27) |
| ☐ | WorkspaceCharacterRules | type | exported | 79 | [44](../../projects/lib/types/workspace.type.ts#L44) |
| ☐ | WorkspaceCharacterCollection | type | exported | 17 | [61](../../projects/lib/types/workspace.type.ts#L61) |
| ☐ | Kind | type | exported | 7 | [63](../../projects/lib/types/workspace.type.ts#L63) |
| ☐ | Entry | type | exported | 449 | [74](../../projects/lib/types/workspace.type.ts#L74) |
| ☐ | PlayerState | type | exported | 84 | [123](../../projects/lib/types/workspace.type.ts#L123) |
| ☐ | DomainField | type | local / ambient | 3 | [136](../../projects/lib/types/workspace.type.ts#L136) |
| ☐ | CatalogFields | type | local / ambient | 5 | [138](../../projects/lib/types/workspace.type.ts#L138) |
| ☐ | DomainFields | type | local / ambient | 5 | [139](../../projects/lib/types/workspace.type.ts#L139) |
| ☐ | CharacterCatalogEntry | type | exported | 8 | [140](../../projects/lib/types/workspace.type.ts#L140) |
| ☐ | EventCatalogEntry | type | exported | 3 | [141](../../projects/lib/types/workspace.type.ts#L141) |
| ☐ | StoryCatalogEntry | type | exported | 1 | [142](../../projects/lib/types/workspace.type.ts#L142) |
| ☐ | InventoryCatalogEntry | type | exported | 4 | [143](../../projects/lib/types/workspace.type.ts#L143) |
| ☐ | OtherCatalogEntry | type | local / ambient | 1 | [144](../../projects/lib/types/workspace.type.ts#L144) |
| ☐ | CatalogEntry | type | exported | 92 | [145](../../projects/lib/types/workspace.type.ts#L145) |
| ☐ | GameSnapshot | type | exported | 23 | [146](../../projects/lib/types/workspace.type.ts#L146) |

<!-- type-file:projects/lib/types/world-quest.type.ts -->
<a id="types-projects-lib-types-world-quest-type-ts"></a>
## [projects/lib/types/world-quest.type.ts](../../projects/lib/types/world-quest.type.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | WorldQuestGroupType | type | exported | 3 | [2](../../projects/lib/types/world-quest.type.ts#L2) |
| ☐ | WorldQuestSection | type | exported | 4 | [4](../../projects/lib/types/world-quest.type.ts#L4) |
| ☐ | WorldQuestGroup | type | exported | 1 | [11](../../projects/lib/types/world-quest.type.ts#L11) |

<!-- type-file:projects/middleware/scripts/migrations/character-story-migration.ts -->
<a id="types-projects-middleware-scripts-migrations-character-story-migration-ts"></a>
## [projects/middleware/scripts/migrations/character-story-migration.ts](../../projects/middleware/scripts/migrations/character-story-migration.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Document | type | local / ambient | 9 | [7](../../projects/middleware/scripts/migrations/character-story-migration.ts#L7) |
| ☐ | BackupCollection | type | local / ambient | 2 | [11](../../projects/middleware/scripts/migrations/character-story-migration.ts#L11) |
| ☐ | BackupManifest | type | local / ambient | 1 | [12](../../projects/middleware/scripts/migrations/character-story-migration.ts#L12) |

<!-- type-file:projects/middleware/scripts/migrations/entity-ids.ts -->
<a id="types-projects-middleware-scripts-migrations-entity-ids-ts"></a>
## [projects/middleware/scripts/migrations/entity-ids.ts](../../projects/middleware/scripts/migrations/entity-ids.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | CatalogData | type | local / ambient | 3 | [14](../../projects/middleware/scripts/migrations/entity-ids.ts#L14) |
| ☐ | Game | type | local / ambient | 1 | [15](../../projects/middleware/scripts/migrations/entity-ids.ts#L15) |
| ☐ | Change | type | local / ambient | 2 | [87](../../projects/middleware/scripts/migrations/entity-ids.ts#L87) |

<!-- type-file:projects/middleware/scripts/migrations/main-quest-migration.ts -->
<a id="types-projects-middleware-scripts-migrations-main-quest-migration-ts"></a>
## [projects/middleware/scripts/migrations/main-quest-migration.ts](../../projects/middleware/scripts/migrations/main-quest-migration.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Document | type | local / ambient | 6 | [7](../../projects/middleware/scripts/migrations/main-quest-migration.ts#L7) |
| ☐ | BackupCollection | type | local / ambient | 2 | [11](../../projects/middleware/scripts/migrations/main-quest-migration.ts#L11) |
| ☐ | BackupManifest | type | local / ambient | 1 | [12](../../projects/middleware/scripts/migrations/main-quest-migration.ts#L12) |

<!-- type-file:projects/middleware/src/app/app.types.ts -->
<a id="types-projects-middleware-src-app-app-types-ts"></a>
## [projects/middleware/src/app/app.types.ts](../../projects/middleware/src/app/app.types.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | CatalogRepository | type | exported | 17 | [8](../../projects/middleware/src/app/app.types.ts#L8) |
| ☐ | AccountProgressRepository | type | exported | 11 | [9](../../projects/middleware/src/app/app.types.ts#L9) |
| ☐ | ApiDependencies | type | exported | 14 | [10](../../projects/middleware/src/app/app.types.ts#L10) |

<!-- type-file:projects/middleware/src/core/auth/auth.types.ts -->
<a id="types-projects-middleware-src-core-auth-auth-types-ts"></a>
## [projects/middleware/src/core/auth/auth.types.ts](../../projects/middleware/src/core/auth/auth.types.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Identity | type | exported | 9 | [3](../../projects/middleware/src/core/auth/auth.types.ts#L3) |
| ☐ | Security | type | exported | 8 | [4](../../projects/middleware/src/core/auth/auth.types.ts#L4) |
| ☐ | Auth0Config | type | exported | 2 | [9](../../projects/middleware/src/core/auth/auth.types.ts#L9) |

<!-- type-file:projects/middleware/src/modules/content-review/achievement-category-review.ts -->
<a id="types-projects-middleware-src-modules-content-review-achievement-category-review-ts"></a>
## [projects/middleware/src/modules/content-review/achievement-category-review.ts](../../projects/middleware/src/modules/content-review/achievement-category-review.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | AchievementSnapshot | type | local / ambient | 1 | [5](../../projects/middleware/src/modules/content-review/achievement-category-review.ts#L5) |

<!-- type-file:projects/middleware/src/modules/content-review/content-review.repository.ts -->
<a id="types-projects-middleware-src-modules-content-review-content-review-repository-ts"></a>
## [projects/middleware/src/modules/content-review/content-review.repository.ts](../../projects/middleware/src/modules/content-review/content-review.repository.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Registry | type | local / ambient | 1 | [8](../../projects/middleware/src/modules/content-review/content-review.repository.ts#L8) |
| ☐ | Scan | type | local / ambient | 2 | [9](../../projects/middleware/src/modules/content-review/content-review.repository.ts#L9) |
| ☐ | Capture | type | local / ambient | 3 | [10](../../projects/middleware/src/modules/content-review/content-review.repository.ts#L10) |

<!-- type-file:projects/middleware/src/modules/content-review/event-classification-review.ts -->
<a id="types-projects-middleware-src-modules-content-review-event-classification-review-ts"></a>
## [projects/middleware/src/modules/content-review/event-classification-review.ts](../../projects/middleware/src/modules/content-review/event-classification-review.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | EventCatalog | type | local / ambient | 1 | [7](../../projects/middleware/src/modules/content-review/event-classification-review.ts#L7) |

<!-- type-file:projects/middleware/src/modules/content-review/objectives.ts -->
<a id="types-projects-middleware-src-modules-content-review-objectives-ts"></a>
## [projects/middleware/src/modules/content-review/objectives.ts](../../projects/middleware/src/modules/content-review/objectives.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Inbox | type | exported | 7 | [7](../../projects/middleware/src/modules/content-review/objectives.ts#L7) |

<!-- type-file:projects/middleware/src/modules/documents/character-document.ts -->
<a id="types-projects-middleware-src-modules-documents-character-document-ts"></a>
## [projects/middleware/src/modules/documents/character-document.ts](../../projects/middleware/src/modules/documents/character-document.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | StoredRules | type | exported | 9 | [9](../../projects/middleware/src/modules/documents/character-document.ts#L9) |
| ☐ | StoredSkill | type | local / ambient | 5 | [16](../../projects/middleware/src/modules/documents/character-document.ts#L16) |
| ☐ | StoredCharacter | type | exported | 10 | [17](../../projects/middleware/src/modules/documents/character-document.ts#L17) |

<!-- type-file:projects/middleware/src/modules/documents/game-document.ts -->
<a id="types-projects-middleware-src-modules-documents-game-document-ts"></a>
## [projects/middleware/src/modules/documents/game-document.ts](../../projects/middleware/src/modules/documents/game-document.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Document | type | local / ambient | 8 | [5](../../projects/middleware/src/modules/documents/game-document.ts#L5) |
| ☐ | GameArrays | type | local / ambient | 4 | [6](../../projects/middleware/src/modules/documents/game-document.ts#L6) |

<!-- type-file:projects/middleware/src/modules/documents/main-quests/main-quest-document.ts -->
<a id="types-projects-middleware-src-modules-documents-main-quests-main-quest-document-ts"></a>
## [projects/middleware/src/modules/documents/main-quests/main-quest-document.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest-document.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | Document | type | local / ambient | 1 | [5](../../projects/middleware/src/modules/documents/main-quests/main-quest-document.ts#L5) |

<!-- type-file:projects/middleware/src/modules/documents/stored-document.types.ts -->
<a id="types-projects-middleware-src-modules-documents-stored-document-types-ts"></a>
## [projects/middleware/src/modules/documents/stored-document.types.ts](../../projects/middleware/src/modules/documents/stored-document.types.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | StoredStory | type | exported | 13 | [7](../../projects/middleware/src/modules/documents/stored-document.types.ts#L7) |
| ☐ | StoredEvent | type | exported | 2 | [25](../../projects/middleware/src/modules/documents/stored-document.types.ts#L25) |
| ☐ | StoredGameDocument | type | exported | 3 | [27](../../projects/middleware/src/modules/documents/stored-document.types.ts#L27) |
| ☐ | StoredQuestEntry | type | exported | 4 | [42](../../projects/middleware/src/modules/documents/stored-document.types.ts#L42) |

<!-- type-file:projects/middleware/src/modules/game-library/game-library.repository.ts -->
<a id="types-projects-middleware-src-modules-game-library-game-library-repository-ts"></a>
## [projects/middleware/src/modules/game-library/game-library.repository.ts](../../projects/middleware/src/modules/game-library/game-library.repository.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | LibraryDocument | type | exported | 7 | [5](../../projects/middleware/src/modules/game-library/game-library.repository.ts#L5) |

<!-- type-file:projects/middleware/src/modules/images/image-category-migration.ts -->
<a id="types-projects-middleware-src-modules-images-image-category-migration-ts"></a>
## [projects/middleware/src/modules/images/image-category-migration.ts](../../projects/middleware/src/modules/images/image-category-migration.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | ImageCategoryPlan | type | exported | 3 | [17](../../projects/middleware/src/modules/images/image-category-migration.ts#L17) |

<!-- type-file:projects/middleware/src/modules/images/images.repository.ts -->
<a id="types-projects-middleware-src-modules-images-images-repository-ts"></a>
## [projects/middleware/src/modules/images/images.repository.ts](../../projects/middleware/src/modules/images/images.repository.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | FileInfo | type | local / ambient | 2 | [9](../../projects/middleware/src/modules/images/images.repository.ts#L9) |

<!-- type-file:projects/middleware/src/modules/progress/character-progress-document.ts -->
<a id="types-projects-middleware-src-modules-progress-character-progress-document-ts"></a>
## [projects/middleware/src/modules/progress/character-progress-document.ts](../../projects/middleware/src/modules/progress/character-progress-document.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | State | type | local / ambient | 3 | [4](../../projects/middleware/src/modules/progress/character-progress-document.ts#L4) |
| ☐ | StoredState | type | exported | 4 | [5](../../projects/middleware/src/modules/progress/character-progress-document.ts#L5) |

<!-- type-file:projects/middleware/src/modules/progress/progress.repository.ts -->
<a id="types-projects-middleware-src-modules-progress-progress-repository-ts"></a>
## [projects/middleware/src/modules/progress/progress.repository.ts](../../projects/middleware/src/modules/progress/progress.repository.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | ProgressDocument | type | exported | 5 | [7](../../projects/middleware/src/modules/progress/progress.repository.ts#L7) |

<!-- type-file:projects/middleware/src/tests/helpers/cookie-auth.ts -->
<a id="types-projects-middleware-src-tests-helpers-cookie-auth-ts"></a>
## [projects/middleware/src/tests/helpers/cookie-auth.ts](../../projects/middleware/src/tests/helpers/cookie-auth.ts)

- [ ] Reviewed this file.

| Review | Type | Kind | Scope | Usages | Source line |
| --- | --- | --- | --- | ---: | ---: |
| ☐ | AuthConfig | type | local / ambient | 1 | [7](../../projects/middleware/src/tests/helpers/cookie-auth.ts#L7) |
| ☐ | SessionDocument | type | exported | 2 | [14](../../projects/middleware/src/tests/helpers/cookie-auth.ts#L14) |
| ☐ | LoginDocument | type | exported | 2 | [23](../../projects/middleware/src/tests/helpers/cookie-auth.ts#L23) |

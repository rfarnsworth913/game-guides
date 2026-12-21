# Character unification file checklist

[Return to the plan](character-unification.md)

Review 194 tracked source and test files. A checked path means its impact has been reviewed. Some matches may be unrelated, including character-count text. Follow indirect imports and inspect stored data separately.

Regenerate with `node tooling/planning/character-files.mjs`. Add decisions and exceptions to the plan execution log.

## Application / gacha/characters

- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.html)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.html)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-fields.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-fields.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header-actions.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header-actions.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header-facts.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header-facts.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-shell.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-shell.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.html)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-resources.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-resources.html)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-resources.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-resources.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-track-editor.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-track-editor.html)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-track-editor.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-track-editor.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.html](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.html)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.scss](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.ts](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/inventory-definition-dialog.scss](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/inventory-definition-dialog.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/enums/characters.enum.ts](../../projects/guides-app/src/app/features/gacha/characters/enums/characters.enum.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/pages/characters/character-controls.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/character-controls.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/pages/characters/character-editor-images.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/character-editor-images.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/pages/characters/character-editor.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/character-editor.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/pages/characters/character-inventory.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/character-inventory.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.html](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.html)
- [ ] [projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.scss)
- [ ] [projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.ts](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/types/character-display.type.ts](../../projects/guides-app/src/app/features/gacha/characters/types/character-display.type.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/utils/character-inventory.ts](../../projects/guides-app/src/app/features/gacha/characters/utils/character-inventory.ts)

## Application / gacha/events

- [ ] [projects/guides-app/src/app/features/gacha/events/pages/events/events.ts](../../projects/guides-app/src/app/features/gacha/events/pages/events/events.ts)

## Application / gacha/farming

- [ ] [projects/guides-app/src/app/features/gacha/farming/components/farming-data-editor/farming-data-editor.html](../../projects/guides-app/src/app/features/gacha/farming/components/farming-data-editor/farming-data-editor.html)
- [ ] [projects/guides-app/src/app/features/gacha/farming/components/farming-data-editor/farming-data-editor.ts](../../projects/guides-app/src/app/features/gacha/farming/components/farming-data-editor/farming-data-editor.ts)
- [ ] [projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.html](../../projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.html)
- [ ] [projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.scss](../../projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.scss)
- [ ] [projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.ts](../../projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.ts)
- [ ] [projects/guides-app/src/app/features/gacha/farming/state/farming-preferences.ts](../../projects/guides-app/src/app/features/gacha/farming/state/farming-preferences.ts)

## Application / gacha/inventory

- [ ] [projects/guides-app/src/app/features/gacha/inventory/components/inventory-rules-editor.ts](../../projects/guides-app/src/app/features/gacha/inventory/components/inventory-rules-editor.ts)
- [ ] [projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory.ts](../../projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory.ts)

## Application / gacha/progression

- [ ] [projects/guides-app/src/app/features/gacha/progression/pages/progression/progression.html](../../projects/guides-app/src/app/features/gacha/progression/pages/progression/progression.html)

## Application / gacha/story-guide

- [ ] [projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-editor.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-editor.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.html](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.html)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/components/templates/character-information/character-information.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/character-information/character-information.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/character-profile.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/character-profile.scss)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.html](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.html)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.html](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.html)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.ts](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.ts)

## Application / gacha/teams

- [ ] [projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.html](../../projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.html)
- [ ] [projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.scss](../../projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.scss)
- [ ] [projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.ts](../../projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.ts)

## Application / global/dashboard

- [ ] [projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.html](../../projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.html)
- [ ] [projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.scss](../../projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.scss)
- [ ] [projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.ts](../../projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.ts)
- [ ] [projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.html](../../projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.html)
- [ ] [projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.ts](../../projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.ts)

## Application / global/game-library

- [ ] [projects/guides-app/src/app/features/global/game-library/pages/game-library.ts](../../projects/guides-app/src/app/features/global/game-library/pages/game-library.ts)

## Application / global/settings

- [ ] [projects/guides-app/src/app/features/global/settings/pages/settings/settings.ts](../../projects/guides-app/src/app/features/global/settings/pages/settings/settings.ts)

## Verification and fixtures

- [ ] [projects/data-parser/src/services/data-service.spec.ts](../../projects/data-parser/src/services/data-service.spec.ts)
- [ ] [projects/data-parser/src/sync/story-source-review.spec.ts](../../projects/data-parser/src/sync/story-source-review.spec.ts)
- [ ] [projects/data-parser/src/sync/sync.spec.ts](../../projects/data-parser/src/sync/sync.spec.ts)
- [ ] [projects/data-parser/src/test/browser-smoke.ts](../../projects/data-parser/src/test/browser-smoke.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/characters/state/characters.store.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/state/characters.store.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.spec.ts](../../projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/inventory/components/inventory-rules-editor.spec.ts](../../projects/guides-app/src/app/features/gacha/inventory/components/inventory-rules-editor.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory.spec.ts](../../projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-grid.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-grid.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/components/content-list/patch-reading.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/patch-reading.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/character-profile.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/character-profile.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/section-editor.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/section-editor.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/utils/story-content-types.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-content-types.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.spec.ts)
- [ ] [projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.spec.ts](../../projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.spec.ts)
- [ ] [projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.spec.ts](../../projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.spec.ts)
- [ ] [projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.spec.ts](../../projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.spec.ts)
- [ ] [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.spec.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.spec.ts)
- [ ] [projects/guides-app/src/app/shared/components/image-selector/image-selector.spec.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.spec.ts)
- [ ] [projects/guides-app/src/app/shared/components/image-selector/image-selector.validation.spec.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.validation.spec.ts)
- [ ] [projects/middleware/e2e/stack-smoke.ts](../../projects/middleware/e2e/stack-smoke.ts)
- [ ] [projects/middleware/src/modules/characters/character-details.test.ts](../../projects/middleware/src/modules/characters/character-details.test.ts)
- [ ] [projects/middleware/src/modules/characters/character-extension.test.ts](../../projects/middleware/src/modules/characters/character-extension.test.ts)
- [ ] [projects/middleware/src/modules/characters/character-rules.test.ts](../../projects/middleware/src/modules/characters/character-rules.test.ts)
- [ ] [projects/middleware/src/modules/characters/character-story.test.ts](../../projects/middleware/src/modules/characters/character-story.test.ts)
- [ ] [projects/middleware/src/modules/characters/characters.routes.test.ts](../../projects/middleware/src/modules/characters/characters.routes.test.ts)
- [ ] [projects/middleware/src/modules/characters/characters.test.ts](../../projects/middleware/src/modules/characters/characters.test.ts)
- [ ] [projects/middleware/src/modules/content-review/content-review.test.ts](../../projects/middleware/src/modules/content-review/content-review.test.ts)
- [ ] [projects/middleware/src/modules/dashboard/dashboard.test.ts](../../projects/middleware/src/modules/dashboard/dashboard.test.ts)
- [ ] [projects/middleware/src/modules/documents/character-document.test.ts](../../projects/middleware/src/modules/documents/character-document.test.ts)
- [ ] [projects/middleware/src/modules/documents/game-configuration-document.test.ts](../../projects/middleware/src/modules/documents/game-configuration-document.test.ts)
- [ ] [projects/middleware/src/modules/documents/main-quests/main-quest.test.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest.test.ts)
- [ ] [projects/middleware/src/modules/documents/stories/story-preservation.test.ts](../../projects/middleware/src/modules/documents/stories/story-preservation.test.ts)
- [ ] [projects/middleware/src/modules/documents/stories/story-template.test.ts](../../projects/middleware/src/modules/documents/stories/story-template.test.ts)
- [ ] [projects/middleware/src/modules/documents/stories/template-conversion.test.ts](../../projects/middleware/src/modules/documents/stories/template-conversion.test.ts)
- [ ] [projects/middleware/src/modules/farming/farming.test.ts](../../projects/middleware/src/modules/farming/farming.test.ts)
- [ ] [projects/middleware/src/modules/games/game-registry.test.ts](../../projects/middleware/src/modules/games/game-registry.test.ts)
- [ ] [projects/middleware/src/modules/games/games.service.test.ts](../../projects/middleware/src/modules/games/games.service.test.ts)
- [ ] [projects/middleware/src/modules/images/image-category-migration.test.ts](../../projects/middleware/src/modules/images/image-category-migration.test.ts)
- [ ] [projects/middleware/src/modules/inventory/inventory-management.test.ts](../../projects/middleware/src/modules/inventory/inventory-management.test.ts)
- [ ] [projects/middleware/src/modules/teams/teams.test.ts](../../projects/middleware/src/modules/teams/teams.test.ts)

## common

- [ ] [projects/common/characters/character-catalog.ts](../../projects/common/characters/character-catalog.ts)
- [ ] [projects/common/characters/character-details.ts](../../projects/common/characters/character-details.ts)
- [ ] [projects/common/characters/character-equipment.ts](../../projects/common/characters/character-equipment.ts)
- [ ] [projects/common/characters/character-extension.ts](../../projects/common/characters/character-extension.ts)
- [ ] [projects/common/characters/character-materials.ts](../../projects/common/characters/character-materials.ts)
- [ ] [projects/common/characters/character-progression.ts](../../projects/common/characters/character-progression.ts)
- [ ] [projects/common/characters/character-rules.ts](../../projects/common/characters/character-rules.ts)
- [ ] [projects/common/characters/character-story.ts](../../projects/common/characters/character-story.ts)
- [ ] [projects/common/characters/characters.ts](../../projects/common/characters/characters.ts)
- [ ] [projects/common/dashboard/dashboard-summary.ts](../../projects/common/dashboard/dashboard-summary.ts)
- [ ] [projects/common/dashboard/story-progress.ts](../../projects/common/dashboard/story-progress.ts)
- [ ] [projects/common/events/event-definition.ts](../../projects/common/events/event-definition.ts)
- [ ] [projects/common/events/event-story.ts](../../projects/common/events/event-story.ts)
- [ ] [projects/common/farming/farming-config.ts](../../projects/common/farming/farming-config.ts)
- [ ] [projects/common/farming/farming.ts](../../projects/common/farming/farming.ts)
- [ ] [projects/common/images/image-categories.ts](../../projects/common/images/image-categories.ts)
- [ ] [projects/common/inventory/inventory-requirements.ts](../../projects/common/inventory/inventory-requirements.ts)
- [ ] [projects/common/player/player-progress.ts](../../projects/common/player/player-progress.ts)
- [ ] [projects/common/player/progress-activity.ts](../../projects/common/player/progress-activity.ts)
- [ ] [projects/common/player/teams.ts](../../projects/common/player/teams.ts)
- [ ] [projects/common/quests/story-guide.ts](../../projects/common/quests/story-guide.ts)
- [ ] [projects/common/quests/story-template.ts](../../projects/common/quests/story-template.ts)
- [ ] [projects/common/quests/template-conversion.ts](../../projects/common/quests/template-conversion.ts)
- [ ] [projects/common/workspace/entity-id.ts](../../projects/common/workspace/entity-id.ts)
- [ ] [projects/common/workspace/game-library.ts](../../projects/common/workspace/game-library.ts)
- [ ] [projects/common/workspace/game-overview.ts](../../projects/common/workspace/game-overview.ts)
- [ ] [projects/common/workspace/workspace.ts](../../projects/common/workspace/workspace.ts)

## data-parser

- [ ] [projects/data-parser/src/services/data-service.ts](../../projects/data-parser/src/services/data-service.ts)
- [ ] [projects/data-parser/src/sync/extract.ts](../../projects/data-parser/src/sync/extract.ts)
- [ ] [projects/data-parser/src/sync/story-source-review.ts](../../projects/data-parser/src/sync/story-source-review.ts)

## guides-app

- [ ] [projects/guides-app/src/app/core/state/services/catalog-client.ts](../../projects/guides-app/src/app/core/state/services/catalog-client.ts)
- [ ] [projects/guides-app/src/app/core/state/services/character-edits.ts](../../projects/guides-app/src/app/core/state/services/character-edits.ts)
- [ ] [projects/guides-app/src/app/core/state/services/team-edits.ts](../../projects/guides-app/src/app/core/state/services/team-edits.ts)
- [ ] [projects/guides-app/src/app/core/state/workspace.store.ts](../../projects/guides-app/src/app/core/state/workspace.store.ts)
- [ ] [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts)
- [ ] [projects/guides-app/src/app/layouts/main-layout/workspace.html](../../projects/guides-app/src/app/layouts/main-layout/workspace.html)
- [ ] [projects/guides-app/src/app/layouts/main-layout/workspace.ts](../../projects/guides-app/src/app/layouts/main-layout/workspace.ts)
- [ ] [projects/guides-app/src/app/routes/features.ts](../../projects/guides-app/src/app/routes/features.ts)
- [ ] [projects/guides-app/src/app/shared/components/image-selector/image-library-card.scss](../../projects/guides-app/src/app/shared/components/image-selector/image-library-card.scss)
- [ ] [projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts)
- [ ] [projects/guides-app/src/app/shared/components/image-selector/image-selector.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.ts)
- [ ] [projects/guides-app/src/index.html](../../projects/guides-app/src/index.html)
- [ ] [projects/guides-app/src/styles/_story-layout.scss](../../projects/guides-app/src/styles/_story-layout.scss)
- [ ] [projects/guides-app/src/styles/_story-reading.scss](../../projects/guides-app/src/styles/_story-reading.scss)
- [ ] [projects/guides-app/src/styles/components/_select.scss](../../projects/guides-app/src/styles/components/_select.scss)
- [ ] [projects/guides-app/src/styles/themes/_story-topics.scss](../../projects/guides-app/src/styles/themes/_story-topics.scss)

## lib

- [ ] [projects/lib/constants/gear-sources.constants.ts](../../projects/lib/constants/gear-sources.constants.ts)
- [ ] [projects/lib/constants/image-category.constants.ts](../../projects/lib/constants/image-category.constants.ts)
- [ ] [projects/lib/constants/image-recommendations.constants.ts](../../projects/lib/constants/image-recommendations.constants.ts)
- [ ] [projects/lib/constants/story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts)
- [ ] [projects/lib/constants/story-group-icons.constants.ts](../../projects/lib/constants/story-group-icons.constants.ts)
- [ ] [projects/lib/constants/story-preservation.constants.ts](../../projects/lib/constants/story-preservation.constants.ts)
- [ ] [projects/lib/constants/workspace.constants.ts](../../projects/lib/constants/workspace.constants.ts)
- [ ] [projects/lib/enums/games.enum.ts](../../projects/lib/enums/games.enum.ts)
- [ ] [projects/lib/types/character-progress.type.ts](../../projects/lib/types/character-progress.type.ts)
- [ ] [projects/lib/types/character-rules.type.ts](../../projects/lib/types/character-rules.type.ts)
- [ ] [projects/lib/types/character.type.ts](../../projects/lib/types/character.type.ts)
- [ ] [projects/lib/types/dashboard.type.ts](../../projects/lib/types/dashboard.type.ts)
- [ ] [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts)
- [ ] [projects/lib/types/farming.type.ts](../../projects/lib/types/farming.type.ts)
- [ ] [projects/lib/types/games.type.ts](../../projects/lib/types/games.type.ts)
- [ ] [projects/lib/types/index.ts](../../projects/lib/types/index.ts)
- [ ] [projects/lib/types/story-group.type.ts](../../projects/lib/types/story-group.type.ts)
- [ ] [projects/lib/types/story-template.type.ts](../../projects/lib/types/story-template.type.ts)
- [ ] [projects/lib/types/workspace.type.ts](../../projects/lib/types/workspace.type.ts)

## middleware

- [ ] [projects/middleware/scripts/migrations/character-story-migration.ts](../../projects/middleware/scripts/migrations/character-story-migration.ts)
- [ ] [projects/middleware/scripts/migrations/entity-ids.ts](../../projects/middleware/scripts/migrations/entity-ids.ts)
- [ ] [projects/middleware/scripts/migrations/main-quest-migration.ts](../../projects/middleware/scripts/migrations/main-quest-migration.ts)
- [ ] [projects/middleware/src/app/routes.ts](../../projects/middleware/src/app/routes.ts)
- [ ] [projects/middleware/src/modules/characters/character-story-migration.ts](../../projects/middleware/src/modules/characters/character-story-migration.ts)
- [ ] [projects/middleware/src/modules/characters/characters.routes.ts](../../projects/middleware/src/modules/characters/characters.routes.ts)
- [ ] [projects/middleware/src/modules/characters/characters.service.ts](../../projects/middleware/src/modules/characters/characters.service.ts)
- [ ] [projects/middleware/src/modules/content-review/content-review.routes.ts](../../projects/middleware/src/modules/content-review/content-review.routes.ts)
- [ ] [projects/middleware/src/modules/documents/character-document.ts](../../projects/middleware/src/modules/documents/character-document.ts)
- [ ] [projects/middleware/src/modules/documents/game-configuration-document.ts](../../projects/middleware/src/modules/documents/game-configuration-document.ts)
- [ ] [projects/middleware/src/modules/documents/game-document.ts](../../projects/middleware/src/modules/documents/game-document.ts)
- [ ] [projects/middleware/src/modules/documents/stored-document.types.ts](../../projects/middleware/src/modules/documents/stored-document.types.ts)
- [ ] [projects/middleware/src/modules/documents/stories/story-progress.service.ts](../../projects/middleware/src/modules/documents/stories/story-progress.service.ts)
- [ ] [projects/middleware/src/modules/games/games.repository.ts](../../projects/middleware/src/modules/games/games.repository.ts)
- [ ] [projects/middleware/src/modules/games/games.service.ts](../../projects/middleware/src/modules/games/games.service.ts)
- [ ] [projects/middleware/src/modules/inventory/inventory.routes.ts](../../projects/middleware/src/modules/inventory/inventory.routes.ts)
- [ ] [projects/middleware/src/modules/progress/character-progress-document.ts](../../projects/middleware/src/modules/progress/character-progress-document.ts)
- [ ] [projects/middleware/src/modules/progress/progress.repository.ts](../../projects/middleware/src/modules/progress/progress.repository.ts)
- [ ] [projects/middleware/src/modules/progress/progress.service.ts](../../projects/middleware/src/modules/progress/progress.service.ts)
- [ ] [projects/middleware/src/modules/teams/teams.service.ts](../../projects/middleware/src/modules/teams/teams.service.ts)

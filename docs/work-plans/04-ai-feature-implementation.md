# AI Implementation of Features

Close verified feature gaps after contract and ingestion work. Inventory, characters, equipment copies, teams and farming already have implementations; retain working behavior and extend missing capabilities. New weapon/equipment work in this plan is domain/API/test work, with no new UI.

Generated 2026-12-28 (America/New_York), checkout dev @ 8aae9a5f649601c3ebc20436125cb60581cc2bc4. **0/60 complete**; 40 tasks in the current combined active batch.

Edit checkboxes and the marked evidence/decision blocks. Regenerate using the [working-plan instructions](README.md); IDs and completed work survive regeneration. A checked baseline task only records its stated acceptance, not completion of its whole feature. Unchecked review tasks may concern code that already works.

This checkout and its existing branches are the accepted starting point. No branch synchronization, reset or recreation is a prerequisite. MongoDB is deployed on the NAS. The app, parsers and deployment automation are not deployed yet. See GL-BAS-003.

Execute the data-type phases first. Complete AR-T01, AR-T02 and AR-T03 before AR-LNT. Then continue with parsers, events, games and story guides. Other masters wait for the shared lint gate.

Tasks describe proposed changes. They do not change code, branches or deployment settings. Expand each phase file list for individual paths. A compatibility-check file only needs an edit if the contract change affects it. Proposed new files are labelled. Update the list before adding implementation files.

See [current implementation status](full-task-list.md#implementation-evidence) for completed schema changes and remaining work. Historical reference chapters below retain their original wording; current status and active task definitions take precedence.

See the [data types tracker](data-types-tracker.md) for declarations in each source file.

## Sequence and files

| Phase | Complete | Individual files |
| --- | ---: | --- |
| 01 - AI implementation discipline and legacy cleanup | 0/10 | [568 paths](#files-ai-leg) |
| 02 - Inventory management completion and hardening | 0/10 | [23 paths](#files-ai-inv) |
| 03 - Weapons and equipment tracking: domain/API only | 0/10 | [24 paths](#files-ai-eqp) |
| 04 - Character management completion | 0/10 | [56 paths](#files-ai-chr) |
| 05 - Team management completion | 0/10 | [8 paths](#files-ai-team) |
| 06 - Farming planner, gaps and release readiness | 0/10 | [14 paths](#files-ai-gap) |

AR tasks own structural refactoring, DP tasks own ingestion, AI tasks own missing domain behavior and feature acceptance, and GL tasks own operational release. Weapon/equipment additions here have **no new UI**; existing dialogs/adapters remain compatible.

## Checklist

### 01 - AI implementation discipline and legacy cleanup

<a id="files-ai-leg"></a>
<details><summary>Individual files for AI-LEG (568)</summary>

- [docs/work-plans/01-application-refactoring.md](../../docs/work-plans/01-application-refactoring.md) — Regenerate reference chapter.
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
- [projects/guides-app/src/app/app.config.ts](../../projects/guides-app/src/app/app.config.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/app.html](../../projects/guides-app/src/app/app.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/app.routes.spec.ts](../../projects/guides-app/src/app/app.routes.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/app.routes.ts](../../projects/guides-app/src/app/app.routes.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/app.scss](../../projects/guides-app/src/app/app.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/app.ts](../../projects/guides-app/src/app/app.ts) — Planned edit / compatibility check.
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
- [projects/guides-app/src/app/games/registry/game-themes.ts](../../projects/guides-app/src/app/games/registry/game-themes.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.html](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.scss](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.spec.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/event-schedule-editor.spec.ts](../../projects/guides-app/src/app/layouts/main-layout/event-schedule-editor.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/workspace.html](../../projects/guides-app/src/app/layouts/main-layout/workspace.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/workspace.scss](../../projects/guides-app/src/app/layouts/main-layout/workspace.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/layouts/main-layout/workspace.ts](../../projects/guides-app/src/app/layouts/main-layout/workspace.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/models/types/index.ts](../../projects/guides-app/src/app/models/types/index.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/models/types/theme.type.ts](../../projects/guides-app/src/app/models/types/theme.type.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/routes/features.ts](../../projects/guides-app/src/app/routes/features.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/routes/global.ts](../../projects/guides-app/src/app/routes/global.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/routes/index.ts](../../projects/guides-app/src/app/routes/index.ts) — Planned edit / compatibility check.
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
- [projects/lib/tsconfig.lib.json](../../projects/lib/tsconfig.lib.json) — Planned edit / compatibility check.
- [projects/lib/tsconfig.lint.json](../../projects/lib/tsconfig.lint.json) — Planned edit / compatibility check.
- [projects/lib/types/achievements.type.ts](../../projects/lib/types/achievements.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/character-progress.type.ts](../../projects/lib/types/character-progress.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/character-rules.type.ts](../../projects/lib/types/character-rules.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/character.type.ts](../../projects/lib/types/character.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/collectibles.type.ts](../../projects/lib/types/collectibles.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/content-reference.type.ts](../../projects/lib/types/content-reference.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/content-review.type.ts](../../projects/lib/types/content-review.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/dashboard.type.ts](../../projects/lib/types/dashboard.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/data-collections.type.ts](../../projects/lib/types/data-collections.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/data-file.type.ts](../../projects/lib/types/data-file.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/event-progress-migration.type.ts](../../projects/lib/types/event-progress-migration.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/events.type.ts](../../projects/lib/types/events.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/farming-config.type.ts](../../projects/lib/types/farming-config.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/farming.type.ts](../../projects/lib/types/farming.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/game-image.type.ts](../../projects/lib/types/game-image.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/game-library.type.ts](../../projects/lib/types/game-library.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/games.type.ts](../../projects/lib/types/games.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/gear-source.type.ts](../../projects/lib/types/gear-source.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/index.ts](../../projects/lib/types/index.ts) — Planned edit / compatibility check.
- [projects/lib/types/inventory-progress.type.ts](../../projects/lib/types/inventory-progress.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/inventory.type.ts](../../projects/lib/types/inventory.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/item.type.ts](../../projects/lib/types/item.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/player-progress.type.ts](../../projects/lib/types/player-progress.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/progression-control.type.ts](../../projects/lib/types/progression-control.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/redemption-code.type.ts](../../projects/lib/types/redemption-code.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/story-checklist.type.ts](../../projects/lib/types/story-checklist.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/story-content.type.ts](../../projects/lib/types/story-content.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/story-context.type.ts](../../projects/lib/types/story-context.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/story-group.type.ts](../../projects/lib/types/story-group.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/story-link-source.type.ts](../../projects/lib/types/story-link-source.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/story-template.type.ts](../../projects/lib/types/story-template.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/team.type.ts](../../projects/lib/types/team.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/version.type.ts](../../projects/lib/types/version.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/workspace.type.ts](../../projects/lib/types/workspace.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/world-quest.type.ts](../../projects/lib/types/world-quest.type.ts) — Planned edit / compatibility check.
- [projects/middleware/src/app/app.ts](../../projects/middleware/src/app/app.ts) — Planned edit / compatibility check.
- [projects/middleware/src/app/app.types.ts](../../projects/middleware/src/app/app.types.ts) — Planned edit / compatibility check.
- [projects/middleware/src/app/routes.ts](../../projects/middleware/src/app/routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/app/server.ts](../../projects/middleware/src/app/server.ts) — Planned edit / compatibility check.
- [projects/middleware/src/config/cors.ts](../../projects/middleware/src/config/cors.ts) — Planned edit / compatibility check.
- [projects/middleware/src/config/environment.ts](../../projects/middleware/src/config/environment.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/auth/auth.middleware.ts](../../projects/middleware/src/core/auth/auth.middleware.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/auth/auth.service.ts](../../projects/middleware/src/core/auth/auth.service.ts) — Planned edit / compatibility check.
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
- [projects/middleware/src/tests/helpers/test-support.ts](../../projects/middleware/src/tests/helpers/test-support.ts) — Planned edit / compatibility check.
- [projects/middleware/src/tests/integration/auth.integration.test.ts](../../projects/middleware/src/tests/integration/auth.integration.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/tests/integration/games.integration.test.ts](../../projects/middleware/src/tests/integration/games.integration.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/tests/integration/images.integration.test.ts](../../projects/middleware/src/tests/integration/images.integration.test.ts) — Planned edit / compatibility check.

</details>

- [ ] **[AI-LEG-001] Record existing feature implementations before extending them**
  - After: AR-T03-010, GL-ID-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 71.
  - Tasks:
    - Inventory, character catalog/builds, owned equipment, teams and farming are mapped to their current code/docs.
    - no working feature is scheduled for blind replacement.
  - Individual files: [AI-LEG file list](#files-ai-leg).
  <!-- notes:AI-LEG-001 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-001 -->

- [ ] **[AI-LEG-002] Create reviewed AI-sized implementation briefs**
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-001.
  - Priority: p2.
  - Active queue: 72.
  - Tasks:
    - Each feature slice names allowed files, contracts, invariants, acceptance fixtures, prohibited changes and a human reviewer.
  - Individual files: [AI-LEG file list](#files-ai-leg).
  <!-- notes:AI-LEG-002 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-002 -->

- [ ] **[AI-LEG-003] Create safe branch and checkpoint practices**
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-002.
  - Priority: p2.
  - Active queue: 73.
  - Tasks:
    - AI changes use an isolated scoped branch/PR, preserve user edits, declare assistance and avoid committing credentials, data files or generated output.
  - Individual files: [AI-LEG file list](#files-ai-leg).
  <!-- notes:AI-LEG-003 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-003 -->

- [ ] **[AI-LEG-004] Map every legacy module to consumers and replacements**
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-003.
  - Priority: p2.
  - Active queue: 74.
  - Tasks:
    - Active imports, migrations, compatibility shims and retained historical evidence are distinguished before code deletion.
  - Individual files: [AI-LEG file list](#files-ai-leg).
  <!-- notes:AI-LEG-004 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-004 -->

- [ ] **[AI-LEG-005] Move misplaced runtime and declaration code incrementally**
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-004.
  - Priority: p2.
  - Active queue: 75.
  - Tasks:
    - Domain contracts go to lib, pure helpers to common, transport/persistence to middleware and presentation/state to Angular features.
  - Individual files: [AI-LEG file list](#files-ai-leg).
  <!-- notes:AI-LEG-005 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-005 -->

- [ ] **[AI-LEG-006] Replace monolithic feature entry points with owned modules**
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-005.
  - Priority: p2.
  - Active queue: 76.
  - Tasks:
    - Small slices reduce workspace/editor/parser coupling while preserving public imports and route behavior through adapters.
  - Individual files: [AI-LEG file list](#files-ai-leg).
  <!-- notes:AI-LEG-006 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-006 -->

- [ ] **[AI-LEG-007] Remove unused files and dependencies with evidence**
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-006.
  - Priority: p2.
  - Active queue: 77.
  - Tasks:
    - Reference checks, asset/database checks and regression results justify each removal.
    - migration/backup code is retained when recovery still depends on it.
  - Individual files: [AI-LEG file list](#files-ai-leg).
  <!-- notes:AI-LEG-007 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-007 -->

- [ ] **[AI-LEG-008] Mark remaining compatibility code with exit criteria**
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-007.
  - Priority: p2.
  - Active queue: 78.
  - Tasks:
    - Every deprecated/legacy item has a replacement owner and removal condition.
    - ordinary working code is not labelled legacy merely because AI generated it.
  - Individual files: [AI-LEG file list](#files-ai-leg).
  <!-- notes:AI-LEG-008 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-008 -->

- [ ] **[AI-LEG-009] Require behavioral tests and reviewable diffs**
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-008.
  - Priority: p2.
  - Active queue: 79.
  - Tasks:
    - Tests target data preservation, ownership, domain rules and failure modes.
    - no blanket lint suppression or repository-wide formatting is included.
  - Individual files: [AI-LEG file list](#files-ai-leg).
  <!-- notes:AI-LEG-009 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-009 -->

- [ ] **[AI-LEG-010] GATE accept the cleanup foundation**
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-009.
  - Priority: p1.
  - Active queue: 80.
  - Tasks:
    - Human review and clean-checkout checks prove boundaries and recovery.
    - unresolved legacy debt remains as stable-ID tasks rather than disappearing from the plan.
  - Individual files: [AI-LEG file list](#files-ai-leg).
  <!-- notes:AI-LEG-010 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-010 -->

### 02 - Inventory management completion and hardening

<a id="files-ai-inv"></a>
<details><summary>Individual files for AI-INV (23)</summary>

- [projects/common/inventory/inventory-config.ts](../../projects/common/inventory/inventory-config.ts) — Planned edit / compatibility check.
- [projects/common/inventory/inventory-crafting.ts](../../projects/common/inventory/inventory-crafting.ts) — Planned edit / compatibility check.
- [projects/common/inventory/inventory-requirements.ts](../../projects/common/inventory/inventory-requirements.ts) — Planned edit / compatibility check.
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
- [projects/lib/types/inventory.type.ts](../../projects/lib/types/inventory.type.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/inventory/inventory-management.test.ts](../../projects/middleware/src/modules/inventory/inventory-management.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/inventory/inventory.routes.ts](../../projects/middleware/src/modules/inventory/inventory.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/inventory/inventory.service.ts](../../projects/middleware/src/modules/inventory/inventory.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/inventory/inventory.test.ts](../../projects/middleware/src/modules/inventory/inventory.test.ts) — Planned edit / compatibility check.

</details>

- [ ] **[AI-INV-001] Verify current inventory workflows against acceptance criteria**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 171.
  - Tasks:
    - Existing search/categories/quantities/import/reset/crafting/editor workflows are retained.
    - evidence identifies concrete gaps before implementing changes.
  - Individual files: [AI-INV file list](#files-ai-inv).
  <!-- notes:AI-INV-001 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-001 -->

- [ ] **[AI-INV-002] Connect canonical parsed material definitions**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-001.
  - Priority: p2.
  - Active queue: 172.
  - Tasks:
    - Imported materials resolve current item IDs/categories/icons and preserve manual overrides, deactivated records and historical quantities.
  - Individual files: [AI-INV file list](#files-ai-inv).
  <!-- notes:AI-INV-002 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-002 -->

- [ ] **[AI-INV-003] Enforce personal quantity and shared catalog separation**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-002.
  - Priority: p2.
  - Active queue: 173.
  - Tasks:
    - Shared changes cannot alter account counts.
    - updates reject foreign-game IDs, invalid stacks and non-integer amounts.
  - Individual files: [AI-INV file list](#files-ai-inv).
  <!-- notes:AI-INV-003 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-003 -->

- [ ] **[AI-INV-004] Harden optimistic quantity writes and retry recovery**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-003.
  - Priority: p2.
  - Active queue: 174.
  - Tasks:
    - Two-tab revisions, rapid edits and failed requests preserve intended values without duplicate writes, layout redraw or silent lost updates.
  - Individual files: [AI-INV file list](#files-ai-inv).
  <!-- notes:AI-INV-004 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-004 -->

- [ ] **[AI-INV-005] Harden import preview and reset semantics**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-004.
  - Priority: p2.
  - Active queue: 175.
  - Tasks:
    - Imports are validated as a whole, omitted items stay untouched, reset is confirmed and equipped owned copies cannot disappear.
  - Individual files: [AI-INV file list](#files-ai-inv).
  <!-- notes:AI-INV-005 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-005 -->

- [ ] **[AI-INV-006] Harden recipes and atomic crafting calculations**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-005.
  - Priority: p2.
  - Active queue: 176.
  - Tasks:
    - Cycles, alternative recipes, currency, unlocks, reservations and stack limits share server-authoritative calculations and idempotent application.
  - Individual files: [AI-INV file list](#files-ai-inv).
  <!-- notes:AI-INV-006 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-006 -->

- [ ] **[AI-INV-007] Make requirements provenance and double-counting explicit**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-006.
  - Priority: p2.
  - Active queue: 177.
  - Tasks:
    - Character/equipment goals and manual plans contribute once per intended source.
    - unknown costs are shown as unknown rather than free.
  - Individual files: [AI-INV file list](#files-ai-inv).
  <!-- notes:AI-INV-007 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-007 -->

- [ ] **[AI-INV-008] Complete category rarity and item editor integration**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-007.
  - Priority: p2.
  - Active queue: 178.
  - Tasks:
    - Shared selectors, deferred images, local drafts and validation use common components without exposing editor actions to normal users.
  - Individual files: [AI-INV file list](#files-ai-inv).
  <!-- notes:AI-INV-008 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-008 -->

- [ ] **[AI-INV-009] Test large inventories accessibility and offline recovery**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-008.
  - Priority: p2.
  - Active queue: 179.
  - Tasks:
    - Incremental rendering, keyboard quantity edits, disabled/loading states and guest/account persistence meet agreed performance and accessibility limits.
  - Individual files: [AI-INV file list](#files-ai-inv).
  <!-- notes:AI-INV-009 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-009 -->

- [ ] **[AI-INV-010] GATE sign off inventory end to end**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-009.
  - Priority: p1.
  - Active queue: 180.
  - Tasks:
    - Synthetic multi-user browser and API scenarios pass without modifying live quantities.
    - verified gaps and implemented fixes are linked to the release.
  - Individual files: [AI-INV file list](#files-ai-inv).
  <!-- notes:AI-INV-010 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-010 -->

### 03 - Weapons and equipment tracking: domain/API only

<a id="files-ai-eqp"></a>
<details><summary>Individual files for AI-EQP (24)</summary>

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
- [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-details.test.ts](../../projects/middleware/src/modules/characters/character-details.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-extension.test.ts](../../projects/middleware/src/modules/characters/character-extension.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-rules.test.ts](../../projects/middleware/src/modules/characters/character-rules.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-story-migration.ts](../../projects/middleware/src/modules/characters/character-story-migration.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-story.test.ts](../../projects/middleware/src/modules/characters/character-story.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/characters.routes.test.ts](../../projects/middleware/src/modules/characters/characters.routes.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/characters.routes.ts](../../projects/middleware/src/modules/characters/characters.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/characters.service.ts](../../projects/middleware/src/modules/characters/characters.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/characters.test.ts](../../projects/middleware/src/modules/characters/characters.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/inventory/inventory-management.test.ts](../../projects/middleware/src/modules/inventory/inventory-management.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/inventory/inventory.routes.ts](../../projects/middleware/src/modules/inventory/inventory.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/inventory/inventory.service.ts](../../projects/middleware/src/modules/inventory/inventory.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/inventory/inventory.test.ts](../../projects/middleware/src/modules/inventory/inventory.test.ts) — Planned edit / compatibility check.

</details>

- [ ] **[AI-EQP-001] Define the no-new-UI equipment delivery boundary**
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 211.
  - Tasks:
    - Work changes contracts, services, endpoints, migrations and tests.
    - existing equipment UI behavior remains supported through adapters.
  - Individual files: [AI-EQP file list](#files-ai-eqp).
  <!-- notes:AI-EQP-001 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-001 -->

- [ ] **[AI-EQP-002] Unify weapon and equipment shared definition lookups**
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-001.
  - Priority: p2.
  - Active queue: 212.
  - Tasks:
    - Parsed definitions resolve canonical type, set, stat and progression rule references without conflating owned copies.
  - Individual files: [AI-EQP file list](#files-ai-eqp).
  <!-- notes:AI-EQP-002 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-002 -->

- [ ] **[AI-EQP-003] Validate multiple owned copies and stable instance IDs**
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-002.
  - Priority: p2.
  - Active queue: 213.
  - Tasks:
    - Same-definition duplicates can differ in level/stats/targets.
    - all instance IDs remain account-local and stable.
  - Individual files: [AI-EQP file list](#files-ai-eqp).
  <!-- notes:AI-EQP-003 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-003 -->

- [ ] **[AI-EQP-004] Enforce valid character slot assignments atomically**
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-003.
  - Priority: p2.
  - Active queue: 214.
  - Tasks:
    - One copy cannot be assigned incompatibly or to multiple characters.
    - server checks current game rules and ownership.
  - Individual files: [AI-EQP file list](#files-ai-eqp).
  <!-- notes:AI-EQP-004 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-004 -->

- [ ] **[AI-EQP-005] Track current and target progression independently**
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-004.
  - Priority: p2.
  - Active queue: 215.
  - Tasks:
    - Setting targets does not spend inventory or change current state.
    - invalid transitions/caps are rejected per game.
  - Individual files: [AI-EQP file list](#files-ai-eqp).
  <!-- notes:AI-EQP-005 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-005 -->

- [ ] **[AI-EQP-006] Compute upgrade costs from verified canonical recipes**
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-005.
  - Priority: p2.
  - Active queue: 216.
  - Tasks:
    - Equipped and unequipped goals aggregate once by copy ID.
    - missing costs produce explicit diagnostics.
  - Individual files: [AI-EQP file list](#files-ai-eqp).
  <!-- notes:AI-EQP-006 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-006 -->

- [ ] **[AI-EQP-007] Add idempotent upgrade application and concurrency checks**
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-006.
  - Priority: p2.
  - Active queue: 217.
  - Tasks:
    - Explicit confirmed upgrades revalidate costs, ownership and revision and cannot double-spend or partially assign state.
  - Individual files: [AI-EQP file list](#files-ai-eqp).
  <!-- notes:AI-EQP-007 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-007 -->

- [ ] **[AI-EQP-008] Migrate legacy equipment names without data loss**
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-007.
  - Priority: p2.
  - Active queue: 218.
  - Tasks:
    - A reversible mapping keeps unresolved names and old builds visible rather than fabricating matching owned copies.
  - Individual files: [AI-EQP file list](#files-ai-eqp).
  <!-- notes:AI-EQP-008 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-008 -->

- [ ] **[AI-EQP-009] Test account isolation transfer unequip and deletion constraints**
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-008.
  - Priority: p1.
  - Active queue: 219.
  - Tasks:
    - API/domain fixtures cover two users, two copies, stale revisions, wrong-game IDs and referenced instance deletion.
  - Individual files: [AI-EQP file list](#files-ai-eqp).
  <!-- notes:AI-EQP-009 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-009 -->

- [ ] **[AI-EQP-010] GATE publish the tracking service contract**
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-009.
  - Priority: p1.
  - Active queue: 220.
  - Tasks:
    - API examples, migration evidence and tests are complete.
    - no new weapon/equipment screen is required for acceptance.
  - Individual files: [AI-EQP file list](#files-ai-eqp).
  <!-- notes:AI-EQP-010 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-010 -->

### 04 - Character management completion

<a id="files-ai-chr"></a>
<details><summary>Individual files for AI-CHR (56)</summary>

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
- [projects/lib/types/character.type.ts](../../projects/lib/types/character.type.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-details.test.ts](../../projects/middleware/src/modules/characters/character-details.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-extension.test.ts](../../projects/middleware/src/modules/characters/character-extension.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-rules.test.ts](../../projects/middleware/src/modules/characters/character-rules.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-story-migration.ts](../../projects/middleware/src/modules/characters/character-story-migration.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/character-story.test.ts](../../projects/middleware/src/modules/characters/character-story.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/characters.routes.test.ts](../../projects/middleware/src/modules/characters/characters.routes.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/characters.routes.ts](../../projects/middleware/src/modules/characters/characters.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/characters.service.ts](../../projects/middleware/src/modules/characters/characters.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/characters/characters.test.ts](../../projects/middleware/src/modules/characters/characters.test.ts) — Planned edit / compatibility check.

</details>

- [ ] **[AI-CHR-001] Verify the existing shared catalog and collection baseline**
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 231.
  - Tasks:
    - Catalog ownership, details, shared editor, rules, images and personal progression have an acceptance matrix with observed gaps.
  - Individual files: [AI-CHR file list](#files-ai-chr).
  <!-- notes:AI-CHR-001 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-001 -->

- [ ] **[AI-CHR-002] Connect parsed shared characters without duplicate story records**
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-001.
  - Priority: p2.
  - Active queue: 232.
  - Tasks:
    - Existing characterId references resolve one definition across story, catalog and planner while retaining curated resources.
  - Individual files: [AI-CHR file list](#files-ai-chr).
  <!-- notes:AI-CHR-002 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-002 -->

- [ ] **[AI-CHR-003] Complete per-game attribute and progression validation**
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-002.
  - Priority: p2.
  - Active queue: 233.
  - Tasks:
    - Configured rarities, types, roles, caps, skills and exception profiles determine valid values in client and server.
  - Individual files: [AI-CHR file list](#files-ai-chr).
  <!-- notes:AI-CHR-003 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-003 -->

- [ ] **[AI-CHR-004] Harden collection add remove favorite and target semantics**
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-003.
  - Priority: p2.
  - Active queue: 234.
  - Tasks:
    - Removing ownership retains or removes personal builds according to an explicit reversible policy and never deletes shared definitions.
  - Individual files: [AI-CHR file list](#files-ai-chr).
  <!-- notes:AI-CHR-004 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-004 -->

- [ ] **[AI-CHR-005] Integrate domain equipment tracking into existing build state**
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-004.
  - Priority: p2.
  - Active queue: 235.
  - Tasks:
    - Current slots and target goals reference stable owned copies.
    - no second name-only equipment authority is introduced.
  - Individual files: [AI-CHR file list](#files-ai-chr).
  <!-- notes:AI-CHR-005 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-005 -->

- [ ] **[AI-CHR-006] Keep shared editing and personal build saves separate**
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-005.
  - Priority: p2.
  - Active queue: 236.
  - Tasks:
    - Editor-only definition changes do not overwrite account state.
    - personal updates cannot mutate shared skills/artwork/rules.
  - Individual files: [AI-CHR file list](#files-ai-chr).
  <!-- notes:AI-CHR-006 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-006 -->

- [ ] **[AI-CHR-007] Unify material cost and missing-data feedback**
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-006.
  - Priority: p2.
  - Active queue: 237.
  - Tasks:
    - Character upgrade views use inventory/farming calculators and distinguish complete, partial-known and unavailable costs.
  - Individual files: [AI-CHR file list](#files-ai-chr).
  <!-- notes:AI-CHR-007 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-007 -->

- [ ] **[AI-CHR-008] Harden details dialog accessibility drafts and performance**
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-007.
  - Priority: p2.
  - Active queue: 238.
  - Tasks:
    - Tab navigation, image fallbacks, close/discard, failure retry and large catalogs preserve drafts without unnecessary redraw.
  - Individual files: [AI-CHR file list](#files-ai-chr).
  <!-- notes:AI-CHR-008 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-008 -->

- [ ] **[AI-CHR-009] Test existing saves rule changes and cross-account behavior**
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-008.
  - Priority: p2.
  - Active queue: 239.
  - Tasks:
    - Fixtures cover old profiles, changed game rules, alternate forms and independent two-user ownership/builds.
  - Individual files: [AI-CHR file list](#files-ai-chr).
  <!-- notes:AI-CHR-009 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-009 -->

- [ ] **[AI-CHR-010] GATE accept character workflows on supported games**
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-009.
  - Priority: p1.
  - Active queue: 240.
  - Tasks:
    - Synthetic browser/API acceptance and source coverage evidence establish which games/progression systems are actually ready.
  - Individual files: [AI-CHR file list](#files-ai-chr).
  <!-- notes:AI-CHR-010 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-010 -->

### 05 - Team management completion

<a id="files-ai-team"></a>
<details><summary>Individual files for AI-TEAM (8)</summary>

- [projects/common/player/teams.ts](../../projects/common/player/teams.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.html](../../projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.scss](../../projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.spec.ts](../../projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.ts](../../projects/guides-app/src/app/features/games/progression/teams/pages/teams/teams.ts) — Planned edit / compatibility check.
- [projects/lib/types/team.type.ts](../../projects/lib/types/team.type.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/teams/teams.service.ts](../../projects/middleware/src/modules/teams/teams.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/teams/teams.test.ts](../../projects/middleware/src/modules/teams/teams.test.ts) — Planned edit / compatibility check.

</details>

- [ ] **[AI-TEAM-001] Verify existing team state editor and persistence**
  - After: AI-CHR-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Current team features are documented and gaps distinguish missing rules from missing UI or API support.
  - Individual files: [AI-TEAM file list](#files-ai-team).
  <!-- notes:AI-TEAM-001 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-001 -->

- [ ] **[AI-TEAM-002] Define game-specific team composition rules**
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-001.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Slot counts, required/support roles and duplicate allowances reference configured game rules, not a universal hard-coded team size.
  - Individual files: [AI-TEAM file list](#files-ai-team).
  <!-- notes:AI-TEAM-002 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-002 -->

- [ ] **[AI-TEAM-003] Use canonical character references and owned status**
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-002.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Team members resolve shared definitions and the current user's collection.
    - optional borrowed/support characters are explicit when supported.
  - Individual files: [AI-TEAM file list](#files-ai-team).
  <!-- notes:AI-TEAM-003 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-003 -->

- [ ] **[AI-TEAM-004] Keep team plans independent of character ownership mutations**
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-003.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Adding/removing a member cannot silently add ownership, spend items or change character current progression.
  - Individual files: [AI-TEAM file list](#files-ai-team).
  <!-- notes:AI-TEAM-004 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-004 -->

- [ ] **[AI-TEAM-005] Define build and equipment reference semantics**
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-004.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Teams reference live builds or explicit snapshots by policy.
    - incompatible or removed equipment produces a visible unresolved state.
  - Individual files: [AI-TEAM file list](#files-ai-team).
  <!-- notes:AI-TEAM-005 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-005 -->

- [ ] **[AI-TEAM-006] Add team validation with actionable diagnostics**
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-005.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Missing members, wrong-game references, rule violations and stale builds are reported without fabricated optimization advice.
  - Individual files: [AI-TEAM file list](#files-ai-team).
  <!-- notes:AI-TEAM-006 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-006 -->

- [ ] **[AI-TEAM-007] Harden rename reorder duplicate and deletion behavior**
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-006.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Local drafts, stable IDs and account revisions preserve membership and ordering through retries and concurrent edits.
  - Individual files: [AI-TEAM file list](#files-ai-team).
  <!-- notes:AI-TEAM-007 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-007 -->

- [ ] **[AI-TEAM-008] Integrate team goals with planner requirements carefully**
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-007.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Combined material needs deduplicate the same character/build/copy and retain contribution provenance.
  - Individual files: [AI-TEAM file list](#files-ai-team).
  <!-- notes:AI-TEAM-008 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-008 -->

- [ ] **[AI-TEAM-009] Test account isolation rule changes and unsupported systems**
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-008.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Multi-user API/domain/browser cases cover invalid composition, missing definitions and backwards-compatible existing teams.
  - Individual files: [AI-TEAM file list](#files-ai-team).
  <!-- notes:AI-TEAM-009 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-009 -->

- [ ] **[AI-TEAM-010] GATE accept configurable team workflows**
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-009.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Supported games, borrowed-character limits and deferred strategy recommendations are documented with passing acceptance evidence.
  - Individual files: [AI-TEAM file list](#files-ai-team).
  <!-- notes:AI-TEAM-010 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-010 -->

### 06 - Farming planner, gaps and release readiness

<a id="files-ai-gap"></a>
<details><summary>Individual files for AI-GAP (14)</summary>

- [docs/work-plans/04-ai-feature-implementation.md](../../docs/work-plans/04-ai-feature-implementation.md) — Regenerate reference chapter.
- [projects/common/farming/farming-config.ts](../../projects/common/farming/farming-config.ts) — Planned edit / compatibility check.
- [projects/common/farming/farming.ts](../../projects/common/farming/farming.ts) — Planned edit / compatibility check.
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

</details>

- [ ] **[AI-GAP-001] Verify existing farming sources plans and recipes**
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Current calculators, schedule/server selection, manual plans and character goals are compared with docs.
    - stale statements about equipment support are corrected.
  - Individual files: [AI-GAP file list](#files-ai-gap).
  <!-- notes:AI-GAP-001 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-001 -->

- [ ] **[AI-GAP-002] Connect parsed acquisition and cost definitions**
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-001.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Source/material mappings and transition recipes use canonical IDs and respect manual overrides and unknown values.
  - Individual files: [AI-GAP file list](#files-ai-gap).
  <!-- notes:AI-GAP-002 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-002 -->

- [ ] **[AI-GAP-003] Unify plan contribution and inventory subtraction rules**
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-002.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Shared calculators count each intended character/equipment/team/manual goal once with traceable quantities and explicit aggregation modes.
  - Individual files: [AI-GAP file list](#files-ai-gap).
  <!-- notes:AI-GAP-003 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-003 -->

- [ ] **[AI-GAP-004] Respect server calendars and limited source availability**
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-003.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Weekdays, reset times, regional differences and unknown schedules determine eligibility without machine-timezone assumptions.
  - Individual files: [AI-GAP file list](#files-ai-gap).
  <!-- notes:AI-GAP-004 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-004 -->

- [ ] **[AI-GAP-005] Add feasible source selection and resource-budget constraints**
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-004.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - A proposed plan respects verified stamina, entry limits and currencies where configured.
    - missing rates prevent unsupported precision claims.
  - Individual files: [AI-GAP file list](#files-ai-gap).
  <!-- notes:AI-GAP-005 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-005 -->

- [ ] **[AI-GAP-006] Separate suggestions from confirmed actions**
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-005.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Planning never spends inventory, marks tasks complete or changes targets without an explicit action.
    - rescheduling preserves manual assignments.
  - Individual files: [AI-GAP file list](#files-ai-gap).
  <!-- notes:AI-GAP-006 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-006 -->

- [ ] **[AI-GAP-007] Make source gaps stale data and impossible goals actionable**
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-006.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Missing costs, inaccessible sources, conflicts and outdated definitions have visible reasons and links to editor/parser follow-up.
  - Individual files: [AI-GAP file list](#files-ai-gap).
  <!-- notes:AI-GAP-007 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-007 -->

- [ ] **[AI-GAP-008] Validate end-to-end feature interactions**
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-007.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Inventory, weapon/equipment services, characters, teams and farming share consistent IDs, requirements and account ownership under concurrent updates.
  - Individual files: [AI-GAP file list](#files-ai-gap).
  <!-- notes:AI-GAP-008 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-008 -->

- [ ] **[AI-GAP-009] Record the remaining prioritized product backlog**
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-008.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Rank feedback, accessibility, performance, data freshness, imports/exports and optional recommendation features by impact, effort and prerequisites.
  - Individual files: [AI-GAP file list](#files-ai-gap).
  <!-- notes:AI-GAP-009 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-009 -->

- [ ] **[AI-GAP-010] GATE approve an evidence-backed feature release**
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-009.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Contract/migration tests, synthetic browser acceptance and manual review pass.
    - supported capabilities and deferred gaps are stated accurately for go-live.
  - Individual files: [AI-GAP file list](#files-ai-gap).
  <!-- notes:AI-GAP-010 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-010 -->

## Reference evidence

- Consolidated references: [docs/application-type-checklist.md](01-application-refactoring.md#reference-docs-application-type-checklist-md), [docs/code-organization.md](01-application-refactoring.md#reference-docs-code-organization-md), [docs/data-parsers.md](02-data-parser-expansion.md#reference-docs-data-parsers-md), [docs/parser-validation-2026-11-21.md](02-data-parser-expansion.md#reference-docs-parser-validation-2026-11-21-md).
- [docs/deployment-roadmap-2026-11-24.md](03-go-live.md#reference-docs-deployment-roadmap-2026-11-24-md) is historical planning input; this plan owns active cross-project sequencing and status. Re-check older factual claims against current code and actual infrastructure.
- [Todoist CSV format and manual import](https://www.todoist.com/help/account-and-billing/security/import-or-export-a-project-as-a-csv-file-in-todoist-YC8YvN) (consulted 2026-12-28; recheck before implementation).
- [GitHub protected PR auto-merge](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/automatically-merging-a-pull-request) (consulted 2026-12-28; recheck before implementation).
- [Playwright Docker/version and browser guidance](https://playwright.dev/docs/docker) (consulted 2026-12-28; recheck before implementation).
- [MongoDB backup/tool compatibility](https://www.mongodb.com/docs/database-tools/mongodump/) (consulted 2026-12-28; recheck before implementation).

<!-- reference-material:start -->

## Consolidated reference material

The following chapters retain the full imported documentation, including original examples, checklists and dated findings. They are reference material, not additional active tasks. Historical completion marks are not imported into the new progress ledger. The active checklist and its acceptance criteria above govern new work; dated claims below require revalidation. Original paths identify provenance and do not require keeping those files.

- [docs/character-details.md](#reference-docs-character-details-md)
- [docs/character-management-extension.md](#reference-docs-character-management-extension-md)
- [docs/character-management.md](#reference-docs-character-management-md)
- [docs/farming-planner.md](#reference-docs-farming-planner-md)
- [docs/inventory-management.md](#reference-docs-inventory-management-md)
- [docs/teams.md](#reference-docs-teams-md)

<a id="reference-docs-character-details-md"></a>
### Reference: docs/character-details.md

Imported 2026-11-29. Stored reference SHA-256: `3b3c0d0dc3dbe3bc016ab1b1c764ac02b20898007903c66c655f17b8aeafd909`.

<a id="reference-docs-character-details-md--character-details"></a>
### Character Details

Open a character card from My Collection or Character Catalog. The same dialog handles every game using its shared rules and character definition; inventory cards keep their square headshots.

<a id="reference-docs-character-details-md--personal-progression"></a>
#### Personal progression

The fixed header contains identity, rarity, primary attributes, ownership and favorite controls. The left pane has horizontal tabs derived from applicable rules; the right pane holds contained full artwork and independent resource accordions. On narrow screens the panes stack, with progression first. Tabs support arrow-key navigation. Close/Escape and editor navigation ask before discarding a changed draft. Failed saves retain edits.

- **Level & Promotion:** current and target controls share existing ascension gates. Changing a target level resolves the first sufficient promotion stage and shows intermediate milestones, without altering current progression. The indicator is explicitly labelled level/milestone progress; unconfigured experience weights are never invented.
- **Skills:** profile tracks and character overrides supply numeric, discrete-rank and independent unlock controls. Dependency labels show configured prerequisites, including branching prerequisite graphs. Legacy active/passive skills retain their IDs and caps. Descriptions and configured ability icons appear in expandable rows.
- **Weapon / Equipment:** tabs come from configured equipment slots, not game names. `system: "weapon"` identifies a weapon equivalent; the existing `weapon` slot ID remains a compatibility fallback. Craft Essences and other systems stay Equipment unless explicitly configured otherwise.
- **Goals:** `completedGoals` stores planning checkmarks independently of actual level and skills. **Mark Goal Complete** and **Reopen Goal** do not alter invested progression. **Set Current to Target** is a separate validated draft action. Saving does not automatically consume inventory materials.
- **Unowned characters:** users can view resources, favorite characters and plan targets without marking them owned. Current progression controls are disabled. An explicit shared `attributes.playable: false` hides progression tabs without guessing playability from names or game identity.

All personal changes use existing revision-checked account progress writes. Guest changes use the established local browser state. Shared catalog definitions are never modified by personal progression saves.

<a id="reference-docs-character-details-md--shared-character-configuration"></a>
#### Shared character configuration

The Images section has three independent selectors. **Character Icon** stores the square headshot in `characterDefinition.headshot` and keeps the legacy entry icon in sync. **Splash Art** edits `characterInformation.imageUrl`, shared with Story Guide placements and used as the default dialog header background. **Character Banner** stores an optional `characterDefinition.banner` override for the dialog header only; removing it or encountering a failed banner request falls back to splash art. Icon and splash cards sit above the full-width banner card and stack on narrow screens. Existing image attribution is preserved.

The existing editor-only shared character dialog now exposes progression-profile selection, custom attribute values, and grouped resource definitions. Editors access it after leaving Character Details, so no editing modal is nested inside the planner. Existing curated guides remain supported. Internal resources select same-game Story Guide content; external links use safe HTTP(S) destinations and `noopener noreferrer`.

Official lore, build guides, videos, fanworks and related content appear as nonempty expandable groups. Additional categories are supported. Expansion survives progression-tab changes. Character artwork uses the configured full artwork, then a headshot fallback; failed image requests have a text fallback. Source information remains visible when configured.

<a id="reference-docs-character-details-md--owned-equipment-copies"></a>
#### Owned equipment copies

Shared definitions live on existing inventory catalog records as `equipmentDefinition`. Owned copies live only on that inventory record's account `equipmentInstances`. The character's existing `gear[slotId]` array references copy IDs. Unequipping leaves the copy, its upgrade targets and its stats in inventory. Legacy free-text gear remains visible; it is not silently matched or converted to an item.

Game rule slots optionally define `system` and `allowedTypes`; these controls are available in Game Rules → Progression → Existing game-wide progression and equipment. Shared inventory equipment metadata can be supplied through the existing catalog API/import structure:

```typescript
equipmentDefinition: {
    typeId: "sword",
    weaponType: "Sword",                  // optional compatibility constraint
    progressionTracks: [/* verified track definitions and upgrade costs */],
    stats: [{ name: "Configured stat", value: "Verified value" }],
    setId: "verified-set",                // optional
    setBonuses: [/* { pieces, description }, using verified thresholds */]
}
```

The UI can explicitly start tracking an untracked owned copy, up to the inventory quantity. Compatible existing copies can be assigned or replaced. Copies already equipped elsewhere are identified and must be unequipped before reassignment. Both current and target equipment progression support the same numeric/unlock track controls. Shared stats and any saved per-copy main/substats are displayed. Set bonuses activate at configured thresholds; no two/four-piece assumptions are built in.

Equipment updates and character assignment are saved in one account revision. The server validates quantity, copy uniqueness, slot/type compatibility, progression bounds/dependencies and duplicate assignment across the proposed account state. These validations also run for guest saves. Concurrent inventory edits produce an error rather than overwriting another draft.

This implementation does not populate weapon/equipment definitions, random stats, set bonuses, verified costs or per-game presets. Games without those definitions show explicit unavailable/empty states. It also does not introduce a separate inventory equipment-definition editor; the shared catalog API/import remains the configuration path for that metadata.

<a id="reference-docs-character-details-md--material-calculations"></a>
#### Material calculations

`character-materials.ts` is the shared calculation layer for Character Details and Farming. It resolves profile overrides and existing character recipes, finds configured intermediate transitions, includes prerequisites once per track, aggregates by stable inventory item ID, and reports owned/required/missing quantities. Skill rows show their individual costs; the character plan includes equipped-copy upgrade costs. Inventory unfinished-goal filters include equipment goals.

Missing transitions, absent material records or ambiguous upgrade routes produce incomplete-data messages. Missing configuration never means free upgrades. A verified empty legacy recipe remains a zero-cost transition. The current configuration model describes prerequisite DAGs and explicit transitions; alternative route selection and experience-weighted progress require additional verified configuration rather than an assumed path.

<a id="reference-docs-character-details-md--validation"></a>
#### Validation

Tests cover shared rules across eight game IDs, numeric and node progression, target isolation, promotion milestones, persistent resource expansion, separate planning completion, save failures, equipment ownership/assignment, set metadata and inventory deficits. Browser integration verifies the new dialog at desktop/mobile sizes, refresh restoration, atomic equipment saves, and unequip retention, alongside the existing Story Guide and account-isolation regression checks. Browser fixtures and MongoDB are disposable; no live data migration is performed.


<a id="reference-docs-character-management-extension-md"></a>
### Reference: docs/character-management-extension.md

Imported 2026-11-29. Stored reference SHA-256: `fde82ffcf8d45d42244ffdfe3d69210d6e48c52b4a99ba19b9cf616d7396888e`.

<a id="reference-docs-character-management-extension-md--character-progression-contracts-and-game-rules"></a>
### Character progression contracts and game rules

This guide documents shared contracts, read APIs, configurable progression profiles and the Game Rules editor. See [Character management](04-ai-feature-implementation.md#reference-docs-character-management-md) for catalog/collection use and [Character Details](04-ai-feature-implementation.md#reference-docs-character-details-md) for personal progression, resources, equipment and material calculations.

No production characters, numerical presets, or upgrade recipes were seeded. No live database migration was run. Game-specific fixtures in the tests use synthetic limits; they must not be copied into production as verified game data.

<a id="reference-docs-character-management-extension-md--existing-storage-remains-authoritative"></a>
#### Existing storage remains authoritative

| Responsibility | Storage / contract |
| --- | --- |
| Character identity and game | Existing shared catalog entry `id`, `game`, `name`, `rarity`, `notes`, `icon`, and `characterInformation` artwork/attribution |
| Extended shared metadata | Optional fields on `characterDefinition`: `schemaVersion: 2`, `attributes`, `abilities`, `resources`, `progressionProfileId`, `progressionOverrides` |
| Game-wide definitions | Optional `characterRules.attributes`, `resourceCategories`, `progressionProfiles` on the existing game document |
| Account progress | Existing player-progress record keyed by `gameId/characterId`, under `characterCollection` |
| New account fields | Optional `favorite`, `trackValues`, and `nodeStates`; independent goal values live in the existing `target` object |

No parallel characters, userCharacters, or progression collections were added. The existing unique game document and account progress record, stable per-game character IDs, and revision-conflict handling continue to provide persistence and isolation. Nested records reuse those boundaries. Inventory item references and internal Story Guide resource references are checked before catalog writes.

Shared writes still use editor-authorized `PUT /api/games/:game/catalog` with the existing revision and entries envelope. Account writes still use authenticated `PATCH /api/me/progress`. Guests retain local progress and the existing explicit account import flow. Neither public read projections nor progress updates can write shared definitions. Existing backups and catalog serialization preserve the optional fields without migration.

<a id="reference-docs-character-management-extension-md--read-apis"></a>
#### Read APIs

| Route | Response |
| --- | --- |
| `GET /api/games/:game/characters` | `{ revision, total, offset, limit, characters }`; supports `search`, numeric `rarity`, `offset`, and `limit` (default 50, maximum 200) |
| `GET /api/games/:game/characters/:id` | `{ revision, character }` |
| `GET /api/games/:game/character-progression` | `{ revision, gameId, profiles, attributes, resourceCategories, legacyRules }` |
| `GET /api/games/:game/character-progression/:profileId` | `{ revision, profile }` |

Character reads return a versioned `CharacterCatalogRecord` projection: identity, classification, media URLs, abilities, resources, profile reference, and metadata. They omit ownership and personal progress. Existing guide links and character Story Guide placements are included as references without copying Story Guide rows. Resources already referencing a placement are not duplicated. Explicit ability definitions take precedence in this projection; legacy skills/passives remain stored and supply the fallback when abilities are absent.

`metadata.schemaVersion` describes the public projection; `metadata.sourceSchemaVersion` identifies preserved legacy or extended definitions. Old characters return `progressionProfileId: null` and continue using `legacyRules`. No synthetic profile assignment is persisted. The original numeric rarity representation remains supported; display labels can be supplied as registry attributes in a later UI increment.

Reads are public, respect the game's Character Management feature and archive state, return 404 for missing records, and validate pagination/filter input. New paths are read-only. Proposed CRUD and account-specific endpoint aliases are deliberately deferred: existing revision-aware catalog and account APIs already perform those writes.

<a id="reference-docs-character-management-extension-md--progression-contract"></a>
#### Progression contract

Profiles are identified within one game and contain ordered tracks. Supported track types are level, ascension, skill, unlock, enhancement, equipment, and custom. Numeric tracks have configured bounds or discrete allowed values. Unlock tracks use typed `{ unlocked: boolean }` node states rather than numeric counters.

Existing fields remain the only source of existing progression:

- Level tracks default to the collection's existing `level` field.
- Ascension tracks default to `ascensionRank`.
- Explicit `storage` bindings can point to `level`, `ascensionRank`, `skillLevels` with a stable skill key, or `progression` with a stable legacy track key.
- Unbound numeric tracks use `trackValues[trackId]`.
- Unlock tracks use `nodeStates[trackId]`.
- A bound track cannot also have a `trackValues` copy. Current and target values are resolved from their respective state objects; omitted new target keys inherit current values.

`characterTrackProgress` exposes current, target, maximum, remaining, and reached state for future configuration-driven controls. Invested values are stored; temporary/equipment bonuses are not added to them. A future effective-stat calculator must remain derived and separate.

Profiles validate unique IDs, bounds, discrete levels, dependency references, attainable prerequisite values, and acyclic dependency graphs. Branching unlock DAGs are supported. Existing ascension-rank tables continue providing level-dependent caps and promotion gating; this increment does not invent a new conditional dependency language or replace those gates.

Character-specific `progressionOverrides` replace existing track rules by stable ID. Overrides cannot add undeclared tracks, break dependencies, or reference unknown abilities. Ability definitions may be descriptive/fixed without a progression reference. Upgrade costs describe explicit transitions and positive safe-integer material quantities; all item IDs must exist in the game's inventory catalog. These costs are a contract for later farming integration, not a new material optimization engine.

The same validators run for shared catalog and account writes. Current/target constraints and dependencies apply to both owned characters and unowned plans. Removing ownership does not discard a plan. Targets cannot be below current invested progression. New malformed, negative, unknown, or out-of-cap values are rejected.

When profile definitions change, unchanged obsolete/new-track values remain stored. Backend validation permits unrelated personal edits without deleting that history, while changed invalid values and changes that break dependent tracks are rejected. `characterProgressIssues` without a previous state reports issues for review. Existing legacy level/gear/skill validation remains in force. No automatic remapping or clamping is performed.

<a id="reference-docs-character-management-extension-md--attributes-and-resources"></a>
#### Attributes and resources

Attribute definitions provide labels, text/number/boolean/single-select/multi-select types, display order, filterability, searchability, card/detail visibility, and optional required-value validation. Known attributes are validated against the registry. Safe unknown attributes are retained for fallback rendering.

Resources have stable IDs, category, title, source kind, optional creator/language/tags/official status, and sort order. External resources accept HTTP(S) URLs without credentials. Internal resources resolve to an existing Story Guide record in the same game. Categories remain extensible. The [Character Details guide](04-ai-feature-implementation.md#reference-docs-character-details-md) documents their current presentation.

<a id="reference-docs-character-management-extension-md--validation-coverage"></a>
#### Validation coverage

- Genshin-shaped configuration: existing level/ascension/talent fields, ascension caps, independent duplicate-upgrade goals, and rejection of duplicate bound state.
- Star Rail-shaped configuration: independently tracked branching unlocks, prerequisite enforcement, typed node validation, and cyclic-graph rejection.
- Fate/Grand Order-shaped configuration: discrete enhancements, larger invested counters, unowned planning, character-specific exceptions, and validated material costs.
- The same contract accepts all eight requested game identities without dedicated validators or unverified presets. Games not currently present in the registry can use the existing editor-managed game configuration; this increment does not automatically add them.
- Public API filtering/pagination, feature gates, missing records, account/shared data separation, schema round trips, resource references, dependency validation through the real progress service, and unchanged historical values.

<a id="reference-docs-character-management-extension-md--configuration-boundaries"></a>
#### Configuration boundaries

Review actual game mechanics before assigning attributes, profiles or upgrade recipes. The editor does not install verified game presets, and synthetic test fixtures must not become production defaults. Existing unknown/retired values must remain visible and preserved. Advanced optimization remains outside this contract.

<a id="reference-docs-character-management-extension-md--character-game-rules-editor"></a>
#### Character Game Rules editor

Editors open **Characters → Manage → Game rules**. The dialog directly reuses the Story Guide shell, two-pane layout and sidebar styles. Desktop content scrolls independently of its persistent footer; narrow screens use the Story Guide navigation layout. Story Guide rendering is unchanged.

- **General:** read-only game identity, optional configuration version/description and a default profile. Versions are text labels (up to 64 characters), preserving values such as `1.6`, `1.10` and `1.6.1`; older numeric versions remain supported. Clearing the field removes the optional version. Characters with an explicit profile retain it; otherwise the default is resolved consistently by validation, inventory and the public character API.
- **Attributes:** inline expandable definitions, stable identifiers, all five input types, allowed values, ordering with drag handles and keyboard-accessible move buttons, search/filter/card/detail flags and required values. Existing rarity, weapon, damage and role settings remain available.
- **Progression:** profiles with numeric, discrete and independent unlock tracks, optional ability references and ordering. Existing storage bindings are retained. Legacy equipment slots, ascension gates and numeric tracks remain editable in an expandable section.
- **Dependencies:** same-profile track lookup and thresholds; saves reject missing references, unattainable values and cycles.
- **Upgrade Costs:** explicit transitions, existing same-game inventory material selectors and positive integer quantities. Duplicate transitions/materials and invalid references are rejected.
- **Display Rules:** attribute card/detail visibility is functional and uses the shared layout. Ordering comes from Attributes. Additional card indicator switches, track-specific visibility/target controls and detail-section expansion defaults are intentionally deferred rather than shown as nonfunctional controls.

Changes live in a working copy. Tab switches and failed saves retain edits. Cancel/close/Escape prompt before discarding a changed draft. Busy saves disable editing. Saves use the existing editor-authorized, revision-checked catalog endpoint; no account values are stored in shared rules.

Compatibility checks run in the UI and MongoDB repository. They conservatively reject removing published attributes/options/profiles/tracks, changing attribute or progression types/storage, narrowing progression/equipment limits, removing ascension ranks, altering prerequisites, or changing an existing default profile. A separate reviewed migration is required because other accounts may hold values not loaded in the editor. Labels, ordering, presentation flags and additive options remain editable. Catalog validation also rejects configurations that invalidate shared character definitions. No migration, account truncation, live database rewrite or game presets are performed by opening this dialog.

An initial configuration can set a default profile before first publication. Adding or replacing a default on an already configured game requires migration; the editor does not guess how to reinterpret existing accounts. The shared character editor now supports profile assignment and custom attribute values, and the reusable [Character Details planner](04-ai-feature-implementation.md#reference-docs-character-details-md) consumes numeric/unlock tracks, overrides, resources, inventory equipment copies and configured upgrade costs.


<a id="reference-docs-character-management-md"></a>
### Reference: docs/character-management.md

Imported 2026-11-29. Stored reference SHA-256: `caa47a2592279a7c91a752c04ae76f097f0e40d565731c74c8d0314788daaacc`.

<a id="reference-docs-character-management-md--character-management"></a>
### Character management

Shared APIs, progression profiles and the Game Rules editor are documented in [Character progression contracts and game rules](04-ai-feature-implementation.md#reference-docs-character-management-extension-md). The inventory UI consumes these registries and profiles; [Character Details](04-ai-feature-implementation.md#reference-docs-character-details-md) covers personal progression, resources and equipment.

Character story-guide profiles now belong to the shared character catalog as well. Story placements reference them by `characterId`; see [Shared character records and migration](01-application-refactoring.md#reference-docs-shared-story-characters-md) for editing, tracking and backup behavior.

<a id="reference-docs-character-management-md--first-use"></a>
#### First use

The browsing page uses compact square-headshot cards in Grid or List view. The header includes Owned, total Characters, and Max Level statistics. **Manage** contains editor-only Game rules and Add catalog character actions; ordinary **Add Character** opens the existing shared catalog.

Search includes alternate names, roles, and classification values. **Filters** combines ownership, rarity, favorites, goal status, and filterable game attributes. Registry-defined attributes control card metadata order and dynamic filters; legacy damage/weapon/role fields supply a fallback only when no registry exists. Sorting and filters are preserved when switching layouts. Results are filtered and sorted before client-side pagination; page size (12/24/48/All) is remembered in browser storage. The existing workspace already loads the shared catalog for cross-feature references, so this UI retains that source rather than introducing a second paginated catalog cache.

The card ownership control changes only ownership and retains current values, targets, gear, favorites, and personal notes. It does not open details. Unowned characters with targets remain visible as Planned in My Collection. Ownership updates use optimistic display state, the existing account progress API, and rollback/error feedback on failure. Favorites use the same account record. The existing detail dialog's explicit removal/reset action still requires confirmation because it clears the build.

Cards use optional `characterDefinition.headshot` first, then an existing icon when it is not the character's full-art image or an obvious splash-art path. Non-square or failed images use a generic initial instead. There is no automatic full-art fallback. Editors can choose a headshot using the existing image picker. Cards reserve square dimensions, lazy-load images, and render them with `object-fit: cover`. Existing full artwork remains untouched on character profiles.

Card level values and maxima come from the character's configured level track (including overrides) or legacy game rules. An explicitly configured target produces a clamped progress indicator; absent rules/targets do not invent a cap or a goal. Max-Level counts only owned characters at their configured character maximum, not the currently unlocked ascension cap. Optional `characterRules.rarityLabels` maps existing numeric rarity values to game-specific display labels without changing stored rarity types. Optional `characterDefinition.alternateNames` supplies search aliases. These additive fields are validated and included in the public character projection; no new endpoint, collection, or database migration is needed for the UI.

The character modal is now a development planner. It puts current and target levels, ascension, upgradeable skills, and configured progression tracks first, with guides and personal notes in a sidebar. Fixed-level skills and passives, empty equipment sections, and repeated reference descriptions are omitted from the main planner. Select the character name or portrait to view preserved shared reference information.

Current values remain in the existing collection fields. Optional `target` stores an independent progression/equipment goal; missing targets display current values without creating a plan until a target is edited. Targets cannot be below current progression, and both states must fit the game's ascension and skill limits. Ascended characters must also meet the previous rank's level cap. Current values are never automatically raised to match goals.

Personal `notes` and `personalGuides` use the existing player-progress storage and remain separate from shared descriptions and curated guides. Ownership can be changed without clearing the plan; explicit removal still clears the saved build after confirmation. Old records and shared links remain supported without migration.

Material calculations use verified transition recipes configured through Farming ? Configure farming data. Current/target changes immediately update known material costs, using the shared inventory quantities. Missing transitions remain explicitly unavailable/partial; no illustrative quantities are shown. Equipment goals retain the existing item-name lists, so numeric equipment and weapon upgrade costs remain unsupported. See [Farming planner](04-ai-feature-implementation.md#reference-docs-farming-planner-md) for data configuration and scheduling.

1. Open a game, then **Characters**.
2. An editor selects **Manage → Game rules** and verifies the game's level cap, rarities, weapon/damage options, equipment slots, and progression tracks. Initial dialog values are editable starting values, not verified game presets. Rules are configured once per game.
3. An editor uses **Manage → Add catalog character** to create shared definitions: name, rarity, portrait/headshot, weapon type, damage type, roles, description, active/passive skills, and guide links.
4. Any player opens **Character Catalog**, adds a character through its ownership control, or opens details to enter progression and save a development plan.
5. **My Collection** lists owned and planned characters. Clicking a card opens shared information and an editable personal build together. Saving updates only that player's build. Quick ownership removal retains the build; the explicit reset/removal action in details clears it after confirmation. The shared character always stays in the catalog.

No sample characters or unverified game presets are automatically written to the database. Previously created characters remain in the catalog. Their previous quantity-based level is offered as the starting level when first adopting the new collection format; ownership requires explicitly adding the character.

<a id="reference-docs-character-management-md--data-boundaries"></a>
#### Data boundaries

Each existing game document keeps its shared `characters` array and now has an optional root `characterRules` object. These use the existing editor-authorized catalog API and game revision checks.

```json
{
  "name": "Example Game",
  "characterRules": {
    "levelCap": 90,
    "ascensionRanks": [
      {"levelCap": 20, "skillLevelCap": 1},
      {"levelCap": 40, "skillLevelCap": 4},
      {"levelCap": 90, "skillLevelCap": 10}
    ],
    "rarities": [4, 5],
    "weaponTypes": ["Sword"],
    "damageTypes": ["Physical"],
    "roles": ["DPS", "Support"],
    "enhancementCategories": ["Weapon", "Artifact"],
    "equipmentSlots": [{"id": "weapon", "label": "Weapon", "limit": 1, "category": "Weapon"}],
    "progressionTracks": [{"id": "ascension", "label": "Ascension", "max": 6}]
  },
  "characters": [{
    "id": "vesna", "game": "example", "kind": "characters",
    "name": "Vesna", "rarity": 5,
    "characterDefinition": {
      "weaponType": "Sword", "damageType": "Physical", "roles": ["DPS"],
      "skills": [{"id": "strike", "name": "Strike", "description": "Example skill", "maxLevel": 8}],
      "passiveSkills": [],
      "guides": [{"title": "Build guide", "url": "https://example.com/vesna"}]
    }
  }]
}
```

This illustrates the new fields; real catalog entries retain the existing required workspace fields. It is not a seed file or a declaration of any game's actual mechanics.

Signed-in builds live in the existing per-account player-progress collection, keyed by `gameId/characterId`. Guests use the existing `gg-player-v1` localStorage record. Neither is embedded in the shared game document.

```json
{
  "genshin/vesna": {
    "completed": false, "quantity": 0, "target": 0,
    "characterCollection": {
      "owned": true,
      "level": 50,
      "ascensionRank": 2,
      "skillLevels": {"strike": 6},
      "gear": {"weapon": ["Excalibur"]},
      "progression": {"ascension": 3}
    }
  }
}
```

The existing API/state envelope preserves backward compatibility. `owned: false` represents removal without deleting the catalog definition. Equipment uses stable game-rule slot IDs and arrays of item names. Renaming a slot's label does not break builds. Removed slots/tracks remain in saved builds until a user explicitly clears them; the detail view exposes obsolete values rather than silently deleting them.

<a id="reference-docs-character-management-md--validation-and-behavior"></a>
#### Validation and behavior

- Only editors can change shared character definitions and rules; any authenticated player can change their own collection. Guest changes stay local.
- The server validates personal levels, slot IDs, equipment counts, and progression limits against the current game rules.
- Configure ascension ranks starting at rank 0 (unascended). Each rank unlocks a character level cap and a skill level cap. Character caps must strictly increase, skill caps cannot decrease, and the last character cap must equal the game's maximum level. An empty or omitted table disables ascension gating. Existing builds default to rank 0 and may need their rank updated when gates are configured.
- Skills and passive skills each have a maximum level (1–1000; older skills default to 1). Personal skill levels default to 1 and cannot exceed either the skill's maximum or the selected ascension rank's skill cap. The server enforces both limits. Skill IDs remain stable when names change or other skills are removed; obsolete saved levels can be explicitly cleared in the collection editor.
- Weapon/damage/role lists constrain new definitions when configured; empty lists allow custom values. Rarity options are enforced for new-format definitions.
- Guides accept HTTP(S) URLs with no embedded credentials; new tabs use `noopener noreferrer`.
- Personal state is rejected in shared catalog payloads. Shared fields are rejected in personal-build payloads.
- Existing revision conflict handling applies to builds and shared rules. Concurrent non-overlapping changes can rebase; conflicting changes require review.
- Guest data is imported only through the existing explicit account import. Existing account builds take precedence over guest builds rather than mixing equipment sets.
- JSON backups include character definitions, collection data, and game character rules. Older backups without rules remain supported. Restoring rules/catalogs requires editor permission, as with other shared definitions.

<a id="reference-docs-character-management-md--related-capabilities"></a>
#### Related capabilities

The [Character Details guide](04-ai-feature-implementation.md#reference-docs-character-details-md) covers the current progression planner, owned equipment copies and material calculations. The [farming planner](04-ai-feature-implementation.md#reference-docs-farming-planner-md) describes configured upgrade costs and their inventory integration. Older name-based equipment and progression fields remain compatible; they are not the limits of the current implementation. Effective combat statistics, set bonuses and advanced optimization require their own verified game rules.


<a id="reference-docs-farming-planner-md"></a>
### Reference: docs/farming-planner.md

Imported 2026-11-29. Stored reference SHA-256: `28eca34989c7806cd4f43760c892e61703c182aa098124193a52d34d0ac25b1f`.

<a id="reference-docs-farming-planner-md--farming-planner"></a>
### Farming planner

Open **Farming** within a game. The page uses existing character goals and the same personal inventory as Inventory; it creates no duplicate character builds or stock records.

<a id="reference-docs-farming-planner-md--planning"></a>
#### Planning

- Active owned character goals are selected by default. Toggle portraits, select all, clear the selection, or include other owned characters. Preferences and filters are remembered per game and account in this browser.
- **Character upgrade recipes** calculates each unconsumed level, ascension, skill, and additional-progression transition from current to target. An explicit recipe with no costs is a verified free transition. A missing recipe produces a visible data issue and partial costs, never an invented zero.
- **Saved material plans** is a separate requirements mode for existing explicit plans. A shared plan is counted once even when several selected characters belong to it. Plans without assigned characters can be included explicitly. These modes avoid automatically counting an explicit plan and its character recipe twice in the Farming page.
- Requirements aggregate by canonical material ID before inventory is subtracted. Materials appearing under alternative sources retain the same owned quantity. No reservation, crafting conversion, or drop-rate estimate is assumed.
- Summary metrics count distinct shortages, acquisition groups with shortages, and known costs covered. They do not average unrelated item quantities into one percentage.

<a id="reference-docs-farming-planner-md--sources-and-schedule"></a>
#### Sources and schedule

Groups are based on configured acquisition sources, with many-to-many material mappings. Materials with no source remain visible in **Source not configured**. List view deduplicates materials. Both views support source category, region, rarity, missing/owned stock, availability, and sorting. Character links open the existing development planner directly. Material details edit the existing personal inventory and update all affected groups without reloading.

Schedule view shows configured weekly availability. A server's IANA time zone and local daily reset determine the current game day, including daylight-saving transitions. No game/server reset schedule is assumed. A source with no availability data is unknown; a rotating source without a selected server cannot be labelled available today. Source restrictions and guide links remain separate from weekly availability. Weekly reward claims and dated availability exceptions are not automatically tracked by this feature.

<a id="reference-docs-farming-planner-md--verified-data-configuration"></a>
#### Verified data configuration

Editors use **Configure farming data** to manage sources, their material mappings, weekday availability, locations/guide URLs, server resets, and individual character upgrade transitions. Definitions persist through the existing editor-only catalog API and revision checks:

- `characterRules.farming` contains shared source and server definitions.
- `characterDefinition.recipes` contains per-character transition costs using inventory material IDs and stable skill/progression keys.

Inventory and character planners also consume these recipes. Character details display known material costs and missing-data warnings; Inventory combines configured character costs with explicit saved plans. Users should avoid entering an explicit plan that duplicates an automatically calculated character goal when reviewing Inventory's combined totals.

No sample costs, locations, or schedules are seeded. Existing catalogs, character builds, quantities, and backups remain compatible. Existing JSON backups include these definitions through character rules and character definitions. Source references and recipe material IDs are validated against the selected game's catalog. Configuring farming data does not change a player's current progression or targets.

Numeric equipment/weapon upgrades are not represented by the current equipment-name model. Changed equipment goals are explicitly flagged as unsupported costs until that model and authoritative recipes exist.


<a id="reference-docs-inventory-management-md"></a>
### Reference: docs/inventory-management.md

Imported 2026-11-29. Stored reference SHA-256: `4345fccf76f1003031fbd51d11bf79e9111cfb4a358a1f71a8f0a56ed5570047`.

<a id="reference-docs-inventory-management-md--inventory-management"></a>
### Inventory management

Each game's Inventory page uses the existing shared catalog and account progress. Existing item IDs, quantities, equipment copies, character references, and manual plans are preserved; this change requires no destructive migration or live database changes.

<a id="reference-docs-inventory-management-md--everyday-use"></a>
#### Everyday use

The page has a Settings gear, horizontally scrolling categories, live material search, a summary of matching items, and independently collapsible groups. Search includes names, descriptions, aliases, and tags. Category selection includes descendants. The summary counts distinct matching definitions; Sufficient, Partial, and Missing count only items with positive requirements.

Owned quantities are editable in Normal Mode. Plus/minus saves one changed item through the existing revision-checked progress endpoint. Typed input commits on blur or Enter. Empty, negative, fractional, unsafe, and out-of-stack values are rejected. Failed saves retain the intended value and offer Retry. Updates preserve category expansion and do not replace the page layout.

The four summary counts appear in info boxes on one row. The gear dropdown provides **Import Counts** (JSON map, `{itemId, quantity}` record array, or `itemId,quantity` CSV) and **Reset Inventory**. Imports preview changes, reject invalid or foreign-game IDs as a whole, and leave omitted items untouched. Reset requires confirmation and clears all current-game counts regardless of search/category; shared definitions and upgrade goals remain intact. Owned equipment copies must be removed through their normal workflow before resetting their counts. Editors have an **Edit Mode** switch beside Settings; the **Create Item** button appears there only while Edit Mode is enabled.

An item name opens a compact explanation of its active requirements. There is no permanent details sidebar or farming-information panel. Large catalogs render incrementally in batches of 96 entries; quantity controls use full numbers rather than abbreviated editable values.

<a id="reference-docs-inventory-management-md--shared-catalog-editing"></a>
#### Shared catalog editing

Editors enable **Edit Mode** beside Settings to add, edit, remove, or deactivate item definitions. Quantity editing is independent of this mode. Existing shared item dialogs provide artwork selection, rarity, description, category, aliases, tags, and enabled status. Deactivation preserves account quantities. Removal remains subject to existing catalog reference checks and recipe validation.

**Settings → Categories, rarities & recipes** opens the Inventory section of the existing Game Rules editor. All changes save with the parent rules form. Configure:

- Categories: stable identifier, label, optional symbol, display order, optional parent, enabled status.
- Rarity icon backgrounds: explicit numeric rarity-to-color mappings for that game. Unconfigured rarities use a neutral background.
- Conversion recipes: stable identifier, output material and quantity, ingredients, currency materials, optional completed-content unlocks, and enabled status.

Categories and recipes live under `characterRules.inventory`; item assignments, aliases, tags, and deactivation live under `inventoryMetadata` on the existing inventory catalog entry. Legacy category text continues to work without configuration. New item category IDs must refer to configured categories. No real-game categories, recipes, rarity colors, or progression costs are fabricated or seeded automatically.

<a id="reference-docs-inventory-management-md--requirements"></a>
#### Requirements

`projects/common/inventory/inventory-requirements.ts` derives requirements from active manual material plans and the same shared progression calculators used by Character Details and farming. Character profile tracks, promotion, abilities, equipped upgrades, and unequipped equipment-copy upgrade targets contribute. A given equipment copy is counted once. Repeated material costs aggregate by stable material ID; currencies are inventory materials too.

Each contribution retains its character, equipment copy, or plan source. Manual plans remain independent goals: a manually entered plan intended to duplicate a character's existing target should not also be kept active. Unknown upgrade costs generate a visible warning; missing formulas are never treated as verified free upgrades. Needed, Missing, Surplus, and summary statuses are calculated views, never authoritative stored inventory quantities.

<a id="reference-docs-inventory-management-md--crafting"></a>
#### Crafting

An item with enabled recipes offers **Craft / Convert**. The dialog lists recipe alternatives, ingredient/currency needs, owned and reserved quantities, craftable batches, and the proposed inventory result. Multiple output recipes require selection. Chained conversions are optional; ambiguous intermediate conversions also require an explicit choice. Batch quantity means the number of executions of the selected recipe, multiplied by its configured output quantity.

Craft previews do not mutate inventory. Confirmation revalidates recipe configuration, availability, unlocks, quantities, reservations, and stack limits. Materials already required by active upgrade plans are reserved. Category and recipe graphs must be acyclic; recipe references must resolve within the current game's catalog.

Signed-in confirmation calls `POST /api/me/inventory/:game/craft` with `{ revision, recipeId, quantity, chained, recipeChoices }`. The server loads the authenticated account's progress and current shared rules, recomputes all changes, and applies ingredients, currencies, and outputs in one compare-and-swap account update. Stale revisions and duplicate submissions cannot partially consume ingredients or duplicate outputs. After a conflict, reload and review the updated recipe result before retrying. Guest crafting uses the same calculator and the existing local progress mutation.

Crafting material conversions do not create equipment instances, consume materials for merely setting character goals, or automatically complete progression tracks. Those remain separate workflows.

<a id="reference-docs-inventory-management-md--verification"></a>
#### Verification

Tests cover summary semantics, quantity validation and failed-save recovery, editor visibility, expansion state, profile-driven requirements, equipment deduplication, all eight configured game identities, currency and repeated ingredient costs, unlocks, alternative and chained recipes, cycles, stack limits, authentication, account isolation, stale revisions, and concurrent crafting confirmations. Browser checks use disposable guest storage and synthetic catalogs; they never connect to the live database.


<a id="reference-docs-teams-md"></a>
### Reference: docs/teams.md

Imported 2026-11-29. Stored reference SHA-256: `52a6ef813d1bb2295142c45f89fd4b89ed38e35b3efdfa4437df06062cf25251`.

<a id="reference-docs-teams-md--personal-teams"></a>
### Personal teams

Open **Teams** within a game to create, edit, and delete personal teams. Pick one or more owned characters from that game's collection. Name the team and optionally add notes; selection order determines member order. Partial teams are supported.

An editor configures **Maximum team size** in **Characters → Game rules** (1–12). Existing rules without this setting use four slots as a starting value. No game-specific capacity presets are assumed.

Teams belong to the player, not the shared catalog. They use the existing account progress API or guest browser storage under the reserved `<game>/@teams` key. Non-editors can create teams. The server verifies ownership, game membership, duplicate members, and capacity. Deleting a team leaves the character collection unchanged.

If a member is removed from the collection or a size limit is reduced, existing teams remain visible. Their next edit must resolve unavailable members or excess capacity. Existing shared catalog team records are preserved separately; they are not silently assigned to personal collections.

JSON exports include `personalTeams`. Import restores valid teams after collection data, and the explicit guest-progress import includes eligible guest teams without replacing existing account teams with the same ID.

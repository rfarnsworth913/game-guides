# Data Parsers Refactoring / Expansion

Extend the active synchronization pipeline to shared materials, weapons, equipment, characters, detailed events and content deltas. Reuse existing registries and import safeguards. A successful scrape of configured pages is not proof of complete game coverage.

Generated 2026-12-28 (America/New_York), checkout dev @ 8aae9a5f649601c3ebc20436125cb60581cc2bc4. **0/80 complete**; 60 tasks in the current combined active batch.

Edit checkboxes and the marked evidence/decision blocks. Regenerate using the [working-plan instructions](README.md); IDs and completed work survive regeneration. A checked baseline task only records its stated acceptance, not completion of its whole feature. Unchecked review tasks may concern code that already works.

This checkout and its existing branches are the accepted starting point. No branch synchronization, reset or recreation is a prerequisite. MongoDB is deployed on the NAS. The app, parsers and deployment automation are not deployed yet. See GL-BAS-003.

Execute the data-type phases first. Complete AR-T01, AR-T02 and AR-T03 before AR-LNT. Then continue with parsers, events, games and story guides. Other masters wait for the shared lint gate.

Tasks describe proposed changes. They do not change code, branches or deployment settings. Expand each phase file list for individual paths. A compatibility-check file only needs an edit if the contract change affects it. Proposed new files are labelled. Update the list before adding implementation files.

See [current implementation status](full-task-list.md#implementation-evidence) for completed schema changes and remaining work. Historical reference chapters below retain their original wording; current status and active task definitions take precedence.

See the [data types tracker](data-types-tracker.md) for declarations in each source file.

## Sequence and files

| Phase | Complete | Individual files |
| --- | ---: | --- |
| 01 - Ingestion contracts and source capabilities | 0/10 | [109 paths](#files-dp-con) |
| 02 - Materials data parsing | 0/10 | [62 paths](#files-dp-mat) |
| 03 - Weapons data parsing | 0/10 | [67 paths](#files-dp-wpn) |
| 04 - Equipment data parsing | 0/10 | [58 paths](#files-dp-eqp) |
| 05 - Character data parsing | 0/10 | [69 paths](#files-dp-chr) |
| 06 - Detailed events and recurring activities | 0/10 | [22 paths](#files-dp-evd) |
| 07 - Content deltas and safe publication | 0/10 | [121 paths](#files-dp-del) |
| 08 - Per-game rollout and proposed next capabilities | 0/10 | [12 paths](#files-dp-ext) |

Supported source scope starts with every parser configuration: Endfield, FGO, Genshin, GF2, Star Rail, NTE, Wuthering Waves and ZZZ. Final Fantasy XIV is excluded by the existing parser scope; new game configurations must be added to the capability matrix. Unsupported systems are explicit, not fabricated universal weapon/equipment rules.

## Checklist

### 01 - Ingestion contracts and source capabilities

<a id="files-dp-con"></a>
<details><summary>Individual files for DP-CON (109)</summary>

- [projects/data-parser/config/arknights-endfield.json](../../projects/data-parser/config/arknights-endfield.json) — Planned edit / compatibility check.
- [projects/data-parser/config/fate-grand-order.json](../../projects/data-parser/config/fate-grand-order.json) — Planned edit / compatibility check.
- [projects/data-parser/config/genshin-impact.json](../../projects/data-parser/config/genshin-impact.json) — Planned edit / compatibility check.
- [projects/data-parser/config/girls-frontline-2.json](../../projects/data-parser/config/girls-frontline-2.json) — Planned edit / compatibility check.
- [projects/data-parser/config/honkai-star-rail.json](../../projects/data-parser/config/honkai-star-rail.json) — Planned edit / compatibility check.
- [projects/data-parser/config/neverness-to-everness.json](../../projects/data-parser/config/neverness-to-everness.json) — Planned edit / compatibility check.
- [projects/data-parser/config/silver-palace.json](../../projects/data-parser/config/silver-palace.json) — Planned edit / compatibility check.
- [projects/data-parser/config/wuthering-waves.json](../../projects/data-parser/config/wuthering-waves.json) — Planned edit / compatibility check.
- [projects/data-parser/config/zenless-zone-zero.json](../../projects/data-parser/config/zenless-zone-zero.json) — Planned edit / compatibility check.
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

</details>

- [ ] **[DP-CON-001] Record the active eight-game parser baseline**
  - After: AR-PAR-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 101.
  - Tasks:
    - Source inspection records runner, profiles and canonical version/events/recurrence commands.
    - Unused legacy parsers are removed.
    - historical live reports remain dated evidence, not current success claims.
  - Individual files: [DP-CON file list](#files-dp-con).
  <!-- notes:DP-CON-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-001 -->

- [ ] **[DP-CON-002] Create a game by capability coverage matrix**
  - After: AR-PAR-010, AR-LNT-010, DP-CON-001.
  - Priority: p2.
  - Active queue: 102.
  - Tasks:
    - Record version, recurrence, materials, weapons, equipment, characters, collectibles, video discovery, event details and delta support.
    - Distinguish captured evidence, URL comparison and approved imports.
    - Scope variety channels globally without duplicating scans per game.
  - Individual files: [DP-CON file list](#files-dp-con).
  <!-- notes:DP-CON-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-002 -->

- [ ] **[DP-CON-003] Define canonical ingest records and provenance**
  - After: AR-PAR-010, AR-LNT-010, DP-CON-002.
  - Priority: p2.
  - Active queue: 103.
  - Tasks:
    - Imported candidates carry game ID, source ID/URL, region/language, fetched time, source revision and transformation version outside personal progress.
  - Individual files: [DP-CON file list](#files-dp-con).
  <!-- notes:DP-CON-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-003 -->

- [ ] **[DP-CON-004] Define stable external-to-canonical ID mapping**
  - After: AR-PAR-010, AR-LNT-010, DP-CON-003.
  - Priority: p2.
  - Active queue: 104.
  - Tasks:
    - Renames, punctuation changes, aliases and localized titles resolve to stable identities instead of generating new records on each scrape.
  - Individual files: [DP-CON file list](#files-dp-con).
  <!-- notes:DP-CON-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-004 -->

- [ ] **[DP-CON-005] Define per-field import ownership and editor locks**
  - After: AR-PAR-010, AR-LNT-010, DP-CON-004.
  - Priority: p2.
  - Active queue: 105.
  - Tasks:
    - Source-owned, manually curated and derived fields have explicit merge precedence.
    - parser reruns preserve editor overrides.
  - Individual files: [DP-CON file list](#files-dp-con).
  <!-- notes:DP-CON-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-005 -->

- [ ] **[DP-CON-006] Define run manifests and reviewable change sets**
  - After: AR-PAR-010, AR-LNT-010, DP-CON-005.
  - Priority: p2.
  - Active queue: 106.
  - Tasks:
    - Dry runs produce adds, updates, unchanged, unresolved and retirement candidates with counts, reasons and affected references.
  - Individual files: [DP-CON file list](#files-dp-con).
  <!-- notes:DP-CON-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-006 -->

- [ ] **[DP-CON-007] Version source schemas and extraction fixtures**
  - After: AR-PAR-010, AR-LNT-010, DP-CON-006.
  - Priority: p2.
  - Active queue: 107.
  - Tasks:
    - Retain dated raw captures and fixture schemas.
    - Test wiki headings, anchored zones, collectible list links and Game8 chapter headers.
    - Missing sections or pagination failures must retain successful checkpoints.
    - Exclude configured reference sections.
  - Individual files: [DP-CON file list](#files-dp-con).
  <!-- notes:DP-CON-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-007 -->

- [ ] **[DP-CON-008] Add selective capability CLI and validation**
  - After: AR-PAR-010, AR-LNT-010, DP-CON-007.
  - Priority: p2.
  - Active queue: 108.
  - Tasks:
    - Commands can target games/capabilities and validate config before network or DB access.
    - unsupported selections fail clearly.
  - Individual files: [DP-CON file list](#files-dp-con).
  <!-- notes:DP-CON-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-008 -->

- [ ] **[DP-CON-009] Extend runtime validation and storage adapters**
  - After: AR-PAR-010, AR-LNT-010, DP-CON-008.
  - Priority: p2.
  - Active queue: 109.
  - Tasks:
    - Schema validation rejects malformed candidates and imports through canonical game contracts rather than unknown arrays.
  - Individual files: [DP-CON file list](#files-dp-con).
  <!-- notes:DP-CON-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-009 -->

- [ ] **[DP-CON-010] GATE prove additive import isolation**
  - After: AR-PAR-010, AR-LNT-010, DP-CON-009.
  - Priority: p1.
  - Active queue: 110.
  - Tasks:
    - Fixture and disposable-DB runs show idempotence, no personal writes, preservation of unrelated fields and safe rollback manifests for each capability.
  - Individual files: [DP-CON file list](#files-dp-con).
  <!-- notes:DP-CON-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-010 -->

### 02 - Materials data parsing

<a id="files-dp-mat"></a>
<details><summary>Individual files for DP-MAT (62)</summary>

- [projects/common/farming/farming-config.ts](../../projects/common/farming/farming-config.ts) — Planned edit / compatibility check.
- [projects/common/farming/farming.ts](../../projects/common/farming/farming.ts) — Planned edit / compatibility check.
- [projects/common/inventory/inventory-config.ts](../../projects/common/inventory/inventory-config.ts) — Planned edit / compatibility check.
- [projects/common/inventory/inventory-crafting.ts](../../projects/common/inventory/inventory-crafting.ts) — Planned edit / compatibility check.
- [projects/common/inventory/inventory-requirements.ts](../../projects/common/inventory/inventory-requirements.ts) — Planned edit / compatibility check.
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
- [projects/lib/types/inventory.type.ts](../../projects/lib/types/inventory.type.ts) — Planned edit / compatibility check.

</details>

- [ ] **[DP-MAT-001] Select and record authoritative material sources**
  - After: DP-CON-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 161.
  - Tasks:
    - Each game has reviewed source/licensing/locale coverage and an explicit unsupported status where no reliable source is available.
  - Individual files: [DP-MAT file list](#files-dp-mat).
  <!-- notes:DP-MAT-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-001 -->

- [ ] **[DP-MAT-002] Extract material identities and metadata**
  - After: DP-CON-010, AR-LNT-010, DP-MAT-001.
  - Priority: p2.
  - Active queue: 162.
  - Tasks:
    - Canonical IDs, English names, descriptions, rarity, category, stack rules and source URLs are validated without inventing absent values.
  - Individual files: [DP-MAT file list](#files-dp-mat).
  <!-- notes:DP-MAT-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-002 -->

- [ ] **[DP-MAT-003] Extract material artwork and attribution references**
  - After: DP-CON-010, AR-LNT-010, DP-MAT-002.
  - Priority: p2.
  - Active queue: 163.
  - Tasks:
    - Image URLs/credits link to existing asset infrastructure with a controlled download/cache policy and no personal media writes.
  - Individual files: [DP-MAT file list](#files-dp-mat).
  <!-- notes:DP-MAT-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-003 -->

- [ ] **[DP-MAT-004] Extract currency and experience material semantics**
  - After: DP-CON-010, AR-LNT-010, DP-MAT-003.
  - Priority: p2.
  - Active queue: 164.
  - Tasks:
    - Currencies, EXP items and generic materials are distinguished with exact quantity/unit representations.
  - Individual files: [DP-MAT file list](#files-dp-mat).
  <!-- notes:DP-MAT-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-004 -->

- [ ] **[DP-MAT-005] Extract acquisition source mappings**
  - After: DP-CON-010, AR-LNT-010, DP-MAT-004.
  - Priority: p2.
  - Active queue: 165.
  - Tasks:
    - Many-to-many material/source relationships include locations and URLs.
    - unknown locations remain visible as unknown.
  - Individual files: [DP-MAT file list](#files-dp-mat).
  <!-- notes:DP-MAT-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-005 -->

- [ ] **[DP-MAT-006] Extract crafting and conversion recipes**
  - After: DP-CON-010, AR-LNT-010, DP-MAT-005.
  - Priority: p2.
  - Active queue: 166.
  - Tasks:
    - Inputs, outputs, currency costs, quantities and unlock references use existing material IDs and reject cycles/ambiguous identities.
  - Individual files: [DP-MAT file list](#files-dp-mat).
  <!-- notes:DP-MAT-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-006 -->

- [ ] **[DP-MAT-007] Extract availability and reset metadata**
  - After: DP-CON-010, AR-LNT-010, DP-MAT-006.
  - Priority: p2.
  - Active queue: 167.
  - Tasks:
    - Weekdays, server regions, reset calendars and exceptions retain provenance and do not use machine-local assumptions.
  - Individual files: [DP-MAT file list](#files-dp-mat).
  <!-- notes:DP-MAT-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-007 -->

- [ ] **[DP-MAT-008] Stage material additions and updates for review**
  - After: DP-CON-010, AR-LNT-010, DP-MAT-007.
  - Priority: p2.
  - Active queue: 168.
  - Tasks:
    - Field diffs respect manual category overrides, stable IDs and currently referenced recipes and plans.
  - Individual files: [DP-MAT file list](#files-dp-mat).
  <!-- notes:DP-MAT-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-008 -->

- [ ] **[DP-MAT-009] Test material parsing across supported layouts**
  - After: DP-CON-010, AR-LNT-010, DP-MAT-008.
  - Priority: p2.
  - Active queue: 169.
  - Tasks:
    - Saved fixtures cover pagination, missing rarity, renamed items, duplicate sources and unsupported schedules.
  - Individual files: [DP-MAT file list](#files-dp-mat).
  <!-- notes:DP-MAT-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-009 -->

- [ ] **[DP-MAT-010] GATE import materials without changing inventory counts**
  - After: DP-CON-010, AR-LNT-010, DP-MAT-009.
  - Priority: p1.
  - Active queue: 170.
  - Tasks:
    - Repeated disposable imports are no-ops after first application.
    - user quantities, equipment copies and recipe references remain intact.
  - Individual files: [DP-MAT file list](#files-dp-mat).
  <!-- notes:DP-MAT-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-010 -->

### 03 - Weapons data parsing

<a id="files-dp-wpn"></a>
<details><summary>Individual files for DP-WPN (67)</summary>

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
- [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts) — Planned edit / compatibility check.

</details>

- [ ] **[DP-WPN-001] Map per-game weapon systems and terminology**
  - After: DP-MAT-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 191.
  - Tasks:
    - Weapons, light cones, W-Engines and equivalent systems map through configured definitions.
    - non-applicable games are explicit.
  - Individual files: [DP-WPN file list](#files-dp-wpn).
  <!-- notes:DP-WPN-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-001 -->

- [ ] **[DP-WPN-002] Extract weapon identity rarity and allowed types**
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-001.
  - Priority: p2.
  - Active queue: 192.
  - Tasks:
    - Definitions retain stable IDs, display labels, base metadata, artwork and source provenance without creating owned copies.
  - Individual files: [DP-WPN file list](#files-dp-wpn).
  <!-- notes:DP-WPN-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-002 -->

- [ ] **[DP-WPN-003] Extract level promotion and enhancement limits**
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-002.
  - Priority: p2.
  - Active queue: 193.
  - Tasks:
    - Game rules and weapon rarity determine valid caps and transitions.
    - unavailable rules are reported as gaps.
  - Individual files: [DP-WPN file list](#files-dp-wpn).
  <!-- notes:DP-WPN-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-003 -->

- [ ] **[DP-WPN-004] Extract base and scaling stats by level**
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-003.
  - Priority: p2.
  - Active queue: 194.
  - Tasks:
    - Curves/tables use validated units and precision.
    - mixed percentage/flat stats cannot be silently combined.
  - Individual files: [DP-WPN file list](#files-dp-wpn).
  <!-- notes:DP-WPN-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-004 -->

- [ ] **[DP-WPN-005] Extract passive effects and enhancement descriptions**
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-004.
  - Priority: p2.
  - Active queue: 195.
  - Tasks:
    - Structured known effects retain original text and source links.
    - unsupported formulas remain descriptions.
  - Individual files: [DP-WPN file list](#files-dp-wpn).
  <!-- notes:DP-WPN-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-005 -->

- [ ] **[DP-WPN-006] Extract upgrade material and currency costs**
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-005.
  - Priority: p2.
  - Active queue: 196.
  - Tasks:
    - Per-transition recipes use canonical material IDs and distinguish missing costs from verified zero-cost transitions.
  - Individual files: [DP-WPN file list](#files-dp-wpn).
  <!-- notes:DP-WPN-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-006 -->

- [ ] **[DP-WPN-007] Resolve weapon restrictions and character compatibility**
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-006.
  - Priority: p2.
  - Active queue: 197.
  - Tasks:
    - Known type/slot restrictions reference game rules.
    - unverified best-in-slot recommendations are outside parser authority.
  - Individual files: [DP-WPN file list](#files-dp-wpn).
  <!-- notes:DP-WPN-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-007 -->

- [ ] **[DP-WPN-008] Review weapon diff and editor-override behavior**
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-007.
  - Priority: p2.
  - Active queue: 198.
  - Tasks:
    - Source changes are staged per field and cannot overwrite curated descriptions or personal upgrade goals.
  - Individual files: [DP-WPN file list](#files-dp-wpn).
  <!-- notes:DP-WPN-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-008 -->

- [ ] **[DP-WPN-009] Test weapon fixture and identity edge cases**
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-008.
  - Priority: p2.
  - Active queue: 199.
  - Tasks:
    - Fixtures cover renamed weapons, duplicated variants, regional differences and incomplete progression tables.
  - Individual files: [DP-WPN file list](#files-dp-wpn).
  <!-- notes:DP-WPN-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-009 -->

- [ ] **[DP-WPN-010] GATE import weapon definitions without personal side effects**
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-009.
  - Priority: p1.
  - Active queue: 200.
  - Tasks:
    - No owned weapon, assignment, current level or target is created or changed.
    - all recipe references resolve.
  - Individual files: [DP-WPN file list](#files-dp-wpn).
  <!-- notes:DP-WPN-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-010 -->

### 04 - Equipment data parsing

<a id="files-dp-eqp"></a>
<details><summary>Individual files for DP-EQP (58)</summary>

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
- [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/farming-config.type.ts](../../projects/lib/types/farming-config.type.ts) — Planned edit / compatibility check.

</details>

- [ ] **[DP-EQP-001] Map equipment families and slot models per game**
  - After: DP-WPN-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 201.
  - Tasks:
    - Relics, artifacts, gear and equivalent systems have configured slots and supported applicability before extraction begins.
  - Individual files: [DP-EQP file list](#files-dp-eqp).
  <!-- notes:DP-EQP-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-001 -->

- [ ] **[DP-EQP-002] Extract equipment and set identities**
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-001.
  - Priority: p2.
  - Active queue: 202.
  - Tasks:
    - Pieces, sets, names, rarity, artwork and canonical source references remain stable across reruns.
  - Individual files: [DP-EQP file list](#files-dp-eqp).
  <!-- notes:DP-EQP-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-002 -->

- [ ] **[DP-EQP-003] Extract set bonuses and effect text**
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-002.
  - Priority: p2.
  - Active queue: 203.
  - Tasks:
    - Piece-count thresholds and descriptions are typed without assuming every game shares the same set model.
  - Individual files: [DP-EQP file list](#files-dp-eqp).
  <!-- notes:DP-EQP-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-003 -->

- [ ] **[DP-EQP-004] Extract permitted main and substat pools**
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-003.
  - Priority: p2.
  - Active queue: 204.
  - Tasks:
    - Slot, rarity, tier and unit restrictions are captured with provenance.
    - randomized personal rolls are never scraped as account data.
  - Individual files: [DP-EQP file list](#files-dp-eqp).
  <!-- notes:DP-EQP-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-004 -->

- [ ] **[DP-EQP-005] Extract equipment progression rules**
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-004.
  - Priority: p2.
  - Active queue: 205.
  - Tasks:
    - Level/enhancement caps and allowed transitions map to the existing progression contracts.
  - Individual files: [DP-EQP file list](#files-dp-eqp).
  <!-- notes:DP-EQP-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-005 -->

- [ ] **[DP-EQP-006] Extract upgrade and salvage rules where verified**
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-005.
  - Priority: p2.
  - Active queue: 206.
  - Tasks:
    - Costs and outputs use canonical materials.
    - unsupported salvage systems are flagged rather than approximated.
  - Individual files: [DP-EQP file list](#files-dp-eqp).
  <!-- notes:DP-EQP-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-006 -->

- [ ] **[DP-EQP-007] Extract equipment acquisition sources**
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-006.
  - Priority: p2.
  - Active queue: 207.
  - Tasks:
    - Set/piece/source links deduplicate materials and preserve source availability semantics.
  - Individual files: [DP-EQP file list](#files-dp-eqp).
  <!-- notes:DP-EQP-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-007 -->

- [ ] **[DP-EQP-008] Stage conflicting set and stat changes**
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-007.
  - Priority: p2.
  - Active queue: 208.
  - Tasks:
    - Reports identify existing character assignments or plans affected by changed rules without rewriting those assignments.
  - Individual files: [DP-EQP file list](#files-dp-eqp).
  <!-- notes:DP-EQP-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-008 -->

- [ ] **[DP-EQP-009] Test equipment source variants and missing tables**
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-008.
  - Priority: p2.
  - Active queue: 209.
  - Tasks:
    - Fixtures distinguish cosmetic variants, pieces, sets, base stats and unknown progression data.
  - Individual files: [DP-EQP file list](#files-dp-eqp).
  <!-- notes:DP-EQP-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-009 -->

- [ ] **[DP-EQP-010] GATE import shared equipment only**
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-009.
  - Priority: p1.
  - Active queue: 210.
  - Tasks:
    - Imports preserve every personal EquipmentInstance ID, rolled stat, assignment and current/target progression value.
  - Individual files: [DP-EQP file list](#files-dp-eqp).
  <!-- notes:DP-EQP-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-010 -->

### 05 - Character data parsing

<a id="files-dp-chr"></a>
<details><summary>Individual files for DP-CHR (69)</summary>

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
- [projects/lib/types/character-progress.type.ts](../../projects/lib/types/character-progress.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/character.type.ts](../../projects/lib/types/character.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/workspace.type.ts](../../projects/lib/types/workspace.type.ts) — Planned edit / compatibility check.

</details>

- [ ] **[DP-CHR-001] Map shared character IDs to existing story references**
  - After: DP-EQP-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 221.
  - Tasks:
    - An alias/identity report resolves current story/catalog characters before new source candidates are admitted.
  - Individual files: [DP-CHR file list](#files-dp-chr).
  <!-- notes:DP-CHR-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-001 -->

- [ ] **[DP-CHR-002] Extract character name rarity and classification**
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-001.
  - Priority: p2.
  - Active queue: 222.
  - Tasks:
    - Weapon/damage types, roles and affiliations use configured game-rule vocabularies with unresolved-value diagnostics.
  - Individual files: [DP-CHR file list](#files-dp-chr).
  <!-- notes:DP-CHR-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-002 -->

- [ ] **[DP-CHR-003] Extract character release version and date precision**
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-002.
  - Priority: p2.
  - Active queue: 223.
  - Tasks:
    - Introduced patch, actual date and unknown dates remain separate and retain region/source meaning.
  - Individual files: [DP-CHR file list](#files-dp-chr).
  <!-- notes:DP-CHR-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-003 -->

- [ ] **[DP-CHR-004] Extract icon splash art and banner references**
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-003.
  - Priority: p2.
  - Active queue: 224.
  - Tasks:
    - The three artwork roles reuse shared character fields and preserve editor-selected images and attribution.
  - Individual files: [DP-CHR file list](#files-dp-chr).
  <!-- notes:DP-CHR-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-004 -->

- [ ] **[DP-CHR-005] Extract skills and passive descriptions**
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-004.
  - Priority: p2.
  - Active queue: 225.
  - Tasks:
    - Stable skill IDs, names, unlock conditions and level caps remain independent of personal skill levels.
  - Individual files: [DP-CHR file list](#files-dp-chr).
  <!-- notes:DP-CHR-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-005 -->

- [ ] **[DP-CHR-006] Extract progression profiles and game-rule links**
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-005.
  - Priority: p2.
  - Active queue: 226.
  - Tasks:
    - Per-character exceptions reference shared profiles rather than copying universal limits into every character.
  - Individual files: [DP-CHR file list](#files-dp-chr).
  <!-- notes:DP-CHR-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-006 -->

- [ ] **[DP-CHR-007] Extract character upgrade costs and unlock requirements**
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-006.
  - Priority: p2.
  - Active queue: 227.
  - Tasks:
    - Recipes use material IDs and valid transition keys.
    - missing costs remain visible warnings.
  - Individual files: [DP-CHR file list](#files-dp-chr).
  <!-- notes:DP-CHR-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-007 -->

- [ ] **[DP-CHR-008] Preserve resources and manually curated guide links**
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-007.
  - Priority: p2.
  - Active queue: 228.
  - Tasks:
    - Parser imports enrich source-owned fields while retaining existing lore/media/community links and descriptions.
  - Individual files: [DP-CHR file list](#files-dp-chr).
  <!-- notes:DP-CHR-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-008 -->

- [ ] **[DP-CHR-009] Test character variants aliases and incomplete pages**
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-008.
  - Priority: p2.
  - Active queue: 229.
  - Tasks:
    - Fixtures cover protagonists, alternate forms, unreleased characters, duplicate names and missing artwork.
  - Individual files: [DP-CHR file list](#files-dp-chr).
  <!-- notes:DP-CHR-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-009 -->

- [ ] **[DP-CHR-010] GATE unify parsed characters across consumers**
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-009.
  - Priority: p1.
  - Active queue: 230.
  - Tasks:
    - Catalog, planner and story references resolve the same shared definition.
    - ownership, equipment and user targets are unchanged.
  - Individual files: [DP-CHR file list](#files-dp-chr).
  <!-- notes:DP-CHR-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-010 -->

### 06 - Detailed events and recurring activities

<a id="files-dp-evd"></a>
<details><summary>Individual files for DP-EVD (22)</summary>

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
- [projects/data-parser/src/sync/event-dates.spec.ts](../../projects/data-parser/src/sync/event-dates.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/extract.ts](../../projects/data-parser/src/sync/extract.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts) — Planned edit / compatibility check.

</details>

- [ ] **[DP-EVD-001] Inventory event details required by current consumers**
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 241.
  - Tasks:
    - The matrix lists calendar/story/dashboard fields, known source coverage and deliberately unsupported reward/objective systems.
  - Individual files: [DP-EVD file list](#files-dp-evd).
  <!-- notes:DP-EVD-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-001 -->

- [ ] **[DP-EVD-002] Extract event summaries artwork and source references**
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-001.
  - Priority: p2.
  - Active queue: 242.
  - Tasks:
    - Details enrich a shared event definition rather than generating duplicate story/calendar records.
  - Individual files: [DP-EVD file list](#files-dp-evd).
  <!-- notes:DP-EVD-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-002 -->

- [ ] **[DP-EVD-003] Extract objectives stages and progression units**
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-002.
  - Priority: p2.
  - Active queue: 243.
  - Tasks:
    - Reuse standard content groups and rows for event objectives.
    - Preserve row, header and route identities across reordered source lists.
    - Keep shared objectives separate from personal completion.
    - Test partial and optional objectives.
  - Individual files: [DP-EVD file list](#files-dp-evd).
  <!-- notes:DP-EVD-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-003 -->

- [ ] **[DP-EVD-004] Extract access requirements and related quests**
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-003.
  - Priority: p2.
  - Active queue: 244.
  - Tasks:
    - Searchable canonical references are resolved when possible.
    - plain-text conditions remain valid and uncertainty is explicit.
  - Individual files: [DP-EVD file list](#files-dp-evd).
  <!-- notes:DP-EVD-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-004 -->

- [ ] **[DP-EVD-005] Extract rewards and participation metadata where supported**
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-004.
  - Priority: p2.
  - Active queue: 245.
  - Tasks:
    - Reward quantities, eligibility and units are validated independently of owned inventory or claimed status.
  - Individual files: [DP-EVD file list](#files-dp-evd).
  <!-- notes:DP-EVD-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-005 -->

- [ ] **[DP-EVD-006] Separate announced unknown and withdrawn dates**
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-005.
  - Priority: p2.
  - Active queue: 246.
  - Tasks:
    - Unpublished dates are not invented.
    - missing rows are reported and do not erase existing events.
  - Individual files: [DP-EVD file list](#files-dp-evd).
  <!-- notes:DP-EVD-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-006 -->

- [ ] **[DP-EVD-007] Audit summoning banners and permanent modes per game**
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-006.
  - Priority: p2.
  - Active queue: 247.
  - Tasks:
    - Dedicated coverage distinguishes banners, shops, battle passes, recurring endgame cycles and one-off limited events.
  - Individual files: [DP-EVD file list](#files-dp-evd).
  <!-- notes:DP-EVD-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-007 -->

- [ ] **[DP-EVD-008] Fix documented dynamic-source layout gaps with fixtures**
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-007.
  - Priority: p2.
  - Active queue: 248.
  - Tasks:
    - Revalidate Endfield/Genshin/HSR/Wuwa/ZZZ and other configured adapters against fresh evidence rather than assuming November 21 findings still apply.
  - Individual files: [DP-EVD file list](#files-dp-evd).
  <!-- notes:DP-EVD-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-008 -->

- [ ] **[DP-EVD-009] Test deduplication of file links titles and repeated cycles**
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-008.
  - Priority: p2.
  - Active queue: 249.
  - Tasks:
    - ZZZ File: candidates, Final Callback aliases and Theater overlap produce one canonical definition per actual occurrence.
  - Individual files: [DP-EVD file list](#files-dp-evd).
  <!-- notes:DP-EVD-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-009 -->

- [ ] **[DP-EVD-010] GATE validate two-month recurrence and dynamic coverage**
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-009.
  - Priority: p1.
  - Active queue: 250.
  - Tasks:
    - A fixed-clock expectation report proves configured coverage per game and lists every skipped/unsupported dynamic source separately.
  - Individual files: [DP-EVD file list](#files-dp-evd).
  <!-- notes:DP-EVD-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-010 -->

### 07 - Content deltas and safe publication

<a id="files-dp-del"></a>
<details><summary>Individual files for DP-DEL (121)</summary>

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
- [projects/data-parser/sources/collectibles.json](../../projects/data-parser/sources/collectibles.json) — Planned edit / compatibility check.
- [projects/data-parser/src/services/data-service.ts](../../projects/data-parser/src/services/data-service.ts) — Planned edit / compatibility check.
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
- [projects/guides-app/src/app/features/administration/content-review/content-review.html](../../projects/guides-app/src/app/features/administration/content-review/content-review.html) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/content-review/content-review.scss](../../projects/guides-app/src/app/features/administration/content-review/content-review.scss) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/content-review/content-review.spec.ts](../../projects/guides-app/src/app/features/administration/content-review/content-review.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/features/administration/content-review/content-review.ts](../../projects/guides-app/src/app/features/administration/content-review/content-review.ts) — Planned edit / compatibility check.
- [projects/lib/constants/story-page-sources.constants.ts](../../projects/lib/constants/story-page-sources.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/story-video-exclusions.constants.ts](../../projects/lib/constants/story-video-exclusions.constants.ts) — Planned edit / compatibility check.
- [projects/lib/constants/story-video-sources.constants.ts](../../projects/lib/constants/story-video-sources.constants.ts) — Planned edit / compatibility check.
- [projects/lib/types/collectibles.type.ts](../../projects/lib/types/collectibles.type.ts) — Planned edit / compatibility check.
- [projects/lib/types/content-review.type.ts](../../projects/lib/types/content-review.type.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/migrations/character-story-migration.ts](../../projects/middleware/scripts/migrations/character-story-migration.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/migrations/entity-ids.ts](../../projects/middleware/scripts/migrations/entity-ids.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/migrations/event-schedule-audit.ts](../../projects/middleware/scripts/migrations/event-schedule-audit.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/migrations/image-category-migration.ts](../../projects/middleware/scripts/migrations/image-category-migration.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/migrations/main-quest-migration.ts](../../projects/middleware/scripts/migrations/main-quest-migration.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/achievement-category-review.ts](../../projects/middleware/src/modules/content-review/achievement-category-review.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/content-review.repository.ts](../../projects/middleware/src/modules/content-review/content-review.repository.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/content-review.routes.ts](../../projects/middleware/src/modules/content-review/content-review.routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/content-review.test.ts](../../projects/middleware/src/modules/content-review/content-review.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/event-classification-review.ts](../../projects/middleware/src/modules/content-review/event-classification-review.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/objectives.test.ts](../../projects/middleware/src/modules/content-review/objectives.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/content-review/objectives.ts](../../projects/middleware/src/modules/content-review/objectives.ts) — Planned edit / compatibility check.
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

</details>

- [ ] **[DP-DEL-001] Define content snapshot and delta identity**
  - After: DP-EVD-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Inventory the existing discovery registry, managed source registries and review collections.
    - Separate captures, comparisons and approved deltas.
    - Record source scope, extraction version and identity rules without personal data.
    - Historical scan counts are dated evidence.
    - Verify excluded Administrative District links stay out of the review queue after rescans.
  - Individual files: [DP-DEL file list](#files-dp-del).
  <!-- notes:DP-DEL-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-001 -->

- [ ] **[DP-DEL-002] Generate field-level additions updates and unchanged sets**
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-001.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Build true field-level deltas beyond the existing missing-URL comparisons.
    - Preserve wiki zone fragments and distinct Findings fragments where configured.
    - Compare Game8 mission and chapter URLs without profile/navigation links.
    - Do not infer cross-wiki equivalence from titles.
  - Individual files: [DP-DEL file list](#files-dp-del).
  <!-- notes:DP-DEL-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-002 -->

- [ ] **[DP-DEL-003] Represent missing source records as retirement candidates**
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-002.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Never clear catalog content because a source is absent, blocked or partially paginated.
    - Keep YouTube Videos-only exclusions and ignored-video decisions.
    - Scan patch-gated collectibles only after confirmed releases.
    - Retain unmapped and unlinked evidence for review.
  - Individual files: [DP-DEL file list](#files-dp-del).
  <!-- notes:DP-DEL-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-003 -->

- [ ] **[DP-DEL-004] Provide a review and apply workflow**
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-003.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Extend the existing editor-only global Content Review screen.
    - Add explicit game assignment, ignore, restore and approve actions.
    - Persist decisions across weekly rescans.
    - Require checksum and base-revision validation before imports.
    - A source promotion is not a catalog import.
  - Individual files: [DP-DEL file list](#files-dp-del).
  <!-- notes:DP-DEL-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-004 -->

- [ ] **[DP-DEL-005] Preserve editor overrides and merge conflicts**
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-004.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Locked/manual fields survive.
    - competing source/editor updates create reviewable conflicts instead of last-writer-wins overwrites.
  - Individual files: [DP-DEL file list](#files-dp-del).
  <!-- notes:DP-DEL-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-005 -->

- [ ] **[DP-DEL-006] Link patch changes to affected content and plans**
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-005.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Impact reports enumerate shared references and derived calculations while preserving user quantities and completion.
  - Individual files: [DP-DEL file list](#files-dp-del).
  <!-- notes:DP-DEL-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-006 -->

- [ ] **[DP-DEL-007] Store bounded delta history and rollback metadata**
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-006.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Applied run IDs, old/new values and schema versions support audited recovery with explicit retention limits.
  - Individual files: [DP-DEL file list](#files-dp-del).
  <!-- notes:DP-DEL-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-007 -->

- [ ] **[DP-DEL-008] Add atomic or resumable import batches**
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-007.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Preserve channel-specific incremental and full-history checkpoints.
    - Bound history jobs and retain completed captures for recovery.
    - Test interruption before save, partial imports and retry idempotence.
    - Promote raw sources only after saved comparisons are verified.
  - Individual files: [DP-DEL file list](#files-dp-del).
  <!-- notes:DP-DEL-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-008 -->

- [ ] **[DP-DEL-009] Test identical stale conflicting and interrupted deltas**
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-008.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Fixtures and disposable DB checks prove no-op reruns, revision failures and safe recovery without duplicate records.
  - Individual files: [DP-DEL file list](#files-dp-del).
  <!-- notes:DP-DEL-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-009 -->

- [ ] **[DP-DEL-010] GATE export a shared-data-only release package**
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-009.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - A manifest, schema version, record counts and asset checksums can be consumed by NAS-to-remote publication without account collections.
  - Individual files: [DP-DEL file list](#files-dp-del).
  <!-- notes:DP-DEL-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-010 -->

### 08 - Per-game rollout and proposed next capabilities

<a id="files-dp-ext"></a>
<details><summary>Individual files for DP-EXT (12)</summary>

- [docs/work-plans/02-data-parser-expansion.md](../../docs/work-plans/02-data-parser-expansion.md) — Regenerate reference chapter.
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
- [projects/data-parser/src/sync/game-profiles.ts](../../projects/data-parser/src/sync/game-profiles.ts) — Planned edit / compatibility check.

</details>

- [ ] **[DP-EXT-001] Validate the Endfield capability rollout**
  - After: DP-DEL-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Each declared capability has current fixtures, live/blocked evidence, dry-run deltas and a preservation check.
    - no unsupported fields are silently filled.
  - Individual files: [DP-EXT file list](#files-dp-ext).
  <!-- notes:DP-EXT-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-001 -->

- [ ] **[DP-EXT-002] Validate the Genshin capability rollout**
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-001.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Materials, weapons, artifacts, characters, banners, events and resets have explicit per-source coverage and region/version semantics.
  - Individual files: [DP-EXT file list](#files-dp-ext).
  <!-- notes:DP-EXT-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-002 -->

- [ ] **[DP-EXT-003] Validate the Star Rail capability rollout**
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-002.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Light cones, relics, characters, progression and recurring endgame schedules are validated separately from broad version windows.
  - Individual files: [DP-EXT file list](#files-dp-ext).
  <!-- notes:DP-EXT-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-003 -->

- [ ] **[DP-EXT-004] Validate the Wuthering Waves capability rollout**
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-003.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Weapons, echoes/equivalent equipment, characters and dynamic event/reset layouts have supported/partial status and test evidence.
  - Individual files: [DP-EXT file list](#files-dp-ext).
  <!-- notes:DP-EXT-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-004 -->

- [ ] **[DP-EXT-005] Validate the ZZZ capability rollout**
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-004.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - W-Engines, equipment, agents, banners and cleaned event identities have independent acceptance evidence.
  - Individual files: [DP-EXT file list](#files-dp-ext).
  <!-- notes:DP-EXT-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-005 -->

- [ ] **[DP-EXT-006] Validate FGO GF2 and NTE applicability**
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-005.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Each game's app/content version meaning, region, weapon/equipment applicability and unsupported source areas are documented.
    - Final Fantasy XIV remains excluded unless explicitly scoped later.
  - Individual files: [DP-EXT file list](#files-dp-ext).
  <!-- notes:DP-EXT-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-006 -->

- [ ] **[DP-EXT-007] Propose acquisition and upgrade-economy extensions**
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-006.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Rank EXP tables, currency conversions, verified drop ranges and shop limits by benefit/source reliability.
    - no drop-rate optimizer ships without verified data.
  - Individual files: [DP-EXT file list](#files-dp-ext).
  <!-- notes:DP-EXT-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-007 -->

- [ ] **[DP-EXT-008] Propose quest achievement and localization deltas**
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-007.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Define an opt-in backlog for quest graphs, achievements, translations and relationship extraction with source permission and identity prerequisites.
  - Individual files: [DP-EXT file list](#files-dp-ext).
  <!-- notes:DP-EXT-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-008 -->

- [ ] **[DP-EXT-009] Propose source-health and freshness automation**
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-008.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Plan stale-data badges, layout-change detection, conditional fetching, approved API preference and per-capability coverage reports.
  - Individual files: [DP-EXT file list](#files-dp-ext).
  <!-- notes:DP-EXT-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-009 -->

- [ ] **[DP-EXT-010] GATE schedule a bounded weekly parser release**
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-009.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Monday runs use a two-month horizon, a single scheduler, timeouts, reports and alerting.
    - blocked sources require permitted alternatives or manual review rather than protection bypass.
  - Individual files: [DP-EXT file list](#files-dp-ext).
  <!-- notes:DP-EXT-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-010 -->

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

- [docs/data-parsers.md](#reference-docs-data-parsers-md)
- [docs/parser-validation-2026-11-21.md](#reference-docs-parser-validation-2026-11-21-md)
- [projects/data-parser/src/legacy/README.md](#reference-projects-data-parser-src-legacy-readme-md)

<a id="reference-docs-data-parsers-md"></a>
### Reference: docs/data-parsers.md

Imported 2026-11-29. Stored reference SHA-256: `c728cc31c87d86651b176f32f9823362d51ef2e9ce6fd2214cd6aed68a65f9fc`.

<a id="reference-docs-data-parsers-md--data-parsers"></a>
### Data parsers

The production entry point is `projects/data-parser/src/main.ts`, which calls `src/sync/runner.ts`. The old class-based parsers are not a second production path. A subset remains under `src/legacy/parsers` because its regression tests still exercise behavior that must be reviewed before removal.

<a id="reference-docs-data-parsers-md--supported-games-and-ownership"></a>
#### Supported games and ownership

The active profiles in `src/sync/game-profiles.ts` cover eight games:

| Game | CLI identifier |
| --- | --- |
| Arknights: Endfield | `endfield` |
| Fate/Grand Order | `fgo` |
| Genshin Impact | `genshin` |
| Girls Frontline 2 | `gf2` |
| Honkai: Star Rail | `hsr` |
| Neverness to Everness | `nte` |
| Wuthering Waves | `wuwa` |
| Zenless Zone Zero | `zzz` |

Final Fantasy XIV is intentionally excluded. A supported profile does not imply complete dynamic-event or summoning coverage.

| Location | Responsibility |
| --- | --- |
| `config/*.json` | Stable game identity and configured sources; validated before processing |
| `src/sync/game-profiles.ts` | Game-specific recurrence and source selection |
| `src/sync/source-adapters.ts`, `extract.ts` | Source dispatch, version/date/event extraction |
| `src/sync/browser-source.ts` | Playwright navigation, pacing, snapshots and diagnostics |
| `src/sync/recurring-events.ts` | Recurrence generation independent of dynamic-source success |
| `projects/lib/constants/event-schedules.constants.ts` | Configured server offsets/reset times |
| `src/sync/game-sync.ts`, `services/data-service.ts` | Validated reconciliation and persistence |
| `src/sync/run-report.ts`, `runner.ts` | CLI, exclusive job lock, checkpoints and final outcomes |

<a id="reference-docs-data-parsers-md--commands"></a>
#### Commands

Run from the repository root using the pinned Node version and installed dependencies. A live write requires the configured database and registered game records; do not point previews or automated tests at production unnecessarily.

```sh
# Preview all games without opening a database write connection.
npm run parser:preview -- --headed --report=tmp/parser-sync/preview.json

# Preview a subset with a reproducible reference time.
npm run parser:preview -- --game=genshin,hsr --at=2026-11-24T12:00:00Z --headed

# Live import for the configured games. Back up first.
npm run parser:weekly -- --report=tmp/parser-sync/weekly.json

# Offline checks; no live wiki scraping or production database required.
npm run parser:check
npm run parser:test
npm run parser:browser-test
```

`parser:preview` passes `--dry-run --months=2`; `parser:weekly` passes `--months=2`. `parser:start` is also a live-write command by default. The horizon accepts whole numbers from 1 through 12. Repeated `--game` arguments or comma-separated IDs select games. Other options are `--at`, `--report`, `--headed`, `--headless` and `--browser=chrome|chromium`.

The desktop CLI defaults to headless mode unless `PARSER_HEADLESS=false` or `--headed` is supplied. `--browser=chrome` is the default and uses Puppeteer's installed Chrome executable with Playwright. `--browser=chromium` uses Playwright's browser; `PARSER_BROWSER_EXECUTABLE` can supply an explicit executable. The existing Docker image defaults to headed mode through Xvfb and installs both browser distributions. Do not remove either installation without testing the intended runtime.

The browser waits a random 10-30 seconds between navigations and 10 seconds after opening a page. These waits do not guarantee that protected websites will permit access. A blocked source must be reported as a failure rather than interpreted as an empty list.

<a id="reference-docs-data-parsers-md--reports-locks-and-preservation"></a>
#### Reports, locks and preservation

The runner defaults to `tmp/parser-sync/report.json` and writes atomic checkpoints after each game. Use timestamped report filenames for operational history. A checkpoint has `complete: false`; final `complete: true` does not imply `success: true`. Inspect source errors and game outcomes as well as the process exit code.

The default lock is `projects/data-parser/.weekly-sync.lock`; `PARSER_LOCK_PATH` overrides it. An interrupted process can leave a lock. Inspect its recorded PID and confirm that no job is running before removing it. A file lock coordinates processes sharing that path, not independent NAS/cloud hosts.

The pipeline preserves existing dynamic/history records when a source fails and uses stable occurrence identities for repeated imports. Valid results can be persisted even if another source fails; a partially successful run still exits nonzero. Back up shared catalogs, account progress and uploaded media before production changes. Normal unit and browser-fixture tests are separate from live-source validation.

Date-only records are displayed from local 00:00 through 23:59 on their labeled dates. Server reset metadata remains provenance for recurrence generation; it does not shift a date-only UI task into another local day. Explicit timestamp deadlines retain their actual instants. Test both contracts when changing parser dates or event balancing.

<a id="reference-docs-data-parsers-md--remaining-source-coverage-work"></a>
#### Remaining source coverage work

These are unresolved findings retained from the [November 21 validation](02-data-parser-expansion.md#reference-docs-parser-validation-2026-11-21-md), not a fresh live scrape. Reproduce each against the current source and adapter before changing code.

- Wuthering Waves: improve current event-list and Tower of Adversity reset-layout extraction; distinguish unsupported layouts from genuine missing dates.
- Honkai: Star Rail: undated upcoming collaborations cannot be assigned invented ranges. Keep current endgame cycles distinct from overlapping historical version windows.
- Endfield, Genshin and ZZZ: inspect omitted rows to separate unpublished/TBA dates from unsupported layouts or invalid source dates.
- Summoning: FGO and ZZZ lacked dedicated validated banner sources in that validation. Do not claim complete summoning coverage from a green configured-source run alone.
- Unattended execution: desktop success does not prove that NAS/cloud browser navigation will succeed. Verify the actual image, headed mode, networking, pacing, time limit and failure alerts.

<a id="reference-docs-data-parsers-md--scheduling-and-deployment"></a>
#### Scheduling and deployment

Use the [deployment roadmap](03-go-live.md#reference-docs-deployment-roadmap-2026-11-24-md), especially phase 07, as the current scheduling checklist. Its initial target is Monday 06:00 America/New_York with a two-month horizon, persistent reports and one active scheduler. Scheduling, cloud hosting and provider accounts are planned work, not features enabled by this document. Generated files under `tmp` are ignored; do not remove live lock/report paths while a job is running.


<a id="reference-docs-parser-validation-2026-11-21-md"></a>
### Reference: docs/parser-validation-2026-11-21.md

Imported 2026-11-29. Stored reference SHA-256: `aaba5663a158b13353b609f714ffc06efb32ecf1abfe4eb8960fe18bf44854f4`.

<a id="reference-docs-parser-validation-2026-11-21-md--parser-validation-november-21-2026"></a>
### Parser validation November 21 2026

Historical validation evidence: the results and source gaps below describe the November 21 run and subsequent checks recorded here. Use the [current parser guide](02-data-parser-expansion.md#reference-docs-data-parsers-md) for commands, scheduling and date semantics; do not treat the historical counts as today's coverage.

All eight configured games were run against live sources using headed Chrome, with the requested 10–30 second navigation delays and 10 second wait after loading each page. Final Fantasy XIV is excluded. Version information and two months of configured recurring tasks were generated for every game, but the complete refresh exited with status 1 because event coverage is incomplete.

The initial validation left the production database unchanged and exercised imports in disposable MongoDB. The subsequent live import below populated the configured database.

<a id="reference-docs-parser-validation-2026-11-21-md--live-import"></a>
#### Live import

The November 21 live run added **815 event records**. All 761 expected recurring occurrences for the two-month window are present, including the current configured server-day dailies for all eight parser games. The database still contains nine game documents. A comparison with the backup confirmed that every pre-existing event and all non-event catalog fields were preserved; decoded catalogs pass the UI validation checks.

| Game | New event records | Recurring occurrences covered | Daily records for the current server day |
| --- | ---: | ---: | ---: |
| Arknights Endfield | 195 | 193 | 3 |
| Fate Grand Order | 80 | 74 | 1 |
| Genshin Impact | 81 | 80 | 1 |
| Girls Frontline 2 | 79 | 71 | 1 |
| Honkai Star Rail | 98 | 94 | 1 |
| Neverness to Everness | 97 | 81 | 1 |
| Wuthering Waves | 100 | 84 | 1 |
| Zenless Zone Zero | 85 | 84 | 1 |

Parser writes now target the registered `_gameId`, so FGO and GF2 update the existing `game:fgo` and `game:gf2` documents. Missing registered games fail explicitly instead of creating invisible name-based duplicates. Current Star Rail endgame cycles also take precedence over overlapping historical version windows. All **214 parser tests** and TypeScript compilation pass; targeted lint has no errors.

FGO's configured UTC server day was already November 22 during the run, while the other profiles used November 21. Its first daily record therefore appears under November 22 in the UI's local-date view. This difference remains in the existing date-only display model.

The overall command exited with status 1 despite successful imports because dynamic coverage remains partial: Endfield omitted eight missing or invalid ranges; Genshin omitted one TBA end date; Star Rail's event list has an undated collaboration; Wuthering Waves' event list and Tower of Adversity layouts are unsupported; ZZZ omitted three TBA ranges. FGO, GF2, and NTE completed without source errors. Valid records were imported without clearing stored events. Final Fantasy XIV was not run.

The verified pre-import backup is `backups/parser-sync-2026-11-22T02-51-06-325Z/catalog.ejson`, with its checksum in the adjacent `manifest.json`. The timestamp is UTC. Detailed live results are in `tmp/parser-sync/live-run.json`, and the database comparison and recurrence checks are in `tmp/parser-sync/live-verification.json`. Refresh the Events page to load the imported records; existing filters and balancing preferences remain in effect.

<a id="reference-docs-parser-validation-2026-11-21-md--full-run-results"></a>
#### Full run results

These counts describe the original full run. The subsequent source checks below identified corrections; they are not a second complete eight-game run.

| Game | Version found | Recurring occurrences | Dynamic occurrences | Full run result |
| --- | --- | ---: | ---: | --- |
| Arknights Endfield | Sanctuary of Ink, released October 15 | 193 | 9 | Partial; eight missing or invalid date ranges |
| Fate Grand Order | App version 2.95.0, released November 13 | 74 | 0 | Misleading empty success; corrected below |
| Genshin Impact | 7.2, released November 4 | 80 | 24 | Partial; sixteen missing or invalid date ranges |
| Girls Frontline 2 | Official Steam update dated October 28 | 71 | 8 | Partial; one malformed historical banner date |
| Honkai Star Rail | 4.7, released November 11 | 94 | 11 | Partial; event list could not provide dated current events |
| Neverness to Everness | 1.5, released November 11 | 81 | 16 | Configured sources succeeded |
| Wuthering Waves | 3.8, released November 12 | 84 | 15 | Partial; event list and two endgame sources failed |
| Zenless Zone Zero | 3.3, released October 21 | 84 | 14 | Partial; three missing or invalid date ranges |

Counts cover configured activities, not every possible activity in each game. The FGO version is an App Store application version; GF2 uses the publisher's update title rather than a numeric content version. Generated future recurring tasks do not imply future dynamic event dates have been announced.

<a id="reference-docs-parser-validation-2026-11-21-md--corrections-verified-after-the-full-run"></a>
#### Corrections verified after the full run

- FGO's current event list uses duration cards rather than the historical tables. The updated adapter retrieved six dated current or upcoming events from the live US page.
- GF2's historical banner date had its day joined to its clock (`2025/5/2118:59`). Normalization fixes it; replaying the saved EN banner source returns four banners without date warnings. Its saved event source returns four events.
- Navigation headings such as “Updates” no longer match “date” columns. Non-date captions and permanent activity tables are excluded from finite event schedules.
- Endfield's version-release tables are excluded from dynamic events. Replaying the saved page returns seven dated events and eight omitted rows. These include upcoming entries without end dates and a reversed historical date range.
- Genshin's corrected event-page replay returns seventeen dated events and one unresolved end date marked TBA. The other fifteen initial warnings were permanent activities, which are excluded from finite event schedules.
- Game8's article body is selected instead of its unrelated membership article. A month joined to its label is normalized, recovering one dated Endstate Matrix cycle from the saved page.
- Event classification uses whole summoning terms, so “Glittering Starwish” is not mistaken for a Wish banner.

Successful source snapshots and row-level omission details are retained for inspection, avoiding repeated website requests when testing extraction changes.

<a id="reference-docs-parser-validation-2026-11-21-md--remaining-work"></a>
#### Remaining work

1. **Wuthering Waves:** add an adapter for Tower of Adversity's reset-date layout and the current event-list layout. Tower's source publishes a reset date and cycle duration rather than a start/end table. Whimpering Wastes produces two matching rows which the importer deduplicates.
2. **Honkai Star Rail:** the fetched event page explicitly reports no current event and lists an upcoming collaboration without dates. Permanent activities should not receive invented end dates. Separate current Forgotten Hall cycles from broader historical version ranges: the source exposes overlapping ranges, and counting both as current tasks is misleading.
3. **Endfield, Genshin, and ZZZ:** distinguish genuine unpublished dates from unsupported source layouts using the omitted-row reports. Confirm dates before importing those omitted entries.
4. **Coverage:** successful parsing applies to configured sources only. FGO has no dedicated summoning source; ZZZ has no dedicated banner source. Add and validate those sources before claiming complete summoning coverage.
5. **Deployment:** verify the headed Docker/Xvfb setup on the NAS. Desktop browser success does not establish that the NAS job can access the same sources unattended.

<a id="reference-docs-parser-validation-2026-11-21-md--validation-evidence"></a>
#### Validation evidence

- The full-run output passed checks for valid ordered dates, unique occurrence identities, valid HTTP URLs, released version dates, configured recurrence coverage, reported counts, and absence of personal completion fields.
- Real MongoDB imports were repeated for all eight games in a uniquely named disposable database on localhost port 27029. The second import left both data and revisions unchanged. Existing manual history, story content, characters, and separate player progress were preserved. The disposable database was dropped and its MongoDB process stopped.
- The normal middleware/API and Angular suites passed. All 210 parser tests passed after the extraction corrections. Browser fixture tests passed with Playwright. TypeScript compilation passed; targeted lint reported warnings but no errors.
- The production Angular build completed with existing stylesheet budget warnings.

Local run artifacts are ignored by Git:

- `tmp/parser-sync/all-games-validation.json`: complete live-run results and generated records.
- `tmp/parser-sync/final-audit.json`: structural audit of that full run.
- `tmp/parser-sync/import-validation.json`: isolated import results.
- `tmp/parser-sync/source-rechecks.json`: subsequent live source checks.
- `tmp/parser-sync/snapshot-validation.json`: saved sources replayed through the corrected extraction code.
- `tmp/parser-sync/source-pages/`: successful source snapshots with fetch timestamps and browser version.

Structural and persistence checks passing does not establish complete or semantically correct source coverage. The remaining source gaps above still prevent calling the overall refresh fully successful.


<a id="reference-projects-data-parser-src-legacy-readme-md"></a>
### Reference: projects/data-parser/src/legacy/README.md

Imported 2026-11-29. Stored reference SHA-256: `9ac0b8c6bcc563c7bd1d660f7f68f8cae486812adb0ecbfc83cc0df9057d1721`.

<a id="reference-projects-data-parser-src-legacy-readme-md--legacy-parsers"></a>
### Legacy parsers

The Genshin, Honkai: Star Rail, Wuthering Waves and base parser classes under `parsers/` are deprecated implementations retained with their regression tests. The unreferenced Endfield/ZZZ implementations and unused export barrel have been removed. The application entry point is `src/main.ts`, which runs `src/sync/runner.ts`.

Do not add production behavior here. Implement source extraction in `sync/source-adapters.ts` / `sync/extract.ts`, recurrence in `sync/recurring-events.ts`, and persistence in `services/data-service.ts`. ESLint prevents production parser modules from importing this folder.

Before removing a legacy implementation, preserve any still-relevant fixture and regression coverage in the active pipeline. Retaining these files does not enable a second production import path.

See the [current parser guide](02-data-parser-expansion.md#reference-docs-data-parsers-md) for commands, supported games and operational limitations.

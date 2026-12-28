# Full task checklist

<!-- editable-master -->

Generated 2026-12-27. **330 tasks; 0 completed; 330 unfinished.**

Planning baseline reset 2026-12-08: all tasks require fresh review. Previous completion and evidence are preserved in [the history archive](reference-data/progress-before-reset-2026-12-08.json). Existing implementation is reference material, not proof that a task is complete.

## Contents

[Active queue](#active-queue) | [Retired task history](#retired-task-history)

[Overview](#progress-at-a-glance) · [Next tasks](#ready-to-start) · [Phases](#phase-progress) · [Main tasks](#main-checklist-in-dependency-order)

[Files by feature](#file-reviews) · [File changes](#file-changes) · [Lifecycle](#lifecycle-reviews) · [Types](#type-reviews) · [Implementation](#implementation-evidence)

- [Character unification](#character-unification)
- [Character file reviews](#character-unification-files)
- [Story-first rebuild](#05-application-rebuild)

Check items here and write evidence between the task notes markers. Keep the hidden IDs intact. Save and run `npm run plans:generate` to refresh counts, linked plans and the Todoist batch. Other generated text is replaced.

## Progress at a glance

The first four rows divide the main checklist. Reviews and specialist plans overlap those tasks and have separate sign-offs. A reviewed type can still have open consumer or migration work.

| Work | Done | Open | Total |
| --- | ---: | ---: | ---: |
| [Application Refactoring](01-application-refactoring.md) | 0 | 110 | 110 |
| [Data Parsers Refactoring / Expansion](02-data-parser-expansion.md) | 0 | 80 | 80 |
| [Go-Live and Maintenance](03-go-live.md) | 0 | 80 | 80 |
| [AI Implementation of Features](04-ai-feature-implementation.md) | 0 | 60 | 60 |
| **Main checklist** | 0 | 330 | 330 |
| [Type files](#type-reviews) | 13 | 98 | 111 |
| [Declarations](#type-reviews) | 44 | 219 | 263 |
| [Character unification](#character-unification) | 1 | 37 | 38 |
| [Character file reviews](#character-unification-files) | 0 | 194 | 194 |
| [Story-first rebuild](#05-application-rebuild) | 0 | 84 | 84 |
| [Source and configuration files](#file-reviews) | 13 | 703 | 716 |
| [Lifecycle groups](#lifecycle-reviews) | 0 | 6 | 6 |

## Ready to start

- [AR-T01-001](#ar-t01) Record the existing GameDocument and GameRegistration baseline

## Phase progress

| Phase | Done | Open | Total | First open task |
| --- | ---: | ---: | ---: | --- |
| [AR-T01](#ar-t01) 01 - Data Types: Game Overview first | 0 | 10 | 10 | AR-T01-001 |
| [AR-T02](#ar-t02) 02 - Data Types: shared content and account contracts | 0 | 10 | 10 | AR-T02-001 |
| [AR-T03](#ar-t03) 03 - Data Types: location, constants and runtime boundaries | 0 | 10 | 10 | AR-T03-001 |
| [AR-LNT](#ar-lnt) 04 - Shared personal ESLint configuration | 0 | 10 | 10 | AR-LNT-001 |
| [GL-BAS](#gl-bas) 01 - Release baseline, branches and ownership | 0 | 10 | 10 | GL-BAS-001 |
| [GL-ID](#gl-id) 02 - Human, AI and automation provenance | 0 | 10 | 10 | GL-ID-001 |
| [GL-CI](#gl-ci) 03 - Existing build pipeline and protected promotion | 0 | 10 | 10 | GL-CI-001 |
| [AI-LEG](#ai-leg) 01 - AI implementation discipline and legacy cleanup | 0 | 10 | 10 | AI-LEG-001 |
| [AR-PAR](#ar-par) 05 - Data Parsers: refactor the existing pipeline | 0 | 10 | 10 | AR-PAR-001 |
| [GL-REL](#gl-rel) 04 - Release management and changelog lifecycle | 0 | 10 | 10 | GL-REL-001 |
| [DP-CON](#dp-con) 01 - Ingestion contracts and source capabilities | 0 | 10 | 10 | DP-CON-001 |
| [AR-EVT](#ar-evt) 06 - Events Management | 0 | 10 | 10 | AR-EVT-001 |
| [GL-NAS](#gl-nas) 05 - Private NAS deployment and controlled data | 0 | 10 | 10 | GL-NAS-001 |
| [AR-GAM](#ar-gam) 07 - Games Management | 0 | 10 | 10 | AR-GAM-001 |
| [AR-ST1](#ar-st1) 08 - Story Guides: contracts and progression | 0 | 10 | 10 | AR-ST1-001 |
| [AR-ST2](#ar-st2) 09 - Story Guides: templates and editors | 0 | 10 | 10 | AR-ST2-001 |
| [DP-MAT](#dp-mat) 02 - Materials data parsing | 0 | 10 | 10 | DP-MAT-001 |
| [AI-INV](#ai-inv) 02 - Inventory management completion and hardening | 0 | 10 | 10 | AI-INV-001 |
| [GL-CRON](#gl-cron) 06 - NAS crawler scheduling and operational reports | 0 | 10 | 10 | GL-CRON-001 |
| [DP-WPN](#dp-wpn) 03 - Weapons data parsing | 0 | 10 | 10 | DP-WPN-001 |
| [DP-EQP](#dp-eqp) 04 - Equipment data parsing | 0 | 10 | 10 | DP-EQP-001 |
| [AI-EQP](#ai-eqp) 03 - Weapons and equipment tracking: domain/API only | 0 | 10 | 10 | AI-EQP-001 |
| [DP-CHR](#dp-chr) 05 - Character data parsing | 0 | 10 | 10 | DP-CHR-001 |
| [AI-CHR](#ai-chr) 04 - Character management completion | 0 | 10 | 10 | AI-CHR-001 |
| [DP-EVD](#dp-evd) 06 - Detailed events and recurring activities | 0 | 10 | 10 | DP-EVD-001 |
| [AI-TEAM](#ai-team) 05 - Team management completion | 0 | 10 | 10 | AI-TEAM-001 |
| [DP-DEL](#dp-del) 07 - Content deltas and safe publication | 0 | 10 | 10 | DP-DEL-001 |
| [GL-SYNC](#gl-sync) 07 - Shared catalog publication from NAS to remote DB | 0 | 10 | 10 | GL-SYNC-001 |
| [AI-GAP](#ai-gap) 06 - Farming planner, gaps and release readiness | 0 | 10 | 10 | AI-GAP-001 |
| [AR-OTH](#ar-oth) 10 - Remaining runtime and UI | 0 | 10 | 10 | AR-OTH-001 |
| [DP-EXT](#dp-ext) 08 - Per-game rollout and proposed next capabilities | 0 | 10 | 10 | DP-EXT-001 |
| [AR-OPS](#ar-ops) 11 - Remaining files, tooling and operations | 0 | 10 | 10 | AR-OPS-001 |
| [GL-PUB](#gl-pub) 08 - External hosting, friend review and ongoing go-live | 0 | 10 | 10 | GL-PUB-001 |

## File reviews

[Back to contents](#contents)

Check files independently after reviewing their implementation and consumers. Type file checkboxes sync both ways. Declaration checks stay independent. The task link identifies the review owner.

| Phase and feature | Reviewed |
| --- | ---: |
| [AR-T01 · lib](#feature-35741b648bf5bddca8fc) | 2/2 · 100% |
| [AR-T02 · lib](#feature-16109a39bee0be4e7b72) | 9/39 · 23% |
| [AR-T03 · lib](#feature-1d56b4a15bcaf0b53ea0) | 0/21 · 0% |
| [AR-PAR · data-parser](#feature-778bd07781c8b6f30f84) | 0/88 · 0% |
| [AR-EVT · events](#feature-a12d33c96fc36ca40226) | 0/44 · 0% |
| [AR-GAM · game-library](#feature-2cc0c0ce86353e2b50ed) | 0/10 · 0% |
| [AR-GAM · games](#feature-8533ceeeb5582c323305) | 0/6 · 0% |
| [AR-GAM · guides-app](#feature-60e32750ac834afa402e) | 0/8 · 0% |
| [AR-GAM · workspace](#feature-8c1f6354ba0473f2e616) | 0/5 · 0% |
| [AR-ST1 · documents](#feature-e786b4ccdd41e2158b6f) | 0/9 · 0% |
| [AR-ST1 · quests](#feature-1d5e1afae36bb8213021) | 0/15 · 0% |
| [AR-ST2 · story-guide](#feature-437b560ea35e5c86ac84) | 0/89 · 0% |
| [AR-OTH · accounts](#feature-9a05a3e4f536585efc8c) | 0/4 · 0% |
| [AR-OTH · achievements](#feature-2ad7eaa4a993cfe11643) | 0/7 · 0% |
| [AR-OTH · auth](#feature-b9d5a0639fd2254fe432) | 0/1 · 0% |
| [AR-OTH · characters](#feature-df27ff1013e88a55fef9) | 2/55 · 4% |
| [AR-OTH · content-review](#feature-d8f162c5435938f4f51a) | 0/11 · 0% |
| [AR-OTH · dashboard](#feature-bb9e4e8db71c2ac24118) | 0/25 · 0% |
| [AR-OTH · documents](#feature-d59509acc8a8ec353ae7) | 0/13 · 0% |
| [AR-OTH · errors](#feature-627702d1f1a879c320a8) | 0/5 · 0% |
| [AR-OTH · farming](#feature-3574b5f465a4ba5d1f4b) | 0/11 · 0% |
| [AR-OTH · guides-app](#feature-8197e4297556c8f2a30b) | 0/79 · 0% |
| [AR-OTH · health](#feature-1a32dda86083c19923ce) | 0/1 · 0% |
| [AR-OTH · images](#feature-92ea0d90b5bc9a87a839) | 0/10 · 0% |
| [AR-OTH · inventory](#feature-6b5de25e161c9e734917) | 0/22 · 0% |
| [AR-OTH · middleware](#feature-3e386361eaa45e973b05) | 0/38 · 0% |
| [AR-OTH · player](#feature-5f68f52f1cc273c40a87) | 0/3 · 0% |
| [AR-OTH · progress](#feature-963891a56404d678fab7) | 0/6 · 0% |
| [AR-OTH · progression](#feature-2848f418f75d5b44774c) | 0/3 · 0% |
| [AR-OTH · settings](#feature-935825dbba75db8e81ff) | 0/3 · 0% |
| [AR-OTH · shared](#feature-494f8c925851537ffe9a) | 0/4 · 0% |
| [AR-OTH · teams](#feature-e854a569a5cda15aca67) | 0/6 · 0% |
| [AR-OTH · testing](#feature-b1463aa6227bc90fad35) | 0/3 · 0% |
| [AR-OTH · tsconfig.common.json](#feature-7fd07da80f457f310688) | 0/1 · 0% |
| [AR-OTH · tsconfig.lint.json](#feature-e871003dd807a875a9ac) | 0/1 · 0% |
| [AR-OPS · .github](#feature-d36d0cf261ed50617587) | 0/7 · 0% |
| [AR-OPS · .vscode](#feature-5896b46a8d7c95f640f3) | 0/4 · 0% |
| [AR-OPS · docs](#feature-9b556399c04e61ff6b71) | 0/3 · 0% |
| [AR-OPS · guides-app](#feature-07df42aa357f34bcbb5c) | 0/26 · 0% |
| [AR-OPS · lib](#feature-e97e92e6d975159b6bf1) | 0/2 · 0% |
| [AR-OPS · Root](#feature-365412353bb607c3c4bb) | 0/11 · 0% |
| [AR-OPS · tooling](#feature-d69aa87558fcc2bc52d9) | 0/15 · 0% |

### File changes

History starts with the first generated file ledger. Unique identical source moves retain reviews. Uncertain moves appear as removals and additions. Paths outside the source review list are tracked by lifecycle group.

- 2026-12-27 · Removed · projects/data-parser/.weekly-sync.lock (open)
- 2026-12-27 · Removed · CHANGLOG.md (open)
- 2026-12-27 · Added · tooling/planning/changelog.test.mjs
- 2026-12-27 · Added · projects/middleware/src/modules/events/event-tasks.test.ts
- 2026-12-27 · Added · projects/middleware/src/modules/documents/inventory-document.ts
- 2026-12-27 · Added · projects/middleware/src/modules/documents/inventory-document.test.ts
- 2026-12-27 · Added · projects/middleware/src/modules/content-review/objectives.ts
- 2026-12-27 · Added · projects/middleware/src/modules/content-review/objectives.test.ts
- 2026-12-27 · Added · projects/lib/types/inventory-progress.type.ts
- 2026-12-27 · Added · projects/lib/enums/materials.enum.ts
- 2026-12-27 · Added · projects/guides-app/src/app/features/gacha/events/utils/event-tasks.ts
- 2026-12-27 · Added · projects/data-parser/src/weekly.ts
- 2026-12-27 · Added · projects/data-parser/src/sync/weekly-review.ts
- 2026-12-27 · Added · projects/data-parser/src/sync/weekly-review.spec.ts
- 2026-12-27 · Added · projects/data-parser/src/sync/event-task-import.spec.ts
- 2026-12-27 · Added · projects/data-parser/src/sync/endfield-items.ts
- 2026-12-27 · Added · projects/data-parser/src/sync/endfield-items.spec.ts
- 2026-12-27 · Added · projects/data-parser/scripts/review-event-tasks.mjs
- 2026-12-27 · Added · projects/data-parser/scripts/import-event-tasks.mjs
- 2026-12-27 · Added · projects/data-parser/scripts/fgo-walkthrough.test.mjs
- 2026-12-27 · Added · projects/data-parser/scripts/fgo-walkthrough.mjs
- 2026-12-27 · Added · projects/data-parser/scripts/event-tasks.test.mjs
- 2026-12-27 · Added · projects/data-parser/scripts/event-tasks.mjs
- 2026-12-27 · Added · projects/data-parser/scripts/event-task-scope.mjs
- 2026-12-27 · Added · projects/data-parser/scripts/event-task-policy.mjs
- 2026-12-27 · Added · projects/data-parser/scripts/endfield-items.mjs
- 2026-12-27 · Added · projects/data-parser/.weekly-sync.lock
- 2026-12-27 · Added · projects/common/quests/story-links.ts
- 2026-12-27 · Added · projects/common/events/event-tasks.ts
- 2026-12-27 · Added · projects/common/events/event-task-import.ts
- 2026-12-27 · Added · docs/operations/release-policy.md
- 2026-12-27 · Added · .github/pull_request_template.md
- 2026-12-21 · Added · projects/guides-app/src/app/features/global/dashboard/components/dashboard-section.css
- 2026-12-21 · Added · CHANGELOG.md
- 2026-12-21 · Added · projects/lib/types/progression-control.type.ts
- 2026-12-21 · Added · projects/guides-app/public/source-icons/neoseeker.svg
- 2026-12-21 · Added · projects/guides-app/public/source-icons/fextralife.svg
- 2026-12-21 · Added · projects/data-parser/src/sync/zzz-event-types.ts
- 2026-12-21 · Added · projects/data-parser/src/sync/zzz-event-types.spec.ts
- 2026-12-21 · Added · projects/data-parser/src/sync/wuwa-event-types.ts
- 2026-12-21 · Added · projects/data-parser/src/sync/wuwa-event-types.spec.ts
- 2026-12-21 · Added · projects/data-parser/src/sync/silver-palace.ts
- 2026-12-21 · Added · projects/data-parser/src/sync/silver-palace.spec.ts
- 2026-12-21 · Added · projects/common/events/zzz-classification.ts
- 2026-12-21 · Added · projects/common/events/wuwa-classification.ts
- 2026-12-21 · Added · projects/common/characters/character-values.ts
- 2026-12-19 · Added · projects/lib/constants/wiki-domains.ts
- 2026-12-19 · Added · projects/data-parser/src/sync/source-health.ts
- 2026-12-19 · Added · projects/data-parser/src/sync/source-health.spec.ts
- 2026-12-19 · Added · projects/data-parser/src/sync/genshin-event-types.ts
- 2026-12-19 · Added · projects/data-parser/src/sync/genshin-event-types.spec.ts
- 2026-12-19 · Added · projects/common/events/nte-classification.ts
- 2026-12-18 · Removed · projects/lib/types/character-extension.type.ts (open)
- 2026-12-17 · Added · projects/middleware/src/modules/documents/entity-id.test.ts
- 2026-12-17 · Added · projects/middleware/scripts/migrations/entity-ids.ts
- 2026-12-17 · Added · projects/data-parser/src/sync/source-id.ts
- 2026-12-17 · Added · projects/data-parser/config/silver-palace.json
- 2026-12-17 · Added · projects/common/workspace/source-id.ts
- 2026-12-17 · Added · projects/common/workspace/entity-id.ts

### Lifecycle reviews

Check each group after verifying retention, ownership and handling. A membership change reopens its review. [All paths and owners](file-coverage.csv).

- [ ] generated-or-cache · 5565 paths · [AR-OPS-008](#ar-ops) <!-- review:d3301d220df2f6bcfdeb:0 -->
- [ ] environment-contract · 2 paths · [AR-OPS-004](#ar-ops) <!-- review:9a7b3269c4fbf66d12a5:0 -->
- [ ] vcs-metadata · 2679 paths · [AR-OPS-007](#ar-ops) <!-- review:fc4e4feaec89e0b858a2:0 -->
- [ ] database-or-backup · 210 paths · [AR-OPS-005](#ar-ops) <!-- review:ccf796410eeec798845f:0 -->
- [ ] planning-output · 32 paths · [AR-OPS-003](#ar-ops) <!-- review:0f0410e50641d482b987:0 -->
- [ ] asset-or-sidecar · 1486 paths · [AR-OPS-006](#ar-ops) <!-- review:8f4085690403f7f41ee9:0 -->

<a id="feature-35741b648bf5bddca8fc"></a>
### AR-T01 · lib

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/lib/types · 2/2 · 100%</summary>

- [x] [games.type.ts](../../projects/lib/types/games.type.ts) · [AR-T01-010](#task-ar-t01-010) <!-- review:1507be5bbbf2d7dec06c:1 -->
- [x] [version.type.ts](../../projects/lib/types/version.type.ts) · [AR-T01-010](#task-ar-t01-010) <!-- review:d02b4739887f4e5a8270:1 -->

</details>

<a id="feature-16109a39bee0be4e7b72"></a>
### AR-T02 · lib

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/lib/enums · 1/7 · 14%</summary>

- [ ] [achievements.enum.ts](../../projects/lib/enums/achievements.enum.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:b4876cc00c0aec3a4218:0 -->
- [ ] [equipment.enum.ts](../../projects/lib/enums/equipment.enum.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:aa5481a7d54292f24cd6:0 -->
- [ ] [event-types.enum.ts](../../projects/lib/enums/event-types.enum.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:fa971b5ed58eced33849:0 -->
- [x] [games.enum.ts](../../projects/lib/enums/games.enum.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:ba48ee657b08941f0703:1 -->
- [ ] [index.ts](../../projects/lib/enums/index.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:7313058ea53879375e4a:0 -->
- [ ] [materials.enum.ts](../../projects/lib/enums/materials.enum.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:c8c9ef77ff668150b978:0 -->
- [ ] [story-tracking.enum.ts](../../projects/lib/enums/story-tracking.enum.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:a0cd72e056aed074fb6e:0 -->

</details>

<details>
<summary>projects/lib/types · 8/32 · 25%</summary>

- [x] [achievements.type.ts](../../projects/lib/types/achievements.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:bfe9e2f6ac641f022ce3:1 -->
- [x] [character-progress.type.ts](../../projects/lib/types/character-progress.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:9c969532c1cbb3c53403:1 -->
- [x] [character-rules.type.ts](../../projects/lib/types/character-rules.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:735fb5a19f6a30a5110f:1 -->
- [x] [character.type.ts](../../projects/lib/types/character.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:b3df15ba21358cda54ae:1 -->
- [x] [collectibles.type.ts](../../projects/lib/types/collectibles.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:96fe51051349d86b8b02:1 -->
- [ ] [content-review.type.ts](../../projects/lib/types/content-review.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:2dff5a664f1db58bb4dc:0 -->
- [ ] [dashboard.type.ts](../../projects/lib/types/dashboard.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:89b8001efde406a9b7a7:0 -->
- [ ] [data-collections.type.ts](../../projects/lib/types/data-collections.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:2c318f33c12c4e6ba528:0 -->
- [ ] [data-file.type.ts](../../projects/lib/types/data-file.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:fe77599d1491d9244502:0 -->
- [x] [equipment.type.ts](../../projects/lib/types/equipment.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:a27ec76704a3584b0287:1 -->
- [ ] [event-progress-migration.type.ts](../../projects/lib/types/event-progress-migration.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:9b535d9e55dbfe12cfae:0 -->
- [x] [events.type.ts](../../projects/lib/types/events.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:c3db37e169aa24a4c718:1 -->
- [ ] [farming-config.type.ts](../../projects/lib/types/farming-config.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:cc9613557c0b5139b59d:0 -->
- [ ] [farming.type.ts](../../projects/lib/types/farming.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:678adcf2eae02e7f4af0:0 -->
- [ ] [game-image.type.ts](../../projects/lib/types/game-image.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:6012669aa9b16140cec7:0 -->
- [ ] [game-library.type.ts](../../projects/lib/types/game-library.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:489a19e943ec41fdecec:0 -->
- [ ] [gear-source.type.ts](../../projects/lib/types/gear-source.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:0e12355f3e00be4054ed:0 -->
- [ ] [index.ts](../../projects/lib/types/index.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:4011027a68032317e45c:0 -->
- [ ] [inventory-progress.type.ts](../../projects/lib/types/inventory-progress.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:3c8d9970661b9ca35778:0 -->
- [ ] [inventory.type.ts](../../projects/lib/types/inventory.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:c4bd23718372140fb010:0 -->
- [x] [item.type.ts](../../projects/lib/types/item.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:fd0a9acfc0fdf6a93ba6:1 -->
- [ ] [player-progress.type.ts](../../projects/lib/types/player-progress.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:53a78934ec2faf91085d:0 -->
- [ ] [progression-control.type.ts](../../projects/lib/types/progression-control.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:ae3fba0f368d5c831089:0 -->
- [ ] [story-checklist.type.ts](../../projects/lib/types/story-checklist.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:df39eba0cae86c20fb69:0 -->
- [ ] [story-content.type.ts](../../projects/lib/types/story-content.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:a08fc077a2bef0310a20:0 -->
- [ ] [story-context.type.ts](../../projects/lib/types/story-context.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:4bfd8a8eaf2fe3e1cf30:0 -->
- [ ] [story-group.type.ts](../../projects/lib/types/story-group.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:3a9b1b479a83eb2682f3:0 -->
- [ ] [story-link-source.type.ts](../../projects/lib/types/story-link-source.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:78cc0bfaf1b6317bd9c1:0 -->
- [ ] [story-template.type.ts](../../projects/lib/types/story-template.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:31c198c88784227c8d8e:0 -->
- [ ] [team.type.ts](../../projects/lib/types/team.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:ea508914a37da2a65a17:0 -->
- [ ] [workspace.type.ts](../../projects/lib/types/workspace.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:b1694d23db3440ce7630:0 -->
- [ ] [world-quest.type.ts](../../projects/lib/types/world-quest.type.ts) · [AR-T02-010](#task-ar-t02-010) <!-- review:60a29cb94963e0deeae4:0 -->

</details>

<a id="feature-1d56b4a15bcaf0b53ea0"></a>
### AR-T03 · lib

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/lib/constants · 0/21 · 0%</summary>

- [ ] [achievement-rewards.constants.ts](../../projects/lib/constants/achievement-rewards.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:74de65658b90babc001e:0 -->
- [ ] [achievement-sources.constants.ts](../../projects/lib/constants/achievement-sources.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:cddbff37503819defe34:0 -->
- [ ] [auth0-config.constants.ts](../../projects/lib/constants/auth0-config.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:53e233ceff6e5d5ded8f:0 -->
- [ ] [date.constants.ts](../../projects/lib/constants/date.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:21eefb102f1acd8b39c0:0 -->
- [ ] [event-schedules.constants.ts](../../projects/lib/constants/event-schedules.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:8f360fad0b7d1b8017e0:0 -->
- [ ] [gear-sources.constants.ts](../../projects/lib/constants/gear-sources.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:10cc7c12349e84a8f0c3:0 -->
- [ ] [image-category.constants.ts](../../projects/lib/constants/image-category.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:442f5c7641536a64a84e:0 -->
- [ ] [image-recommendations.constants.ts](../../projects/lib/constants/image-recommendations.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:f0d0ad1de2ffc028ef20:0 -->
- [ ] [index.ts](../../projects/lib/constants/index.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:e7eaca5c66b1e5ccf7db:0 -->
- [ ] [story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:1bb7f010b9b84753a33c:0 -->
- [ ] [story-group-icons.constants.ts](../../projects/lib/constants/story-group-icons.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:a78d583babea2a50be85:0 -->
- [ ] [story-link-sources.constants.ts](../../projects/lib/constants/story-link-sources.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:c934a9093fa13e859dd9:0 -->
- [ ] [story-page-sources.constants.ts](../../projects/lib/constants/story-page-sources.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:dbb8c702149af0249055:0 -->
- [ ] [story-preservation.constants.ts](../../projects/lib/constants/story-preservation.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:53081216740ed845ca4c:0 -->
- [ ] [story-requirements.constants.ts](../../projects/lib/constants/story-requirements.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:876a580bd04e38b7be8d:0 -->
- [ ] [story-video-exclusions.constants.ts](../../projects/lib/constants/story-video-exclusions.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:2e3e6d37f64e92708f2b:0 -->
- [ ] [story-video-sources.constants.ts](../../projects/lib/constants/story-video-sources.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:3475c80001504954d57c:0 -->
- [ ] [team.constants.ts](../../projects/lib/constants/team.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:c8ab457bfd0e515fe04b:0 -->
- [ ] [wiki-domains.ts](../../projects/lib/constants/wiki-domains.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:82b7bd523c537f5f8c33:0 -->
- [ ] [workspace.constants.ts](../../projects/lib/constants/workspace.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:d6be7e000573efa18ee9:0 -->
- [ ] [world-quest.constants.ts](../../projects/lib/constants/world-quest.constants.ts) · [AR-T03-010](#task-ar-t03-010) <!-- review:3c91f8f5b20955b46db0:0 -->

</details>

<a id="feature-778bd07781c8b6f30f84"></a>
### AR-PAR · data-parser

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/data-parser/config · 0/9 · 0%</summary>

- [ ] [arknights-endfield.json](../../projects/data-parser/config/arknights-endfield.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:f0e3f3cc5e02f457232b:0 -->
- [ ] [fate-grand-order.json](../../projects/data-parser/config/fate-grand-order.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:1703d2e2830ea7b1d9b9:0 -->
- [ ] [genshin-impact.json](../../projects/data-parser/config/genshin-impact.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:9f90208fca598b5c8ef0:0 -->
- [ ] [girls-frontline-2.json](../../projects/data-parser/config/girls-frontline-2.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:83c72a313ecd8053e2c6:0 -->
- [ ] [honkai-star-rail.json](../../projects/data-parser/config/honkai-star-rail.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:8b3dbde1fc4808d9135a:0 -->
- [ ] [neverness-to-everness.json](../../projects/data-parser/config/neverness-to-everness.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:0c6ccba611316314a4d3:0 -->
- [ ] [silver-palace.json](../../projects/data-parser/config/silver-palace.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:a360be744ace3bf2e7e9:0 -->
- [ ] [wuthering-waves.json](../../projects/data-parser/config/wuthering-waves.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:7edf527a7a62d9149da1:0 -->
- [ ] [zenless-zone-zero.json](../../projects/data-parser/config/zenless-zone-zero.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:b8786d6fe219aae70dde:0 -->

</details>

<details>
<summary>projects/data-parser · 0/6 · 0%</summary>

- [ ] [Dockerfile](../../projects/data-parser/Dockerfile) · [AR-PAR-010](#task-ar-par-010) <!-- review:2d17b148e1212bc97c49:0 -->
- [ ] [tsconfig.app.json](../../projects/data-parser/tsconfig.app.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:736a068ee5aa276b2209:0 -->
- [ ] [tsconfig.json](../../projects/data-parser/tsconfig.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:a7ec05144b16c8a6dacc:0 -->
- [ ] [tsconfig.lint.json](../../projects/data-parser/tsconfig.lint.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:55f92cc944ed1d3bc5ac:0 -->
- [ ] [tsconfig.spec.json](../../projects/data-parser/tsconfig.spec.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:7e063123123cd2974a9a:0 -->
- [ ] [vitest.config.ts](../../projects/data-parser/vitest.config.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:8b3fa4fa970c0613558c:0 -->

</details>

<details>
<summary>projects/data-parser/scripts · 0/9 · 0%</summary>

- [ ] [endfield-items.mjs](../../projects/data-parser/scripts/endfield-items.mjs) · [AR-PAR-010](#task-ar-par-010) <!-- review:9350c4d7d9757145ee43:0 -->
- [ ] [event-task-policy.mjs](../../projects/data-parser/scripts/event-task-policy.mjs) · [AR-PAR-010](#task-ar-par-010) <!-- review:9a224b02f6fad4f9dbf1:0 -->
- [ ] [event-task-scope.mjs](../../projects/data-parser/scripts/event-task-scope.mjs) · [AR-PAR-010](#task-ar-par-010) <!-- review:0cfc501721d72a39d9e5:0 -->
- [ ] [event-tasks.mjs](../../projects/data-parser/scripts/event-tasks.mjs) · [AR-PAR-010](#task-ar-par-010) <!-- review:2b19e66f44a67d717874:0 -->
- [ ] [event-tasks.test.mjs](../../projects/data-parser/scripts/event-tasks.test.mjs) · [AR-PAR-010](#task-ar-par-010) <!-- review:1537b80d16de28809187:0 -->
- [ ] [fgo-walkthrough.mjs](../../projects/data-parser/scripts/fgo-walkthrough.mjs) · [AR-PAR-010](#task-ar-par-010) <!-- review:1ea58a1acfa9bfd4b5d7:0 -->
- [ ] [fgo-walkthrough.test.mjs](../../projects/data-parser/scripts/fgo-walkthrough.test.mjs) · [AR-PAR-010](#task-ar-par-010) <!-- review:0cc4bee554cb8594ee3d:0 -->
- [ ] [import-event-tasks.mjs](../../projects/data-parser/scripts/import-event-tasks.mjs) · [AR-PAR-010](#task-ar-par-010) <!-- review:ec9df2ba3a29b8257b63:0 -->
- [ ] [review-event-tasks.mjs](../../projects/data-parser/scripts/review-event-tasks.mjs) · [AR-PAR-010](#task-ar-par-010) <!-- review:3a7df3f502984f5a49b7:0 -->

</details>

<details>
<summary>projects/data-parser/sources · 0/1 · 0%</summary>

- [ ] [collectibles.json](../../projects/data-parser/sources/collectibles.json) · [AR-PAR-010](#task-ar-par-010) <!-- review:566fd1a0982609cd3b2b:0 -->

</details>

<details>
<summary>projects/data-parser/src · 0/2 · 0%</summary>

- [ ] [main.ts](../../projects/data-parser/src/main.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:ebdcd19214761ec003c7:0 -->
- [ ] [weekly.ts](../../projects/data-parser/src/weekly.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:cf52a003aebcece961e2:0 -->

</details>

<details>
<summary>projects/data-parser/src/services · 0/8 · 0%</summary>

- [ ] [data-service.spec.ts](../../projects/data-parser/src/services/data-service.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:dfb3cdd2766e64a91968:0 -->
- [ ] [data-service.ts](../../projects/data-parser/src/services/data-service.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:035ea01958a589875fe2:0 -->
- [ ] [index.ts](../../projects/data-parser/src/services/index.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:e20de713c65221386d3a:0 -->
- [ ] [logger.ts](../../projects/data-parser/src/services/logger.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:e7d8a0bcd000e05ebe0b:0 -->
- [ ] [schema-validator.spec.ts](../../projects/data-parser/src/services/schema-validator.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:2e530af714958dbf06c4:0 -->
- [ ] [schema-validator.ts](../../projects/data-parser/src/services/schema-validator.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:890c957f158733ae3919:0 -->
- [ ] [utils.spec.ts](../../projects/data-parser/src/services/utils.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:3b3096066a4aa72a0324:0 -->
- [ ] [utils.ts](../../projects/data-parser/src/services/utils.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:e20e558aa9d2be053928:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync · 0/50 · 0%</summary>

- [ ] [achievement-source.spec.ts](../../projects/data-parser/src/sync/achievement-source.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:d4dc59ffa08c30b73c09:0 -->
- [ ] [achievement-source.ts](../../projects/data-parser/src/sync/achievement-source.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:3ecbfd95eb1a03cd214a:0 -->
- [ ] [browser-source.ts](../../projects/data-parser/src/sync/browser-source.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:1de8fedf0ad0ccce1c6e:0 -->
- [ ] [collectible-review.spec.ts](../../projects/data-parser/src/sync/collectible-review.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:60c2725298591540ce2c:0 -->
- [ ] [collectible-review.ts](../../projects/data-parser/src/sync/collectible-review.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:4feb27c2628110eb3cb0:0 -->
- [ ] [endfield-event-details.spec.ts](../../projects/data-parser/src/sync/endfield-event-details.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:b8bd9d11fd843f8c718c:0 -->
- [ ] [endfield-event-details.ts](../../projects/data-parser/src/sync/endfield-event-details.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:d225ed4fc564ade4a204:0 -->
- [ ] [endfield-items.spec.ts](../../projects/data-parser/src/sync/endfield-items.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:7601d518d1d39e9190e2:0 -->
- [ ] [endfield-items.ts](../../projects/data-parser/src/sync/endfield-items.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:c19ce797775a5df73dc7:0 -->
- [ ] [event-dates.spec.ts](../../projects/data-parser/src/sync/event-dates.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:6cebf285ed38ca379b70:0 -->
- [ ] [event-source.ts](../../projects/data-parser/src/sync/event-source.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:30118f66da560a99ee2f:0 -->
- [ ] [event-task-import.spec.ts](../../projects/data-parser/src/sync/event-task-import.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:c08606ee7565c7adde44:0 -->
- [ ] [extract.ts](../../projects/data-parser/src/sync/extract.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:b5fb2cd2db46ef5a7cf4:0 -->
- [ ] [game-profiles.ts](../../projects/data-parser/src/sync/game-profiles.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:6ca778ffb24e0f647095:0 -->
- [ ] [game-sync.ts](../../projects/data-parser/src/sync/game-sync.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:97424102c95f7af810d9:0 -->
- [ ] [gear-icons.spec.ts](../../projects/data-parser/src/sync/gear-icons.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:31b19e5ef862dfd798b3:0 -->
- [ ] [gear-icons.ts](../../projects/data-parser/src/sync/gear-icons.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:ae2fe80ce52821bbd5c7:0 -->
- [ ] [gear-review.spec.ts](../../projects/data-parser/src/sync/gear-review.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:5fda948652c4f2a9f3e6:0 -->
- [ ] [gear-review.ts](../../projects/data-parser/src/sync/gear-review.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:95c0dfed48c02db1fa01:0 -->
- [ ] [genshin-event-types.spec.ts](../../projects/data-parser/src/sync/genshin-event-types.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:330e910f59b60fdf9df5:0 -->
- [ ] [genshin-event-types.ts](../../projects/data-parser/src/sync/genshin-event-types.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:fffbe647fcb23da7f6ab:0 -->
- [ ] [hsr-achievement-source.spec.ts](../../projects/data-parser/src/sync/hsr-achievement-source.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:7eb6bffd688b6d32881a:0 -->
- [ ] [index-sources.ts](../../projects/data-parser/src/sync/index-sources.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:7ce7868239d5e309b09f:0 -->
- [ ] [infobox.ts](../../projects/data-parser/src/sync/infobox.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:7a3a7a0ee1465d28faa5:0 -->
- [ ] [recurring-events.ts](../../projects/data-parser/src/sync/recurring-events.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:5b2c404fee56405501dc:0 -->
- [ ] [run-report.spec.ts](../../projects/data-parser/src/sync/run-report.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:638be2f851c78f8690e7:0 -->
- [ ] [run-report.ts](../../projects/data-parser/src/sync/run-report.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:59e6d2a51472f3ac5650:0 -->
- [ ] [runner.ts](../../projects/data-parser/src/sync/runner.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:c2862a77c6be25eabd79:0 -->
- [ ] [silver-palace.spec.ts](../../projects/data-parser/src/sync/silver-palace.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:6b2aacb3c18d77882359:0 -->
- [ ] [silver-palace.ts](../../projects/data-parser/src/sync/silver-palace.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:9672fc6318267602af53:0 -->
- [ ] [source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:2a1e7482f3f78c32fae2:0 -->
- [ ] [source-archive.spec.ts](../../projects/data-parser/src/sync/source-archive.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:3ca0dfd12faa15dfa2f5:0 -->
- [ ] [source-archive.ts](../../projects/data-parser/src/sync/source-archive.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:99761499a8b36b59c873:0 -->
- [ ] [source-health.spec.ts](../../projects/data-parser/src/sync/source-health.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:3b18174305aa3e525d4c:0 -->
- [ ] [source-health.ts](../../projects/data-parser/src/sync/source-health.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:2e0cccb65279871f28e0:0 -->
- [ ] [source-id.ts](../../projects/data-parser/src/sync/source-id.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:86bd50781141993e4b4f:0 -->
- [ ] [story-source-review.spec.ts](../../projects/data-parser/src/sync/story-source-review.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:b1a1bc4ace72a4fa76ed:0 -->
- [ ] [story-source-review.ts](../../projects/data-parser/src/sync/story-source-review.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:b6faee32a72c1b5ca510:0 -->
- [ ] [sync.spec.ts](../../projects/data-parser/src/sync/sync.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:4ae02108ec4f027b1667:0 -->
- [ ] [types.ts](../../projects/data-parser/src/sync/types.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:143444a4a3a927a48de4:0 -->
- [ ] [weekly-review.spec.ts](../../projects/data-parser/src/sync/weekly-review.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:08c2885c1c86fc436708:0 -->
- [ ] [weekly-review.ts](../../projects/data-parser/src/sync/weekly-review.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:0b4f17c11df187c1615d:0 -->
- [ ] [wuwa-event-types.spec.ts](../../projects/data-parser/src/sync/wuwa-event-types.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:af23335372aca11a6633:0 -->
- [ ] [wuwa-event-types.ts](../../projects/data-parser/src/sync/wuwa-event-types.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:766dbfb68a11a351fff5:0 -->
- [ ] [youtube-sources.ts](../../projects/data-parser/src/sync/youtube-sources.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:2b1e52a16f0d02e7c963:0 -->
- [ ] [youtube-story-review.spec.ts](../../projects/data-parser/src/sync/youtube-story-review.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:ab225474cba422ecf738:0 -->
- [ ] [youtube-story-review.ts](../../projects/data-parser/src/sync/youtube-story-review.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:159c6b90282d0789fa69:0 -->
- [ ] [zzz-achievement-source.spec.ts](../../projects/data-parser/src/sync/zzz-achievement-source.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:161f5e415ee58ebf2054:0 -->
- [ ] [zzz-event-types.spec.ts](../../projects/data-parser/src/sync/zzz-event-types.spec.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:158bc8bf7eda172cac32:0 -->
- [ ] [zzz-event-types.ts](../../projects/data-parser/src/sync/zzz-event-types.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:e761a938a439750e4e54:0 -->

</details>

<details>
<summary>projects/data-parser/src/test · 0/1 · 0%</summary>

- [ ] [browser-smoke.ts](../../projects/data-parser/src/test/browser-smoke.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:7f8ab8f85e758ac0281a:0 -->

</details>

<details>
<summary>projects/data-parser/src/test/mocks · 0/2 · 0%</summary>

- [ ] [chalk.ts](../../projects/data-parser/src/test/mocks/chalk.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:16d6403c6aaee9309fbb:0 -->
- [ ] [puppeteer.ts](../../projects/data-parser/src/test/mocks/puppeteer.ts) · [AR-PAR-010](#task-ar-par-010) <!-- review:257645d48c9749d9ce27:0 -->

</details>

<a id="feature-a12d33c96fc36ca40226"></a>
### AR-EVT · events

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/common/events · 0/17 · 0%</summary>

- [ ] [event-catalog-validation.ts](../../projects/common/events/event-catalog-validation.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:8c4c30dc641c7b4e33cb:0 -->
- [ ] [event-classification-review.ts](../../projects/common/events/event-classification-review.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:e5843c340cd746e12c0e:0 -->
- [ ] [event-classification.ts](../../projects/common/events/event-classification.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:433b84d75729705af2b6:0 -->
- [ ] [event-dates.ts](../../projects/common/events/event-dates.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:cfaf1847314211b15042:0 -->
- [ ] [event-definition.ts](../../projects/common/events/event-definition.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:f1baae1c420930fc1ea8:0 -->
- [ ] [event-import.ts](../../projects/common/events/event-import.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:fb58c27598aab978f15c:0 -->
- [ ] [event-occurrence.ts](../../projects/common/events/event-occurrence.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:1563c4ffea0ce0eb7b68:0 -->
- [ ] [event-progress-migration.ts](../../projects/common/events/event-progress-migration.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:932d157bd3b63fa2282e:0 -->
- [ ] [event-progress.ts](../../projects/common/events/event-progress.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:9dd08139a6c5b90f64dd:0 -->
- [ ] [event-schedule-validation.ts](../../projects/common/events/event-schedule-validation.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:bba7778b42aaebed3af1:0 -->
- [ ] [event-story.ts](../../projects/common/events/event-story.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:93792a05b406367fce4d:0 -->
- [ ] [event-task-import.ts](../../projects/common/events/event-task-import.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:7684fd77e1c8ecc7e9de:0 -->
- [ ] [event-tasks.ts](../../projects/common/events/event-tasks.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:9ce20d835a12aa797118:0 -->
- [ ] [linked-events.ts](../../projects/common/events/linked-events.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:9e82fd8541b9390b22d6:0 -->
- [ ] [nte-classification.ts](../../projects/common/events/nte-classification.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:10eb17a00d1d29e1d374:0 -->
- [ ] [wuwa-classification.ts](../../projects/common/events/wuwa-classification.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:b53ab0067c2fed163dd9:0 -->
- [ ] [zzz-classification.ts](../../projects/common/events/zzz-classification.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:529fc7ff647847db4f0a:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/events/pages/events · 0/9 · 0%</summary>

- [ ] [event-controls.scss](../../projects/guides-app/src/app/features/gacha/events/pages/events/event-controls.scss) · [AR-EVT-010](#task-ar-evt-010) <!-- review:810e42d626163cedb86a:0 -->
- [ ] [event-list-insights.scss](../../projects/guides-app/src/app/features/gacha/events/pages/events/event-list-insights.scss) · [AR-EVT-010](#task-ar-evt-010) <!-- review:150671c0e260118209e2:0 -->
- [ ] [event-list.scss](../../projects/guides-app/src/app/features/gacha/events/pages/events/event-list.scss) · [AR-EVT-010](#task-ar-evt-010) <!-- review:b32149d529e032c19353:0 -->
- [ ] [event-panels.scss](../../projects/guides-app/src/app/features/gacha/events/pages/events/event-panels.scss) · [AR-EVT-010](#task-ar-evt-010) <!-- review:9e14b7c216471b9052e6:0 -->
- [ ] [event-planning.scss](../../projects/guides-app/src/app/features/gacha/events/pages/events/event-planning.scss) · [AR-EVT-010](#task-ar-evt-010) <!-- review:6780c79eb39b8e3f0e85:0 -->
- [ ] [events.html](../../projects/guides-app/src/app/features/gacha/events/pages/events/events.html) · [AR-EVT-010](#task-ar-evt-010) <!-- review:e81c6a9178f56cf6aab1:0 -->
- [ ] [events.scss](../../projects/guides-app/src/app/features/gacha/events/pages/events/events.scss) · [AR-EVT-010](#task-ar-evt-010) <!-- review:aa30189cd0584abfd505:0 -->
- [ ] [events.spec.ts](../../projects/guides-app/src/app/features/gacha/events/pages/events/events.spec.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:eac6e3c6a276a2eef58b:0 -->
- [ ] [events.ts](../../projects/guides-app/src/app/features/gacha/events/pages/events/events.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:01fd78d1f70869128906:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/events/state · 0/1 · 0%</summary>

- [ ] [events.store.spec.ts](../../projects/guides-app/src/app/features/gacha/events/state/events.store.spec.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:f7251287a7d9ed9439e3:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/events/utils · 0/12 · 0%</summary>

- [ ] [event-balance.spec.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-balance.spec.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:c690bb6d2ca9f083e176:0 -->
- [ ] [event-balance.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-balance.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:c1adc24b2b096a251275:0 -->
- [ ] [event-calendar.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-calendar.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:8f9259c5ccaf7c8d8f60:0 -->
- [ ] [event-list.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-list.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:a8334b886d0566b6f717:0 -->
- [ ] [event-plan-preferences.spec.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-plan-preferences.spec.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:6dcdf6f2c2672716b4c3:0 -->
- [ ] [event-plan-preferences.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-plan-preferences.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:10a843efd99f3f3b926e:0 -->
- [ ] [event-planning.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-planning.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:76e062d4d14bb61a2cab:0 -->
- [ ] [event-schedule-preferences.spec.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-schedule-preferences.spec.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:3b115cdc9a66125c3dd6:0 -->
- [ ] [event-schedule-preferences.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-schedule-preferences.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:649c2464f15aaaa1bc87:0 -->
- [ ] [event-subtype-icon.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-subtype-icon.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:5621d02ea910323ce16b:0 -->
- [ ] [event-tasks.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-tasks.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:5e43a99c6c9c28d40033:0 -->
- [ ] [event-view-preferences.ts](../../projects/guides-app/src/app/features/gacha/events/utils/event-view-preferences.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:8551eb9c5492beea70c5:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/events · 0/5 · 0%</summary>

- [ ] [event-import.test.ts](../../projects/middleware/src/modules/events/event-import.test.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:2f6141d8d3958e722fa1:0 -->
- [ ] [event-schedule-validation.test.ts](../../projects/middleware/src/modules/events/event-schedule-validation.test.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:242c26c80256e2ae44d0:0 -->
- [ ] [event-story.test.ts](../../projects/middleware/src/modules/events/event-story.test.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:db74895dfaaa9f0277d9:0 -->
- [ ] [event-tasks.test.ts](../../projects/middleware/src/modules/events/event-tasks.test.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:2a0987306ad511a034cc:0 -->
- [ ] [linked-events.test.ts](../../projects/middleware/src/modules/events/linked-events.test.ts) · [AR-EVT-010](#task-ar-evt-010) <!-- review:b648a48275e7f7a6ec05:0 -->

</details>

<a id="feature-2cc0c0ce86353e2b50ed"></a>
### AR-GAM · game-library

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/guides-app/src/app/features/global/game-library/components · 0/3 · 0%</summary>

- [ ] [game-card.html](../../projects/guides-app/src/app/features/global/game-library/components/game-card.html) · [AR-GAM-010](#task-ar-gam-010) <!-- review:13c03719b522f65209be:0 -->
- [ ] [game-card.scss](../../projects/guides-app/src/app/features/global/game-library/components/game-card.scss) · [AR-GAM-010](#task-ar-gam-010) <!-- review:11c911fef87bae3a9367:0 -->
- [ ] [game-card.ts](../../projects/guides-app/src/app/features/global/game-library/components/game-card.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:042bf0a835082bda19cf:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/global/game-library/pages · 0/4 · 0%</summary>

- [ ] [game-library.html](../../projects/guides-app/src/app/features/global/game-library/pages/game-library.html) · [AR-GAM-010](#task-ar-gam-010) <!-- review:00b12291c573aad13e65:0 -->
- [ ] [game-library.scss](../../projects/guides-app/src/app/features/global/game-library/pages/game-library.scss) · [AR-GAM-010](#task-ar-gam-010) <!-- review:b52bf6badfcbaaed7758:0 -->
- [ ] [game-library.spec.ts](../../projects/guides-app/src/app/features/global/game-library/pages/game-library.spec.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:862492563a2d2850a09f:0 -->
- [ ] [game-library.ts](../../projects/guides-app/src/app/features/global/game-library/pages/game-library.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:c264ce84e8d8b0c8f0c9:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/game-library · 0/3 · 0%</summary>

- [ ] [game-library.repository.ts](../../projects/middleware/src/modules/game-library/game-library.repository.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:ecc4f252dfeec9bc3699:0 -->
- [ ] [game-library.routes.ts](../../projects/middleware/src/modules/game-library/game-library.routes.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:0756cef2f9681b9df313:0 -->
- [ ] [game-library.test.ts](../../projects/middleware/src/modules/game-library/game-library.test.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:fd6127b81446d140d1ae:0 -->

</details>

<a id="feature-8533ceeeb5582c323305"></a>
### AR-GAM · games

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/middleware/src/modules/games · 0/6 · 0%</summary>

- [ ] [game-registry.test.ts](../../projects/middleware/src/modules/games/game-registry.test.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:75244f6bcdb91eabc07e:0 -->
- [ ] [games.controller.ts](../../projects/middleware/src/modules/games/games.controller.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:dc0cd97776575a99a0d0:0 -->
- [ ] [games.repository.ts](../../projects/middleware/src/modules/games/games.repository.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:5ec9cd9c93881e19948c:0 -->
- [ ] [games.routes.ts](../../projects/middleware/src/modules/games/games.routes.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:d41ac2eaba3975c2a915:0 -->
- [ ] [games.service.test.ts](../../projects/middleware/src/modules/games/games.service.test.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:541ba68e1b70f81801da:0 -->
- [ ] [games.service.ts](../../projects/middleware/src/modules/games/games.service.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:734ef98f18084ba23d35:0 -->

</details>

<a id="feature-60e32750ac834afa402e"></a>
### AR-GAM · guides-app

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/guides-app/src/app/core/state · 0/4 · 0%</summary>

- [ ] [game-navigation-preferences.spec.ts](../../projects/guides-app/src/app/core/state/game-navigation-preferences.spec.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:dd2f119a6d1f9baf8338:0 -->
- [ ] [game-navigation-preferences.ts](../../projects/guides-app/src/app/core/state/game-navigation-preferences.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:2c1e2ce85dac59c7def1:0 -->
- [ ] [game-navigation.spec.ts](../../projects/guides-app/src/app/core/state/game-navigation.spec.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:2aca5bc84b51de37542b:0 -->
- [ ] [game-navigation.ts](../../projects/guides-app/src/app/core/state/game-navigation.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:d1719aab799afb2b0a4c:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/layouts/main-layout/components/game-manager · 0/4 · 0%</summary>

- [ ] [game-manager.html](../../projects/guides-app/src/app/layouts/main-layout/components/game-manager/game-manager.html) · [AR-GAM-010](#task-ar-gam-010) <!-- review:8640795733ab2923ad00:0 -->
- [ ] [game-manager.scss](../../projects/guides-app/src/app/layouts/main-layout/components/game-manager/game-manager.scss) · [AR-GAM-010](#task-ar-gam-010) <!-- review:f13e7b735a335261d25d:0 -->
- [ ] [game-manager.spec.ts](../../projects/guides-app/src/app/layouts/main-layout/components/game-manager/game-manager.spec.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:b2439fa25592584b06d5:0 -->
- [ ] [game-manager.ts](../../projects/guides-app/src/app/layouts/main-layout/components/game-manager/game-manager.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:0fc26759611745c097cf:0 -->

</details>

<a id="feature-8c1f6354ba0473f2e616"></a>
### AR-GAM · workspace

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/common/workspace · 0/5 · 0%</summary>

- [ ] [entity-id.ts](../../projects/common/workspace/entity-id.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:2f5e264def8312f21d54:0 -->
- [ ] [game-library.ts](../../projects/common/workspace/game-library.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:61e1acd551ade06cbd37:0 -->
- [ ] [game-overview.ts](../../projects/common/workspace/game-overview.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:e5dc000a0c903134452d:0 -->
- [ ] [source-id.ts](../../projects/common/workspace/source-id.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:7ec3f3841f2aaffae03f:0 -->
- [ ] [workspace.ts](../../projects/common/workspace/workspace.ts) · [AR-GAM-010](#task-ar-gam-010) <!-- review:10cf80f697a8339eebfa:0 -->

</details>

<a id="feature-e786b4ccdd41e2158b6f"></a>
### AR-ST1 · documents

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/middleware/src/modules/documents/stories · 0/9 · 0%</summary>

- [ ] [story-checklist.test.ts](../../projects/middleware/src/modules/documents/stories/story-checklist.test.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:0e610e0145baf8e51547:0 -->
- [ ] [story-document.test.ts](../../projects/middleware/src/modules/documents/stories/story-document.test.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:30eb289b7321d9b87c76:0 -->
- [ ] [story-document.ts](../../projects/middleware/src/modules/documents/stories/story-document.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:7c90ccb137427f53fa45:0 -->
- [ ] [story-group-progress.test.ts](../../projects/middleware/src/modules/documents/stories/story-group-progress.test.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:536b3302432f02f61c77:0 -->
- [ ] [story-preservation.test.ts](../../projects/middleware/src/modules/documents/stories/story-preservation.test.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:a89243f85dd0f10caed5:0 -->
- [ ] [story-progress.service.ts](../../projects/middleware/src/modules/documents/stories/story-progress.service.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:e92d485dcda185a07c8d:0 -->
- [ ] [story-redesign.test.ts](../../projects/middleware/src/modules/documents/stories/story-redesign.test.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:0aebbe339557eefa5f40:0 -->
- [ ] [story-template.test.ts](../../projects/middleware/src/modules/documents/stories/story-template.test.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:a1528580119415ed2785:0 -->
- [ ] [template-conversion.test.ts](../../projects/middleware/src/modules/documents/stories/template-conversion.test.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:df827fd6350307ce33b9:0 -->

</details>

<a id="feature-1d5e1afae36bb8213021"></a>
### AR-ST1 · quests

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/common/quests · 0/15 · 0%</summary>

- [ ] [game8-article-url.ts](../../projects/common/quests/game8-article-url.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:b9d4f14ad4535e741983:0 -->
- [ ] [main-quest.ts](../../projects/common/quests/main-quest.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:3d4846c546616c03d2fe:0 -->
- [ ] [story-checklist.ts](../../projects/common/quests/story-checklist.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:d1e3dd26ab22043cf39c:0 -->
- [ ] [story-content-types.ts](../../projects/common/quests/story-content-types.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:db28589468a49bb7d8ed:0 -->
- [ ] [story-group-progress.ts](../../projects/common/quests/story-group-progress.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:bd72a1d7501cd1de6be5:0 -->
- [ ] [story-guide.ts](../../projects/common/quests/story-guide.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:f7afef0734ea97877ecc:0 -->
- [ ] [story-link-source.ts](../../projects/common/quests/story-link-source.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:a6ed813c0b87acdef145:0 -->
- [ ] [story-links.ts](../../projects/common/quests/story-links.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:0856688fdee062959c60:0 -->
- [ ] [story-preservation.ts](../../projects/common/quests/story-preservation.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:ec09497ec9c337b617fb:0 -->
- [ ] [story-template.ts](../../projects/common/quests/story-template.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:ae624e3a0fd5a7b3f6e2:0 -->
- [ ] [template-conversion.ts](../../projects/common/quests/template-conversion.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:5aed279a40cd8e90d375:0 -->
- [ ] [wiki-article-url.ts](../../projects/common/quests/wiki-article-url.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:e55901321f00929d9330:0 -->
- [ ] [world-quest.ts](../../projects/common/quests/world-quest.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:4d1f6ef7de4763ce5d7a:0 -->
- [ ] [youtube-review-policy.ts](../../projects/common/quests/youtube-review-policy.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:3dacf893637cd33224c7:0 -->
- [ ] [youtube-video.ts](../../projects/common/quests/youtube-video.ts) · [AR-ST1-010](#task-ar-st1-010) <!-- review:51a51e0e2d9b79da3bd9:0 -->

</details>

<a id="feature-437b560ea35e5c86ac84"></a>
### AR-ST2 · story-guide

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid · 0/7 · 0%</summary>

- [ ] [checklist-editor.html](../../projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-editor.html) · [AR-ST2-010](#task-ar-st2-010) <!-- review:9fcb5e18a4ab2a34c166:0 -->
- [ ] [checklist-editor.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-editor.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:ece56369ee712d3fcdd6:0 -->
- [ ] [checklist-editor.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-editor.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:757e418c0ae398084574:0 -->
- [ ] [checklist-grid.html](../../projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-grid.html) · [AR-ST2-010](#task-ar-st2-010) <!-- review:3bee16fc791dffe64130:0 -->
- [ ] [checklist-grid.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-grid.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:13e06eb9db72fc896bbd:0 -->
- [ ] [checklist-grid.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-grid.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:f0b0b00db7829858b4ff:0 -->
- [ ] [checklist-grid.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-grid.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:a5a369bdfce16bd0633e:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/components/content-list · 0/14 · 0%</summary>

- [ ] [_section-heading.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/_section-heading.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:aa66376003969d724b63:0 -->
- [ ] [activity-subtype.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/activity-subtype.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:52726b7281d0af18d5dd:0 -->
- [ ] [group-tracking.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/group-tracking.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:450ef7c91a627203f6e8:0 -->
- [ ] [patch-media.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/patch-media.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:d345c1999451409c5ff1:0 -->
- [ ] [patch-reading.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/patch-reading.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:2e1615ff140de5c8037c:0 -->
- [ ] [patch-reading.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/patch-reading.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:ce0875546c9bd3c4e43a:0 -->
- [ ] [primary-quest-reading.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/primary-quest-reading.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:c1b3b6ef91c6745f70f6:0 -->
- [ ] [routes.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/routes.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:c7d42e289846a6381652:0 -->
- [ ] [shared-presentation.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/shared-presentation.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:da054945cba87748e102:0 -->
- [ ] [shared-thumbnails.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/shared-thumbnails.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:49266bb09a6310f65f30:0 -->
- [ ] [story-content-list.html](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.html) · [AR-ST2-010](#task-ar-st2-010) <!-- review:1257e5c4ac8642ed5703:0 -->
- [ ] [story-content-list.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:71529eec1f49dc510ae9:0 -->
- [ ] [story-content-list.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:d6d677a6417ba81f104e:0 -->
- [ ] [world-quest-reading.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/world-quest-reading.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:9aaead608c1a0782272c:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/components/context-editor · 0/12 · 0%</summary>

- [ ] [chain-requirements.html](../../projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/chain-requirements.html) · [AR-ST2-010](#task-ar-st2-010) <!-- review:6490ffc3aa625d81b6e4:0 -->
- [ ] [chain-requirements.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/chain-requirements.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:fc69ca131da6df2ba089:0 -->
- [ ] [chain-requirements.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/chain-requirements.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:c2c8d55e8d645d9aab70:0 -->
- [ ] [requirement-picker.html](../../projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/requirement-picker.html) · [AR-ST2-010](#task-ar-st2-010) <!-- review:fe2072e3b16f1d604268:0 -->
- [ ] [requirement-picker.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/requirement-picker.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:58540fe5b8756d00d236:0 -->
- [ ] [requirement-picker.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/requirement-picker.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:b5e5bbec7c2bff113369:0 -->
- [ ] [requirement-picker.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/requirement-picker.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:3715c0660ea881ed6700:0 -->
- [ ] [story-context-editor.html](../../projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/story-context-editor.html) · [AR-ST2-010](#task-ar-st2-010) <!-- review:544ff8545c666e19b615:0 -->
- [ ] [story-context-editor.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/story-context-editor.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:83089e18874e918b683f:0 -->
- [ ] [story-context-editor.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/story-context-editor.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:effb5e264780d3b39969:0 -->
- [ ] [story-context-panels.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/story-context-panels.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:6ee8122fc6fcaea21f0b:0 -->
- [ ] [story-subtype-editor.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/story-subtype-editor.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:c9cd71c62acc7f56253a:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/components/group-icon · 0/1 · 0%</summary>

- [ ] [story-group-icon.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/group-icon/story-group-icon.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:27d80cb6a74f360439c7:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/components/header · 0/6 · 0%</summary>

- [ ] [story-guide-header.html](../../projects/guides-app/src/app/features/gacha/story-guide/components/header/story-guide-header.html) · [AR-ST2-010](#task-ar-st2-010) <!-- review:7f889f7a3b01abbd412a:0 -->
- [ ] [story-guide-header.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/header/story-guide-header.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:3008e589e2cdfb75990b:0 -->
- [ ] [story-guide-header.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/header/story-guide-header.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:44b72d9a7e8405d6147d:0 -->
- [ ] [story-guide-header.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/header/story-guide-header.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:6eace7a63af251bdf53c:0 -->
- [ ] [story-guide-progress.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/header/story-guide-progress.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:92fc2d1ca57aa2138028:0 -->
- [ ] [story-guide-toolbar.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/header/story-guide-toolbar.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:39a98b31a7c9dd555983:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/components/source-icon · 0/1 · 0%</summary>

- [ ] [story-source-icon.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/source-icon/story-source-icon.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:d03e7bdb56a20be12712:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/components/templates/character-information · 0/1 · 0%</summary>

- [ ] [character-information.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/character-information/character-information.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:ed1195d26f98f37109dd:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/components/templates/divider · 0/3 · 0%</summary>

- [ ] [divider.html](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/divider/divider.html) · [AR-ST2-010](#task-ar-st2-010) <!-- review:ab81b88a47582cdcd9ad:0 -->
- [ ] [divider.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/divider/divider.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:f01935e5c672aa971001:0 -->
- [ ] [divider.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/divider/divider.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:75b22a286e753ca357de:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/components/templates · 0/1 · 0%</summary>

- [ ] [event-template.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/event-template.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:2c3fdab57885a104e060:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/components/templates/lore · 0/1 · 0%</summary>

- [ ] [lore.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/lore/lore.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:753503f8373d1dfd9056:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview · 0/19 · 0%</summary>

- [ ] [character-profile.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/character-profile.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:805f05c5ad7c9db754ca:0 -->
- [ ] [character-profile.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/character-profile.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:d41480b6ccb12bedd911:0 -->
- [ ] [endgame-activity.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/endgame-activity.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:6dd7503c43e0ba2be7e8:0 -->
- [ ] [endgame-activity.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/endgame-activity.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:ea4de7731aa235a33658:0 -->
- [ ] [event-reading.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/event-reading.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:1162b315b06824ac4dde:0 -->
- [ ] [group-editor-cards.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/group-editor-cards.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:ed900768ac6c3a76598e:0 -->
- [ ] [patch-hero.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-hero.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:d797c4923db34178a828:0 -->
- [ ] [patch-overview.html](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.html) · [AR-ST2-010](#task-ar-st2-010) <!-- review:241b4b0b7f65fb4d6905:0 -->
- [ ] [patch-overview.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:fee6c59cca91ff815712:0 -->
- [ ] [patch-overview.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:6b259cb50033d1bcbf06:0 -->
- [ ] [patch-overview.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:dd35579ce6e203b2a084:0 -->
- [ ] [primary-quest-hero.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/primary-quest-hero.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:07916d78f7d274439646:0 -->
- [ ] [primary-quest.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/primary-quest.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:4940df1ada979b054073:0 -->
- [ ] [row-editor-fields.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/row-editor-fields.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:ca66aa27aba1063e5169:0 -->
- [ ] [row-editor-list.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/row-editor-list.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:5b78335c6e1e96e9ef47:0 -->
- [ ] [section-editor-nav.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/section-editor-nav.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:61b327d9f43c63484751:0 -->
- [ ] [section-editor.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/section-editor.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:38c3d2a49e47929324e2:0 -->
- [ ] [section-editor.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/section-editor.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:01527f97618debf4d382:0 -->
- [ ] [world-quest-title.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/world-quest-title.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:e7c348e141092879e821:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/components/templates/world-quests · 0/1 · 0%</summary>

- [ ] [world-quests.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/world-quests/world-quests.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:1befaee1f2075614aa8d:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide · 0/8 · 0%</summary>

- [ ] [navigation-group-dialog.scss](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/navigation-group-dialog.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:61b69c646c561e3f7c75:0 -->
- [ ] [story-editor-dialog.scss](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story-editor-dialog.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:488f9c15f31576ca4e48:0 -->
- [ ] [story-navigation.scss](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story-navigation.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:fea5bd91397739ff3723:0 -->
- [ ] [story.html](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.html) · [AR-ST2-010](#task-ar-st2-010) <!-- review:e6ac3e3434bc7aae3400:0 -->
- [ ] [story.scss](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:074df28ae76dfe79ec9d:0 -->
- [ ] [story.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:1ac020c00465b9872b39:0 -->
- [ ] [story.ts](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:555a8a0633b450816ddc:0 -->
- [ ] [template-conversion.scss](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/template-conversion.scss) · [AR-ST2-010](#task-ar-st2-010) <!-- review:c2f217bc68836f78aa5a:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/state · 0/2 · 0%</summary>

- [ ] [story-position.store.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/state/story-position.store.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:26f50a534ff67a484263:0 -->
- [ ] [story-position.store.ts](../../projects/guides-app/src/app/features/gacha/story-guide/state/story-position.store.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:464338da6976121bc2dd:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/utils · 0/12 · 0%</summary>

- [ ] [story-content-types.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-content-types.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:5a3f2acbf5c8686d09fc:0 -->
- [ ] [story-dashboard.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-dashboard.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:b7dfb84eeee791fad235:0 -->
- [ ] [story-dashboard.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-dashboard.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:a7ee6ecc09e06e98fd85:0 -->
- [ ] [story-link-source.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-link-source.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:27c3c824bbbce0b73ff1:0 -->
- [ ] [story-progress.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-progress.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:5925bd9e7764be38ade5:0 -->
- [ ] [story-progress.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-progress.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:4c863cf7119b91ee224e:0 -->
- [ ] [story-requirement-links.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-requirement-links.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:4e4f1609abd86ed57876:0 -->
- [ ] [story-search.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:f39c6a1088e2adafa1c9:0 -->
- [ ] [story-search.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:04b91d70af40bb1f726e:0 -->
- [ ] [world-quest.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/world-quest.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:f1c7d13c15cbaeb9c522:0 -->
- [ ] [youtube-thumbnail.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/youtube-thumbnail.spec.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:c0fcd6f7f027760eef68:0 -->
- [ ] [youtube-thumbnail.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/youtube-thumbnail.ts) · [AR-ST2-010](#task-ar-st2-010) <!-- review:aee90db46df99b3a4500:0 -->

</details>

<a id="feature-9a05a3e4f536585efc8c"></a>
### AR-OTH · accounts

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/guides-app/src/app/features/global/accounts/components/account-menu · 0/4 · 0%</summary>

- [ ] [account-menu.html](../../projects/guides-app/src/app/features/global/accounts/components/account-menu/account-menu.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:85157f3f2bcaee8f904d:0 -->
- [ ] [account-menu.scss](../../projects/guides-app/src/app/features/global/accounts/components/account-menu/account-menu.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:0f95a8a9070d75546681:0 -->
- [ ] [account-menu.spec.ts](../../projects/guides-app/src/app/features/global/accounts/components/account-menu/account-menu.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b728c871ad026aacb109:0 -->
- [ ] [account-menu.ts](../../projects/guides-app/src/app/features/global/accounts/components/account-menu/account-menu.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3f24ca0ac58fac91fe9c:0 -->

</details>

<a id="feature-2ad7eaa4a993cfe11643"></a>
### AR-OTH · achievements

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/common/achievements · 0/3 · 0%</summary>

- [ ] [achievement-catalog.ts](../../projects/common/achievements/achievement-catalog.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:ae0633c51496a6abc2a8:0 -->
- [ ] [achievement-rewards.ts](../../projects/common/achievements/achievement-rewards.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:115a5317efe266758a60:0 -->
- [ ] [achievements.ts](../../projects/common/achievements/achievements.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:53f4b13b22938a04db83:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/achievements/pages/achievements · 0/4 · 0%</summary>

- [ ] [achievements.html](../../projects/guides-app/src/app/features/gacha/achievements/pages/achievements/achievements.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b1df4d7981b20a02ed22:0 -->
- [ ] [achievements.scss](../../projects/guides-app/src/app/features/gacha/achievements/pages/achievements/achievements.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b36ad9bc2ebcd7b2ece7:0 -->
- [ ] [achievements.spec.ts](../../projects/guides-app/src/app/features/gacha/achievements/pages/achievements/achievements.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:840b8d9627fbf37928f6:0 -->
- [ ] [achievements.ts](../../projects/guides-app/src/app/features/gacha/achievements/pages/achievements/achievements.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:d3b0780d672a8696e771:0 -->

</details>

<a id="feature-b9d5a0639fd2254fe432"></a>
### AR-OTH · auth

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/middleware/src/modules/auth · 0/1 · 0%</summary>

- [ ] [auth.routes.ts](../../projects/middleware/src/modules/auth/auth.routes.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:9413339db2e77b8993a1:0 -->

</details>

<a id="feature-df27ff1013e88a55fef9"></a>
### AR-OTH · characters

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/common/characters · 0/10 · 0%</summary>

- [ ] [character-catalog.ts](../../projects/common/characters/character-catalog.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:e23e09d013519805cacb:0 -->
- [ ] [character-details.ts](../../projects/common/characters/character-details.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:5b8ffe97b0e32502c35b:0 -->
- [ ] [character-equipment.ts](../../projects/common/characters/character-equipment.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:57c7bdcea02e895b2f38:0 -->
- [ ] [character-extension.ts](../../projects/common/characters/character-extension.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:40a5206a45e79319f932:0 -->
- [ ] [character-materials.ts](../../projects/common/characters/character-materials.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:728a267c402cf908c7be:0 -->
- [ ] [character-progression.ts](../../projects/common/characters/character-progression.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:cf6ed0fe965de2405245:0 -->
- [ ] [character-rules.ts](../../projects/common/characters/character-rules.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:27e3dcaf29b61631867a:0 -->
- [ ] [character-story.ts](../../projects/common/characters/character-story.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:6c2d5376b8720e9a2f1b:0 -->
- [ ] [character-values.ts](../../projects/common/characters/character-values.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:c0fd6b914e0a2679f79f:0 -->
- [ ] [characters.ts](../../projects/common/characters/characters.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:98727039aa075e571473:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/characters/components/character-card · 0/3 · 0%</summary>

- [ ] [character-card.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1adb57f6d9bd3ca4e267:0 -->
- [ ] [character-card.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:c1448bb31cb4ef79362a:0 -->
- [ ] [character-card.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:fda7e82f5f81ef162a33:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/characters/components/character-details · 0/16 · 0%</summary>

- [ ] [character-catalog-fields.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1056b6fb144b218e4fe7:0 -->
- [ ] [character-catalog-fields.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:6933fa4899421a7336a2:0 -->
- [ ] [character-catalog-fields.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:210fd6a752cb62d10394:0 -->
- [ ] [character-details-fields.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-fields.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:db1be4bc227f859ef473:0 -->
- [ ] [character-details-header-actions.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header-actions.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:8813d9620295398c631a:0 -->
- [ ] [character-details-header-facts.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header-facts.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:bfd79df750c2f09dbbec:0 -->
- [ ] [character-details-header.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:c78642455962ef3c99eb:0 -->
- [ ] [character-details-shell.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-shell.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:9033492f8075fb3469eb:0 -->
- [ ] [character-details.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7a3069b29278088c1016:0 -->
- [ ] [character-details.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:23db993748df55142db5:0 -->
- [ ] [character-details.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:ec49adcf95b746f4d2f7:0 -->
- [ ] [character-details.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:785d95c0e37b539e478e:0 -->
- [ ] [character-resources.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-resources.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:d6e1073fbb6c6e843d26:0 -->
- [ ] [character-resources.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-resources.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:299a61c0213a5f032320:0 -->
- [ ] [character-track-editor.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-track-editor.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:8ce0a6833852b551a2ea:0 -->
- [ ] [character-track-editor.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-track-editor.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3b19a0434cab242ea215:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor · 0/5 · 0%</summary>

- [ ] [game-rules-editor.html](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:dd31db00e59dc2e3334c:0 -->
- [ ] [game-rules-editor.scss](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b4e767462aec4efa3e81:0 -->
- [ ] [game-rules-editor.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:ffd34aeca62e532a7346:0 -->
- [ ] [game-rules-editor.ts](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:6a50f0defe5ec57c5b3a:0 -->
- [ ] [inventory-definition-dialog.scss](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/inventory-definition-dialog.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:2d1831fc92f8c55de0f0:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/characters/enums · 1/1 · 100%</summary>

- [x] [characters.enum.ts](../../projects/guides-app/src/app/features/gacha/characters/enums/characters.enum.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:787415a8658c164e7ff8:1 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/characters/pages/characters · 0/8 · 0%</summary>

- [ ] [character-controls.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/character-controls.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:360a88fab2ab346338e1:0 -->
- [ ] [character-editor-images.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/character-editor-images.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3c31a6a441046a00561e:0 -->
- [ ] [character-editor.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/character-editor.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:fcdd48d40b48fb867f59:0 -->
- [ ] [character-inventory.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/character-inventory.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:2d90942c655af559bc39:0 -->
- [ ] [characters.html](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7d2c814454fdc86b21d5:0 -->
- [ ] [characters.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7a6fb76c20439ab0dc8d:0 -->
- [ ] [characters.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:24cf1dc2a28179197e68:0 -->
- [ ] [characters.ts](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:a931bb079704b9223381:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/characters/state · 0/1 · 0%</summary>

- [ ] [characters.store.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/state/characters.store.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:4682354439180a3a81d5:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/characters/types · 1/1 · 100%</summary>

- [x] [character-display.type.ts](../../projects/guides-app/src/app/features/gacha/characters/types/character-display.type.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b22a33e5acb25a94c315:1 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/characters/utils · 0/1 · 0%</summary>

- [ ] [character-inventory.ts](../../projects/guides-app/src/app/features/gacha/characters/utils/character-inventory.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:cbcbf3289a5f15eaa557:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/characters · 0/9 · 0%</summary>

- [ ] [character-details.test.ts](../../projects/middleware/src/modules/characters/character-details.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:a3285e381b4dd5f35338:0 -->
- [ ] [character-extension.test.ts](../../projects/middleware/src/modules/characters/character-extension.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:e1c8baf0b3dd3f6fc853:0 -->
- [ ] [character-rules.test.ts](../../projects/middleware/src/modules/characters/character-rules.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:33e7cf51c4a70afb39b2:0 -->
- [ ] [character-story-migration.ts](../../projects/middleware/src/modules/characters/character-story-migration.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:696805c8f6bacaa02c7b:0 -->
- [ ] [character-story.test.ts](../../projects/middleware/src/modules/characters/character-story.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:aadb99a9c1d0ba214e54:0 -->
- [ ] [characters.routes.test.ts](../../projects/middleware/src/modules/characters/characters.routes.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3956cf79cc3d856ab18a:0 -->
- [ ] [characters.routes.ts](../../projects/middleware/src/modules/characters/characters.routes.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7f218a47e71a6c00e241:0 -->
- [ ] [characters.service.ts](../../projects/middleware/src/modules/characters/characters.service.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:58448155d85baaae4c7b:0 -->
- [ ] [characters.test.ts](../../projects/middleware/src/modules/characters/characters.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:126032769700cd71da65:0 -->

</details>

<a id="feature-d8f162c5435938f4f51a"></a>
### AR-OTH · content-review

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/guides-app/src/app/features/global/content-review · 0/4 · 0%</summary>

- [ ] [content-review.html](../../projects/guides-app/src/app/features/global/content-review/content-review.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:653120eaeb3fd0976378:0 -->
- [ ] [content-review.scss](../../projects/guides-app/src/app/features/global/content-review/content-review.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:e9399fec53faf522598a:0 -->
- [ ] [content-review.spec.ts](../../projects/guides-app/src/app/features/global/content-review/content-review.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:9221d8453d73f0e111d0:0 -->
- [ ] [content-review.ts](../../projects/guides-app/src/app/features/global/content-review/content-review.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1b55d03aa4ef53252ea4:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/content-review · 0/7 · 0%</summary>

- [ ] [achievement-category-review.ts](../../projects/middleware/src/modules/content-review/achievement-category-review.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:151e0f7262c8823bbcd7:0 -->
- [ ] [content-review.repository.ts](../../projects/middleware/src/modules/content-review/content-review.repository.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3d942636c55e36d10db3:0 -->
- [ ] [content-review.routes.ts](../../projects/middleware/src/modules/content-review/content-review.routes.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:616ed8c4ada41d0dd8b4:0 -->
- [ ] [content-review.test.ts](../../projects/middleware/src/modules/content-review/content-review.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7776c5a6dc97f89cd0ef:0 -->
- [ ] [event-classification-review.ts](../../projects/middleware/src/modules/content-review/event-classification-review.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:03948ef00653db6141e9:0 -->
- [ ] [objectives.test.ts](../../projects/middleware/src/modules/content-review/objectives.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:ede33acd49de9881029a:0 -->
- [ ] [objectives.ts](../../projects/middleware/src/modules/content-review/objectives.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:4a46fad46bd6799cb86f:0 -->

</details>

<a id="feature-bb9e4e8db71c2ac24118"></a>
### AR-OTH · dashboard

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/common/dashboard · 0/3 · 0%</summary>

- [ ] [dashboard-summary.ts](../../projects/common/dashboard/dashboard-summary.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:8aa26ea89179abf951f9:0 -->
- [ ] [story-dashboard.ts](../../projects/common/dashboard/story-dashboard.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:624d553ad93dafbb7a66:0 -->
- [ ] [story-progress.ts](../../projects/common/dashboard/story-progress.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:9165d18ddd69334887b1:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/global/dashboard/components · 0/14 · 0%</summary>

- [ ] [dashboard-artwork.spec.ts](../../projects/guides-app/src/app/features/global/dashboard/components/dashboard-artwork.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:161c605a8bdef517805a:0 -->
- [ ] [dashboard-artwork.ts](../../projects/guides-app/src/app/features/global/dashboard/components/dashboard-artwork.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:00521f7ef973ff8aa625:0 -->
- [ ] [dashboard-loading.ts](../../projects/guides-app/src/app/features/global/dashboard/components/dashboard-loading.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:10daae8d9008f4e3da02:0 -->
- [ ] [dashboard-progress.ts](../../projects/guides-app/src/app/features/global/dashboard/components/dashboard-progress.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:6ae372dc5c92e838e8c9:0 -->
- [ ] [dashboard-section.css](../../projects/guides-app/src/app/features/global/dashboard/components/dashboard-section.css) · [AR-OTH-010](#task-ar-oth-010) <!-- review:f2534e10271f614bebcb:0 -->
- [ ] [dashboard-section.html](../../projects/guides-app/src/app/features/global/dashboard/components/dashboard-section.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:318d7f8f6fbb4acacf0f:0 -->
- [ ] [dashboard-section.ts](../../projects/guides-app/src/app/features/global/dashboard/components/dashboard-section.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:a146d71bdef963345ed0:0 -->
- [ ] [dashboard-task-group.html](../../projects/guides-app/src/app/features/global/dashboard/components/dashboard-task-group.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:acb7f4f88f3229ad52d1:0 -->
- [ ] [dashboard-task-group.scss](../../projects/guides-app/src/app/features/global/dashboard/components/dashboard-task-group.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3922e1e9847c9fa5de1e:0 -->
- [ ] [dashboard-task-group.ts](../../projects/guides-app/src/app/features/global/dashboard/components/dashboard-task-group.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:9b1ef31a887256f75c2b:0 -->
- [ ] [game-dashboard.html](../../projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:d0f9bd6cc5c180163ab8:0 -->
- [ ] [game-dashboard.scss](../../projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b4cf25512dfeacafed50:0 -->
- [ ] [game-dashboard.spec.ts](../../projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7ce78ff5d5c69a16da4f:0 -->
- [ ] [game-dashboard.ts](../../projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:954be12abe778727f9d9:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/global/dashboard/pages/dashboard · 0/4 · 0%</summary>

- [ ] [dashboard.html](../../projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:eb9ac9f62067ccfbaa80:0 -->
- [ ] [dashboard.scss](../../projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:9153c70f6d26a71faf3b:0 -->
- [ ] [dashboard.spec.ts](../../projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:512136fdf706ddc3f6ad:0 -->
- [ ] [dashboard.ts](../../projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:9c370919621f95c9ad66:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/global/dashboard/state · 0/2 · 0%</summary>

- [ ] [dashboard-data.spec.ts](../../projects/guides-app/src/app/features/global/dashboard/state/dashboard-data.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:eb005f7c84912c2a689e:0 -->
- [ ] [dashboard-data.ts](../../projects/guides-app/src/app/features/global/dashboard/state/dashboard-data.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:61cc174b7f75d004ea96:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/dashboard · 0/2 · 0%</summary>

- [ ] [dashboard.routes.ts](../../projects/middleware/src/modules/dashboard/dashboard.routes.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:c32cdc52768fbe0fac08:0 -->
- [ ] [dashboard.test.ts](../../projects/middleware/src/modules/dashboard/dashboard.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1cc5dc85ce951e8ec5ee:0 -->

</details>

<a id="feature-d59509acc8a8ec353ae7"></a>
### AR-OTH · documents

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/middleware/src/modules/documents · 0/11 · 0%</summary>

- [ ] [achievements.test.ts](../../projects/middleware/src/modules/documents/achievements.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:860d0e76026ccee537de:0 -->
- [ ] [character-document.test.ts](../../projects/middleware/src/modules/documents/character-document.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:5bcc6916912eefc956a4:0 -->
- [ ] [character-document.ts](../../projects/middleware/src/modules/documents/character-document.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7b9118add45c92345cd0:0 -->
- [ ] [entity-id.test.ts](../../projects/middleware/src/modules/documents/entity-id.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:f8428eff7d7175e48e39:0 -->
- [ ] [game-configuration-document.test.ts](../../projects/middleware/src/modules/documents/game-configuration-document.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:38a2bd1811a6020f360b:0 -->
- [ ] [game-configuration-document.ts](../../projects/middleware/src/modules/documents/game-configuration-document.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:68e9ff291f1b8150d86d:0 -->
- [ ] [game-document.test.ts](../../projects/middleware/src/modules/documents/game-document.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:0b51cd31a8376694bfdf:0 -->
- [ ] [game-document.ts](../../projects/middleware/src/modules/documents/game-document.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:f7b7c8267db612da16c8:0 -->
- [ ] [inventory-document.test.ts](../../projects/middleware/src/modules/documents/inventory-document.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b9bc5731f00ab2fbe601:0 -->
- [ ] [inventory-document.ts](../../projects/middleware/src/modules/documents/inventory-document.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1a693993f3d16f77b51e:0 -->
- [ ] [stored-document.types.ts](../../projects/middleware/src/modules/documents/stored-document.types.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:53412063fa3d4b1baef4:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/documents/main-quests · 0/2 · 0%</summary>

- [ ] [main-quest-document.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest-document.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:0270e5932f83827fafbf:0 -->
- [ ] [main-quest.test.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:c234fd433f34ad71350f:0 -->

</details>

<a id="feature-627702d1f1a879c320a8"></a>
### AR-OTH · errors

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/guides-app/src/app/features/global/errors · 0/5 · 0%</summary>

- [ ] [error-page.html](../../projects/guides-app/src/app/features/global/errors/error-page.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:ebcc464dc66335988582:0 -->
- [ ] [error-page.ts](../../projects/guides-app/src/app/features/global/errors/error-page.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:e49c3ac7baee85670fab:0 -->
- [ ] [error-pages.scss](../../projects/guides-app/src/app/features/global/errors/error-pages.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:12d510358d6648b8b867:0 -->
- [ ] [not-found-page.html](../../projects/guides-app/src/app/features/global/errors/not-found-page.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:ddc31c4d8ab3af7b2162:0 -->
- [ ] [not-found-page.ts](../../projects/guides-app/src/app/features/global/errors/not-found-page.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3d8fae2d0b5abb6b212a:0 -->

</details>

<a id="feature-3574b5f465a4ba5d1f4b"></a>
### AR-OTH · farming

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/common/farming · 0/2 · 0%</summary>

- [ ] [farming-config.ts](../../projects/common/farming/farming-config.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:06e02c41c1c9affc268c:0 -->
- [ ] [farming.ts](../../projects/common/farming/farming.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:d4a354dde4434aff3cef:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/farming/components/farming-data-editor · 0/3 · 0%</summary>

- [ ] [farming-data-editor.html](../../projects/guides-app/src/app/features/gacha/farming/components/farming-data-editor/farming-data-editor.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:01a298e2e098eb8364f0:0 -->
- [ ] [farming-data-editor.scss](../../projects/guides-app/src/app/features/gacha/farming/components/farming-data-editor/farming-data-editor.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7e4ca668f857c9b77bde:0 -->
- [ ] [farming-data-editor.ts](../../projects/guides-app/src/app/features/gacha/farming/components/farming-data-editor/farming-data-editor.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b227068917179e1d9816:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/farming/pages/farming · 0/4 · 0%</summary>

- [ ] [farming.html](../../projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:824fd7b8e1f6e3a195f6:0 -->
- [ ] [farming.scss](../../projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:c400e6fb4b6e260517db:0 -->
- [ ] [farming.spec.ts](../../projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:80393b6e7fabee4823bb:0 -->
- [ ] [farming.ts](../../projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:38fb4922680d4e08e90e:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/farming/state · 0/1 · 0%</summary>

- [ ] [farming-preferences.ts](../../projects/guides-app/src/app/features/gacha/farming/state/farming-preferences.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:5ff922e9760f701ccd52:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/farming · 0/1 · 0%</summary>

- [ ] [farming.test.ts](../../projects/middleware/src/modules/farming/farming.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1fdbaf0007fd9581b241:0 -->

</details>

<a id="feature-8197e4297556c8f2a30b"></a>
### AR-OTH · guides-app

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/guides-app/src/app · 0/6 · 0%</summary>

- [ ] [app.config.ts](../../projects/guides-app/src/app/app.config.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1eeb70fea0ac4ea4c17c:0 -->
- [ ] [app.html](../../projects/guides-app/src/app/app.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b74697ba479b86f73a71:0 -->
- [ ] [app.routes.spec.ts](../../projects/guides-app/src/app/app.routes.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:5d518f1c2e91d997b4ae:0 -->
- [ ] [app.routes.ts](../../projects/guides-app/src/app/app.routes.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:0a33b5c682207dec57ab:0 -->
- [ ] [app.scss](../../projects/guides-app/src/app/app.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:55c153e29a521def8b06:0 -->
- [ ] [app.ts](../../projects/guides-app/src/app/app.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:06cb989e79610b804ab6:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/core/auth · 0/6 · 0%</summary>

- [ ] [auth.store.spec.ts](../../projects/guides-app/src/app/core/auth/auth.store.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:fd0791ccb9254d0a2e8c:0 -->
- [ ] [auth.store.ts](../../projects/guides-app/src/app/core/auth/auth.store.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:0c5d98274c7e8d40dfd5:0 -->
- [ ] [editor-review.guard.spec.ts](../../projects/guides-app/src/app/core/auth/editor-review.guard.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:4afc331cccb6a8b9ee58:0 -->
- [ ] [editor-review.guard.ts](../../projects/guides-app/src/app/core/auth/editor-review.guard.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:8580936ba38da3d5404a:0 -->
- [ ] [game-workspace.guard.spec.ts](../../projects/guides-app/src/app/core/auth/game-workspace.guard.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:cb206ec578b33f383c87:0 -->
- [ ] [game-workspace.guard.ts](../../projects/guides-app/src/app/core/auth/game-workspace.guard.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:92a1b133b96bdeb5e72e:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/core/state · 0/8 · 0%</summary>

- [ ] [game-library-account.spec.ts](../../projects/guides-app/src/app/core/state/game-library-account.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:8962e019a0f0748c7dfd:0 -->
- [ ] [game-registry.store.spec.ts](../../projects/guides-app/src/app/core/state/game-registry.store.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:17b6acd155782bb4951a:0 -->
- [ ] [game-switcher-control.spec.ts](../../projects/guides-app/src/app/core/state/game-switcher-control.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3d7f0e3e034f2a425e30:0 -->
- [ ] [game-switcher-control.ts](../../projects/guides-app/src/app/core/state/game-switcher-control.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:8f733e1458e662b54764:0 -->
- [ ] [linked-events.spec.ts](../../projects/guides-app/src/app/core/state/linked-events.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:249911868936a378d66c:0 -->
- [ ] [merge-updates.ts](../../projects/guides-app/src/app/core/state/merge-updates.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:e0f9e537f0b48beac800:0 -->
- [ ] [workspace.store.spec.ts](../../projects/guides-app/src/app/core/state/workspace.store.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:562992b8e2703ea3bd1d:0 -->
- [ ] [workspace.store.ts](../../projects/guides-app/src/app/core/state/workspace.store.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:25215e63bf537028bdd9:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/core/state/services · 0/11 · 0%</summary>

- [ ] [account-progress-client.ts](../../projects/guides-app/src/app/core/state/services/account-progress-client.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:2bba22c0361802917502:0 -->
- [ ] [catalog-client.ts](../../projects/guides-app/src/app/core/state/services/catalog-client.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1a5c2f9e7cd6f08c473b:0 -->
- [ ] [character-edits.ts](../../projects/guides-app/src/app/core/state/services/character-edits.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:e68e9859512d728e0564:0 -->
- [ ] [game-library-merge.spec.ts](../../projects/guides-app/src/app/core/state/services/game-library-merge.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:4aec2e0f78f383bf04c6:0 -->
- [ ] [game-library-merge.ts](../../projects/guides-app/src/app/core/state/services/game-library-merge.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:512c4d780f61908c1c2b:0 -->
- [ ] [guest-progress-storage-migration.spec.ts](../../projects/guides-app/src/app/core/state/services/guest-progress-storage-migration.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:81da861b057fd4a9a5b7:0 -->
- [ ] [guest-progress-storage.spec.ts](../../projects/guides-app/src/app/core/state/services/guest-progress-storage.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:fedf0ca6fc6b56deae8a:0 -->
- [ ] [guest-progress-storage.ts](../../projects/guides-app/src/app/core/state/services/guest-progress-storage.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:16a15991336ac1326290:0 -->
- [ ] [inventory-edits.ts](../../projects/guides-app/src/app/core/state/services/inventory-edits.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:6dc0d7518bff59f642c5:0 -->
- [ ] [team-edits.ts](../../projects/guides-app/src/app/core/state/services/team-edits.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b99d01b675efe1c3237e:0 -->
- [ ] [workspace-api.ts](../../projects/guides-app/src/app/core/state/services/workspace-api.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:16a0b37d64580febdbd5:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/core/theme · 0/2 · 0%</summary>

- [ ] [theme.service.spec.ts](../../projects/guides-app/src/app/core/theme/theme.service.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:6cb212d48841fc6e58ac:0 -->
- [ ] [theme.service.ts](../../projects/guides-app/src/app/core/theme/theme.service.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:c463d255e71618711df0:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/games/registry · 0/1 · 0%</summary>

- [ ] [game-themes.ts](../../projects/guides-app/src/app/games/registry/game-themes.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:186ab604b7369e942dfc:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/layouts/main-layout/components/sidebar · 0/4 · 0%</summary>

- [ ] [workspace-sidebar.html](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:8b97909fcae5a382c907:0 -->
- [ ] [workspace-sidebar.scss](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1d84db685a71666806c2:0 -->
- [ ] [workspace-sidebar.spec.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:d2a2748413a630b977ee:0 -->
- [ ] [workspace-sidebar.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:f6eca8bb601d726d2b00:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/layouts/main-layout · 0/4 · 0%</summary>

- [ ] [event-schedule-editor.spec.ts](../../projects/guides-app/src/app/layouts/main-layout/event-schedule-editor.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b506b06c5ce36546ed8f:0 -->
- [ ] [workspace.html](../../projects/guides-app/src/app/layouts/main-layout/workspace.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:81ab7b77ce975d176c94:0 -->
- [ ] [workspace.scss](../../projects/guides-app/src/app/layouts/main-layout/workspace.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:d4708b797c2bf35af87c:0 -->
- [ ] [workspace.ts](../../projects/guides-app/src/app/layouts/main-layout/workspace.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:f907b9a7a032ab94fa1c:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/models/types · 0/2 · 0%</summary>

- [ ] [index.ts](../../projects/guides-app/src/app/models/types/index.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1d2beee0216cafaa5d1a:0 -->
- [ ] [theme.type.ts](../../projects/guides-app/src/app/models/types/theme.type.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:58b5a5848e334199d5e0:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/routes · 0/3 · 0%</summary>

- [ ] [features.ts](../../projects/guides-app/src/app/routes/features.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:ae3d1212a7f9c25dfd2f:0 -->
- [ ] [global.ts](../../projects/guides-app/src/app/routes/global.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:4cfaeaa00004bc3b6c3e:0 -->
- [ ] [index.ts](../../projects/guides-app/src/app/routes/index.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:54455d2b7bd69a15bc7f:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/shared/components/back-to-top · 0/2 · 0%</summary>

- [ ] [back-to-top.scss](../../projects/guides-app/src/app/shared/components/back-to-top/back-to-top.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3339f5ff60fe16df718b:0 -->
- [ ] [back-to-top.ts](../../projects/guides-app/src/app/shared/components/back-to-top/back-to-top.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:8457bce3a1861ed5c400:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/shared/components/game-switcher · 0/4 · 0%</summary>

- [ ] [game-switcher.html](../../projects/guides-app/src/app/shared/components/game-switcher/game-switcher.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7a05afbbe1f5d7a03a91:0 -->
- [ ] [game-switcher.scss](../../projects/guides-app/src/app/shared/components/game-switcher/game-switcher.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:069a3391978d569f5fc0:0 -->
- [ ] [game-switcher.spec.ts](../../projects/guides-app/src/app/shared/components/game-switcher/game-switcher.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:216b14c37641f491af76:0 -->
- [ ] [game-switcher.ts](../../projects/guides-app/src/app/shared/components/game-switcher/game-switcher.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:d2f3436cbe00f5672a25:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/shared/components/image-selector · 0/15 · 0%</summary>

- [ ] [image-library-card.scss](../../projects/guides-app/src/app/shared/components/image-selector/image-library-card.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b23a25f89c10bb8df011:0 -->
- [ ] [image-library-preview.scss](../../projects/guides-app/src/app/shared/components/image-selector/image-library-preview.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:48a75e03b486818ebfb0:0 -->
- [ ] [image-library.scss](../../projects/guides-app/src/app/shared/components/image-selector/image-library.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:fb6fa7c6fe792c4b4946:0 -->
- [ ] [image-library.service.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-library.service.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:d6322004c28b9061a01b:0 -->
- [ ] [image-library.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-library.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:635e4e026a839dd6d4fe:0 -->
- [ ] [image-selector.forms.spec.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.forms.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:f4520f0ced794978b777:0 -->
- [ ] [image-selector.html](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:636a350c50d2c4eedbe6:0 -->
- [ ] [image-selector.models.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:eb9a74caab00d3609730:0 -->
- [ ] [image-selector.presets.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:5f7aa093436283e28109:0 -->
- [ ] [image-selector.scss](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:fda5278d1a558a38af4f:0 -->
- [ ] [image-selector.spec.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1192bc12a45dde653c65:0 -->
- [ ] [image-selector.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7b3e5b90ff2636ab8e9d:0 -->
- [ ] [image-selector.validation.spec.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.validation.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:784114a764539eb85c75:0 -->
- [ ] [image-selector.validation.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.validation.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:c335afcbb5e3938f9d1d:0 -->
- [ ] [image-upload-scope.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-upload-scope.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:8e8943a03b832f9011e1:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/shared/components/select · 0/5 · 0%</summary>

- [ ] [select.html](../../projects/guides-app/src/app/shared/components/select/select.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:cf6c6302629d06941bb0:0 -->
- [ ] [select.models.ts](../../projects/guides-app/src/app/shared/components/select/select.models.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:65779972eaf6fffb865e:0 -->
- [ ] [select.scss](../../projects/guides-app/src/app/shared/components/select/select.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3e8b8f0710578383fddc:0 -->
- [ ] [select.spec.ts](../../projects/guides-app/src/app/shared/components/select/select.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:53be15286af09a3df1e8:0 -->
- [ ] [select.ts](../../projects/guides-app/src/app/shared/components/select/select.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:aaab9f9074191123e29d:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/shared/directives/checkbox · 0/2 · 0%</summary>

- [ ] [checkbox.spec.ts](../../projects/guides-app/src/app/shared/directives/checkbox/checkbox.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b34319cef9dcbaeeb7b4:0 -->
- [ ] [checkbox.ts](../../projects/guides-app/src/app/shared/directives/checkbox/checkbox.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:501a610c2e7b989d8f07:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/shared/directives/dialog-focus · 0/1 · 0%</summary>

- [ ] [dialog-focus.ts](../../projects/guides-app/src/app/shared/directives/dialog-focus/dialog-focus.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:2658dae17e0610a056cb:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/shared/directives/select · 0/1 · 0%</summary>

- [ ] [select.ts](../../projects/guides-app/src/app/shared/directives/select/select.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b92a7844a83a99a8df44:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/shared/pipes/markdown · 0/2 · 0%</summary>

- [ ] [markdown.spec.ts](../../projects/guides-app/src/app/shared/pipes/markdown/markdown.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1ea839c763415cbc9095:0 -->
- [ ] [markdown.ts](../../projects/guides-app/src/app/shared/pipes/markdown/markdown.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3d8dda8afd9309d65e2f:0 -->

</details>

<a id="feature-1a32dda86083c19923ce"></a>
### AR-OTH · health

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/middleware/src/modules/health · 0/1 · 0%</summary>

- [ ] [health.routes.ts](../../projects/middleware/src/modules/health/health.routes.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:d32f9cfd476265abf065:0 -->

</details>

<a id="feature-92ea0d90b5bc9a87a839"></a>
### AR-OTH · images

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/common/images · 0/2 · 0%</summary>

- [ ] [game-images.ts](../../projects/common/images/game-images.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:5959545d21597b11131f:0 -->
- [ ] [image-categories.ts](../../projects/common/images/image-categories.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:70b2496ff726ef3c3e6f:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/images · 0/8 · 0%</summary>

- [ ] [image-category-migration.test.ts](../../projects/middleware/src/modules/images/image-category-migration.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:24e1f9019a286e560c4f:0 -->
- [ ] [image-category-migration.ts](../../projects/middleware/src/modules/images/image-category-migration.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7dba80d205775a4e1350:0 -->
- [ ] [images.controller.ts](../../projects/middleware/src/modules/images/images.controller.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:112d273ced81bb3dae84:0 -->
- [ ] [images.repository.test.ts](../../projects/middleware/src/modules/images/images.repository.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7f0b55a8933f5c49501b:0 -->
- [ ] [images.repository.ts](../../projects/middleware/src/modules/images/images.repository.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7f56c11e7fb4905cf8cc:0 -->
- [ ] [images.routes.ts](../../projects/middleware/src/modules/images/images.routes.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:fb6cc76a2bf2b85751c9:0 -->
- [ ] [images.schema.ts](../../projects/middleware/src/modules/images/images.schema.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:bbb12171aab4a42e867c:0 -->
- [ ] [images.service.ts](../../projects/middleware/src/modules/images/images.service.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:710d70221ea57da0847f:0 -->

</details>

<a id="feature-6b5de25e161c9e734917"></a>
### AR-OTH · inventory

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/common/inventory · 0/3 · 0%</summary>

- [ ] [inventory-config.ts](../../projects/common/inventory/inventory-config.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:04fe3e06fa903cff4ded:0 -->
- [ ] [inventory-crafting.ts](../../projects/common/inventory/inventory-crafting.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:d59f12efcdd74815f623:0 -->
- [ ] [inventory-requirements.ts](../../projects/common/inventory/inventory-requirements.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:e2a10c9ac138e265787b:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/inventory/components · 0/4 · 0%</summary>

- [ ] [inventory-rules-editor.html](../../projects/guides-app/src/app/features/gacha/inventory/components/inventory-rules-editor.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:18d526d0a4eda9fe008f:0 -->
- [ ] [inventory-rules-editor.scss](../../projects/guides-app/src/app/features/gacha/inventory/components/inventory-rules-editor.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:a1a795fbe924114f2c47:0 -->
- [ ] [inventory-rules-editor.spec.ts](../../projects/guides-app/src/app/features/gacha/inventory/components/inventory-rules-editor.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:9113333aef225607f78f:0 -->
- [ ] [inventory-rules-editor.ts](../../projects/guides-app/src/app/features/gacha/inventory/components/inventory-rules-editor.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:924fbb7174407431a1de:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/inventory/models · 0/3 · 0%</summary>

- [ ] [inventory-counts.spec.ts](../../projects/guides-app/src/app/features/gacha/inventory/models/inventory-counts.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:0beb8586f72845c68f5a:0 -->
- [ ] [inventory-counts.ts](../../projects/guides-app/src/app/features/gacha/inventory/models/inventory-counts.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:0697c01afc8afa5aaa63:0 -->
- [ ] [inventory-model.ts](../../projects/guides-app/src/app/features/gacha/inventory/models/inventory-model.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:d905e4904a7686999ec8:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/inventory/pages/inventory · 0/7 · 0%</summary>

- [ ] [inventory-cards.scss](../../projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory-cards.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:01d1f6ffc2fa939baec5:0 -->
- [ ] [inventory-header.scss](../../projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory-header.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:78d15e6f6c1480a2db57:0 -->
- [ ] [inventory-materials.scss](../../projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory-materials.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b16db38a2375e9f71976:0 -->
- [ ] [inventory.html](../../projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:549c76d69f817faeffa2:0 -->
- [ ] [inventory.scss](../../projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:c3f5f359bd85e131e743:0 -->
- [ ] [inventory.spec.ts](../../projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:4a258f1953d6ca9cee8d:0 -->
- [ ] [inventory.ts](../../projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:19ab5703d6377273c9bc:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/inventory/state · 0/1 · 0%</summary>

- [ ] [inventory.store.spec.ts](../../projects/guides-app/src/app/features/gacha/inventory/state/inventory.store.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:169ad91cffb318f19490:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/inventory · 0/4 · 0%</summary>

- [ ] [inventory-management.test.ts](../../projects/middleware/src/modules/inventory/inventory-management.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:06f34cfe39a7cb48ae14:0 -->
- [ ] [inventory.routes.ts](../../projects/middleware/src/modules/inventory/inventory.routes.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:c262d2fe2197341fdc9a:0 -->
- [ ] [inventory.service.ts](../../projects/middleware/src/modules/inventory/inventory.service.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:726cdb498bb01a6c962c:0 -->
- [ ] [inventory.test.ts](../../projects/middleware/src/modules/inventory/inventory.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:9bb9ebe12e4de5c81a2d:0 -->

</details>

<a id="feature-3e386361eaa45e973b05"></a>
### AR-OTH · middleware

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/middleware/e2e · 0/3 · 0%</summary>

- [ ] [auth0-config.ts](../../projects/middleware/e2e/auth0-config.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:314d4af3807c327ea34a:0 -->
- [ ] [stack-smoke.ts](../../projects/middleware/e2e/stack-smoke.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:432e03a91381d882a405:0 -->
- [ ] [tsconfig.json](../../projects/middleware/e2e/tsconfig.json) · [AR-OTH-010](#task-ar-oth-010) <!-- review:7453d0df1a9af52284df:0 -->

</details>

<details>
<summary>projects/middleware · 0/3 · 0%</summary>

- [ ] [README.md](../../projects/middleware/README.md) · [AR-OTH-010](#task-ar-oth-010) <!-- review:0877f2ad4f8bbac0bcf2:0 -->
- [ ] [tsconfig.json](../../projects/middleware/tsconfig.json) · [AR-OTH-010](#task-ar-oth-010) <!-- review:c3928c651b55d031a3db:0 -->
- [ ] [tsconfig.lint.json](../../projects/middleware/tsconfig.lint.json) · [AR-OTH-010](#task-ar-oth-010) <!-- review:37dbd55178269be52662:0 -->

</details>

<details>
<summary>projects/middleware/scripts/audits · 0/1 · 0%</summary>

- [ ] [story-link-sources.ts](../../projects/middleware/scripts/audits/story-link-sources.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:8036b567b2efb2d13209:0 -->

</details>

<details>
<summary>projects/middleware/scripts · 0/5 · 0%</summary>

- [ ] [database.mjs](../../projects/middleware/scripts/database.mjs) · [AR-OTH-010](#task-ar-oth-010) <!-- review:16bce120efd3de32c406:0 -->
- [ ] [migrate.ts](../../projects/middleware/scripts/migrate.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:2d3dddbec503fecc9487:0 -->
- [ ] [stack-smoke.mjs](../../projects/middleware/scripts/stack-smoke.mjs) · [AR-OTH-010](#task-ar-oth-010) <!-- review:492385db70a743312f19:0 -->
- [ ] [start.mjs](../../projects/middleware/scripts/start.mjs) · [AR-OTH-010](#task-ar-oth-010) <!-- review:564151673e47ee59a41a:0 -->
- [ ] [test.mjs](../../projects/middleware/scripts/test.mjs) · [AR-OTH-010](#task-ar-oth-010) <!-- review:a5b82247235642fb01b2:0 -->

</details>

<details>
<summary>projects/middleware/scripts/migrations · 0/5 · 0%</summary>

- [ ] [character-story-migration.ts](../../projects/middleware/scripts/migrations/character-story-migration.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:a4b29e5f73b5312db514:0 -->
- [ ] [entity-ids.ts](../../projects/middleware/scripts/migrations/entity-ids.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:8571faa41f5da762e86e:0 -->
- [ ] [event-schedule-audit.ts](../../projects/middleware/scripts/migrations/event-schedule-audit.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:82eb213aff593beaf55e:0 -->
- [ ] [image-category-migration.ts](../../projects/middleware/scripts/migrations/image-category-migration.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:5ee40f60aa850d7f53b8:0 -->
- [ ] [main-quest-migration.ts](../../projects/middleware/scripts/migrations/main-quest-migration.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1a4efbbf4686ba970de9:0 -->

</details>

<details>
<summary>projects/middleware/src/app · 0/4 · 0%</summary>

- [ ] [app.ts](../../projects/middleware/src/app/app.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:77d7b402d162ecb1c796:0 -->
- [ ] [app.types.ts](../../projects/middleware/src/app/app.types.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:ab3a3546a8bcff917a71:0 -->
- [ ] [routes.ts](../../projects/middleware/src/app/routes.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:6e0ce0b32262b028a57f:0 -->
- [ ] [server.ts](../../projects/middleware/src/app/server.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:fdcc7a6abf33ada8650d:0 -->

</details>

<details>
<summary>projects/middleware/src/config · 0/2 · 0%</summary>

- [ ] [cors.ts](../../projects/middleware/src/config/cors.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:e23613c560e6ab5d4b8f:0 -->
- [ ] [environment.ts](../../projects/middleware/src/config/environment.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:99a3954b50c3d71a485c:0 -->

</details>

<details>
<summary>projects/middleware/src/core/auth · 0/3 · 0%</summary>

- [ ] [auth.middleware.ts](../../projects/middleware/src/core/auth/auth.middleware.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:0134036de0691299f680:0 -->
- [ ] [auth.service.ts](../../projects/middleware/src/core/auth/auth.service.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:8eeee4bde92abc817efa:0 -->
- [ ] [auth.types.ts](../../projects/middleware/src/core/auth/auth.types.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:fd2bf3d753c8319e3744:0 -->

</details>

<details>
<summary>projects/middleware/src/core/auth/providers · 0/2 · 0%</summary>

- [ ] [auth0.provider.test.ts](../../projects/middleware/src/core/auth/providers/auth0.provider.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:5a65204888ae47ed9bfa:0 -->
- [ ] [auth0.provider.ts](../../projects/middleware/src/core/auth/providers/auth0.provider.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b4d3ca1f8aa63a44adc4:0 -->

</details>

<details>
<summary>projects/middleware/src/core/database · 0/1 · 0%</summary>

- [ ] [connection.ts](../../projects/middleware/src/core/database/connection.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:4facc9120bb7e0774bd5:0 -->

</details>

<details>
<summary>projects/middleware/src/core/errors · 0/2 · 0%</summary>

- [ ] [app-error.ts](../../projects/middleware/src/core/errors/app-error.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:bf5f64ca46ddffff5574:0 -->
- [ ] [error-handler.ts](../../projects/middleware/src/core/errors/error-handler.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:04cee9629fc8d9d33c24:0 -->

</details>

<details>
<summary>projects/middleware/src/core/http · 0/3 · 0%</summary>

- [ ] [rate-limit.ts](../../projects/middleware/src/core/http/rate-limit.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:cc1e7b647da9d1583b0e:0 -->
- [ ] [request-body.ts](../../projects/middleware/src/core/http/request-body.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:0a53a50ff088f6f3fcc6:0 -->
- [ ] [response.ts](../../projects/middleware/src/core/http/response.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:acfc415c34a48b9f41e9:0 -->

</details>

<details>
<summary>projects/middleware/src/tests/helpers · 0/1 · 0%</summary>

- [ ] [test-support.ts](../../projects/middleware/src/tests/helpers/test-support.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:f2f4fe1b6ffbe47baf96:0 -->

</details>

<details>
<summary>projects/middleware/src/tests/integration · 0/3 · 0%</summary>

- [ ] [auth.integration.test.ts](../../projects/middleware/src/tests/integration/auth.integration.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:97a500ae3c1ae611bd01:0 -->
- [ ] [games.integration.test.ts](../../projects/middleware/src/tests/integration/games.integration.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:1ccac888032a039f67f2:0 -->
- [ ] [images.integration.test.ts](../../projects/middleware/src/tests/integration/images.integration.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:dd1522e8265b57c7d6a4:0 -->

</details>

<a id="feature-5f68f52f1cc273c40a87"></a>
### AR-OTH · player

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/common/player · 0/3 · 0%</summary>

- [ ] [player-progress.ts](../../projects/common/player/player-progress.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b3fcf043876cc507c528:0 -->
- [ ] [progress-activity.ts](../../projects/common/player/progress-activity.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:56793b175357b0de9f88:0 -->
- [ ] [teams.ts](../../projects/common/player/teams.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:72848025fc9a63ae97bb:0 -->

</details>

<a id="feature-963891a56404d678fab7"></a>
### AR-OTH · progress

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/middleware/src/modules/progress · 0/6 · 0%</summary>

- [ ] [character-progress-document.ts](../../projects/middleware/src/modules/progress/character-progress-document.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3cc1abeae05a8f72c79b:0 -->
- [ ] [progress.controller.ts](../../projects/middleware/src/modules/progress/progress.controller.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:01c23bce4ce6e935f9aa:0 -->
- [ ] [progress.repository.ts](../../projects/middleware/src/modules/progress/progress.repository.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:2730160a32926672535b:0 -->
- [ ] [progress.routes.ts](../../projects/middleware/src/modules/progress/progress.routes.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:9d60313c62ee1188406a:0 -->
- [ ] [progress.service.test.ts](../../projects/middleware/src/modules/progress/progress.service.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b49c8cd0a1a8ee789610:0 -->
- [ ] [progress.service.ts](../../projects/middleware/src/modules/progress/progress.service.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:5123eee413efe0814b20:0 -->

</details>

<a id="feature-2848f418f75d5b44774c"></a>
### AR-OTH · progression

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/guides-app/src/app/features/gacha/progression/pages/progression · 0/3 · 0%</summary>

- [ ] [progression.html](../../projects/guides-app/src/app/features/gacha/progression/pages/progression/progression.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:88c1dfcade549ae674f7:0 -->
- [ ] [progression.spec.ts](../../projects/guides-app/src/app/features/gacha/progression/pages/progression/progression.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:4829d05c53a1c08c1b84:0 -->
- [ ] [progression.ts](../../projects/guides-app/src/app/features/gacha/progression/pages/progression/progression.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:2cc7641eb061c059f0bc:0 -->

</details>

<a id="feature-935825dbba75db8e81ff"></a>
### AR-OTH · settings

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/guides-app/src/app/features/global/settings/pages/settings · 0/3 · 0%</summary>

- [ ] [settings.html](../../projects/guides-app/src/app/features/global/settings/pages/settings/settings.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:9b70cf19bfa2dd58289d:0 -->
- [ ] [settings.spec.ts](../../projects/guides-app/src/app/features/global/settings/pages/settings/settings.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:dd24564dc5f0a4875d64:0 -->
- [ ] [settings.ts](../../projects/guides-app/src/app/features/global/settings/pages/settings/settings.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:da50b8d772d6c81bbaa4:0 -->

</details>

<a id="feature-494f8c925851537ffe9a"></a>
### AR-OTH · shared

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/guides-app/src/app/features/gacha/shared/components/material-tile · 0/3 · 0%</summary>

- [ ] [farming-material.html](../../projects/guides-app/src/app/features/gacha/shared/components/material-tile/farming-material.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:b8b25ebecfcde2385aeb:0 -->
- [ ] [farming-material.scss](../../projects/guides-app/src/app/features/gacha/shared/components/material-tile/farming-material.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:05d6f466d619009b6731:0 -->
- [ ] [farming-material.ts](../../projects/guides-app/src/app/features/gacha/shared/components/material-tile/farming-material.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:87319bf8890465ae53b1:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/shared/components/patch-badge · 0/1 · 0%</summary>

- [ ] [patch-badge.ts](../../projects/guides-app/src/app/features/gacha/shared/components/patch-badge/patch-badge.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3a0a011ec8507fcf804a:0 -->

</details>

<a id="feature-e854a569a5cda15aca67"></a>
### AR-OTH · teams

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/guides-app/src/app/features/gacha/teams/pages/teams · 0/4 · 0%</summary>

- [ ] [teams.html](../../projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.html) · [AR-OTH-010](#task-ar-oth-010) <!-- review:2ad767acf6c1bfc60b60:0 -->
- [ ] [teams.scss](../../projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.scss) · [AR-OTH-010](#task-ar-oth-010) <!-- review:bc624fb5119bf4144722:0 -->
- [ ] [teams.spec.ts](../../projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.spec.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:f70e4e0e75bdf3f4403c:0 -->
- [ ] [teams.ts](../../projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:c74cc87c49470e024e99:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/teams · 0/2 · 0%</summary>

- [ ] [teams.service.ts](../../projects/middleware/src/modules/teams/teams.service.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:413897d02830a8e03f9b:0 -->
- [ ] [teams.test.ts](../../projects/middleware/src/modules/teams/teams.test.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:208bd7e5ae2c506ec3b8:0 -->

</details>

<a id="feature-b1463aa6227bc90fad35"></a>
### AR-OTH · testing

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/common/testing · 0/3 · 0%</summary>

- [ ] [achievement-fixture.ts](../../projects/common/testing/achievement-fixture.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:9b6eaef2690d308332ea:0 -->
- [ ] [event-fixture.ts](../../projects/common/testing/event-fixture.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:3d0708aac9202366c80c:0 -->
- [ ] [story-checklist-fixture.ts](../../projects/common/testing/story-checklist-fixture.ts) · [AR-OTH-010](#task-ar-oth-010) <!-- review:d3425899463b1b0283b9:0 -->

</details>

<a id="feature-7fd07da80f457f310688"></a>
### AR-OTH · tsconfig.common.json

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/common · 0/1 · 0%</summary>

- [ ] [tsconfig.common.json](../../projects/common/tsconfig.common.json) · [AR-OTH-010](#task-ar-oth-010) <!-- review:a1ca97b4c8c427cb99dc:0 -->

</details>

<a id="feature-e871003dd807a875a9ac"></a>
### AR-OTH · tsconfig.lint.json

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/common · 0/1 · 0%</summary>

- [ ] [tsconfig.lint.json](../../projects/common/tsconfig.lint.json) · [AR-OTH-010](#task-ar-oth-010) <!-- review:5c281b9580ff1e0dcef2:0 -->

</details>

<a id="feature-d36d0cf261ed50617587"></a>
### AR-OPS · .github

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>.github · 0/2 · 0%</summary>

- [ ] [dependabot.yml](../../.github/dependabot.yml) · [AR-OPS-001](#task-ar-ops-001) <!-- review:ac3871086216eae952bf:0 -->
- [ ] [pull_request_template.md](../../.github/pull_request_template.md) · [AR-OPS-001](#task-ar-ops-001) <!-- review:05b1f16f56be8df483c8:0 -->

</details>

<details>
<summary>.github/rulesets · 0/1 · 0%</summary>

- [ ] [protected-branches.json](../../.github/rulesets/protected-branches.json) · [AR-OPS-001](#task-ar-ops-001) <!-- review:8c0041f15cb4ad13e758:0 -->

</details>

<details>
<summary>.github/workflows · 0/4 · 0%</summary>

- [ ] [auto-merge.yml](../../.github/workflows/auto-merge.yml) · [AR-OPS-001](#task-ar-ops-001) <!-- review:5d03015861556effdf0f:0 -->
- [ ] [browser-integration.yml](../../.github/workflows/browser-integration.yml) · [AR-OPS-001](#task-ar-ops-001) <!-- review:5d62f5721b0a95473fc5:0 -->
- [ ] [ci.yml](../../.github/workflows/ci.yml) · [AR-OPS-001](#task-ar-ops-001) <!-- review:3b3fce476bc860b69a6b:0 -->
- [ ] [dependency-audit.yml](../../.github/workflows/dependency-audit.yml) · [AR-OPS-001](#task-ar-ops-001) <!-- review:24e180c91f4b4f590052:0 -->

</details>

<a id="feature-5896b46a8d7c95f640f3"></a>
### AR-OPS · .vscode

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>.vscode · 0/4 · 0%</summary>

- [ ] [extensions.json](../../.vscode/extensions.json) · [AR-OPS-002](#task-ar-ops-002) <!-- review:1bd2fe064b9d45848a71:0 -->
- [ ] [launch.json](../../.vscode/launch.json) · [AR-OPS-002](#task-ar-ops-002) <!-- review:fcae6ddb0932b190fbe7:0 -->
- [ ] [mcp.json](../../.vscode/mcp.json) · [AR-OPS-002](#task-ar-ops-002) <!-- review:8a9c916f27253b0780e0:0 -->
- [ ] [tasks.json](../../.vscode/tasks.json) · [AR-OPS-002](#task-ar-ops-002) <!-- review:bc0681286298ff1b18a0:0 -->

</details>

<a id="feature-9b556399c04e61ff6b71"></a>
### AR-OPS · docs

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>docs · 0/2 · 0%</summary>

- [ ] [dependency-upgrade-2026-12-10.md](../../docs/dependency-upgrade-2026-12-10.md) · [AR-OPS-003](#task-ar-ops-003) <!-- review:141f15000851a36717c4:0 -->
- [ ] [README.md](../../docs/README.md) · [AR-OPS-003](#task-ar-ops-003) <!-- review:9831afd2da449f91afc9:0 -->

</details>

<details>
<summary>docs/operations · 0/1 · 0%</summary>

- [ ] [release-policy.md](../../docs/operations/release-policy.md) · [AR-OPS-003](#task-ar-ops-003) <!-- review:590279816cc4b8594b5c:0 -->

</details>

<a id="feature-07df42aa357f34bcbb5c"></a>
### AR-OPS · guides-app

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/guides-app · 0/4 · 0%</summary>

- [ ] [proxy.conf.cjs](../../projects/guides-app/proxy.conf.cjs) · [AR-OPS-002](#task-ar-ops-002) <!-- review:596d4e03be255e90fd34:0 -->
- [ ] [tsconfig.app.json](../../projects/guides-app/tsconfig.app.json) · [AR-OPS-002](#task-ar-ops-002) <!-- review:19fb27e8018ed2768488:0 -->
- [ ] [tsconfig.lint.json](../../projects/guides-app/tsconfig.lint.json) · [AR-OPS-002](#task-ar-ops-002) <!-- review:798f1597350721d78850:0 -->
- [ ] [tsconfig.spec.json](../../projects/guides-app/tsconfig.spec.json) · [AR-OPS-002](#task-ar-ops-002) <!-- review:bef3ae2da6e6c5942491:0 -->

</details>

<details>
<summary>projects/guides-app/public · 0/1 · 0%</summary>

- [ ] [favicon.svg](../../projects/guides-app/public/favicon.svg) · [AR-OPS-002](#task-ar-ops-002) <!-- review:b91bb25223f32707b9cf:0 -->

</details>

<details>
<summary>projects/guides-app/public/source-icons · 0/4 · 0%</summary>

- [ ] [fextralife.svg](../../projects/guides-app/public/source-icons/fextralife.svg) · [AR-OPS-002](#task-ar-ops-002) <!-- review:8810c5f0ebf2a960142a:0 -->
- [ ] [game8.webp](../../projects/guides-app/public/source-icons/game8.webp) · [AR-OPS-002](#task-ar-ops-002) <!-- review:553a67ac313e1811f59f:0 -->
- [ ] [hoyolab.webp](../../projects/guides-app/public/source-icons/hoyolab.webp) · [AR-OPS-002](#task-ar-ops-002) <!-- review:abbf1614260641e51ec3:0 -->
- [ ] [neoseeker.svg](../../projects/guides-app/public/source-icons/neoseeker.svg) · [AR-OPS-002](#task-ar-ops-002) <!-- review:8b34081bdc2dbe6e0595:0 -->

</details>

<details>
<summary>projects/guides-app/src · 0/2 · 0%</summary>

- [ ] [index.html](../../projects/guides-app/src/index.html) · [AR-OPS-002](#task-ar-ops-002) <!-- review:f6ed775f1dbffbffee05:0 -->
- [ ] [main.ts](../../projects/guides-app/src/main.ts) · [AR-OPS-002](#task-ar-ops-002) <!-- review:9d21e168594f7283ec7c:0 -->

</details>

<details>
<summary>projects/guides-app/src/styles · 0/5 · 0%</summary>

- [ ] [_form-controls.scss](../../projects/guides-app/src/styles/_form-controls.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:3944550a324867ebac66:0 -->
- [ ] [_story-layout.scss](../../projects/guides-app/src/styles/_story-layout.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:baf14bacfe54ca702198:0 -->
- [ ] [_story-reading.scss](../../projects/guides-app/src/styles/_story-reading.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:3c9d93a17996c6cbd4e9:0 -->
- [ ] [_workspace.scss](../../projects/guides-app/src/styles/_workspace.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:b05963bd8040c9b77cc7:0 -->
- [ ] [styles.scss](../../projects/guides-app/src/styles/styles.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:ac4317b1d80f72c07f11:0 -->

</details>

<details>
<summary>projects/guides-app/src/styles/components · 0/4 · 0%</summary>

- [ ] [_checkbox.scss](../../projects/guides-app/src/styles/components/_checkbox.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:ced928b4a3094409e815:0 -->
- [ ] [_dropdown-control.scss](../../projects/guides-app/src/styles/components/_dropdown-control.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:8e1b7894a52004d31260:0 -->
- [ ] [_dropdown.scss](../../projects/guides-app/src/styles/components/_dropdown.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:9d0d7885f817f70663e1:0 -->
- [ ] [_select.scss](../../projects/guides-app/src/styles/components/_select.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:04a4054aecabed3e7334:0 -->

</details>

<details>
<summary>projects/guides-app/src/styles/themes · 0/6 · 0%</summary>

- [ ] [_dark-theme.scss](../../projects/guides-app/src/styles/themes/_dark-theme.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:078b5d16c5966d9df914:0 -->
- [ ] [_game-themes.scss](../../projects/guides-app/src/styles/themes/_game-themes.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:2808c31b7a7c8ddd4ef6:0 -->
- [ ] [_light-theme.scss](../../projects/guides-app/src/styles/themes/_light-theme.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:6386ec1307809caa6dd2:0 -->
- [ ] [_story-topics.scss](../../projects/guides-app/src/styles/themes/_story-topics.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:1c87d8f2b0960e169694:0 -->
- [ ] [_theme-mixin.scss](../../projects/guides-app/src/styles/themes/_theme-mixin.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:1ed10b7e1c309df673aa:0 -->
- [ ] [_variables.scss](../../projects/guides-app/src/styles/themes/_variables.scss) · [AR-OPS-002](#task-ar-ops-002) <!-- review:4fa1accbdea0a3349542:0 -->

</details>

<a id="feature-e97e92e6d975159b6bf1"></a>
### AR-OPS · lib

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>projects/lib · 0/2 · 0%</summary>

- [ ] [tsconfig.lib.json](../../projects/lib/tsconfig.lib.json) · [AR-OPS-002](#task-ar-ops-002) <!-- review:577444163549badf0f7c:0 -->
- [ ] [tsconfig.lint.json](../../projects/lib/tsconfig.lint.json) · [AR-OPS-002](#task-ar-ops-002) <!-- review:64c0aa7732dd508a8e64:0 -->

</details>

<a id="feature-365412353bb607c3c4bb"></a>
### AR-OPS · Root

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>. · 0/11 · 0%</summary>

- [ ] [.dockerignore](../../.dockerignore) · [AR-OPS-002](#task-ar-ops-002) <!-- review:d0d2f225970fe2f30bfb:0 -->
- [ ] [.editorconfig](../../.editorconfig) · [AR-OPS-002](#task-ar-ops-002) <!-- review:222cc2be7c396d7d3177:0 -->
- [ ] [.gitignore](../../.gitignore) · [AR-OPS-002](#task-ar-ops-002) <!-- review:dfaa9a79675e5b61b488:0 -->
- [ ] [.node-version](../../.node-version) · [AR-OPS-002](#task-ar-ops-002) <!-- review:e238271f4c6a9a50f9fd:0 -->
- [ ] [angular.json](../../angular.json) · [AR-OPS-002](#task-ar-ops-002) <!-- review:94a50855c55deb4559ca:0 -->
- [ ] [CHANGELOG.md](../../CHANGELOG.md) · [AR-OPS-009](#task-ar-ops-009) <!-- review:1e3826652d9618877a5d:0 -->
- [ ] [eslint.config.js](../../eslint.config.js) · [AR-OPS-002](#task-ar-ops-002) <!-- review:7be022d2d4bf4e40bb0c:0 -->
- [ ] [package-lock.json](../../package-lock.json) · [AR-OPS-002](#task-ar-ops-002) <!-- review:9800197f9a9a92c0cdbc:0 -->
- [ ] [package.json](../../package.json) · [AR-OPS-002](#task-ar-ops-002) <!-- review:7a830b33d09caeafba6e:0 -->
- [ ] [README.md](../../README.md) · [AR-OPS-003](#task-ar-ops-003) <!-- review:42c59af8a4bae559bc5a:0 -->
- [ ] [tsconfig.json](../../tsconfig.json) · [AR-OPS-002](#task-ar-ops-002) <!-- review:c0e1eb25ebbad10b473b:0 -->

</details>

<a id="feature-d69aa87558fcc2bc52d9"></a>
### AR-OPS · tooling

[File index](#file-reviews) · [Back to contents](#contents)

<details>
<summary>tooling/eslint · 0/2 · 0%</summary>

- [ ] [project-boundaries.mjs](../../tooling/eslint/project-boundaries.mjs) · [AR-OPS-001](#task-ar-ops-001) <!-- review:0befaba1a14e9d1293d5:0 -->
- [ ] [project-boundaries.test.mjs](../../tooling/eslint/project-boundaries.test.mjs) · [AR-OPS-001](#task-ar-ops-001) <!-- review:88c686dd2cc54e60e936:0 -->

</details>

<details>
<summary>tooling/planning · 0/12 · 0%</summary>

- [ ] [catalog.mjs](../../tooling/planning/catalog.mjs) · [AR-OPS-001](#task-ar-ops-001) <!-- review:7eba71df23e714ae0a96:0 -->
- [ ] [changelog.test.mjs](../../tooling/planning/changelog.test.mjs) · [AR-OPS-001](#task-ar-ops-001) <!-- review:c64fb89707bdb8715d7c:0 -->
- [ ] [character-files.mjs](../../tooling/planning/character-files.mjs) · [AR-OPS-001](#task-ar-ops-001) <!-- review:3a24a9fd9815cffc8498:0 -->
- [ ] [current-state.json](../../tooling/planning/current-state.json) · [AR-OPS-001](#task-ar-ops-001) <!-- review:7ed3e7126a257290b2c6:0 -->
- [ ] [data-types.mjs](../../tooling/planning/data-types.mjs) · [AR-OPS-001](#task-ar-ops-001) <!-- review:03588e66ac027ea07125:0 -->
- [ ] [file-reviews.mjs](../../tooling/planning/file-reviews.mjs) · [AR-OPS-001](#task-ar-ops-001) <!-- review:e3a717579bbf7ce4de78:0 -->
- [ ] [generate-plans.mjs](../../tooling/planning/generate-plans.mjs) · [AR-OPS-001](#task-ar-ops-001) <!-- review:358dea87a03f1757cd99:0 -->
- [ ] [generate-plans.test.mjs](../../tooling/planning/generate-plans.test.mjs) · [AR-OPS-001](#task-ar-ops-001) <!-- review:891b4d0cc44a22f8f414:0 -->
- [ ] [plan-details.mjs](../../tooling/planning/plan-details.mjs) · [AR-OPS-001](#task-ar-ops-001) <!-- review:8ef98d91718915ffb80f:0 -->
- [ ] [reference-material.json](../../tooling/planning/reference-material.json) · [AR-OPS-001](#task-ar-ops-001) <!-- review:8cdb155658a80316d70f:0 -->
- [ ] [reference-material.mjs](../../tooling/planning/reference-material.mjs) · [AR-OPS-001](#task-ar-ops-001) <!-- review:4ab578848a9b3565f939:0 -->
- [ ] [tracking-summary.mjs](../../tooling/planning/tracking-summary.mjs) · [AR-OPS-001](#task-ar-ops-001) <!-- review:681e0f11f61e56a0ad66:0 -->

</details>

<details>
<summary>tooling · 0/1 · 0%</summary>

- [ ] [README.md](../../tooling/README.md) · [AR-OPS-001](#task-ar-ops-001) <!-- review:7f18077a3784515bcad5:0 -->

</details>

## Implementation evidence

[Contents](#contents)

Recorded implementation and verification · Source review 2026-12-27. These notes can predate recent changes.

### Delivered

- Imported 296 objectives for 34 events across seven games. Preserved existing player progress and checked repeat imports for duplicates.
- Weekly event discovery sends new proposals to Content Review. Editors can approve edited titles, ignore a scan or reject future matches.
- The planner groups story objectives, schedules missed logins and checks prerequisites. Both dashboards save individual objective progress.
- Reconciled the PR #15 release snapshot with dev. Fixed lint errors and updated browser coverage for automatic character goal completion. Verified 1,169 tests, both browser suites and the production build.
- Unified character editing, planning and persistence on CharacterProgress. Goals derive from partial targets. Removed custom character profiles and retained equipment upgrade tracking.
- Migrated Wuthering Waves and Ace Combat wiki links to wiki.gg. Added a shared wiki domain registry and a supplemental Wuthering Waves event listing.
- Weekly parser runs now report unexpected redirects, failed sources, repeated empty listings and stale versions in Content Review.
- Updated event classification and expiry rules for Genshin Impact, Girls' Frontline 2, Honkai: Star Rail and Neverness to Everness. Consolidated three Star Rail pairs. Corrected NTE notice boundaries so Open Roads Ahead has its own event record.
- 2026-12-18 - Retired the character extension type file (e39235e). Character and Skill remain the shared definitions. Track rules live in character-progress.type.ts. Workspace resources and ability fields live in workspace.type.ts. Verified all 1,104 tests, the production build and headed browser checks including character editing, ownership and progress persistence. Updated dashboard layout assertions (0284a5f).
- 2026-12-17 — Standardized application entity IDs with category prefixes and UUIDs. Editors generate UUIDv4 IDs and parsers use deterministic UUIDv8 IDs. Migrated 11,050 identifiers in 23 documents. Verified 6,857 progress entries and 432 row completion flags. A repeat preview found zero changes. Preserved 36 historical progress keys with unknown categories. Use npm run middleware:entity-ids to preview and append -- --apply to back up and migrate.
- Character storage now separates catalog data, per-game rules and private progression. Content Review lists all migrated characters. Personal links belong in notes. Character filters use damage, weapon and role classifications. 2026-12-14 - Migrated character cards, filters and details to feature-local display types. Cards emit IDs and use ownership and goal enums. Verified artwork fallbacks, classification filters and level progress.
- GameDocument.content now types achievements, collectibles and events explicitly. GameConfiguration uses genres, public/editors visibility and feature-specific configuration.
- AchievementCategory, Achievement, AchievementReward and the AchievementType enum are the shared achievement contracts. Workspace/API projections require canonical nested definitions. Legacy types, converters, startup migration and migration commands were removed; IDs, completion keys and array order are preserved.
- Achievement validators use predicate names: isValidAchievement, isValidAchievementCategory, isValidOptionalHttpUrl, isValidAchievementRewards and hasValidAchievementBaseFields. Imports and calls were updated throughout their consumers and tests.
- Reward validation inspects unknown fields before accepting a reward, rejects arrays, and preserves existing name, amount and icon constraints. Validator comments describe contract constraints. HTTP/HTTPS URL validation includes the protocol colon and has regression coverage.
- Events use Event, EventClassification and EventSchedule from events.type.ts. EventType, EventAvailability and EventRecurrence have one enum authority.
- Active source adapters, recurrence generation, parser persistence, calendar readers and editor saves use canonical event definitions. Story placements reference shared events.
- Unused legacy parsers, flat event date/type/reset contracts, old converters and completed event migration/reconciliation commands were removed.
- Recurring events retain stable definition IDs and expose the current occurrence. HSR Currency Wars and Simulated Universe share weekly completion through validated links. Custom schedules retain explicit dates.
- Event imports retain authored content, stable IDs and non-repeating history. Validation rejects malformed schedules, duplicate IDs and invalid weekly links before persistence.
- Collectibles type review completed: CollectibleCategory requires a reference URL. Collectible supports optional icon, location and introduced version. Source configurations and fixtures match the contract; source loading validates category URLs.
- Collectible patch refreshes preserve existing item IDs and optional metadata by URL. The scan patch is not assigned as the introduced version.
- Checklist Grid sub-template delivered for story rows and tracked headers/routes. It supports independent private progress, optional parent totals, responsive columns, bulk entry creation, duplication, ordering, references and missable indicators. Existing content needs no migration.

### Verification evidence

- 2026-12-27: Scanned all nine games and shared channels in a visible browser. FGO and Girls? Frontline 2 version retries succeeded with system certificates. The corrected Silver Palace scan returned four Brainstorm phases. Verified 50 pending objectives across four events through the middleware projection. No proposals were approved.
- 2026-12-27: Passed 236 middleware, 646 UI, 304 parser, 21 tooling and 14 extraction tests. Both browser smoke suites passed in visible browsers. The production build passed with an initial bundle warning.
- 2026-12-19 - The NTE update passed 254 parser tests, 229 middleware tests and both TypeScript checks. The event report lists 251 records, 34 missing subtypes and six possible duplicate groups.
- 2026-12-12 - Restored the pre-migration database on an isolated server. Checked all 134 characters across eight games, 319 story rows, two private builds and 5,955 account entries. Repeating the migration produced zero pending writes. Verified Hydro and Nature corrections.
- 2026-12-10: Completed the events.type.ts file review. Event, EventClassification and EventSchedule are checked in the type tracker. Recorded review completion only; event content/classification audits and broader refactoring gates remain open.
- 2026-12-10: Recorded Checklist Grid implementation and follow-up fixes. Verified 188 middleware, 607 UI and 217 parser tests, type checks, repository lint and production build. Local browser fixtures passed responsive layouts, dark/light themes, collapse animation, reduced motion and busy-state opacity checks. Test examples were not seeded into game content.
- 2026-12-09: Collectibles contract updates passed 217 parser tests, 15 Content Review tests, parser/middleware type checks and affected-file ESLint. No parser crawl or database migration was performed for this change.
- 2026-12-09: Completed the achievements.type.ts review. AchievementCategory, Achievement and AchievementReward are marked reviewed in data-types-tracker.md. Achievement.type uses the shared AchievementType enum; shared definitions do not store per-user completion. This records file review completion; the broader shared-type inventory and refactoring gates remain open.
- 2026-12-07: validator renaming and reward-check improvements passed all 163 middleware tests, middleware TypeScript checks, the production UI build and affected-file ESLint checks. Achievement types and the AchievementType enum were reviewed; broader type refactoring remains open.
- 2026-12-07: achievement compatibility cleanup passed npm test (163 middleware, 586 UI and 186 parser tests, plus tooling tests and type checks), production UI build and lint of affected files. Stored achievement data was already canonical; no database rewrite was needed.
- 2026-12-06: 953 unit tests passed; production UI build and lint of changed TypeScript/templates passed.
- 2026-12-06: browser integration assertions and disposable database cleanup passed. The temporary local launcher reported exit status 1 after cleanup; this is not evidence of a passing CI job.
- 2026-12-06: read-only schedule/link audit covered 268 stored events without reported issues. Database backups and migration reports were preserved.

### Follow-up work

- Confirm the Endfield Northward to Peril date range, resolve the ambiguous Genshin achievement The Final Fonta Sea and check the GamePress walkthrough redirect for numbered steps.
- Reduce the initial UI bundle below the 650 kB warning threshold.
- Review the 134 flagged character records. Fill unknown text and IDs (empty strings) and numeric limits (-1). Six games lack configured progression rules. Verify Genshin ascension caps and Endfield Potential. Keep workspace editing and calculation projections until the UI supports the new contracts directly.
- Stabilize the remaining unknown[] fields in GameDocument.content: inventory, plans, story and teams. Decide ownership and canonical names before moving declarations.
- Use data-types-tracker.md to review every declaration file, including feature-local interfaces, API DTOs and test helpers. Inventory generation alone does not complete AR-T02-001.
- Older achievement backups require separate conversion before import. Keep recovery backups; do not reintroduce automatic legacy achievement conversion into runtime readers.
- Review unmapped event subtypes in Genshin Impact (1), Wuthering Waves (22) and Zenless Zone Zero (11). Check one possible duplicate group in Wuthering Waves and five in Zenless Zone Zero against the source dates.
- Confirm the inferred NTE classifications for City Logistics (Management) and Full Tank Ahead (Racing). Verify the next live notice against the archived parser results.
- Check the next weekly source health report in Content Review. Verify that recovered sources clear their warnings and that partial scans retain unvisited sources.
- Retain read-only guest-progress aliases until a deliberate retirement strategy protects dormant browser saves. Do not restore old event payload adapters or remove recovery backups as routine cleanup.
- Verify fresh parser sync/replay, scheduling stability, editor ownership and current-cycle progress after future contract changes. Resolve the temporary browser launcher exit status before treating it as a required green gate.
- Continue domain naming/location cleanup, then adopt the parent shared ESLint package through a pinned dependency and scoped adapters.
- MongoDB is the only deployed component. Application hosting, NAS parser scheduling, automated deployment and external publishing remain planned. No staging environment is assumed.

## Type reviews

[Contents](#contents) · [File checks](#file-reviews) · [Declaration checks](#declaration-checks). Follow a path for usage counts.

| File | Review | Declarations reviewed | Outstanding declarations |
| --- | --- | ---: | --- |
| [projects/guides-app/src/app/features/gacha/characters/enums/characters.enum.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-characters-enums-characters-enum-ts) | Reviewed | 2 / 2 | — |
| [projects/guides-app/src/app/features/gacha/characters/types/character-display.type.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-characters-types-character-display-type-ts) | Reviewed | 2 / 2 | — |
| [projects/lib/enums/games.enum.ts](data-types-tracker.md#types-projects-lib-enums-games-enum-ts) | Reviewed | 2 / 2 | — |
| [projects/lib/types/achievements.type.ts](data-types-tracker.md#types-projects-lib-types-achievements-type-ts) | Reviewed | 3 / 3 | — |
| [projects/lib/types/character-progress.type.ts](data-types-tracker.md#types-projects-lib-types-character-progress-type-ts) | Reviewed | 3 / 3 | — |
| [projects/lib/types/character-rules.type.ts](data-types-tracker.md#types-projects-lib-types-character-rules-type-ts) | Reviewed | 4 / 5 | ExperienceTable |
| [projects/lib/types/character.type.ts](data-types-tracker.md#types-projects-lib-types-character-type-ts) | Reviewed | 7 / 7 | — |
| [projects/lib/types/collectibles.type.ts](data-types-tracker.md#types-projects-lib-types-collectibles-type-ts) | Reviewed | 2 / 2 | — |
| [projects/lib/types/equipment.type.ts](data-types-tracker.md#types-projects-lib-types-equipment-type-ts) | Reviewed | 7 / 8 | EquipmentProgression |
| [projects/lib/types/events.type.ts](data-types-tracker.md#types-projects-lib-types-events-type-ts) | Reviewed | 3 / 5 | EventTask, EventTaskDraft |
| [projects/lib/types/games.type.ts](data-types-tracker.md#types-projects-lib-types-games-type-ts) | Reviewed | 4 / 4 | — |
| [projects/lib/types/item.type.ts](data-types-tracker.md#types-projects-lib-types-item-type-ts) | Reviewed | 4 / 4 | — |
| [projects/lib/types/version.type.ts](data-types-tracker.md#types-projects-lib-types-version-type-ts) | Reviewed | 1 / 1 | — |
| [projects/common/characters/character-progression.ts](data-types-tracker.md#types-projects-common-characters-character-progression-ts) | Open | 0 / 1 | EquipmentProgressIssue |
| [projects/common/dashboard/story-dashboard.ts](data-types-tracker.md#types-projects-common-dashboard-story-dashboard-ts) | Open | 0 / 1 | StoryPosition |
| [projects/common/events/event-classification.ts](data-types-tracker.md#types-projects-common-events-event-classification-ts) | Open | 0 / 1 | EventReview |
| [projects/common/images/image-categories.ts](data-types-tracker.md#types-projects-common-images-image-categories-ts) | Open | 0 / 1 | ImageUse |
| [projects/common/inventory/inventory-crafting.ts](data-types-tracker.md#types-projects-common-inventory-inventory-crafting-ts) | Open | 0 / 1 | CraftRequest |
| [projects/common/inventory/inventory-requirements.ts](data-types-tracker.md#types-projects-common-inventory-inventory-requirements-ts) | Open | 0 / 2 | MaterialRequirementBreakdown, InventoryItemView |
| [projects/common/workspace/entity-id.ts](data-types-tracker.md#types-projects-common-workspace-entity-id-ts) | Open | 0 / 1 | EntityType |
| [projects/common/workspace/game-overview.ts](data-types-tracker.md#types-projects-common-workspace-game-overview-ts) | Open | 0 / 1 | GameOverviewField |
| [projects/data-parser/src/sync/achievement-source.ts](data-types-tracker.md#types-projects-data-parser-src-sync-achievement-source-ts) | Open | 0 / 3 | AchievementSource, CategorySource, Dependencies |
| [projects/data-parser/src/sync/browser-source.ts](data-types-tracker.md#types-projects-data-parser-src-sync-browser-source-ts) | Open | 0 / 2 | SourceCapture, BrowserOptions |
| [projects/data-parser/src/sync/collectible-review.ts](data-types-tracker.md#types-projects-data-parser-src-sync-collectible-review-ts) | Open | 0 / 2 | CollectibleSource, Dependencies |
| [projects/data-parser/src/sync/endfield-items.ts](data-types-tracker.md#types-projects-data-parser-src-sync-endfield-items-ts) | Open | 0 / 2 | Directory, Item |
| [projects/data-parser/src/sync/extract.ts](data-types-tracker.md#types-projects-data-parser-src-sync-extract-ts) | Open | 0 / 1 | EventExtraction |
| [projects/data-parser/src/sync/game-sync.ts](data-types-tracker.md#types-projects-data-parser-src-sync-game-sync-ts) | Open | 0 / 1 | Dependencies |
| [projects/data-parser/src/sync/gear-review.ts](data-types-tracker.md#types-projects-data-parser-src-sync-gear-review-ts) | Open | 0 / 1 | Dependencies |
| [projects/data-parser/src/sync/genshin-event-types.ts](data-types-tracker.md#types-projects-data-parser-src-sync-genshin-event-types-ts) | Open | 0 / 1 | Index |
| [projects/data-parser/src/sync/index-sources.ts](data-types-tracker.md#types-projects-data-parser-src-sync-index-sources-ts) | Open | 0 / 4 | Source, Registry, Result, Report |
| [projects/data-parser/src/sync/runner.ts](data-types-tracker.md#types-projects-data-parser-src-sync-runner-ts) | Open | 0 / 1 | Options |
| [projects/data-parser/src/sync/source-adapters.ts](data-types-tracker.md#types-projects-data-parser-src-sync-source-adapters-ts) | Open | 0 / 1 | SourceDependencies |
| [projects/data-parser/src/sync/source-archive.ts](data-types-tracker.md#types-projects-data-parser-src-sync-source-archive-ts) | Open | 0 / 2 | Sources, Snapshot |
| [projects/data-parser/src/sync/source-health.ts](data-types-tracker.md#types-projects-data-parser-src-sync-source-health-ts) | Open | 0 / 1 | Health |
| [projects/data-parser/src/sync/story-source-review.ts](data-types-tracker.md#types-projects-data-parser-src-sync-story-source-review-ts) | Open | 0 / 1 | Dependencies |
| [projects/data-parser/src/sync/types.ts](data-types-tracker.md#types-projects-data-parser-src-sync-types-ts) | Open | 0 / 11 | Recurrence, GameProfile, Link, SourceImage, Cell, YouTubeListingScan, SourcePage, SkippedRow, SourceOutcome, GameReport, ImportService |
| [projects/data-parser/src/sync/wuwa-event-types.ts](data-types-tracker.md#types-projects-data-parser-src-sync-wuwa-event-types-ts) | Open | 0 / 1 | Index |
| [projects/data-parser/src/sync/youtube-story-review.ts](data-types-tracker.md#types-projects-data-parser-src-sync-youtube-story-review-ts) | Open | 0 / 1 | Dependencies |
| [projects/data-parser/src/sync/zzz-event-types.ts](data-types-tracker.md#types-projects-data-parser-src-sync-zzz-event-types-ts) | Open | 0 / 1 | Index |
| [projects/data-parser/src/test/mocks/chalk.ts](data-types-tracker.md#types-projects-data-parser-src-test-mocks-chalk-ts) | Open | 0 / 1 | ChalkFn |
| [projects/guides-app/src/app/core/auth/auth.store.ts](data-types-tracker.md#types-projects-guides-app-src-app-core-auth-auth-store-ts) | Open | 0 / 1 | Account |
| [projects/guides-app/src/app/core/state/services/guest-progress-storage.ts](data-types-tracker.md#types-projects-guides-app-src-app-core-state-services-guest-progress-storage-ts) | Open | 0 / 1 | State |
| [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-characters-components-character-details-character-details-ts) | Open | 0 / 1 | EquipmentCopy |
| [projects/guides-app/src/app/features/gacha/events/utils/event-balance.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-events-utils-event-balance-ts) | Open | 0 / 3 | Job, BalancedEvents, BalanceOptions |
| [projects/guides-app/src/app/features/gacha/events/utils/event-calendar.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-events-utils-event-calendar-ts) | Open | 0 / 1 | EventDateRange |
| [projects/guides-app/src/app/features/gacha/events/utils/event-list.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-events-utils-event-list-ts) | Open | 0 / 1 | EventGroupId |
| [projects/guides-app/src/app/features/gacha/events/utils/event-schedule-preferences.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-events-utils-event-schedule-preferences-ts) | Open | 0 / 1 | EventSchedulePreferences |
| [projects/guides-app/src/app/features/gacha/events/utils/event-tasks.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-events-utils-event-tasks-ts) | Open | 0 / 1 | DashboardObjective |
| [projects/guides-app/src/app/features/gacha/events/utils/event-view-preferences.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-events-utils-event-view-preferences-ts) | Open | 0 / 1 | EventViewPreferences |
| [projects/guides-app/src/app/features/gacha/farming/state/farming-preferences.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-farming-state-farming-preferences-ts) | Open | 0 / 1 | FarmingPreferences |
| [projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/chain-requirements.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-story-guide-components-context-editor-chain-requirements-ts) | Open | 0 / 1 | Requirement |
| [projects/guides-app/src/app/features/gacha/story-guide/state/story-position.store.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-story-guide-state-story-position-store-ts) | Open | 0 / 1 | StoryPosition |
| [projects/guides-app/src/app/features/gacha/story-guide/utils/story-requirement-links.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-story-guide-utils-story-requirement-links-ts) | Open | 0 / 1 | RequirementLink |
| [projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.ts](data-types-tracker.md#types-projects-guides-app-src-app-features-gacha-story-guide-utils-story-search-ts) | Open | 0 / 1 | StorySearchResult |
| [projects/guides-app/src/app/layouts/main-layout/components/game-manager/game-manager.ts](data-types-tracker.md#types-projects-guides-app-src-app-layouts-main-layout-components-game-manager-game-manager-ts) | Open | 0 / 2 | GameManagementRequest, EditorTab |
| [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts](data-types-tracker.md#types-projects-guides-app-src-app-layouts-main-layout-components-sidebar-workspace-sidebar-ts) | Open | 0 / 1 | SidebarLink |
| [projects/guides-app/src/app/models/types/theme.type.ts](data-types-tracker.md#types-projects-guides-app-src-app-models-types-theme-type-ts) | Open | 0 / 2 | GlobalTheme, GameTheme |
| [projects/guides-app/src/app/shared/components/image-selector/image-library.ts](data-types-tracker.md#types-projects-guides-app-src-app-shared-components-image-selector-image-library-ts) | Open | 0 / 1 | ImageSort |
| [projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts](data-types-tracker.md#types-projects-guides-app-src-app-shared-components-image-selector-image-selector-models-ts) | Open | 0 / 4 | ImageSelectorVariant, ImageSelectorConfig, ImageSelection, ImageSize |
| [projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts](data-types-tracker.md#types-projects-guides-app-src-app-shared-components-image-selector-image-selector-presets-ts) | Open | 0 / 1 | ImageSelectorPreset |
| [projects/guides-app/src/app/shared/components/select/select.models.ts](data-types-tracker.md#types-projects-guides-app-src-app-shared-components-select-select-models-ts) | Open | 0 / 5 | SelectIcon, SelectOption, SelectConfig, SelectOptionContext, SelectOptionTemplate |
| [projects/lib/constants/gear-sources.constants.ts](data-types-tracker.md#types-projects-lib-constants-gear-sources-constants-ts) | Open | 0 / 1 | GearSource |
| [projects/lib/constants/story-page-sources.constants.ts](data-types-tracker.md#types-projects-lib-constants-story-page-sources-constants-ts) | Open | 0 / 1 | StoryPageSource |
| [projects/lib/constants/story-video-sources.constants.ts](data-types-tracker.md#types-projects-lib-constants-story-video-sources-constants-ts) | Open | 0 / 1 | YouTubeStorySource |
| [projects/lib/enums/achievements.enum.ts](data-types-tracker.md#types-projects-lib-enums-achievements-enum-ts) | Open | 0 / 1 | AchievementType |
| [projects/lib/enums/equipment.enum.ts](data-types-tracker.md#types-projects-lib-enums-equipment-enum-ts) | Open | 0 / 1 | EquipmentSystem |
| [projects/lib/enums/event-types.enum.ts](data-types-tracker.md#types-projects-lib-enums-event-types-enum-ts) | Open | 0 / 4 | EventTaskCategory, EventType, EventRecurrence, EventAvailability |
| [projects/lib/enums/materials.enum.ts](data-types-tracker.md#types-projects-lib-enums-materials-enum-ts) | Open | 0 / 2 | MaterialUsage, MaterialSourceType |
| [projects/lib/enums/story-tracking.enum.ts](data-types-tracker.md#types-projects-lib-enums-story-tracking-enum-ts) | Open | 0 / 3 | StoryTrackingMode, StoryAvailability, StoryRequirementType |
| [projects/lib/types/content-review.type.ts](data-types-tracker.md#types-projects-lib-types-content-review-type-ts) | Open | 0 / 8 | ObjectiveBatch, ObjectiveReview, ObjectiveDecision, ContentReviewRow, ContentReviewData, CollectibleSourceReview, YouTubeStoryReview, StorySourceReview |
| [projects/lib/types/dashboard.type.ts](data-types-tracker.md#types-projects-lib-types-dashboard-type-ts) | Open | 0 / 6 | DashboardProgress, DashboardLink, DashboardPlan, DashboardGame, DashboardSummary, DashboardEvents |
| [projects/lib/types/data-collections.type.ts](data-types-tracker.md#types-projects-lib-types-data-collections-type-ts) | Open | 0 / 1 | RootDocument |
| [projects/lib/types/data-file.type.ts](data-types-tracker.md#types-projects-lib-types-data-file-type-ts) | Open | 0 / 2 | DataFile, DataSource |
| [projects/lib/types/event-progress-migration.type.ts](data-types-tracker.md#types-projects-lib-types-event-progress-migration-type-ts) | Open | 0 / 1 | EventProgressAliases |
| [projects/lib/types/farming-config.type.ts](data-types-tracker.md#types-projects-lib-types-farming-config-type-ts) | Open | 0 / 5 | MaterialCost, UpgradeRecipe, FarmingSource, FarmingServer, FarmingConfig |
| [projects/lib/types/farming.type.ts](data-types-tracker.md#types-projects-lib-types-farming-type-ts) | Open | 0 / 4 | CostIssue, CharacterCost, FarmingMaterial, FarmingGroup |
| [projects/lib/types/game-image.type.ts](data-types-tracker.md#types-projects-lib-types-game-image-type-ts) | Open | 0 / 3 | ImageCategory, ImageDetails, GameImage |
| [projects/lib/types/game-library.type.ts](data-types-tracker.md#types-projects-lib-types-game-library-type-ts) | Open | 0 / 6 | GameLibraryView, GameLibrarySort, GameLibraryPreferences, UserGamePreference, UserGameCollection, UserGameLibrary |
| [projects/lib/types/gear-source.type.ts](data-types-tracker.md#types-projects-lib-types-gear-source-type-ts) | Open | 0 / 2 | GearSourceItem, GearSourceReview |
| [projects/lib/types/index.ts](data-types-tracker.md#types-projects-lib-types-index-ts) | Open | 0 / 0 | — |
| [projects/lib/types/inventory-progress.type.ts](data-types-tracker.md#types-projects-lib-types-inventory-progress-type-ts) | Open | 0 / 1 | InventoryProgress |
| [projects/lib/types/inventory.type.ts](data-types-tracker.md#types-projects-lib-types-inventory-type-ts) | Open | 0 / 7 | Inventory, InventoryCategory, Material, MaterialExperience, MaterialFamily, MaterialSource, MaterialRecipe |
| [projects/lib/types/player-progress.type.ts](data-types-tracker.md#types-projects-lib-types-player-progress-type-ts) | Open | 0 / 2 | GameProgressDates, ProgressSnapshot |
| [projects/lib/types/progression-control.type.ts](data-types-tracker.md#types-projects-lib-types-progression-control-type-ts) | Open | 0 / 2 | ControlValues, ProgressionTrackDefinition |
| [projects/lib/types/story-checklist.type.ts](data-types-tracker.md#types-projects-lib-types-story-checklist-type-ts) | Open | 0 / 2 | StoryChecklist, StoryChecklistEntry |
| [projects/lib/types/story-content.type.ts](data-types-tracker.md#types-projects-lib-types-story-content-type-ts) | Open | 0 / 1 | StoryContentType |
| [projects/lib/types/story-context.type.ts](data-types-tracker.md#types-projects-lib-types-story-context-type-ts) | Open | 0 / 1 | StoryContext |
| [projects/lib/types/story-group.type.ts](data-types-tracker.md#types-projects-lib-types-story-group-type-ts) | Open | 0 / 2 | StoryRoute, StoryGroup |
| [projects/lib/types/story-link-source.type.ts](data-types-tracker.md#types-projects-lib-types-story-link-source-type-ts) | Open | 0 / 1 | StoryLinkSource |
| [projects/lib/types/story-template.type.ts](data-types-tracker.md#types-projects-lib-types-story-template-type-ts) | Open | 0 / 2 | StoryTableRow, PatchOverview |
| [projects/lib/types/team.type.ts](data-types-tracker.md#types-projects-lib-types-team-type-ts) | Open | 0 / 1 | Team |
| [projects/lib/types/workspace.type.ts](data-types-tracker.md#types-projects-lib-types-workspace-type-ts) | Open | 0 / 19 | CharacterResource, WorkspaceCharacterSkill, WorkspaceCharacterDefinition, WorkspaceCharacterRules, WorkspaceCharacterCollection, Kind, Entry, PlayerState, LegacyCatalogEntry, DomainField, CatalogFields, DomainFields, CharacterCatalogEntry, EventCatalogEntry, StoryCatalogEntry, InventoryCatalogEntry, OtherCatalogEntry, CatalogEntry, GameSnapshot |
| [projects/lib/types/world-quest.type.ts](data-types-tracker.md#types-projects-lib-types-world-quest-type-ts) | Open | 0 / 3 | WorldQuestGroupType, WorldQuestSection, WorldQuestGroup |
| [projects/middleware/scripts/migrations/character-story-migration.ts](data-types-tracker.md#types-projects-middleware-scripts-migrations-character-story-migration-ts) | Open | 0 / 3 | Document, BackupCollection, BackupManifest |
| [projects/middleware/scripts/migrations/entity-ids.ts](data-types-tracker.md#types-projects-middleware-scripts-migrations-entity-ids-ts) | Open | 0 / 3 | CatalogData, Game, Change |
| [projects/middleware/scripts/migrations/main-quest-migration.ts](data-types-tracker.md#types-projects-middleware-scripts-migrations-main-quest-migration-ts) | Open | 0 / 3 | Document, BackupCollection, BackupManifest |
| [projects/middleware/src/app/app.types.ts](data-types-tracker.md#types-projects-middleware-src-app-app-types-ts) | Open | 0 / 3 | CatalogRepository, AccountProgressRepository, ApiDependencies |
| [projects/middleware/src/core/auth/auth.types.ts](data-types-tracker.md#types-projects-middleware-src-core-auth-auth-types-ts) | Open | 0 / 6 | AuthConfig, Identity, SessionDocument, LoginDocument, Security, Auth0Config |
| [projects/middleware/src/modules/content-review/achievement-category-review.ts](data-types-tracker.md#types-projects-middleware-src-modules-content-review-achievement-category-review-ts) | Open | 0 / 1 | AchievementSnapshot |
| [projects/middleware/src/modules/content-review/content-review.repository.ts](data-types-tracker.md#types-projects-middleware-src-modules-content-review-content-review-repository-ts) | Open | 0 / 3 | Registry, Scan, Capture |
| [projects/middleware/src/modules/content-review/event-classification-review.ts](data-types-tracker.md#types-projects-middleware-src-modules-content-review-event-classification-review-ts) | Open | 0 / 1 | EventCatalog |
| [projects/middleware/src/modules/content-review/objectives.ts](data-types-tracker.md#types-projects-middleware-src-modules-content-review-objectives-ts) | Open | 0 / 1 | Inbox |
| [projects/middleware/src/modules/documents/character-document.ts](data-types-tracker.md#types-projects-middleware-src-modules-documents-character-document-ts) | Open | 0 / 3 | StoredRules, StoredSkill, StoredCharacter |
| [projects/middleware/src/modules/documents/game-document.ts](data-types-tracker.md#types-projects-middleware-src-modules-documents-game-document-ts) | Open | 0 / 2 | Document, GameArrays |
| [projects/middleware/src/modules/documents/main-quests/main-quest-document.ts](data-types-tracker.md#types-projects-middleware-src-modules-documents-main-quests-main-quest-document-ts) | Open | 0 / 1 | Document |
| [projects/middleware/src/modules/documents/stored-document.types.ts](data-types-tracker.md#types-projects-middleware-src-modules-documents-stored-document-types-ts) | Open | 0 / 4 | StoredStory, StoredEvent, StoredGameDocument, StoredQuestEntry |
| [projects/middleware/src/modules/game-library/game-library.repository.ts](data-types-tracker.md#types-projects-middleware-src-modules-game-library-game-library-repository-ts) | Open | 0 / 1 | LibraryDocument |
| [projects/middleware/src/modules/images/image-category-migration.ts](data-types-tracker.md#types-projects-middleware-src-modules-images-image-category-migration-ts) | Open | 0 / 1 | ImageCategoryPlan |
| [projects/middleware/src/modules/images/images.repository.ts](data-types-tracker.md#types-projects-middleware-src-modules-images-images-repository-ts) | Open | 0 / 1 | FileInfo |
| [projects/middleware/src/modules/progress/character-progress-document.ts](data-types-tracker.md#types-projects-middleware-src-modules-progress-character-progress-document-ts) | Open | 0 / 2 | State, StoredState |
| [projects/middleware/src/modules/progress/progress.repository.ts](data-types-tracker.md#types-projects-middleware-src-modules-progress-progress-repository-ts) | Open | 0 / 1 | ProgressDocument |

### Declaration checks

<details>
<summary>projects/guides-app/src/app/features/gacha/characters/enums/characters.enum.ts</summary>

- [x] CharacterOwnershipStatus <!-- review:140d568f792536dd135f:1 -->
- [x] CharacterGoalStatus <!-- review:ebaa7b6b27b4c9412b4b:1 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/characters/types/character-display.type.ts</summary>

- [x] CharacterCardViewModel <!-- review:7af1b58a79c532e96332:1 -->
- [x] CharacterLevelViewModel <!-- review:bb03ae111ddd5e6d1c63:1 -->

</details>

<details>
<summary>projects/lib/enums/games.enum.ts</summary>

- [x] GameFeature <!-- review:031e62d983b03b47b98d:1 -->
- [x] GameVisibility <!-- review:7cba7e6c4fe5dfb9f4da:1 -->

</details>

<details>
<summary>projects/lib/types/achievements.type.ts</summary>

- [x] AchievementCategory <!-- review:f190d0e7e078bcafdf19:1 -->
- [x] Achievement <!-- review:1228013916124dcc0621:1 -->
- [x] AchievementReward <!-- review:8ae2cf1bbb4aa65e4f7c:1 -->

</details>

<details>
<summary>projects/lib/types/character-progress.type.ts</summary>

- [x] CharacterProgress <!-- review:b4f14a21422491458ff3:1 -->
- [x] CharacterProgression <!-- review:4f21618406ec24ee1c00:1 -->
- [x] SkillProgression <!-- review:efcf2065897e9a60a164:1 -->

</details>

<details>
<summary>projects/lib/types/character-rules.type.ts</summary>

- [x] CharacterRules <!-- review:f4e3159751b8ed57c8fd:1 -->
- [ ] ExperienceTable <!-- review:7111dffdb463322852ce:0 -->
- [x] AscensionRank <!-- review:16b9c9a0bc4e40e3d872:1 -->
- [x] CharacterRole <!-- review:0f3ff271168960d688dc:1 -->
- [x] SkillType <!-- review:69f7be9d4b79785c4d16:1 -->

</details>

<details>
<summary>projects/lib/types/character.type.ts</summary>

- [x] Character <!-- review:ee456c7b5e8f6ae9fb40:1 -->
- [x] CharacterArt <!-- review:7774c83cadc48574f25a:1 -->
- [x] CharacterGuide <!-- review:0766cd73bdf3a0a84985:1 -->
- [x] CharacterAscension <!-- review:c7f95d8d91fb33e8a4d6:1 -->
- [x] CharacterEnhancement <!-- review:104368fd011d9b930790:1 -->
- [x] Skill <!-- review:df92b030179e462bb1c4:1 -->
- [x] SkillLevel <!-- review:721b3b5f9e7e590f7e93:1 -->

</details>

<details>
<summary>projects/lib/types/collectibles.type.ts</summary>

- [x] CollectibleCategory <!-- review:38d015b38ad549d0cc77:1 -->
- [x] Collectible <!-- review:66a2e2449616f569af9a:1 -->

</details>

<details>
<summary>projects/lib/types/equipment.type.ts</summary>

- [x] EquipmentStat <!-- review:1bebfd24a7490d05cdb4:1 -->
- [x] EquipmentDefinition <!-- review:87f71a91846b54e4d6b6:1 -->
- [x] EquipmentInstance <!-- review:c87ee9133024b4ca3eda:1 -->
- [x] Equipment <!-- review:2c66634d8beb51062855:1 -->
- [x] EquipmentCategory <!-- review:1fb15080ea339ef9e5a1:1 -->
- [x] EquipmentSlot <!-- review:d273e644f4291b6ea772:1 -->
- [x] EquipmentSet <!-- review:2f5dca94d6c87039fe00:1 -->
- [ ] EquipmentProgression <!-- review:2330544558f1ee37dbf5:0 -->

</details>

<details>
<summary>projects/lib/types/events.type.ts</summary>

- [ ] EventTask <!-- review:343fb354df0f4fcc8d37:0 -->
- [ ] EventTaskDraft <!-- review:57928e7f793b1553a5a0:0 -->
- [x] Event <!-- review:dd15cb72ae67a6ff0412:1 -->
- [x] EventClassification <!-- review:89e27a2d265b2c1a0968:1 -->
- [x] EventSchedule <!-- review:771aa090c3b71f9550dd:1 -->

</details>

<details>
<summary>projects/lib/types/games.type.ts</summary>

- [x] GameDocument <!-- review:0779d1ec9635f6ce74d7:1 -->
- [x] GameConfiguration <!-- review:0c41b7a4951605d13d7a:1 -->
- [x] GameFeatureConfig <!-- review:0241f2d95a83e779a155:1 -->
- [x] GameRegistration <!-- review:198609fb29451b156fd6:1 -->

</details>

<details>
<summary>projects/lib/types/item.type.ts</summary>

- [x] ItemRequirement <!-- review:502071b2bbd922de5aaa:1 -->
- [x] Rarity <!-- review:9f3e0fcc03a3a94548b9:1 -->
- [x] WeaponType <!-- review:9b539041d68b098805ba:1 -->
- [x] DamageType <!-- review:f3d0fea7b897417c9b38:1 -->

</details>

<details>
<summary>projects/lib/types/version.type.ts</summary>

- [x] Version <!-- review:6e63eaffe8f4b5aae2b2:1 -->

</details>

<details>
<summary>projects/common/characters/character-progression.ts</summary>

- [ ] EquipmentProgressIssue <!-- review:930696fa5a5642529d6e:0 -->

</details>

<details>
<summary>projects/common/dashboard/story-dashboard.ts</summary>

- [ ] StoryPosition <!-- review:3bcb0131f377f7d692fd:0 -->

</details>

<details>
<summary>projects/common/events/event-classification.ts</summary>

- [ ] EventReview <!-- review:ac153b0ab919737793b1:0 -->

</details>

<details>
<summary>projects/common/images/image-categories.ts</summary>

- [ ] ImageUse <!-- review:d73c09a43bab954c8400:0 -->

</details>

<details>
<summary>projects/common/inventory/inventory-crafting.ts</summary>

- [ ] CraftRequest <!-- review:4acb1937d36c8975474a:0 -->

</details>

<details>
<summary>projects/common/inventory/inventory-requirements.ts</summary>

- [ ] MaterialRequirementBreakdown <!-- review:5ed816654bd818fe2569:0 -->
- [ ] InventoryItemView <!-- review:1690a1dde6cd7b1b0e9c:0 -->

</details>

<details>
<summary>projects/common/workspace/entity-id.ts</summary>

- [ ] EntityType <!-- review:17b61f3ef7dd556eeb6d:0 -->

</details>

<details>
<summary>projects/common/workspace/game-overview.ts</summary>

- [ ] GameOverviewField <!-- review:543531aaa2fdf98c329c:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/achievement-source.ts</summary>

- [ ] AchievementSource <!-- review:96de62f2580dd103c15c:0 -->
- [ ] CategorySource <!-- review:cd98e3e7f832ab3d1fc3:0 -->
- [ ] Dependencies <!-- review:bbba07cee6a0753f6dc0:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/browser-source.ts</summary>

- [ ] SourceCapture <!-- review:659ef100103408ea855c:0 -->
- [ ] BrowserOptions <!-- review:fa1f90e4afded54f37e6:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/collectible-review.ts</summary>

- [ ] CollectibleSource <!-- review:efa09db339453185411f:0 -->
- [ ] Dependencies <!-- review:fd28f8ce99388f49e087:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/endfield-items.ts</summary>

- [ ] Directory <!-- review:94a186acfc20f70af06e:0 -->
- [ ] Item <!-- review:d548fbf5a71fa7c48d08:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/extract.ts</summary>

- [ ] EventExtraction <!-- review:5439462f183e04b7a588:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/game-sync.ts</summary>

- [ ] Dependencies <!-- review:47f95f497935cfaac9f7:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/gear-review.ts</summary>

- [ ] Dependencies <!-- review:7cc613c2010bd6e16c6e:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/genshin-event-types.ts</summary>

- [ ] Index <!-- review:f72a45333bba1817b1d0:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/index-sources.ts</summary>

- [ ] Source <!-- review:70a0a601e1a63ce4ef33:0 -->
- [ ] Registry <!-- review:016490976091fbe18a06:0 -->
- [ ] Result <!-- review:9530e5c28866c05893c3:0 -->
- [ ] Report <!-- review:65e56892e058b924d30d:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/runner.ts</summary>

- [ ] Options <!-- review:9262213a67de67e4fa8a:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/source-adapters.ts</summary>

- [ ] SourceDependencies <!-- review:416b93651926bd4f2409:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/source-archive.ts</summary>

- [ ] Sources <!-- review:addd0b0039644c44ccf6:0 -->
- [ ] Snapshot <!-- review:df9329eb9642bc8e99a2:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/source-health.ts</summary>

- [ ] Health <!-- review:eae5de79850612749bae:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/story-source-review.ts</summary>

- [ ] Dependencies <!-- review:f621a42682bc4ea3e7b8:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/types.ts</summary>

- [ ] Recurrence <!-- review:27eced139bc8dcbd8824:0 -->
- [ ] GameProfile <!-- review:360b08b4f26f22c72f0e:0 -->
- [ ] Link <!-- review:a3a7a84bb61033569ba6:0 -->
- [ ] SourceImage <!-- review:917b211f78d44fb88c14:0 -->
- [ ] Cell <!-- review:27ccf958a301cc1177dd:0 -->
- [ ] YouTubeListingScan <!-- review:4af10d34bbcc5db3bab1:0 -->
- [ ] SourcePage <!-- review:5e200c6a6df7c36a19ea:0 -->
- [ ] SkippedRow <!-- review:7185e5c40c08e1e07480:0 -->
- [ ] SourceOutcome <!-- review:090864225277812f1ab5:0 -->
- [ ] GameReport <!-- review:86768647776564691854:0 -->
- [ ] ImportService <!-- review:3c87b86110a3154a2591:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/wuwa-event-types.ts</summary>

- [ ] Index <!-- review:78269a9b3058c25bed5b:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/youtube-story-review.ts</summary>

- [ ] Dependencies <!-- review:184b7a8d1ffc30c1106d:0 -->

</details>

<details>
<summary>projects/data-parser/src/sync/zzz-event-types.ts</summary>

- [ ] Index <!-- review:b6c1832086d6327a0754:0 -->

</details>

<details>
<summary>projects/data-parser/src/test/mocks/chalk.ts</summary>

- [ ] ChalkFn <!-- review:f4d9e197b8d3b344d0da:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/core/auth/auth.store.ts</summary>

- [ ] Account <!-- review:b561c6b232074989c478:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/core/state/services/guest-progress-storage.ts</summary>

- [ ] State <!-- review:94bde25ff233e291b86d:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.ts</summary>

- [ ] EquipmentCopy <!-- review:cf3a87548fd61e3cef6b:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/events/utils/event-balance.ts</summary>

- [ ] Job <!-- review:7c7d1f7326a3604c747c:0 -->
- [ ] BalancedEvents <!-- review:1d7a239a68606fadc922:0 -->
- [ ] BalanceOptions <!-- review:2cc425e4f251411fcecd:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/events/utils/event-calendar.ts</summary>

- [ ] EventDateRange <!-- review:e0280d7b384d666b1792:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/events/utils/event-list.ts</summary>

- [ ] EventGroupId <!-- review:5f7bd4110da487fab02e:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/events/utils/event-schedule-preferences.ts</summary>

- [ ] EventSchedulePreferences <!-- review:b030cf8f1a19e2bf5bc2:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/events/utils/event-tasks.ts</summary>

- [ ] DashboardObjective <!-- review:e86b331474b1287db12b:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/events/utils/event-view-preferences.ts</summary>

- [ ] EventViewPreferences <!-- review:9e22e572b298e58511de:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/farming/state/farming-preferences.ts</summary>

- [ ] FarmingPreferences <!-- review:e58bbd46f063e4a88525:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/components/context-editor/chain-requirements.ts</summary>

- [ ] Requirement <!-- review:665a098a91932ae288e8:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/state/story-position.store.ts</summary>

- [ ] StoryPosition <!-- review:e2cb94f1b13049945ee5:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/utils/story-requirement-links.ts</summary>

- [ ] RequirementLink <!-- review:3ec21d2b8a67f2ec4d4b:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.ts</summary>

- [ ] StorySearchResult <!-- review:b59a6f14ef1f09afdd1b:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/layouts/main-layout/components/game-manager/game-manager.ts</summary>

- [ ] GameManagementRequest <!-- review:7a67827866d21b23fe08:0 -->
- [ ] EditorTab <!-- review:a127397f45714fb2589c:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts</summary>

- [ ] SidebarLink <!-- review:70f378dae07f848b5748:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/models/types/theme.type.ts</summary>

- [ ] GlobalTheme <!-- review:23da1401d0f6267461fa:0 -->
- [ ] GameTheme <!-- review:b6db706d7114724eb2d8:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/shared/components/image-selector/image-library.ts</summary>

- [ ] ImageSort <!-- review:13115eaec6f737e75baa:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/shared/components/image-selector/image-selector.models.ts</summary>

- [ ] ImageSelectorVariant <!-- review:5d9ca1f8d4347819a8d7:0 -->
- [ ] ImageSelectorConfig <!-- review:b50f6ebf9dc78848ecb4:0 -->
- [ ] ImageSelection <!-- review:177d6cdb51ccb984e41b:0 -->
- [ ] ImageSize <!-- review:6784aa3da6c78f2463c2:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts</summary>

- [ ] ImageSelectorPreset <!-- review:68d25fd7e096994f787e:0 -->

</details>

<details>
<summary>projects/guides-app/src/app/shared/components/select/select.models.ts</summary>

- [ ] SelectIcon <!-- review:2ec0b52395a0d4e2198b:0 -->
- [ ] SelectOption <!-- review:f7fb08125f147780228a:0 -->
- [ ] SelectConfig <!-- review:413075680757317cb7ee:0 -->
- [ ] SelectOptionContext <!-- review:f697f6f18a9d1f272753:0 -->
- [ ] SelectOptionTemplate <!-- review:0aa6f6af49dff7a9d1ce:0 -->

</details>

<details>
<summary>projects/lib/constants/gear-sources.constants.ts</summary>

- [ ] GearSource <!-- review:a8c0b550144dca0895c3:0 -->

</details>

<details>
<summary>projects/lib/constants/story-page-sources.constants.ts</summary>

- [ ] StoryPageSource <!-- review:14bc37c9070cefe0aa7f:0 -->

</details>

<details>
<summary>projects/lib/constants/story-video-sources.constants.ts</summary>

- [ ] YouTubeStorySource <!-- review:6ea609eeae99a9e4e766:0 -->

</details>

<details>
<summary>projects/lib/enums/achievements.enum.ts</summary>

- [ ] AchievementType <!-- review:c77892dd0ddb8aa23ebb:0 -->

</details>

<details>
<summary>projects/lib/enums/equipment.enum.ts</summary>

- [ ] EquipmentSystem <!-- review:f71d40afe43c9c146110:0 -->

</details>

<details>
<summary>projects/lib/enums/event-types.enum.ts</summary>

- [ ] EventTaskCategory <!-- review:251164bad30b348adb71:0 -->
- [ ] EventType <!-- review:31b4d21cd06e1b5a3fb1:0 -->
- [ ] EventRecurrence <!-- review:adc1520cb0f90b6fd93c:0 -->
- [ ] EventAvailability <!-- review:ea9e648259c72d979bb1:0 -->

</details>

<details>
<summary>projects/lib/enums/materials.enum.ts</summary>

- [ ] MaterialUsage <!-- review:52e96215a1f0c43d791a:0 -->
- [ ] MaterialSourceType <!-- review:48f2762634f91c49d023:0 -->

</details>

<details>
<summary>projects/lib/enums/story-tracking.enum.ts</summary>

- [ ] StoryTrackingMode <!-- review:0bb6881ed049f68d7695:0 -->
- [ ] StoryAvailability <!-- review:01128d23ab98df5a1e85:0 -->
- [ ] StoryRequirementType <!-- review:b257045b1b823de95711:0 -->

</details>

<details>
<summary>projects/lib/types/content-review.type.ts</summary>

- [ ] ObjectiveBatch <!-- review:ea2977caa998d3c50c5d:0 -->
- [ ] ObjectiveReview <!-- review:9e3f25be3d5151246a16:0 -->
- [ ] ObjectiveDecision <!-- review:7c563276c04d57963506:0 -->
- [ ] ContentReviewRow <!-- review:e5a39e934ea409328e78:0 -->
- [ ] ContentReviewData <!-- review:f0fe190cfbb2c710a893:0 -->
- [ ] CollectibleSourceReview <!-- review:6c686d66e4aa11c35611:0 -->
- [ ] YouTubeStoryReview <!-- review:3e18e4953777eedd5128:0 -->
- [ ] StorySourceReview <!-- review:c7db6e151218c977ffa6:0 -->

</details>

<details>
<summary>projects/lib/types/dashboard.type.ts</summary>

- [ ] DashboardProgress <!-- review:bf8ee1dc7d9ad215443c:0 -->
- [ ] DashboardLink <!-- review:ccd1479cdd43ddf54847:0 -->
- [ ] DashboardPlan <!-- review:e33db7fc1ba84b3abf5d:0 -->
- [ ] DashboardGame <!-- review:39a2c012820dd0bcdcd6:0 -->
- [ ] DashboardSummary <!-- review:2dde73b455cf8d598862:0 -->
- [ ] DashboardEvents <!-- review:33674695f11042e68451:0 -->

</details>

<details>
<summary>projects/lib/types/data-collections.type.ts</summary>

- [ ] RootDocument <!-- review:72c6506cf7e191bfb5e7:0 -->

</details>

<details>
<summary>projects/lib/types/data-file.type.ts</summary>

- [ ] DataFile <!-- review:de1d55c09cde44dd6915:0 -->
- [ ] DataSource <!-- review:8bee4589089aa2b18951:0 -->

</details>

<details>
<summary>projects/lib/types/event-progress-migration.type.ts</summary>

- [ ] EventProgressAliases <!-- review:529c85a76503fbf84839:0 -->

</details>

<details>
<summary>projects/lib/types/farming-config.type.ts</summary>

- [ ] MaterialCost <!-- review:5096c9726aef473f905a:0 -->
- [ ] UpgradeRecipe <!-- review:ce4b56b4c97df7abe063:0 -->
- [ ] FarmingSource <!-- review:9c935aa46a09c34eadd1:0 -->
- [ ] FarmingServer <!-- review:a0d13573ab42b7ee8aae:0 -->
- [ ] FarmingConfig <!-- review:02b7b76ac01bc53279ae:0 -->

</details>

<details>
<summary>projects/lib/types/farming.type.ts</summary>

- [ ] CostIssue <!-- review:2a20d2707e6ab24455e2:0 -->
- [ ] CharacterCost <!-- review:1c38a61c17f3627a8eb3:0 -->
- [ ] FarmingMaterial <!-- review:9f8a1f04ef5e482f8f35:0 -->
- [ ] FarmingGroup <!-- review:e5c1f999c46a2a0ef766:0 -->

</details>

<details>
<summary>projects/lib/types/game-image.type.ts</summary>

- [ ] ImageCategory <!-- review:dccfd4d3eb69d57123cf:0 -->
- [ ] ImageDetails <!-- review:40fe91f6e36c04bf44c6:0 -->
- [ ] GameImage <!-- review:7cee8d78e5f670b38899:0 -->

</details>

<details>
<summary>projects/lib/types/game-library.type.ts</summary>

- [ ] GameLibraryView <!-- review:72fed80d008c7e8fe0ac:0 -->
- [ ] GameLibrarySort <!-- review:1d25aacb7f0e986f37d1:0 -->
- [ ] GameLibraryPreferences <!-- review:9363230c158a930d3171:0 -->
- [ ] UserGamePreference <!-- review:90e052cdc57c6b09f221:0 -->
- [ ] UserGameCollection <!-- review:cf0df9fb2be4fb1c3774:0 -->
- [ ] UserGameLibrary <!-- review:a8ed7e2e8c5603441d28:0 -->

</details>

<details>
<summary>projects/lib/types/gear-source.type.ts</summary>

- [ ] GearSourceItem <!-- review:47518db7f0856419a41e:0 -->
- [ ] GearSourceReview <!-- review:84d47631cdc229cc65ac:0 -->

</details>

<details>
<summary>projects/lib/types/inventory-progress.type.ts</summary>

- [ ] InventoryProgress <!-- review:18db1f8da7db76208fd1:0 -->

</details>

<details>
<summary>projects/lib/types/inventory.type.ts</summary>

- [ ] Inventory <!-- review:c9d7d27553bc52aeb81b:0 -->
- [ ] InventoryCategory <!-- review:3e23177a7e9dd4cdd121:0 -->
- [ ] Material <!-- review:4c994fb49675d7f2feee:0 -->
- [ ] MaterialExperience <!-- review:eacfe6c4b7722e9c3728:0 -->
- [ ] MaterialFamily <!-- review:b91dc05a0a0197725a3f:0 -->
- [ ] MaterialSource <!-- review:1c71fa361ef03f08b227:0 -->
- [ ] MaterialRecipe <!-- review:38eb485b12781600771e:0 -->

</details>

<details>
<summary>projects/lib/types/player-progress.type.ts</summary>

- [ ] GameProgressDates <!-- review:810348dd455dd5a7d421:0 -->
- [ ] ProgressSnapshot <!-- review:3bf700875f2a13bf5f61:0 -->

</details>

<details>
<summary>projects/lib/types/progression-control.type.ts</summary>

- [ ] ControlValues <!-- review:b4f15d0811326b197a95:0 -->
- [ ] ProgressionTrackDefinition <!-- review:fbafbfd46794cde4dfbb:0 -->

</details>

<details>
<summary>projects/lib/types/story-checklist.type.ts</summary>

- [ ] StoryChecklist <!-- review:50a6207427c093cbaebf:0 -->
- [ ] StoryChecklistEntry <!-- review:15f8e58d5a985af2ead5:0 -->

</details>

<details>
<summary>projects/lib/types/story-content.type.ts</summary>

- [ ] StoryContentType <!-- review:cb202c50274685aa3491:0 -->

</details>

<details>
<summary>projects/lib/types/story-context.type.ts</summary>

- [ ] StoryContext <!-- review:cd17527ae44929656dd9:0 -->

</details>

<details>
<summary>projects/lib/types/story-group.type.ts</summary>

- [ ] StoryRoute <!-- review:16fcfbe72d0187bf4a52:0 -->
- [ ] StoryGroup <!-- review:6eaee008c67294961f03:0 -->

</details>

<details>
<summary>projects/lib/types/story-link-source.type.ts</summary>

- [ ] StoryLinkSource <!-- review:d4cf9682c72c905a21a6:0 -->

</details>

<details>
<summary>projects/lib/types/story-template.type.ts</summary>

- [ ] StoryTableRow <!-- review:928082fd7192bec9d0a5:0 -->
- [ ] PatchOverview <!-- review:8ee7d192701ac66acd08:0 -->

</details>

<details>
<summary>projects/lib/types/team.type.ts</summary>

- [ ] Team <!-- review:fae84f8a8d537309c216:0 -->

</details>

<details>
<summary>projects/lib/types/workspace.type.ts</summary>

- [ ] CharacterResource <!-- review:a19da119b0425596e99c:0 -->
- [ ] WorkspaceCharacterSkill <!-- review:da756e1cae12f5f8d7c2:0 -->
- [ ] WorkspaceCharacterDefinition <!-- review:92f8d63156b4ae390b01:0 -->
- [ ] WorkspaceCharacterRules <!-- review:27785940c16b1807132f:0 -->
- [ ] WorkspaceCharacterCollection <!-- review:39b0b32f9c8fb17e70ab:0 -->
- [ ] Kind <!-- review:7f24912526bb6488908e:0 -->
- [ ] Entry <!-- review:4733a03b183ace75bdb7:0 -->
- [ ] PlayerState <!-- review:cf41181c621daadf4eda:0 -->
- [ ] LegacyCatalogEntry <!-- review:82db8a28ac3f57fc6762:0 -->
- [ ] DomainField <!-- review:715092d247ddcfa7a74b:0 -->
- [ ] CatalogFields <!-- review:6d1ce2cd61e548b54c6e:0 -->
- [ ] DomainFields <!-- review:c00914cfe4a4cbd22d83:0 -->
- [ ] CharacterCatalogEntry <!-- review:90e819902284d7a5e5f6:0 -->
- [ ] EventCatalogEntry <!-- review:f4747aaaa92c1a974ca1:0 -->
- [ ] StoryCatalogEntry <!-- review:a0cd756c1f7d0732ade7:0 -->
- [ ] InventoryCatalogEntry <!-- review:077e80d595b5399bfb52:0 -->
- [ ] OtherCatalogEntry <!-- review:1077d858da550082964f:0 -->
- [ ] CatalogEntry <!-- review:d03005c301fafbcbd86e:0 -->
- [ ] GameSnapshot <!-- review:f8b0f487b11afbb698da:0 -->

</details>

<details>
<summary>projects/lib/types/world-quest.type.ts</summary>

- [ ] WorldQuestGroupType <!-- review:5bd8a14b8124e15c7e54:0 -->
- [ ] WorldQuestSection <!-- review:b6271bb174d3ea0e567c:0 -->
- [ ] WorldQuestGroup <!-- review:69e93b20ad23a0201530:0 -->

</details>

<details>
<summary>projects/middleware/scripts/migrations/character-story-migration.ts</summary>

- [ ] Document <!-- review:bc5b3c8ec30cd131b003:0 -->
- [ ] BackupCollection <!-- review:a4f5ec8a0217d78aeeb7:0 -->
- [ ] BackupManifest <!-- review:ce70f9164e732b4c6521:0 -->

</details>

<details>
<summary>projects/middleware/scripts/migrations/entity-ids.ts</summary>

- [ ] CatalogData <!-- review:6cf39770df40fc8856c7:0 -->
- [ ] Game <!-- review:d9c7740fc9b15ff56798:0 -->
- [ ] Change <!-- review:d124c94cb2579093b6fb:0 -->

</details>

<details>
<summary>projects/middleware/scripts/migrations/main-quest-migration.ts</summary>

- [ ] Document <!-- review:f0cc337a2dab5827343d:0 -->
- [ ] BackupCollection <!-- review:ea2d7fb071d390e7a4f8:0 -->
- [ ] BackupManifest <!-- review:fabfdfd44aedc07d32f2:0 -->

</details>

<details>
<summary>projects/middleware/src/app/app.types.ts</summary>

- [ ] CatalogRepository <!-- review:5618a811ee36923d881e:0 -->
- [ ] AccountProgressRepository <!-- review:0a1607c18803dd5d79b9:0 -->
- [ ] ApiDependencies <!-- review:b2578b22ca37fc6155f8:0 -->

</details>

<details>
<summary>projects/middleware/src/core/auth/auth.types.ts</summary>

- [ ] AuthConfig <!-- review:93d2f1a0a155af1cfecf:0 -->
- [ ] Identity <!-- review:6c766c132b63df72d234:0 -->
- [ ] SessionDocument <!-- review:0749561918dd26a2ef93:0 -->
- [ ] LoginDocument <!-- review:9779b0aaa2384e51df46:0 -->
- [ ] Security <!-- review:e9455837458dcf1191fb:0 -->
- [ ] Auth0Config <!-- review:78389d32ead56ce30379:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/content-review/achievement-category-review.ts</summary>

- [ ] AchievementSnapshot <!-- review:c23db5b71798fea77c7f:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/content-review/content-review.repository.ts</summary>

- [ ] Registry <!-- review:1a42c1de05d6db99496f:0 -->
- [ ] Scan <!-- review:c7b683b28fcaa051cfdf:0 -->
- [ ] Capture <!-- review:c5505ba8e95b42680599:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/content-review/event-classification-review.ts</summary>

- [ ] EventCatalog <!-- review:9eb3b561b5431b53c1d5:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/content-review/objectives.ts</summary>

- [ ] Inbox <!-- review:89d227ac9d275ed6b902:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/documents/character-document.ts</summary>

- [ ] StoredRules <!-- review:0ab6a95c764a230de589:0 -->
- [ ] StoredSkill <!-- review:98e8547f7d0d00bb549a:0 -->
- [ ] StoredCharacter <!-- review:cb66e171582968cfad68:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/documents/game-document.ts</summary>

- [ ] Document <!-- review:b53a6f6fcd679d330df7:0 -->
- [ ] GameArrays <!-- review:0ae6ff7f23a1a0d01bd4:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/documents/main-quests/main-quest-document.ts</summary>

- [ ] Document <!-- review:866cf8753bf2811bdc70:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/documents/stored-document.types.ts</summary>

- [ ] StoredStory <!-- review:4357c378d956e06bb930:0 -->
- [ ] StoredEvent <!-- review:01785cbad23cbee6cc66:0 -->
- [ ] StoredGameDocument <!-- review:66a5dce16a331485d9fa:0 -->
- [ ] StoredQuestEntry <!-- review:3ec3a0298145f14bd058:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/game-library/game-library.repository.ts</summary>

- [ ] LibraryDocument <!-- review:27af073ba9e495750a3e:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/images/image-category-migration.ts</summary>

- [ ] ImageCategoryPlan <!-- review:669d3af3fcf5a556fca7:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/images/images.repository.ts</summary>

- [ ] FileInfo <!-- review:db9acb6011b3ed0ad7ce:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/progress/character-progress-document.ts</summary>

- [ ] State <!-- review:57791c789702290d5baa:0 -->
- [ ] StoredState <!-- review:a3de2c473e8c9bfabb9c:0 -->

</details>

<details>
<summary>projects/middleware/src/modules/progress/progress.repository.ts</summary>

- [ ] ProgressDocument <!-- review:5169df23ace8aa325a01:0 -->

</details>

<a id="character-unification"></a>
## [Character unification](character-unification.md)

<details>
<summary>Show all 38 checklist items</summary>

- [ ] · **CU-01** Regenerate the file checklist. Classify every reference as producer, consumer, projection, validator, test or unrelated. Trace indirect uses through barrels and generic Entry operations. <!-- review:1a26faea8dedbe48fe87:0 -->
- [ ] · **CU-02** Run a read-only audit across every game and account. Include guest storage, cached drafts and export/import formats in a separate client audit. Record counts by game and schema version. Keep private values out of logs. <!-- review:a2a00f30f8a90cdb0032:0 -->
- [ ] · **CU-03** Report duplicate IDs, aliases, alternate forms, unresolved story links, invalid rank references, orphaned skill keys, out-of-range levels and conflicting equipment assignments. Record proposed resolutions by stable ID. <!-- review:c6002bd6712600fb6364:0 -->
- [ ] · **CU-04** Count actual uses of abilities, resources, recipes, track values, node states, overrides, dependencies, custom tracks and completed goals. Check content, drafts and player targets before declaring any field unused. <!-- review:57bb062f00aba56a16f6:0 -->
- [ ] · **CU-05** Capture sanitized fixtures for an ordinary character, a variant, an unowned planned character, a partially configured game, a fully invested build and two users sharing a catalog. Record current dashboard counts and farming totals. <!-- review:6682d5316a948ade46a7:0 -->
- [ ] · **Mapping approval** Record each decision beside its checklist item below. Resolve conflicts between stored and workspace values explicitly. Require zero silent drops. <!-- review:a8947aed66e82714b01f:0 -->
- [ ] · **CU-06** Record decision, fixture and reviewer. <!-- review:14853da790eb1bcf0ab1:0 -->
- [ ] · **CU-07** Record decision, fixture and reviewer. <!-- review:32307b006681cc4547b7:0 -->
- [ ] · **CU-08** Record decision, fixture and reviewer. <!-- review:332631a967785ea4b13f:0 -->
- [ ] · **CU-09** Record decision, fixture and reviewer. <!-- review:df24a4243d956fb9b3b8:0 -->
- [ ] · **CU-10** Record decision, fixture and reviewer. <!-- review:52c6bb312e081cf61d5a:0 -->
- [ ] · **CU-11** Record decision, fixture and reviewer. <!-- review:6a6f67d96ed6e9394d09:0 -->
- [ ] · **CU-12** Record decision, fixture and reviewer. <!-- review:cd7c18f055481c95f978:0 -->
- [ ] · **CU-13** Record decision, fixture and reviewer. <!-- review:5646ce76cf010cc6b644:0 -->
- [ ] · **CU-14** Record decision, fixture and reviewer. <!-- review:04fda51f13dd3a4b8517:0 -->
- [ ] · **CU-15** Record decision, fixture and reviewer. <!-- review:bfc00f23c978e9e7106d:0 -->
- [ ] · **CU-16** Record decision, fixture and reviewer. <!-- review:401c3879e3ef19452900:0 -->
- [ ] · **CU-17** Implement shared type definitions, runtime validators and factories. Validate IDs, cross-game references, ownership, ranges, duplicate skill IDs and current versus target independently. Keep shared code free of Angular dependencies. <!-- review:798d9545303c39053974:0 -->
- [ ] · **CU-18** Build one versioned converter per document family. Produce a dry-run report with before and after counts, changed paths, collisions, unresolved records and skipped records. Make a second run produce zero changes. <!-- review:62af3041a542f2205c82:0 -->
- [ ] · **CU-19** Add a temporary compatibility reader for old documents and a versioned API response. Reject unsupported or stale writes with a recoverable error. Preserve revision checks, account authorization and atomic updates. Keep exactly one writer per record. <!-- review:22bf3fc1c9db272308ea:0 -->
- [ ] · **CU-20** Compare existing and proposed reads on the fixtures and a restored database copy. Verify partial edits preserve fields outside the form. Test catalogs without a details object, multiple allowed categories and nonnumeric IDs. <!-- review:704aaf28ee72f56690b9:0 -->
- [ ] · **CU-21 Characters** Migrate store, rules editor, character editor, details, cards, favorites, filtering and optimistic ownership. Resolve labels by ID. Confirm failed saves restore the previous state. <!-- review:e48036f689162f75b1e5:0 -->
- [ ] · **CU-22 Story** Resolve character placements by ID. Keep lore, links, checklist progress, group order and multiple placements intact. Rename a character and confirm all placements update without duplicating the record. <!-- review:4974c11f528b32a6f75b:0 -->
- [ ] · **CU-23 Teams** Resolve members by game and character ID. Validate duplicate members, size limits and planned teams. Editing teams must leave ownership unchanged. <!-- review:1bd92b0e5b925cc376f6:0 -->
- [ ] · **CU-24 Equipment and inventory** Switch slot compatibility and transfer logic. Test moving one copy between characters, concurrent edits and unequip. Verify no duplicate or lost items. <!-- review:8266e668cc6cd1f8a3ab:0 -->
- [ ] · **CU-25 Farming and dashboards** Recompute material requirements from current and target progression. Compare shared costs, inventory deductions, planned counts, level caps and goal summaries with the baseline. <!-- review:04125004e68919efc566:0 -->
- [ ] · **CU-26 Parsers** Normalize source IDs, aliases, canonical URLs and variants into proposed catalog changes. Use captured fixtures. Require review for ambiguous matches. Repeated imports must preserve editor changes and player data. <!-- review:f9b16db1a4ea3e1b15a0:0 -->
- [ ] · **CU-27 Content Review** Verify missing and incomplete characters, source evidence, review flags and resolution after editor approval. Confirm a routine save does not silently clear a pending review. <!-- review:9e17c6e1c038267a1af3:0 -->
- [ ] · **CU-28** Record the application commit, database schema versions, game revisions and parser checkpoints. Back up the database, referenced assets and configuration securely. Restore them into an isolated environment and prove the prior application can read them. <!-- review:714534a7fcd74a4b402e:0 -->
- [ ] · **CU-29** Rehearse the migration on the restored copy. Pause imports and writes. Apply rules and catalog mappings first, then dependent references, then private progress. Journal each batch by ID and revision. Resume after a simulated interruption. <!-- review:3b67970095cc7822167f:0 -->
- [ ] · **CU-30** Compare counts, ID sets and normalized field values for every game and account. Verify story completions, team members, equipment copies, notes, saved plans and parser checkpoints. Investigate every discrepancy. <!-- review:5e9a9a65e3f3690b79cf:0 -->
- [ ] · **CU-31** Run `npm test`, `npm run ui:build`, `npm run ui:e2e` and `npm run parser:browser-test`. Run `npm run test:ci` for coverage. Record failures, skipped checks and build warnings. Use isolated test data. <!-- review:4ccc00d79ab1ce748cf2:0 -->
- [ ] · **CU-32** Obtain cutover approval. Pause writers, take a fresh verified backup and check revisions again. Migrate one representative game with its dependent records. Validate before batching the rest. Keep the old reader available. <!-- review:0ee19febd7d7ae5fe865:0 -->
- [ ] · **CU-33** Verify editor saves, player isolation, guest recovery, cross-device reloads and parser comparisons. Resume writers in stages. Observe one successful scheduled import and account save cycle before removal. <!-- review:c384bca47b4ae38f6215:0 -->
- [x] · **CU-34a** Remove `character-editor.type.ts` and replace its imports across the application. <!-- review:88c9dfcaef597fd0b6ee:1 -->
- [ ] · **CU-34b** Remove duplicate declarations, unused extension fields, positional conversions and generic character branches in Entry only after every reader and writer has switched. Keep genuinely shared validators and necessary projections. <!-- review:33168a7601e9a781add0:0 -->
- [ ] · **CU-35** Remove transitional readers and migration switches after the rollback window. Verify old clients cannot overwrite newer records. Retain the migration audit, recovery instructions and tested backups per retention policy. <!-- review:0b439d86df0807796a36:0 -->
- [ ] · **CU-36** Regenerate the file checklist and type tracker. Search for obsolete imports and obsolete serialized keys. Repeat the full suite. Update parent task evidence, release notes and the schema change log. Close only tasks with verified acceptance evidence. <!-- review:92616724b67f6182cdbf:0 -->

</details>

[Contents](#contents)

<a id="character-unification-files"></a>
## [Character file reviews](character-unification-files.md)

<details>
<summary>Show all 194 checklist items</summary>

- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.html) <!-- review:7c9620cbbe6aae10b871:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.scss) <!-- review:d428957b18ea2c3f45a4:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-card/character-card.ts) <!-- review:5e20d8c7923097c671b1:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.html) <!-- review:0a8459d162252deaf538:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.ts) <!-- review:bc3c572930eb1182bb4d:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-fields.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-fields.scss) <!-- review:3275f5859d94bb2cc353:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header-actions.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header-actions.scss) <!-- review:5c1cfee5ac66e5fab463:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header-facts.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header-facts.scss) <!-- review:f80e63817e068c4f82ab:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-header.scss) <!-- review:3b167cc681f22609d23f:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-shell.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details-shell.scss) <!-- review:f47776e42eda09e0bde2:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.html) <!-- review:42fec2412bada5378c72:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.scss](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.scss) <!-- review:964c3dea29da2bbadef1:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.ts) <!-- review:932e64edb23353d83d0c:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-resources.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-resources.html) <!-- review:51b8bdf8310e342260b8:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-resources.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-resources.ts) <!-- review:d37d4613052d366d1241:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-track-editor.html](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-track-editor.html) <!-- review:fffee0059c1b0d0013ba:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-track-editor.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-track-editor.ts) <!-- review:bba3827938fef5edef48:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.html](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.html) <!-- review:d580b780ed57a70acab5:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.scss](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.scss) <!-- review:7afb9ed46faccd8fff4d:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.ts](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.ts) <!-- review:5ed119dc244028c44912:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/inventory-definition-dialog.scss](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/inventory-definition-dialog.scss) <!-- review:734abfe6e6aaa5801182:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/enums/characters.enum.ts](../../projects/guides-app/src/app/features/gacha/characters/enums/characters.enum.ts) <!-- review:1b584c2b6f8001755b47:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/pages/characters/character-controls.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/character-controls.scss) <!-- review:f4bd3c1b33d57dd3054a:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/pages/characters/character-editor-images.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/character-editor-images.scss) <!-- review:d7870098f033abb1bd75:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/pages/characters/character-editor.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/character-editor.scss) <!-- review:eb0280bc6913437e2a23:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/pages/characters/character-inventory.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/character-inventory.scss) <!-- review:46c35c285b21bb68d64e:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.html](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.html) <!-- review:93fdfd2ce08c8204a79d:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.scss](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.scss) <!-- review:99a7190ba7f7217f3d7d:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.ts](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.ts) <!-- review:7180af43aa831a7285f9:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/types/character-display.type.ts](../../projects/guides-app/src/app/features/gacha/characters/types/character-display.type.ts) <!-- review:08a4a730ca6e2341e69b:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/utils/character-inventory.ts](../../projects/guides-app/src/app/features/gacha/characters/utils/character-inventory.ts) <!-- review:69be7d43e212f72d86a3:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/events/pages/events/events.ts](../../projects/guides-app/src/app/features/gacha/events/pages/events/events.ts) <!-- review:56b3202e786ae77b2604:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/farming/components/farming-data-editor/farming-data-editor.html](../../projects/guides-app/src/app/features/gacha/farming/components/farming-data-editor/farming-data-editor.html) <!-- review:3e791ac6f0f40c53f9e3:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/farming/components/farming-data-editor/farming-data-editor.ts](../../projects/guides-app/src/app/features/gacha/farming/components/farming-data-editor/farming-data-editor.ts) <!-- review:bcdd18016fc8bfa6bedb:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.html](../../projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.html) <!-- review:0842808a9ca47a7ee1d5:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.scss](../../projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.scss) <!-- review:4e78a441be63f456aec8:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.ts](../../projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.ts) <!-- review:5690f7b8b0a16fe8f471:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/farming/state/farming-preferences.ts](../../projects/guides-app/src/app/features/gacha/farming/state/farming-preferences.ts) <!-- review:4ce60166c69975c751e3:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/inventory/components/inventory-rules-editor.ts](../../projects/guides-app/src/app/features/gacha/inventory/components/inventory-rules-editor.ts) <!-- review:737a8b1c01a5c13fa6e0:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory.ts](../../projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory.ts) <!-- review:3191cd70e19618639d9f:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/progression/pages/progression/progression.html](../../projects/guides-app/src/app/features/gacha/progression/pages/progression/progression.html) <!-- review:ba5fe4fa84c66570aa1b:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-editor.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-editor.ts) <!-- review:71890059075afc6c4ea4:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.html](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.html) <!-- review:60fc4faddbb72df6d120:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.ts) <!-- review:ccc2d883eb6316cb4b58:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/components/templates/character-information/character-information.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/character-information/character-information.ts) <!-- review:8a9b3f92725afa162ed4:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/character-profile.scss](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/character-profile.scss) <!-- review:584936ff4ec7c4c01609:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.html](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.html) <!-- review:fc15b24c42b9ed75c8e3:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.ts) <!-- review:6c9cffeb92a75565b987:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.html](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.html) <!-- review:327f63d7b125f148aa5a:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.ts](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.ts) <!-- review:5a04f2b5c1b83e4d01ee:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.ts) <!-- review:430fa98fc319e84bd68c:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.html](../../projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.html) <!-- review:99c0c0bf9a232e03116b:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.scss](../../projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.scss) <!-- review:35be4bfa02f85a7d81ba:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.ts](../../projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.ts) <!-- review:e0908e1db41a8ccd066f:0 -->
- [ ] · [projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.html](../../projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.html) <!-- review:7b5ee7f2c6c6a525cd89:0 -->
- [ ] · [projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.scss](../../projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.scss) <!-- review:ffc2199d2ca078a7b6e6:0 -->
- [ ] · [projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.ts](../../projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.ts) <!-- review:763edf1a929ae61ac113:0 -->
- [ ] · [projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.html](../../projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.html) <!-- review:e4cb7863c0bc1aaf4e00:0 -->
- [ ] · [projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.ts](../../projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.ts) <!-- review:6e2a90cf397df3753eba:0 -->
- [ ] · [projects/guides-app/src/app/features/global/game-library/pages/game-library.ts](../../projects/guides-app/src/app/features/global/game-library/pages/game-library.ts) <!-- review:81689db4acf96d6e4c03:0 -->
- [ ] · [projects/guides-app/src/app/features/global/settings/pages/settings/settings.ts](../../projects/guides-app/src/app/features/global/settings/pages/settings/settings.ts) <!-- review:fef4fed15b19cd51aa04:0 -->
- [ ] · [projects/data-parser/src/services/data-service.spec.ts](../../projects/data-parser/src/services/data-service.spec.ts) <!-- review:d8f79c4a60f04da6b799:0 -->
- [ ] · [projects/data-parser/src/sync/story-source-review.spec.ts](../../projects/data-parser/src/sync/story-source-review.spec.ts) <!-- review:137591bb08eda86d8647:0 -->
- [ ] · [projects/data-parser/src/sync/sync.spec.ts](../../projects/data-parser/src/sync/sync.spec.ts) <!-- review:f5f37bae7a4072dbcdb9:0 -->
- [ ] · [projects/data-parser/src/test/browser-smoke.ts](../../projects/data-parser/src/test/browser-smoke.ts) <!-- review:630fbcb3ffa6365ac0ca:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-catalog-fields.spec.ts) <!-- review:4996dbce1e6c4db72599:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/components/character-details/character-details.spec.ts) <!-- review:c552294ddc8b159967b0:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/components/game-rules-editor/game-rules-editor.spec.ts) <!-- review:9e015497723b442cfe61:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/pages/characters/characters.spec.ts) <!-- review:547254f4dd35d228ed1a:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/characters/state/characters.store.spec.ts](../../projects/guides-app/src/app/features/gacha/characters/state/characters.store.spec.ts) <!-- review:37214277c364673653f0:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.spec.ts](../../projects/guides-app/src/app/features/gacha/farming/pages/farming/farming.spec.ts) <!-- review:0fd325dbf1a91c0434b2:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/inventory/components/inventory-rules-editor.spec.ts](../../projects/guides-app/src/app/features/gacha/inventory/components/inventory-rules-editor.spec.ts) <!-- review:d35a3d80e36d2cb4ab17:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory.spec.ts](../../projects/guides-app/src/app/features/gacha/inventory/pages/inventory/inventory.spec.ts) <!-- review:aabaedacbaf905dba24e:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-grid.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/checklist-grid/checklist-grid.spec.ts) <!-- review:2398fade649d88c27e75:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/components/content-list/patch-reading.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/patch-reading.spec.ts) <!-- review:903f7c30606005f1a9a6:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/content-list/story-content-list.spec.ts) <!-- review:d1cda80847e20f74181f:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/character-profile.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/character-profile.spec.ts) <!-- review:df71a3a9b4a9edd758de:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/patch-overview.spec.ts) <!-- review:4622491067fa37c69271:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/section-editor.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/components/templates/patch-overview/section-editor.spec.ts) <!-- review:fc3967f3d32e1164350d:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/pages/story-guide/story.spec.ts) <!-- review:420750348b75c8f9b1c9:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/utils/story-content-types.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-content-types.spec.ts) <!-- review:fb6fe5fce6fecbaa6f96:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.spec.ts](../../projects/guides-app/src/app/features/gacha/story-guide/utils/story-search.spec.ts) <!-- review:8b79b402875f9568f5db:0 -->
- [ ] · [projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.spec.ts](../../projects/guides-app/src/app/features/gacha/teams/pages/teams/teams.spec.ts) <!-- review:c4b443a3cd50fdb86f8f:0 -->
- [ ] · [projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.spec.ts](../../projects/guides-app/src/app/features/global/dashboard/components/game-dashboard.spec.ts) <!-- review:834174cc7cf129837b9a:0 -->
- [ ] · [projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.spec.ts](../../projects/guides-app/src/app/features/global/dashboard/pages/dashboard/dashboard.spec.ts) <!-- review:2e11096011c6073e3853:0 -->
- [ ] · [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.spec.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.spec.ts) <!-- review:a934f958a40e0828a66b:0 -->
- [ ] · [projects/guides-app/src/app/shared/components/image-selector/image-selector.spec.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.spec.ts) <!-- review:ee027e85e3d7d606168b:0 -->
- [ ] · [projects/guides-app/src/app/shared/components/image-selector/image-selector.validation.spec.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.validation.spec.ts) <!-- review:50ad629b5db39bd2ebcb:0 -->
- [ ] · [projects/middleware/e2e/stack-smoke.ts](../../projects/middleware/e2e/stack-smoke.ts) <!-- review:0f7ee8442036e3b40baf:0 -->
- [ ] · [projects/middleware/src/modules/characters/character-details.test.ts](../../projects/middleware/src/modules/characters/character-details.test.ts) <!-- review:0956d7e55d9daa71fe35:0 -->
- [ ] · [projects/middleware/src/modules/characters/character-extension.test.ts](../../projects/middleware/src/modules/characters/character-extension.test.ts) <!-- review:9ffa0d190fc8508b04fa:0 -->
- [ ] · [projects/middleware/src/modules/characters/character-rules.test.ts](../../projects/middleware/src/modules/characters/character-rules.test.ts) <!-- review:c1170d9c5a41f34f8b1f:0 -->
- [ ] · [projects/middleware/src/modules/characters/character-story.test.ts](../../projects/middleware/src/modules/characters/character-story.test.ts) <!-- review:02a1691dd5acef557819:0 -->
- [ ] · [projects/middleware/src/modules/characters/characters.routes.test.ts](../../projects/middleware/src/modules/characters/characters.routes.test.ts) <!-- review:7b0269fcded09b4e681c:0 -->
- [ ] · [projects/middleware/src/modules/characters/characters.test.ts](../../projects/middleware/src/modules/characters/characters.test.ts) <!-- review:21cb884894859b357edc:0 -->
- [ ] · [projects/middleware/src/modules/content-review/content-review.test.ts](../../projects/middleware/src/modules/content-review/content-review.test.ts) <!-- review:be971fcf190f79440b21:0 -->
- [ ] · [projects/middleware/src/modules/dashboard/dashboard.test.ts](../../projects/middleware/src/modules/dashboard/dashboard.test.ts) <!-- review:640c6c1ee1cc29299c81:0 -->
- [ ] · [projects/middleware/src/modules/documents/character-document.test.ts](../../projects/middleware/src/modules/documents/character-document.test.ts) <!-- review:6c14b025eb698ed2e8fc:0 -->
- [ ] · [projects/middleware/src/modules/documents/game-configuration-document.test.ts](../../projects/middleware/src/modules/documents/game-configuration-document.test.ts) <!-- review:277b5b5372ef97cf7fa3:0 -->
- [ ] · [projects/middleware/src/modules/documents/main-quests/main-quest.test.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest.test.ts) <!-- review:31bc7b4fd145e515d52a:0 -->
- [ ] · [projects/middleware/src/modules/documents/stories/story-preservation.test.ts](../../projects/middleware/src/modules/documents/stories/story-preservation.test.ts) <!-- review:120dd36ef10dc7e8f552:0 -->
- [ ] · [projects/middleware/src/modules/documents/stories/story-template.test.ts](../../projects/middleware/src/modules/documents/stories/story-template.test.ts) <!-- review:547edce1319c66c03d57:0 -->
- [ ] · [projects/middleware/src/modules/documents/stories/template-conversion.test.ts](../../projects/middleware/src/modules/documents/stories/template-conversion.test.ts) <!-- review:3aac97aef4bbc27a0345:0 -->
- [ ] · [projects/middleware/src/modules/farming/farming.test.ts](../../projects/middleware/src/modules/farming/farming.test.ts) <!-- review:cb12321976cf23b679ba:0 -->
- [ ] · [projects/middleware/src/modules/games/game-registry.test.ts](../../projects/middleware/src/modules/games/game-registry.test.ts) <!-- review:d1092dc02197cc6888a2:0 -->
- [ ] · [projects/middleware/src/modules/games/games.service.test.ts](../../projects/middleware/src/modules/games/games.service.test.ts) <!-- review:3df5061d4d135a50dd77:0 -->
- [ ] · [projects/middleware/src/modules/images/image-category-migration.test.ts](../../projects/middleware/src/modules/images/image-category-migration.test.ts) <!-- review:21be6eefa0cb446736e1:0 -->
- [ ] · [projects/middleware/src/modules/inventory/inventory-management.test.ts](../../projects/middleware/src/modules/inventory/inventory-management.test.ts) <!-- review:56418043bb57772b7daa:0 -->
- [ ] · [projects/middleware/src/modules/teams/teams.test.ts](../../projects/middleware/src/modules/teams/teams.test.ts) <!-- review:614e5913b3420c8b9b45:0 -->
- [ ] · [projects/common/characters/character-catalog.ts](../../projects/common/characters/character-catalog.ts) <!-- review:e2c348356edfa58785e5:0 -->
- [ ] · [projects/common/characters/character-details.ts](../../projects/common/characters/character-details.ts) <!-- review:af7074989b8a297f8c7d:0 -->
- [ ] · [projects/common/characters/character-equipment.ts](../../projects/common/characters/character-equipment.ts) <!-- review:c3bc3d10eb80586b47dc:0 -->
- [ ] · [projects/common/characters/character-extension.ts](../../projects/common/characters/character-extension.ts) <!-- review:7e9efcb782a1101f9edb:0 -->
- [ ] · [projects/common/characters/character-materials.ts](../../projects/common/characters/character-materials.ts) <!-- review:86102c7a15d686fd4217:0 -->
- [ ] · [projects/common/characters/character-progression.ts](../../projects/common/characters/character-progression.ts) <!-- review:ad8a84f7174a6937a415:0 -->
- [ ] · [projects/common/characters/character-rules.ts](../../projects/common/characters/character-rules.ts) <!-- review:5e6f049fa37cee8081b4:0 -->
- [ ] · [projects/common/characters/character-story.ts](../../projects/common/characters/character-story.ts) <!-- review:b218d13e22df32cb2486:0 -->
- [ ] · [projects/common/characters/characters.ts](../../projects/common/characters/characters.ts) <!-- review:444e23b69d3eee44e345:0 -->
- [ ] · [projects/common/dashboard/dashboard-summary.ts](../../projects/common/dashboard/dashboard-summary.ts) <!-- review:bfddb9a06d20b6ea94cf:0 -->
- [ ] · [projects/common/dashboard/story-progress.ts](../../projects/common/dashboard/story-progress.ts) <!-- review:2926f79c959c29d5166c:0 -->
- [ ] · [projects/common/events/event-definition.ts](../../projects/common/events/event-definition.ts) <!-- review:6563667e3a4346d44189:0 -->
- [ ] · [projects/common/events/event-story.ts](../../projects/common/events/event-story.ts) <!-- review:a8219b54d4acf9e22a7d:0 -->
- [ ] · [projects/common/farming/farming-config.ts](../../projects/common/farming/farming-config.ts) <!-- review:dc9ebee7bc88ce01d941:0 -->
- [ ] · [projects/common/farming/farming.ts](../../projects/common/farming/farming.ts) <!-- review:449d0e4981a7eda78837:0 -->
- [ ] · [projects/common/images/image-categories.ts](../../projects/common/images/image-categories.ts) <!-- review:e9df9ee80e3b7e7d5930:0 -->
- [ ] · [projects/common/inventory/inventory-requirements.ts](../../projects/common/inventory/inventory-requirements.ts) <!-- review:dea0a82440f9aca76bbf:0 -->
- [ ] · [projects/common/player/player-progress.ts](../../projects/common/player/player-progress.ts) <!-- review:9f462a3c7dc16f8c68ff:0 -->
- [ ] · [projects/common/player/progress-activity.ts](../../projects/common/player/progress-activity.ts) <!-- review:4067bddd9ffbaf88209e:0 -->
- [ ] · [projects/common/player/teams.ts](../../projects/common/player/teams.ts) <!-- review:1ce9dc2a4f59c97d6647:0 -->
- [ ] · [projects/common/quests/story-guide.ts](../../projects/common/quests/story-guide.ts) <!-- review:4eac85f753b1c9b5c153:0 -->
- [ ] · [projects/common/quests/story-template.ts](../../projects/common/quests/story-template.ts) <!-- review:6e914f18d49c199ef6c9:0 -->
- [ ] · [projects/common/quests/template-conversion.ts](../../projects/common/quests/template-conversion.ts) <!-- review:4bfcc11f23ff61b1f424:0 -->
- [ ] · [projects/common/workspace/entity-id.ts](../../projects/common/workspace/entity-id.ts) <!-- review:1f5a82650a9a189fed1b:0 -->
- [ ] · [projects/common/workspace/game-library.ts](../../projects/common/workspace/game-library.ts) <!-- review:7b202f28e2099cd295f9:0 -->
- [ ] · [projects/common/workspace/game-overview.ts](../../projects/common/workspace/game-overview.ts) <!-- review:b71ff1e58e3a903f219c:0 -->
- [ ] · [projects/common/workspace/workspace.ts](../../projects/common/workspace/workspace.ts) <!-- review:77592c03e6c78e2cdf3c:0 -->
- [ ] · [projects/data-parser/src/services/data-service.ts](../../projects/data-parser/src/services/data-service.ts) <!-- review:7f9cecd8b6ce65000356:0 -->
- [ ] · [projects/data-parser/src/sync/extract.ts](../../projects/data-parser/src/sync/extract.ts) <!-- review:a79543d862950987180a:0 -->
- [ ] · [projects/data-parser/src/sync/story-source-review.ts](../../projects/data-parser/src/sync/story-source-review.ts) <!-- review:fa5fc859051bdb430a04:0 -->
- [ ] · [projects/guides-app/src/app/core/state/services/catalog-client.ts](../../projects/guides-app/src/app/core/state/services/catalog-client.ts) <!-- review:6e2dd3269d8d54b61ffb:0 -->
- [ ] · [projects/guides-app/src/app/core/state/services/character-edits.ts](../../projects/guides-app/src/app/core/state/services/character-edits.ts) <!-- review:c96a9d1ca61fc7a0d2e2:0 -->
- [ ] · [projects/guides-app/src/app/core/state/services/team-edits.ts](../../projects/guides-app/src/app/core/state/services/team-edits.ts) <!-- review:360a3ef24ce8a4a02219:0 -->
- [ ] · [projects/guides-app/src/app/core/state/workspace.store.ts](../../projects/guides-app/src/app/core/state/workspace.store.ts) <!-- review:42d8083d2c94f5d033d7:0 -->
- [ ] · [projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts](../../projects/guides-app/src/app/layouts/main-layout/components/sidebar/workspace-sidebar.ts) <!-- review:9a94ae94cb402c473d0e:0 -->
- [ ] · [projects/guides-app/src/app/layouts/main-layout/workspace.html](../../projects/guides-app/src/app/layouts/main-layout/workspace.html) <!-- review:8cb5dddf77829467a226:0 -->
- [ ] · [projects/guides-app/src/app/layouts/main-layout/workspace.ts](../../projects/guides-app/src/app/layouts/main-layout/workspace.ts) <!-- review:0999c3a0cf18c26409c1:0 -->
- [ ] · [projects/guides-app/src/app/routes/features.ts](../../projects/guides-app/src/app/routes/features.ts) <!-- review:174dfde3ef623ba463f7:0 -->
- [ ] · [projects/guides-app/src/app/shared/components/image-selector/image-library-card.scss](../../projects/guides-app/src/app/shared/components/image-selector/image-library-card.scss) <!-- review:e1c640ffb3c366d645d2:0 -->
- [ ] · [projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.presets.ts) <!-- review:f3d1ffce668baae3006d:0 -->
- [ ] · [projects/guides-app/src/app/shared/components/image-selector/image-selector.ts](../../projects/guides-app/src/app/shared/components/image-selector/image-selector.ts) <!-- review:46b52e66724261de64be:0 -->
- [ ] · [projects/guides-app/src/index.html](../../projects/guides-app/src/index.html) <!-- review:308537adb8ca5f503efa:0 -->
- [ ] · [projects/guides-app/src/styles/_story-layout.scss](../../projects/guides-app/src/styles/_story-layout.scss) <!-- review:d0fb59ebc285c73bff54:0 -->
- [ ] · [projects/guides-app/src/styles/_story-reading.scss](../../projects/guides-app/src/styles/_story-reading.scss) <!-- review:fbcf59d21226385da2ea:0 -->
- [ ] · [projects/guides-app/src/styles/components/_select.scss](../../projects/guides-app/src/styles/components/_select.scss) <!-- review:94b384634a9f8e34c5ee:0 -->
- [ ] · [projects/guides-app/src/styles/themes/_story-topics.scss](../../projects/guides-app/src/styles/themes/_story-topics.scss) <!-- review:4d05149753fe96afeae8:0 -->
- [ ] · [projects/lib/constants/gear-sources.constants.ts](../../projects/lib/constants/gear-sources.constants.ts) <!-- review:7fac825d6c57266568da:0 -->
- [ ] · [projects/lib/constants/image-category.constants.ts](../../projects/lib/constants/image-category.constants.ts) <!-- review:67b4f9b8011a54c27280:0 -->
- [ ] · [projects/lib/constants/image-recommendations.constants.ts](../../projects/lib/constants/image-recommendations.constants.ts) <!-- review:b42c1735fdb1d84f3d14:0 -->
- [ ] · [projects/lib/constants/story-content.constants.ts](../../projects/lib/constants/story-content.constants.ts) <!-- review:5e15786835ec2b8b1171:0 -->
- [ ] · [projects/lib/constants/story-group-icons.constants.ts](../../projects/lib/constants/story-group-icons.constants.ts) <!-- review:e7c0abdf7bf5d4b1371a:0 -->
- [ ] · [projects/lib/constants/story-preservation.constants.ts](../../projects/lib/constants/story-preservation.constants.ts) <!-- review:39e3dd7d608de7d1f969:0 -->
- [ ] · [projects/lib/constants/workspace.constants.ts](../../projects/lib/constants/workspace.constants.ts) <!-- review:d3983c13b9e79a6f40bd:0 -->
- [ ] · [projects/lib/enums/games.enum.ts](../../projects/lib/enums/games.enum.ts) <!-- review:d0cd19f9dfaed3b07c8d:0 -->
- [ ] · [projects/lib/types/character-progress.type.ts](../../projects/lib/types/character-progress.type.ts) <!-- review:bafb8d1911f7d085f4ec:0 -->
- [ ] · [projects/lib/types/character-rules.type.ts](../../projects/lib/types/character-rules.type.ts) <!-- review:775bab1acd2a75e91018:0 -->
- [ ] · [projects/lib/types/character.type.ts](../../projects/lib/types/character.type.ts) <!-- review:a39e3c26f222100b1274:0 -->
- [ ] · [projects/lib/types/dashboard.type.ts](../../projects/lib/types/dashboard.type.ts) <!-- review:240c368cfa43d8751667:0 -->
- [ ] · [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts) <!-- review:79a04637eb51df469ed4:0 -->
- [ ] · [projects/lib/types/farming.type.ts](../../projects/lib/types/farming.type.ts) <!-- review:5c824741150b66d8912d:0 -->
- [ ] · [projects/lib/types/games.type.ts](../../projects/lib/types/games.type.ts) <!-- review:8f4bf97275c92cc7d808:0 -->
- [ ] · [projects/lib/types/index.ts](../../projects/lib/types/index.ts) <!-- review:9544d0946bda6a101101:0 -->
- [ ] · [projects/lib/types/story-group.type.ts](../../projects/lib/types/story-group.type.ts) <!-- review:4bcaf3aeb176b3737373:0 -->
- [ ] · [projects/lib/types/story-template.type.ts](../../projects/lib/types/story-template.type.ts) <!-- review:2595393c9cd932ec02ae:0 -->
- [ ] · [projects/lib/types/workspace.type.ts](../../projects/lib/types/workspace.type.ts) <!-- review:2ff23d559b243a2a1b9b:0 -->
- [ ] · [projects/middleware/scripts/migrations/character-story-migration.ts](../../projects/middleware/scripts/migrations/character-story-migration.ts) <!-- review:7b30c929d9949e9e8a66:0 -->
- [ ] · [projects/middleware/scripts/migrations/entity-ids.ts](../../projects/middleware/scripts/migrations/entity-ids.ts) <!-- review:2dce668ca996a985655e:0 -->
- [ ] · [projects/middleware/scripts/migrations/main-quest-migration.ts](../../projects/middleware/scripts/migrations/main-quest-migration.ts) <!-- review:a54afe4c8bd4c1de28b9:0 -->
- [ ] · [projects/middleware/src/app/routes.ts](../../projects/middleware/src/app/routes.ts) <!-- review:2f8b4e4e2f3d0fefff4f:0 -->
- [ ] · [projects/middleware/src/modules/characters/character-story-migration.ts](../../projects/middleware/src/modules/characters/character-story-migration.ts) <!-- review:09ac4f0b8108d8cc2557:0 -->
- [ ] · [projects/middleware/src/modules/characters/characters.routes.ts](../../projects/middleware/src/modules/characters/characters.routes.ts) <!-- review:afc4eb1981e303011c3f:0 -->
- [ ] · [projects/middleware/src/modules/characters/characters.service.ts](../../projects/middleware/src/modules/characters/characters.service.ts) <!-- review:c3052633c314e64771e8:0 -->
- [ ] · [projects/middleware/src/modules/content-review/content-review.routes.ts](../../projects/middleware/src/modules/content-review/content-review.routes.ts) <!-- review:aef304bf0ec7459978d0:0 -->
- [ ] · [projects/middleware/src/modules/documents/character-document.ts](../../projects/middleware/src/modules/documents/character-document.ts) <!-- review:7c705f08620878212db4:0 -->
- [ ] · [projects/middleware/src/modules/documents/game-configuration-document.ts](../../projects/middleware/src/modules/documents/game-configuration-document.ts) <!-- review:4ebf5a2fb2e23737e41d:0 -->
- [ ] · [projects/middleware/src/modules/documents/game-document.ts](../../projects/middleware/src/modules/documents/game-document.ts) <!-- review:d0536af64e1feea147c9:0 -->
- [ ] · [projects/middleware/src/modules/documents/stored-document.types.ts](../../projects/middleware/src/modules/documents/stored-document.types.ts) <!-- review:283c5fb69c2b7efaccb5:0 -->
- [ ] · [projects/middleware/src/modules/documents/stories/story-progress.service.ts](../../projects/middleware/src/modules/documents/stories/story-progress.service.ts) <!-- review:84b9c82cec4d3d869647:0 -->
- [ ] · [projects/middleware/src/modules/games/games.repository.ts](../../projects/middleware/src/modules/games/games.repository.ts) <!-- review:2fb0afa66e06844a0b18:0 -->
- [ ] · [projects/middleware/src/modules/games/games.service.ts](../../projects/middleware/src/modules/games/games.service.ts) <!-- review:566cb9f4dbdaac044109:0 -->
- [ ] · [projects/middleware/src/modules/inventory/inventory.routes.ts](../../projects/middleware/src/modules/inventory/inventory.routes.ts) <!-- review:68d365de8bb7ce996b4d:0 -->
- [ ] · [projects/middleware/src/modules/progress/character-progress-document.ts](../../projects/middleware/src/modules/progress/character-progress-document.ts) <!-- review:a70f61cb53b6fc698403:0 -->
- [ ] · [projects/middleware/src/modules/progress/progress.repository.ts](../../projects/middleware/src/modules/progress/progress.repository.ts) <!-- review:8aa93e79e02332fe15c1:0 -->
- [ ] · [projects/middleware/src/modules/progress/progress.service.ts](../../projects/middleware/src/modules/progress/progress.service.ts) <!-- review:76ad137de2b548af5d32:0 -->
- [ ] · [projects/middleware/src/modules/teams/teams.service.ts](../../projects/middleware/src/modules/teams/teams.service.ts) <!-- review:a3ec4280209abb013490:0 -->

</details>

[Contents](#contents)

<a id="05-application-rebuild"></a>
## [Story-first rebuild](05-application-rebuild.md)

<details>
<summary>Show all 84 checklist items</summary>

- [ ] · **[RB-ST0-001] Record the current Story behavior and recovery baseline** <!-- review:890f80c0f0024f2afc4a:0 -->
- [ ] · **[RB-ST0-002] Create an isolated replacement Story slice** <!-- review:177e4c82e9509240e6f6:0 -->
- [ ] · **[RB-ST0-003] Define canonical Story contracts** <!-- review:8bc8d9a0a5ea4b62722f:0 -->
- [ ] · **[RB-ST0-004] Rebuild pure Story services before UI orchestration** <!-- review:29b0519dcda04303704b:0 -->
- [ ] · **[RB-ST0-005] Establish the Story build and test loop** <!-- review:2991a5459cabe21514a7:0 -->
- [ ] · **[RB-STR-001] Build one content-group renderer** <!-- review:bcfdad1835680660f7c5:0 -->
- [ ] · **[RB-STR-002] Rebuild Patch and primary mission templates** <!-- review:d34f8b9e2494b7ac5196:0 -->
- [ ] · **[RB-STR-003] Rebuild world quests and character-story missions** <!-- review:a47507fb6b88c81f3ca6:0 -->
- [ ] · **[RB-STR-004] Rebuild remaining Story presentations** <!-- review:b381bc3d70e9c64348c3:0 -->
- [ ] · **[RB-STR-005] Rebuild chronological navigation and search** <!-- review:6e558281fab7d3c134a1:0 -->
- [ ] · **[RB-STE-001] Separate authoring drafts from persisted models** <!-- review:94943b88aa7456633deb:0 -->
- [ ] · **[RB-STE-002] Rebuild ordering and group/route editing** <!-- review:e6798f1c88d16b73caf7:0 -->
- [ ] · **[RB-STE-003] Rebuild personal completion and resume state** <!-- review:df3974541539218ac61e:0 -->
- [ ] · **[RB-STE-004] Rebuild the Story API boundary** <!-- review:ef9d20680d3edc4e6b56:0 -->
- [ ] · **[RB-STE-005] Migrate Story and prove rollback** <!-- review:e90af44d679d34eaabf5:0 -->
- [ ] · **[RB-FND-001] Set domain ownership and import boundaries** <!-- review:905e594ab22c4080f99b:0 -->
- [ ] · **[RB-FND-002] Replace workspace orchestration with feature stores and API clients** <!-- review:4ed039104dd9f90ca39d:0 -->
- [ ] · **[RB-FND-003] Rebuild account and permission boundaries** <!-- review:dc504c8e94a0fc61f3f2:0 -->
- [ ] · **[RB-FND-004] Consolidate shared visual controls** <!-- review:d41f98b6e7b05a3f79ad:0 -->
- [ ] · **[RB-FND-005] Rebuild image/media services** <!-- review:9342d2503ac0136d332b:0 -->
- [ ] · **[RB-RLS-001] Define release version policies** <!-- review:d85df76039df65db9d3d:0 -->
- [ ] · **[RB-RLS-002] Establish a canonical changelog** <!-- review:b05beb8462d239304473:0 -->
- [ ] · **[RB-RLS-003] Collect change notes during development** <!-- review:41fa1349566ac8ef8f54:0 -->
- [ ] · **[RB-RLS-004] Generate and approve release notes** <!-- review:e50117d67dcf84397217:0 -->
- [ ] · **[RB-RLS-005] Create immutable release manifests** <!-- review:ad3b3c00e2e545782358:0 -->
- [ ] · **[RB-RLS-006] Separate release publication from deployment** <!-- review:f72bc1a4215eda791013:0 -->
- [ ] · **[RB-RLS-007] Define hotfix and rollback procedures** <!-- review:49188f320eb57bc79621:0 -->
- [ ] · **[RB-RLS-008] Rehearse the release lifecycle** <!-- review:d9078dbc400bb8ecf0d5:0 -->
- [ ] · **[RB-GAM-001] Rebuild the GameDocument boundary** <!-- review:0b543f356ec50508e59a:0 -->
- [ ] · **[RB-GAM-002] Rebuild editor game management** <!-- review:d8bc157bf16a293f5e8b:0 -->
- [ ] · **[RB-GAM-003] Rebuild library discovery and sidebar navigation** <!-- review:60ffe254caa73474086e:0 -->
- [ ] · **[RB-GAM-004] Rebuild account library persistence** <!-- review:c275d0f81071f61d8c90:0 -->
- [ ] · **[RB-EVT-001] Rebuild canonical events and classification** <!-- review:fe70c6bed10c6c3bf125:0 -->
- [ ] · **[RB-EVT-002] Rebuild recurring occurrences and linked completion** <!-- review:d3d90a87d502a4d7bb17:0 -->
- [ ] · **[RB-EVT-003] Rebuild deterministic balanced scheduling** <!-- review:d02d020c189f0437b33b:0 -->
- [ ] · **[RB-EVT-004] Rebuild list/calendar filters and interactions** <!-- review:484e9a7abe568b01f885:0 -->
- [ ] · **[RB-EVT-005] Prove event data migration and parity** <!-- review:2cab8ae93a1cfe44e09c:0 -->
- [ ] · **[RB-PAR-001] Inventory every configured game and source capability** <!-- review:5bf9c91825698bd915e2:0 -->
- [ ] · **[RB-PAR-002] Rebuild fetch, capture and replay adapters** <!-- review:980e38e782b9ed94a52c:0 -->
- [ ] · **[RB-PAR-003] Separate extraction, normalization, matching and persistence** <!-- review:3ee2c7f3bfafa349164f:0 -->
- [ ] · **[RB-PAR-004] Rebuild scheduled event/version synchronization** <!-- review:2b12e53214e6ec32756c:0 -->
- [ ] · **[RB-PAR-005] Rebuild patch-gated and video imports** <!-- review:a86c432e0d0ed8659df3:0 -->
- [ ] · **[RB-PAR-006] Prepare extensible entity extraction contracts** <!-- review:d62fcce1cd732d237176:0 -->
- [ ] · **[RB-ACH-001] Rebuild shared category/item catalogs** <!-- review:b53bbed61654fe4c2198:0 -->
- [ ] · **[RB-ACH-002] Rebuild achievement reading and editors** <!-- review:cc696b56eb515fad0afa:0 -->
- [ ] · **[RB-ACH-003] Connect parser review and personal tracking** <!-- review:c869d3cd8b61a2b6362d:0 -->
- [ ] · **[RB-ACH-004] Migrate and audit achievement/collectible data** <!-- review:affcd56473b69da43256:0 -->
- [ ] · **[RB-INV-001] Rebuild shared inventory definitions** <!-- review:437d6538d4a91e8ded6c:0 -->
- [ ] · **[RB-INV-002] Rebuild inventory management UI** <!-- review:8e266ba66a65f7500dd1:0 -->
- [ ] · **[RB-INV-003] Rebuild weapon/equipment domain services** <!-- review:d4e57bfaa626983ca402:0 -->
- [ ] · **[RB-INV-004] Connect materials and equipment sources** <!-- review:59ee9967b6e9dadbbbda:0 -->
- [ ] · **[RB-CHR-001] Rebuild canonical shared character definitions** <!-- review:125bfb66d6f4db97d64b:0 -->
- [ ] · **[RB-CHR-002] Rebuild configurable game rules** <!-- review:92fa1900e45a30940005:0 -->
- [ ] · **[RB-CHR-003] Rebuild collection and character details** <!-- review:b1708b6f945b2263d799:0 -->
- [ ] · **[RB-CHR-004] Rebuild progression cost calculation and source imports** <!-- review:c1d9a681ff1d5fb3c74a:0 -->
- [ ] · **[RB-TEAM-001] Rebuild team definitions and validation** <!-- review:3c899bd80c114e4ad937:0 -->
- [ ] · **[RB-TEAM-002] Rebuild team editing and dependent updates** <!-- review:0c1b0524c87753d2f6b5:0 -->
- [ ] · **[RB-TEAM-003] Add team integration and migration coverage** <!-- review:e8d585e86d7e6d131e49:0 -->
- [ ] · **[RB-FARM-001] Rebuild plan and goal contracts** <!-- review:b83e4af356c42fc0bc7f:0 -->
- [ ] · **[RB-FARM-002] Rebuild farming calculations** <!-- review:177d0e6b623a749f96c3:0 -->
- [ ] · **[RB-FARM-003] Rebuild planner/farming UI and APIs** <!-- review:c71ad119969e22cc4ca5:0 -->
- [ ] · **[RB-FARM-004] Migrate existing plans and verify edge cases** <!-- review:5b59fd7ffbe35ec47987:0 -->
- [ ] · **[RB-DASH-001] Build shared dashboard selectors** <!-- review:4daca6de7eb12822f3b6:0 -->
- [ ] · **[RB-DASH-002] Rebuild global and per-game layouts** <!-- review:01b75286ad3472b4f076:0 -->
- [ ] · **[RB-DASH-003] Validate dashboard progress and state restoration** <!-- review:6716500ce10e1db58bd1:0 -->
- [ ] · **[RB-REV-001] Rebuild source/candidate/evidence contracts** <!-- review:8c39445e9b28fced7d2e:0 -->
- [ ] · **[RB-REV-002] Rebuild editor review screens and actions** <!-- review:cc3e62e0f017e2289396:0 -->
- [ ] · **[RB-REV-003] Integrate all supported discovery domains** <!-- review:67b2e35772b95cd14351:0 -->
- [ ] · **[RB-REV-004] Build controlled local-to-remote publication** <!-- review:f8892b5255b45258391d:0 -->
- [ ] · **[RB-ACC-001] Rebuild account settings and preference persistence** <!-- review:be5b5ea7b7a9f024e3c5:0 -->
- [ ] · **[RB-ACC-002] Rebuild backup/export/import and recovery** <!-- review:7ce1b0f4d927e61c8c5d:0 -->
- [ ] · **[RB-ACC-003] Complete global UX and support mechanisms** <!-- review:e3934da4eee850e31765:0 -->
- [ ] · **[RB-OPS-001] Make clean-checkout builds reproducible** <!-- review:13859d210efcf67c8915:0 -->
- [ ] · **[RB-OPS-002] Adopt the primary shared ESLint package** <!-- review:20c66ea0756594c79a52:0 -->
- [ ] · **[RB-OPS-003] Simplify and validate test commands** <!-- review:b1719b6227cf817de703:0 -->
- [ ] · **[RB-OPS-004] Improve CI feedback and required checks** <!-- review:46647c7ecaedc05892af:0 -->
- [ ] · **[RB-OPS-005] Configure review, provenance and promotion** <!-- review:4eb4fa8a2ec2112348d9:0 -->
- [ ] · **[RB-OPS-006] Package and deploy to the LAN-only NAS** <!-- review:1495bca8acf070f578bd:0 -->
- [ ] · **[RB-OPS-007] Automate Monday parser operations** <!-- review:06fd9f545abaf703e079:0 -->
- [ ] · **[RB-OPS-008] Plan remote launch as a later gated release** <!-- review:d27aec41c9033f87fc46:0 -->
- [ ] · **[RB-CUT-001] Complete file-by-file review and parity sign-off** <!-- review:b5af703b27cf090c6f0c:0 -->
- [ ] · **[RB-CUT-002] Rehearse final migration and rollback** <!-- review:b0b8a6fc52f195ce29c5:0 -->
- [ ] · **[RB-CUT-003] Retire the old implementation safely** <!-- review:402eccddbfbae3ff9cc7:0 -->
- [ ] · **[RB-CUT-004] Publish durable documentation and maintenance tasks** <!-- review:5e4d34a515797d357a08:0 -->

</details>

[Contents](#contents)

## Main checklist in dependency order

### AR-T01

01 - Data Types: Game Overview first

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ar-t01-001"></a>
- [ ] **[AR-T01-001] Record the existing GameDocument and GameRegistration baseline**
  - Sequence: 1. Priority: p1.
  - After: Start here.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Read the current GameDocument and GameRegistration declarations.
  - Record the existing fields without resetting their completed baseline.
<!-- notes:AR-T01-001 -->
Reviewed 2026-12-08: games.type.ts imports GameFeature and GameVisibility from games.enum.ts. Consumers, editor bindings, access checks and validators use the enum values. Farming remains supported. JSON/database values remain unchanged, so no data migration is required. Both files and their declarations are marked reviewed in data-types-tracker.md. Validation: 983 tests passed; middleware/parser type checks and UI production build passed; modified files have no lint errors. Repository lint has an unrelated no-bitwise error in projects/data-parser/src/sync/browser-source.ts:124. Remaining unknown content arrays and broader contract refactoring remain open; this review does not complete the Game Overview phase.
  Version review 2026-12-09: projects/lib/types/version.type.ts now documents the Version object and its title, optional versionNumber, optional releaseDate, and parsed patch-notes URL. The declaration and file are marked reviewed in data-types-tracker.md. Field types and optionality are unchanged; no runtime or database migration is required. This documentation review does not complete the broader Game Overview refactor.
<!-- /notes:AR-T01-001 -->

<a id="task-ar-t01-002"></a>
- [ ] **[AR-T01-002] Document the game configuration ownership boundary**
  - Sequence: 2. Priority: p1.
  - After: AR-T01-001.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Map the stored game document to its API responses.
  - Identify the owner of game identity, configuration and derived display values.
  - Record the contract boundary before changing consumers.
<!-- notes:AR-T01-002 -->
_Add evidence or decisions here._
<!-- /notes:AR-T01-002 -->

<a id="task-ar-t01-003"></a>
- [ ] **[AR-T01-003] Replace unknown game content arrays with domain contracts**
  - Sequence: 3. Priority: p1.
  - After: AR-T01-002.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Match each content array to an existing domain type.
  - Replace unknown[] in GameDocument.content.
  - Update validators and affected imports.
  - Round-trip representative saved documents.
<!-- notes:AR-T01-003 -->
_Add evidence or decisions here._
<!-- /notes:AR-T01-003 -->

<a id="task-ar-t01-004"></a>
- [ ] **[AR-T01-004] Separate omitted features from empty enabled features**
  - Sequence: 4. Priority: p1.
  - After: AR-T01-003.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Define missing feature keys as disabled.
  - Preserve empty arrays for enabled features.
  - Test enabling and disabling without deleting content.
<!-- notes:AR-T01-004 -->
_Add evidence or decisions here._
<!-- /notes:AR-T01-004 -->

<a id="task-ar-t01-005"></a>
- [ ] **[AR-T01-005] Normalize game and feature visibility semantics**
  - Sequence: 5. Priority: p1.
  - After: AR-T01-004.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Define game visibility and feature visibility separately.
  - Check feature-map keys against embedded feature values.
  - Update the shared declarations and API validators.
<!-- notes:AR-T01-005 -->
_Add evidence or decisions here._
<!-- /notes:AR-T01-005 -->

<a id="task-ar-t01-006"></a>
- [ ] **[AR-T01-006] Specify revision and schema version meanings**
  - Sequence: 6. Priority: p1.
  - After: AR-T01-005.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Name configuration, content and schema revisions.
  - Identify which revision protects each write.
  - Add stale-write fixtures for those boundaries.
<!-- notes:AR-T01-006 -->
_Add evidence or decisions here._
<!-- /notes:AR-T01-006 -->

<a id="task-ar-t01-007"></a>
- [ ] **[AR-T01-007] Keep game version values as strings**
  - Sequence: 7. Priority: p1.
  - After: AR-T01-006.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Keep version identifiers as strings.
  - Test 1.0, 1.10 and named versions.
  - Preserve unknown release dates without inventing a value.
<!-- notes:AR-T01-007 -->
_Add evidence or decisions here._
<!-- /notes:AR-T01-007 -->

<a id="task-ar-t01-008"></a>
- [ ] **[AR-T01-008] Design a reversible game-document migration**
  - Sequence: 8. Priority: p1.
  - After: AR-T01-007.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Specify old-to-new field mappings.
  - Create dry-run and rollback fixtures.
  - Preserve game IDs, content IDs and personal progress.
  - Require a verified backup before applying real data changes.
<!-- notes:AR-T01-008 -->
_Add evidence or decisions here._
<!-- /notes:AR-T01-008 -->

<a id="task-ar-t01-009"></a>
- [ ] **[AR-T01-009] Align game document runtime validation and serialization**
  - Sequence: 9. Priority: p1.
  - After: AR-T01-008.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Align runtime validation with the agreed types.
  - Reject invalid feature keys and visibility values.
  - Round-trip persistence and API payloads.
<!-- notes:AR-T01-009 -->
_Add evidence or decisions here._
<!-- /notes:AR-T01-009 -->

<a id="task-ar-t01-010"></a>
- [ ] **[AR-T01-010] GATE review every Game Overview contract consumer**
  - Sequence: 10. Priority: p1.
  - After: AR-T01-009.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Review every listed Game Overview consumer.
  - Run relevant migration and compatibility tests.
  - Run project type checks.
  - Record decisions in the type tracker and current implementation status.
<!-- notes:AR-T01-010 -->
_Add evidence or decisions here._
<!-- /notes:AR-T01-010 -->

### AR-T02

02 - Data Types: shared content and account contracts

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ar-t02-001"></a>
- [ ] **[AR-T02-001] Inventory every shared type and declaration export**
  - Sequence: 11. Priority: p1.
  - After: AR-T01-010.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - List exported declarations in every type file.
  - Record consumers and supporting validators.
  - Identify duplicate names and mixed responsibilities.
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

<a id="task-ar-t02-002"></a>
- [ ] **[AR-T02-002] Split shared definitions from personal instances**
  - Sequence: 12. Priority: p1.
  - After: AR-T01-010, AR-T02-001.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Separate shared definitions from account instances.
  - Document the owner of every stored field.
  - Test that shared imports cannot overwrite personal state.
<!-- notes:AR-T02-002 -->
_Add evidence or decisions here._
<!-- /notes:AR-T02-002 -->

<a id="task-ar-t02-003"></a>
- [ ] **[AR-T02-003] Name canonical material and inventory contracts**
  - Sequence: 13. Priority: p1.
  - After: AR-T01-010, AR-T02-002.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Define material identities, quantities and categories.
  - Separate catalog definitions from owned counts.
  - Document any temporary Entry adapters.
<!-- notes:AR-T02-003 -->
_Add evidence or decisions here._
<!-- /notes:AR-T02-003 -->

<a id="task-ar-t02-004"></a>
- [ ] **[AR-T02-004] Name weapon and equipment definition and instance contracts**
  - Sequence: 14. Priority: p1.
  - After: AR-T01-010, AR-T02-003.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Reuse existing equipment definitions and owned-copy IDs.
  - Separate weapon definitions from equipped instances.
  - Express game-specific slot and progression rules.
<!-- notes:AR-T02-004 -->
_Add evidence or decisions here._
<!-- /notes:AR-T02-004 -->

<a id="task-ar-t02-005"></a>
- [ ] **[AR-T02-005] Normalize character definition and collection contracts**
  - Sequence: 15. Priority: p1.
  - After: AR-T01-010, AR-T02-004.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Separate shared character definitions from personal builds.
  - Review artwork, skills, ranks and experience costs against the shared character rules.
  - Round-trip incomplete imports through unrelated saves.
  - Preserve metadata, artwork, role IDs and review flags when rarity is unknown.
  - Preserve story and planner character references.
<!-- notes:AR-T02-005 -->
2026-12-14 - Migrated character cards, filters and details to feature-local display types. Cards emit IDs and use ownership and goal enums. Verified artwork fallbacks, classification filters and level progress. Follow the [character data unification checklist](character-unification.md) for contract design and mapping. 2026-12-15 - Removed character-editor.type.ts and migrated all imports. Covered rank IDs, EXP, rarity, skill types and equipment restrictions with round-trip tests.
<!-- /notes:AR-T02-005 -->

<a id="task-ar-t02-006"></a>
- [ ] **[AR-T02-006] Normalize event definition and occurrence contracts**
  - Sequence: 16. Priority: p1.
  - After: AR-T01-010, AR-T02-005.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Review canonical events.type.ts, enum authority and current consumers.
  - Separate broad type, subtype, recurrence, availability and retention.
  - Specify definitions, occurrences, server reset clocks and personal assignments.
  - Define per-game classification labels and source mappings.
  - Reuse stable content groups and row IDs for event objectives.
  - Preserve migration backups and read-only guest-progress recovery.
<!-- notes:AR-T02-006 -->
2026-12-10: Completed events.type.ts review.
- Event, EventClassification and EventSchedule are marked reviewed in data-types-tracker.md.
- Review covers the shared event definition, classification, current-occurrence schedule and reset-clock fields.
- Broader event mapping/content review and shared-type refactoring tasks remain open.
<!-- /notes:AR-T02-006 -->

<a id="task-ar-t02-007"></a>
- [ ] **[AR-T02-007] Normalize quest group route and completion contracts**
  - Sequence: 17. Priority: p1.
  - After: AR-T01-010, AR-T02-006.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Define row, header and route identities.
  - Define requirements and progression roles.
  - Preserve stored completion keys through adapters.
<!-- notes:AR-T02-007 -->
_Add evidence or decisions here._
<!-- /notes:AR-T02-007 -->

<a id="task-ar-t02-008"></a>
- [ ] **[AR-T02-008] Normalize team plan farming and dashboard contracts**
  - Sequence: 18. Priority: p1.
  - After: AR-T01-010, AR-T02-007.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Separate team definitions, plans and farming projections.
  - Identify editable account goals.
  - Keep calculated shortages out of authoritative inventory counts.
<!-- notes:AR-T02-008 -->
_Add evidence or decisions here._
<!-- /notes:AR-T02-008 -->

<a id="task-ar-t02-009"></a>
- [ ] **[AR-T02-009] Validate account revision and conflict response contracts**
  - Sequence: 19. Priority: p1.
  - After: AR-T01-010, AR-T02-008.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Define revision fields on write requests.
  - Define recoverable conflict responses.
  - Keep ownership authority on the server.
<!-- notes:AR-T02-009 -->
_Add evidence or decisions here._
<!-- /notes:AR-T02-009 -->

<a id="task-ar-t02-010"></a>
- [ ] **[AR-T02-010] GATE publish the shared content contract map**
  - Sequence: 20. Priority: p1.
  - After: AR-T01-010, AR-T02-009.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Review every shared declaration and listed consumer.
  - Link each boundary type to its runtime validator.
  - Run old-save compatibility fixtures.
  - Publish the agreed contract map.
<!-- notes:AR-T02-010 -->
_Add evidence or decisions here._
<!-- /notes:AR-T02-010 -->

### AR-T03

03 - Data Types: location, constants and runtime boundaries

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ar-t03-001"></a>
- [ ] **[AR-T03-001] Agree domain folder and naming conventions**
  - Sequence: 21. Priority: p1.
  - After: AR-T02-010.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Choose domain folders for declarations and constants.
  - Choose locations for pure helpers and adapters.
  - Record naming rules before moving files.
<!-- notes:AR-T03-001 -->
_Add evidence or decisions here._
<!-- /notes:AR-T03-001 -->

<a id="task-ar-t03-002"></a>
- [ ] **[AR-T03-002] Move declarations into owned lib domains incrementally**
  - Sequence: 22. Priority: p1.
  - After: AR-T02-010, AR-T03-001.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Move one domain at a time.
  - Update imports and public exports.
  - Retain temporary compatibility shims where required.
<!-- notes:AR-T03-002 -->
_Add evidence or decisions here._
<!-- /notes:AR-T03-002 -->

<a id="task-ar-t03-003"></a>
- [ ] **[AR-T03-003] Separate compatibility Entry from canonical models**
  - Sequence: 23. Priority: p1.
  - After: AR-T02-010, AR-T03-002.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - List remaining Entry consumers.
  - Move each consumer through an explicit adapter.
  - Give the compatibility type an evidence-based retirement condition.
<!-- notes:AR-T03-003 -->
_Add evidence or decisions here._
<!-- /notes:AR-T03-003 -->

<a id="task-ar-t03-004"></a>
- [ ] **[AR-T03-004] Consolidate duplicate constants and enum terminology**
  - Sequence: 24. Priority: p1.
  - After: AR-T02-010, AR-T03-003.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Find repeated feature, event, icon and date definitions.
  - Choose one authority for each concern.
  - Update consumers and remove proven duplicates.
<!-- notes:AR-T03-004 -->
_Add evidence or decisions here._
<!-- /notes:AR-T03-004 -->

<a id="task-ar-t03-005"></a>
- [ ] **[AR-T03-005] Review type barrels and import cycles**
  - Sequence: 25. Priority: p1.
  - After: AR-T02-010, AR-T03-004.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Review barrel exports.
  - Check import cycles.
  - Keep backend and Angular runtime code out of shared declarations.
<!-- notes:AR-T03-005 -->
_Add evidence or decisions here._
<!-- /notes:AR-T03-005 -->

<a id="task-ar-t03-006"></a>
- [ ] **[AR-T03-006] Make boundary validation authoritative**
  - Sequence: 26. Priority: p1.
  - After: AR-T02-010, AR-T03-005.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Identify external JSON, storage and database boundaries.
  - Validate unknown input at each boundary.
  - Replace unchecked casts with validated conversions.
<!-- notes:AR-T03-006 -->
_Add evidence or decisions here._
<!-- /notes:AR-T03-006 -->

<a id="task-ar-t03-007"></a>
- [ ] **[AR-T03-007] Replace unsafe any and misleading unknown casts**
  - Sequence: 27. Priority: p1.
  - After: AR-T02-010, AR-T03-006.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Find unsafe any values and unknown-to-domain assertions.
  - Add narrow predicates for external payloads.
  - Keep unresolved payloads unknown until validated.
<!-- notes:AR-T03-007 -->
_Add evidence or decisions here._
<!-- /notes:AR-T03-007 -->

<a id="task-ar-t03-008"></a>
- [ ] **[AR-T03-008] Keep per-game rules data-driven**
  - Sequence: 28. Priority: p1.
  - After: AR-T02-010, AR-T03-007.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Move per-game limits and progression rules into shared configuration.
  - Remove duplicated UI assumptions.
  - Test unsupported and missing-rule cases.
<!-- notes:AR-T03-008 -->
_Add evidence or decisions here._
<!-- /notes:AR-T03-008 -->

<a id="task-ar-t03-009"></a>
- [ ] **[AR-T03-009] Update aliases build configs and type-check scopes**
  - Sequence: 29. Priority: p1.
  - After: AR-T02-010, AR-T03-008.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Verify @lib and @common resolution in each project.
  - Update lint and test TSConfigs after moves.
  - Check the packaged application and parser imports.
<!-- notes:AR-T03-009 -->
_Add evidence or decisions here._
<!-- /notes:AR-T03-009 -->

<a id="task-ar-t03-010"></a>
- [ ] **[AR-T03-010] GATE close the declaration and constants pass**
  - Sequence: 30. Priority: p1.
  - After: AR-T02-010, AR-T03-009.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Review the declaration and constant file lists.
  - Run lint, type checks, tests and builds.
  - Record unresolved compatibility exceptions.
  - Approve stable contracts before parser or feature refactoring.
<!-- notes:AR-T03-010 -->
_Add evidence or decisions here._
<!-- /notes:AR-T03-010 -->

### AR-LNT

04 - Shared personal ESLint configuration

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ar-lnt-001"></a>
- [ ] **[AR-LNT-001] Record the shared ESLint package as the primary rule source**
  - Sequence: 31. Priority: p2.
  - After: AR-T03-010.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Use ../eslint-config-personal as the development source.
  - Record its existing exports and installed-version differences.
  - Keep the application config as a thin adapter.
<!-- notes:AR-LNT-001 -->
_Add evidence or decisions here._
<!-- /notes:AR-LNT-001 -->

<a id="task-ar-lnt-002"></a>
- [ ] **[AR-LNT-002] Make shared-config installation reproducible**
  - Sequence: 32. Priority: p2.
  - After: AR-T03-010, AR-LNT-001.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Choose a published version or immutable Git commit.
  - Update package.json and package-lock.json.
  - Prove npm ci works without the sibling checkout or personal SSH state.
<!-- notes:AR-LNT-002 -->
_Add evidence or decisions here._
<!-- /notes:AR-LNT-002 -->

<a id="task-ar-lnt-003"></a>
- [ ] **[AR-LNT-003] Update shared package dependencies and compatibility**
  - Sequence: 33. Priority: p2.
  - After: AR-T03-010, AR-LNT-002.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Align supported ESLint, TypeScript, angular-eslint and JSDoc versions.
  - Declare directly imported packages.
  - Test the exported config arrays before adopting them.
<!-- notes:AR-LNT-003 -->
_Add evidence or decisions here._
<!-- /notes:AR-LNT-003 -->

<a id="task-ar-lnt-004"></a>
- [ ] **[AR-LNT-004] Scope Angular rules to the Angular app**
  - Sequence: 34. Priority: p2.
  - After: AR-T03-010, AR-LNT-003.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Apply Angular presets only to guides-app TypeScript and templates.
  - Keep inline-template extraction.
  - Override app selector defaults with the existing gg conventions.
<!-- notes:AR-LNT-004 -->
_Add evidence or decisions here._
<!-- /notes:AR-LNT-004 -->

<a id="task-ar-lnt-005"></a>
- [ ] **[AR-LNT-005] Preserve typed linting for every TypeScript project**
  - Sequence: 35. Priority: p2.
  - After: AR-T03-010, AR-LNT-004.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Set tsconfigRootDir in the consumer.
  - Test shared lib, common, middleware, parser and UI TSConfigs.
  - Include tests.
  - Keep type-aware checking enabled.
<!-- notes:AR-LNT-005 -->
_Add evidence or decisions here._
<!-- /notes:AR-LNT-005 -->

<a id="task-ar-lnt-006"></a>
- [ ] **[AR-LNT-006] Provide the correct Vitest and Node test adapters**
  - Sequence: 36. Priority: p2.
  - After: AR-T03-010, AR-LNT-005.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Add a Vitest export to the shared package.
  - Scope Vitest globals and rules to Vitest files.
  - Keep Node test files separate.
  - Do not import the Jest preset here.
<!-- notes:AR-LNT-006 -->
_Add evidence or decisions here._
<!-- /notes:AR-LNT-006 -->

<a id="task-ar-lnt-007"></a>
- [ ] **[AR-LNT-007] Keep local boundary and environment rules explicit**
  - Sequence: 37. Priority: p2.
  - After: AR-T03-010, AR-LNT-006.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Retain project-boundaries.mjs after shared presets.
  - Define Node and browser globals by file scope.
  - Exclude dependencies, builds, databases, backups and caches.
<!-- notes:AR-LNT-007 -->
_Add evidence or decisions here._
<!-- /notes:AR-LNT-007 -->

<a id="task-ar-lnt-008"></a>
- [ ] **[AR-LNT-008] Replace copied application rules with narrow overrides**
  - Sequence: 38. Priority: p2.
  - After: AR-T03-010, AR-LNT-007.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Import the shared root and Angular exports.
  - Remove duplicate local rule blocks.
  - Document each remaining override and its owner.
<!-- notes:AR-LNT-008 -->
_Add evidence or decisions here._
<!-- /notes:AR-LNT-008 -->

<a id="task-ar-lnt-009"></a>
- [ ] **[AR-LNT-009] Resolve rule failures without hiding correctness problems**
  - Sequence: 39. Priority: p2.
  - After: AR-T03-010, AR-LNT-008.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Fix parser and project-association failures first.
  - Apply the agreed shared style rules in isolated changes.
  - Record warnings explicitly.
  - Do not disable required CI failures.
<!-- notes:AR-LNT-009 -->
_Add evidence or decisions here._
<!-- /notes:AR-LNT-009 -->

<a id="task-ar-lnt-010"></a>
- [ ] **[AR-LNT-010] GATE accept the shared ESLint integration**
  - Sequence: 40. Priority: p1.
  - After: AR-T03-010, AR-LNT-009.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Print effective configs for representative files.
  - Run lint, type checks, tests and builds.
  - Verify clean installation and no Jest-only rules in this app.
<!-- notes:AR-LNT-010 -->
_Add evidence or decisions here._
<!-- /notes:AR-LNT-010 -->

### GL-BAS

01 - Release baseline, branches and ownership

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-gl-bas-001"></a>
- [ ] **[GL-BAS-001] Record the accepted current project baseline**
  - Sequence: 41. Priority: p2.
  - After: AR-LNT-010.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Use the current checkout, working tree and cached branch refs.
  - Do not require synchronization with an older snapshot.
  - Keep existing user changes.
<!-- notes:GL-BAS-001 -->
_Add evidence or decisions here._
<!-- /notes:GL-BAS-001 -->

<a id="task-gl-bas-002"></a>
- [ ] **[GL-BAS-002] Back up code configuration data and uploaded media**
  - Sequence: 42. Priority: p2.
  - After: AR-LNT-010, GL-BAS-001.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Private checksummed recovery copies include DB, asset bytes/metadata, configuration contract and current release.
  - restoration is rehearsed before cleanup.
<!-- notes:GL-BAS-002 -->
_Add evidence or decisions here._
<!-- /notes:GL-BAS-002 -->

<a id="task-gl-bas-003"></a>
- [ ] **[GL-BAS-003] Record the accepted branch and deployment state**
  - Sequence: 43. Priority: p1.
  - After: AR-LNT-010, GL-BAS-002.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Use the current branch layout as the baseline.
  - Record the existing NAS MongoDB deployment.
  - Record the app and parsers as not deployed.
  - Treat remote-tracking refs as cached observations.
  - Verify hosted rules later in GL-CI.
<!-- notes:GL-BAS-003 -->
MongoDB is deployed on the NAS. The application, data parsers and deployment automation have not been deployed. Preserve the existing database and its data.
<!-- /notes:GL-BAS-003 -->

<a id="task-gl-bas-004"></a>
- [ ] **[GL-BAS-004] Document main as the production target**
  - Sequence: 44. Priority: p2.
  - After: AR-LNT-010, GL-BAS-003.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Keep the current branches.
  - Point future production releases at main.
  - Record required trigger changes.
  - Do not merge, delete or rename branches just to recreate an older plan.
<!-- notes:GL-BAS-004 -->
_Add evidence or decisions here._
<!-- /notes:GL-BAS-004 -->

<a id="task-gl-bas-005"></a>
- [ ] **[GL-BAS-005] Define dev and AI branch integration policy**
  - Sequence: 45. Priority: p2.
  - After: AR-LNT-010, GL-BAS-004.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Human feature branches and AI/agent branches merge through reviewed PRs into dev, then one protected dev-to-main promotion path.
<!-- notes:GL-BAS-005 -->
_Add evidence or decisions here._
<!-- /notes:GL-BAS-005 -->

<a id="task-gl-bas-006"></a>
- [ ] **[GL-BAS-006] Define code and data release boundaries**
  - Sequence: 46. Priority: p2.
  - After: AR-LNT-010, GL-BAS-005.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Separate app image, schema migrations, parser releases, shared catalog publication and personal DB recovery with independent rollback conditions.
<!-- notes:GL-BAS-006 -->
_Add evidence or decisions here._
<!-- /notes:GL-BAS-006 -->

<a id="task-gl-bas-007"></a>
- [ ] **[GL-BAS-007] Set launch scope and readiness criteria**
  - Sequence: 47. Priority: p2.
  - After: AR-LNT-010, GL-BAS-006.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Ready games/features, supported devices, reviewer group, data quality thresholds and release-blocking defects are agreed explicitly.
<!-- notes:GL-BAS-007 -->
_Add evidence or decisions here._
<!-- /notes:GL-BAS-007 -->

<a id="task-gl-bas-008"></a>
- [ ] **[GL-BAS-008] Set maintenance budget and recovery targets**
  - Sequence: 48. Priority: p2.
  - After: AR-LNT-010, GL-BAS-007.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Owners choose acceptable spend, RPO/RTO, backup retention, maintenance windows and support capacity before selecting paid providers.
<!-- notes:GL-BAS-008 -->
_Add evidence or decisions here._
<!-- /notes:GL-BAS-008 -->

<a id="task-gl-bas-009"></a>
- [ ] **[GL-BAS-009] Create release and decision records**
  - Sequence: 49. Priority: p2.
  - After: AR-LNT-010, GL-BAS-008.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Current SHA, environment, image digests, DB/schema versions, chosen providers and operational owners have one maintained location.
<!-- notes:GL-BAS-009 -->
_Add evidence or decisions here._
<!-- /notes:GL-BAS-009 -->

<a id="task-gl-bas-010"></a>
- [ ] **[GL-BAS-010] GATE approve a recoverable baseline**
  - Sequence: 50. Priority: p1.
  - After: AR-LNT-010, GL-BAS-009.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - All baseline evidence is recorded and restore results meet agreed targets.
  - no branches or live data are deleted as a planning action.
<!-- notes:GL-BAS-010 -->
_Add evidence or decisions here._
<!-- /notes:GL-BAS-010 -->

### GL-ID

02 - Human, AI and automation provenance

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-gl-id-001"></a>
- [ ] **[GL-ID-001] Define an explicit change-origin declaration**
  - Sequence: 51. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - PR templates require human, AI-assisted or agent-generated origin, tools/model where relevant, human reviewer and validation evidence.
<!-- notes:GL-ID-001 -->
_Add evidence or decisions here._
<!-- /notes:GL-ID-001 -->

<a id="task-gl-id-002"></a>
- [ ] **[GL-ID-002] Keep authorship distinct from assistance metadata**
  - Sequence: 52. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-001.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Real authors and co-authors remain accurate.
  - AI assistance is declared in PR/trailer metadata without impersonating users or relying on branch names.
<!-- notes:GL-ID-002 -->
_Add evidence or decisions here._
<!-- /notes:GL-ID-002 -->

<a id="task-gl-id-003"></a>
- [ ] **[GL-ID-003] Use dedicated automation service identities**
  - Sequence: 53. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-002.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Bots/GitHub Apps have narrowly scoped credentials and auditable ownership separate from human signing and deployment credentials.
<!-- notes:GL-ID-003 -->
_Add evidence or decisions here._
<!-- /notes:GL-ID-003 -->

<a id="task-gl-id-004"></a>
- [ ] **[GL-ID-004] Label AI work and human maintenance consistently**
  - Sequence: 54. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-003.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Labels and optional trailers can be machine-validated.
  - mixed-origin PRs remain representable and human overrides require a reason.
<!-- notes:GL-ID-004 -->
_Add evidence or decisions here._
<!-- /notes:GL-ID-004 -->

<a id="task-gl-id-005"></a>
- [ ] **[GL-ID-005] Make origin metadata survive merges and releases**
  - Sequence: 55. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-004.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Squash/merge policies retain PR origin and reviewer links in release records.
  - branch deletion does not erase provenance.
<!-- notes:GL-ID-005 -->
_Add evidence or decisions here._
<!-- /notes:GL-ID-005 -->

<a id="task-gl-id-006"></a>
- [ ] **[GL-ID-006] Enforce review based on risk rather than origin alone**
  - Sequence: 56. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-005.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - AI and human changes pass the same checks.
  - schema/auth/deployment changes require an accountable human review regardless of author.
<!-- notes:GL-ID-006 -->
_Add evidence or decisions here._
<!-- /notes:GL-ID-006 -->

<a id="task-gl-id-007"></a>
- [ ] **[GL-ID-007] Evaluate CodeRabbit as advisory review with clear ownership**
  - Sequence: 57. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-006.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Confirm integration/privacy/settings and false-positive handling.
  - automated review does not substitute for required human decisions.
<!-- notes:GL-ID-007 -->
_Add evidence or decisions here._
<!-- /notes:GL-ID-007 -->

<a id="task-gl-id-008"></a>
- [ ] **[GL-ID-008] Restrict privileged workflow execution paths**
  - Sequence: 58. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-007.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Review pull_request_target, forks, checkout, token permissions and untrusted script execution before enabling unattended automation.
<!-- notes:GL-ID-008 -->
_Add evidence or decisions here._
<!-- /notes:GL-ID-008 -->

<a id="task-gl-id-009"></a>
- [ ] **[GL-ID-009] Test provenance policy and exceptions end to end**
  - Sequence: 59. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-008.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Human, AI-assisted, bot and mixed-author sample PRs record attribution and pass/fail the intended checks without forged identities.
<!-- notes:GL-ID-009 -->
_Add evidence or decisions here._
<!-- /notes:GL-ID-009 -->

<a id="task-gl-id-010"></a>
- [ ] **[GL-ID-010] GATE trace a change from author to deployed artifact**
  - Sequence: 60. Priority: p1.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-009.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - A selected release maps its commit, PR, AI declaration, human approval, CI run and artifact digest in an auditable record.
<!-- notes:GL-ID-010 -->
_Add evidence or decisions here._
<!-- /notes:GL-ID-010 -->

### GL-CI

03 - Existing build pipeline and protected promotion

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-gl-ci-001"></a>
- [ ] **[GL-CI-001] Record existing CI and promotion workflow capabilities**
  - Sequence: 61. Priority: p2.
  - After: GL-ID-010, AR-LNT-010.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Source inspection confirms lint/test/build, workflow validation, dependency review, separate browser integration and opt-in auto-merge.
  - remote enforcement remains unverified.
<!-- notes:GL-CI-001 -->
_Add evidence or decisions here._
<!-- /notes:GL-CI-001 -->

<a id="task-gl-ci-002"></a>
- [ ] **[GL-CI-002] Reproduce the declared Node npm and lockfile toolchain**
  - Sequence: 62. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-001.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Clean checkout and npm ci work on the supported runner/image.
  - dependency changes are deliberate and browser image/package versions match.
<!-- notes:GL-CI-002 -->
_Add evidence or decisions here._
<!-- /notes:GL-CI-002 -->

<a id="task-gl-ci-003"></a>
- [ ] **[GL-CI-003] Make all required gates execute for the exact candidate SHA**
  - Sequence: 63. Priority: p1.
  - After: GL-ID-010, AR-LNT-010, GL-CI-002.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Unit/type/lint/build/security/browser checks cover PR, merge-group and merged-main paths.
  - skipped/cancelled/stale runs cannot count as success.
<!-- notes:GL-CI-003 -->
_Add evidence or decisions here._
<!-- /notes:GL-CI-003 -->

<a id="task-gl-ci-004"></a>
- [ ] **[GL-CI-004] Include parser fixtures and browser integration in release gating**
  - Sequence: 64. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-003.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Real auth validation, disposable MongoDB, isolated progress/backups/uploads and cleanup checks remain required and produce artifacts on failure.
<!-- notes:GL-CI-004 -->
_Add evidence or decisions here._
<!-- /notes:GL-CI-004 -->

<a id="task-gl-ci-005"></a>
- [ ] **[GL-CI-005] Review runner OS action pinning caches and secrets**
  - Sequence: 65. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-004.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Supported OS images, pinned action revisions, least privilege, lockfile caches and dependency/security scans have maintained update policies.
<!-- notes:GL-CI-005 -->
_Add evidence or decisions here._
<!-- /notes:GL-CI-005 -->

<a id="task-gl-ci-006"></a>
- [ ] **[GL-CI-006] Verify branch rulesets on the actual repository**
  - Sequence: 66. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-005.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Required reviews/check contexts, force-push restrictions and bypass roles are tested against a deliberately failing PR.
<!-- notes:GL-CI-006 -->
_Add evidence or decisions here._
<!-- /notes:GL-CI-006 -->

<a id="task-gl-ci-007"></a>
- [ ] **[GL-CI-007] Implement safe dev-to-main automatic promotion**
  - Sequence: 67. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-006.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - A protected promotion PR uses match-head SHA and required checks/reviews.
  - no direct push or blanket admin bypass replaces approval gates.
<!-- notes:GL-CI-007 -->
_Add evidence or decisions here._
<!-- /notes:GL-CI-007 -->

<a id="task-gl-ci-008"></a>
- [ ] **[GL-CI-008] Verify automation trigger and token behavior**
  - Sequence: 68. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-007.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Chosen App/token identity actually triggers subsequent checks and deployments.
  - same-repo restrictions and no privileged PR checkout are tested.
<!-- notes:GL-CI-008 -->
_Add evidence or decisions here._
<!-- /notes:GL-CI-008 -->

<a id="task-gl-ci-009"></a>
- [ ] **[GL-CI-009] Build scan and publish immutable release artifacts**
  - Sequence: 69. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-008.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - App/parser images, SBOM, checksums and provenance are keyed to verified SHA/digest.
  - failed scans or tests block publication.
<!-- notes:GL-CI-009 -->
_Add evidence or decisions here._
<!-- /notes:GL-CI-009 -->

<a id="task-gl-ci-010"></a>
- [ ] **[GL-CI-010] GATE rehearse success failure hotfix and rollback promotion**
  - Sequence: 70. Priority: p1.
  - After: GL-ID-010, AR-LNT-010, GL-CI-009.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Failed dev stays unmerged, passing reviewed dev promotes, a main hotfix returns to dev and the previous tested artifact remains deployable.
<!-- notes:GL-CI-010 -->
_Add evidence or decisions here._
<!-- /notes:GL-CI-010 -->

### AI-LEG

01 - AI implementation discipline and legacy cleanup

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ai-leg-001"></a>
- [ ] **[AI-LEG-001] Record existing feature implementations before extending them**
  - Sequence: 71. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Inventory, character catalog/builds, owned equipment, teams and farming are mapped to their current code/docs.
  - no working feature is scheduled for blind replacement.
<!-- notes:AI-LEG-001 -->
_Add evidence or decisions here._
<!-- /notes:AI-LEG-001 -->

<a id="task-ai-leg-002"></a>
- [ ] **[AI-LEG-002] Create reviewed AI-sized implementation briefs**
  - Sequence: 72. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-001.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Each feature slice names allowed files, contracts, invariants, acceptance fixtures, prohibited changes and a human reviewer.
<!-- notes:AI-LEG-002 -->
_Add evidence or decisions here._
<!-- /notes:AI-LEG-002 -->

<a id="task-ai-leg-003"></a>
- [ ] **[AI-LEG-003] Create safe branch and checkpoint practices**
  - Sequence: 73. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-002.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - AI changes use an isolated scoped branch/PR, preserve user edits, declare assistance and avoid committing credentials, data files or generated output.
<!-- notes:AI-LEG-003 -->
_Add evidence or decisions here._
<!-- /notes:AI-LEG-003 -->

<a id="task-ai-leg-004"></a>
- [ ] **[AI-LEG-004] Map every legacy module to consumers and replacements**
  - Sequence: 74. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-003.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Active imports, migrations, compatibility shims and retained historical evidence are distinguished before code deletion.
<!-- notes:AI-LEG-004 -->
_Add evidence or decisions here._
<!-- /notes:AI-LEG-004 -->

<a id="task-ai-leg-005"></a>
- [ ] **[AI-LEG-005] Move misplaced runtime and declaration code incrementally**
  - Sequence: 75. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-004.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Domain contracts go to lib, pure helpers to common, transport/persistence to middleware and presentation/state to Angular features.
<!-- notes:AI-LEG-005 -->
_Add evidence or decisions here._
<!-- /notes:AI-LEG-005 -->

<a id="task-ai-leg-006"></a>
- [ ] **[AI-LEG-006] Replace monolithic feature entry points with owned modules**
  - Sequence: 76. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-005.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Small slices reduce workspace/editor/parser coupling while preserving public imports and route behavior through adapters.
<!-- notes:AI-LEG-006 -->
_Add evidence or decisions here._
<!-- /notes:AI-LEG-006 -->

<a id="task-ai-leg-007"></a>
- [ ] **[AI-LEG-007] Remove unused files and dependencies with evidence**
  - Sequence: 77. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-006.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Reference checks, asset/database checks and regression results justify each removal.
  - migration/backup code is retained when recovery still depends on it.
<!-- notes:AI-LEG-007 -->
_Add evidence or decisions here._
<!-- /notes:AI-LEG-007 -->

<a id="task-ai-leg-008"></a>
- [ ] **[AI-LEG-008] Mark remaining compatibility code with exit criteria**
  - Sequence: 78. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-007.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Every deprecated/legacy item has a replacement owner and removal condition.
  - ordinary working code is not labelled legacy merely because AI generated it.
<!-- notes:AI-LEG-008 -->
_Add evidence or decisions here._
<!-- /notes:AI-LEG-008 -->

<a id="task-ai-leg-009"></a>
- [ ] **[AI-LEG-009] Require behavioral tests and reviewable diffs**
  - Sequence: 79. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-008.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Tests target data preservation, ownership, domain rules and failure modes.
  - no blanket lint suppression or repository-wide formatting is included.
<!-- notes:AI-LEG-009 -->
_Add evidence or decisions here._
<!-- /notes:AI-LEG-009 -->

<a id="task-ai-leg-010"></a>
- [ ] **[AI-LEG-010] GATE accept the cleanup foundation**
  - Sequence: 80. Priority: p1.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-009.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Human review and clean-checkout checks prove boundaries and recovery.
  - unresolved legacy debt remains as stable-ID tasks rather than disappearing from the plan.
<!-- notes:AI-LEG-010 -->
_Add evidence or decisions here._
<!-- /notes:AI-LEG-010 -->

### AR-PAR

05 - Data Parsers: refactor the existing pipeline

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ar-par-001"></a>
- [ ] **[AR-PAR-001] Record active sync versus legacy parser entry points**
  - Sequence: 81. Priority: p2.
  - After: AR-T03-010, AR-LNT-010.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - main.ts delegates to sync/runner.ts.
  - Unused legacy/parsers has been removed.
  - record the active adapters, fixture coverage and retained browser executable dependencies.
<!-- notes:AR-PAR-001 -->
2026-12-06: main.ts delegates to sync/runner.ts. Active adapters emit canonical Event definitions. The unused legacy parser directory was removed after reference checks.
<!-- /notes:AR-PAR-001 -->

<a id="task-ar-par-002"></a>
- [ ] **[AR-PAR-002] Centralize parser configuration and capability schemas**
  - Sequence: 82. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-001.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Every configuration file maps to a registered game, source list and declared supported capabilities.
  - unknown games fail explicitly.
<!-- notes:AR-PAR-002 -->
_Add evidence or decisions here._
<!-- /notes:AR-PAR-002 -->

<a id="task-ar-par-003"></a>
- [ ] **[AR-PAR-003] Separate browser acquisition from extraction**
  - Sequence: 83. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-002.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Saved source documents can be parsed without network access and extraction functions return structured outcomes.
<!-- notes:AR-PAR-003 -->
_Add evidence or decisions here._
<!-- /notes:AR-PAR-003 -->

<a id="task-ar-par-004"></a>
- [ ] **[AR-PAR-004] Separate normalization reconciliation and persistence**
  - Sequence: 84. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-003.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Adapters emit canonical candidates.
  - reconciliation produces a reviewable change set before import applies it.
<!-- notes:AR-PAR-004 -->
_Add evidence or decisions here._
<!-- /notes:AR-PAR-004 -->

<a id="task-ar-par-005"></a>
- [ ] **[AR-PAR-005] Unify version and release-date extraction**
  - Sequence: 85. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-004.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Configured adapters preserve source meaning, region and precision.
  - absence is reported instead of substituting another version kind silently.
<!-- notes:AR-PAR-005 -->
_Add evidence or decisions here._
<!-- /notes:AR-PAR-005 -->

<a id="task-ar-par-006"></a>
- [ ] **[AR-PAR-006] Make recurring generation deterministic**
  - Sequence: 86. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-005.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - A supplied clock/server calendar generates two months reproducibly, with boundary tests and no duplicate occurrences.
  - Verify one Endfield Daily Activities and Weekly Routine per reset.
  - Check the FGO weekly mission link.
  - Confirm four weekly tasks and alternating Expansion Drills and Extreme Peak resets for Girls Frontline 2.
<!-- notes:AR-PAR-006 -->
_Add evidence or decisions here._
<!-- /notes:AR-PAR-006 -->

<a id="task-ar-par-007"></a>
- [ ] **[AR-PAR-007] Protect catalog and personal data during imports**
  - Sequence: 87. Priority: p1.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-006.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Parser writes cannot modify personal progress, manually owned fields or unrelated shared features.
  - recurring retention is explicitly bounded.
<!-- notes:AR-PAR-007 -->
_Add evidence or decisions here._
<!-- /notes:AR-PAR-007 -->

<a id="task-ar-par-008"></a>
- [ ] **[AR-PAR-008] Make partial source coverage visible**
  - Sequence: 88. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-007.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Empty, blocked, malformed, unpublished and genuinely no-current-events outcomes have different report states and exit policies.
<!-- notes:AR-PAR-008 -->
_Add evidence or decisions here._
<!-- /notes:AR-PAR-008 -->

<a id="task-ar-par-009"></a>
- [ ] **[AR-PAR-009] Retire legacy parser code only after parity evidence**
  - Sequence: 89. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-008.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Each legacy file has a mapped replacement, fixture parity or explicit retirement reason.
  - remove unused dependencies only after reference checks.
<!-- notes:AR-PAR-009 -->
2026-12-06: Removed unused legacy parser implementations and tests. Kept Puppeteer because active browser executable discovery still imports it. Unit suites pass; canonical parser coverage remains active.
<!-- /notes:AR-PAR-009 -->

<a id="task-ar-par-010"></a>
- [ ] **[AR-PAR-010] GATE review every parser file and script**
  - Sequence: 90. Priority: p1.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-009.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - All assigned parser/config/Docker/test files are reviewed.
  - fixtures, type checks, parser browser checks and dry-run preservation tests pass.
<!-- notes:AR-PAR-010 -->
_Add evidence or decisions here._
<!-- /notes:AR-PAR-010 -->

### GL-REL

04 - Release management and changelog lifecycle

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-gl-rel-001"></a>
- [ ] **[GL-REL-001] Define application and data release version policies**
  - Sequence: 91. Priority: p2.
  - After: GL-CI-010, AR-LNT-010.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Choose version rules for web/API/parser artifacts, schema migrations and shared catalog publication.
  - Keep application versions separate from game patch versions.
  - Record ownership and compatibility guarantees.
<!-- notes:GL-REL-001 -->
_Add evidence or decisions here._
<!-- /notes:GL-REL-001 -->

<a id="task-gl-rel-002"></a>
- [ ] **[GL-REL-002] Establish the canonical changelog and preserve history**
  - Sequence: 92. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-001.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Adopt CHANGELOG.md as the canonical file.
  - Migrate CHANGLOG.md without dropping dated entries.
  - Define Unreleased, Added, Changed, Fixed, Deprecated, Removed and Security sections and a reviewer.
<!-- notes:GL-REL-002 -->
_Add evidence or decisions here._
<!-- /notes:GL-REL-002 -->

<a id="task-gl-rel-003"></a>
- [ ] **[GL-REL-003] Collect reviewed change notes with each pull request**
  - Sequence: 93. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-002.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Select one notes workflow such as changesets, release-please or reviewed PR fragments.
  - Require meaningful user-facing changes, migration impact and issue links without exposing secrets or private data.
<!-- notes:GL-REL-003 -->
_Add evidence or decisions here._
<!-- /notes:GL-REL-003 -->

<a id="task-gl-rel-004"></a>
- [ ] **[GL-REL-004] Maintain Unreleased entries during development**
  - Sequence: 94. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-003.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Add notes before merge, review them for accuracy and deduplicate related changes.
  - Keep internal maintenance separate from user-facing changes.
  - An empty release must not fabricate notes.
<!-- notes:GL-REL-004 -->
_Add evidence or decisions here._
<!-- /notes:GL-REL-004 -->

<a id="task-gl-rel-005"></a>
- [ ] **[GL-REL-005] Create immutable version tags and release manifests**
  - Sequence: 95. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-004.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - A release links its version and tag to the exact tested SHA, image digests, checksums, schema compatibility, source/data release IDs and CI evidence.
  - Never reuse a published version or mutable artifact identity.
<!-- notes:GL-REL-005 -->
_Add evidence or decisions here._
<!-- /notes:GL-REL-005 -->

<a id="task-gl-rel-006"></a>
- [ ] **[GL-REL-006] Draft review and publish release notes**
  - Sequence: 96. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-005.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Generate a draft from approved notes and changelog entries, obtain human approval, then publish the release.
  - Move Unreleased entries into a dated version section and record migration and rollback requirements.
<!-- notes:GL-REL-006 -->
_Add evidence or decisions here._
<!-- /notes:GL-REL-006 -->

<a id="task-gl-rel-007"></a>
- [ ] **[GL-REL-007] Track deployment promotion separately from releases**
  - Sequence: 97. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-006.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Promote the same verified artifact through approved destinations without rebuilding.
  - Record environment, version, digest, migration result and health verification.
  - A released artifact is not automatically a successful deployment.
<!-- notes:GL-REL-007 -->
_Add evidence or decisions here._
<!-- /notes:GL-REL-007 -->

<a id="task-gl-rel-008"></a>
- [ ] **[GL-REL-008] Document hotfix rollback and withdrawn-release handling**
  - Sequence: 98. Priority: p1.
  - After: GL-CI-010, AR-LNT-010, GL-REL-007.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Define emergency review, hotfix versioning, merge-back to dev and rollback to a compatible artifact/data state.
  - Record withdrawn releases and corrective notes.
  - never erase published history.
<!-- notes:GL-REL-008 -->
_Add evidence or decisions here._
<!-- /notes:GL-REL-008 -->

<a id="task-gl-rel-009"></a>
- [ ] **[GL-REL-009] Expose release identity and changelog to reviewers**
  - Sequence: 99. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-008.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - The app identifies its version/build and links maintained changes.
  - Feedback includes a redacted release identifier.
  - Changelog publication is independent of game content or personal progress.
<!-- notes:GL-REL-009 -->
_Add evidence or decisions here._
<!-- /notes:GL-REL-009 -->

<a id="task-gl-rel-010"></a>
- [ ] **[GL-REL-010] GATE rehearse the complete release lifecycle**
  - Sequence: 100. Priority: p1.
  - After: GL-CI-010, AR-LNT-010, GL-REL-009.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - A sample PR supplies notes, passes required checks, produces a reviewed changelog/tag/manifest, deploys one immutable artifact and demonstrates rollback and a subsequent hotfix without rewriting history.
<!-- notes:GL-REL-010 -->
_Add evidence or decisions here._
<!-- /notes:GL-REL-010 -->

### DP-CON

01 - Ingestion contracts and source capabilities

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-dp-con-001"></a>
- [ ] **[DP-CON-001] Record the active eight-game parser baseline**
  - Sequence: 101. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Source inspection records runner, profiles and canonical version/events/recurrence commands.
  - Unused legacy parsers are removed.
  - historical live reports remain dated evidence, not current success claims.
<!-- notes:DP-CON-001 -->
_Add evidence or decisions here._
<!-- /notes:DP-CON-001 -->

<a id="task-dp-con-002"></a>
- [ ] **[DP-CON-002] Create a game by capability coverage matrix**
  - Sequence: 102. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-001.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Record version, recurrence, materials, weapons, equipment, characters, collectibles, video discovery, event details and delta support.
  - Distinguish captured evidence, URL comparison and approved imports.
  - Scope variety channels globally without duplicating scans per game.
<!-- notes:DP-CON-002 -->
_Add evidence or decisions here._
<!-- /notes:DP-CON-002 -->

<a id="task-dp-con-003"></a>
- [ ] **[DP-CON-003] Define canonical ingest records and provenance**
  - Sequence: 103. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-002.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Imported candidates carry game ID, source ID/URL, region/language, fetched time, source revision and transformation version outside personal progress.
<!-- notes:DP-CON-003 -->
_Add evidence or decisions here._
<!-- /notes:DP-CON-003 -->

<a id="task-dp-con-004"></a>
- [ ] **[DP-CON-004] Define stable external-to-canonical ID mapping**
  - Sequence: 104. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-003.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Renames, punctuation changes, aliases and localized titles resolve to stable identities instead of generating new records on each scrape.
<!-- notes:DP-CON-004 -->
_Add evidence or decisions here._
<!-- /notes:DP-CON-004 -->

<a id="task-dp-con-005"></a>
- [ ] **[DP-CON-005] Define per-field import ownership and editor locks**
  - Sequence: 105. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-004.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Source-owned, manually curated and derived fields have explicit merge precedence.
  - parser reruns preserve editor overrides.
<!-- notes:DP-CON-005 -->
_Add evidence or decisions here._
<!-- /notes:DP-CON-005 -->

<a id="task-dp-con-006"></a>
- [ ] **[DP-CON-006] Define run manifests and reviewable change sets**
  - Sequence: 106. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-005.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Dry runs produce adds, updates, unchanged, unresolved and retirement candidates with counts, reasons and affected references.
<!-- notes:DP-CON-006 -->
_Add evidence or decisions here._
<!-- /notes:DP-CON-006 -->

<a id="task-dp-con-007"></a>
- [ ] **[DP-CON-007] Version source schemas and extraction fixtures**
  - Sequence: 107. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-006.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Retain dated raw captures and fixture schemas.
  - Test wiki headings, anchored zones, collectible list links and Game8 chapter headers.
  - Missing sections or pagination failures must retain successful checkpoints.
  - Exclude configured reference sections.
<!-- notes:DP-CON-007 -->
_Add evidence or decisions here._
<!-- /notes:DP-CON-007 -->

<a id="task-dp-con-008"></a>
- [ ] **[DP-CON-008] Add selective capability CLI and validation**
  - Sequence: 108. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-007.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Commands can target games/capabilities and validate config before network or DB access.
  - unsupported selections fail clearly.
<!-- notes:DP-CON-008 -->
_Add evidence or decisions here._
<!-- /notes:DP-CON-008 -->

<a id="task-dp-con-009"></a>
- [ ] **[DP-CON-009] Extend runtime validation and storage adapters**
  - Sequence: 109. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-008.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Schema validation rejects malformed candidates and imports through canonical game contracts rather than unknown arrays.
<!-- notes:DP-CON-009 -->
_Add evidence or decisions here._
<!-- /notes:DP-CON-009 -->

<a id="task-dp-con-010"></a>
- [ ] **[DP-CON-010] GATE prove additive import isolation**
  - Sequence: 110. Priority: p1.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-009.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Fixture and disposable-DB runs show idempotence, no personal writes, preservation of unrelated fields and safe rollback manifests for each capability.
<!-- notes:DP-CON-010 -->
_Add evidence or decisions here._
<!-- /notes:DP-CON-010 -->

### AR-EVT

06 - Events Management

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ar-evt-001"></a>
- [ ] **[AR-EVT-001] Map event definitions occurrences and story references**
  - Sequence: 111. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - A single identity map explains dashboard, calendar and story placements without creating duplicate completion records.
<!-- notes:AR-EVT-001 -->
_Add evidence or decisions here._
<!-- /notes:AR-EVT-001 -->

<a id="task-ar-evt-002"></a>
- [ ] **[AR-EVT-002] Centralize date precision and server-day semantics**
  - Sequence: 112. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-001.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Distinguish availability timestamps, labeled calendar dates, server reset clocks and personal assigned dates.
  - Document current 23:59 date-only display behavior.
  - Test DST, server offsets and inclusive boundaries.
  - Renaming EventSchedule must preserve serialized metadata.
  - Test biweekly anchors, reset boundaries and schedule audits against parser output.
<!-- notes:AR-EVT-002 -->
_Add evidence or decisions here._
<!-- /notes:AR-EVT-002 -->

<a id="task-ar-evt-003"></a>
- [ ] **[AR-EVT-003] Unify event classification and source normalization**
  - Sequence: 113. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-002.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Choose one canonical enum authority for stable classifications.
  - Map per-game and per-source labels without guessing unknown subtypes.
  - Keep recurrence and deletion policy independent.
  - Preserve ZZZ aliases and distinct event occurrences.
<!-- notes:AR-EVT-003 -->
_Add evidence or decisions here._
<!-- /notes:AR-EVT-003 -->

<a id="task-ar-evt-004"></a>
- [ ] **[AR-EVT-004] Make balanced scheduling a shared pure service**
  - Sequence: 114. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-003.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Dashboard and calendar use the same persisted assignments, explicit rebalance operation, manual pins and weekday preference semantics.
  - Check seven-day lead times against short windows, daily limits and manual assignments.
<!-- notes:AR-EVT-004 -->
_Add evidence or decisions here._
<!-- /notes:AR-EVT-004 -->

<a id="task-ar-evt-005"></a>
- [ ] **[AR-EVT-005] Stabilize completion updates and conflict recovery**
  - Sequence: 115. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-004.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Checking one item preserves other rows, schedule assignments and component identity.
  - concurrent account writes recover without retry loops.
<!-- notes:AR-EVT-005 -->
_Add evidence or decisions here._
<!-- /notes:AR-EVT-005 -->

<a id="task-ar-evt-006"></a>
- [ ] **[AR-EVT-006] Normalize filter and calendar preference persistence**
  - Sequence: 116. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-005.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Game scope, categories, date range, status, balance settings and schema-versioned localStorage restore consistently.
<!-- notes:AR-EVT-006 -->
_Add evidence or decisions here._
<!-- /notes:AR-EVT-006 -->

<a id="task-ar-evt-007"></a>
- [ ] **[AR-EVT-007] Separate event view models from account write models**
  - Sequence: 117. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-006.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Calendar/list/dashboard projections do not accidentally persist computed progress, presentation flags or sorting state.
  - Verify game artwork fallbacks, subtype icons, countdown alignment and display toggles in both themes.
<!-- notes:AR-EVT-007 -->
_Add evidence or decisions here._
<!-- /notes:AR-EVT-007 -->

<a id="task-ar-evt-008"></a>
- [ ] **[AR-EVT-008] Harden event reconciliation migrations**
  - Sequence: 118. Priority: p1.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-007.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Completed event migration commands are retired.
  - Preserve backups, canonical IDs and read-only guest-progress aliases.
  - Test current-cycle rollover and retain non-repeating definitions.
  - do not recreate pruning of one-time events.
<!-- notes:AR-EVT-008 -->
_Add evidence or decisions here._
<!-- /notes:AR-EVT-008 -->

<a id="task-ar-evt-009"></a>
- [ ] **[AR-EVT-009] Consolidate event tests and browser scenarios**
  - Sequence: 119. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-008.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Shared fixtures cover active/upcoming/expired, partial objectives, recurring resets, timezone edges and stable navigation.
<!-- notes:AR-EVT-009 -->
_Add evidence or decisions here._
<!-- /notes:AR-EVT-009 -->

<a id="task-ar-evt-010"></a>
- [ ] **[AR-EVT-010] GATE review every events-management file**
  - Sequence: 120. Priority: p1.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-009.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - All assigned shared/backend/frontend event files have owners and evidence.
  - current regression suites and calendar browser checks pass.
<!-- notes:AR-EVT-010 -->
_Add evidence or decisions here._
<!-- /notes:AR-EVT-010 -->

### GL-NAS

05 - Private NAS deployment and controlled data

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-gl-nas-001"></a>
- [ ] **[GL-NAS-001] Inspect the existing NAS MongoDB deployment**
  - Sequence: 121. Priority: p2.
  - After: GL-REL-010, AR-LNT-010.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Record the running MongoDB container and version.
  - Record DSM, Container Manager, published ports and persistent volumes.
  - Preserve the existing database.
  - Verify backup and recovery separately.
<!-- notes:GL-NAS-001 -->
_Add evidence or decisions here._
<!-- /notes:GL-NAS-001 -->

<a id="task-gl-nas-002"></a>
- [ ] **[GL-NAS-002] Package a production app and API runtime**
  - Sequence: 122. Priority: p2.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-001.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - A same-origin Angular/API image has configurable listen host/port, static serving, health/readiness checks and graceful shutdown.
  - developer npm start is not the production command.
<!-- notes:GL-NAS-002 -->
_Add evidence or decisions here._
<!-- /notes:GL-NAS-002 -->

<a id="task-gl-nas-003"></a>
- [ ] **[GL-NAS-003] Move uploads outside the source checkout**
  - Sequence: 123. Priority: p2.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-002.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Durable media storage preserves existing public URLs and metadata with permissions, backup/restore and upgrade-safe mounts.
<!-- notes:GL-NAS-003 -->
_Add evidence or decisions here._
<!-- /notes:GL-NAS-003 -->

<a id="task-gl-nas-004"></a>
- [ ] **[GL-NAS-004] Define a reproducible private container stack**
  - Sequence: 124. Priority: p2.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-003.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Versioned Compose/Container Manager project separates app, DB, parser, secrets, health checks and durable volumes.
  - bridge networking and explicit bindings are documented.
<!-- notes:GL-NAS-004 -->
_Add evidence or decisions here._
<!-- /notes:GL-NAS-004 -->

<a id="task-gl-nas-005"></a>
- [ ] **[GL-NAS-005] Protect NAS and MongoDB network access**
  - Sequence: 125. Priority: p1.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-004.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Keep NAS LAN/VPN-only, DB off public internet, use scoped DB accounts, private HTTPS where configured and tested local Auth0 origins/callback/logout URLs.
<!-- notes:GL-NAS-005 -->
_Add evidence or decisions here._
<!-- /notes:GL-NAS-005 -->

<a id="task-gl-nas-006"></a>
- [ ] **[GL-NAS-006] Verify existing NAS data and prepare app connectivity**
  - Sequence: 126. Priority: p1.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-005.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Back up the existing NAS database and media.
  - Verify record counts, indexes and scoped credentials.
  - Test application connectivity.
  - Plan an additional import only if required data is missing.
  - Do not recreate a completed database deployment.
<!-- notes:GL-NAS-006 -->
_Add evidence or decisions here._
<!-- /notes:GL-NAS-006 -->

<a id="task-gl-nas-007"></a>
- [ ] **[GL-NAS-007] Implement simple pull-based deployment and rollback**
  - Sequence: 127. Priority: p1.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-006.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - NAS pulls only an approved release digest/manifest with health checks, backup-before-migration and a one-command previous-release rollback.
<!-- notes:GL-NAS-007 -->
_Add evidence or decisions here._
<!-- /notes:GL-NAS-007 -->

<a id="task-gl-nas-008"></a>
- [ ] **[GL-NAS-008] Rehearse updates without a staging environment**
  - Sequence: 128. Priority: p2.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-007.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Disposable CI and temporary restore containers verify migrations.
  - production maintenance windows and restore steps replace an assumed second permanent environment.
<!-- notes:GL-NAS-008 -->
_Add evidence or decisions here._
<!-- /notes:GL-NAS-008 -->

<a id="task-gl-nas-009"></a>
- [ ] **[GL-NAS-009] Document NAS patching backups and resource limits**
  - Sequence: 129. Priority: p1.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-008.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - OS/container updates, logs, disk alerts, UPS/restart behavior and off-NAS recovery copies have owners and a tested schedule.
<!-- notes:GL-NAS-009 -->
_Add evidence or decisions here._
<!-- /notes:GL-NAS-009 -->

<a id="task-gl-nas-010"></a>
- [ ] **[GL-NAS-010] GATE operate one stable private NAS deployment**
  - Sequence: 130. Priority: p1.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-009.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Local/VPN clients can authenticate, edit, upload and restore data.
  - no router forwarding or public NAS endpoint is required.
<!-- notes:GL-NAS-010 -->
_Add evidence or decisions here._
<!-- /notes:GL-NAS-010 -->

### AR-GAM

07 - Games Management

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ar-gam-001"></a>
- [ ] **[AR-GAM-001] Consolidate game registry and configuration adapters**
  - Sequence: 131. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Game creation/update/read paths use the canonical contracts while retaining stable gameId and old document compatibility.
<!-- notes:AR-GAM-001 -->
_Add evidence or decisions here._
<!-- /notes:AR-GAM-001 -->

<a id="task-ar-gam-002"></a>
- [ ] **[AR-GAM-002] Audit editor-only publication configuration**
  - Sequence: 132. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-001.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Editors control game/feature visibility.
  - shared data remains public as intended and route visibility is not mistaken for data confidentiality.
<!-- notes:AR-GAM-002 -->
_Add evidence or decisions here._
<!-- /notes:AR-GAM-002 -->

<a id="task-ar-gam-003"></a>
- [ ] **[AR-GAM-003] Separate personal library state from shared game state**
  - Sequence: 133. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-002.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Pins, favorites, collections, recently visited and last progression position update only their owning account records.
<!-- notes:AR-GAM-003 -->
_Add evidence or decisions here._
<!-- /notes:AR-GAM-003 -->

<a id="task-ar-gam-004"></a>
- [ ] **[AR-GAM-004] Unify feature-aware navigation and route guards**
  - Sequence: 134. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-003.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Enabled visible features consistently determine sidebar links, library shortcuts, dashboard sections and unsupported-route behavior.
<!-- notes:AR-GAM-004 -->
_Add evidence or decisions here._
<!-- /notes:AR-GAM-004 -->

<a id="task-ar-gam-005"></a>
- [ ] **[AR-GAM-005] Remove duplicate game metadata projections**
  - Sequence: 135. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-004.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Names, genres, icon, banner and highlight colors resolve from one registry through explicit read models.
<!-- notes:AR-GAM-005 -->
_Add evidence or decisions here._
<!-- /notes:AR-GAM-005 -->

<a id="task-ar-gam-006"></a>
- [ ] **[AR-GAM-006] Refactor game editor validation and upload save boundaries**
  - Sequence: 136. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-005.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Create/edit, deferred media, fixed-height tabs and retry/cancel behavior remain consistent and tested.
<!-- notes:AR-GAM-006 -->
_Add evidence or decisions here._
<!-- /notes:AR-GAM-006 -->

<a id="task-ar-gam-007"></a>
- [ ] **[AR-GAM-007] Serialize personal library saves across tabs**
  - Sequence: 137. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-006.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Visits and preferences merge by intent and revision.
  - repeated 409 writes and stale full-snapshot overwrites are prevented.
<!-- notes:AR-GAM-007 -->
_Add evidence or decisions here._
<!-- /notes:AR-GAM-007 -->

<a id="task-ar-gam-008"></a>
- [ ] **[AR-GAM-008] Audit game lifecycle reference preservation**
  - Sequence: 138. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-007.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Removing or disabling a game/feature has documented reversible behavior for catalogs, images, favorites and personal progress.
<!-- notes:AR-GAM-008 -->
_Add evidence or decisions here._
<!-- /notes:AR-GAM-008 -->

<a id="task-ar-gam-009"></a>
- [ ] **[AR-GAM-009] Align game collection list search and sorting models**
  - Sequence: 139. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-008.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Shared selectors, alpha ordering, accessible keyboard switching and bounded recent lists use one tested navigation contract.
<!-- notes:AR-GAM-009 -->
_Add evidence or decisions here._
<!-- /notes:AR-GAM-009 -->

<a id="task-ar-gam-010"></a>
- [ ] **[AR-GAM-010] GATE review every game-management consumer**
  - Sequence: 140. Priority: p1.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-009.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Assigned game registry, navigation, manager, library and persistence files have passing account-isolation and feature-visibility evidence.
<!-- notes:AR-GAM-010 -->
_Add evidence or decisions here._
<!-- /notes:AR-GAM-010 -->

### AR-ST1

08 - Story Guides: contracts and progression

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ar-st1-001"></a>
- [ ] **[AR-ST1-001] Map canonical content and story placement identities**
  - Sequence: 141. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Shared characters/events, quest records and chronological placements have separate stable IDs and explicit links.
  - Validate parentRowId within one group.
  - Reject missing parents, nested grandchildren and grids below child quests.
<!-- notes:AR-ST1-001 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST1-001 -->

<a id="task-ar-st1-002"></a>
- [ ] **[AR-ST1-002] Consolidate template-to-domain adapters**
  - Sequence: 142. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-001.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Main, character, world, patch, lore, event, endgame and divider templates project shared contracts without duplicating editable records.
<!-- notes:AR-ST1-002 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST1-002 -->

<a id="task-ar-st1-003"></a>
- [ ] **[AR-ST1-003] Centralize completion totals and eligibility**
  - Sequence: 143. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-002.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Manual headers, automatic headers, routes, alternatives, optional and untracked rows calculate consistently without double counting.
  - Count child quests once.
  - Test grid inclusion settings, route assignment and preserved completion after parent removal.
<!-- notes:AR-ST1-003 -->
2026-12-10: Checklist Grid entries use existing private row-completion keys and recurring-cycle rules. Parent totals opt in; IDs survive edits and reordering. Shared validation/persistence and retired-history behavior have regression coverage. This feature does not complete the full progression consolidation task.
<!-- /notes:AR-ST1-003 -->

<a id="task-ar-st1-004"></a>
- [ ] **[AR-ST1-004] Make requirements lookup use canonical references**
  - Sequence: 144. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-003.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Main quest/group headers and individual quests are searchable by title.
  - unresolved IDs preserve readable fallback text.
  - Review chainRequirements and older quest references.
  - Suppress duplicate prerequisites while retaining unique links and notes.
<!-- notes:AR-ST1-004 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST1-004 -->

<a id="task-ar-st1-005"></a>
- [ ] **[AR-ST1-005] Specify branching route rules and reversibility**
  - Sequence: 145. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-004.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Header/route metadata, any/all rules, optional objectives and disabling tracking preserve saved history and traditional defaults.
<!-- notes:AR-ST1-005 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST1-005 -->

<a id="task-ar-st1-006"></a>
- [ ] **[AR-ST1-006] Isolate template conversion and preserved-content logic**
  - Sequence: 146. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-005.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Switching and undoing templates preserve incompatible fields deliberately.
  - explicit removals stay removed after repeated save/reload.
<!-- notes:AR-ST1-006 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST1-006 -->

<a id="task-ar-st1-007"></a>
- [ ] **[AR-ST1-007] Unify character and event reference editing**
  - Sequence: 147. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-006.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Editing a referenced shared record updates the canonical definition while placement order and account completion remain independent.
<!-- notes:AR-ST1-007 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST1-007 -->

<a id="task-ar-st1-008"></a>
- [ ] **[AR-ST1-008] Remove obsolete sub-quest and split-note behavior safely**
  - Sequence: 148. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-007.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Legacy fields are inventoried and adapted.
  - removal follows fixtures and backups rather than dropping historical data.
<!-- notes:AR-ST1-008 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST1-008 -->

<a id="task-ar-st1-009"></a>
- [ ] **[AR-ST1-009] Validate catalog reference graphs on the server**
  - Sequence: 149. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-008.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Cross-game links, missing targets and invalid requirement cycles are reported without inventing access conditions.
<!-- notes:AR-ST1-009 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST1-009 -->

<a id="task-ar-st1-010"></a>
- [ ] **[AR-ST1-010] GATE close story contract and progression migration**
  - Sequence: 150. Priority: p1.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-009.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Every assigned shared story/validator/migration file is reviewed and old/new fixture totals, IDs and completion histories agree.
<!-- notes:AR-ST1-010 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST1-010 -->

### AR-ST2

09 - Story Guides: templates and editors

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ar-st2-001"></a>
- [ ] **[AR-ST2-001] Split the oversized story editor by responsibility**
  - Sequence: 151. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Overview, Template Details, groups, rows, requirements and route editing have owned components with a single parent draft/save boundary.
  - Test isolated requirement drafts, linked descriptions, keyboard ordering and cancellation.
  - Block parent saves during unfinished edits.
<!-- notes:AR-ST2-001 -->
2026-12-10: Added reusable Checklist Grid reader and editor components under the existing parent story draft/save boundary. Supports multiple sections, bulk add, duplicate, reorder and confirmed deletion. Broader story editor splitting remains open.
<!-- /notes:AR-ST2-001 -->

<a id="task-ar-st2-002"></a>
- [ ] **[AR-ST2-002] Share content row and header presentation consistently**
  - Sequence: 152. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-001.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Every template uses the same source identifiers, checkbox, patch badge, subtype, requirements and notes alignment rules.
  - Check the shared quest editor, child quest controls and Checklist Grid menu.
  - Verify parent moves keep children together and deletion retains independent rows.
<!-- notes:AR-ST2-002 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST2-002 -->

<a id="task-ar-st2-003"></a>
- [ ] **[AR-ST2-003] Keep shared selector configuration centralized**
  - Sequence: 153. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-002.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Image and dropdown presets replace local variants.
  - pending uploads survive panel switches and failed saves.
  - Verify embedded banner legends, group icon previews, sidebar defaults and reference URL actions.
<!-- notes:AR-ST2-003 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST2-003 -->

<a id="task-ar-st2-004"></a>
- [ ] **[AR-ST2-004] Make navigation reflect page order and hash links**
  - Sequence: 154. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-003.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Top-level patch/main quests and ordered secondary content support right-click/new-window links and no empty expand controls.
<!-- notes:AR-ST2-004 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST2-004 -->

<a id="task-ar-st2-005"></a>
- [ ] **[AR-ST2-005] Stabilize scroll position and active-section detection**
  - Sequence: 155. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-004.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Viewport-based highlighting and drag/drop centering coexist with collapsed navigation and the compact header.
<!-- notes:AR-ST2-005 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST2-005 -->

<a id="task-ar-st2-006"></a>
- [ ] **[AR-ST2-006] Preserve DOM identity during completion saves**
  - Sequence: 156. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-005.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Stable keys and targeted state updates prevent unrelated header/row flicker across templates and routes.
<!-- notes:AR-ST2-006 -->
2026-12-10: Checklist completion preserves DOM identity and collapse state during delayed successful/failed saves. Busy checkboxes retain normal opacity. Added header-only rendering and independent-checklist filtering regressions. This records Checklist Grid coverage, not completion of the cross-template refactoring task.
<!-- /notes:AR-ST2-006 -->

<a id="task-ar-st2-007"></a>
- [ ] **[AR-ST2-007] Consolidate story search and completion filters**
  - Sequence: 157. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-006.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Current-game search, incomplete-only rules, suggestions and keyboard handling preserve the same eligibility model.
<!-- notes:AR-ST2-007 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST2-007 -->

<a id="task-ar-st2-008"></a>
- [ ] **[AR-ST2-008] Audit light dark and responsive template styling**
  - Sequence: 158. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-007.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Header contrast, image credits, text shadows, full-width distinctions and reduced-motion behavior match shared tokens.
  - Review Group Settings switches, expandable requirement rows and nested editors at mobile widths.
<!-- notes:AR-ST2-008 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST2-008 -->

<a id="task-ar-st2-009"></a>
- [ ] **[AR-ST2-009] Replace brittle browser selectors with behavior contracts**
  - Sequence: 159. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-008.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - E2E scenarios use accessible names or stable test hooks.
  - visual assertions target meaningful layout behavior.
<!-- notes:AR-ST2-009 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST2-009 -->

<a id="task-ar-st2-010"></a>
- [ ] **[AR-ST2-010] GATE review every story UI and associated style file**
  - Sequence: 160. Priority: p1.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-009.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - All assigned template/component/spec/style files pass legacy-save, keyboard, mobile, cancellation and completion regression scenarios.
<!-- notes:AR-ST2-010 -->
_Add evidence or decisions here._
<!-- /notes:AR-ST2-010 -->

### DP-MAT

02 - Materials data parsing

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-dp-mat-001"></a>
- [ ] **[DP-MAT-001] Select and record authoritative material sources**
  - Sequence: 161. Priority: p2.
  - After: DP-CON-010, AR-LNT-010.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Each game has reviewed source/licensing/locale coverage and an explicit unsupported status where no reliable source is available.
<!-- notes:DP-MAT-001 -->
_Add evidence or decisions here._
<!-- /notes:DP-MAT-001 -->

<a id="task-dp-mat-002"></a>
- [ ] **[DP-MAT-002] Extract material identities and metadata**
  - Sequence: 162. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-001.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Canonical IDs, English names, descriptions, rarity, category, stack rules and source URLs are validated without inventing absent values.
<!-- notes:DP-MAT-002 -->
_Add evidence or decisions here._
<!-- /notes:DP-MAT-002 -->

<a id="task-dp-mat-003"></a>
- [ ] **[DP-MAT-003] Extract material artwork and attribution references**
  - Sequence: 163. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-002.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Image URLs/credits link to existing asset infrastructure with a controlled download/cache policy and no personal media writes.
<!-- notes:DP-MAT-003 -->
_Add evidence or decisions here._
<!-- /notes:DP-MAT-003 -->

<a id="task-dp-mat-004"></a>
- [ ] **[DP-MAT-004] Extract currency and experience material semantics**
  - Sequence: 164. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-003.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Currencies, EXP items and generic materials are distinguished with exact quantity/unit representations.
<!-- notes:DP-MAT-004 -->
_Add evidence or decisions here._
<!-- /notes:DP-MAT-004 -->

<a id="task-dp-mat-005"></a>
- [ ] **[DP-MAT-005] Extract acquisition source mappings**
  - Sequence: 165. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-004.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Many-to-many material/source relationships include locations and URLs.
  - unknown locations remain visible as unknown.
<!-- notes:DP-MAT-005 -->
_Add evidence or decisions here._
<!-- /notes:DP-MAT-005 -->

<a id="task-dp-mat-006"></a>
- [ ] **[DP-MAT-006] Extract crafting and conversion recipes**
  - Sequence: 166. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-005.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Inputs, outputs, currency costs, quantities and unlock references use existing material IDs and reject cycles/ambiguous identities.
<!-- notes:DP-MAT-006 -->
_Add evidence or decisions here._
<!-- /notes:DP-MAT-006 -->

<a id="task-dp-mat-007"></a>
- [ ] **[DP-MAT-007] Extract availability and reset metadata**
  - Sequence: 167. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-006.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Weekdays, server regions, reset calendars and exceptions retain provenance and do not use machine-local assumptions.
<!-- notes:DP-MAT-007 -->
_Add evidence or decisions here._
<!-- /notes:DP-MAT-007 -->

<a id="task-dp-mat-008"></a>
- [ ] **[DP-MAT-008] Stage material additions and updates for review**
  - Sequence: 168. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-007.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Field diffs respect manual category overrides, stable IDs and currently referenced recipes and plans.
<!-- notes:DP-MAT-008 -->
_Add evidence or decisions here._
<!-- /notes:DP-MAT-008 -->

<a id="task-dp-mat-009"></a>
- [ ] **[DP-MAT-009] Test material parsing across supported layouts**
  - Sequence: 169. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-008.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Saved fixtures cover pagination, missing rarity, renamed items, duplicate sources and unsupported schedules.
<!-- notes:DP-MAT-009 -->
_Add evidence or decisions here._
<!-- /notes:DP-MAT-009 -->

<a id="task-dp-mat-010"></a>
- [ ] **[DP-MAT-010] GATE import materials without changing inventory counts**
  - Sequence: 170. Priority: p1.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-009.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Repeated disposable imports are no-ops after first application.
  - user quantities, equipment copies and recipe references remain intact.
<!-- notes:DP-MAT-010 -->
_Add evidence or decisions here._
<!-- /notes:DP-MAT-010 -->

### AI-INV

02 - Inventory management completion and hardening

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ai-inv-001"></a>
- [ ] **[AI-INV-001] Verify current inventory workflows against acceptance criteria**
  - Sequence: 171. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Existing search/categories/quantities/import/reset/crafting/editor workflows are retained.
  - evidence identifies concrete gaps before implementing changes.
<!-- notes:AI-INV-001 -->
_Add evidence or decisions here._
<!-- /notes:AI-INV-001 -->

<a id="task-ai-inv-002"></a>
- [ ] **[AI-INV-002] Connect canonical parsed material definitions**
  - Sequence: 172. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-001.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Imported materials resolve current item IDs/categories/icons and preserve manual overrides, deactivated records and historical quantities.
<!-- notes:AI-INV-002 -->
_Add evidence or decisions here._
<!-- /notes:AI-INV-002 -->

<a id="task-ai-inv-003"></a>
- [ ] **[AI-INV-003] Enforce personal quantity and shared catalog separation**
  - Sequence: 173. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-002.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Shared changes cannot alter account counts.
  - updates reject foreign-game IDs, invalid stacks and non-integer amounts.
<!-- notes:AI-INV-003 -->
_Add evidence or decisions here._
<!-- /notes:AI-INV-003 -->

<a id="task-ai-inv-004"></a>
- [ ] **[AI-INV-004] Harden optimistic quantity writes and retry recovery**
  - Sequence: 174. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-003.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Two-tab revisions, rapid edits and failed requests preserve intended values without duplicate writes, layout redraw or silent lost updates.
<!-- notes:AI-INV-004 -->
_Add evidence or decisions here._
<!-- /notes:AI-INV-004 -->

<a id="task-ai-inv-005"></a>
- [ ] **[AI-INV-005] Harden import preview and reset semantics**
  - Sequence: 175. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-004.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Imports are validated as a whole, omitted items stay untouched, reset is confirmed and equipped owned copies cannot disappear.
<!-- notes:AI-INV-005 -->
_Add evidence or decisions here._
<!-- /notes:AI-INV-005 -->

<a id="task-ai-inv-006"></a>
- [ ] **[AI-INV-006] Harden recipes and atomic crafting calculations**
  - Sequence: 176. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-005.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Cycles, alternative recipes, currency, unlocks, reservations and stack limits share server-authoritative calculations and idempotent application.
<!-- notes:AI-INV-006 -->
_Add evidence or decisions here._
<!-- /notes:AI-INV-006 -->

<a id="task-ai-inv-007"></a>
- [ ] **[AI-INV-007] Make requirements provenance and double-counting explicit**
  - Sequence: 177. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-006.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Character/equipment goals and manual plans contribute once per intended source.
  - unknown costs are shown as unknown rather than free.
<!-- notes:AI-INV-007 -->
_Add evidence or decisions here._
<!-- /notes:AI-INV-007 -->

<a id="task-ai-inv-008"></a>
- [ ] **[AI-INV-008] Complete category rarity and item editor integration**
  - Sequence: 178. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-007.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Shared selectors, deferred images, local drafts and validation use common components without exposing editor actions to normal users.
<!-- notes:AI-INV-008 -->
_Add evidence or decisions here._
<!-- /notes:AI-INV-008 -->

<a id="task-ai-inv-009"></a>
- [ ] **[AI-INV-009] Test large inventories accessibility and offline recovery**
  - Sequence: 179. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-008.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Incremental rendering, keyboard quantity edits, disabled/loading states and guest/account persistence meet agreed performance and accessibility limits.
<!-- notes:AI-INV-009 -->
_Add evidence or decisions here._
<!-- /notes:AI-INV-009 -->

<a id="task-ai-inv-010"></a>
- [ ] **[AI-INV-010] GATE sign off inventory end to end**
  - Sequence: 180. Priority: p1.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-009.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Synthetic multi-user browser and API scenarios pass without modifying live quantities.
  - verified gaps and implemented fixes are linked to the release.
<!-- notes:AI-INV-010 -->
_Add evidence or decisions here._
<!-- /notes:AI-INV-010 -->

### GL-CRON

06 - NAS crawler scheduling and operational reports

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-gl-cron-001"></a>
- [ ] **[GL-CRON-001] Validate the parser container on the actual NAS**
  - Sequence: 181. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Match supported browser/runtime versions, non-root browser sandbox settings, resource limits and required fonts/libraries with a real source smoke test.
<!-- notes:GL-CRON-001 -->
_Add evidence or decisions here._
<!-- /notes:GL-CRON-001 -->

<a id="task-gl-cron-002"></a>
- [ ] **[GL-CRON-002] Validate headed browser requirements honestly**
  - Sequence: 182. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-001.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - If headed mode is required, test Xvfb/display setup and unattended behavior.
  - desktop browser success or Cloudflare access is not assumed to transfer to NAS.
<!-- notes:GL-CRON-002 -->
_Add evidence or decisions here._
<!-- /notes:GL-CRON-002 -->

<a id="task-gl-cron-003"></a>
- [ ] **[GL-CRON-003] Create one Monday scheduler for a two-month horizon**
  - Sequence: 183. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-002.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - DSM Task Scheduler or cron runs an explicit timezone, command, environment and working directory.
  - exactly one schedule owns the import.
<!-- notes:GL-CRON-003 -->
_Add evidence or decisions here._
<!-- /notes:GL-CRON-003 -->

<a id="task-gl-cron-004"></a>
- [ ] **[GL-CRON-004] Prevent overlapping crawler and deployment runs**
  - Sequence: 184. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-003.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - A durable lock, bounded runtime, retry/backoff and missed-run behavior prevent duplicate imports and abandoned lock files.
<!-- notes:GL-CRON-004 -->
_Add evidence or decisions here._
<!-- /notes:GL-CRON-004 -->

<a id="task-gl-cron-005"></a>
- [ ] **[GL-CRON-005] Store secrets reports and browser state safely**
  - Sequence: 185. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-004.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Scoped catalog-only credentials, protected source sessions, bounded snapshots and sanitized logs live outside the image and repository.
<!-- notes:GL-CRON-005 -->
_Add evidence or decisions here._
<!-- /notes:GL-CRON-005 -->

<a id="task-gl-cron-006"></a>
- [ ] **[GL-CRON-006] Handle partial source failures and protection pages**
  - Sequence: 186. Priority: p1.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-005.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Distinct statuses, permitted alternate sources and manual follow-up preserve existing data.
  - do not try to bypass source protection.
<!-- notes:GL-CRON-006 -->
_Add evidence or decisions here._
<!-- /notes:GL-CRON-006 -->

<a id="task-gl-cron-007"></a>
- [ ] **[GL-CRON-007] Add run health alerts and freshness checks**
  - Sequence: 187. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-006.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Failed/missed/partial runs, unexpectedly empty sources and stale capabilities alert an owner with run IDs and actionable diagnostics.
<!-- notes:GL-CRON-007 -->
_Add evidence or decisions here._
<!-- /notes:GL-CRON-007 -->

<a id="task-gl-cron-008"></a>
- [ ] **[GL-CRON-008] Test replay retry and idempotence on NAS**
  - Sequence: 188. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-007.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Repeated fixtures, interrupted writes and reruns preserve identities and personal data.
  - valid partial imports follow the agreed policy.
<!-- notes:GL-CRON-008 -->
_Add evidence or decisions here._
<!-- /notes:GL-CRON-008 -->

<a id="task-gl-cron-009"></a>
- [ ] **[GL-CRON-009] Document scheduler maintenance and source review**
  - Sequence: 189. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-008.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Updating browser versions, expiring sessions, adding sources and disabling a broken capability have a reproducible runbook.
<!-- notes:GL-CRON-009 -->
_Add evidence or decisions here._
<!-- /notes:GL-CRON-009 -->

<a id="task-gl-cron-010"></a>
- [ ] **[GL-CRON-010] GATE observe scheduled runs and recovery evidence**
  - Sequence: 190. Priority: p1.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-009.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Multiple scheduled/manual rehearsals meet coverage and freshness targets, with verified locks, alert delivery and report retention.
<!-- notes:GL-CRON-010 -->
_Add evidence or decisions here._
<!-- /notes:GL-CRON-010 -->

### DP-WPN

03 - Weapons data parsing

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-dp-wpn-001"></a>
- [ ] **[DP-WPN-001] Map per-game weapon systems and terminology**
  - Sequence: 191. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Weapons, light cones, W-Engines and equivalent systems map through configured definitions.
  - non-applicable games are explicit.
<!-- notes:DP-WPN-001 -->
_Add evidence or decisions here._
<!-- /notes:DP-WPN-001 -->

<a id="task-dp-wpn-002"></a>
- [ ] **[DP-WPN-002] Extract weapon identity rarity and allowed types**
  - Sequence: 192. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-001.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Definitions retain stable IDs, display labels, base metadata, artwork and source provenance without creating owned copies.
<!-- notes:DP-WPN-002 -->
_Add evidence or decisions here._
<!-- /notes:DP-WPN-002 -->

<a id="task-dp-wpn-003"></a>
- [ ] **[DP-WPN-003] Extract level promotion and enhancement limits**
  - Sequence: 193. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-002.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Game rules and weapon rarity determine valid caps and transitions.
  - unavailable rules are reported as gaps.
<!-- notes:DP-WPN-003 -->
_Add evidence or decisions here._
<!-- /notes:DP-WPN-003 -->

<a id="task-dp-wpn-004"></a>
- [ ] **[DP-WPN-004] Extract base and scaling stats by level**
  - Sequence: 194. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-003.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Curves/tables use validated units and precision.
  - mixed percentage/flat stats cannot be silently combined.
<!-- notes:DP-WPN-004 -->
_Add evidence or decisions here._
<!-- /notes:DP-WPN-004 -->

<a id="task-dp-wpn-005"></a>
- [ ] **[DP-WPN-005] Extract passive effects and enhancement descriptions**
  - Sequence: 195. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-004.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Structured known effects retain original text and source links.
  - unsupported formulas remain descriptions.
<!-- notes:DP-WPN-005 -->
_Add evidence or decisions here._
<!-- /notes:DP-WPN-005 -->

<a id="task-dp-wpn-006"></a>
- [ ] **[DP-WPN-006] Extract upgrade material and currency costs**
  - Sequence: 196. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-005.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Per-transition recipes use canonical material IDs and distinguish missing costs from verified zero-cost transitions.
<!-- notes:DP-WPN-006 -->
_Add evidence or decisions here._
<!-- /notes:DP-WPN-006 -->

<a id="task-dp-wpn-007"></a>
- [ ] **[DP-WPN-007] Resolve weapon restrictions and character compatibility**
  - Sequence: 197. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-006.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Known type/slot restrictions reference game rules.
  - unverified best-in-slot recommendations are outside parser authority.
<!-- notes:DP-WPN-007 -->
_Add evidence or decisions here._
<!-- /notes:DP-WPN-007 -->

<a id="task-dp-wpn-008"></a>
- [ ] **[DP-WPN-008] Review weapon diff and editor-override behavior**
  - Sequence: 198. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-007.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Source changes are staged per field and cannot overwrite curated descriptions or personal upgrade goals.
<!-- notes:DP-WPN-008 -->
_Add evidence or decisions here._
<!-- /notes:DP-WPN-008 -->

<a id="task-dp-wpn-009"></a>
- [ ] **[DP-WPN-009] Test weapon fixture and identity edge cases**
  - Sequence: 199. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-008.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Fixtures cover renamed weapons, duplicated variants, regional differences and incomplete progression tables.
<!-- notes:DP-WPN-009 -->
_Add evidence or decisions here._
<!-- /notes:DP-WPN-009 -->

<a id="task-dp-wpn-010"></a>
- [ ] **[DP-WPN-010] GATE import weapon definitions without personal side effects**
  - Sequence: 200. Priority: p1.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-009.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - No owned weapon, assignment, current level or target is created or changed.
  - all recipe references resolve.
<!-- notes:DP-WPN-010 -->
_Add evidence or decisions here._
<!-- /notes:DP-WPN-010 -->

### DP-EQP

04 - Equipment data parsing

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-dp-eqp-001"></a>
- [ ] **[DP-EQP-001] Map equipment families and slot models per game**
  - Sequence: 201. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Relics, artifacts, gear and equivalent systems have configured slots and supported applicability before extraction begins.
<!-- notes:DP-EQP-001 -->
_Add evidence or decisions here._
<!-- /notes:DP-EQP-001 -->

<a id="task-dp-eqp-002"></a>
- [ ] **[DP-EQP-002] Extract equipment and set identities**
  - Sequence: 202. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-001.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Pieces, sets, names, rarity, artwork and canonical source references remain stable across reruns.
<!-- notes:DP-EQP-002 -->
_Add evidence or decisions here._
<!-- /notes:DP-EQP-002 -->

<a id="task-dp-eqp-003"></a>
- [ ] **[DP-EQP-003] Extract set bonuses and effect text**
  - Sequence: 203. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-002.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Piece-count thresholds and descriptions are typed without assuming every game shares the same set model.
<!-- notes:DP-EQP-003 -->
_Add evidence or decisions here._
<!-- /notes:DP-EQP-003 -->

<a id="task-dp-eqp-004"></a>
- [ ] **[DP-EQP-004] Extract permitted main and substat pools**
  - Sequence: 204. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-003.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Slot, rarity, tier and unit restrictions are captured with provenance.
  - randomized personal rolls are never scraped as account data.
<!-- notes:DP-EQP-004 -->
_Add evidence or decisions here._
<!-- /notes:DP-EQP-004 -->

<a id="task-dp-eqp-005"></a>
- [ ] **[DP-EQP-005] Extract equipment progression rules**
  - Sequence: 205. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-004.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Level/enhancement caps and allowed transitions map to the existing progression contracts.
<!-- notes:DP-EQP-005 -->
_Add evidence or decisions here._
<!-- /notes:DP-EQP-005 -->

<a id="task-dp-eqp-006"></a>
- [ ] **[DP-EQP-006] Extract upgrade and salvage rules where verified**
  - Sequence: 206. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-005.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Costs and outputs use canonical materials.
  - unsupported salvage systems are flagged rather than approximated.
<!-- notes:DP-EQP-006 -->
_Add evidence or decisions here._
<!-- /notes:DP-EQP-006 -->

<a id="task-dp-eqp-007"></a>
- [ ] **[DP-EQP-007] Extract equipment acquisition sources**
  - Sequence: 207. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-006.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Set/piece/source links deduplicate materials and preserve source availability semantics.
<!-- notes:DP-EQP-007 -->
_Add evidence or decisions here._
<!-- /notes:DP-EQP-007 -->

<a id="task-dp-eqp-008"></a>
- [ ] **[DP-EQP-008] Stage conflicting set and stat changes**
  - Sequence: 208. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-007.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Reports identify existing character assignments or plans affected by changed rules without rewriting those assignments.
<!-- notes:DP-EQP-008 -->
_Add evidence or decisions here._
<!-- /notes:DP-EQP-008 -->

<a id="task-dp-eqp-009"></a>
- [ ] **[DP-EQP-009] Test equipment source variants and missing tables**
  - Sequence: 209. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-008.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Fixtures distinguish cosmetic variants, pieces, sets, base stats and unknown progression data.
<!-- notes:DP-EQP-009 -->
_Add evidence or decisions here._
<!-- /notes:DP-EQP-009 -->

<a id="task-dp-eqp-010"></a>
- [ ] **[DP-EQP-010] GATE import shared equipment only**
  - Sequence: 210. Priority: p1.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-009.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Imports preserve every personal EquipmentInstance ID, rolled stat, assignment and current/target progression value.
<!-- notes:DP-EQP-010 -->
_Add evidence or decisions here._
<!-- /notes:DP-EQP-010 -->

### AI-EQP

03 - Weapons and equipment tracking: domain/API only

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ai-eqp-001"></a>
- [ ] **[AI-EQP-001] Define the no-new-UI equipment delivery boundary**
  - Sequence: 211. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - Work changes contracts, services, endpoints, migrations and tests.
  - existing equipment UI behavior remains supported through adapters.
<!-- notes:AI-EQP-001 -->
_Add evidence or decisions here._
<!-- /notes:AI-EQP-001 -->

<a id="task-ai-eqp-002"></a>
- [ ] **[AI-EQP-002] Unify weapon and equipment shared definition lookups**
  - Sequence: 212. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-001.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - Parsed definitions resolve canonical type, set, stat and progression rule references without conflating owned copies.
<!-- notes:AI-EQP-002 -->
_Add evidence or decisions here._
<!-- /notes:AI-EQP-002 -->

<a id="task-ai-eqp-003"></a>
- [ ] **[AI-EQP-003] Validate multiple owned copies and stable instance IDs**
  - Sequence: 213. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-002.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - Same-definition duplicates can differ in level/stats/targets.
  - all instance IDs remain account-local and stable.
<!-- notes:AI-EQP-003 -->
_Add evidence or decisions here._
<!-- /notes:AI-EQP-003 -->

<a id="task-ai-eqp-004"></a>
- [ ] **[AI-EQP-004] Enforce valid character slot assignments atomically**
  - Sequence: 214. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-003.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - One copy cannot be assigned incompatibly or to multiple characters.
  - server checks current game rules and ownership.
<!-- notes:AI-EQP-004 -->
_Add evidence or decisions here._
<!-- /notes:AI-EQP-004 -->

<a id="task-ai-eqp-005"></a>
- [ ] **[AI-EQP-005] Track current and target progression independently**
  - Sequence: 215. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-004.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - Setting targets does not spend inventory or change current state.
  - invalid transitions/caps are rejected per game.
<!-- notes:AI-EQP-005 -->
_Add evidence or decisions here._
<!-- /notes:AI-EQP-005 -->

<a id="task-ai-eqp-006"></a>
- [ ] **[AI-EQP-006] Compute upgrade costs from verified canonical recipes**
  - Sequence: 216. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-005.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - Equipped and unequipped goals aggregate once by copy ID.
  - missing costs produce explicit diagnostics.
<!-- notes:AI-EQP-006 -->
_Add evidence or decisions here._
<!-- /notes:AI-EQP-006 -->

<a id="task-ai-eqp-007"></a>
- [ ] **[AI-EQP-007] Add idempotent upgrade application and concurrency checks**
  - Sequence: 217. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-006.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - Explicit confirmed upgrades revalidate costs, ownership and revision and cannot double-spend or partially assign state.
<!-- notes:AI-EQP-007 -->
_Add evidence or decisions here._
<!-- /notes:AI-EQP-007 -->

<a id="task-ai-eqp-008"></a>
- [ ] **[AI-EQP-008] Migrate legacy equipment names without data loss**
  - Sequence: 218. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-007.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - A reversible mapping keeps unresolved names and old builds visible rather than fabricating matching owned copies.
<!-- notes:AI-EQP-008 -->
_Add evidence or decisions here._
<!-- /notes:AI-EQP-008 -->

<a id="task-ai-eqp-009"></a>
- [ ] **[AI-EQP-009] Test account isolation transfer unequip and deletion constraints**
  - Sequence: 219. Priority: p1.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-008.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - API/domain fixtures cover two users, two copies, stale revisions, wrong-game IDs and referenced instance deletion.
<!-- notes:AI-EQP-009 -->
_Add evidence or decisions here._
<!-- /notes:AI-EQP-009 -->

<a id="task-ai-eqp-010"></a>
- [ ] **[AI-EQP-010] GATE publish the tracking service contract**
  - Sequence: 220. Priority: p1.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-009.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - API examples, migration evidence and tests are complete.
  - no new weapon/equipment screen is required for acceptance.
<!-- notes:AI-EQP-010 -->
_Add evidence or decisions here._
<!-- /notes:AI-EQP-010 -->

### DP-CHR

05 - Character data parsing

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-dp-chr-001"></a>
- [ ] **[DP-CHR-001] Map shared character IDs to existing story references**
  - Sequence: 221. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - An alias/identity report resolves current story/catalog characters before new source candidates are admitted.
<!-- notes:DP-CHR-001 -->
_Add evidence or decisions here._
<!-- /notes:DP-CHR-001 -->

<a id="task-dp-chr-002"></a>
- [ ] **[DP-CHR-002] Extract character name rarity and classification**
  - Sequence: 222. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-001.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Weapon/damage types, roles and affiliations use configured game-rule vocabularies with unresolved-value diagnostics.
<!-- notes:DP-CHR-002 -->
_Add evidence or decisions here._
<!-- /notes:DP-CHR-002 -->

<a id="task-dp-chr-003"></a>
- [ ] **[DP-CHR-003] Extract character release version and date precision**
  - Sequence: 223. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-002.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Introduced patch, actual date and unknown dates remain separate and retain region/source meaning.
<!-- notes:DP-CHR-003 -->
_Add evidence or decisions here._
<!-- /notes:DP-CHR-003 -->

<a id="task-dp-chr-004"></a>
- [ ] **[DP-CHR-004] Extract icon splash art and banner references**
  - Sequence: 224. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-003.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - The three artwork roles reuse shared character fields and preserve editor-selected images and attribution.
<!-- notes:DP-CHR-004 -->
_Add evidence or decisions here._
<!-- /notes:DP-CHR-004 -->

<a id="task-dp-chr-005"></a>
- [ ] **[DP-CHR-005] Extract skills and passive descriptions**
  - Sequence: 225. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-004.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Stable skill IDs, names, unlock conditions and level caps remain independent of personal skill levels.
<!-- notes:DP-CHR-005 -->
_Add evidence or decisions here._
<!-- /notes:DP-CHR-005 -->

<a id="task-dp-chr-006"></a>
- [ ] **[DP-CHR-006] Extract progression profiles and game-rule links**
  - Sequence: 226. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-005.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Per-character exceptions reference shared profiles rather than copying universal limits into every character.
<!-- notes:DP-CHR-006 -->
_Add evidence or decisions here._
<!-- /notes:DP-CHR-006 -->

<a id="task-dp-chr-007"></a>
- [ ] **[DP-CHR-007] Extract character upgrade costs and unlock requirements**
  - Sequence: 227. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-006.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Recipes use material IDs and valid transition keys.
  - missing costs remain visible warnings.
<!-- notes:DP-CHR-007 -->
_Add evidence or decisions here._
<!-- /notes:DP-CHR-007 -->

<a id="task-dp-chr-008"></a>
- [ ] **[DP-CHR-008] Preserve resources and manually curated guide links**
  - Sequence: 228. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-007.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Parser imports enrich source-owned fields while retaining existing lore/media/community links and descriptions.
<!-- notes:DP-CHR-008 -->
_Add evidence or decisions here._
<!-- /notes:DP-CHR-008 -->

<a id="task-dp-chr-009"></a>
- [ ] **[DP-CHR-009] Test character variants aliases and incomplete pages**
  - Sequence: 229. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-008.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Fixtures cover protagonists, alternate forms, unreleased characters, duplicate names and missing artwork.
<!-- notes:DP-CHR-009 -->
_Add evidence or decisions here._
<!-- /notes:DP-CHR-009 -->

<a id="task-dp-chr-010"></a>
- [ ] **[DP-CHR-010] GATE unify parsed characters across consumers**
  - Sequence: 230. Priority: p1.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-009.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Catalog, planner and story references resolve the same shared definition.
  - ownership, equipment and user targets are unchanged.
<!-- notes:DP-CHR-010 -->
_Add evidence or decisions here._
<!-- /notes:DP-CHR-010 -->

### AI-CHR

04 - Character management completion

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ai-chr-001"></a>
- [ ] **[AI-CHR-001] Verify the existing shared catalog and collection baseline**
  - Sequence: 231. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Catalog ownership, details, shared editor, rules, images and personal progression have an acceptance matrix with observed gaps.
<!-- notes:AI-CHR-001 -->
_Add evidence or decisions here._
<!-- /notes:AI-CHR-001 -->

<a id="task-ai-chr-002"></a>
- [ ] **[AI-CHR-002] Connect parsed shared characters without duplicate story records**
  - Sequence: 232. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-001.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Existing characterId references resolve one definition across story, catalog and planner while retaining curated resources.
<!-- notes:AI-CHR-002 -->
_Add evidence or decisions here._
<!-- /notes:AI-CHR-002 -->

<a id="task-ai-chr-003"></a>
- [ ] **[AI-CHR-003] Complete per-game attribute and progression validation**
  - Sequence: 233. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-002.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Configured rarities, types, roles, caps, skills and exception profiles determine valid values in client and server.
<!-- notes:AI-CHR-003 -->
_Add evidence or decisions here._
<!-- /notes:AI-CHR-003 -->

<a id="task-ai-chr-004"></a>
- [ ] **[AI-CHR-004] Harden collection add remove favorite and target semantics**
  - Sequence: 234. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-003.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Removing ownership retains or removes personal builds according to an explicit reversible policy and never deletes shared definitions.
<!-- notes:AI-CHR-004 -->
_Add evidence or decisions here._
<!-- /notes:AI-CHR-004 -->

<a id="task-ai-chr-005"></a>
- [ ] **[AI-CHR-005] Integrate domain equipment tracking into existing build state**
  - Sequence: 235. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-004.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Current slots and target goals reference stable owned copies.
  - no second name-only equipment authority is introduced.
<!-- notes:AI-CHR-005 -->
_Add evidence or decisions here._
<!-- /notes:AI-CHR-005 -->

<a id="task-ai-chr-006"></a>
- [ ] **[AI-CHR-006] Keep shared editing and personal build saves separate**
  - Sequence: 236. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-005.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Editor-only definition changes do not overwrite account state.
  - personal updates cannot mutate shared skills/artwork/rules.
<!-- notes:AI-CHR-006 -->
_Add evidence or decisions here._
<!-- /notes:AI-CHR-006 -->

<a id="task-ai-chr-007"></a>
- [ ] **[AI-CHR-007] Unify material cost and missing-data feedback**
  - Sequence: 237. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-006.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Character upgrade views use inventory/farming calculators and distinguish complete, partial-known and unavailable costs.
<!-- notes:AI-CHR-007 -->
_Add evidence or decisions here._
<!-- /notes:AI-CHR-007 -->

<a id="task-ai-chr-008"></a>
- [ ] **[AI-CHR-008] Harden details dialog accessibility drafts and performance**
  - Sequence: 238. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-007.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Tab navigation, image fallbacks, close/discard, failure retry and large catalogs preserve drafts without unnecessary redraw.
<!-- notes:AI-CHR-008 -->
_Add evidence or decisions here._
<!-- /notes:AI-CHR-008 -->

<a id="task-ai-chr-009"></a>
- [ ] **[AI-CHR-009] Test existing saves rule changes and cross-account behavior**
  - Sequence: 239. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-008.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Fixtures cover old profiles, changed game rules, alternate forms and independent two-user ownership/builds.
<!-- notes:AI-CHR-009 -->
_Add evidence or decisions here._
<!-- /notes:AI-CHR-009 -->

<a id="task-ai-chr-010"></a>
- [ ] **[AI-CHR-010] GATE accept character workflows on supported games**
  - Sequence: 240. Priority: p1.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-009.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Synthetic browser/API acceptance and source coverage evidence establish which games/progression systems are actually ready.
<!-- notes:AI-CHR-010 -->
_Add evidence or decisions here._
<!-- /notes:AI-CHR-010 -->

### DP-EVD

06 - Detailed events and recurring activities

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-dp-evd-001"></a>
- [ ] **[DP-EVD-001] Inventory event details required by current consumers**
  - Sequence: 241. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - The matrix lists calendar/story/dashboard fields, known source coverage and deliberately unsupported reward/objective systems.
<!-- notes:DP-EVD-001 -->
_Add evidence or decisions here._
<!-- /notes:DP-EVD-001 -->

<a id="task-dp-evd-002"></a>
- [ ] **[DP-EVD-002] Extract event summaries artwork and source references**
  - Sequence: 242. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-001.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Details enrich a shared event definition rather than generating duplicate story/calendar records.
<!-- notes:DP-EVD-002 -->
_Add evidence or decisions here._
<!-- /notes:DP-EVD-002 -->

<a id="task-dp-evd-003"></a>
- [ ] **[DP-EVD-003] Extract objectives stages and progression units**
  - Sequence: 243. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-002.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Reuse standard content groups and rows for event objectives.
  - Preserve row, header and route identities across reordered source lists.
  - Keep shared objectives separate from personal completion.
  - Test partial and optional objectives.
<!-- notes:DP-EVD-003 -->
_Add evidence or decisions here._
<!-- /notes:DP-EVD-003 -->

<a id="task-dp-evd-004"></a>
- [ ] **[DP-EVD-004] Extract access requirements and related quests**
  - Sequence: 244. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-003.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Searchable canonical references are resolved when possible.
  - plain-text conditions remain valid and uncertainty is explicit.
<!-- notes:DP-EVD-004 -->
_Add evidence or decisions here._
<!-- /notes:DP-EVD-004 -->

<a id="task-dp-evd-005"></a>
- [ ] **[DP-EVD-005] Extract rewards and participation metadata where supported**
  - Sequence: 245. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-004.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Reward quantities, eligibility and units are validated independently of owned inventory or claimed status.
<!-- notes:DP-EVD-005 -->
_Add evidence or decisions here._
<!-- /notes:DP-EVD-005 -->

<a id="task-dp-evd-006"></a>
- [ ] **[DP-EVD-006] Separate announced unknown and withdrawn dates**
  - Sequence: 246. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-005.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Unpublished dates are not invented.
  - missing rows are reported and do not erase existing events.
<!-- notes:DP-EVD-006 -->
_Add evidence or decisions here._
<!-- /notes:DP-EVD-006 -->

<a id="task-dp-evd-007"></a>
- [ ] **[DP-EVD-007] Audit summoning banners and permanent modes per game**
  - Sequence: 247. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-006.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Dedicated coverage distinguishes banners, shops, battle passes, recurring endgame cycles and one-off limited events.
<!-- notes:DP-EVD-007 -->
_Add evidence or decisions here._
<!-- /notes:DP-EVD-007 -->

<a id="task-dp-evd-008"></a>
- [ ] **[DP-EVD-008] Fix documented dynamic-source layout gaps with fixtures**
  - Sequence: 248. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-007.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Revalidate Endfield/Genshin/HSR/Wuwa/ZZZ and other configured adapters against fresh evidence rather than assuming November 21 findings still apply.
<!-- notes:DP-EVD-008 -->
_Add evidence or decisions here._
<!-- /notes:DP-EVD-008 -->

<a id="task-dp-evd-009"></a>
- [ ] **[DP-EVD-009] Test deduplication of file links titles and repeated cycles**
  - Sequence: 249. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-008.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - ZZZ File: candidates, Final Callback aliases and Theater overlap produce one canonical definition per actual occurrence.
<!-- notes:DP-EVD-009 -->
_Add evidence or decisions here._
<!-- /notes:DP-EVD-009 -->

<a id="task-dp-evd-010"></a>
- [ ] **[DP-EVD-010] GATE validate two-month recurrence and dynamic coverage**
  - Sequence: 250. Priority: p1.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-009.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - A fixed-clock expectation report proves configured coverage per game and lists every skipped/unsupported dynamic source separately.
<!-- notes:DP-EVD-010 -->
_Add evidence or decisions here._
<!-- /notes:DP-EVD-010 -->

### AI-TEAM

05 - Team management completion

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ai-team-001"></a>
- [ ] **[AI-TEAM-001] Verify existing team state editor and persistence**
  - Sequence: 251. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Current team features are documented and gaps distinguish missing rules from missing UI or API support.
<!-- notes:AI-TEAM-001 -->
_Add evidence or decisions here._
<!-- /notes:AI-TEAM-001 -->

<a id="task-ai-team-002"></a>
- [ ] **[AI-TEAM-002] Define game-specific team composition rules**
  - Sequence: 252. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-001.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Slot counts, required/support roles and duplicate allowances reference configured game rules, not a universal hard-coded team size.
<!-- notes:AI-TEAM-002 -->
_Add evidence or decisions here._
<!-- /notes:AI-TEAM-002 -->

<a id="task-ai-team-003"></a>
- [ ] **[AI-TEAM-003] Use canonical character references and owned status**
  - Sequence: 253. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-002.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Team members resolve shared definitions and the current user's collection.
  - optional borrowed/support characters are explicit when supported.
<!-- notes:AI-TEAM-003 -->
_Add evidence or decisions here._
<!-- /notes:AI-TEAM-003 -->

<a id="task-ai-team-004"></a>
- [ ] **[AI-TEAM-004] Keep team plans independent of character ownership mutations**
  - Sequence: 254. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-003.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Adding/removing a member cannot silently add ownership, spend items or change character current progression.
<!-- notes:AI-TEAM-004 -->
_Add evidence or decisions here._
<!-- /notes:AI-TEAM-004 -->

<a id="task-ai-team-005"></a>
- [ ] **[AI-TEAM-005] Define build and equipment reference semantics**
  - Sequence: 255. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-004.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Teams reference live builds or explicit snapshots by policy.
  - incompatible or removed equipment produces a visible unresolved state.
<!-- notes:AI-TEAM-005 -->
_Add evidence or decisions here._
<!-- /notes:AI-TEAM-005 -->

<a id="task-ai-team-006"></a>
- [ ] **[AI-TEAM-006] Add team validation with actionable diagnostics**
  - Sequence: 256. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-005.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Missing members, wrong-game references, rule violations and stale builds are reported without fabricated optimization advice.
<!-- notes:AI-TEAM-006 -->
_Add evidence or decisions here._
<!-- /notes:AI-TEAM-006 -->

<a id="task-ai-team-007"></a>
- [ ] **[AI-TEAM-007] Harden rename reorder duplicate and deletion behavior**
  - Sequence: 257. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-006.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Local drafts, stable IDs and account revisions preserve membership and ordering through retries and concurrent edits.
<!-- notes:AI-TEAM-007 -->
_Add evidence or decisions here._
<!-- /notes:AI-TEAM-007 -->

<a id="task-ai-team-008"></a>
- [ ] **[AI-TEAM-008] Integrate team goals with planner requirements carefully**
  - Sequence: 258. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-007.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Combined material needs deduplicate the same character/build/copy and retain contribution provenance.
<!-- notes:AI-TEAM-008 -->
_Add evidence or decisions here._
<!-- /notes:AI-TEAM-008 -->

<a id="task-ai-team-009"></a>
- [ ] **[AI-TEAM-009] Test account isolation rule changes and unsupported systems**
  - Sequence: 259. Priority: p1.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-008.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Multi-user API/domain/browser cases cover invalid composition, missing definitions and backwards-compatible existing teams.
<!-- notes:AI-TEAM-009 -->
_Add evidence or decisions here._
<!-- /notes:AI-TEAM-009 -->

<a id="task-ai-team-010"></a>
- [ ] **[AI-TEAM-010] GATE accept configurable team workflows**
  - Sequence: 260. Priority: p1.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-009.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Supported games, borrowed-character limits and deferred strategy recommendations are documented with passing acceptance evidence.
<!-- notes:AI-TEAM-010 -->
_Add evidence or decisions here._
<!-- /notes:AI-TEAM-010 -->

### DP-DEL

07 - Content deltas and safe publication

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-dp-del-001"></a>
- [ ] **[DP-DEL-001] Define content snapshot and delta identity**
  - Sequence: 261. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Inventory the existing discovery registry, managed source registries and review collections.
  - Separate captures, comparisons and approved deltas.
  - Record source scope, extraction version and identity rules without personal data.
  - Historical scan counts are dated evidence.
  - Verify excluded Administrative District links stay out of the review queue after rescans.
<!-- notes:DP-DEL-001 -->
_Add evidence or decisions here._
<!-- /notes:DP-DEL-001 -->

<a id="task-dp-del-002"></a>
- [ ] **[DP-DEL-002] Generate field-level additions updates and unchanged sets**
  - Sequence: 262. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-001.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Build true field-level deltas beyond the existing missing-URL comparisons.
  - Preserve wiki zone fragments and distinct Findings fragments where configured.
  - Compare Game8 mission and chapter URLs without profile/navigation links.
  - Do not infer cross-wiki equivalence from titles.
<!-- notes:DP-DEL-002 -->
_Add evidence or decisions here._
<!-- /notes:DP-DEL-002 -->

<a id="task-dp-del-003"></a>
- [ ] **[DP-DEL-003] Represent missing source records as retirement candidates**
  - Sequence: 263. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-002.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Never clear catalog content because a source is absent, blocked or partially paginated.
  - Keep YouTube Videos-only exclusions and ignored-video decisions.
  - Scan patch-gated collectibles only after confirmed releases.
  - Retain unmapped and unlinked evidence for review.
<!-- notes:DP-DEL-003 -->
_Add evidence or decisions here._
<!-- /notes:DP-DEL-003 -->

<a id="task-dp-del-004"></a>
- [ ] **[DP-DEL-004] Provide a review and apply workflow**
  - Sequence: 264. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-003.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Extend the existing editor-only global Content Review screen.
  - Add explicit game assignment, ignore, restore and approve actions.
  - Persist decisions across weekly rescans.
  - Require checksum and base-revision validation before imports.
  - A source promotion is not a catalog import.
<!-- notes:DP-DEL-004 -->
_Add evidence or decisions here._
<!-- /notes:DP-DEL-004 -->

<a id="task-dp-del-005"></a>
- [ ] **[DP-DEL-005] Preserve editor overrides and merge conflicts**
  - Sequence: 265. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-004.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Locked/manual fields survive.
  - competing source/editor updates create reviewable conflicts instead of last-writer-wins overwrites.
<!-- notes:DP-DEL-005 -->
_Add evidence or decisions here._
<!-- /notes:DP-DEL-005 -->

<a id="task-dp-del-006"></a>
- [ ] **[DP-DEL-006] Link patch changes to affected content and plans**
  - Sequence: 266. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-005.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Impact reports enumerate shared references and derived calculations while preserving user quantities and completion.
<!-- notes:DP-DEL-006 -->
_Add evidence or decisions here._
<!-- /notes:DP-DEL-006 -->

<a id="task-dp-del-007"></a>
- [ ] **[DP-DEL-007] Store bounded delta history and rollback metadata**
  - Sequence: 267. Priority: p1.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-006.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Applied run IDs, old/new values and schema versions support audited recovery with explicit retention limits.
<!-- notes:DP-DEL-007 -->
_Add evidence or decisions here._
<!-- /notes:DP-DEL-007 -->

<a id="task-dp-del-008"></a>
- [ ] **[DP-DEL-008] Add atomic or resumable import batches**
  - Sequence: 268. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-007.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Preserve channel-specific incremental and full-history checkpoints.
  - Bound history jobs and retain completed captures for recovery.
  - Test interruption before save, partial imports and retry idempotence.
  - Promote raw sources only after saved comparisons are verified.
<!-- notes:DP-DEL-008 -->
_Add evidence or decisions here._
<!-- /notes:DP-DEL-008 -->

<a id="task-dp-del-009"></a>
- [ ] **[DP-DEL-009] Test identical stale conflicting and interrupted deltas**
  - Sequence: 269. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-008.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Fixtures and disposable DB checks prove no-op reruns, revision failures and safe recovery without duplicate records.
<!-- notes:DP-DEL-009 -->
_Add evidence or decisions here._
<!-- /notes:DP-DEL-009 -->

<a id="task-dp-del-010"></a>
- [ ] **[DP-DEL-010] GATE export a shared-data-only release package**
  - Sequence: 270. Priority: p1.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-009.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - A manifest, schema version, record counts and asset checksums can be consumed by NAS-to-remote publication without account collections.
<!-- notes:DP-DEL-010 -->
_Add evidence or decisions here._
<!-- /notes:DP-DEL-010 -->

### GL-SYNC

07 - Shared catalog publication from NAS to remote DB

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-gl-sync-001"></a>
- [ ] **[GL-SYNC-001] Define publishable shared data and account exclusions**
  - Sequence: 271. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - An explicit allowlist includes canonical game catalogs/rules and referenced media.
  - auth, users, progress, personal libraries/builds and secret/local settings are excluded.
<!-- notes:GL-SYNC-001 -->
_Add evidence or decisions here._
<!-- /notes:GL-SYNC-001 -->

<a id="task-gl-sync-002"></a>
- [ ] **[GL-SYNC-002] Choose the authoritative writer for each shared field**
  - Sequence: 272. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-001.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - NAS editor/parser ownership and remote edits have a conflict policy.
  - avoid an undefined bidirectional full-DB synchronization design.
<!-- notes:GL-SYNC-002 -->
_Add evidence or decisions here._
<!-- /notes:GL-SYNC-002 -->

<a id="task-gl-sync-003"></a>
- [ ] **[GL-SYNC-003] Choose and provision a compatible remote database**
  - Sequence: 273. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-002.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Compare managed versus self-managed options against backup, region, TLS, version compatibility and cost.
  - get approval before spending or uploading real data.
<!-- notes:GL-SYNC-003 -->
_Add evidence or decisions here._
<!-- /notes:GL-SYNC-003 -->

<a id="task-gl-sync-004"></a>
- [ ] **[GL-SYNC-004] Create scoped publisher and application credentials**
  - Sequence: 274. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-003.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Publisher writes only approved shared collections.
  - runtime accounts have appropriate limits.
  - TLS and source network controls are verified.
<!-- notes:GL-SYNC-004 -->
_Add evidence or decisions here._
<!-- /notes:GL-SYNC-004 -->

<a id="task-gl-sync-005"></a>
- [ ] **[GL-SYNC-005] Export versioned shared-data packages with checksums**
  - Sequence: 275. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-004.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - A dry-run release manifest includes schema version, canonical IDs, counts, field diffs and all referenced asset hashes.
<!-- notes:GL-SYNC-005 -->
_Add evidence or decisions here._
<!-- /notes:GL-SYNC-005 -->

<a id="task-gl-sync-006"></a>
- [ ] **[GL-SYNC-006] Publish assets before activating referencing records**
  - Sequence: 276. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-005.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Remote media upload verifies checksums/URLs and attribution.
  - failed copies cannot leave a supposedly complete catalog release.
<!-- notes:GL-SYNC-006 -->
_Add evidence or decisions here._
<!-- /notes:GL-SYNC-006 -->

<a id="task-gl-sync-007"></a>
- [ ] **[GL-SYNC-007] Apply idempotent revision-checked shared releases**
  - Sequence: 277. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-006.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Validate package/base revision, stage/apply safely, record run IDs and reject stale or incompatible releases without touching account data.
<!-- notes:GL-SYNC-007 -->
_Add evidence or decisions here._
<!-- /notes:GL-SYNC-007 -->

<a id="task-gl-sync-008"></a>
- [ ] **[GL-SYNC-008] Rehearse failed publication and shared-data rollback**
  - Sequence: 278. Priority: p1.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-007.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Partial imports, stale manifests and media failures recover to a consistent shared release while remote account writes continue to survive.
<!-- notes:GL-SYNC-008 -->
_Add evidence or decisions here._
<!-- /notes:GL-SYNC-008 -->

<a id="task-gl-sync-009"></a>
- [ ] **[GL-SYNC-009] Test remote account isolation during catalog refresh**
  - Sequence: 279. Priority: p1.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-008.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Two synthetic remote users retain inventory, character copies, teams, event completion and story position through repeated publication.
<!-- notes:GL-SYNC-009 -->
_Add evidence or decisions here._
<!-- /notes:GL-SYNC-009 -->

<a id="task-gl-sync-010"></a>
- [ ] **[GL-SYNC-010] GATE prove selective NAS-to-remote promotion**
  - Sequence: 280. Priority: p1.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-009.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Signed-off manifest, audit report and restore evidence show only allowed shared records/assets moved.
  - no whole local DB replacement is used for routine publishing.
<!-- notes:GL-SYNC-010 -->
_Add evidence or decisions here._
<!-- /notes:GL-SYNC-010 -->

### AI-GAP

06 - Farming planner, gaps and release readiness

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ai-gap-001"></a>
- [ ] **[AI-GAP-001] Verify existing farming sources plans and recipes**
  - Sequence: 281. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Current calculators, schedule/server selection, manual plans and character goals are compared with docs.
  - stale statements about equipment support are corrected.
<!-- notes:AI-GAP-001 -->
_Add evidence or decisions here._
<!-- /notes:AI-GAP-001 -->

<a id="task-ai-gap-002"></a>
- [ ] **[AI-GAP-002] Connect parsed acquisition and cost definitions**
  - Sequence: 282. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-001.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Source/material mappings and transition recipes use canonical IDs and respect manual overrides and unknown values.
<!-- notes:AI-GAP-002 -->
_Add evidence or decisions here._
<!-- /notes:AI-GAP-002 -->

<a id="task-ai-gap-003"></a>
- [ ] **[AI-GAP-003] Unify plan contribution and inventory subtraction rules**
  - Sequence: 283. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-002.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Shared calculators count each intended character/equipment/team/manual goal once with traceable quantities and explicit aggregation modes.
<!-- notes:AI-GAP-003 -->
_Add evidence or decisions here._
<!-- /notes:AI-GAP-003 -->

<a id="task-ai-gap-004"></a>
- [ ] **[AI-GAP-004] Respect server calendars and limited source availability**
  - Sequence: 284. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-003.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Weekdays, reset times, regional differences and unknown schedules determine eligibility without machine-timezone assumptions.
<!-- notes:AI-GAP-004 -->
_Add evidence or decisions here._
<!-- /notes:AI-GAP-004 -->

<a id="task-ai-gap-005"></a>
- [ ] **[AI-GAP-005] Add feasible source selection and resource-budget constraints**
  - Sequence: 285. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-004.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - A proposed plan respects verified stamina, entry limits and currencies where configured.
  - missing rates prevent unsupported precision claims.
<!-- notes:AI-GAP-005 -->
_Add evidence or decisions here._
<!-- /notes:AI-GAP-005 -->

<a id="task-ai-gap-006"></a>
- [ ] **[AI-GAP-006] Separate suggestions from confirmed actions**
  - Sequence: 286. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-005.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Planning never spends inventory, marks tasks complete or changes targets without an explicit action.
  - rescheduling preserves manual assignments.
<!-- notes:AI-GAP-006 -->
_Add evidence or decisions here._
<!-- /notes:AI-GAP-006 -->

<a id="task-ai-gap-007"></a>
- [ ] **[AI-GAP-007] Make source gaps stale data and impossible goals actionable**
  - Sequence: 287. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-006.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Missing costs, inaccessible sources, conflicts and outdated definitions have visible reasons and links to editor/parser follow-up.
<!-- notes:AI-GAP-007 -->
_Add evidence or decisions here._
<!-- /notes:AI-GAP-007 -->

<a id="task-ai-gap-008"></a>
- [ ] **[AI-GAP-008] Validate end-to-end feature interactions**
  - Sequence: 288. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-007.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Inventory, weapon/equipment services, characters, teams and farming share consistent IDs, requirements and account ownership under concurrent updates.
<!-- notes:AI-GAP-008 -->
_Add evidence or decisions here._
<!-- /notes:AI-GAP-008 -->

<a id="task-ai-gap-009"></a>
- [ ] **[AI-GAP-009] Record the remaining prioritized product backlog**
  - Sequence: 289. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-008.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Rank feedback, accessibility, performance, data freshness, imports/exports and optional recommendation features by impact, effort and prerequisites.
<!-- notes:AI-GAP-009 -->
_Add evidence or decisions here._
<!-- /notes:AI-GAP-009 -->

<a id="task-ai-gap-010"></a>
- [ ] **[AI-GAP-010] GATE approve an evidence-backed feature release**
  - Sequence: 290. Priority: p1.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-009.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Contract/migration tests, synthetic browser acceptance and manual review pass.
  - supported capabilities and deferred gaps are stated accurately for go-live.
<!-- notes:AI-GAP-010 -->
_Add evidence or decisions here._
<!-- /notes:AI-GAP-010 -->

### AR-OTH

10 - Remaining runtime and UI

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ar-oth-001"></a>
- [ ] **[AR-OTH-001] Refactor authentication and transport ownership**
  - Sequence: 291. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Auth0 recovery, token handling, HTTP errors, request cancellation and retry policy have one explicit owner with no authentication bypass.
<!-- notes:AR-OTH-001 -->
_Add evidence or decisions here._
<!-- /notes:AR-OTH-001 -->

<a id="task-ar-oth-002"></a>
- [ ] **[AR-OTH-002] Split workspace state into domain facades**
  - Sequence: 292. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-001.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Shared catalog data, personal progress and UI preferences use typed boundaries and avoid full-layout replacement on small writes.
<!-- notes:AR-OTH-002 -->
_Add evidence or decisions here._
<!-- /notes:AR-OTH-002 -->

<a id="task-ar-oth-003"></a>
- [ ] **[AR-OTH-003] Refactor global and game dashboards into read models**
  - Sequence: 293. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-002.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Continue Playing uses progression timestamps.
  - task completion preserves stable cards and common scheduling assignments.
<!-- notes:AR-OTH-003 -->
_Add evidence or decisions here._
<!-- /notes:AR-OTH-003 -->

<a id="task-ar-oth-004"></a>
- [ ] **[AR-OTH-004] Refactor inventory and equipment adapters**
  - Sequence: 294. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-003.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Existing quantities, owned copies, recipes and assignment APIs consume canonical contracts without redesigning their working UI.
<!-- notes:AR-OTH-004 -->
_Add evidence or decisions here._
<!-- /notes:AR-OTH-004 -->

<a id="task-ar-oth-005"></a>
- [ ] **[AR-OTH-005] Refactor character collection and rules adapters**
  - Sequence: 295. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-004.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Shared definitions, personal progression, game rules and image references are separated and tested through current dialogs.
<!-- notes:AR-OTH-005 -->
Follow the [character data unification checklist](character-unification.md) for adapter retirement and cutover. The workspace API still uses compatibility projections pending a separate stored-data audit.
<!-- /notes:AR-OTH-005 -->

<a id="task-ar-oth-006"></a>
- [ ] **[AR-OTH-006] Refactor team and planner state adapters**
  - Sequence: 296. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-005.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Membership, owned assignments and goals remain account-specific.
  - derived plan totals are not saved as shared content.
<!-- notes:AR-OTH-006 -->
_Add evidence or decisions here._
<!-- /notes:AR-OTH-006 -->

<a id="task-ar-oth-007"></a>
- [ ] **[AR-OTH-007] Refactor farming source and cost calculations**
  - Sequence: 297. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-006.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Sources, availability, transition costs and missing-data diagnostics share pure helpers with inventory and characters.
<!-- notes:AR-OTH-007 -->
_Add evidence or decisions here._
<!-- /notes:AR-OTH-007 -->

<a id="task-ar-oth-008"></a>
- [ ] **[AR-OTH-008] Audit every remaining Angular component and utility**
  - Sequence: 298. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-007.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - All assigned app/core/layout/shared/feature files receive a retain/refactor/remove decision including pipes, directives, assets hooks, specs and styles.
<!-- notes:AR-OTH-008 -->
_Add evidence or decisions here._
<!-- /notes:AR-OTH-008 -->

<a id="task-ar-oth-009"></a>
- [ ] **[AR-OTH-009] Consolidate application accessibility and design primitives**
  - Sequence: 299. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-008.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Shared dropdowns, checkboxes, dialogs, loading states, focus and keyboard interactions replace remaining divergent controls.
<!-- notes:AR-OTH-009 -->
_Add evidence or decisions here._
<!-- /notes:AR-OTH-009 -->

<a id="task-ar-oth-010"></a>
- [ ] **[AR-OTH-010] GATE close remaining runtime and UI refactoring**
  - Sequence: 300. Priority: p1.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-009.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - All assigned common/runtime/frontend files pass isolated domain tests, application build and representative browser regressions.
<!-- notes:AR-OTH-010 -->
_Add evidence or decisions here._
<!-- /notes:AR-OTH-010 -->

### DP-EXT

08 - Per-game rollout and proposed next capabilities

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-dp-ext-001"></a>
- [ ] **[DP-EXT-001] Validate the Endfield capability rollout**
  - Sequence: 301. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Each declared capability has current fixtures, live/blocked evidence, dry-run deltas and a preservation check.
  - no unsupported fields are silently filled.
<!-- notes:DP-EXT-001 -->
_Add evidence or decisions here._
<!-- /notes:DP-EXT-001 -->

<a id="task-dp-ext-002"></a>
- [ ] **[DP-EXT-002] Validate the Genshin capability rollout**
  - Sequence: 302. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-001.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Materials, weapons, artifacts, characters, banners, events and resets have explicit per-source coverage and region/version semantics.
<!-- notes:DP-EXT-002 -->
_Add evidence or decisions here._
<!-- /notes:DP-EXT-002 -->

<a id="task-dp-ext-003"></a>
- [ ] **[DP-EXT-003] Validate the Star Rail capability rollout**
  - Sequence: 303. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-002.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Light cones, relics, characters, progression and recurring endgame schedules are validated separately from broad version windows.
<!-- notes:DP-EXT-003 -->
_Add evidence or decisions here._
<!-- /notes:DP-EXT-003 -->

<a id="task-dp-ext-004"></a>
- [ ] **[DP-EXT-004] Validate the Wuthering Waves capability rollout**
  - Sequence: 304. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-003.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Weapons, echoes/equivalent equipment, characters and dynamic event/reset layouts have supported/partial status and test evidence.
<!-- notes:DP-EXT-004 -->
_Add evidence or decisions here._
<!-- /notes:DP-EXT-004 -->

<a id="task-dp-ext-005"></a>
- [ ] **[DP-EXT-005] Validate the ZZZ capability rollout**
  - Sequence: 305. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-004.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - W-Engines, equipment, agents, banners and cleaned event identities have independent acceptance evidence.
<!-- notes:DP-EXT-005 -->
_Add evidence or decisions here._
<!-- /notes:DP-EXT-005 -->

<a id="task-dp-ext-006"></a>
- [ ] **[DP-EXT-006] Validate FGO GF2 and NTE applicability**
  - Sequence: 306. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-005.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Each game's app/content version meaning, region, weapon/equipment applicability and unsupported source areas are documented.
  - Final Fantasy XIV remains excluded unless explicitly scoped later.
<!-- notes:DP-EXT-006 -->
_Add evidence or decisions here._
<!-- /notes:DP-EXT-006 -->

<a id="task-dp-ext-007"></a>
- [ ] **[DP-EXT-007] Propose acquisition and upgrade-economy extensions**
  - Sequence: 307. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-006.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Rank EXP tables, currency conversions, verified drop ranges and shop limits by benefit/source reliability.
  - no drop-rate optimizer ships without verified data.
<!-- notes:DP-EXT-007 -->
_Add evidence or decisions here._
<!-- /notes:DP-EXT-007 -->

<a id="task-dp-ext-008"></a>
- [ ] **[DP-EXT-008] Propose quest achievement and localization deltas**
  - Sequence: 308. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-007.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Define an opt-in backlog for quest graphs, achievements, translations and relationship extraction with source permission and identity prerequisites.
<!-- notes:DP-EXT-008 -->
_Add evidence or decisions here._
<!-- /notes:DP-EXT-008 -->

<a id="task-dp-ext-009"></a>
- [ ] **[DP-EXT-009] Propose source-health and freshness automation**
  - Sequence: 309. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-008.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Plan stale-data badges, layout-change detection, conditional fetching, approved API preference and per-capability coverage reports.
<!-- notes:DP-EXT-009 -->
_Add evidence or decisions here._
<!-- /notes:DP-EXT-009 -->

<a id="task-dp-ext-010"></a>
- [ ] **[DP-EXT-010] GATE schedule a bounded weekly parser release**
  - Sequence: 310. Priority: p1.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-009.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Monday runs use a two-month horizon, a single scheduler, timeouts, reports and alerting.
  - blocked sources require permitted alternatives or manual review rather than protection bypass.
<!-- notes:DP-EXT-010 -->
_Add evidence or decisions here._
<!-- /notes:DP-EXT-010 -->

### AR-OPS

11 - Remaining files, tooling and operations

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-ar-ops-001"></a>
- [ ] **[AR-OPS-001] Audit tooling aliases lint and test runner configuration**
  - Sequence: 311. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - Every maintained configuration/tooling file has an owner.
  - build/type/lint/test tasks use consistent project boundaries and direct dependencies.
<!-- notes:AR-OPS-001 -->
_Add evidence or decisions here._
<!-- /notes:AR-OPS-001 -->

<a id="task-ar-ops-002"></a>
- [ ] **[AR-OPS-002] Audit root project and editor configuration**
  - Sequence: 312. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-001.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - Package scripts, lockfile, Node/npm declarations, Angular configs, tsconfigs, editor settings and ignores have a retain/refactor/remove decision.
<!-- notes:AR-OPS-002 -->
_Add evidence or decisions here._
<!-- /notes:AR-OPS-002 -->

<a id="task-ar-ops-003"></a>
- [ ] **[AR-OPS-003] Reconcile all documentation with implemented behavior**
  - Sequence: 313. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-002.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - Each documentation/changelog file is current, superseded with a link, or retained as dated evidence.
  - completed work is not rewritten as future work.
<!-- notes:AR-OPS-003 -->
_Add evidence or decisions here._
<!-- /notes:AR-OPS-003 -->

<a id="task-ar-ops-004"></a>
- [ ] **[AR-OPS-004] Audit environment contract without exposing secrets**
  - Sequence: 314. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-003.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - Every .env.example key has a consumer/default/scope entry.
  - live .env contents remain private and are never copied into plans or exports.
<!-- notes:AR-OPS-004 -->
_Add evidence or decisions here._
<!-- /notes:AR-OPS-004 -->

<a id="task-ar-ops-005"></a>
- [ ] **[AR-OPS-005] Audit database binaries backups and migrations**
  - Sequence: 315. Priority: p1.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-004.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - Binary/data/backup paths are accounted for as operational assets.
  - retention and recovery are reviewed without modifying live data during cleanup.
<!-- notes:AR-OPS-005 -->
_Add evidence or decisions here._
<!-- /notes:AR-OPS-005 -->

<a id="task-ar-ops-006"></a>
- [ ] **[AR-OPS-006] Audit every image asset and sidecar**
  - Sequence: 316. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-005.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - Local assets, metadata, DB-owned references, licenses and orphan candidates are reconciled.
  - absence from code alone never authorizes deletion.
<!-- notes:AR-OPS-006 -->
_Add evidence or decisions here._
<!-- /notes:AR-OPS-006 -->

<a id="task-ar-ops-007"></a>
- [ ] **[AR-OPS-007] Audit VCS metadata and branch housekeeping**
  - Sequence: 317. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-006.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - .git internals are inventory-only managed artifacts.
  - review hooks/attributes/branch policy without hand-editing objects, refs or logs.
<!-- notes:AR-OPS-007 -->
_Add evidence or decisions here._
<!-- /notes:AR-OPS-007 -->

<a id="task-ar-ops-008"></a>
- [ ] **[AR-OPS-008] Audit ignored generated output and local caches**
  - Sequence: 318. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-007.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - dist, coverage, tmp and .angular files have lifecycle/retention rules.
  - generated artifacts are accounted for rather than refactored as source code.
<!-- notes:AR-OPS-008 -->
_Add evidence or decisions here._
<!-- /notes:AR-OPS-008 -->

<a id="task-ar-ops-009"></a>
- [ ] **[AR-OPS-009] Resolve unassigned files and record refactoring debt**
  - Sequence: 319. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-008.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - The complete file inventory has zero unassigned rows.
  - new or changed maintained files under completed scopes create explicit follow-up work.
<!-- notes:AR-OPS-009 -->
_Add evidence or decisions here._
<!-- /notes:AR-OPS-009 -->

<a id="task-ar-ops-010"></a>
- [ ] **[AR-OPS-010] GATE rebuild the whole application from a clean checkout**
  - Sequence: 320. Priority: p1.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-009.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - npm ci, lint, full tests, production build and disposable browser integration pass.
  - all file coverage owners and type checklist updates are recorded.
<!-- notes:AR-OPS-010 -->
_Add evidence or decisions here._
<!-- /notes:AR-OPS-010 -->

### GL-PUB

08 - External hosting, friend review and ongoing go-live

[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)

<a id="task-gl-pub-001"></a>
- [ ] **[GL-PUB-001] Compare self-hosting with managed external deployment**
  - Sequence: 321. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Record cost, uptime, patching, bandwidth, TLS, backups and ops burden.
  - keep public hosting separate from the private NAS plan and choose an owner-approved option.
<!-- notes:GL-PUB-001 -->
_Add evidence or decisions here._
<!-- /notes:GL-PUB-001 -->

<a id="task-gl-pub-002"></a>
- [ ] **[GL-PUB-002] Configure public origins DNS TLS and production authentication**
  - Sequence: 322. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-001.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Validate real provider callback/logout/origins, cookie/token settings, HTTPS redirects and least-privilege CORS for the chosen host.
<!-- notes:GL-PUB-002 -->
_Add evidence or decisions here._
<!-- /notes:GL-PUB-002 -->

<a id="task-gl-pub-003"></a>
- [ ] **[GL-PUB-003] Automate external deployment from verified release digests**
  - Sequence: 323. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-002.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Deploy exact tested artifacts with protected secrets, health gates, migration controls and rollback.
  - no production checkout npm install or unreviewed latest tag.
<!-- notes:GL-PUB-003 -->
_Add evidence or decisions here._
<!-- /notes:GL-PUB-003 -->

<a id="task-gl-pub-004"></a>
- [ ] **[GL-PUB-004] Provide private friend review with release identity**
  - Sequence: 324. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-003.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Invite reviewers through approved private access/accounts, document enabled games/features and collect device/workflow findings against a specific build.
<!-- notes:GL-PUB-004 -->
_Add evidence or decisions here._
<!-- /notes:GL-PUB-004 -->

<a id="task-gl-pub-005"></a>
- [ ] **[GL-PUB-005] Add maintained changelog and actionable feedback**
  - Sequence: 325. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-004.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Users can identify version/SHA, report issues with redacted context and see reviewed changes.
  - feedback has ownership, access control and spam limits.
<!-- notes:GL-PUB-005 -->
_Add evidence or decisions here._
<!-- /notes:GL-PUB-005 -->

<a id="task-gl-pub-006"></a>
- [ ] **[GL-PUB-006] Complete public security privacy and content-rights checks**
  - Sequence: 326. Priority: p1.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-005.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Validate account isolation, editor authorization, rate limits, dependency findings, secret rotation, retention/export/delete flows and permission to redistribute source content/media.
<!-- notes:GL-PUB-006 -->
_Add evidence or decisions here._
<!-- /notes:GL-PUB-006 -->

<a id="task-gl-pub-007"></a>
- [ ] **[GL-PUB-007] Exercise production restore and incident procedures**
  - Sequence: 327. Priority: p1.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-006.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Monitor uptime/errors/data freshness/storage and rehearse DB plus media restore, catalog rollback, failed deploy and credential compromise to agreed RPO/RTO.
<!-- notes:GL-PUB-007 -->
_Add evidence or decisions here._
<!-- /notes:GL-PUB-007 -->

<a id="task-gl-pub-008"></a>
- [ ] **[GL-PUB-008] Release a bounded public launch candidate**
  - Sequence: 328. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-007.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Close blockers, select ready features, migrate deliberately, run guest/account/editor smoke tests and record a go/no-go decision with accountable owners.
<!-- notes:GL-PUB-008 -->
_Add evidence or decisions here._
<!-- /notes:GL-PUB-008 -->

<a id="task-gl-pub-009"></a>
- [ ] **[GL-PUB-009] Publish evidence-backed portfolio and promotion material**
  - Sequence: 329. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-008.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Resume/demo/repository descriptions explain real contributions and AI assistance accurately, use permitted artwork and omit private data/credentials.
<!-- notes:GL-PUB-009 -->
_Add evidence or decisions here._
<!-- /notes:GL-PUB-009 -->

<a id="task-gl-pub-010"></a>
- [ ] **[GL-PUB-010] GATE maintain the launched service**
  - Sequence: 330. Priority: p1.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-009.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Assign recurring dependency/source/schema/backup/permission reviews, support triage and cost checks.
  - collect first-week feedback and plan the next release.
<!-- notes:GL-PUB-010 -->
_Add evidence or decisions here._
<!-- /notes:GL-PUB-010 -->

## Active queue

[Contents](#contents) | [Todoist CSV](active-250-todoist.csv)

The batch contains up to 250 unfinished tasks in dependency order. Follow a task for its dependencies, files and notes.

1. [AR-T01-001](#task-ar-t01-001) Record the existing GameDocument and GameRegistration baseline
2. [AR-T01-002](#task-ar-t01-002) Document the game configuration ownership boundary
3. [AR-T01-003](#task-ar-t01-003) Replace unknown game content arrays with domain contracts
4. [AR-T01-004](#task-ar-t01-004) Separate omitted features from empty enabled features
5. [AR-T01-005](#task-ar-t01-005) Normalize game and feature visibility semantics
6. [AR-T01-006](#task-ar-t01-006) Specify revision and schema version meanings
7. [AR-T01-007](#task-ar-t01-007) Keep game version values as strings
8. [AR-T01-008](#task-ar-t01-008) Design a reversible game-document migration
9. [AR-T01-009](#task-ar-t01-009) Align game document runtime validation and serialization
10. [AR-T01-010](#task-ar-t01-010) GATE review every Game Overview contract consumer
11. [AR-T02-001](#task-ar-t02-001) Inventory every shared type and declaration export
12. [AR-T02-002](#task-ar-t02-002) Split shared definitions from personal instances
13. [AR-T02-003](#task-ar-t02-003) Name canonical material and inventory contracts
14. [AR-T02-004](#task-ar-t02-004) Name weapon and equipment definition and instance contracts
15. [AR-T02-005](#task-ar-t02-005) Normalize character definition and collection contracts
16. [AR-T02-006](#task-ar-t02-006) Normalize event definition and occurrence contracts
17. [AR-T02-007](#task-ar-t02-007) Normalize quest group route and completion contracts
18. [AR-T02-008](#task-ar-t02-008) Normalize team plan farming and dashboard contracts
19. [AR-T02-009](#task-ar-t02-009) Validate account revision and conflict response contracts
20. [AR-T02-010](#task-ar-t02-010) GATE publish the shared content contract map
21. [AR-T03-001](#task-ar-t03-001) Agree domain folder and naming conventions
22. [AR-T03-002](#task-ar-t03-002) Move declarations into owned lib domains incrementally
23. [AR-T03-003](#task-ar-t03-003) Separate compatibility Entry from canonical models
24. [AR-T03-004](#task-ar-t03-004) Consolidate duplicate constants and enum terminology
25. [AR-T03-005](#task-ar-t03-005) Review type barrels and import cycles
26. [AR-T03-006](#task-ar-t03-006) Make boundary validation authoritative
27. [AR-T03-007](#task-ar-t03-007) Replace unsafe any and misleading unknown casts
28. [AR-T03-008](#task-ar-t03-008) Keep per-game rules data-driven
29. [AR-T03-009](#task-ar-t03-009) Update aliases build configs and type-check scopes
30. [AR-T03-010](#task-ar-t03-010) GATE close the declaration and constants pass
31. [AR-LNT-001](#task-ar-lnt-001) Record the shared ESLint package as the primary rule source
32. [AR-LNT-002](#task-ar-lnt-002) Make shared-config installation reproducible
33. [AR-LNT-003](#task-ar-lnt-003) Update shared package dependencies and compatibility
34. [AR-LNT-004](#task-ar-lnt-004) Scope Angular rules to the Angular app
35. [AR-LNT-005](#task-ar-lnt-005) Preserve typed linting for every TypeScript project
36. [AR-LNT-006](#task-ar-lnt-006) Provide the correct Vitest and Node test adapters
37. [AR-LNT-007](#task-ar-lnt-007) Keep local boundary and environment rules explicit
38. [AR-LNT-008](#task-ar-lnt-008) Replace copied application rules with narrow overrides
39. [AR-LNT-009](#task-ar-lnt-009) Resolve rule failures without hiding correctness problems
40. [AR-LNT-010](#task-ar-lnt-010) GATE accept the shared ESLint integration
41. [GL-BAS-001](#task-gl-bas-001) Record the accepted current project baseline
42. [GL-BAS-002](#task-gl-bas-002) Back up code configuration data and uploaded media
43. [GL-BAS-003](#task-gl-bas-003) Record the accepted branch and deployment state
44. [GL-BAS-004](#task-gl-bas-004) Document main as the production target
45. [GL-BAS-005](#task-gl-bas-005) Define dev and AI branch integration policy
46. [GL-BAS-006](#task-gl-bas-006) Define code and data release boundaries
47. [GL-BAS-007](#task-gl-bas-007) Set launch scope and readiness criteria
48. [GL-BAS-008](#task-gl-bas-008) Set maintenance budget and recovery targets
49. [GL-BAS-009](#task-gl-bas-009) Create release and decision records
50. [GL-BAS-010](#task-gl-bas-010) GATE approve a recoverable baseline
51. [GL-ID-001](#task-gl-id-001) Define an explicit change-origin declaration
52. [GL-ID-002](#task-gl-id-002) Keep authorship distinct from assistance metadata
53. [GL-ID-003](#task-gl-id-003) Use dedicated automation service identities
54. [GL-ID-004](#task-gl-id-004) Label AI work and human maintenance consistently
55. [GL-ID-005](#task-gl-id-005) Make origin metadata survive merges and releases
56. [GL-ID-006](#task-gl-id-006) Enforce review based on risk rather than origin alone
57. [GL-ID-007](#task-gl-id-007) Evaluate CodeRabbit as advisory review with clear ownership
58. [GL-ID-008](#task-gl-id-008) Restrict privileged workflow execution paths
59. [GL-ID-009](#task-gl-id-009) Test provenance policy and exceptions end to end
60. [GL-ID-010](#task-gl-id-010) GATE trace a change from author to deployed artifact
61. [GL-CI-001](#task-gl-ci-001) Record existing CI and promotion workflow capabilities
62. [GL-CI-002](#task-gl-ci-002) Reproduce the declared Node npm and lockfile toolchain
63. [GL-CI-003](#task-gl-ci-003) Make all required gates execute for the exact candidate SHA
64. [GL-CI-004](#task-gl-ci-004) Include parser fixtures and browser integration in release gating
65. [GL-CI-005](#task-gl-ci-005) Review runner OS action pinning caches and secrets
66. [GL-CI-006](#task-gl-ci-006) Verify branch rulesets on the actual repository
67. [GL-CI-007](#task-gl-ci-007) Implement safe dev-to-main automatic promotion
68. [GL-CI-008](#task-gl-ci-008) Verify automation trigger and token behavior
69. [GL-CI-009](#task-gl-ci-009) Build scan and publish immutable release artifacts
70. [GL-CI-010](#task-gl-ci-010) GATE rehearse success failure hotfix and rollback promotion
71. [AI-LEG-001](#task-ai-leg-001) Record existing feature implementations before extending them
72. [AI-LEG-002](#task-ai-leg-002) Create reviewed AI-sized implementation briefs
73. [AI-LEG-003](#task-ai-leg-003) Create safe branch and checkpoint practices
74. [AI-LEG-004](#task-ai-leg-004) Map every legacy module to consumers and replacements
75. [AI-LEG-005](#task-ai-leg-005) Move misplaced runtime and declaration code incrementally
76. [AI-LEG-006](#task-ai-leg-006) Replace monolithic feature entry points with owned modules
77. [AI-LEG-007](#task-ai-leg-007) Remove unused files and dependencies with evidence
78. [AI-LEG-008](#task-ai-leg-008) Mark remaining compatibility code with exit criteria
79. [AI-LEG-009](#task-ai-leg-009) Require behavioral tests and reviewable diffs
80. [AI-LEG-010](#task-ai-leg-010) GATE accept the cleanup foundation
81. [AR-PAR-001](#task-ar-par-001) Record active sync versus legacy parser entry points
82. [AR-PAR-002](#task-ar-par-002) Centralize parser configuration and capability schemas
83. [AR-PAR-003](#task-ar-par-003) Separate browser acquisition from extraction
84. [AR-PAR-004](#task-ar-par-004) Separate normalization reconciliation and persistence
85. [AR-PAR-005](#task-ar-par-005) Unify version and release-date extraction
86. [AR-PAR-006](#task-ar-par-006) Make recurring generation deterministic
87. [AR-PAR-007](#task-ar-par-007) Protect catalog and personal data during imports
88. [AR-PAR-008](#task-ar-par-008) Make partial source coverage visible
89. [AR-PAR-009](#task-ar-par-009) Retire legacy parser code only after parity evidence
90. [AR-PAR-010](#task-ar-par-010) GATE review every parser file and script
91. [GL-REL-001](#task-gl-rel-001) Define application and data release version policies
92. [GL-REL-002](#task-gl-rel-002) Establish the canonical changelog and preserve history
93. [GL-REL-003](#task-gl-rel-003) Collect reviewed change notes with each pull request
94. [GL-REL-004](#task-gl-rel-004) Maintain Unreleased entries during development
95. [GL-REL-005](#task-gl-rel-005) Create immutable version tags and release manifests
96. [GL-REL-006](#task-gl-rel-006) Draft review and publish release notes
97. [GL-REL-007](#task-gl-rel-007) Track deployment promotion separately from releases
98. [GL-REL-008](#task-gl-rel-008) Document hotfix rollback and withdrawn-release handling
99. [GL-REL-009](#task-gl-rel-009) Expose release identity and changelog to reviewers
100. [GL-REL-010](#task-gl-rel-010) GATE rehearse the complete release lifecycle
101. [DP-CON-001](#task-dp-con-001) Record the active eight-game parser baseline
102. [DP-CON-002](#task-dp-con-002) Create a game by capability coverage matrix
103. [DP-CON-003](#task-dp-con-003) Define canonical ingest records and provenance
104. [DP-CON-004](#task-dp-con-004) Define stable external-to-canonical ID mapping
105. [DP-CON-005](#task-dp-con-005) Define per-field import ownership and editor locks
106. [DP-CON-006](#task-dp-con-006) Define run manifests and reviewable change sets
107. [DP-CON-007](#task-dp-con-007) Version source schemas and extraction fixtures
108. [DP-CON-008](#task-dp-con-008) Add selective capability CLI and validation
109. [DP-CON-009](#task-dp-con-009) Extend runtime validation and storage adapters
110. [DP-CON-010](#task-dp-con-010) GATE prove additive import isolation
111. [AR-EVT-001](#task-ar-evt-001) Map event definitions occurrences and story references
112. [AR-EVT-002](#task-ar-evt-002) Centralize date precision and server-day semantics
113. [AR-EVT-003](#task-ar-evt-003) Unify event classification and source normalization
114. [AR-EVT-004](#task-ar-evt-004) Make balanced scheduling a shared pure service
115. [AR-EVT-005](#task-ar-evt-005) Stabilize completion updates and conflict recovery
116. [AR-EVT-006](#task-ar-evt-006) Normalize filter and calendar preference persistence
117. [AR-EVT-007](#task-ar-evt-007) Separate event view models from account write models
118. [AR-EVT-008](#task-ar-evt-008) Harden event reconciliation migrations
119. [AR-EVT-009](#task-ar-evt-009) Consolidate event tests and browser scenarios
120. [AR-EVT-010](#task-ar-evt-010) GATE review every events-management file
121. [GL-NAS-001](#task-gl-nas-001) Inspect the existing NAS MongoDB deployment
122. [GL-NAS-002](#task-gl-nas-002) Package a production app and API runtime
123. [GL-NAS-003](#task-gl-nas-003) Move uploads outside the source checkout
124. [GL-NAS-004](#task-gl-nas-004) Define a reproducible private container stack
125. [GL-NAS-005](#task-gl-nas-005) Protect NAS and MongoDB network access
126. [GL-NAS-006](#task-gl-nas-006) Verify existing NAS data and prepare app connectivity
127. [GL-NAS-007](#task-gl-nas-007) Implement simple pull-based deployment and rollback
128. [GL-NAS-008](#task-gl-nas-008) Rehearse updates without a staging environment
129. [GL-NAS-009](#task-gl-nas-009) Document NAS patching backups and resource limits
130. [GL-NAS-010](#task-gl-nas-010) GATE operate one stable private NAS deployment
131. [AR-GAM-001](#task-ar-gam-001) Consolidate game registry and configuration adapters
132. [AR-GAM-002](#task-ar-gam-002) Audit editor-only publication configuration
133. [AR-GAM-003](#task-ar-gam-003) Separate personal library state from shared game state
134. [AR-GAM-004](#task-ar-gam-004) Unify feature-aware navigation and route guards
135. [AR-GAM-005](#task-ar-gam-005) Remove duplicate game metadata projections
136. [AR-GAM-006](#task-ar-gam-006) Refactor game editor validation and upload save boundaries
137. [AR-GAM-007](#task-ar-gam-007) Serialize personal library saves across tabs
138. [AR-GAM-008](#task-ar-gam-008) Audit game lifecycle reference preservation
139. [AR-GAM-009](#task-ar-gam-009) Align game collection list search and sorting models
140. [AR-GAM-010](#task-ar-gam-010) GATE review every game-management consumer
141. [AR-ST1-001](#task-ar-st1-001) Map canonical content and story placement identities
142. [AR-ST1-002](#task-ar-st1-002) Consolidate template-to-domain adapters
143. [AR-ST1-003](#task-ar-st1-003) Centralize completion totals and eligibility
144. [AR-ST1-004](#task-ar-st1-004) Make requirements lookup use canonical references
145. [AR-ST1-005](#task-ar-st1-005) Specify branching route rules and reversibility
146. [AR-ST1-006](#task-ar-st1-006) Isolate template conversion and preserved-content logic
147. [AR-ST1-007](#task-ar-st1-007) Unify character and event reference editing
148. [AR-ST1-008](#task-ar-st1-008) Remove obsolete sub-quest and split-note behavior safely
149. [AR-ST1-009](#task-ar-st1-009) Validate catalog reference graphs on the server
150. [AR-ST1-010](#task-ar-st1-010) GATE close story contract and progression migration
151. [AR-ST2-001](#task-ar-st2-001) Split the oversized story editor by responsibility
152. [AR-ST2-002](#task-ar-st2-002) Share content row and header presentation consistently
153. [AR-ST2-003](#task-ar-st2-003) Keep shared selector configuration centralized
154. [AR-ST2-004](#task-ar-st2-004) Make navigation reflect page order and hash links
155. [AR-ST2-005](#task-ar-st2-005) Stabilize scroll position and active-section detection
156. [AR-ST2-006](#task-ar-st2-006) Preserve DOM identity during completion saves
157. [AR-ST2-007](#task-ar-st2-007) Consolidate story search and completion filters
158. [AR-ST2-008](#task-ar-st2-008) Audit light dark and responsive template styling
159. [AR-ST2-009](#task-ar-st2-009) Replace brittle browser selectors with behavior contracts
160. [AR-ST2-010](#task-ar-st2-010) GATE review every story UI and associated style file
161. [DP-MAT-001](#task-dp-mat-001) Select and record authoritative material sources
162. [DP-MAT-002](#task-dp-mat-002) Extract material identities and metadata
163. [DP-MAT-003](#task-dp-mat-003) Extract material artwork and attribution references
164. [DP-MAT-004](#task-dp-mat-004) Extract currency and experience material semantics
165. [DP-MAT-005](#task-dp-mat-005) Extract acquisition source mappings
166. [DP-MAT-006](#task-dp-mat-006) Extract crafting and conversion recipes
167. [DP-MAT-007](#task-dp-mat-007) Extract availability and reset metadata
168. [DP-MAT-008](#task-dp-mat-008) Stage material additions and updates for review
169. [DP-MAT-009](#task-dp-mat-009) Test material parsing across supported layouts
170. [DP-MAT-010](#task-dp-mat-010) GATE import materials without changing inventory counts
171. [AI-INV-001](#task-ai-inv-001) Verify current inventory workflows against acceptance criteria
172. [AI-INV-002](#task-ai-inv-002) Connect canonical parsed material definitions
173. [AI-INV-003](#task-ai-inv-003) Enforce personal quantity and shared catalog separation
174. [AI-INV-004](#task-ai-inv-004) Harden optimistic quantity writes and retry recovery
175. [AI-INV-005](#task-ai-inv-005) Harden import preview and reset semantics
176. [AI-INV-006](#task-ai-inv-006) Harden recipes and atomic crafting calculations
177. [AI-INV-007](#task-ai-inv-007) Make requirements provenance and double-counting explicit
178. [AI-INV-008](#task-ai-inv-008) Complete category rarity and item editor integration
179. [AI-INV-009](#task-ai-inv-009) Test large inventories accessibility and offline recovery
180. [AI-INV-010](#task-ai-inv-010) GATE sign off inventory end to end
181. [GL-CRON-001](#task-gl-cron-001) Validate the parser container on the actual NAS
182. [GL-CRON-002](#task-gl-cron-002) Validate headed browser requirements honestly
183. [GL-CRON-003](#task-gl-cron-003) Create one Monday scheduler for a two-month horizon
184. [GL-CRON-004](#task-gl-cron-004) Prevent overlapping crawler and deployment runs
185. [GL-CRON-005](#task-gl-cron-005) Store secrets reports and browser state safely
186. [GL-CRON-006](#task-gl-cron-006) Handle partial source failures and protection pages
187. [GL-CRON-007](#task-gl-cron-007) Add run health alerts and freshness checks
188. [GL-CRON-008](#task-gl-cron-008) Test replay retry and idempotence on NAS
189. [GL-CRON-009](#task-gl-cron-009) Document scheduler maintenance and source review
190. [GL-CRON-010](#task-gl-cron-010) GATE observe scheduled runs and recovery evidence
191. [DP-WPN-001](#task-dp-wpn-001) Map per-game weapon systems and terminology
192. [DP-WPN-002](#task-dp-wpn-002) Extract weapon identity rarity and allowed types
193. [DP-WPN-003](#task-dp-wpn-003) Extract level promotion and enhancement limits
194. [DP-WPN-004](#task-dp-wpn-004) Extract base and scaling stats by level
195. [DP-WPN-005](#task-dp-wpn-005) Extract passive effects and enhancement descriptions
196. [DP-WPN-006](#task-dp-wpn-006) Extract upgrade material and currency costs
197. [DP-WPN-007](#task-dp-wpn-007) Resolve weapon restrictions and character compatibility
198. [DP-WPN-008](#task-dp-wpn-008) Review weapon diff and editor-override behavior
199. [DP-WPN-009](#task-dp-wpn-009) Test weapon fixture and identity edge cases
200. [DP-WPN-010](#task-dp-wpn-010) GATE import weapon definitions without personal side effects
201. [DP-EQP-001](#task-dp-eqp-001) Map equipment families and slot models per game
202. [DP-EQP-002](#task-dp-eqp-002) Extract equipment and set identities
203. [DP-EQP-003](#task-dp-eqp-003) Extract set bonuses and effect text
204. [DP-EQP-004](#task-dp-eqp-004) Extract permitted main and substat pools
205. [DP-EQP-005](#task-dp-eqp-005) Extract equipment progression rules
206. [DP-EQP-006](#task-dp-eqp-006) Extract upgrade and salvage rules where verified
207. [DP-EQP-007](#task-dp-eqp-007) Extract equipment acquisition sources
208. [DP-EQP-008](#task-dp-eqp-008) Stage conflicting set and stat changes
209. [DP-EQP-009](#task-dp-eqp-009) Test equipment source variants and missing tables
210. [DP-EQP-010](#task-dp-eqp-010) GATE import shared equipment only
211. [AI-EQP-001](#task-ai-eqp-001) Define the no-new-UI equipment delivery boundary
212. [AI-EQP-002](#task-ai-eqp-002) Unify weapon and equipment shared definition lookups
213. [AI-EQP-003](#task-ai-eqp-003) Validate multiple owned copies and stable instance IDs
214. [AI-EQP-004](#task-ai-eqp-004) Enforce valid character slot assignments atomically
215. [AI-EQP-005](#task-ai-eqp-005) Track current and target progression independently
216. [AI-EQP-006](#task-ai-eqp-006) Compute upgrade costs from verified canonical recipes
217. [AI-EQP-007](#task-ai-eqp-007) Add idempotent upgrade application and concurrency checks
218. [AI-EQP-008](#task-ai-eqp-008) Migrate legacy equipment names without data loss
219. [AI-EQP-009](#task-ai-eqp-009) Test account isolation transfer unequip and deletion constraints
220. [AI-EQP-010](#task-ai-eqp-010) GATE publish the tracking service contract
221. [DP-CHR-001](#task-dp-chr-001) Map shared character IDs to existing story references
222. [DP-CHR-002](#task-dp-chr-002) Extract character name rarity and classification
223. [DP-CHR-003](#task-dp-chr-003) Extract character release version and date precision
224. [DP-CHR-004](#task-dp-chr-004) Extract icon splash art and banner references
225. [DP-CHR-005](#task-dp-chr-005) Extract skills and passive descriptions
226. [DP-CHR-006](#task-dp-chr-006) Extract progression profiles and game-rule links
227. [DP-CHR-007](#task-dp-chr-007) Extract character upgrade costs and unlock requirements
228. [DP-CHR-008](#task-dp-chr-008) Preserve resources and manually curated guide links
229. [DP-CHR-009](#task-dp-chr-009) Test character variants aliases and incomplete pages
230. [DP-CHR-010](#task-dp-chr-010) GATE unify parsed characters across consumers
231. [AI-CHR-001](#task-ai-chr-001) Verify the existing shared catalog and collection baseline
232. [AI-CHR-002](#task-ai-chr-002) Connect parsed shared characters without duplicate story records
233. [AI-CHR-003](#task-ai-chr-003) Complete per-game attribute and progression validation
234. [AI-CHR-004](#task-ai-chr-004) Harden collection add remove favorite and target semantics
235. [AI-CHR-005](#task-ai-chr-005) Integrate domain equipment tracking into existing build state
236. [AI-CHR-006](#task-ai-chr-006) Keep shared editing and personal build saves separate
237. [AI-CHR-007](#task-ai-chr-007) Unify material cost and missing-data feedback
238. [AI-CHR-008](#task-ai-chr-008) Harden details dialog accessibility drafts and performance
239. [AI-CHR-009](#task-ai-chr-009) Test existing saves rule changes and cross-account behavior
240. [AI-CHR-010](#task-ai-chr-010) GATE accept character workflows on supported games
241. [DP-EVD-001](#task-dp-evd-001) Inventory event details required by current consumers
242. [DP-EVD-002](#task-dp-evd-002) Extract event summaries artwork and source references
243. [DP-EVD-003](#task-dp-evd-003) Extract objectives stages and progression units
244. [DP-EVD-004](#task-dp-evd-004) Extract access requirements and related quests
245. [DP-EVD-005](#task-dp-evd-005) Extract rewards and participation metadata where supported
246. [DP-EVD-006](#task-dp-evd-006) Separate announced unknown and withdrawn dates
247. [DP-EVD-007](#task-dp-evd-007) Audit summoning banners and permanent modes per game
248. [DP-EVD-008](#task-dp-evd-008) Fix documented dynamic-source layout gaps with fixtures
249. [DP-EVD-009](#task-dp-evd-009) Test deduplication of file links titles and repeated cycles
250. [DP-EVD-010](#task-dp-evd-010) GATE validate two-month recurrence and dynamic coverage

## Retired task history

[Contents](#contents)

No retired task IDs.

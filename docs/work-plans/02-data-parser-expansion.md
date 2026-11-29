# Data Parsers Refactoring / Expansion

Extend the active synchronization pipeline to shared materials, weapons, equipment, characters, detailed events and content deltas. Reuse existing registries and import safeguards. A successful scrape of configured pages is not proof of complete game coverage.

Generated 2026-11-29 (America/New_York), checkout dev @ b7e49bfbf6df5b45dc5771a6de9346727202c9a4. **1/80 complete**; 69 tasks in the current combined active batch.

Edit checkboxes and the marked evidence/decision blocks. Regenerate using the [working-plan instructions](README.md); IDs and completed work survive regeneration. A checked baseline task only records its stated acceptance, not completion of its whole feature. Unchecked review tasks may concern code that already works.

These are proposed activities, not executed code changes or verified production settings. Section scopes include sibling tests, templates, styles, configuration and documentation. Cross-document dependencies identify the implementing owner; do not independently rebuild the same feature in both plans.

## Sequence and scope

| Phase | Complete | Source scope |
| --- | ---: | --- |
| 01 - Ingestion contracts and source capabilities | 1/10 | [projects/data-parser/src/sync](../../projects/data-parser/src/sync), [projects/data-parser/config](../../projects/data-parser/config), [projects/data-parser/src/services](../../projects/data-parser/src/services), [projects/lib/types](../../projects/lib/types) |
| 02 - Materials data parsing | 0/10 | [projects/data-parser/src/sync](../../projects/data-parser/src/sync), [projects/lib/types/inventory.type.ts](../../projects/lib/types/inventory.type.ts), [projects/common/inventory](../../projects/common/inventory), [projects/common/farming](../../projects/common/farming) |
| 03 - Weapons data parsing | 0/10 | [projects/data-parser/src/sync](../../projects/data-parser/src/sync), [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts), [projects/common/characters](../../projects/common/characters) |
| 04 - Equipment data parsing | 0/10 | [projects/data-parser/src/sync](../../projects/data-parser/src/sync), [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts), [projects/lib/types/farming-config.type.ts](../../projects/lib/types/farming-config.type.ts) |
| 05 - Character data parsing | 0/10 | [projects/data-parser/src/sync](../../projects/data-parser/src/sync), [projects/lib/types/character.type.ts](../../projects/lib/types/character.type.ts), [projects/lib/types/character-extension.type.ts](../../projects/lib/types/character-extension.type.ts), [projects/common/characters](../../projects/common/characters) |
| 06 - Detailed events and recurring activities | 0/10 | [projects/data-parser/src/sync/source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts), [projects/data-parser/src/sync/extract.ts](../../projects/data-parser/src/sync/extract.ts), [projects/data-parser/src/sync/event-dates.spec.ts](../../projects/data-parser/src/sync/event-dates.spec.ts), [projects/common/events](../../projects/common/events) |
| 07 - Content deltas and safe publication | 0/10 | [projects/data-parser/src/sync](../../projects/data-parser/src/sync), [projects/data-parser/src/services/data-service.ts](../../projects/data-parser/src/services/data-service.ts), [projects/middleware/src/modules/documents](../../projects/middleware/src/modules/documents), [projects/middleware/scripts/migrations](../../projects/middleware/scripts/migrations) |
| 08 - Per-game rollout and proposed next capabilities | 0/10 | [projects/data-parser/config](../../projects/data-parser/config), [projects/data-parser/src/sync/game-profiles.ts](../../projects/data-parser/src/sync/game-profiles.ts), [docs/data-parsers.md](02-data-parser-expansion.md#reference-docs-data-parsers-md), [projects/data-parser/Dockerfile](../../projects/data-parser/Dockerfile) |

Supported source scope starts with every parser configuration: Endfield, FGO, Genshin, GF2, Star Rail, NTE, Wuthering Waves and ZZZ. Final Fantasy XIV is excluded by the existing parser scope; new game configurations must be added to the capability matrix. Unsupported systems are explicit, not fabricated universal weapon/equipment rules.

## Checklist

### 01 - Ingestion contracts and source capabilities

Scope: [projects/data-parser/src/sync](../../projects/data-parser/src/sync), [projects/data-parser/config](../../projects/data-parser/config), [projects/data-parser/src/services](../../projects/data-parser/src/services), [projects/lib/types](../../projects/lib/types).

- [x] **[DP-CON-001] Record the active eight-game parser baseline**
  - After: AR-PAR-010. Priority: p2. Active queue: not in current batch.
  - Done when: Source inspection records runner, profiles, version/events/recurrence commands and legacy separation; historical live reports remain dated evidence, not current success claims.
  - Completion recorded: 2026-11-29. Existing source baseline only; no live deployment or full feature acceptance is implied.
  <!-- notes:DP-CON-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-001 -->

- [ ] **[DP-CON-002] Create a game by capability coverage matrix**
  - After: AR-PAR-010, DP-CON-001. Priority: p2. Active queue: 77.
  - Done when: Every configuration gets version, recurrence, materials, weapons, equipment, characters, event details and delta statuses: supported/partial/unsupported/not applicable.
  <!-- notes:DP-CON-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-002 -->

- [ ] **[DP-CON-003] Define canonical ingest records and provenance**
  - After: AR-PAR-010, DP-CON-002. Priority: p2. Active queue: 78.
  - Done when: Imported candidates carry game ID, source ID/URL, region/language, fetched time, source revision and transformation version outside personal progress.
  <!-- notes:DP-CON-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-003 -->

- [ ] **[DP-CON-004] Define stable external-to-canonical ID mapping**
  - After: AR-PAR-010, DP-CON-003. Priority: p2. Active queue: 79.
  - Done when: Renames, punctuation changes, aliases and localized titles resolve to stable identities instead of generating new records on each scrape.
  <!-- notes:DP-CON-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-004 -->

- [ ] **[DP-CON-005] Define per-field import ownership and editor locks**
  - After: AR-PAR-010, DP-CON-004. Priority: p2. Active queue: 80.
  - Done when: Source-owned, manually curated and derived fields have explicit merge precedence; parser reruns preserve editor overrides.
  <!-- notes:DP-CON-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-005 -->

- [ ] **[DP-CON-006] Define run manifests and reviewable change sets**
  - After: AR-PAR-010, DP-CON-005. Priority: p2. Active queue: 81.
  - Done when: Dry runs produce adds, updates, unchanged, unresolved and retirement candidates with counts, reasons and affected references.
  <!-- notes:DP-CON-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-006 -->

- [ ] **[DP-CON-007] Version source schemas and extraction fixtures**
  - After: AR-PAR-010, DP-CON-006. Priority: p2. Active queue: 82.
  - Done when: Layout changes invalidate specific adapters; replaying a versioned fixture can reproduce its report without live navigation.
  <!-- notes:DP-CON-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-007 -->

- [ ] **[DP-CON-008] Add selective capability CLI and validation**
  - After: AR-PAR-010, DP-CON-007. Priority: p2. Active queue: 83.
  - Done when: Commands can target games/capabilities and validate config before network or DB access; unsupported selections fail clearly.
  <!-- notes:DP-CON-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-008 -->

- [ ] **[DP-CON-009] Extend runtime validation and storage adapters**
  - After: AR-PAR-010, DP-CON-008. Priority: p2. Active queue: 84.
  - Done when: Schema validation rejects malformed candidates and imports through canonical game contracts rather than unknown arrays.
  <!-- notes:DP-CON-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-009 -->

- [ ] **[DP-CON-010] GATE prove additive import isolation**
  - After: AR-PAR-010, DP-CON-009. Priority: p1. Active queue: 85.
  - Done when: Fixture and disposable-DB runs show idempotence, no personal writes, preservation of unrelated fields and safe rollback manifests for each capability.
  <!-- notes:DP-CON-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CON-010 -->

### 02 - Materials data parsing

Scope: [projects/data-parser/src/sync](../../projects/data-parser/src/sync), [projects/lib/types/inventory.type.ts](../../projects/lib/types/inventory.type.ts), [projects/common/inventory](../../projects/common/inventory), [projects/common/farming](../../projects/common/farming).

- [ ] **[DP-MAT-001] Select and record authoritative material sources**
  - After: DP-CON-010. Priority: p2. Active queue: 136.
  - Done when: Each game has reviewed source/licensing/locale coverage and an explicit unsupported status where no reliable source is available.
  <!-- notes:DP-MAT-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-001 -->

- [ ] **[DP-MAT-002] Extract material identities and metadata**
  - After: DP-CON-010, DP-MAT-001. Priority: p2. Active queue: 137.
  - Done when: Canonical IDs, English names, descriptions, rarity, category, stack rules and source URLs are validated without inventing absent values.
  <!-- notes:DP-MAT-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-002 -->

- [ ] **[DP-MAT-003] Extract material artwork and attribution references**
  - After: DP-CON-010, DP-MAT-002. Priority: p2. Active queue: 138.
  - Done when: Image URLs/credits link to existing asset infrastructure with a controlled download/cache policy and no personal media writes.
  <!-- notes:DP-MAT-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-003 -->

- [ ] **[DP-MAT-004] Extract currency and experience material semantics**
  - After: DP-CON-010, DP-MAT-003. Priority: p2. Active queue: 139.
  - Done when: Currencies, EXP items and generic materials are distinguished with exact quantity/unit representations.
  <!-- notes:DP-MAT-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-004 -->

- [ ] **[DP-MAT-005] Extract acquisition source mappings**
  - After: DP-CON-010, DP-MAT-004. Priority: p2. Active queue: 140.
  - Done when: Many-to-many material/source relationships include locations and URLs; unknown locations remain visible as unknown.
  <!-- notes:DP-MAT-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-005 -->

- [ ] **[DP-MAT-006] Extract crafting and conversion recipes**
  - After: DP-CON-010, DP-MAT-005. Priority: p2. Active queue: 141.
  - Done when: Inputs, outputs, currency costs, quantities and unlock references use existing material IDs and reject cycles/ambiguous identities.
  <!-- notes:DP-MAT-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-006 -->

- [ ] **[DP-MAT-007] Extract availability and reset metadata**
  - After: DP-CON-010, DP-MAT-006. Priority: p2. Active queue: 142.
  - Done when: Weekdays, server regions, reset calendars and exceptions retain provenance and do not use machine-local assumptions.
  <!-- notes:DP-MAT-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-007 -->

- [ ] **[DP-MAT-008] Stage material additions and updates for review**
  - After: DP-CON-010, DP-MAT-007. Priority: p2. Active queue: 143.
  - Done when: Field diffs respect manual category overrides, stable IDs and currently referenced recipes and plans.
  <!-- notes:DP-MAT-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-008 -->

- [ ] **[DP-MAT-009] Test material parsing across supported layouts**
  - After: DP-CON-010, DP-MAT-008. Priority: p2. Active queue: 144.
  - Done when: Saved fixtures cover pagination, missing rarity, renamed items, duplicate sources and unsupported schedules.
  <!-- notes:DP-MAT-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-009 -->

- [ ] **[DP-MAT-010] GATE import materials without changing inventory counts**
  - After: DP-CON-010, DP-MAT-009. Priority: p1. Active queue: 145.
  - Done when: Repeated disposable imports are no-ops after first application; user quantities, equipment copies and recipe references remain intact.
  <!-- notes:DP-MAT-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-MAT-010 -->

### 03 - Weapons data parsing

Scope: [projects/data-parser/src/sync](../../projects/data-parser/src/sync), [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts), [projects/common/characters](../../projects/common/characters).

- [ ] **[DP-WPN-001] Map per-game weapon systems and terminology**
  - After: DP-MAT-010. Priority: p2. Active queue: 166.
  - Done when: Weapons, light cones, W-Engines and equivalent systems map through configured definitions; non-applicable games are explicit.
  <!-- notes:DP-WPN-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-001 -->

- [ ] **[DP-WPN-002] Extract weapon identity rarity and allowed types**
  - After: DP-MAT-010, DP-WPN-001. Priority: p2. Active queue: 167.
  - Done when: Definitions retain stable IDs, display labels, base metadata, artwork and source provenance without creating owned copies.
  <!-- notes:DP-WPN-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-002 -->

- [ ] **[DP-WPN-003] Extract level promotion and enhancement limits**
  - After: DP-MAT-010, DP-WPN-002. Priority: p2. Active queue: 168.
  - Done when: Game rules and weapon rarity determine valid caps and transitions; unavailable rules are reported as gaps.
  <!-- notes:DP-WPN-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-003 -->

- [ ] **[DP-WPN-004] Extract base and scaling stats by level**
  - After: DP-MAT-010, DP-WPN-003. Priority: p2. Active queue: 169.
  - Done when: Curves/tables use validated units and precision; mixed percentage/flat stats cannot be silently combined.
  <!-- notes:DP-WPN-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-004 -->

- [ ] **[DP-WPN-005] Extract passive effects and enhancement descriptions**
  - After: DP-MAT-010, DP-WPN-004. Priority: p2. Active queue: 170.
  - Done when: Structured known effects retain original text and source links; unsupported formulas remain descriptions.
  <!-- notes:DP-WPN-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-005 -->

- [ ] **[DP-WPN-006] Extract upgrade material and currency costs**
  - After: DP-MAT-010, DP-WPN-005. Priority: p2. Active queue: 171.
  - Done when: Per-transition recipes use canonical material IDs and distinguish missing costs from verified zero-cost transitions.
  <!-- notes:DP-WPN-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-006 -->

- [ ] **[DP-WPN-007] Resolve weapon restrictions and character compatibility**
  - After: DP-MAT-010, DP-WPN-006. Priority: p2. Active queue: 172.
  - Done when: Known type/slot restrictions reference game rules; unverified best-in-slot recommendations are outside parser authority.
  <!-- notes:DP-WPN-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-007 -->

- [ ] **[DP-WPN-008] Review weapon diff and editor-override behavior**
  - After: DP-MAT-010, DP-WPN-007. Priority: p2. Active queue: 173.
  - Done when: Source changes are staged per field and cannot overwrite curated descriptions or personal upgrade goals.
  <!-- notes:DP-WPN-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-008 -->

- [ ] **[DP-WPN-009] Test weapon fixture and identity edge cases**
  - After: DP-MAT-010, DP-WPN-008. Priority: p2. Active queue: 174.
  - Done when: Fixtures cover renamed weapons, duplicated variants, regional differences and incomplete progression tables.
  <!-- notes:DP-WPN-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-009 -->

- [ ] **[DP-WPN-010] GATE import weapon definitions without personal side effects**
  - After: DP-MAT-010, DP-WPN-009. Priority: p1. Active queue: 175.
  - Done when: No owned weapon, assignment, current level or target is created or changed; all recipe references resolve.
  <!-- notes:DP-WPN-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-WPN-010 -->

### 04 - Equipment data parsing

Scope: [projects/data-parser/src/sync](../../projects/data-parser/src/sync), [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts), [projects/lib/types/farming-config.type.ts](../../projects/lib/types/farming-config.type.ts).

- [ ] **[DP-EQP-001] Map equipment families and slot models per game**
  - After: DP-WPN-010. Priority: p2. Active queue: 176.
  - Done when: Relics, artifacts, gear and equivalent systems have configured slots and supported applicability before extraction begins.
  <!-- notes:DP-EQP-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-001 -->

- [ ] **[DP-EQP-002] Extract equipment and set identities**
  - After: DP-WPN-010, DP-EQP-001. Priority: p2. Active queue: 177.
  - Done when: Pieces, sets, names, rarity, artwork and canonical source references remain stable across reruns.
  <!-- notes:DP-EQP-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-002 -->

- [ ] **[DP-EQP-003] Extract set bonuses and effect text**
  - After: DP-WPN-010, DP-EQP-002. Priority: p2. Active queue: 178.
  - Done when: Piece-count thresholds and descriptions are typed without assuming every game shares the same set model.
  <!-- notes:DP-EQP-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-003 -->

- [ ] **[DP-EQP-004] Extract permitted main and substat pools**
  - After: DP-WPN-010, DP-EQP-003. Priority: p2. Active queue: 179.
  - Done when: Slot, rarity, tier and unit restrictions are captured with provenance; randomized personal rolls are never scraped as account data.
  <!-- notes:DP-EQP-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-004 -->

- [ ] **[DP-EQP-005] Extract equipment progression rules**
  - After: DP-WPN-010, DP-EQP-004. Priority: p2. Active queue: 180.
  - Done when: Level/enhancement caps and allowed transitions map to the existing progression contracts.
  <!-- notes:DP-EQP-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-005 -->

- [ ] **[DP-EQP-006] Extract upgrade and salvage rules where verified**
  - After: DP-WPN-010, DP-EQP-005. Priority: p2. Active queue: 181.
  - Done when: Costs and outputs use canonical materials; unsupported salvage systems are flagged rather than approximated.
  <!-- notes:DP-EQP-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-006 -->

- [ ] **[DP-EQP-007] Extract equipment acquisition sources**
  - After: DP-WPN-010, DP-EQP-006. Priority: p2. Active queue: 182.
  - Done when: Set/piece/source links deduplicate materials and preserve source availability semantics.
  <!-- notes:DP-EQP-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-007 -->

- [ ] **[DP-EQP-008] Stage conflicting set and stat changes**
  - After: DP-WPN-010, DP-EQP-007. Priority: p2. Active queue: 183.
  - Done when: Reports identify existing character assignments or plans affected by changed rules without rewriting those assignments.
  <!-- notes:DP-EQP-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-008 -->

- [ ] **[DP-EQP-009] Test equipment source variants and missing tables**
  - After: DP-WPN-010, DP-EQP-008. Priority: p2. Active queue: 184.
  - Done when: Fixtures distinguish cosmetic variants, pieces, sets, base stats and unknown progression data.
  <!-- notes:DP-EQP-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-009 -->

- [ ] **[DP-EQP-010] GATE import shared equipment only**
  - After: DP-WPN-010, DP-EQP-009. Priority: p1. Active queue: 185.
  - Done when: Imports preserve every personal EquipmentInstance ID, rolled stat, assignment and current/target progression value.
  <!-- notes:DP-EQP-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EQP-010 -->

### 05 - Character data parsing

Scope: [projects/data-parser/src/sync](../../projects/data-parser/src/sync), [projects/lib/types/character.type.ts](../../projects/lib/types/character.type.ts), [projects/lib/types/character-extension.type.ts](../../projects/lib/types/character-extension.type.ts), [projects/common/characters](../../projects/common/characters).

- [ ] **[DP-CHR-001] Map shared character IDs to existing story references**
  - After: DP-EQP-010. Priority: p2. Active queue: 196.
  - Done when: An alias/identity report resolves current story/catalog characters before new source candidates are admitted.
  <!-- notes:DP-CHR-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-001 -->

- [ ] **[DP-CHR-002] Extract character name rarity and classification**
  - After: DP-EQP-010, DP-CHR-001. Priority: p2. Active queue: 197.
  - Done when: Weapon/damage types, roles and affiliations use configured game-rule vocabularies with unresolved-value diagnostics.
  <!-- notes:DP-CHR-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-002 -->

- [ ] **[DP-CHR-003] Extract character release version and date precision**
  - After: DP-EQP-010, DP-CHR-002. Priority: p2. Active queue: 198.
  - Done when: Introduced patch, actual date and unknown dates remain separate and retain region/source meaning.
  <!-- notes:DP-CHR-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-003 -->

- [ ] **[DP-CHR-004] Extract icon splash art and banner references**
  - After: DP-EQP-010, DP-CHR-003. Priority: p2. Active queue: 199.
  - Done when: The three artwork roles reuse shared character fields and preserve editor-selected images and attribution.
  <!-- notes:DP-CHR-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-004 -->

- [ ] **[DP-CHR-005] Extract skills and passive descriptions**
  - After: DP-EQP-010, DP-CHR-004. Priority: p2. Active queue: 200.
  - Done when: Stable skill IDs, names, unlock conditions and level caps remain independent of personal skill levels.
  <!-- notes:DP-CHR-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-005 -->

- [ ] **[DP-CHR-006] Extract progression profiles and game-rule links**
  - After: DP-EQP-010, DP-CHR-005. Priority: p2. Active queue: 201.
  - Done when: Per-character exceptions reference shared profiles rather than copying universal limits into every character.
  <!-- notes:DP-CHR-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-006 -->

- [ ] **[DP-CHR-007] Extract character upgrade costs and unlock requirements**
  - After: DP-EQP-010, DP-CHR-006. Priority: p2. Active queue: 202.
  - Done when: Recipes use material IDs and valid transition keys; missing costs remain visible warnings.
  <!-- notes:DP-CHR-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-007 -->

- [ ] **[DP-CHR-008] Preserve resources and manually curated guide links**
  - After: DP-EQP-010, DP-CHR-007. Priority: p2. Active queue: 203.
  - Done when: Parser imports enrich source-owned fields while retaining existing lore/media/community links and descriptions.
  <!-- notes:DP-CHR-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-008 -->

- [ ] **[DP-CHR-009] Test character variants aliases and incomplete pages**
  - After: DP-EQP-010, DP-CHR-008. Priority: p2. Active queue: 204.
  - Done when: Fixtures cover protagonists, alternate forms, unreleased characters, duplicate names and missing artwork.
  <!-- notes:DP-CHR-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-009 -->

- [ ] **[DP-CHR-010] GATE unify parsed characters across consumers**
  - After: DP-EQP-010, DP-CHR-009. Priority: p1. Active queue: 205.
  - Done when: Catalog, planner and story references resolve the same shared definition; ownership, equipment and user targets are unchanged.
  <!-- notes:DP-CHR-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-CHR-010 -->

### 06 - Detailed events and recurring activities

Scope: [projects/data-parser/src/sync/source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts), [projects/data-parser/src/sync/extract.ts](../../projects/data-parser/src/sync/extract.ts), [projects/data-parser/src/sync/event-dates.spec.ts](../../projects/data-parser/src/sync/event-dates.spec.ts), [projects/common/events](../../projects/common/events).

- [ ] **[DP-EVD-001] Inventory event details required by current consumers**
  - After: DP-CHR-010, AR-EVT-010. Priority: p2. Active queue: 216.
  - Done when: The matrix lists calendar/story/dashboard fields, known source coverage and deliberately unsupported reward/objective systems.
  <!-- notes:DP-EVD-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-001 -->

- [ ] **[DP-EVD-002] Extract event summaries artwork and source references**
  - After: DP-CHR-010, AR-EVT-010, DP-EVD-001. Priority: p2. Active queue: 217.
  - Done when: Details enrich a shared event definition rather than generating duplicate story/calendar records.
  <!-- notes:DP-EVD-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-002 -->

- [ ] **[DP-EVD-003] Extract objectives stages and progression units**
  - After: DP-CHR-010, AR-EVT-010, DP-EVD-002. Priority: p2. Active queue: 218.
  - Done when: Stable objective IDs, maxima, optional flags and stage links retain prior account progress where source ordering changes.
  <!-- notes:DP-EVD-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-003 -->

- [ ] **[DP-EVD-004] Extract access requirements and related quests**
  - After: DP-CHR-010, AR-EVT-010, DP-EVD-003. Priority: p2. Active queue: 219.
  - Done when: Searchable canonical references are resolved when possible; plain-text conditions remain valid and uncertainty is explicit.
  <!-- notes:DP-EVD-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-004 -->

- [ ] **[DP-EVD-005] Extract rewards and participation metadata where supported**
  - After: DP-CHR-010, AR-EVT-010, DP-EVD-004. Priority: p2. Active queue: 220.
  - Done when: Reward quantities, eligibility and units are validated independently of owned inventory or claimed status.
  <!-- notes:DP-EVD-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-005 -->

- [ ] **[DP-EVD-006] Separate announced unknown and withdrawn dates**
  - After: DP-CHR-010, AR-EVT-010, DP-EVD-005. Priority: p2. Active queue: 221.
  - Done when: Unpublished dates are not invented; missing rows are reported and do not erase existing events.
  <!-- notes:DP-EVD-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-006 -->

- [ ] **[DP-EVD-007] Audit summoning banners and permanent modes per game**
  - After: DP-CHR-010, AR-EVT-010, DP-EVD-006. Priority: p2. Active queue: 222.
  - Done when: Dedicated coverage distinguishes banners, shops, battle passes, recurring endgame cycles and one-off limited events.
  <!-- notes:DP-EVD-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-007 -->

- [ ] **[DP-EVD-008] Fix documented dynamic-source layout gaps with fixtures**
  - After: DP-CHR-010, AR-EVT-010, DP-EVD-007. Priority: p2. Active queue: 223.
  - Done when: Revalidate Endfield/Genshin/HSR/Wuwa/ZZZ and other configured adapters against fresh evidence rather than assuming November 21 findings still apply.
  <!-- notes:DP-EVD-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-008 -->

- [ ] **[DP-EVD-009] Test deduplication of file links titles and repeated cycles**
  - After: DP-CHR-010, AR-EVT-010, DP-EVD-008. Priority: p2. Active queue: 224.
  - Done when: ZZZ File: candidates, Final Callback aliases and Theater overlap produce one canonical definition per actual occurrence.
  <!-- notes:DP-EVD-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-009 -->

- [ ] **[DP-EVD-010] GATE validate two-month recurrence and dynamic coverage**
  - After: DP-CHR-010, AR-EVT-010, DP-EVD-009. Priority: p1. Active queue: 225.
  - Done when: A fixed-clock expectation report proves configured coverage per game and lists every skipped/unsupported dynamic source separately.
  <!-- notes:DP-EVD-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EVD-010 -->

### 07 - Content deltas and safe publication

Scope: [projects/data-parser/src/sync](../../projects/data-parser/src/sync), [projects/data-parser/src/services/data-service.ts](../../projects/data-parser/src/services/data-service.ts), [projects/middleware/src/modules/documents](../../projects/middleware/src/modules/documents), [projects/middleware/scripts/migrations](../../projects/middleware/scripts/migrations).

- [ ] **[DP-DEL-001] Define content snapshot and delta identity**
  - After: DP-EVD-010. Priority: p2. Active queue: 236.
  - Done when: Source/capability/schema versions and deterministic hashes define a comparable snapshot without personal data.
  <!-- notes:DP-DEL-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-001 -->

- [ ] **[DP-DEL-002] Generate field-level additions updates and unchanged sets**
  - After: DP-EVD-010, DP-DEL-001. Priority: p2. Active queue: 237.
  - Done when: Ordered canonical comparisons ignore fetch timestamps and report meaningful changed fields and provenance.
  <!-- notes:DP-DEL-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-002 -->

- [ ] **[DP-DEL-003] Represent missing source records as retirement candidates**
  - After: DP-EVD-010, DP-DEL-002. Priority: p2. Active queue: 238.
  - Done when: Absence, failure, pagination gaps and blocked sources never trigger automatic destructive clearing.
  <!-- notes:DP-DEL-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-003 -->

- [ ] **[DP-DEL-004] Provide a review and apply workflow**
  - After: DP-EVD-010, DP-DEL-003. Priority: p2. Active queue: 239.
  - Done when: Dry-run manifests can be approved by checksum and applied to the same base revision; stale manifests are rejected.
  <!-- notes:DP-DEL-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-004 -->

- [ ] **[DP-DEL-005] Preserve editor overrides and merge conflicts**
  - After: DP-EVD-010, DP-DEL-004. Priority: p2. Active queue: 240.
  - Done when: Locked/manual fields survive; competing source/editor updates create reviewable conflicts instead of last-writer-wins overwrites.
  <!-- notes:DP-DEL-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-005 -->

- [ ] **[DP-DEL-006] Link patch changes to affected content and plans**
  - After: DP-EVD-010, DP-DEL-005. Priority: p2. Active queue: 241.
  - Done when: Impact reports enumerate shared references and derived calculations while preserving user quantities and completion.
  <!-- notes:DP-DEL-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-006 -->

- [ ] **[DP-DEL-007] Store bounded delta history and rollback metadata**
  - After: DP-EVD-010, DP-DEL-006. Priority: p1. Active queue: 242.
  - Done when: Applied run IDs, old/new values and schema versions support audited recovery with explicit retention limits.
  <!-- notes:DP-DEL-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-007 -->

- [ ] **[DP-DEL-008] Add atomic or resumable import batches**
  - After: DP-EVD-010, DP-DEL-007. Priority: p2. Active queue: 243.
  - Done when: Failures cannot leave a partially applied capability silently successful; retry/resume semantics are tested.
  <!-- notes:DP-DEL-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-008 -->

- [ ] **[DP-DEL-009] Test identical stale conflicting and interrupted deltas**
  - After: DP-EVD-010, DP-DEL-008. Priority: p2. Active queue: 244.
  - Done when: Fixtures and disposable DB checks prove no-op reruns, revision failures and safe recovery without duplicate records.
  <!-- notes:DP-DEL-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-009 -->

- [ ] **[DP-DEL-010] GATE export a shared-data-only release package**
  - After: DP-EVD-010, DP-DEL-009. Priority: p1. Active queue: 245.
  - Done when: A manifest, schema version, record counts and asset checksums can be consumed by NAS-to-remote publication without account collections.
  <!-- notes:DP-DEL-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-DEL-010 -->

### 08 - Per-game rollout and proposed next capabilities

Scope: [projects/data-parser/config](../../projects/data-parser/config), [projects/data-parser/src/sync/game-profiles.ts](../../projects/data-parser/src/sync/game-profiles.ts), [docs/data-parsers.md](02-data-parser-expansion.md#reference-docs-data-parsers-md), [projects/data-parser/Dockerfile](../../projects/data-parser/Dockerfile).

- [ ] **[DP-EXT-001] Validate the Endfield capability rollout**
  - After: DP-DEL-010. Priority: p2. Active queue: not in current batch.
  - Done when: Each declared capability has current fixtures, live/blocked evidence, dry-run deltas and a preservation check; no unsupported fields are silently filled.
  <!-- notes:DP-EXT-001 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-001 -->

- [ ] **[DP-EXT-002] Validate the Genshin capability rollout**
  - After: DP-DEL-010, DP-EXT-001. Priority: p2. Active queue: not in current batch.
  - Done when: Materials, weapons, artifacts, characters, banners, events and resets have explicit per-source coverage and region/version semantics.
  <!-- notes:DP-EXT-002 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-002 -->

- [ ] **[DP-EXT-003] Validate the Star Rail capability rollout**
  - After: DP-DEL-010, DP-EXT-002. Priority: p2. Active queue: not in current batch.
  - Done when: Light cones, relics, characters, progression and recurring endgame schedules are validated separately from broad version windows.
  <!-- notes:DP-EXT-003 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-003 -->

- [ ] **[DP-EXT-004] Validate the Wuthering Waves capability rollout**
  - After: DP-DEL-010, DP-EXT-003. Priority: p2. Active queue: not in current batch.
  - Done when: Weapons, echoes/equivalent equipment, characters and dynamic event/reset layouts have supported/partial status and test evidence.
  <!-- notes:DP-EXT-004 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-004 -->

- [ ] **[DP-EXT-005] Validate the ZZZ capability rollout**
  - After: DP-DEL-010, DP-EXT-004. Priority: p2. Active queue: not in current batch.
  - Done when: W-Engines, equipment, agents, banners and cleaned event identities have independent acceptance evidence.
  <!-- notes:DP-EXT-005 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-005 -->

- [ ] **[DP-EXT-006] Validate FGO GF2 and NTE applicability**
  - After: DP-DEL-010, DP-EXT-005. Priority: p2. Active queue: not in current batch.
  - Done when: Each game's app/content version meaning, region, weapon/equipment applicability and unsupported source areas are documented; Final Fantasy XIV remains excluded unless explicitly scoped later.
  <!-- notes:DP-EXT-006 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-006 -->

- [ ] **[DP-EXT-007] Propose acquisition and upgrade-economy extensions**
  - After: DP-DEL-010, DP-EXT-006. Priority: p2. Active queue: not in current batch.
  - Done when: Rank EXP tables, currency conversions, verified drop ranges and shop limits by benefit/source reliability; no drop-rate optimizer ships without verified data.
  <!-- notes:DP-EXT-007 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-007 -->

- [ ] **[DP-EXT-008] Propose quest achievement and localization deltas**
  - After: DP-DEL-010, DP-EXT-007. Priority: p2. Active queue: not in current batch.
  - Done when: Define an opt-in backlog for quest graphs, achievements, translations and relationship extraction with source permission and identity prerequisites.
  <!-- notes:DP-EXT-008 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-008 -->

- [ ] **[DP-EXT-009] Propose source-health and freshness automation**
  - After: DP-DEL-010, DP-EXT-008. Priority: p2. Active queue: not in current batch.
  - Done when: Plan stale-data badges, layout-change detection, conditional fetching, approved API preference and per-capability coverage reports.
  <!-- notes:DP-EXT-009 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-009 -->

- [ ] **[DP-EXT-010] GATE schedule a bounded weekly parser release**
  - After: DP-DEL-010, DP-EXT-009. Priority: p1. Active queue: not in current batch.
  - Done when: Monday runs use a two-month horizon, a single scheduler, timeouts, reports and alerting; blocked sources require permitted alternatives or manual review rather than protection bypass.
  <!-- notes:DP-EXT-010 -->
_Add evidence or decisions here._
  <!-- /notes:DP-EXT-010 -->

## Reference evidence

- Consolidated references: [docs/application-type-checklist.md](01-application-refactoring.md#reference-docs-application-type-checklist-md), [docs/code-organization.md](01-application-refactoring.md#reference-docs-code-organization-md), [docs/data-parsers.md](02-data-parser-expansion.md#reference-docs-data-parsers-md), [docs/parser-validation-2026-11-21.md](02-data-parser-expansion.md#reference-docs-parser-validation-2026-11-21-md).
- [docs/deployment-roadmap-2026-11-24.md](03-go-live.md#reference-docs-deployment-roadmap-2026-11-24-md) is historical planning input; this plan owns active cross-project sequencing and status. Re-check older factual claims against current code and actual infrastructure.
- [Todoist CSV format and manual import](https://www.todoist.com/help/account-and-billing/security/import-or-export-a-project-as-a-csv-file-in-todoist-YC8YvN) (consulted 2026-11-29; recheck before implementation).
- [GitHub protected PR auto-merge](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/automatically-merging-a-pull-request) (consulted 2026-11-29; recheck before implementation).
- [Playwright Docker/version and browser guidance](https://playwright.dev/docs/docker) (consulted 2026-11-29; recheck before implementation).
- [MongoDB backup/tool compatibility](https://www.mongodb.com/docs/database-tools/mongodump/) (consulted 2026-11-29; recheck before implementation).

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


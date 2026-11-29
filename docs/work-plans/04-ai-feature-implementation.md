# AI Implementation of Features

Close verified feature gaps after contract and ingestion work. Inventory, characters, equipment copies, teams and farming already have implementations; retain working behavior and extend missing capabilities. New weapon/equipment work in this plan is domain/API/test work, with no new UI.

Generated 2026-11-29 (America/New_York), checkout dev @ b7e49bfbf6df5b45dc5771a6de9346727202c9a4. **1/60 complete**; 49 tasks in the current combined active batch.

Edit checkboxes and the marked evidence/decision blocks. Regenerate using the [working-plan instructions](README.md); IDs and completed work survive regeneration. A checked baseline task only records its stated acceptance, not completion of its whole feature. Unchecked review tasks may concern code that already works.

These are proposed activities, not executed code changes or verified production settings. Section scopes include sibling tests, templates, styles, configuration and documentation. Cross-document dependencies identify the implementing owner; do not independently rebuild the same feature in both plans.

## Sequence and scope

| Phase | Complete | Source scope |
| --- | ---: | --- |
| 01 - AI implementation discipline and legacy cleanup | 1/10 | [projects/data-parser/src/legacy](../../projects/data-parser/src/legacy), [projects/lib](../../projects/lib), [projects/common](../../projects/common), [projects/guides-app/src/app](../../projects/guides-app/src/app), [projects/middleware/src](../../projects/middleware/src), [docs/code-organization.md](01-application-refactoring.md#reference-docs-code-organization-md) |
| 02 - Inventory management completion and hardening | 0/10 | [projects/common/inventory](../../projects/common/inventory), [projects/middleware/src/modules/inventory](../../projects/middleware/src/modules/inventory), [projects/guides-app/src/app/features/gacha/inventory](../../projects/guides-app/src/app/features/gacha/inventory), [projects/lib/types/inventory.type.ts](../../projects/lib/types/inventory.type.ts) |
| 03 - Weapons and equipment tracking: domain/API only | 0/10 | [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts), [projects/common/characters](../../projects/common/characters), [projects/middleware/src/modules/inventory](../../projects/middleware/src/modules/inventory), [projects/middleware/src/modules/characters](../../projects/middleware/src/modules/characters) |
| 04 - Character management completion | 0/10 | [projects/common/characters](../../projects/common/characters), [projects/middleware/src/modules/characters](../../projects/middleware/src/modules/characters), [projects/guides-app/src/app/features/gacha/characters](../../projects/guides-app/src/app/features/gacha/characters), [projects/lib/types/character.type.ts](../../projects/lib/types/character.type.ts) |
| 05 - Team management completion | 0/10 | [projects/common/player/teams.ts](../../projects/common/player/teams.ts), [projects/middleware/src/modules/teams](../../projects/middleware/src/modules/teams), [projects/guides-app/src/app/features/gacha/teams](../../projects/guides-app/src/app/features/gacha/teams), [projects/lib/types/team.type.ts](../../projects/lib/types/team.type.ts) |
| 06 - Farming planner, gaps and release readiness | 0/10 | [projects/common/farming](../../projects/common/farming), [projects/guides-app/src/app/features/gacha/farming](../../projects/guides-app/src/app/features/gacha/farming), [projects/guides-app/src/app/features/gacha/progression](../../projects/guides-app/src/app/features/gacha/progression), [docs/farming-planner.md](04-ai-feature-implementation.md#reference-docs-farming-planner-md), [docs/teams.md](04-ai-feature-implementation.md#reference-docs-teams-md) |

AR tasks own structural refactoring, DP tasks own ingestion, AI tasks own missing domain behavior and feature acceptance, and GL tasks own operational release. Weapon/equipment additions here have **no new UI**; existing dialogs/adapters remain compatible.

## Checklist

### 01 - AI implementation discipline and legacy cleanup

Scope: [projects/data-parser/src/legacy](../../projects/data-parser/src/legacy), [projects/lib](../../projects/lib), [projects/common](../../projects/common), [projects/guides-app/src/app](../../projects/guides-app/src/app), [projects/middleware/src](../../projects/middleware/src), [docs/code-organization.md](01-application-refactoring.md#reference-docs-code-organization-md).

- [x] **[AI-LEG-001] Record existing feature implementations before extending them**
  - After: AR-T03-010, GL-ID-010. Priority: p2. Active queue: not in current batch.
  - Done when: Inventory, character catalog/builds, owned equipment, teams and farming are mapped to their current code/docs; no working feature is scheduled for blind replacement.
  - Completion recorded: 2026-11-29. Existing source baseline only; no live deployment or full feature acceptance is implied.
  <!-- notes:AI-LEG-001 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-001 -->

- [ ] **[AI-LEG-002] Create reviewed AI-sized implementation briefs**
  - After: AR-T03-010, GL-ID-010, AI-LEG-001. Priority: p2. Active queue: 58.
  - Done when: Each feature slice names allowed files, contracts, invariants, acceptance fixtures, prohibited changes and a human reviewer.
  <!-- notes:AI-LEG-002 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-002 -->

- [ ] **[AI-LEG-003] Create safe branch and checkpoint practices**
  - After: AR-T03-010, GL-ID-010, AI-LEG-002. Priority: p2. Active queue: 59.
  - Done when: AI changes use an isolated scoped branch/PR, preserve user edits, declare assistance and avoid committing credentials, data files or generated output.
  <!-- notes:AI-LEG-003 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-003 -->

- [ ] **[AI-LEG-004] Map every legacy module to consumers and replacements**
  - After: AR-T03-010, GL-ID-010, AI-LEG-003. Priority: p2. Active queue: 60.
  - Done when: Active imports, migrations, compatibility shims and retained historical evidence are distinguished before code deletion.
  <!-- notes:AI-LEG-004 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-004 -->

- [ ] **[AI-LEG-005] Move misplaced runtime and declaration code incrementally**
  - After: AR-T03-010, GL-ID-010, AI-LEG-004. Priority: p2. Active queue: 61.
  - Done when: Domain contracts go to lib, pure helpers to common, transport/persistence to middleware and presentation/state to Angular features.
  <!-- notes:AI-LEG-005 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-005 -->

- [ ] **[AI-LEG-006] Replace monolithic feature entry points with owned modules**
  - After: AR-T03-010, GL-ID-010, AI-LEG-005. Priority: p2. Active queue: 62.
  - Done when: Small slices reduce workspace/editor/parser coupling while preserving public imports and route behavior through adapters.
  <!-- notes:AI-LEG-006 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-006 -->

- [ ] **[AI-LEG-007] Remove unused files and dependencies with evidence**
  - After: AR-T03-010, GL-ID-010, AI-LEG-006. Priority: p2. Active queue: 63.
  - Done when: Reference checks, asset/database checks and regression results justify each removal; migration/backup code is retained when recovery still depends on it.
  <!-- notes:AI-LEG-007 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-007 -->

- [ ] **[AI-LEG-008] Mark remaining compatibility code with exit criteria**
  - After: AR-T03-010, GL-ID-010, AI-LEG-007. Priority: p2. Active queue: 64.
  - Done when: Every deprecated/legacy item has a replacement owner and removal condition; ordinary working code is not labelled legacy merely because AI generated it.
  <!-- notes:AI-LEG-008 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-008 -->

- [ ] **[AI-LEG-009] Require behavioral tests and reviewable diffs**
  - After: AR-T03-010, GL-ID-010, AI-LEG-008. Priority: p2. Active queue: 65.
  - Done when: Tests target data preservation, ownership, domain rules and failure modes; no blanket lint suppression or repository-wide formatting is included.
  <!-- notes:AI-LEG-009 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-009 -->

- [ ] **[AI-LEG-010] GATE accept the cleanup foundation**
  - After: AR-T03-010, GL-ID-010, AI-LEG-009. Priority: p1. Active queue: 66.
  - Done when: Human review and clean-checkout checks prove boundaries and recovery; unresolved legacy debt remains as stable-ID tasks rather than disappearing from the plan.
  <!-- notes:AI-LEG-010 -->
_Add evidence or decisions here._
  <!-- /notes:AI-LEG-010 -->

### 02 - Inventory management completion and hardening

Scope: [projects/common/inventory](../../projects/common/inventory), [projects/middleware/src/modules/inventory](../../projects/middleware/src/modules/inventory), [projects/guides-app/src/app/features/gacha/inventory](../../projects/guides-app/src/app/features/gacha/inventory), [projects/lib/types/inventory.type.ts](../../projects/lib/types/inventory.type.ts).

- [ ] **[AI-INV-001] Verify current inventory workflows against acceptance criteria**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010. Priority: p2. Active queue: 146.
  - Done when: Existing search/categories/quantities/import/reset/crafting/editor workflows are retained; evidence identifies concrete gaps before implementing changes.
  <!-- notes:AI-INV-001 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-001 -->

- [ ] **[AI-INV-002] Connect canonical parsed material definitions**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AI-INV-001. Priority: p2. Active queue: 147.
  - Done when: Imported materials resolve current item IDs/categories/icons and preserve manual overrides, deactivated records and historical quantities.
  <!-- notes:AI-INV-002 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-002 -->

- [ ] **[AI-INV-003] Enforce personal quantity and shared catalog separation**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AI-INV-002. Priority: p2. Active queue: 148.
  - Done when: Shared changes cannot alter account counts; updates reject foreign-game IDs, invalid stacks and non-integer amounts.
  <!-- notes:AI-INV-003 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-003 -->

- [ ] **[AI-INV-004] Harden optimistic quantity writes and retry recovery**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AI-INV-003. Priority: p2. Active queue: 149.
  - Done when: Two-tab revisions, rapid edits and failed requests preserve intended values without duplicate writes, layout redraw or silent lost updates.
  <!-- notes:AI-INV-004 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-004 -->

- [ ] **[AI-INV-005] Harden import preview and reset semantics**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AI-INV-004. Priority: p2. Active queue: 150.
  - Done when: Imports are validated as a whole, omitted items stay untouched, reset is confirmed and equipped owned copies cannot disappear.
  <!-- notes:AI-INV-005 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-005 -->

- [ ] **[AI-INV-006] Harden recipes and atomic crafting calculations**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AI-INV-005. Priority: p2. Active queue: 151.
  - Done when: Cycles, alternative recipes, currency, unlocks, reservations and stack limits share server-authoritative calculations and idempotent application.
  <!-- notes:AI-INV-006 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-006 -->

- [ ] **[AI-INV-007] Make requirements provenance and double-counting explicit**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AI-INV-006. Priority: p2. Active queue: 152.
  - Done when: Character/equipment goals and manual plans contribute once per intended source; unknown costs are shown as unknown rather than free.
  <!-- notes:AI-INV-007 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-007 -->

- [ ] **[AI-INV-008] Complete category rarity and item editor integration**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AI-INV-007. Priority: p2. Active queue: 153.
  - Done when: Shared selectors, deferred images, local drafts and validation use common components without exposing editor actions to normal users.
  <!-- notes:AI-INV-008 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-008 -->

- [ ] **[AI-INV-009] Test large inventories accessibility and offline recovery**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AI-INV-008. Priority: p2. Active queue: 154.
  - Done when: Incremental rendering, keyboard quantity edits, disabled/loading states and guest/account persistence meet agreed performance and accessibility limits.
  <!-- notes:AI-INV-009 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-009 -->

- [ ] **[AI-INV-010] GATE sign off inventory end to end**
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AI-INV-009. Priority: p1. Active queue: 155.
  - Done when: Synthetic multi-user browser and API scenarios pass without modifying live quantities; verified gaps and implemented fixes are linked to the release.
  <!-- notes:AI-INV-010 -->
_Add evidence or decisions here._
  <!-- /notes:AI-INV-010 -->

### 03 - Weapons and equipment tracking: domain/API only

Scope: [projects/lib/types/equipment.type.ts](../../projects/lib/types/equipment.type.ts), [projects/common/characters](../../projects/common/characters), [projects/middleware/src/modules/inventory](../../projects/middleware/src/modules/inventory), [projects/middleware/src/modules/characters](../../projects/middleware/src/modules/characters).

- [ ] **[AI-EQP-001] Define the no-new-UI equipment delivery boundary**
  - After: AI-INV-010, DP-EQP-010. Priority: p2. Active queue: 186.
  - Done when: Work changes contracts, services, endpoints, migrations and tests; existing equipment UI behavior remains supported through adapters.
  <!-- notes:AI-EQP-001 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-001 -->

- [ ] **[AI-EQP-002] Unify weapon and equipment shared definition lookups**
  - After: AI-INV-010, DP-EQP-010, AI-EQP-001. Priority: p2. Active queue: 187.
  - Done when: Parsed definitions resolve canonical type, set, stat and progression rule references without conflating owned copies.
  <!-- notes:AI-EQP-002 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-002 -->

- [ ] **[AI-EQP-003] Validate multiple owned copies and stable instance IDs**
  - After: AI-INV-010, DP-EQP-010, AI-EQP-002. Priority: p2. Active queue: 188.
  - Done when: Same-definition duplicates can differ in level/stats/targets; all instance IDs remain account-local and stable.
  <!-- notes:AI-EQP-003 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-003 -->

- [ ] **[AI-EQP-004] Enforce valid character slot assignments atomically**
  - After: AI-INV-010, DP-EQP-010, AI-EQP-003. Priority: p2. Active queue: 189.
  - Done when: One copy cannot be assigned incompatibly or to multiple characters; server checks current game rules and ownership.
  <!-- notes:AI-EQP-004 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-004 -->

- [ ] **[AI-EQP-005] Track current and target progression independently**
  - After: AI-INV-010, DP-EQP-010, AI-EQP-004. Priority: p2. Active queue: 190.
  - Done when: Setting targets does not spend inventory or change current state; invalid transitions/caps are rejected per game.
  <!-- notes:AI-EQP-005 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-005 -->

- [ ] **[AI-EQP-006] Compute upgrade costs from verified canonical recipes**
  - After: AI-INV-010, DP-EQP-010, AI-EQP-005. Priority: p2. Active queue: 191.
  - Done when: Equipped and unequipped goals aggregate once by copy ID; missing costs produce explicit diagnostics.
  <!-- notes:AI-EQP-006 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-006 -->

- [ ] **[AI-EQP-007] Add idempotent upgrade application and concurrency checks**
  - After: AI-INV-010, DP-EQP-010, AI-EQP-006. Priority: p2. Active queue: 192.
  - Done when: Explicit confirmed upgrades revalidate costs, ownership and revision and cannot double-spend or partially assign state.
  <!-- notes:AI-EQP-007 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-007 -->

- [ ] **[AI-EQP-008] Migrate legacy equipment names without data loss**
  - After: AI-INV-010, DP-EQP-010, AI-EQP-007. Priority: p2. Active queue: 193.
  - Done when: A reversible mapping keeps unresolved names and old builds visible rather than fabricating matching owned copies.
  <!-- notes:AI-EQP-008 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-008 -->

- [ ] **[AI-EQP-009] Test account isolation transfer unequip and deletion constraints**
  - After: AI-INV-010, DP-EQP-010, AI-EQP-008. Priority: p1. Active queue: 194.
  - Done when: API/domain fixtures cover two users, two copies, stale revisions, wrong-game IDs and referenced instance deletion.
  <!-- notes:AI-EQP-009 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-009 -->

- [ ] **[AI-EQP-010] GATE publish the tracking service contract**
  - After: AI-INV-010, DP-EQP-010, AI-EQP-009. Priority: p1. Active queue: 195.
  - Done when: API examples, migration evidence and tests are complete; no new weapon/equipment screen is required for acceptance.
  <!-- notes:AI-EQP-010 -->
_Add evidence or decisions here._
  <!-- /notes:AI-EQP-010 -->

### 04 - Character management completion

Scope: [projects/common/characters](../../projects/common/characters), [projects/middleware/src/modules/characters](../../projects/middleware/src/modules/characters), [projects/guides-app/src/app/features/gacha/characters](../../projects/guides-app/src/app/features/gacha/characters), [projects/lib/types/character.type.ts](../../projects/lib/types/character.type.ts).

- [ ] **[AI-CHR-001] Verify the existing shared catalog and collection baseline**
  - After: AI-EQP-010, DP-CHR-010. Priority: p2. Active queue: 206.
  - Done when: Catalog ownership, details, shared editor, rules, images and personal progression have an acceptance matrix with observed gaps.
  <!-- notes:AI-CHR-001 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-001 -->

- [ ] **[AI-CHR-002] Connect parsed shared characters without duplicate story records**
  - After: AI-EQP-010, DP-CHR-010, AI-CHR-001. Priority: p2. Active queue: 207.
  - Done when: Existing characterId references resolve one definition across story, catalog and planner while retaining curated resources.
  <!-- notes:AI-CHR-002 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-002 -->

- [ ] **[AI-CHR-003] Complete per-game attribute and progression validation**
  - After: AI-EQP-010, DP-CHR-010, AI-CHR-002. Priority: p2. Active queue: 208.
  - Done when: Configured rarities, types, roles, caps, skills and exception profiles determine valid values in client and server.
  <!-- notes:AI-CHR-003 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-003 -->

- [ ] **[AI-CHR-004] Harden collection add remove favorite and target semantics**
  - After: AI-EQP-010, DP-CHR-010, AI-CHR-003. Priority: p2. Active queue: 209.
  - Done when: Removing ownership retains or removes personal builds according to an explicit reversible policy and never deletes shared definitions.
  <!-- notes:AI-CHR-004 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-004 -->

- [ ] **[AI-CHR-005] Integrate domain equipment tracking into existing build state**
  - After: AI-EQP-010, DP-CHR-010, AI-CHR-004. Priority: p2. Active queue: 210.
  - Done when: Current slots and target goals reference stable owned copies; no second name-only equipment authority is introduced.
  <!-- notes:AI-CHR-005 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-005 -->

- [ ] **[AI-CHR-006] Keep shared editing and personal build saves separate**
  - After: AI-EQP-010, DP-CHR-010, AI-CHR-005. Priority: p2. Active queue: 211.
  - Done when: Editor-only definition changes do not overwrite account state; personal updates cannot mutate shared skills/artwork/rules.
  <!-- notes:AI-CHR-006 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-006 -->

- [ ] **[AI-CHR-007] Unify material cost and missing-data feedback**
  - After: AI-EQP-010, DP-CHR-010, AI-CHR-006. Priority: p2. Active queue: 212.
  - Done when: Character upgrade views use inventory/farming calculators and distinguish complete, partial-known and unavailable costs.
  <!-- notes:AI-CHR-007 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-007 -->

- [ ] **[AI-CHR-008] Harden details dialog accessibility drafts and performance**
  - After: AI-EQP-010, DP-CHR-010, AI-CHR-007. Priority: p2. Active queue: 213.
  - Done when: Tab navigation, image fallbacks, close/discard, failure retry and large catalogs preserve drafts without unnecessary redraw.
  <!-- notes:AI-CHR-008 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-008 -->

- [ ] **[AI-CHR-009] Test existing saves rule changes and cross-account behavior**
  - After: AI-EQP-010, DP-CHR-010, AI-CHR-008. Priority: p2. Active queue: 214.
  - Done when: Fixtures cover old profiles, changed game rules, alternate forms and independent two-user ownership/builds.
  <!-- notes:AI-CHR-009 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-009 -->

- [ ] **[AI-CHR-010] GATE accept character workflows on supported games**
  - After: AI-EQP-010, DP-CHR-010, AI-CHR-009. Priority: p1. Active queue: 215.
  - Done when: Synthetic browser/API acceptance and source coverage evidence establish which games/progression systems are actually ready.
  <!-- notes:AI-CHR-010 -->
_Add evidence or decisions here._
  <!-- /notes:AI-CHR-010 -->

### 05 - Team management completion

Scope: [projects/common/player/teams.ts](../../projects/common/player/teams.ts), [projects/middleware/src/modules/teams](../../projects/middleware/src/modules/teams), [projects/guides-app/src/app/features/gacha/teams](../../projects/guides-app/src/app/features/gacha/teams), [projects/lib/types/team.type.ts](../../projects/lib/types/team.type.ts).

- [ ] **[AI-TEAM-001] Verify existing team state editor and persistence**
  - After: AI-CHR-010. Priority: p2. Active queue: 226.
  - Done when: Current team features are documented and gaps distinguish missing rules from missing UI or API support.
  <!-- notes:AI-TEAM-001 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-001 -->

- [ ] **[AI-TEAM-002] Define game-specific team composition rules**
  - After: AI-CHR-010, AI-TEAM-001. Priority: p2. Active queue: 227.
  - Done when: Slot counts, required/support roles and duplicate allowances reference configured game rules, not a universal hard-coded team size.
  <!-- notes:AI-TEAM-002 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-002 -->

- [ ] **[AI-TEAM-003] Use canonical character references and owned status**
  - After: AI-CHR-010, AI-TEAM-002. Priority: p2. Active queue: 228.
  - Done when: Team members resolve shared definitions and the current user's collection; optional borrowed/support characters are explicit when supported.
  <!-- notes:AI-TEAM-003 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-003 -->

- [ ] **[AI-TEAM-004] Keep team plans independent of character ownership mutations**
  - After: AI-CHR-010, AI-TEAM-003. Priority: p2. Active queue: 229.
  - Done when: Adding/removing a member cannot silently add ownership, spend items or change character current progression.
  <!-- notes:AI-TEAM-004 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-004 -->

- [ ] **[AI-TEAM-005] Define build and equipment reference semantics**
  - After: AI-CHR-010, AI-TEAM-004. Priority: p2. Active queue: 230.
  - Done when: Teams reference live builds or explicit snapshots by policy; incompatible or removed equipment produces a visible unresolved state.
  <!-- notes:AI-TEAM-005 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-005 -->

- [ ] **[AI-TEAM-006] Add team validation with actionable diagnostics**
  - After: AI-CHR-010, AI-TEAM-005. Priority: p2. Active queue: 231.
  - Done when: Missing members, wrong-game references, rule violations and stale builds are reported without fabricated optimization advice.
  <!-- notes:AI-TEAM-006 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-006 -->

- [ ] **[AI-TEAM-007] Harden rename reorder duplicate and deletion behavior**
  - After: AI-CHR-010, AI-TEAM-006. Priority: p2. Active queue: 232.
  - Done when: Local drafts, stable IDs and account revisions preserve membership and ordering through retries and concurrent edits.
  <!-- notes:AI-TEAM-007 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-007 -->

- [ ] **[AI-TEAM-008] Integrate team goals with planner requirements carefully**
  - After: AI-CHR-010, AI-TEAM-007. Priority: p2. Active queue: 233.
  - Done when: Combined material needs deduplicate the same character/build/copy and retain contribution provenance.
  <!-- notes:AI-TEAM-008 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-008 -->

- [ ] **[AI-TEAM-009] Test account isolation rule changes and unsupported systems**
  - After: AI-CHR-010, AI-TEAM-008. Priority: p1. Active queue: 234.
  - Done when: Multi-user API/domain/browser cases cover invalid composition, missing definitions and backwards-compatible existing teams.
  <!-- notes:AI-TEAM-009 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-009 -->

- [ ] **[AI-TEAM-010] GATE accept configurable team workflows**
  - After: AI-CHR-010, AI-TEAM-009. Priority: p1. Active queue: 235.
  - Done when: Supported games, borrowed-character limits and deferred strategy recommendations are documented with passing acceptance evidence.
  <!-- notes:AI-TEAM-010 -->
_Add evidence or decisions here._
  <!-- /notes:AI-TEAM-010 -->

### 06 - Farming planner, gaps and release readiness

Scope: [projects/common/farming](../../projects/common/farming), [projects/guides-app/src/app/features/gacha/farming](../../projects/guides-app/src/app/features/gacha/farming), [projects/guides-app/src/app/features/gacha/progression](../../projects/guides-app/src/app/features/gacha/progression), [docs/farming-planner.md](04-ai-feature-implementation.md#reference-docs-farming-planner-md), [docs/teams.md](04-ai-feature-implementation.md#reference-docs-teams-md).

- [ ] **[AI-GAP-001] Verify existing farming sources plans and recipes**
  - After: AI-TEAM-010, DP-DEL-010. Priority: p2. Active queue: not in current batch.
  - Done when: Current calculators, schedule/server selection, manual plans and character goals are compared with docs; stale statements about equipment support are corrected.
  <!-- notes:AI-GAP-001 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-001 -->

- [ ] **[AI-GAP-002] Connect parsed acquisition and cost definitions**
  - After: AI-TEAM-010, DP-DEL-010, AI-GAP-001. Priority: p2. Active queue: not in current batch.
  - Done when: Source/material mappings and transition recipes use canonical IDs and respect manual overrides and unknown values.
  <!-- notes:AI-GAP-002 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-002 -->

- [ ] **[AI-GAP-003] Unify plan contribution and inventory subtraction rules**
  - After: AI-TEAM-010, DP-DEL-010, AI-GAP-002. Priority: p2. Active queue: not in current batch.
  - Done when: Shared calculators count each intended character/equipment/team/manual goal once with traceable quantities and explicit aggregation modes.
  <!-- notes:AI-GAP-003 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-003 -->

- [ ] **[AI-GAP-004] Respect server calendars and limited source availability**
  - After: AI-TEAM-010, DP-DEL-010, AI-GAP-003. Priority: p2. Active queue: not in current batch.
  - Done when: Weekdays, reset times, regional differences and unknown schedules determine eligibility without machine-timezone assumptions.
  <!-- notes:AI-GAP-004 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-004 -->

- [ ] **[AI-GAP-005] Add feasible source selection and resource-budget constraints**
  - After: AI-TEAM-010, DP-DEL-010, AI-GAP-004. Priority: p2. Active queue: not in current batch.
  - Done when: A proposed plan respects verified stamina, entry limits and currencies where configured; missing rates prevent unsupported precision claims.
  <!-- notes:AI-GAP-005 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-005 -->

- [ ] **[AI-GAP-006] Separate suggestions from confirmed actions**
  - After: AI-TEAM-010, DP-DEL-010, AI-GAP-005. Priority: p2. Active queue: not in current batch.
  - Done when: Planning never spends inventory, marks tasks complete or changes targets without an explicit action; rescheduling preserves manual assignments.
  <!-- notes:AI-GAP-006 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-006 -->

- [ ] **[AI-GAP-007] Make source gaps stale data and impossible goals actionable**
  - After: AI-TEAM-010, DP-DEL-010, AI-GAP-006. Priority: p2. Active queue: not in current batch.
  - Done when: Missing costs, inaccessible sources, conflicts and outdated definitions have visible reasons and links to editor/parser follow-up.
  <!-- notes:AI-GAP-007 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-007 -->

- [ ] **[AI-GAP-008] Validate end-to-end feature interactions**
  - After: AI-TEAM-010, DP-DEL-010, AI-GAP-007. Priority: p2. Active queue: not in current batch.
  - Done when: Inventory, weapon/equipment services, characters, teams and farming share consistent IDs, requirements and account ownership under concurrent updates.
  <!-- notes:AI-GAP-008 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-008 -->

- [ ] **[AI-GAP-009] Record the remaining prioritized product backlog**
  - After: AI-TEAM-010, DP-DEL-010, AI-GAP-008. Priority: p2. Active queue: not in current batch.
  - Done when: Rank feedback, accessibility, performance, data freshness, imports/exports and optional recommendation features by impact, effort and prerequisites.
  <!-- notes:AI-GAP-009 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-009 -->

- [ ] **[AI-GAP-010] GATE approve an evidence-backed feature release**
  - After: AI-TEAM-010, DP-DEL-010, AI-GAP-009. Priority: p1. Active queue: not in current batch.
  - Done when: Contract/migration tests, synthetic browser acceptance and manual review pass; supported capabilities and deferred gaps are stated accurately for go-live.
  <!-- notes:AI-GAP-010 -->
_Add evidence or decisions here._
  <!-- /notes:AI-GAP-010 -->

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


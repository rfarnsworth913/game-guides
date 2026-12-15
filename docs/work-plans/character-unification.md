# Character data unification

Working plan · 14 December 2026 · [File checklist](character-unification-files.md) · [Application plan](01-application-refactoring.md)

**Goal** — A character edited once in the catalog appears consistently in Story Guide, Characters, dashboards, teams, equipment, farming, imports and Content Review. A player changing their build affects only their own account.

Start with CU-01. Work in order through CU-20. Consumer tasks CU-21 through CU-27 can proceed independently after CU-20. Complete every consumer before enabling writes. Keep evidence beside the task ID. Record the commit, test or audit report and any exception. Check a parent task only after its full acceptance criteria pass.

| Existing work | Scope here |
| --- | --- |
| AR-T02-005 | CU-01 through CU-16 define and prove the contracts. Keep its existing prerequisites. |
| AR-OTH-005 | CU-17 through CU-20 and CU-28 through CU-36 replace the adapters and retire old formats. |
| AR-ST1-007, AI-CHR-002 | CU-22 verifies shared character references and independent story progress. |
| DP-CHR-001 through DP-CHR-010 | CU-26 and CU-27 define parser identity, review and publishing. Source expansion remains in the parser plan. |
| AI-CHR-010, AI-TEAM-003, AI-TEAM-004, AI-EQP-004 | CU-21 through CU-25 and CU-33 verify consumer behavior. |

**Already delivered** — Commit `9b96b7d` moved the character card model and ownership and goal enums into Angular. Keep this display projection. Its completed review does not cover the workspace or storage migration.

## Target design

Use the existing [Character](../../projects/lib/types/character.type.ts), [CharacterRules](../../projects/lib/types/character-rules.type.ts) and [CharacterProgress](../../projects/lib/types/character-progress.type.ts) as starting points. Extend them before replacing the current API. The following choices are proposals until the data audit passes.

| Owner | Authoritative fields | Consumers |
| --- | --- | --- |
| Game catalog | One Character per game and stable character ID. Identity, release, affiliations, art, classifications, shared guides, skills, ascensions, enhancements and material references | Editors, story, parser comparisons, cards |
| Game rules | Stable classification and rank IDs, display names, caps, skill types, equipment compatibility and supported progression rules | Validation, filters, editors, planning |
| Player progress | Account, game and character identity. Ownership, favorite, notes, current and optional target progression | Collection, teams, planner, dashboard |
| Related records | Story owns placement, order and completion. Teams own membership. Inventory owns individual equipment copies. Plans own task state. | Resolve by ID within the same game. Preserve references across edits. |
| Editorial metadata | Review flags, provenance, migration version and revision controls | Middleware, parsers and Content Review only |
| Derived views | Labels, search text, goal status, percentages, joined resources and thumbnails | Build on read. Keep form drafts and view types local to Angular. |

Use game context plus character ID as identity. Preserve existing IDs. Give distinct playable variants distinct IDs. Never match by display name alone. Keep catalog and player writes separate. A combined read response may join them under separate keys. Normalize unknown values at boundaries. Preserve meaningful zero, false, empty arrays and deliberate clears. Use the project's empty string and -1 conventions only where the contract permits them. Never use a sentinel as a reference or as an earned level.

## Phase 1 — Establish the baseline

- [ ] **CU-01** Regenerate the file checklist. Classify every reference as producer, consumer, projection, validator, test or unrelated. Trace indirect uses through barrels and generic Entry operations.
- [ ] **CU-02** Run a read-only audit across every game and account. Include guest storage, cached drafts and export/import formats in a separate client audit. Record counts by game and schema version. Keep private values out of logs.
- [ ] **CU-03** Report duplicate IDs, aliases, alternate forms, unresolved story links, invalid rank references, orphaned skill keys, out-of-range levels and conflicting equipment assignments. Record proposed resolutions by stable ID.
- [ ] **CU-04** Count actual uses of abilities, resources, recipes, track values, node states, overrides, dependencies, custom tracks and completed goals. Check content, drafts and player targets before declaring any field unused.
- [ ] **CU-05** Capture sanitized fixtures for an ordinary character, a variant, an unowned planned character, a partially configured game, a fully invested build and two users sharing a catalog. Record current dashboard counts and farming totals.

**Exit** — A dated inventory and discrepancy report account for every field and reference. The audit makes no writes. Resolve ambiguous identities before migration.

## Phase 2 — Approve field mappings

Review the [catalog converter](../../projects/middleware/src/modules/documents/character-document.ts), [progress converter](../../projects/middleware/src/modules/progress/character-progress-document.ts) and [catalog projection](../../projects/common/characters/character-catalog.ts) together. Each row below requires a fixture that survives read, edit, save and reload.

| Task | Current representation | Proposed destination and acceptance check |
| --- | --- | --- |
| CU-06 | Entry name, notes, alternateNames, characterInformation, order | Character name, overview, altNames, version, URL and affiliations. Preserve all affiliations, tagline and explicit clears. Keep placement order and unique story rows with story content. |
| CU-07 | icon, headshot, banner, imageUrl | Character.art. Preserve a distinct icon if it carries unique data. Verify portrait, splash and banner independently, including missing files. |
| CU-08 | Numeric rarity, rarityLabels, named roles, damage and weapon types | Resolve IDs from game rules. Do not cast arbitrary rarity IDs to numbers. Preserve stars, icons, colors and localized labels. Report ambiguous labels. |
| CU-09 | CharacterSkill, skills, passiveSkills, abilities | Stable Skill IDs and type IDs. Preserve passive behavior, icon, description, cap, levels, costs and unlocks. Map old positional keys once. Retain unique ability metadata. |
| CU-10 | Rank array positions and generated rank-N strings | Stable rank IDs with explicit caps and requirements. Translate both current and target ranks. Reordering rules must leave progress unchanged. |
| CU-11 | First progression track treated as enhancement | Explicit enhancement binding per game. Preserve ID, rank, aliases, limits and skill bonuses. Verify after moving the track. |
| CU-12 | Flat CharacterCollection and target, skill-level maps | CharacterProgress.current and optional target with skillId and level pairs. Preserve unowned targets, favorites, private notes and completedGoals. Reject duplicate keys. |
| CU-13 | gear, slot category, equipment instances | Preserve all allowed category IDs, slot limits, restrictions and copy ownership. Keep intended equipment separate from equipped copies. Prevent duplicate assignment. |
| CU-14 | Duplicate CharacterGuide, character resources, personal links | Reuse CharacterGuide. Preserve structured internal links, credits and unique resources. Keep personal links in private notes. Avoid duplicating derived story links. |
| CU-15 | profiles, progression, trackValues, nodeStates, overrides and dependencies | Map supported values exactly once. Document each retained extension and its owner. Defer new custom-track UI and dependency features. Block retirement of unmapped values. |
| CU-16 | CharacterRules.settings, recipes, inventory, farming, team size and configurationVersion | Define typed settings per owner. Resource categories come from items. Normalize version labels to strings. Preserve team constraints and compute the same costs without double counting. |

- [ ] **Mapping approval** Record each decision beside its checklist item below. Resolve conflicts between stored and workspace values explicitly. Require zero silent drops.

- [ ] **CU-06** Record decision, fixture and reviewer.
- [ ] **CU-07** Record decision, fixture and reviewer.
- [ ] **CU-08** Record decision, fixture and reviewer.
- [ ] **CU-09** Record decision, fixture and reviewer.
- [ ] **CU-10** Record decision, fixture and reviewer.
- [ ] **CU-11** Record decision, fixture and reviewer.
- [ ] **CU-12** Record decision, fixture and reviewer.
- [ ] **CU-13** Record decision, fixture and reviewer.
- [ ] **CU-14** Record decision, fixture and reviewer.
- [ ] **CU-15** Record decision, fixture and reviewer.
- [ ] **CU-16** Record decision, fixture and reviewer.

## Phase 3 — Build a reversible migration

- [ ] **CU-17** Implement shared type definitions, runtime validators and factories. Validate IDs, cross-game references, ownership, ranges, duplicate skill IDs and current versus target independently. Keep shared code free of Angular dependencies.
- [ ] **CU-18** Build one versioned converter per document family. Produce a dry-run report with before and after counts, changed paths, collisions, unresolved records and skipped records. Make a second run produce zero changes.
- [ ] **CU-19** Add a temporary compatibility reader for old documents and a versioned API response. Reject unsupported or stale writes with a recoverable error. Preserve revision checks, account authorization and atomic updates. Keep exactly one writer per record.
- [ ] **CU-20** Compare existing and proposed reads on the fixtures and a restored database copy. Verify partial edits preserve fields outside the form. Test catalogs without a details object, multiple allowed categories and nonnumeric IDs.

**Exit** — Old and new reads agree on all supported behavior. Differences have an approved mapping and a test. No production data changes yet.

## Phase 4 — Switch every consumer

- [ ] **CU-21 Characters** Migrate store, rules editor, character editor, details, cards, favorites, filtering and optimistic ownership. Resolve labels by ID. Confirm failed saves restore the previous state.
- [ ] **CU-22 Story** Resolve character placements by ID. Keep lore, links, checklist progress, group order and multiple placements intact. Rename a character and confirm all placements update without duplicating the record.
- [ ] **CU-23 Teams** Resolve members by game and character ID. Validate duplicate members, size limits and planned teams. Editing teams must leave ownership unchanged.
- [ ] **CU-24 Equipment and inventory** Switch slot compatibility and transfer logic. Test moving one copy between characters, concurrent edits and unequip. Verify no duplicate or lost items.
- [ ] **CU-25 Farming and dashboards** Recompute material requirements from current and target progression. Compare shared costs, inventory deductions, planned counts, level caps and goal summaries with the baseline.
- [ ] **CU-26 Parsers** Normalize source IDs, aliases, canonical URLs and variants into proposed catalog changes. Use captured fixtures. Require review for ambiguous matches. Repeated imports must preserve editor changes and player data.
- [ ] **CU-27 Content Review** Verify missing and incomplete characters, source evidence, review flags and resolution after editor approval. Confirm a routine save does not silently clear a pending review.

**Exit** — Test each consumer with at least two games using different rules and two accounts. Run read and validation checks across all games. Compare player and shared documents separately.

## Phase 5 — Rehearse and cut over

- [ ] **CU-28** Record the application commit, database schema versions, game revisions and parser checkpoints. Back up the database, referenced assets and configuration securely. Restore them into an isolated environment and prove the prior application can read them.
- [ ] **CU-29** Rehearse the migration on the restored copy. Pause imports and writes. Apply rules and catalog mappings first, then dependent references, then private progress. Journal each batch by ID and revision. Resume after a simulated interruption.
- [ ] **CU-30** Compare counts, ID sets and normalized field values for every game and account. Verify story completions, team members, equipment copies, notes, saved plans and parser checkpoints. Investigate every discrepancy.
- [ ] **CU-31** Run `npm test`, `npm run ui:build`, `npm run ui:e2e` and `npm run parser:browser-test`. Run `npm run test:ci` for coverage. Record failures, skipped checks and build warnings. Use isolated test data.
- [ ] **CU-32** Obtain cutover approval. Pause writers, take a fresh verified backup and check revisions again. Migrate one representative game with its dependent records. Validate before batching the rest. Keep the old reader available.
- [ ] **CU-33** Verify editor saves, player isolation, guest recovery, cross-device reloads and parser comparisons. Resume writers in stages. Observe one successful scheduled import and account save cycle before removal.

**Stop and roll back** on any missing ID, unapproved value change, cross-account exposure, duplicate assignment, failed acceptance test or unexpected revision. Freeze writes and retain the failure report. Before new writes resume, restore the matching application and database backup together. After writes resume, capture intervening changes and reconcile them against a restored copy before switching back. Never overwrite newer player progress with an older snapshot. Repeat CU-30 and CU-31 before reopening.

## Phase 6 — Retire the old contracts

- [x] **CU-34a** Remove `character-editor.type.ts` and replace its imports across the application.
- [ ] **CU-34b** Remove duplicate declarations, unused extension fields, positional conversions and generic character branches in Entry only after every reader and writer has switched. Keep genuinely shared validators and necessary projections.
- [ ] **CU-35** Remove transitional readers and migration switches after the rollback window. Verify old clients cannot overwrite newer records. Retain the migration audit, recovery instructions and tested backups per retention policy.
- [ ] **CU-36** Regenerate the file checklist and type tracker. Search for obsolete imports and obsolete serialized keys. Repeat the full suite. Update parent task evidence, release notes and the schema change log. Close only tasks with verified acceptance evidence.

## Maintaining this checklist

Run `node tooling/planning/character-files.mjs` from the repository root after structural changes. This refreshes the companion file list and preserves checked paths. The numbered work above is maintained manually. Keep the task IDs when editing. The master plan links here through its evidence notes. Keep the existing Todoist queue and its manual sync process.

### Execution log

| Date | Task | Evidence | Open issues |
| --- | --- | --- | --- |
| 2026-12-14 | Planning | Source inspection and initial candidate inventory | Database audit and migration pending |
| 2026-12-15 | CU-34a and mapping coverage | Removed the editor type module. The workspace API projects shared types into its existing payloads. Equipment copies have separate progression. Added round trips for rarity IDs, typed passive skills, slot restrictions, EXP tables, current and target EXP, and named ranks. | Live records have not been audited or rewritten. Keep the compatibility fields for older skills, progression tracks and workspace payloads. |
| 2026-12-15 | CU-36 verification | Regenerated both trackers. npm test passed 18 tooling, 198 middleware, 613 UI and 228 parser tests. ESLint found no errors in changed TypeScript files. | Release and cutover checks remain open. |

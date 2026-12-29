# Phase 4.1 — Content references and completion

Read-only MongoDB snapshot, 2026-12-28. Application baseline `9ebecf3`. No migration performed.

## Catalog findings

Across 18 games, the scan counted 577 story subsections, 266 events, 138 characters, 105 achievement categories and 4,782 achievements. All 5,868 records had IDs and none collided within a game across these five sets.

| Relationship | Checked | Unresolved |
| --- | ---: | ---: |
| Character references | 136 | 0 |
| Event references | 60 | 0 |
| Linked event references | 2 | 0 |
| Requirement targets | 41 | 0 |
| Parent rows | 7 | 0 |
| Route objective references | 12 | 0 |

- Four requirements target records directly. Of 37 composite quest targets, 31 resolve to rows and six to group main quests. Include both in future indexes.
- Parent and objective checks used IDs within the owning record. Route membership, circular dependencies and semantic equivalence still need validation.
- No populated related-content ID lists were found in the scanned records.
- 34 top-level URL occurrences repeated an earlier URL within the same game. Keep these for review. A shared page can describe several objectives.
- Collectibles have a type definition but no dedicated array in the workspace decoder. Inventory and character resource dependencies were outside this scan.

## Completion ownership

| Area | Current behavior | Code under projects/ |
| --- | --- | --- |
| Catalog | Decodes game records and nested achievements | middleware/src/modules/documents/game-document.ts |
| Story placements | Resolves character and event references into displayed content | common/workspace/workspace.ts |
| Player progress | Stores player state by game and record ID in the player progress collection. Event placements use the event key. | middleware/src/modules/progress/progress.service.ts |
| Row completion | Checks storyRowCompletion against trackable rows, manual headers, routes, checklist tasks, cycles and bonus days. Preserves unchanged historical keys. | middleware/src/modules/documents/stories/story-progress.service.ts |
| Requirements | Offers record IDs and encoded quest targets. Names and URLs supply display text and navigation. | guides-app/src/app/features/games/guides/story/utils/story-requirement-links.ts |
| Weekly event pairing | Validates explicit linked event IDs | common/events/event-catalog-validation.ts |

## Progress exceptions

One player document. Aggregate comparison only. Excluded reserved team keys.

- 5,856 of 7,028 state keys matched a current scoped catalog ID.
- 1,172 lacked a direct match. Prefix breakdown was 1,108 event, 28 story and 36 other.
- 484 of 610 saved row keys matched raw row or checklist entry IDs under their current owner. The remaining 126 had a matching parent.
- These counts precede alias resolution, generated completion keys and retirement checks. They do not establish data loss. Preserve all unmatched state.

## Phase 4.2 — Progress reconciliation

Read-only replay on December 28, 2026 at 11:07:55 PM Eastern. The clock was fixed for bonus-day validation. The scan used stored event occurrences without advancing schedules. Inventory, team records and archived backups remain outside this comparison.

The middleware decoder and character and event resolvers produced 5,896 scoped IDs. This brings the direct match count to 5,884 of 7,028. The following groups account for the remaining 1,144 keys.

| Saved keys | Finding | Treatment |
| ---: | --- | --- |
| 24 | An event alias and its cycle match. Replaying each alias with current state yields no change. | Preserve current edits. |
| 22 | The destination exists but the alias or saved cycle does not qualify. | Keep historical state separate. |
| 5 | Aliases have no current event destination. | Check retired event records. |
| 1,057 | Event-prefixed keys without an alias | Compare with historical catalogs. |
| 36 | Other keys without an alias | Check other storage domains before assigning ownership. |

Of these 1,144 keys, 186 are marked complete. No alias justified overwriting current state. Counts refer to saved keys, which can share a destination.

For each saved row, the scan called `validateStoryProgress` with empty history to test whether it would be accepted as a new edit. Existing history has separate protection.

- 566 of 610 keys passed. The raw comparison found only 484 direct matches.
- All 44 exceptions belong to story entries. Of those, 39 are checked and five are unchecked.
- Keep these values unchanged. Compare earlier template revisions for deleted, promoted or renamed objectives before proposing mappings.

## Proposed shared reference model

Use a scoped target with a relationship selected by the author. Resolve it at read time before changing stored data.

| Field | Contract |
| --- | --- |
| game | Existing game ID. Resolve only within the owning game. |
| kind | Existing catalog kind. Enable collectible targets after a decoder exists. |
| id | Stable catalog record ID. |
| child | Optional child kind and ID scoped to the parent. Support quest rows and group main quests first. |
| relationship | Reference, prerequisite, shared completion or quantity dependency. |
| amount | Required positive quantity only for quantity dependencies. |

- **Reference** opens a destination. Preserve free text and external URLs when no internal ID exists.
- **Prerequisite** reads the target's completion. Keep the existing all-of or any-of operator on the requirement group. Reject circular prerequisites.
- **Shared completion** redirects writes to one owner per player and occurrence. Resolve event placements to the event. Preserve reciprocal weekly event behavior with an explicit pair rule to prevent recursive redirects.
- **Quantity dependency** reads the player's available amount against the required amount. Checking a quest never consumes inventory implicitly.

### Compatibility and verification

1. Read existing direct IDs and encoded `quest:<entry>:<row>` links. Decode each component separately. Preserve the original value for round trips.
2. Resolve the destination kind from the catalog. Check group main quests as well as ordinary rows. Report missing or ambiguous targets without guessing from titles or URLs.
3. Keep occurrence keys on progress. A recurring event may reuse a catalog ID across cycles.
4. Test the resolver against all 41 known targets, intentional broken links, cross-game collisions, cycle rollover and linked weekly events. Verify that a navigation link never creates progress.
5. Require a reviewed mapping or explicit historical retention for each unresolved key before migration. No deletion is authorized by this audit.

## Phase 4.3 — Read-only resolution

- Added the relationship contracts in `projects/lib/types/content-reference.type.ts` and the game-scoped resolver in `projects/common/quests/content-reference.ts`.
- Story Guide requirement links use the shared encoder and resolver. Missing, ambiguous and invalid destinations leave the requirement text visible without a link.
- Replayed all 41 stored targets against the decoded catalog. Four direct records, 31 rows and six main quests resolved. The projected workspace contained 50 occurrences because content can appear in several placements.
- Middleware compilation, three resolver tests and 284 Story Guide tests passed. Browser navigation still needs verification.
- The resolver identifies destinations only. Relationship enforcement, quantity validation, cycle handling and progress migration remain separate work.

## Phase 4.4 — Relationship evaluation

The Story Guide displays a checkmark beside completed, linked quest-chain prerequisites. Text-only requirements remain informational. The display reads current player state and leaves existing completion controls available.

The shared evaluator in `projects/common/quests/content-relationships.ts` accepts explicit relationships for one game snapshot.

- Navigation links have no effect on availability.
- Prerequisites support all-of and any-of evaluation. Row checks use the current story cycle. Group main quests use group progression.
- Shared completion follows the owner, including story placements pointing to events. A stale recurring event cycle counts as incomplete. Existing linked weekly event writes remain separate.
- Quantity checks require positive whole amounts and read inventory without consuming it.
- Validation rejects conflicting owners and cycles, including cycles that appear after resolving an alias.

## Phase 4.5 — Quest chain editor and catalog saves

- Link a target in Quest Chain Requirements to expose **Link behavior**. New prerequisites default to requiring completion. Other types default to reference only.
- Use linked completion to read the destination's progress. The source is the group's main quest when present, otherwise the enclosing record. Only one completion owner is allowed per source.
- Selecting an inventory record enables a required quantity. The guide displays the amount and checks the player's stock without spending it.
- Each chain requirement retains its existing target ID. Explicit choices add `relationship` and quantity checks also add `amount`. Unlinking removes both. Existing implicit links and free text need no rewrite.
- Middleware validates explicit links against the projected game catalog before saving. Missing or ambiguous targets, invalid amounts, competing owners and dependency cycles block the save.
- Explicit prerequisites affect status indicators. They do not lock existing checkboxes.

## Phase 4.6 — Shared progress writes

- Use **Use linked completion** on a manually tracked quest header. Choose an individual trackable quest row, manual main quest header, event or achievement. A whole story derives its status from its objectives and cannot be selected as a direct owner.
- The workspace overlays the owner's completion for display. Saving compares against the displayed value before removing the overlay. Existing placement history stays intact.
- Guest and account saves redirect the completion change to the owner. Separate objectives keep their own progress. Inventory quantities, character data and unrelated row keys stay with the original record.
- Middleware checks account revisions and conflicting writes. Event owners use the existing event completion and linked weekly handlers.
- Regression checks use in-memory repositories. No historical records were rewritten.

## Phase 4.7 — Browser and database integration

The headed Chromium scenario in `projects/middleware/e2e/stack-smoke.ts` uses a copy of the synthetic Genshin catalog in a disposable local MongoDB database. No live accounts or production records are copied.

- Import guest progress through the account menu. Check that another open tab reflects the imported objective.
- Uncheck the linked quest header, reload the second tab and verify that the owner row remains unchecked. Confirm that the account has no separate placement record.
- Send a stale revision with the current daily cycle, then a current revision with an expired cycle. Both must return HTTP 409 and leave the saved snapshot unchanged.
- Complete the daily header. Verify the second tab updates and only the event owns the saved completion for the current cycle.

Run with `E2E_HEADED=1` and `npm run ui:e2e` using a local MongoDB instance. Set `E2E_MONGODB_URI` for a nondefault test port. The harness creates and drops its own uniquely named database.

## Phase 4.8 — Migration dry run

Run `npm run middleware:reference-audit` with the configured database connection. The script reads catalog and progress projections, simulates changes on in-memory BSON copies and prints aggregate results. It has no write mode. The reads are separate queries, so repeat the audit before a rollout if the catalog changes.

| Catalog | Resolved targets | Explicit chain defaults added | Existing context links preserved |
| --- | ---: | ---: | ---: |
| Genshin Impact | 17 | 1 | 16 |
| Arknights Endfield | 24 | 0 | 24 |
| Total | 41 | 1 | 40 |

The other 16 games contained no target IDs. All 41 resolved. The only conversion made an implicit prerequisite explicit. The relationship survived BSON serialization and catalog decoding. Repeating the conversion changed zero catalogs.

| Player-facing measure across 18 games and one account | Before | After |
| --- | ---: | ---: |
| Story objectives completed | 472 / 2,177 | 472 / 2,177 |
| Events completed | 66 | 66 |
| Achievements completed | 6 | 6 |

No individual completion flags, row maps, event cycles, quantities or targets changed. The existing 1,144 unmatched state keys and 44 historical row exceptions (39 checked) remain untouched. The simulation did not remap player history or infer shared completion from existing links.

The existing reader already applies the prerequisite default. A production rewrite is optional. Preserve historical progress pending an archive comparison or explicit retention decision.

## Migration checklist

- [ ] Reconcile historical event aliases and retired occurrences against a backup. Classify each remaining key as current, historical or unresolved.
- [ ] Replay row checks with the production progress validator and a fixed clock. Separate generated keys from retired rows.
- [ ] Define targets by game, record kind, ID and optional child ID. Round-trip existing encoded quest links including group main quests.
- [ ] Separate navigation references, prerequisites, shared completion and quantity dependencies. Keep free-text requirements available.
- [ ] Keep one progress owner per shared objective and reset cycle. Test linked weekly events, standalone placements and repeated story appearances for double counting.
- [ ] Review repeated URLs manually. Require explicit mappings for ambiguous names or URLs.
- [ ] Add collectible decoding and validation before enabling collectible links.
- [ ] Dry-run against a copy. Compare per-game totals and per-player completion before and after, test repeat runs and restore from backup before authorizing writes.

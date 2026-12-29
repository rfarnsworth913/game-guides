# Documentation

## Story-first application rebuild

The [application rebuild plan](work-plans/05-application-rebuild.md) is a separate checklist for rebuilding the entire application. Start with Story contracts, readers, editors and personal progress, then rebuild the remaining domains in dependency order. The existing incremental refactoring plans and their progress remain intact.

- [Individual source files and assets](work-plans/rebuild/source-files.md) lists exact existing paths, assigned phases and review dispositions.
- [Full filename inventory](work-plans/rebuild/all-files.csv) also accounts for ignored runtime output, backups and local configuration without reading sensitive contents.
- Run `node docs/work-plans/rebuild/generate.mjs` to refresh the plan and inventory. Checked tasks and marked evidence are preserved.
- Run `node --test docs/work-plans/rebuild/generate.test.mjs` to validate the generator.
- The rebuild checklist does not change the existing active Todoist batch or authorize database deletion, branch reconciliation or deployment.

## Shared function naming convention

Apply these conventions across frontend, middleware, parsers and shared code when adding or refactoring functions:

| Prefix | Contract |
| --- | --- |
| `get…` | Retrieve a value. Document whether an absent value returns `undefined` or `null`. |
| `require…` | Retrieve a required value; throw if it is absent. Presence alone does not imply full validation. |
| `isValid…` | Return a validation boolean without throwing for invalid input. |
| `validate…` | Check a value and report validation issues or throw. Document which behavior applies. |
| `parse…` | Accept raw or unknown input and return validated, typed data. Document transformations and failure behavior. |

Keep names specific to the domain. Document side effects and preserve existing behavior when renaming. Update all callers and tests together; avoid deprecated aliases for internal-only renames. Apply this convention as each area is reviewed rather than mechanically renaming unrelated functions.

Dependency versions and upgrade validation are recorded in [the December 2026 upgrade report](dependency-upgrade-2026-12-10.md).

## Achievement sources

- Source: `https://genshin-impact.fandom.com/wiki/Achievement`.
- Star Rail source: `https://honkai-star-rail.fandom.com/wiki/Achievement`.
- Managed source profiles are registered in `projects/lib/constants/achievement-sources.constants.ts`.
- The **Achievement Categories** table defines categories. Each linked category's **Achievement List** defines its achievements.
- The weekly parser checks the released patch. It crawls achievements only when that patch differs from the last successful achievement checkpoint.
- Focused run: `npm run parser:weekly -- --game=genshin --achievements-only --headed --capture-sources=tmp/parser-sync/genshin-achievements`.
- Star Rail focused run: `npm run parser:weekly -- --game=hsr --achievements-only --headed --capture-sources=tmp/parser-sync/hsr-achievements`.
- Every category's parsed count must match the index. A missing page, changed table, or invalid definition fails the scan without advancing its checkpoint or importing partial data.
- Successful imports back up the previous achievement catalog. They add missing categories and achievements while preserving existing IDs, editor fields, order, and personal completion.
- Source-provided hidden status, type, version, requirements, and Primogem rewards are captured where available. Missing versions default to `0`; unclassified types default to `Other`.
- Star Rail reads the `Name`, `Description`, `Hidden`, and `Version` columns and captures Stellar Jade rewards with their icon. Category names are discovered from the index.
- After a successful import, Content Review removes the managed source from its review list. `Achievement Categories[]` candidates are reconciled by category URL against unique, populated catalog categories; unmatched categories stay visible. Raw evidence remains available.
- Raw captures and run reports remain under `tmp/parser-sync`; they are diagnostics, not tracked application data.

Star Rail initial import verified on **December 10, 2026**:

- Released patch: **4.7**, released November 11, 2026.
- Imported **9 categories / 1,991 achievements**, including **822 hidden achievements**.
- All category counts matched the source index; the stored catalog audit found no missing imported definitions.
- All **9** `Achievement Categories[]` candidates reconciled by URL, and the managed source cleared from Content Review.
- A second run skipped the same patch. Import backup and successful checkpoint were stored; personal completion was untouched.
- Evidence: `tmp/parser-sync/hsr-achievements-2026-12-10/import-result.json` and `audit-result.json`.

The [working-plan index](work-plans/README.md) is the main documentation entry point. The four masters contain the active checklists and the complete consolidated reference chapters from the previous guides.

| Master | Contents |
| --- | --- |
| [Application Refactoring](work-plans/01-application-refactoring.md) | Types and their checklist, code organization, games, events, story guides, navigation, dashboards, shared controls and theme guidance |
| [Data Parsers Refactoring / Expansion](work-plans/02-data-parser-expansion.md) | Parser contracts and expansion, commands, supported games, compatibility guidance and dated validation evidence |
| [Go-Live and Maintenance](work-plans/03-go-live.md) | Branches, provenance, CI, private NAS, scheduled crawlers, selective publication, hosting, environment fields, middleware/API operations, recovery and historical deployment tasks |
| [AI Implementation of Features](work-plans/04-ai-feature-implementation.md) | Legacy cleanup, inventory, weapons/equipment domain services, characters, teams, farming and existing feature behavior |

Use the [combined active Todoist CSV](work-plans/active-250-todoist.csv) for the current 250-task batch. Historical imported checklists and CSVs are reference evidence, not another active queue. Preserve task IDs and marked notes when recording progress.

Start with data-type stabilization. The shared `../eslint-config-personal` integration follows in AR-LNT. Each phase lists individual files. The [planning policy](work-plans/planning-policy.md) records the accepted branch baseline and lint requirements; the [file modification plan](work-plans/file-modification-plan.json) maps task IDs to exact paths.

The [documentation migration map](work-plans/documentation-migration.md) lists every original source, its new chapter, checksum and removal status. Superseded standalone guides and historical exports have been removed; their full contents remain in the masters. Keep `tooling/planning/reference-material.json`, the progress ledger and preserved reference datasets alongside the new docs. Root and project READMEs remain entry points.

Run `npm run plans:generate` to regenerate the masters without losing completed tasks or marked notes. See the working-plan index for reference-content editing and manual Todoist synchronization. Dated reports describe their original runs; imported operational claims are not proof of current deployment or hosted configuration.


## Story Checklist Grid

Delivered 2026-12-10. Commit scope: reusable Checklist Grid, editor tools, completion tracking, header-only display, animation and save-flash fixes.

Editors can add a **Checklist Grid** beneath a content row in the story section editor. Expand the row and choose **Sub-templates > + Checklist Grid**. Quest details and tracked group/route header details support the same editor.

- Configure the title, preset icon, one to three columns, collapsibility and completion indicators.
- Add individual entries, use **Save & Add Another**, or paste one title per line through **Add Multiple Entries**.
- Use each section or entry's actions menu to edit, duplicate, move or delete it. Drag handles support pointer reordering; menu move actions support keyboard use.
- Save the enclosing story editor to persist shared changes. Cancelling the story editor discards its draft.
- Empty sections appear in the editor and remain hidden to players.
- Expand/collapse uses the standard grid-height and opacity transitions. Reduced-motion preferences disable those transitions, and collapsed content is inert.
- Saving completion keeps checklist nodes and expansion state intact. Busy checkboxes retain their normal opacity; a failed save restores the clicked item without rebuilding surrounding sections.

### Model and progress

- `StoryTableRow.checklists` is optional. Existing content retains its current behavior.
- Each section uses `template: 'checklist-grid'` and a stable ID. Each entry has its own stable ID and title.
- Entry notes, reference URLs and missable flags are optional. Duplicate titles are supported.
- Defaults: three columns, collapsible, completion count and percentage visible, parent-progress participation disabled.
- Icons reuse the common group presets, including Treasure Chest. Section and entry order follows array order; separate numeric sort fields are unnecessary.
- Completion uses the existing private `storyRowCompletion` map and recurring-cycle key rules. Shared definitions never contain completion status.
- Completion changes use the existing WorkspaceStore save flow. The API validates checklist IDs against shared definitions.
- Checklists remain independent of parent completion by default. Opting into parent progress adds their entries to totals without checking the parent objective automatically.
- Editing or moving entries retains their IDs. Duplicated entries get new IDs and inherit no completion. Deletion follows existing private-history retention rules and removes retired entries from totals.
- Disabling header tracking retains its configured checklist definitions while excluding hidden header tasks from active progress.
- Incomplete-only filtering retains completed parents that still contain unfinished checklist entries.

### Persistence, authorization and compatibility

- Existing catalog-save and personal-progress APIs handle all operations. No additional endpoints or store are introduced.
- Existing editor authorization protects shared writes. Player changes affect only their own completion map.
- Shared validators reject duplicate IDs, unsafe reference protocols, invalid layouts and completion fields inside definitions.
- No database migration is required. No application data was seeded or rewritten to implement this feature.
- This is a row sub-template within the existing story architecture, rather than another top-level story template. It supports multiple instances within each row.

### Implementation files

Created:

- [Checklist contracts](../projects/lib/types/story-checklist.type.ts).
- [Validation, row projections and bulk parsing](../projects/common/quests/story-checklist.ts).
- [Development-only Earth Shrine fixture](../projects/common/testing/story-checklist-fixture.ts).
- [Reader component](../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.ts), [template](../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.html) and [styles](../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.scss).
- [Editor component](../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.ts), [template](../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.html) and [styles](../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-editor.scss).
- [Component tests](../projects/guides-app/src/app/features/games/guides/story/components/checklist-grid/checklist-grid.spec.ts).
- [Persistence and progress tests](../projects/middleware/src/modules/documents/stories/story-checklist.test.ts).

Updated:

- [Shared row contract](../projects/lib/types/story-template.type.ts) and [type exports](../projects/lib/types/index.ts).
- [Icon presets](../projects/lib/constants/story-group-icons.constants.ts).
- [Shared template validation and trimming](../projects/common/quests/story-template.ts).
- [Group progress](../projects/common/quests/story-group-progress.ts), [dashboard progress](../projects/common/dashboard/story-progress.ts), [event progress](../projects/common/events/event-progress.ts) and [workspace projections](../projects/common/workspace/workspace.ts).
- [Shared reader controller](../projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.ts) and [template](../projects/guides-app/src/app/features/games/guides/story/components/content-list/story-content-list.html).
- [Story editor controller](../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.ts) and [template](../projects/guides-app/src/app/features/games/guides/story/components/templates/patch-overview/patch-overview.html).
- [Page filtering](../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.ts) and [page regression tests](../projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.spec.ts).
- [Backend progress validation](../projects/middleware/src/modules/documents/stories/story-progress.service.ts).
- Root README and this documentation index.

### Validation and development fixtures

- The temporary Earth Shrine / Tailing the Truth examples are unverified test data. They exist only in fixtures and were not added to a game catalog.
- Automated coverage includes validation, persistence, cycle keys, independent and included progress, bulk parsing, duplicate titles, duplication, ordering, deletion, safe references, keyboard submission, and rendering through all eight content templates.
- Browser layout checks use the actual compiled checklist stylesheet, shared checkbox styles and theme variables in a local fixture. Ten dark/light viewport combinations cover desktop, sidebar-constrained width, tablet, mobile and simulated 200% zoom. All three column configurations and long-title overflow checks pass.
- Browser fixture results and screenshots are local artifacts under `tmp/checklist-layout/`; they are not production content or a live-game walkthrough.
- Verification passed: 188 middleware tests, 607 UI tests, 217 parser tests, planning/tooling tests, parser/middleware type checks, production UI build and repository lint.
- No known unresolved implementation issues. Full live-game visual acceptance remains separate from the stylesheet fixture checks.

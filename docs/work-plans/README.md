# Game Guides working plans

Generated 2026-11-29 (America/New_York). There are **310 master tasks**, **5 completed baseline tasks**, and **250 unfinished tasks** in the current single combined Todoist batch. The complete repository filename census covers **6992 files** excluding node_modules.

| Master | Purpose | Tasks | Active batch |
| --- | --- | ---: | ---: |
| [Application Refactoring](01-application-refactoring.md) | Existing-code refactoring in dependency order | 100 | 79 |
| [Data Parsers Refactoring / Expansion](02-data-parser-expansion.md) | Shared-data ingestion expansion | 80 | 69 |
| [Go-Live and Maintenance](03-go-live.md) | Private NAS, controlled publication, external go-live and maintenance | 70 | 53 |
| [AI Implementation of Features](04-ai-feature-implementation.md) | Feature gaps and acceptance; equipment/weapon additions have no new UI | 60 | 49 |

## Files to work from

- Four master checklists above: authoritative manual completion and marked evidence blocks.
- [Combined 250-task breakdown](active-250.md): the ordered working view; future tasks may still have unfinished dependencies.
- [Todoist import CSV](active-250-todoist.csv): exactly the current unfinished batch, with stable IDs, acceptance criteria, priority, dependencies and source scopes.
- [Progress ledger](progress.json): generated durable completion/evidence history, including retired IDs.
- [Coverage report](coverage-summary.md) and [every filename/owner](file-coverage.csv): include source, tests, styles, configs, assets, backups, databases, generated output, local ignored files and Git metadata. This census is not a completed code review.
- [Snapshot](snapshot.json): current local SHA/branch, counts, task IDs and maintained-file comparison metadata. Remote branch settings and deployed state require separate verification.
- [Documentation migration map](documentation-migration.md): 36 complete source documents/datasets are consolidated into reference chapters in the four masters. Historical CSV datasets are also preserved under reference-data/. These chapters contain the detailed commands, schemas, decisions, original checklists and evidence; they are not just links to the old docs.

## Execution flow and ownership

Start Application Refactoring with Game Overview, other types, active parser structure, Events, Games, Story Guides, then remaining runtime/UI/tooling. Data Parser Expansion builds on those contracts. AI tasks extend verified gaps rather than replacing existing inventory/character/equipment/team/farming implementations. Go-Live can prepare recovery/CI independently but public release waits for shared-data and feature acceptance gates.

Each task's **After** IDs are dependencies. The active queue is topologically ordered across masters; one Todoist section retains that ordering. Source scopes include corresponding tests, styles, templates and adapters. Grouped audit/gate tasks own the file inventory; no claim is made that every file has already been inspected in depth. Missing feature keys stay disabled, stored data stays intact, and no task authorizes an unreviewed destructive migration.

## Regenerate without losing completed work

1. Check completed tasks in their master using `- [x]`; uncheck to reopen. Add evidence/decisions only inside that task's `<!-- notes:ID -->` markers. Keep IDs and markers intact.
2. Edit task definitions, add tasks with new IDs, or adjust dependencies/scopes in [catalog.mjs](../../tooling/planning/catalog.mjs). Never renumber or reuse an ID. Generated acceptance text is overwritten; manual notes are retained.
3. Run `npm run plans:generate` from the repository root. It imports current master checkboxes/notes, updates the ledger, re-inventories files, validates the DAG and creates the next unfinished batch up to 250.
4. Inspect Git diffs and the coverage report. Existing completions remain checked. New IDs start pending unless explicitly documented as an existing baseline. Changed definitions under completed tasks are flagged; changed/new maintained files under completed review owners require follow-up.
5. Commit catalog, master views and ledger together. The generated inventory contains filenames only, never .env/DB/backup/Git object contents. Review local filenames before publishing the repository publicly.

Manual Todoist updates can also use `npm run plans:generate -- --complete AR-T01-002` or `--reopen AR-T01-002` (repeat a flag for multiple IDs). These flags override the current master state for that run. Do not directly edit progress.json while keeping contradictory master checkboxes: **current master edits take precedence**. If a master is missing, its ledger state is retained. Retired catalog IDs retain history in [retired-tasks.md](retired-tasks.md).

Use `npm run plans:generate -- --date YYYY-MM-DD` to reproduce a selected reporting date. `npm run plans:check` verifies generated outputs against current state, catalog, checkout metadata and file census; rerun generation after a commit changes the recorded SHA. It does not execute application tests or validate external accounts. If fewer than 250 tasks remain, the export shrinks rather than reintroducing completed tasks.

## Manual Todoist workflow

Import [active-250-todoist.csv](active-250-todoist.csv) into a new empty project using Import & export -> Import from CSV. UTF-8, lowercase row types, explicit priorities (1 highest, 4 lowest) and INDENT=1 follow the [Todoist CSV format](https://www.todoist.com/help/account-and-billing/security/import-or-export-a-project-as-a-csv-file-in-todoist-YC8YvN). No owners, deadlines or durations are invented. CSV dependencies are descriptive, not enforced by Todoist.

When tasks finish, manually copy their stable IDs and evidence back into the masters before regeneration. Standard Todoist CSV export omits completed tasks, so absence from an exported file must never be interpreted as completion. Re-importing is not an update/sync operation and can duplicate tasks: use a fresh project per regenerated batch, or manually add only new IDs to the existing project. Archive the previous batch when appropriate; do not upload the full 310-task master backlog as the active batch.

## Current baseline and limitations

Only narrowly source-verified baseline activities are prechecked. Existing type checklist checks are not blanket acceptance of new refactoring scope. Current code has a GameDocument shell but its content arrays still need stronger typing; a working eight-game version/event sync coexists with legacy parsers and documented historical source gaps. Inventory, owned equipment, character builds, teams and farming already exist. CI and an opt-in promotion workflow exist, but actual hosted branch rules, NAS deployment, scheduler success and cloud accounts have not been inspected by generating this plan.

The private NAS stays LAN/VPN-only; external public hosting is a later separately approved decision. No permanent staging environment is assumed. Local-to-remote **shared catalog publication** must exclude personal accounts/progress and credentials, preserve remote users, move referenced media consistently and support rollback. Source-protected pages require permitted alternatives or manual review, not protection bypasses.

The November 24 deployment plan and its CSV are included in full in the Go-Live master as historical input. These masters and IDs own active work from now on. Do not import both backlogs as duplicate active projects. Imported feature guides document existing behavior; stale claims are explicitly subject to reconciliation, and their historical checkboxes do not change active-task completion.

## Replacing the older documentation

All imported content is stored in [reference-material.json](../../tooling/planning/reference-material.json), so regeneration works after the old guides are removed. It is the canonical input for the consolidated reference chapters, not a dependency on old document files. See the [migration map](documentation-migration.md) for source checksums and replacement anchors. Markdown links between imported guides now point into these masters. Keep the canonical store, progress ledger and historical CSV copies with the new docs.

While the original files still exist, use `npm run plans:references:refresh` explicitly to import edits or newly added guides, then `npm run plans:generate`. Missing original files are retained. Normal generation never refreshes them automatically. Root/project READMEs can remain brief entry points. No old files are deleted by either command.

## Verification and primary references

Run `npm run plans:test` for graph/order, CSV schema/count, completion round trips, notes, reopening, missing masters, malformed markers, file inventory, sensitive-content non-disclosure and regeneration checks. This planning change does not deploy, merge, run crawlers or modify the database.

- [Todoist CSV format and manual import](https://www.todoist.com/help/account-and-billing/security/import-or-export-a-project-as-a-csv-file-in-todoist-YC8YvN) (consulted 2026-11-29).
- [GitHub protected PR auto-merge](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/automatically-merging-a-pull-request) (consulted 2026-11-29).
- [Playwright Docker/version and browser guidance](https://playwright.dev/docs/docker) (consulted 2026-11-29).
- [MongoDB backup/tool compatibility](https://www.mongodb.com/docs/database-tools/mongodump/) (consulted 2026-11-29).

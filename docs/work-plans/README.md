# Game Guides working plans

Start with the [unified refactoring tracker](full-task-list.md) for progress, next tasks, type reviews and specialist plans.

Updated 2026-12-28 (America/New_York).

Planning baseline reset 2026-12-08. All tasks were reopened for fresh review. Previous completion and evidence are retained in [the history archive](reference-data/progress-before-reset-2026-12-08.json). Existing implementation facts remain documented; they do not automatically complete tasks.


- Master tasks: **330**.
- Completed tasks: **1**.
- Active Todoist batch: **250 unfinished tasks**.
- Repository coverage: **11030 files**, excluding node_modules.
- Consolidated reference sources: **36**.

## Start here

1. Stabilize Game Overview types.
2. Stabilize the remaining data types.
3. Settle declaration locations and import boundaries.
4. Integrate **../eslint-config-personal** as the primary lint rules.
5. Continue with the dependent application, parser, feature and deployment tasks.

The current project and branches are the accepted baseline. No branch reconciliation is a prerequisite. MongoDB is deployed on the NAS. The app, parsers and deployment automation are not deployed yet. See [planning policy](planning-policy.md) for the observed refs and shared-config update requirements.

| Master | Tasks | Active batch |
| --- | ---: | ---: |
| [Application Refactoring](01-application-refactoring.md) | 110 | 89 |
| [Data Parsers Refactoring / Expansion](02-data-parser-expansion.md) | 80 | 60 |
| [Go-Live and Maintenance](03-go-live.md) | 80 | 60 |
| [AI Implementation of Features](04-ai-feature-implementation.md) | 60 | 41 |

## Individual files

- [Current implementation status](full-task-list.md#implementation-evidence) records recent schema work, validation evidence and remaining gaps.
- [Data types tracker](data-types-tracker.md) lists each declaration file and its type aliases, interfaces and enums. File checkmarks survive regeneration.
- Expand the file list at the start of each phase.
- Each task links to that list.
- [File modification plan](file-modification-plan.json) maps every task ID to exact paths.
- Proposed new files are labelled.
- Consumer files require compatibility review. They only need edits when affected.
- [File coverage](file-coverage.csv) accounts for every project file outside node_modules.
- [Coverage summary](coverage-summary.md) separates source code from data, assets and managed output.
- [Snapshot](snapshot.json) records the current checkout and file census.

## Track completed work

1. Check a task in [the master checklist](full-task-list.md) using `- [x]`.
2. Add evidence inside that task's `<!-- notes:ID -->` markers.
3. Keep task IDs and markers intact.
4. Run `npm run plans:generate`.
5. Review the generated diff.

Regeneration preserves completion, notes and retired IDs. The full checklist accepts task checkboxes, marked notes, file, declaration, lifecycle and specialist checks. Linked plan edits also sync against the [progress ledger](progress.json). Keep review markers intact. Missing masters retain their ledger state. [Retired task history](full-task-list.md#retired-task-history) preserves removed IDs.

Use these commands for manual Todoist updates:

`npm run plans:generate -- --complete AR-T01-002`

`npm run plans:generate -- --reopen AR-T01-002`

Repeat flags for multiple IDs. Definition changes under completed tasks are flagged. Completion is not silently erased.

## Regenerate definitions

- Edit [catalog.mjs](../../tooling/planning/catalog.mjs) for task definitions and dependencies.
- Edit [plan-details.mjs](../../tooling/planning/plan-details.mjs) for short action lists and proposed filenames.
- Never renumber or reuse an ID.
- Append new rows within a phase. Do not insert rows above existing IDs.
- Run `npm run plans:generate`.
- Use `--date YYYY-MM-DD` for a selected reporting date.
- Run `npm run plans:check` to check generated views.
- Regenerate after checkout metadata or the file census changes.

## Todoist import and manual synchronization

- Upload [active-250-todoist.csv](active-250-todoist.csv) into an empty project.
- Use [Active queue](full-task-list.md#active-queue) to inspect execution order and file-list links.
- Use [full-task-list.md](full-task-list.md) for the complete checklist, including completed tasks and work outside the active batch.
- The batch contains at most 250 unfinished tasks across all four masters.
- Dependencies are descriptive. Todoist does not enforce them through this CSV.
- Copy completed IDs and evidence back to the full checklist before regeneration.
- Standard Todoist CSV export omits completed tasks. Missing rows do not prove completion.
- Re-importing creates tasks; it does not update existing ones.
- Use a fresh project per batch, or manually add only new IDs.
- If fewer than 250 tasks remain, the batch shrinks.
- Historical CSVs under reference-data/ are evidence. Do not import them as another active queue.

## Reference material

- The four masters include the complete imported guides and datasets.
- [Documentation migration map](documentation-migration.md) records source checksums and new anchors.
- [reference-material.json](../../tooling/planning/reference-material.json) is the canonical input.
- Old guides are not required for regeneration.
- Retired sources are frozen during refresh.
- Edit canonical reference content, run `npm run plans:references:rehash`, then regenerate.
- Use `npm run plans:references:refresh` only to explicitly import available source-guide changes.
- Direct edits to generated reference chapters are overwritten.
- Historical checklist states are not active-task completion.
- Historical prose is preserved verbatim. New checklist tasks use separate action bullets.

## Baseline and limits

- Five original source-baseline activities were initially prechecked.
- Later user completions and notes remain authoritative.
- GameDocument.content still contains unknown[] contracts to stabilize first.
- Inventory, equipment copies, character builds, teams and farming already exist.
- Existing features need targeted hardening, not automatic replacement.
- Keep the NAS LAN/VPN-only.
- Do not assume a staging environment.
- Publish shared catalog data separately from personal accounts and progress.
- Use permitted sources or manual review for protected pages.
- Planning does not execute migrations, deployments or branch changes.

## Validation

- Run `npm run tooling:test` for planning and boundary tests.
- Run `npm run plans:check` for generated consistency.
- Application tests and live infrastructure verification remain separate tasks.

- [Todoist CSV format and manual import](https://www.todoist.com/help/account-and-billing/security/import-or-export-a-project-as-a-csv-file-in-todoist-YC8YvN).
- [GitHub protected PR auto-merge](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/automatically-merging-a-pull-request).
- [Playwright Docker/version and browser guidance](https://playwright.dev/docs/docker).
- [MongoDB backup/tool compatibility](https://www.mongodb.com/docs/database-tools/mongodump/).

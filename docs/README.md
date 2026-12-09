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

## Genshin achievement source

- Source: `https://genshin-impact.fandom.com/wiki/Achievement`.
- The **Achievement Categories** table defines categories. Each linked category's **Achievement List** defines its achievements.
- The weekly parser checks the released patch. It crawls achievements only when that patch differs from the last successful achievement checkpoint.
- Focused run: `npm run parser:weekly -- --game=genshin --achievements-only --headed --capture-sources=tmp/parser-sync/genshin-achievements`.
- Every category's parsed count must match the index. A missing page, changed table, or invalid definition fails the scan without advancing its checkpoint or importing partial data.
- Successful imports back up the previous achievement catalog. They add missing categories and achievements while preserving existing IDs, editor fields, order, and personal completion.
- Source-provided hidden status, type, version, requirements, and Primogem rewards are captured where available. Missing versions default to `0`; unclassified types default to `Other`.
- Raw captures and run reports remain under `tmp/parser-sync`; they are diagnostics, not tracked application data.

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

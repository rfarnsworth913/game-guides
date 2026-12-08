# Documentation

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

# Current implementation status

Source review: 2026-12-06. Plan generated: 2026-12-07 (America/New_York).

This is evidence of implemented work, not blanket completion of the remaining refactor. Task IDs, recorded completions and notes remain authoritative.

## Completed changes

- GameDocument.content now types achievements, collectibles and events explicitly. GameConfiguration uses genres, public/editors visibility and feature-specific configuration.
- AchievementCategory, Achievement, AchievementReward and AchievementType are the shared achievement contracts. Flat achievement projection and migration code still exist; do not describe all achievement compatibility work as removed.
- Events use Event, EventClassification and EventSchedule from events.type.ts. EventType, EventAvailability and EventRecurrence have one enum authority.
- Active source adapters, recurrence generation, parser persistence, calendar readers and editor saves use canonical event definitions. Story placements reference shared events.
- Unused legacy parsers, flat event date/type/reset contracts, old converters and completed event migration/reconciliation commands were removed.
- Recurring events retain stable definition IDs and expose the current occurrence. HSR Currency Wars and Simulated Universe share weekly completion through validated links. Custom schedules retain explicit dates.
- Event imports retain authored content, stable IDs and non-repeating history. Validation rejects malformed schedules, duplicate IDs and invalid weekly links before persistence.

## Verification evidence

- 2026-12-06: 953 unit tests passed; production UI build and lint of changed TypeScript/templates passed.
- 2026-12-06: browser integration assertions and disposable database cleanup passed. The temporary local launcher reported exit status 1 after cleanup; this is not evidence of a passing CI job.
- 2026-12-06: read-only schedule/link audit covered 268 stored events without reported issues. Database backups and migration reports were preserved.

## Next steps and retained compatibility

- Stabilize the remaining unknown[] fields in GameDocument.content: characters, inventory, plans, story and teams. Decide ownership and canonical names before moving declarations.
- Use data-types-tracker.md to review every declaration file, including feature-local interfaces, API DTOs and test helpers. Inventory generation alone does not complete AR-T02-001.
- Review achievement projection/migration consumers in legacy-achievements.ts and legacy-achievements.type.ts before retiring them. Preserve account progress, import and reorder behavior.
- Complete event classification/content review in Content Review. Generic activity subtypes and source mappings still require editorial decisions; structural validation does not verify source accuracy.
- Retain read-only guest-progress aliases until a deliberate retirement strategy protects dormant browser saves. Do not restore old event payload adapters or remove recovery backups as routine cleanup.
- Verify fresh parser sync/replay, scheduling stability, editor ownership and current-cycle progress after future contract changes. Resolve the temporary browser launcher exit status before treating it as a required green gate.
- Continue domain naming/location cleanup, then adopt the parent shared ESLint package through a pinned dependency and scoped adapters.
- MongoDB is the only deployed component. Application hosting, NAS parser scheduling, automated deployment and external publishing remain planned. No staging environment is assumed.

Maintain tooling/planning/current-state.json and regenerate with `npm run plans:generate`. No migration, parser run, branch change or deployment is executed by this report.

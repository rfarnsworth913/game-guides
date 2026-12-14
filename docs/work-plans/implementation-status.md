# Current implementation status

Source review: 2026-12-12. Plan generated: 2026-12-12 (America/New_York).

This is evidence of implemented work, not blanket completion of the remaining refactor. Task IDs, recorded completions and notes remain authoritative.

## Completed changes

- Character storage now separates catalog data, per-game rules and private progression. Content Review lists all migrated characters. Personal links belong in notes. Character filters use damage, weapon and role classifications. 2026-12-14 - Migrated character cards, filters and details to feature-local display types. Cards emit IDs and use ownership and goal enums. Verified artwork fallbacks, classification filters and level progress.
- GameDocument.content now types achievements, collectibles and events explicitly. GameConfiguration uses genres, public/editors visibility and feature-specific configuration.
- AchievementCategory, Achievement, AchievementReward and the AchievementType enum are the shared achievement contracts. Workspace/API projections require canonical nested definitions. Legacy types, converters, startup migration and migration commands were removed; IDs, completion keys and array order are preserved.
- Achievement validators use predicate names: isValidAchievement, isValidAchievementCategory, isValidOptionalHttpUrl, isValidAchievementRewards and hasValidAchievementBaseFields. Imports and calls were updated throughout their consumers and tests.
- Reward validation inspects unknown fields before accepting a reward, rejects arrays, and preserves existing name, amount and icon constraints. Validator comments describe contract constraints. HTTP/HTTPS URL validation includes the protocol colon and has regression coverage.
- Events use Event, EventClassification and EventSchedule from events.type.ts. EventType, EventAvailability and EventRecurrence have one enum authority.
- Active source adapters, recurrence generation, parser persistence, calendar readers and editor saves use canonical event definitions. Story placements reference shared events.
- Unused legacy parsers, flat event date/type/reset contracts, old converters and completed event migration/reconciliation commands were removed.
- Recurring events retain stable definition IDs and expose the current occurrence. HSR Currency Wars and Simulated Universe share weekly completion through validated links. Custom schedules retain explicit dates.
- Event imports retain authored content, stable IDs and non-repeating history. Validation rejects malformed schedules, duplicate IDs and invalid weekly links before persistence.
- Collectibles type review completed: CollectibleCategory requires a reference URL. Collectible supports optional icon, location and introduced version. Source configurations and fixtures match the contract; source loading validates category URLs.
- Collectible patch refreshes preserve existing item IDs and optional metadata by URL. The scan patch is not assigned as the introduced version.
- Checklist Grid sub-template delivered for story rows and tracked headers/routes. It supports independent private progress, optional parent totals, responsive columns, bulk entry creation, duplication, ordering, references and missable indicators. Existing content needs no migration.

## Verification evidence

- 2026-12-12 - Restored the pre-migration database on an isolated server. Checked all 134 characters across eight games, 319 story rows, two private builds and 5,955 account entries. Repeating the migration produced zero pending writes. Verified Hydro and Nature corrections.
- 2026-12-10: Completed the events.type.ts file review. Event, EventClassification and EventSchedule are checked in the type tracker. Recorded review completion only; event content/classification audits and broader refactoring gates remain open.
- 2026-12-10: Recorded Checklist Grid implementation and follow-up fixes. Verified 188 middleware, 607 UI and 217 parser tests, type checks, repository lint and production build. Local browser fixtures passed responsive layouts, dark/light themes, collapse animation, reduced motion and busy-state opacity checks. Test examples were not seeded into game content.
- 2026-12-09: Collectibles contract updates passed 217 parser tests, 15 Content Review tests, parser/middleware type checks and affected-file ESLint. No parser crawl or database migration was performed for this change.
- 2026-12-09: Completed the achievements.type.ts review. AchievementCategory, Achievement and AchievementReward are marked reviewed in data-types-tracker.md. Achievement.type uses the shared AchievementType enum; shared definitions do not store per-user completion. This records file review completion; the broader shared-type inventory and refactoring gates remain open.
- 2026-12-07: validator renaming and reward-check improvements passed all 163 middleware tests, middleware TypeScript checks, the production UI build and affected-file ESLint checks. Achievement types and the AchievementType enum were reviewed; broader type refactoring remains open.
- 2026-12-07: achievement compatibility cleanup passed npm test (163 middleware, 586 UI and 186 parser tests, plus tooling tests and type checks), production UI build and lint of affected files. Stored achievement data was already canonical; no database rewrite was needed.
- 2026-12-06: 953 unit tests passed; production UI build and lint of changed TypeScript/templates passed.
- 2026-12-06: browser integration assertions and disposable database cleanup passed. The temporary local launcher reported exit status 1 after cleanup; this is not evidence of a passing CI job.
- 2026-12-06: read-only schedule/link audit covered 268 stored events without reported issues. Database backups and migration reports were preserved.

## Next steps and retained compatibility

- Review the 134 flagged character records. Fill unknown text and IDs (empty strings) and numeric limits (-1). Six games lack configured progression rules. Verify Genshin ascension caps and Endfield Potential. Keep workspace editing and calculation projections until the UI supports the new contracts directly.
- Stabilize the remaining unknown[] fields in GameDocument.content: inventory, plans, story and teams. Decide ownership and canonical names before moving declarations.
- Use data-types-tracker.md to review every declaration file, including feature-local interfaces, API DTOs and test helpers. Inventory generation alone does not complete AR-T02-001.
- Older achievement backups require separate conversion before import. Keep recovery backups; do not reintroduce automatic legacy achievement conversion into runtime readers.
- Complete event classification/content review in Content Review. Generic activity subtypes and source mappings still require editorial decisions; structural validation does not verify source accuracy.
- Retain read-only guest-progress aliases until a deliberate retirement strategy protects dormant browser saves. Do not restore old event payload adapters or remove recovery backups as routine cleanup.
- Verify fresh parser sync/replay, scheduling stability, editor ownership and current-cycle progress after future contract changes. Resolve the temporary browser launcher exit status before treating it as a required green gate.
- Continue domain naming/location cleanup, then adopt the parent shared ESLint package through a pinned dependency and scoped adapters.
- MongoDB is the only deployed component. Application hosting, NAS parser scheduling, automated deployment and external publishing remain planned. No staging environment is assumed.

Maintain tooling/planning/current-state.json and regenerate with `npm run plans:generate`. No migration, parser run, branch change or deployment is executed by this report.

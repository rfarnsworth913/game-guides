# Full task checklist

Generated 2026-12-15. **330 tasks; 0 completed; 330 unfinished.**

Planning baseline reset 2026-12-08: all tasks require fresh review. Previous completion and evidence are preserved in [the history archive](reference-data/progress-before-reset-2026-12-08.json). Existing implementation is reference material, not proof that a task is complete.

This is a generated view of all four masters in dependency order. Record completion and notes in the owning master, then regenerate. The Todoist batch remains capped at 250 unfinished tasks.

- [ ] **[AR-T01-001] Record the existing GameDocument and GameRegistration baseline**
  - Sequence: 1. Priority: p1.
  - After: Start here.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Read the current GameDocument and GameRegistration declarations.
  - Record the existing fields without resetting their completed baseline.

- [ ] **[AR-T01-002] Document the game configuration ownership boundary**
  - Sequence: 2. Priority: p1.
  - After: AR-T01-001.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Map the stored game document to its API responses.
  - Identify the owner of game identity, configuration and derived display values.
  - Record the contract boundary before changing consumers.

- [ ] **[AR-T01-003] Replace unknown game content arrays with domain contracts**
  - Sequence: 3. Priority: p1.
  - After: AR-T01-002.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Match each content array to an existing domain type.
  - Replace unknown[] in GameDocument.content.
  - Update validators and affected imports.
  - Round-trip representative saved documents.

- [ ] **[AR-T01-004] Separate omitted features from empty enabled features**
  - Sequence: 4. Priority: p1.
  - After: AR-T01-003.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Define missing feature keys as disabled.
  - Preserve empty arrays for enabled features.
  - Test enabling and disabling without deleting content.

- [ ] **[AR-T01-005] Normalize game and feature visibility semantics**
  - Sequence: 5. Priority: p1.
  - After: AR-T01-004.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Define game visibility and feature visibility separately.
  - Check feature-map keys against embedded feature values.
  - Update the shared declarations and API validators.

- [ ] **[AR-T01-006] Specify revision and schema version meanings**
  - Sequence: 6. Priority: p1.
  - After: AR-T01-005.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Name configuration, content and schema revisions.
  - Identify which revision protects each write.
  - Add stale-write fixtures for those boundaries.

- [ ] **[AR-T01-007] Keep game version values as strings**
  - Sequence: 7. Priority: p1.
  - After: AR-T01-006.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Keep version identifiers as strings.
  - Test 1.0, 1.10 and named versions.
  - Preserve unknown release dates without inventing a value.

- [ ] **[AR-T01-008] Design a reversible game-document migration**
  - Sequence: 8. Priority: p1.
  - After: AR-T01-007.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Specify old-to-new field mappings.
  - Create dry-run and rollback fixtures.
  - Preserve game IDs, content IDs and personal progress.
  - Require a verified backup before applying real data changes.

- [ ] **[AR-T01-009] Align game document runtime validation and serialization**
  - Sequence: 9. Priority: p1.
  - After: AR-T01-008.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Align runtime validation with the agreed types.
  - Reject invalid feature keys and visibility values.
  - Round-trip persistence and API payloads.

- [ ] **[AR-T01-010] GATE review every Game Overview contract consumer**
  - Sequence: 10. Priority: p1.
  - After: AR-T01-009.
  - Master and individual files: [01 - Data Types: Game Overview first](01-application-refactoring.md#files-ar-t01).
  - Review every listed Game Overview consumer.
  - Run relevant migration and compatibility tests.
  - Run project type checks.
  - Record decisions in the type tracker and current implementation status.

- [ ] **[AR-T02-001] Inventory every shared type and declaration export**
  - Sequence: 11. Priority: p1.
  - After: AR-T01-010.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - List exported declarations in every type file.
  - Record consumers and supporting validators.
  - Identify duplicate names and mixed responsibilities.

- [ ] **[AR-T02-002] Split shared definitions from personal instances**
  - Sequence: 12. Priority: p1.
  - After: AR-T01-010, AR-T02-001.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Separate shared definitions from account instances.
  - Document the owner of every stored field.
  - Test that shared imports cannot overwrite personal state.

- [ ] **[AR-T02-003] Name canonical material and inventory contracts**
  - Sequence: 13. Priority: p1.
  - After: AR-T01-010, AR-T02-002.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Define material identities, quantities and categories.
  - Separate catalog definitions from owned counts.
  - Document any temporary Entry adapters.

- [ ] **[AR-T02-004] Name weapon and equipment definition and instance contracts**
  - Sequence: 14. Priority: p1.
  - After: AR-T01-010, AR-T02-003.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Reuse existing equipment definitions and owned-copy IDs.
  - Separate weapon definitions from equipped instances.
  - Express game-specific slot and progression rules.

- [ ] **[AR-T02-005] Normalize character definition and collection contracts**
  - Sequence: 15. Priority: p1.
  - After: AR-T01-010, AR-T02-004.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Separate shared character definitions from personal builds.
  - Review artwork, skills, ranks and experience costs against the shared character rules.
  - Round-trip incomplete imports through unrelated saves.
  - Preserve metadata, artwork, role IDs and review flags when rarity is unknown.
  - Preserve story and planner character references.

- [ ] **[AR-T02-006] Normalize event definition and occurrence contracts**
  - Sequence: 16. Priority: p1.
  - After: AR-T01-010, AR-T02-005.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Review canonical events.type.ts, enum authority and current consumers.
  - Separate broad type, subtype, recurrence, availability and retention.
  - Specify definitions, occurrences, server reset clocks and personal assignments.
  - Define per-game classification labels and source mappings.
  - Reuse stable content groups and row IDs for event objectives.
  - Preserve migration backups and read-only guest-progress recovery.

- [ ] **[AR-T02-007] Normalize quest group route and completion contracts**
  - Sequence: 17. Priority: p1.
  - After: AR-T01-010, AR-T02-006.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Define row, header and route identities.
  - Define requirements and progression roles.
  - Preserve stored completion keys through adapters.

- [ ] **[AR-T02-008] Normalize team plan farming and dashboard contracts**
  - Sequence: 18. Priority: p1.
  - After: AR-T01-010, AR-T02-007.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Separate team definitions, plans and farming projections.
  - Identify editable account goals.
  - Keep calculated shortages out of authoritative inventory counts.

- [ ] **[AR-T02-009] Validate account revision and conflict response contracts**
  - Sequence: 19. Priority: p1.
  - After: AR-T01-010, AR-T02-008.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Define revision fields on write requests.
  - Define recoverable conflict responses.
  - Keep ownership authority on the server.

- [ ] **[AR-T02-010] GATE publish the shared content contract map**
  - Sequence: 20. Priority: p1.
  - After: AR-T01-010, AR-T02-009.
  - Master and individual files: [02 - Data Types: shared content and account contracts](01-application-refactoring.md#files-ar-t02).
  - Review every shared declaration and listed consumer.
  - Link each boundary type to its runtime validator.
  - Run old-save compatibility fixtures.
  - Publish the agreed contract map.

- [ ] **[AR-T03-001] Agree domain folder and naming conventions**
  - Sequence: 21. Priority: p1.
  - After: AR-T02-010.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Choose domain folders for declarations and constants.
  - Choose locations for pure helpers and adapters.
  - Record naming rules before moving files.

- [ ] **[AR-T03-002] Move declarations into owned lib domains incrementally**
  - Sequence: 22. Priority: p1.
  - After: AR-T02-010, AR-T03-001.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Move one domain at a time.
  - Update imports and public exports.
  - Retain temporary compatibility shims where required.

- [ ] **[AR-T03-003] Separate compatibility Entry from canonical models**
  - Sequence: 23. Priority: p1.
  - After: AR-T02-010, AR-T03-002.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - List remaining Entry consumers.
  - Move each consumer through an explicit adapter.
  - Give the compatibility type an evidence-based retirement condition.

- [ ] **[AR-T03-004] Consolidate duplicate constants and enum terminology**
  - Sequence: 24. Priority: p1.
  - After: AR-T02-010, AR-T03-003.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Find repeated feature, event, icon and date definitions.
  - Choose one authority for each concern.
  - Update consumers and remove proven duplicates.

- [ ] **[AR-T03-005] Review type barrels and import cycles**
  - Sequence: 25. Priority: p1.
  - After: AR-T02-010, AR-T03-004.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Review barrel exports.
  - Check import cycles.
  - Keep backend and Angular runtime code out of shared declarations.

- [ ] **[AR-T03-006] Make boundary validation authoritative**
  - Sequence: 26. Priority: p1.
  - After: AR-T02-010, AR-T03-005.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Identify external JSON, storage and database boundaries.
  - Validate unknown input at each boundary.
  - Replace unchecked casts with validated conversions.

- [ ] **[AR-T03-007] Replace unsafe any and misleading unknown casts**
  - Sequence: 27. Priority: p1.
  - After: AR-T02-010, AR-T03-006.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Find unsafe any values and unknown-to-domain assertions.
  - Add narrow predicates for external payloads.
  - Keep unresolved payloads unknown until validated.

- [ ] **[AR-T03-008] Keep per-game rules data-driven**
  - Sequence: 28. Priority: p1.
  - After: AR-T02-010, AR-T03-007.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Move per-game limits and progression rules into shared configuration.
  - Remove duplicated UI assumptions.
  - Test unsupported and missing-rule cases.

- [ ] **[AR-T03-009] Update aliases build configs and type-check scopes**
  - Sequence: 29. Priority: p1.
  - After: AR-T02-010, AR-T03-008.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Verify @lib and @common resolution in each project.
  - Update lint and test TSConfigs after moves.
  - Check the packaged application and parser imports.

- [ ] **[AR-T03-010] GATE close the declaration and constants pass**
  - Sequence: 30. Priority: p1.
  - After: AR-T02-010, AR-T03-009.
  - Master and individual files: [03 - Data Types: location, constants and runtime boundaries](01-application-refactoring.md#files-ar-t03).
  - Review the declaration and constant file lists.
  - Run lint, type checks, tests and builds.
  - Record unresolved compatibility exceptions.
  - Approve stable contracts before parser or feature refactoring.

- [ ] **[AR-LNT-001] Record the shared ESLint package as the primary rule source**
  - Sequence: 31. Priority: p2.
  - After: AR-T03-010.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Use ../eslint-config-personal as the development source.
  - Record its existing exports and installed-version differences.
  - Keep the application config as a thin adapter.

- [ ] **[AR-LNT-002] Make shared-config installation reproducible**
  - Sequence: 32. Priority: p2.
  - After: AR-T03-010, AR-LNT-001.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Choose a published version or immutable Git commit.
  - Update package.json and package-lock.json.
  - Prove npm ci works without the sibling checkout or personal SSH state.

- [ ] **[AR-LNT-003] Update shared package dependencies and compatibility**
  - Sequence: 33. Priority: p2.
  - After: AR-T03-010, AR-LNT-002.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Align supported ESLint, TypeScript, angular-eslint and JSDoc versions.
  - Declare directly imported packages.
  - Test the exported config arrays before adopting them.

- [ ] **[AR-LNT-004] Scope Angular rules to the Angular app**
  - Sequence: 34. Priority: p2.
  - After: AR-T03-010, AR-LNT-003.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Apply Angular presets only to guides-app TypeScript and templates.
  - Keep inline-template extraction.
  - Override app selector defaults with the existing gg conventions.

- [ ] **[AR-LNT-005] Preserve typed linting for every TypeScript project**
  - Sequence: 35. Priority: p2.
  - After: AR-T03-010, AR-LNT-004.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Set tsconfigRootDir in the consumer.
  - Test shared lib, common, middleware, parser and UI TSConfigs.
  - Include tests.
  - Keep type-aware checking enabled.

- [ ] **[AR-LNT-006] Provide the correct Vitest and Node test adapters**
  - Sequence: 36. Priority: p2.
  - After: AR-T03-010, AR-LNT-005.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Add a Vitest export to the shared package.
  - Scope Vitest globals and rules to Vitest files.
  - Keep Node test files separate.
  - Do not import the Jest preset here.

- [ ] **[AR-LNT-007] Keep local boundary and environment rules explicit**
  - Sequence: 37. Priority: p2.
  - After: AR-T03-010, AR-LNT-006.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Retain project-boundaries.mjs after shared presets.
  - Define Node and browser globals by file scope.
  - Exclude dependencies, builds, databases, backups and caches.

- [ ] **[AR-LNT-008] Replace copied application rules with narrow overrides**
  - Sequence: 38. Priority: p2.
  - After: AR-T03-010, AR-LNT-007.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Import the shared root and Angular exports.
  - Remove duplicate local rule blocks.
  - Document each remaining override and its owner.

- [ ] **[AR-LNT-009] Resolve rule failures without hiding correctness problems**
  - Sequence: 39. Priority: p2.
  - After: AR-T03-010, AR-LNT-008.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Fix parser and project-association failures first.
  - Apply the agreed shared style rules in isolated changes.
  - Record warnings explicitly.
  - Do not disable required CI failures.

- [ ] **[AR-LNT-010] GATE accept the shared ESLint integration**
  - Sequence: 40. Priority: p1.
  - After: AR-T03-010, AR-LNT-009.
  - Master and individual files: [04 - Shared personal ESLint configuration](01-application-refactoring.md#files-ar-lnt).
  - Print effective configs for representative files.
  - Run lint, type checks, tests and builds.
  - Verify clean installation and no Jest-only rules in this app.

- [ ] **[GL-BAS-001] Record the accepted current project baseline**
  - Sequence: 41. Priority: p2.
  - After: AR-LNT-010.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Use the current checkout, working tree and cached branch refs.
  - Do not require synchronization with an older snapshot.
  - Keep existing user changes.

- [ ] **[GL-BAS-002] Back up code configuration data and uploaded media**
  - Sequence: 42. Priority: p2.
  - After: AR-LNT-010, GL-BAS-001.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Private checksummed recovery copies include DB, asset bytes/metadata, configuration contract and current release.
  - restoration is rehearsed before cleanup.

- [ ] **[GL-BAS-003] Record the accepted branch and deployment state**
  - Sequence: 43. Priority: p1.
  - After: AR-LNT-010, GL-BAS-002.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Use the current branch layout as the baseline.
  - Record the existing NAS MongoDB deployment.
  - Record the app and parsers as not deployed.
  - Treat remote-tracking refs as cached observations.
  - Verify hosted rules later in GL-CI.

- [ ] **[GL-BAS-004] Document main as the production target**
  - Sequence: 44. Priority: p2.
  - After: AR-LNT-010, GL-BAS-003.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Keep the current branches.
  - Point future production releases at main.
  - Record required trigger changes.
  - Do not merge, delete or rename branches just to recreate an older plan.

- [ ] **[GL-BAS-005] Define dev and AI branch integration policy**
  - Sequence: 45. Priority: p2.
  - After: AR-LNT-010, GL-BAS-004.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Human feature branches and AI/agent branches merge through reviewed PRs into dev, then one protected dev-to-main promotion path.

- [ ] **[GL-BAS-006] Define code and data release boundaries**
  - Sequence: 46. Priority: p2.
  - After: AR-LNT-010, GL-BAS-005.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Separate app image, schema migrations, parser releases, shared catalog publication and personal DB recovery with independent rollback conditions.

- [ ] **[GL-BAS-007] Set launch scope and readiness criteria**
  - Sequence: 47. Priority: p2.
  - After: AR-LNT-010, GL-BAS-006.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Ready games/features, supported devices, reviewer group, data quality thresholds and release-blocking defects are agreed explicitly.

- [ ] **[GL-BAS-008] Set maintenance budget and recovery targets**
  - Sequence: 48. Priority: p2.
  - After: AR-LNT-010, GL-BAS-007.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Owners choose acceptable spend, RPO/RTO, backup retention, maintenance windows and support capacity before selecting paid providers.

- [ ] **[GL-BAS-009] Create release and decision records**
  - Sequence: 49. Priority: p2.
  - After: AR-LNT-010, GL-BAS-008.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - Current SHA, environment, image digests, DB/schema versions, chosen providers and operational owners have one maintained location.

- [ ] **[GL-BAS-010] GATE approve a recoverable baseline**
  - Sequence: 50. Priority: p1.
  - After: AR-LNT-010, GL-BAS-009.
  - Master and individual files: [01 - Release baseline, branches and ownership](03-go-live.md#files-gl-bas).
  - All baseline evidence is recorded and restore results meet agreed targets.
  - no branches or live data are deleted as a planning action.

- [ ] **[GL-ID-001] Define an explicit change-origin declaration**
  - Sequence: 51. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - PR templates require human, AI-assisted or agent-generated origin, tools/model where relevant, human reviewer and validation evidence.

- [ ] **[GL-ID-002] Keep authorship distinct from assistance metadata**
  - Sequence: 52. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-001.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Real authors and co-authors remain accurate.
  - AI assistance is declared in PR/trailer metadata without impersonating users or relying on branch names.

- [ ] **[GL-ID-003] Use dedicated automation service identities**
  - Sequence: 53. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-002.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Bots/GitHub Apps have narrowly scoped credentials and auditable ownership separate from human signing and deployment credentials.

- [ ] **[GL-ID-004] Label AI work and human maintenance consistently**
  - Sequence: 54. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-003.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Labels and optional trailers can be machine-validated.
  - mixed-origin PRs remain representable and human overrides require a reason.

- [ ] **[GL-ID-005] Make origin metadata survive merges and releases**
  - Sequence: 55. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-004.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Squash/merge policies retain PR origin and reviewer links in release records.
  - branch deletion does not erase provenance.

- [ ] **[GL-ID-006] Enforce review based on risk rather than origin alone**
  - Sequence: 56. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-005.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - AI and human changes pass the same checks.
  - schema/auth/deployment changes require an accountable human review regardless of author.

- [ ] **[GL-ID-007] Evaluate CodeRabbit as advisory review with clear ownership**
  - Sequence: 57. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-006.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Confirm integration/privacy/settings and false-positive handling.
  - automated review does not substitute for required human decisions.

- [ ] **[GL-ID-008] Restrict privileged workflow execution paths**
  - Sequence: 58. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-007.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Review pull_request_target, forks, checkout, token permissions and untrusted script execution before enabling unattended automation.

- [ ] **[GL-ID-009] Test provenance policy and exceptions end to end**
  - Sequence: 59. Priority: p2.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-008.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - Human, AI-assisted, bot and mixed-author sample PRs record attribution and pass/fail the intended checks without forged identities.

- [ ] **[GL-ID-010] GATE trace a change from author to deployed artifact**
  - Sequence: 60. Priority: p1.
  - After: GL-BAS-010, AR-LNT-010, GL-ID-009.
  - Master and individual files: [02 - Human, AI and automation provenance](03-go-live.md#files-gl-id).
  - A selected release maps its commit, PR, AI declaration, human approval, CI run and artifact digest in an auditable record.

- [ ] **[GL-CI-001] Record existing CI and promotion workflow capabilities**
  - Sequence: 61. Priority: p2.
  - After: GL-ID-010, AR-LNT-010.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Source inspection confirms lint/test/build, workflow validation, dependency review, separate browser integration and opt-in auto-merge.
  - remote enforcement remains unverified.

- [ ] **[GL-CI-002] Reproduce the declared Node npm and lockfile toolchain**
  - Sequence: 62. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-001.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Clean checkout and npm ci work on the supported runner/image.
  - dependency changes are deliberate and browser image/package versions match.

- [ ] **[GL-CI-003] Make all required gates execute for the exact candidate SHA**
  - Sequence: 63. Priority: p1.
  - After: GL-ID-010, AR-LNT-010, GL-CI-002.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Unit/type/lint/build/security/browser checks cover PR, merge-group and merged-main paths.
  - skipped/cancelled/stale runs cannot count as success.

- [ ] **[GL-CI-004] Include parser fixtures and browser integration in release gating**
  - Sequence: 64. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-003.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Real auth validation, disposable MongoDB, isolated progress/backups/uploads and cleanup checks remain required and produce artifacts on failure.

- [ ] **[GL-CI-005] Review runner OS action pinning caches and secrets**
  - Sequence: 65. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-004.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Supported OS images, pinned action revisions, least privilege, lockfile caches and dependency/security scans have maintained update policies.

- [ ] **[GL-CI-006] Verify branch rulesets on the actual repository**
  - Sequence: 66. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-005.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Required reviews/check contexts, force-push restrictions and bypass roles are tested against a deliberately failing PR.

- [ ] **[GL-CI-007] Implement safe dev-to-main automatic promotion**
  - Sequence: 67. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-006.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - A protected promotion PR uses match-head SHA and required checks/reviews.
  - no direct push or blanket admin bypass replaces approval gates.

- [ ] **[GL-CI-008] Verify automation trigger and token behavior**
  - Sequence: 68. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-007.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Chosen App/token identity actually triggers subsequent checks and deployments.
  - same-repo restrictions and no privileged PR checkout are tested.

- [ ] **[GL-CI-009] Build scan and publish immutable release artifacts**
  - Sequence: 69. Priority: p2.
  - After: GL-ID-010, AR-LNT-010, GL-CI-008.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - App/parser images, SBOM, checksums and provenance are keyed to verified SHA/digest.
  - failed scans or tests block publication.

- [ ] **[GL-CI-010] GATE rehearse success failure hotfix and rollback promotion**
  - Sequence: 70. Priority: p1.
  - After: GL-ID-010, AR-LNT-010, GL-CI-009.
  - Master and individual files: [03 - Existing build pipeline and protected promotion](03-go-live.md#files-gl-ci).
  - Failed dev stays unmerged, passing reviewed dev promotes, a main hotfix returns to dev and the previous tested artifact remains deployable.

- [ ] **[AI-LEG-001] Record existing feature implementations before extending them**
  - Sequence: 71. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Inventory, character catalog/builds, owned equipment, teams and farming are mapped to their current code/docs.
  - no working feature is scheduled for blind replacement.

- [ ] **[AI-LEG-002] Create reviewed AI-sized implementation briefs**
  - Sequence: 72. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-001.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Each feature slice names allowed files, contracts, invariants, acceptance fixtures, prohibited changes and a human reviewer.

- [ ] **[AI-LEG-003] Create safe branch and checkpoint practices**
  - Sequence: 73. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-002.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - AI changes use an isolated scoped branch/PR, preserve user edits, declare assistance and avoid committing credentials, data files or generated output.

- [ ] **[AI-LEG-004] Map every legacy module to consumers and replacements**
  - Sequence: 74. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-003.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Active imports, migrations, compatibility shims and retained historical evidence are distinguished before code deletion.

- [ ] **[AI-LEG-005] Move misplaced runtime and declaration code incrementally**
  - Sequence: 75. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-004.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Domain contracts go to lib, pure helpers to common, transport/persistence to middleware and presentation/state to Angular features.

- [ ] **[AI-LEG-006] Replace monolithic feature entry points with owned modules**
  - Sequence: 76. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-005.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Small slices reduce workspace/editor/parser coupling while preserving public imports and route behavior through adapters.

- [ ] **[AI-LEG-007] Remove unused files and dependencies with evidence**
  - Sequence: 77. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-006.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Reference checks, asset/database checks and regression results justify each removal.
  - migration/backup code is retained when recovery still depends on it.

- [ ] **[AI-LEG-008] Mark remaining compatibility code with exit criteria**
  - Sequence: 78. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-007.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Every deprecated/legacy item has a replacement owner and removal condition.
  - ordinary working code is not labelled legacy merely because AI generated it.

- [ ] **[AI-LEG-009] Require behavioral tests and reviewable diffs**
  - Sequence: 79. Priority: p2.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-008.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Tests target data preservation, ownership, domain rules and failure modes.
  - no blanket lint suppression or repository-wide formatting is included.

- [ ] **[AI-LEG-010] GATE accept the cleanup foundation**
  - Sequence: 80. Priority: p1.
  - After: AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-009.
  - Master and individual files: [01 - AI implementation discipline and legacy cleanup](04-ai-feature-implementation.md#files-ai-leg).
  - Human review and clean-checkout checks prove boundaries and recovery.
  - unresolved legacy debt remains as stable-ID tasks rather than disappearing from the plan.

- [ ] **[AR-PAR-001] Record active sync versus legacy parser entry points**
  - Sequence: 81. Priority: p2.
  - After: AR-T03-010, AR-LNT-010.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - main.ts delegates to sync/runner.ts.
  - Unused legacy/parsers has been removed.
  - record the active adapters, fixture coverage and retained browser executable dependencies.

- [ ] **[AR-PAR-002] Centralize parser configuration and capability schemas**
  - Sequence: 82. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-001.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Every configuration file maps to a registered game, source list and declared supported capabilities.
  - unknown games fail explicitly.

- [ ] **[AR-PAR-003] Separate browser acquisition from extraction**
  - Sequence: 83. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-002.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Saved source documents can be parsed without network access and extraction functions return structured outcomes.

- [ ] **[AR-PAR-004] Separate normalization reconciliation and persistence**
  - Sequence: 84. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-003.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Adapters emit canonical candidates.
  - reconciliation produces a reviewable change set before import applies it.

- [ ] **[AR-PAR-005] Unify version and release-date extraction**
  - Sequence: 85. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-004.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Configured adapters preserve source meaning, region and precision.
  - absence is reported instead of substituting another version kind silently.

- [ ] **[AR-PAR-006] Make recurring generation deterministic**
  - Sequence: 86. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-005.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - A supplied clock/server calendar generates two months reproducibly, with boundary tests and no duplicate occurrences.
  - Verify one Endfield Daily Activities and Weekly Routine per reset.
  - Check the FGO weekly mission link.
  - Confirm four weekly tasks and alternating Expansion Drills and Extreme Peak resets for Girls Frontline 2.

- [ ] **[AR-PAR-007] Protect catalog and personal data during imports**
  - Sequence: 87. Priority: p1.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-006.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Parser writes cannot modify personal progress, manually owned fields or unrelated shared features.
  - recurring retention is explicitly bounded.

- [ ] **[AR-PAR-008] Make partial source coverage visible**
  - Sequence: 88. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-007.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Empty, blocked, malformed, unpublished and genuinely no-current-events outcomes have different report states and exit policies.

- [ ] **[AR-PAR-009] Retire legacy parser code only after parity evidence**
  - Sequence: 89. Priority: p2.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-008.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - Each legacy file has a mapped replacement, fixture parity or explicit retirement reason.
  - remove unused dependencies only after reference checks.

- [ ] **[AR-PAR-010] GATE review every parser file and script**
  - Sequence: 90. Priority: p1.
  - After: AR-T03-010, AR-LNT-010, AR-PAR-009.
  - Master and individual files: [05 - Data Parsers: refactor the existing pipeline](01-application-refactoring.md#files-ar-par).
  - All assigned parser/config/Docker/test files are reviewed.
  - fixtures, type checks, parser browser checks and dry-run preservation tests pass.

- [ ] **[GL-REL-001] Define application and data release version policies**
  - Sequence: 91. Priority: p2.
  - After: GL-CI-010, AR-LNT-010.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Choose version rules for web/API/parser artifacts, schema migrations and shared catalog publication.
  - Keep application versions separate from game patch versions.
  - Record ownership and compatibility guarantees.

- [ ] **[GL-REL-002] Establish the canonical changelog and preserve history**
  - Sequence: 92. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-001.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Adopt CHANGELOG.md as the canonical file.
  - Migrate CHANGLOG.md without dropping dated entries.
  - Define Unreleased, Added, Changed, Fixed, Deprecated, Removed and Security sections and a reviewer.

- [ ] **[GL-REL-003] Collect reviewed change notes with each pull request**
  - Sequence: 93. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-002.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Select one notes workflow such as changesets, release-please or reviewed PR fragments.
  - Require meaningful user-facing changes, migration impact and issue links without exposing secrets or private data.

- [ ] **[GL-REL-004] Maintain Unreleased entries during development**
  - Sequence: 94. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-003.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Add notes before merge, review them for accuracy and deduplicate related changes.
  - Keep internal maintenance separate from user-facing changes.
  - An empty release must not fabricate notes.

- [ ] **[GL-REL-005] Create immutable version tags and release manifests**
  - Sequence: 95. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-004.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - A release links its version and tag to the exact tested SHA, image digests, checksums, schema compatibility, source/data release IDs and CI evidence.
  - Never reuse a published version or mutable artifact identity.

- [ ] **[GL-REL-006] Draft review and publish release notes**
  - Sequence: 96. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-005.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Generate a draft from approved notes and changelog entries, obtain human approval, then publish the release.
  - Move Unreleased entries into a dated version section and record migration and rollback requirements.

- [ ] **[GL-REL-007] Track deployment promotion separately from releases**
  - Sequence: 97. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-006.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Promote the same verified artifact through approved destinations without rebuilding.
  - Record environment, version, digest, migration result and health verification.
  - A released artifact is not automatically a successful deployment.

- [ ] **[GL-REL-008] Document hotfix rollback and withdrawn-release handling**
  - Sequence: 98. Priority: p1.
  - After: GL-CI-010, AR-LNT-010, GL-REL-007.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - Define emergency review, hotfix versioning, merge-back to dev and rollback to a compatible artifact/data state.
  - Record withdrawn releases and corrective notes.
  - never erase published history.

- [ ] **[GL-REL-009] Expose release identity and changelog to reviewers**
  - Sequence: 99. Priority: p2.
  - After: GL-CI-010, AR-LNT-010, GL-REL-008.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - The app identifies its version/build and links maintained changes.
  - Feedback includes a redacted release identifier.
  - Changelog publication is independent of game content or personal progress.

- [ ] **[GL-REL-010] GATE rehearse the complete release lifecycle**
  - Sequence: 100. Priority: p1.
  - After: GL-CI-010, AR-LNT-010, GL-REL-009.
  - Master and individual files: [04 - Release management and changelog lifecycle](03-go-live.md#files-gl-rel).
  - A sample PR supplies notes, passes required checks, produces a reviewed changelog/tag/manifest, deploys one immutable artifact and demonstrates rollback and a subsequent hotfix without rewriting history.

- [ ] **[DP-CON-001] Record the active eight-game parser baseline**
  - Sequence: 101. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Source inspection records runner, profiles and canonical version/events/recurrence commands.
  - Unused legacy parsers are removed.
  - historical live reports remain dated evidence, not current success claims.

- [ ] **[DP-CON-002] Create a game by capability coverage matrix**
  - Sequence: 102. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-001.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Record version, recurrence, materials, weapons, equipment, characters, collectibles, video discovery, event details and delta support.
  - Distinguish captured evidence, URL comparison and approved imports.
  - Scope variety channels globally without duplicating scans per game.

- [ ] **[DP-CON-003] Define canonical ingest records and provenance**
  - Sequence: 103. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-002.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Imported candidates carry game ID, source ID/URL, region/language, fetched time, source revision and transformation version outside personal progress.

- [ ] **[DP-CON-004] Define stable external-to-canonical ID mapping**
  - Sequence: 104. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-003.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Renames, punctuation changes, aliases and localized titles resolve to stable identities instead of generating new records on each scrape.

- [ ] **[DP-CON-005] Define per-field import ownership and editor locks**
  - Sequence: 105. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-004.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Source-owned, manually curated and derived fields have explicit merge precedence.
  - parser reruns preserve editor overrides.

- [ ] **[DP-CON-006] Define run manifests and reviewable change sets**
  - Sequence: 106. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-005.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Dry runs produce adds, updates, unchanged, unresolved and retirement candidates with counts, reasons and affected references.

- [ ] **[DP-CON-007] Version source schemas and extraction fixtures**
  - Sequence: 107. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-006.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Retain dated raw captures and fixture schemas.
  - Test wiki headings, anchored zones, collectible list links and Game8 chapter headers.
  - Missing sections or pagination failures must retain successful checkpoints.
  - Exclude configured reference sections.

- [ ] **[DP-CON-008] Add selective capability CLI and validation**
  - Sequence: 108. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-007.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Commands can target games/capabilities and validate config before network or DB access.
  - unsupported selections fail clearly.

- [ ] **[DP-CON-009] Extend runtime validation and storage adapters**
  - Sequence: 109. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-008.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Schema validation rejects malformed candidates and imports through canonical game contracts rather than unknown arrays.

- [ ] **[DP-CON-010] GATE prove additive import isolation**
  - Sequence: 110. Priority: p1.
  - After: AR-PAR-010, AR-LNT-010, DP-CON-009.
  - Master and individual files: [01 - Ingestion contracts and source capabilities](02-data-parser-expansion.md#files-dp-con).
  - Fixture and disposable-DB runs show idempotence, no personal writes, preservation of unrelated fields and safe rollback manifests for each capability.

- [ ] **[AR-EVT-001] Map event definitions occurrences and story references**
  - Sequence: 111. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - A single identity map explains dashboard, calendar and story placements without creating duplicate completion records.

- [ ] **[AR-EVT-002] Centralize date precision and server-day semantics**
  - Sequence: 112. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-001.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Distinguish availability timestamps, labeled calendar dates, server reset clocks and personal assigned dates.
  - Document current 23:59 date-only display behavior.
  - Test DST, server offsets and inclusive boundaries.
  - Renaming EventSchedule must preserve serialized metadata.
  - Test biweekly anchors, reset boundaries and schedule audits against parser output.

- [ ] **[AR-EVT-003] Unify event classification and source normalization**
  - Sequence: 113. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-002.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Choose one canonical enum authority for stable classifications.
  - Map per-game and per-source labels without guessing unknown subtypes.
  - Keep recurrence and deletion policy independent.
  - Preserve ZZZ aliases and distinct event occurrences.

- [ ] **[AR-EVT-004] Make balanced scheduling a shared pure service**
  - Sequence: 114. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-003.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Dashboard and calendar use the same persisted assignments, explicit rebalance operation, manual pins and weekday preference semantics.
  - Check seven-day lead times against short windows, daily limits and manual assignments.

- [ ] **[AR-EVT-005] Stabilize completion updates and conflict recovery**
  - Sequence: 115. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-004.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Checking one item preserves other rows, schedule assignments and component identity.
  - concurrent account writes recover without retry loops.

- [ ] **[AR-EVT-006] Normalize filter and calendar preference persistence**
  - Sequence: 116. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-005.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Game scope, categories, date range, status, balance settings and schema-versioned localStorage restore consistently.

- [ ] **[AR-EVT-007] Separate event view models from account write models**
  - Sequence: 117. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-006.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Calendar/list/dashboard projections do not accidentally persist computed progress, presentation flags or sorting state.
  - Verify game artwork fallbacks, subtype icons, countdown alignment and display toggles in both themes.

- [ ] **[AR-EVT-008] Harden event reconciliation migrations**
  - Sequence: 118. Priority: p1.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-007.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Completed event migration commands are retired.
  - Preserve backups, canonical IDs and read-only guest-progress aliases.
  - Test current-cycle rollover and retain non-repeating definitions.
  - do not recreate pruning of one-time events.

- [ ] **[AR-EVT-009] Consolidate event tests and browser scenarios**
  - Sequence: 119. Priority: p2.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-008.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - Shared fixtures cover active/upcoming/expired, partial objectives, recurring resets, timezone edges and stable navigation.

- [ ] **[AR-EVT-010] GATE review every events-management file**
  - Sequence: 120. Priority: p1.
  - After: AR-PAR-010, AR-LNT-010, AR-EVT-009.
  - Master and individual files: [06 - Events Management](01-application-refactoring.md#files-ar-evt).
  - All assigned shared/backend/frontend event files have owners and evidence.
  - current regression suites and calendar browser checks pass.

- [ ] **[GL-NAS-001] Inspect the existing NAS MongoDB deployment**
  - Sequence: 121. Priority: p2.
  - After: GL-REL-010, AR-LNT-010.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Record the running MongoDB container and version.
  - Record DSM, Container Manager, published ports and persistent volumes.
  - Preserve the existing database.
  - Verify backup and recovery separately.

- [ ] **[GL-NAS-002] Package a production app and API runtime**
  - Sequence: 122. Priority: p2.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-001.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - A same-origin Angular/API image has configurable listen host/port, static serving, health/readiness checks and graceful shutdown.
  - developer npm start is not the production command.

- [ ] **[GL-NAS-003] Move uploads outside the source checkout**
  - Sequence: 123. Priority: p2.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-002.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Durable media storage preserves existing public URLs and metadata with permissions, backup/restore and upgrade-safe mounts.

- [ ] **[GL-NAS-004] Define a reproducible private container stack**
  - Sequence: 124. Priority: p2.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-003.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Versioned Compose/Container Manager project separates app, DB, parser, secrets, health checks and durable volumes.
  - bridge networking and explicit bindings are documented.

- [ ] **[GL-NAS-005] Protect NAS and MongoDB network access**
  - Sequence: 125. Priority: p1.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-004.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Keep NAS LAN/VPN-only, DB off public internet, use scoped DB accounts, private HTTPS where configured and tested local Auth0 origins/callback/logout URLs.

- [ ] **[GL-NAS-006] Verify existing NAS data and prepare app connectivity**
  - Sequence: 126. Priority: p1.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-005.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Back up the existing NAS database and media.
  - Verify record counts, indexes and scoped credentials.
  - Test application connectivity.
  - Plan an additional import only if required data is missing.
  - Do not recreate a completed database deployment.

- [ ] **[GL-NAS-007] Implement simple pull-based deployment and rollback**
  - Sequence: 127. Priority: p1.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-006.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - NAS pulls only an approved release digest/manifest with health checks, backup-before-migration and a one-command previous-release rollback.

- [ ] **[GL-NAS-008] Rehearse updates without a staging environment**
  - Sequence: 128. Priority: p2.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-007.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Disposable CI and temporary restore containers verify migrations.
  - production maintenance windows and restore steps replace an assumed second permanent environment.

- [ ] **[GL-NAS-009] Document NAS patching backups and resource limits**
  - Sequence: 129. Priority: p1.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-008.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - OS/container updates, logs, disk alerts, UPS/restart behavior and off-NAS recovery copies have owners and a tested schedule.

- [ ] **[GL-NAS-010] GATE operate one stable private NAS deployment**
  - Sequence: 130. Priority: p1.
  - After: GL-REL-010, AR-LNT-010, GL-NAS-009.
  - Master and individual files: [05 - Private NAS deployment and controlled data](03-go-live.md#files-gl-nas).
  - Local/VPN clients can authenticate, edit, upload and restore data.
  - no router forwarding or public NAS endpoint is required.

- [ ] **[AR-GAM-001] Consolidate game registry and configuration adapters**
  - Sequence: 131. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Game creation/update/read paths use the canonical contracts while retaining stable gameId and old document compatibility.

- [ ] **[AR-GAM-002] Audit editor-only publication configuration**
  - Sequence: 132. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-001.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Editors control game/feature visibility.
  - shared data remains public as intended and route visibility is not mistaken for data confidentiality.

- [ ] **[AR-GAM-003] Separate personal library state from shared game state**
  - Sequence: 133. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-002.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Pins, favorites, collections, recently visited and last progression position update only their owning account records.

- [ ] **[AR-GAM-004] Unify feature-aware navigation and route guards**
  - Sequence: 134. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-003.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Enabled visible features consistently determine sidebar links, library shortcuts, dashboard sections and unsupported-route behavior.

- [ ] **[AR-GAM-005] Remove duplicate game metadata projections**
  - Sequence: 135. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-004.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Names, genres, icon, banner and highlight colors resolve from one registry through explicit read models.

- [ ] **[AR-GAM-006] Refactor game editor validation and upload save boundaries**
  - Sequence: 136. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-005.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Create/edit, deferred media, fixed-height tabs and retry/cancel behavior remain consistent and tested.

- [ ] **[AR-GAM-007] Serialize personal library saves across tabs**
  - Sequence: 137. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-006.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Visits and preferences merge by intent and revision.
  - repeated 409 writes and stale full-snapshot overwrites are prevented.

- [ ] **[AR-GAM-008] Audit game lifecycle reference preservation**
  - Sequence: 138. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-007.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Removing or disabling a game/feature has documented reversible behavior for catalogs, images, favorites and personal progress.

- [ ] **[AR-GAM-009] Align game collection list search and sorting models**
  - Sequence: 139. Priority: p2.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-008.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Shared selectors, alpha ordering, accessible keyboard switching and bounded recent lists use one tested navigation contract.

- [ ] **[AR-GAM-010] GATE review every game-management consumer**
  - Sequence: 140. Priority: p1.
  - After: AR-EVT-010, AR-LNT-010, AR-GAM-009.
  - Master and individual files: [07 - Games Management](01-application-refactoring.md#files-ar-gam).
  - Assigned game registry, navigation, manager, library and persistence files have passing account-isolation and feature-visibility evidence.

- [ ] **[AR-ST1-001] Map canonical content and story placement identities**
  - Sequence: 141. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Shared characters/events, quest records and chronological placements have separate stable IDs and explicit links.
  - Validate parentRowId within one group.
  - Reject missing parents, nested grandchildren and grids below child quests.

- [ ] **[AR-ST1-002] Consolidate template-to-domain adapters**
  - Sequence: 142. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-001.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Main, character, world, patch, lore, event, endgame and divider templates project shared contracts without duplicating editable records.

- [ ] **[AR-ST1-003] Centralize completion totals and eligibility**
  - Sequence: 143. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-002.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Manual headers, automatic headers, routes, alternatives, optional and untracked rows calculate consistently without double counting.
  - Count child quests once.
  - Test grid inclusion settings, route assignment and preserved completion after parent removal.

- [ ] **[AR-ST1-004] Make requirements lookup use canonical references**
  - Sequence: 144. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-003.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Main quest/group headers and individual quests are searchable by title.
  - unresolved IDs preserve readable fallback text.
  - Review chainRequirements and older quest references.
  - Suppress duplicate prerequisites while retaining unique links and notes.

- [ ] **[AR-ST1-005] Specify branching route rules and reversibility**
  - Sequence: 145. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-004.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Header/route metadata, any/all rules, optional objectives and disabling tracking preserve saved history and traditional defaults.

- [ ] **[AR-ST1-006] Isolate template conversion and preserved-content logic**
  - Sequence: 146. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-005.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Switching and undoing templates preserve incompatible fields deliberately.
  - explicit removals stay removed after repeated save/reload.

- [ ] **[AR-ST1-007] Unify character and event reference editing**
  - Sequence: 147. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-006.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Editing a referenced shared record updates the canonical definition while placement order and account completion remain independent.

- [ ] **[AR-ST1-008] Remove obsolete sub-quest and split-note behavior safely**
  - Sequence: 148. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-007.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Legacy fields are inventoried and adapted.
  - removal follows fixtures and backups rather than dropping historical data.

- [ ] **[AR-ST1-009] Validate catalog reference graphs on the server**
  - Sequence: 149. Priority: p2.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-008.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Cross-game links, missing targets and invalid requirement cycles are reported without inventing access conditions.

- [ ] **[AR-ST1-010] GATE close story contract and progression migration**
  - Sequence: 150. Priority: p1.
  - After: AR-GAM-010, AR-LNT-010, AR-ST1-009.
  - Master and individual files: [08 - Story Guides: contracts and progression](01-application-refactoring.md#files-ar-st1).
  - Every assigned shared story/validator/migration file is reviewed and old/new fixture totals, IDs and completion histories agree.

- [ ] **[AR-ST2-001] Split the oversized story editor by responsibility**
  - Sequence: 151. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Overview, Template Details, groups, rows, requirements and route editing have owned components with a single parent draft/save boundary.
  - Test isolated requirement drafts, linked descriptions, keyboard ordering and cancellation.
  - Block parent saves during unfinished edits.

- [ ] **[AR-ST2-002] Share content row and header presentation consistently**
  - Sequence: 152. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-001.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Every template uses the same source identifiers, checkbox, patch badge, subtype, requirements and notes alignment rules.
  - Check the shared quest editor, child quest controls and Checklist Grid menu.
  - Verify parent moves keep children together and deletion retains independent rows.

- [ ] **[AR-ST2-003] Keep shared selector configuration centralized**
  - Sequence: 153. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-002.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Image and dropdown presets replace local variants.
  - pending uploads survive panel switches and failed saves.
  - Verify embedded banner legends, group icon previews, sidebar defaults and reference URL actions.

- [ ] **[AR-ST2-004] Make navigation reflect page order and hash links**
  - Sequence: 154. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-003.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Top-level patch/main quests and ordered secondary content support right-click/new-window links and no empty expand controls.

- [ ] **[AR-ST2-005] Stabilize scroll position and active-section detection**
  - Sequence: 155. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-004.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Viewport-based highlighting and drag/drop centering coexist with collapsed navigation and the compact header.

- [ ] **[AR-ST2-006] Preserve DOM identity during completion saves**
  - Sequence: 156. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-005.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Stable keys and targeted state updates prevent unrelated header/row flicker across templates and routes.

- [ ] **[AR-ST2-007] Consolidate story search and completion filters**
  - Sequence: 157. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-006.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Current-game search, incomplete-only rules, suggestions and keyboard handling preserve the same eligibility model.

- [ ] **[AR-ST2-008] Audit light dark and responsive template styling**
  - Sequence: 158. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-007.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - Header contrast, image credits, text shadows, full-width distinctions and reduced-motion behavior match shared tokens.
  - Review Group Settings switches, expandable requirement rows and nested editors at mobile widths.

- [ ] **[AR-ST2-009] Replace brittle browser selectors with behavior contracts**
  - Sequence: 159. Priority: p2.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-008.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - E2E scenarios use accessible names or stable test hooks.
  - visual assertions target meaningful layout behavior.

- [ ] **[AR-ST2-010] GATE review every story UI and associated style file**
  - Sequence: 160. Priority: p1.
  - After: AR-ST1-010, AR-LNT-010, AR-ST2-009.
  - Master and individual files: [09 - Story Guides: templates and editors](01-application-refactoring.md#files-ar-st2).
  - All assigned template/component/spec/style files pass legacy-save, keyboard, mobile, cancellation and completion regression scenarios.

- [ ] **[DP-MAT-001] Select and record authoritative material sources**
  - Sequence: 161. Priority: p2.
  - After: DP-CON-010, AR-LNT-010.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Each game has reviewed source/licensing/locale coverage and an explicit unsupported status where no reliable source is available.

- [ ] **[DP-MAT-002] Extract material identities and metadata**
  - Sequence: 162. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-001.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Canonical IDs, English names, descriptions, rarity, category, stack rules and source URLs are validated without inventing absent values.

- [ ] **[DP-MAT-003] Extract material artwork and attribution references**
  - Sequence: 163. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-002.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Image URLs/credits link to existing asset infrastructure with a controlled download/cache policy and no personal media writes.

- [ ] **[DP-MAT-004] Extract currency and experience material semantics**
  - Sequence: 164. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-003.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Currencies, EXP items and generic materials are distinguished with exact quantity/unit representations.

- [ ] **[DP-MAT-005] Extract acquisition source mappings**
  - Sequence: 165. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-004.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Many-to-many material/source relationships include locations and URLs.
  - unknown locations remain visible as unknown.

- [ ] **[DP-MAT-006] Extract crafting and conversion recipes**
  - Sequence: 166. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-005.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Inputs, outputs, currency costs, quantities and unlock references use existing material IDs and reject cycles/ambiguous identities.

- [ ] **[DP-MAT-007] Extract availability and reset metadata**
  - Sequence: 167. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-006.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Weekdays, server regions, reset calendars and exceptions retain provenance and do not use machine-local assumptions.

- [ ] **[DP-MAT-008] Stage material additions and updates for review**
  - Sequence: 168. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-007.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Field diffs respect manual category overrides, stable IDs and currently referenced recipes and plans.

- [ ] **[DP-MAT-009] Test material parsing across supported layouts**
  - Sequence: 169. Priority: p2.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-008.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Saved fixtures cover pagination, missing rarity, renamed items, duplicate sources and unsupported schedules.

- [ ] **[DP-MAT-010] GATE import materials without changing inventory counts**
  - Sequence: 170. Priority: p1.
  - After: DP-CON-010, AR-LNT-010, DP-MAT-009.
  - Master and individual files: [02 - Materials data parsing](02-data-parser-expansion.md#files-dp-mat).
  - Repeated disposable imports are no-ops after first application.
  - user quantities, equipment copies and recipe references remain intact.

- [ ] **[AI-INV-001] Verify current inventory workflows against acceptance criteria**
  - Sequence: 171. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Existing search/categories/quantities/import/reset/crafting/editor workflows are retained.
  - evidence identifies concrete gaps before implementing changes.

- [ ] **[AI-INV-002] Connect canonical parsed material definitions**
  - Sequence: 172. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-001.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Imported materials resolve current item IDs/categories/icons and preserve manual overrides, deactivated records and historical quantities.

- [ ] **[AI-INV-003] Enforce personal quantity and shared catalog separation**
  - Sequence: 173. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-002.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Shared changes cannot alter account counts.
  - updates reject foreign-game IDs, invalid stacks and non-integer amounts.

- [ ] **[AI-INV-004] Harden optimistic quantity writes and retry recovery**
  - Sequence: 174. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-003.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Two-tab revisions, rapid edits and failed requests preserve intended values without duplicate writes, layout redraw or silent lost updates.

- [ ] **[AI-INV-005] Harden import preview and reset semantics**
  - Sequence: 175. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-004.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Imports are validated as a whole, omitted items stay untouched, reset is confirmed and equipped owned copies cannot disappear.

- [ ] **[AI-INV-006] Harden recipes and atomic crafting calculations**
  - Sequence: 176. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-005.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Cycles, alternative recipes, currency, unlocks, reservations and stack limits share server-authoritative calculations and idempotent application.

- [ ] **[AI-INV-007] Make requirements provenance and double-counting explicit**
  - Sequence: 177. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-006.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Character/equipment goals and manual plans contribute once per intended source.
  - unknown costs are shown as unknown rather than free.

- [ ] **[AI-INV-008] Complete category rarity and item editor integration**
  - Sequence: 178. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-007.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Shared selectors, deferred images, local drafts and validation use common components without exposing editor actions to normal users.

- [ ] **[AI-INV-009] Test large inventories accessibility and offline recovery**
  - Sequence: 179. Priority: p2.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-008.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Incremental rendering, keyboard quantity edits, disabled/loading states and guest/account persistence meet agreed performance and accessibility limits.

- [ ] **[AI-INV-010] GATE sign off inventory end to end**
  - Sequence: 180. Priority: p1.
  - After: AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-009.
  - Master and individual files: [02 - Inventory management completion and hardening](04-ai-feature-implementation.md#files-ai-inv).
  - Synthetic multi-user browser and API scenarios pass without modifying live quantities.
  - verified gaps and implemented fixes are linked to the release.

- [ ] **[GL-CRON-001] Validate the parser container on the actual NAS**
  - Sequence: 181. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Match supported browser/runtime versions, non-root browser sandbox settings, resource limits and required fonts/libraries with a real source smoke test.

- [ ] **[GL-CRON-002] Validate headed browser requirements honestly**
  - Sequence: 182. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-001.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - If headed mode is required, test Xvfb/display setup and unattended behavior.
  - desktop browser success or Cloudflare access is not assumed to transfer to NAS.

- [ ] **[GL-CRON-003] Create one Monday scheduler for a two-month horizon**
  - Sequence: 183. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-002.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - DSM Task Scheduler or cron runs an explicit timezone, command, environment and working directory.
  - exactly one schedule owns the import.

- [ ] **[GL-CRON-004] Prevent overlapping crawler and deployment runs**
  - Sequence: 184. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-003.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - A durable lock, bounded runtime, retry/backoff and missed-run behavior prevent duplicate imports and abandoned lock files.

- [ ] **[GL-CRON-005] Store secrets reports and browser state safely**
  - Sequence: 185. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-004.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Scoped catalog-only credentials, protected source sessions, bounded snapshots and sanitized logs live outside the image and repository.

- [ ] **[GL-CRON-006] Handle partial source failures and protection pages**
  - Sequence: 186. Priority: p1.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-005.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Distinct statuses, permitted alternate sources and manual follow-up preserve existing data.
  - do not try to bypass source protection.

- [ ] **[GL-CRON-007] Add run health alerts and freshness checks**
  - Sequence: 187. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-006.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Failed/missed/partial runs, unexpectedly empty sources and stale capabilities alert an owner with run IDs and actionable diagnostics.

- [ ] **[GL-CRON-008] Test replay retry and idempotence on NAS**
  - Sequence: 188. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-007.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Repeated fixtures, interrupted writes and reruns preserve identities and personal data.
  - valid partial imports follow the agreed policy.

- [ ] **[GL-CRON-009] Document scheduler maintenance and source review**
  - Sequence: 189. Priority: p2.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-008.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Updating browser versions, expiring sessions, adding sources and disabling a broken capability have a reproducible runbook.

- [ ] **[GL-CRON-010] GATE observe scheduled runs and recovery evidence**
  - Sequence: 190. Priority: p1.
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-009.
  - Master and individual files: [06 - NAS crawler scheduling and operational reports](03-go-live.md#files-gl-cron).
  - Multiple scheduled/manual rehearsals meet coverage and freshness targets, with verified locks, alert delivery and report retention.

- [ ] **[DP-WPN-001] Map per-game weapon systems and terminology**
  - Sequence: 191. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Weapons, light cones, W-Engines and equivalent systems map through configured definitions.
  - non-applicable games are explicit.

- [ ] **[DP-WPN-002] Extract weapon identity rarity and allowed types**
  - Sequence: 192. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-001.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Definitions retain stable IDs, display labels, base metadata, artwork and source provenance without creating owned copies.

- [ ] **[DP-WPN-003] Extract level promotion and enhancement limits**
  - Sequence: 193. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-002.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Game rules and weapon rarity determine valid caps and transitions.
  - unavailable rules are reported as gaps.

- [ ] **[DP-WPN-004] Extract base and scaling stats by level**
  - Sequence: 194. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-003.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Curves/tables use validated units and precision.
  - mixed percentage/flat stats cannot be silently combined.

- [ ] **[DP-WPN-005] Extract passive effects and enhancement descriptions**
  - Sequence: 195. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-004.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Structured known effects retain original text and source links.
  - unsupported formulas remain descriptions.

- [ ] **[DP-WPN-006] Extract upgrade material and currency costs**
  - Sequence: 196. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-005.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Per-transition recipes use canonical material IDs and distinguish missing costs from verified zero-cost transitions.

- [ ] **[DP-WPN-007] Resolve weapon restrictions and character compatibility**
  - Sequence: 197. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-006.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Known type/slot restrictions reference game rules.
  - unverified best-in-slot recommendations are outside parser authority.

- [ ] **[DP-WPN-008] Review weapon diff and editor-override behavior**
  - Sequence: 198. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-007.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Source changes are staged per field and cannot overwrite curated descriptions or personal upgrade goals.

- [ ] **[DP-WPN-009] Test weapon fixture and identity edge cases**
  - Sequence: 199. Priority: p2.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-008.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - Fixtures cover renamed weapons, duplicated variants, regional differences and incomplete progression tables.

- [ ] **[DP-WPN-010] GATE import weapon definitions without personal side effects**
  - Sequence: 200. Priority: p1.
  - After: DP-MAT-010, AR-LNT-010, DP-WPN-009.
  - Master and individual files: [03 - Weapons data parsing](02-data-parser-expansion.md#files-dp-wpn).
  - No owned weapon, assignment, current level or target is created or changed.
  - all recipe references resolve.

- [ ] **[DP-EQP-001] Map equipment families and slot models per game**
  - Sequence: 201. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Relics, artifacts, gear and equivalent systems have configured slots and supported applicability before extraction begins.

- [ ] **[DP-EQP-002] Extract equipment and set identities**
  - Sequence: 202. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-001.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Pieces, sets, names, rarity, artwork and canonical source references remain stable across reruns.

- [ ] **[DP-EQP-003] Extract set bonuses and effect text**
  - Sequence: 203. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-002.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Piece-count thresholds and descriptions are typed without assuming every game shares the same set model.

- [ ] **[DP-EQP-004] Extract permitted main and substat pools**
  - Sequence: 204. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-003.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Slot, rarity, tier and unit restrictions are captured with provenance.
  - randomized personal rolls are never scraped as account data.

- [ ] **[DP-EQP-005] Extract equipment progression rules**
  - Sequence: 205. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-004.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Level/enhancement caps and allowed transitions map to the existing progression contracts.

- [ ] **[DP-EQP-006] Extract upgrade and salvage rules where verified**
  - Sequence: 206. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-005.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Costs and outputs use canonical materials.
  - unsupported salvage systems are flagged rather than approximated.

- [ ] **[DP-EQP-007] Extract equipment acquisition sources**
  - Sequence: 207. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-006.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Set/piece/source links deduplicate materials and preserve source availability semantics.

- [ ] **[DP-EQP-008] Stage conflicting set and stat changes**
  - Sequence: 208. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-007.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Reports identify existing character assignments or plans affected by changed rules without rewriting those assignments.

- [ ] **[DP-EQP-009] Test equipment source variants and missing tables**
  - Sequence: 209. Priority: p2.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-008.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Fixtures distinguish cosmetic variants, pieces, sets, base stats and unknown progression data.

- [ ] **[DP-EQP-010] GATE import shared equipment only**
  - Sequence: 210. Priority: p1.
  - After: DP-WPN-010, AR-LNT-010, DP-EQP-009.
  - Master and individual files: [04 - Equipment data parsing](02-data-parser-expansion.md#files-dp-eqp).
  - Imports preserve every personal EquipmentInstance ID, rolled stat, assignment and current/target progression value.

- [ ] **[AI-EQP-001] Define the no-new-UI equipment delivery boundary**
  - Sequence: 211. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - Work changes contracts, services, endpoints, migrations and tests.
  - existing equipment UI behavior remains supported through adapters.

- [ ] **[AI-EQP-002] Unify weapon and equipment shared definition lookups**
  - Sequence: 212. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-001.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - Parsed definitions resolve canonical type, set, stat and progression rule references without conflating owned copies.

- [ ] **[AI-EQP-003] Validate multiple owned copies and stable instance IDs**
  - Sequence: 213. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-002.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - Same-definition duplicates can differ in level/stats/targets.
  - all instance IDs remain account-local and stable.

- [ ] **[AI-EQP-004] Enforce valid character slot assignments atomically**
  - Sequence: 214. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-003.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - One copy cannot be assigned incompatibly or to multiple characters.
  - server checks current game rules and ownership.

- [ ] **[AI-EQP-005] Track current and target progression independently**
  - Sequence: 215. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-004.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - Setting targets does not spend inventory or change current state.
  - invalid transitions/caps are rejected per game.

- [ ] **[AI-EQP-006] Compute upgrade costs from verified canonical recipes**
  - Sequence: 216. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-005.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - Equipped and unequipped goals aggregate once by copy ID.
  - missing costs produce explicit diagnostics.

- [ ] **[AI-EQP-007] Add idempotent upgrade application and concurrency checks**
  - Sequence: 217. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-006.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - Explicit confirmed upgrades revalidate costs, ownership and revision and cannot double-spend or partially assign state.

- [ ] **[AI-EQP-008] Migrate legacy equipment names without data loss**
  - Sequence: 218. Priority: p2.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-007.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - A reversible mapping keeps unresolved names and old builds visible rather than fabricating matching owned copies.

- [ ] **[AI-EQP-009] Test account isolation transfer unequip and deletion constraints**
  - Sequence: 219. Priority: p1.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-008.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - API/domain fixtures cover two users, two copies, stale revisions, wrong-game IDs and referenced instance deletion.

- [ ] **[AI-EQP-010] GATE publish the tracking service contract**
  - Sequence: 220. Priority: p1.
  - After: AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-009.
  - Master and individual files: [03 - Weapons and equipment tracking: domain/API only](04-ai-feature-implementation.md#files-ai-eqp).
  - API examples, migration evidence and tests are complete.
  - no new weapon/equipment screen is required for acceptance.

- [ ] **[DP-CHR-001] Map shared character IDs to existing story references**
  - Sequence: 221. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - An alias/identity report resolves current story/catalog characters before new source candidates are admitted.

- [ ] **[DP-CHR-002] Extract character name rarity and classification**
  - Sequence: 222. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-001.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Weapon/damage types, roles and affiliations use configured game-rule vocabularies with unresolved-value diagnostics.

- [ ] **[DP-CHR-003] Extract character release version and date precision**
  - Sequence: 223. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-002.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Introduced patch, actual date and unknown dates remain separate and retain region/source meaning.

- [ ] **[DP-CHR-004] Extract icon splash art and banner references**
  - Sequence: 224. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-003.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - The three artwork roles reuse shared character fields and preserve editor-selected images and attribution.

- [ ] **[DP-CHR-005] Extract skills and passive descriptions**
  - Sequence: 225. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-004.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Stable skill IDs, names, unlock conditions and level caps remain independent of personal skill levels.

- [ ] **[DP-CHR-006] Extract progression profiles and game-rule links**
  - Sequence: 226. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-005.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Per-character exceptions reference shared profiles rather than copying universal limits into every character.

- [ ] **[DP-CHR-007] Extract character upgrade costs and unlock requirements**
  - Sequence: 227. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-006.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Recipes use material IDs and valid transition keys.
  - missing costs remain visible warnings.

- [ ] **[DP-CHR-008] Preserve resources and manually curated guide links**
  - Sequence: 228. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-007.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Parser imports enrich source-owned fields while retaining existing lore/media/community links and descriptions.

- [ ] **[DP-CHR-009] Test character variants aliases and incomplete pages**
  - Sequence: 229. Priority: p2.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-008.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Fixtures cover protagonists, alternate forms, unreleased characters, duplicate names and missing artwork.

- [ ] **[DP-CHR-010] GATE unify parsed characters across consumers**
  - Sequence: 230. Priority: p1.
  - After: DP-EQP-010, AR-LNT-010, DP-CHR-009.
  - Master and individual files: [05 - Character data parsing](02-data-parser-expansion.md#files-dp-chr).
  - Catalog, planner and story references resolve the same shared definition.
  - ownership, equipment and user targets are unchanged.

- [ ] **[AI-CHR-001] Verify the existing shared catalog and collection baseline**
  - Sequence: 231. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Catalog ownership, details, shared editor, rules, images and personal progression have an acceptance matrix with observed gaps.

- [ ] **[AI-CHR-002] Connect parsed shared characters without duplicate story records**
  - Sequence: 232. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-001.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Existing characterId references resolve one definition across story, catalog and planner while retaining curated resources.

- [ ] **[AI-CHR-003] Complete per-game attribute and progression validation**
  - Sequence: 233. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-002.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Configured rarities, types, roles, caps, skills and exception profiles determine valid values in client and server.

- [ ] **[AI-CHR-004] Harden collection add remove favorite and target semantics**
  - Sequence: 234. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-003.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Removing ownership retains or removes personal builds according to an explicit reversible policy and never deletes shared definitions.

- [ ] **[AI-CHR-005] Integrate domain equipment tracking into existing build state**
  - Sequence: 235. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-004.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Current slots and target goals reference stable owned copies.
  - no second name-only equipment authority is introduced.

- [ ] **[AI-CHR-006] Keep shared editing and personal build saves separate**
  - Sequence: 236. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-005.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Editor-only definition changes do not overwrite account state.
  - personal updates cannot mutate shared skills/artwork/rules.

- [ ] **[AI-CHR-007] Unify material cost and missing-data feedback**
  - Sequence: 237. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-006.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Character upgrade views use inventory/farming calculators and distinguish complete, partial-known and unavailable costs.

- [ ] **[AI-CHR-008] Harden details dialog accessibility drafts and performance**
  - Sequence: 238. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-007.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Tab navigation, image fallbacks, close/discard, failure retry and large catalogs preserve drafts without unnecessary redraw.

- [ ] **[AI-CHR-009] Test existing saves rule changes and cross-account behavior**
  - Sequence: 239. Priority: p2.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-008.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Fixtures cover old profiles, changed game rules, alternate forms and independent two-user ownership/builds.

- [ ] **[AI-CHR-010] GATE accept character workflows on supported games**
  - Sequence: 240. Priority: p1.
  - After: AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-009.
  - Master and individual files: [04 - Character management completion](04-ai-feature-implementation.md#files-ai-chr).
  - Synthetic browser/API acceptance and source coverage evidence establish which games/progression systems are actually ready.

- [ ] **[DP-EVD-001] Inventory event details required by current consumers**
  - Sequence: 241. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - The matrix lists calendar/story/dashboard fields, known source coverage and deliberately unsupported reward/objective systems.

- [ ] **[DP-EVD-002] Extract event summaries artwork and source references**
  - Sequence: 242. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-001.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Details enrich a shared event definition rather than generating duplicate story/calendar records.

- [ ] **[DP-EVD-003] Extract objectives stages and progression units**
  - Sequence: 243. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-002.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Reuse standard content groups and rows for event objectives.
  - Preserve row, header and route identities across reordered source lists.
  - Keep shared objectives separate from personal completion.
  - Test partial and optional objectives.

- [ ] **[DP-EVD-004] Extract access requirements and related quests**
  - Sequence: 244. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-003.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Searchable canonical references are resolved when possible.
  - plain-text conditions remain valid and uncertainty is explicit.

- [ ] **[DP-EVD-005] Extract rewards and participation metadata where supported**
  - Sequence: 245. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-004.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Reward quantities, eligibility and units are validated independently of owned inventory or claimed status.

- [ ] **[DP-EVD-006] Separate announced unknown and withdrawn dates**
  - Sequence: 246. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-005.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Unpublished dates are not invented.
  - missing rows are reported and do not erase existing events.

- [ ] **[DP-EVD-007] Audit summoning banners and permanent modes per game**
  - Sequence: 247. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-006.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Dedicated coverage distinguishes banners, shops, battle passes, recurring endgame cycles and one-off limited events.

- [ ] **[DP-EVD-008] Fix documented dynamic-source layout gaps with fixtures**
  - Sequence: 248. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-007.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - Revalidate Endfield/Genshin/HSR/Wuwa/ZZZ and other configured adapters against fresh evidence rather than assuming November 21 findings still apply.

- [ ] **[DP-EVD-009] Test deduplication of file links titles and repeated cycles**
  - Sequence: 249. Priority: p2.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-008.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - ZZZ File: candidates, Final Callback aliases and Theater overlap produce one canonical definition per actual occurrence.

- [ ] **[DP-EVD-010] GATE validate two-month recurrence and dynamic coverage**
  - Sequence: 250. Priority: p1.
  - After: DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-009.
  - Master and individual files: [06 - Detailed events and recurring activities](02-data-parser-expansion.md#files-dp-evd).
  - A fixed-clock expectation report proves configured coverage per game and lists every skipped/unsupported dynamic source separately.

- [ ] **[AI-TEAM-001] Verify existing team state editor and persistence**
  - Sequence: 251. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Current team features are documented and gaps distinguish missing rules from missing UI or API support.

- [ ] **[AI-TEAM-002] Define game-specific team composition rules**
  - Sequence: 252. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-001.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Slot counts, required/support roles and duplicate allowances reference configured game rules, not a universal hard-coded team size.

- [ ] **[AI-TEAM-003] Use canonical character references and owned status**
  - Sequence: 253. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-002.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Team members resolve shared definitions and the current user's collection.
  - optional borrowed/support characters are explicit when supported.

- [ ] **[AI-TEAM-004] Keep team plans independent of character ownership mutations**
  - Sequence: 254. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-003.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Adding/removing a member cannot silently add ownership, spend items or change character current progression.

- [ ] **[AI-TEAM-005] Define build and equipment reference semantics**
  - Sequence: 255. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-004.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Teams reference live builds or explicit snapshots by policy.
  - incompatible or removed equipment produces a visible unresolved state.

- [ ] **[AI-TEAM-006] Add team validation with actionable diagnostics**
  - Sequence: 256. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-005.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Missing members, wrong-game references, rule violations and stale builds are reported without fabricated optimization advice.

- [ ] **[AI-TEAM-007] Harden rename reorder duplicate and deletion behavior**
  - Sequence: 257. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-006.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Local drafts, stable IDs and account revisions preserve membership and ordering through retries and concurrent edits.

- [ ] **[AI-TEAM-008] Integrate team goals with planner requirements carefully**
  - Sequence: 258. Priority: p2.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-007.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Combined material needs deduplicate the same character/build/copy and retain contribution provenance.

- [ ] **[AI-TEAM-009] Test account isolation rule changes and unsupported systems**
  - Sequence: 259. Priority: p1.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-008.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Multi-user API/domain/browser cases cover invalid composition, missing definitions and backwards-compatible existing teams.

- [ ] **[AI-TEAM-010] GATE accept configurable team workflows**
  - Sequence: 260. Priority: p1.
  - After: AI-CHR-010, AR-LNT-010, AI-TEAM-009.
  - Master and individual files: [05 - Team management completion](04-ai-feature-implementation.md#files-ai-team).
  - Supported games, borrowed-character limits and deferred strategy recommendations are documented with passing acceptance evidence.

- [ ] **[DP-DEL-001] Define content snapshot and delta identity**
  - Sequence: 261. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Inventory the existing discovery registry, managed source registries and review collections.
  - Separate captures, comparisons and approved deltas.
  - Record source scope, extraction version and identity rules without personal data.
  - Historical scan counts are dated evidence.
  - Verify excluded Administrative District links stay out of the review queue after rescans.

- [ ] **[DP-DEL-002] Generate field-level additions updates and unchanged sets**
  - Sequence: 262. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-001.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Build true field-level deltas beyond the existing missing-URL comparisons.
  - Preserve wiki zone fragments and distinct Findings fragments where configured.
  - Compare Game8 mission and chapter URLs without profile/navigation links.
  - Do not infer cross-wiki equivalence from titles.

- [ ] **[DP-DEL-003] Represent missing source records as retirement candidates**
  - Sequence: 263. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-002.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Never clear catalog content because a source is absent, blocked or partially paginated.
  - Keep YouTube Videos-only exclusions and ignored-video decisions.
  - Scan patch-gated collectibles only after confirmed releases.
  - Retain unmapped and unlinked evidence for review.

- [ ] **[DP-DEL-004] Provide a review and apply workflow**
  - Sequence: 264. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-003.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Extend the existing editor-only global Content Review screen.
  - Add explicit game assignment, ignore, restore and approve actions.
  - Persist decisions across weekly rescans.
  - Require checksum and base-revision validation before imports.
  - A source promotion is not a catalog import.

- [ ] **[DP-DEL-005] Preserve editor overrides and merge conflicts**
  - Sequence: 265. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-004.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Locked/manual fields survive.
  - competing source/editor updates create reviewable conflicts instead of last-writer-wins overwrites.

- [ ] **[DP-DEL-006] Link patch changes to affected content and plans**
  - Sequence: 266. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-005.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Impact reports enumerate shared references and derived calculations while preserving user quantities and completion.

- [ ] **[DP-DEL-007] Store bounded delta history and rollback metadata**
  - Sequence: 267. Priority: p1.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-006.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Applied run IDs, old/new values and schema versions support audited recovery with explicit retention limits.

- [ ] **[DP-DEL-008] Add atomic or resumable import batches**
  - Sequence: 268. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-007.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Preserve channel-specific incremental and full-history checkpoints.
  - Bound history jobs and retain completed captures for recovery.
  - Test interruption before save, partial imports and retry idempotence.
  - Promote raw sources only after saved comparisons are verified.

- [ ] **[DP-DEL-009] Test identical stale conflicting and interrupted deltas**
  - Sequence: 269. Priority: p2.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-008.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - Fixtures and disposable DB checks prove no-op reruns, revision failures and safe recovery without duplicate records.

- [ ] **[DP-DEL-010] GATE export a shared-data-only release package**
  - Sequence: 270. Priority: p1.
  - After: DP-EVD-010, AR-LNT-010, DP-DEL-009.
  - Master and individual files: [07 - Content deltas and safe publication](02-data-parser-expansion.md#files-dp-del).
  - A manifest, schema version, record counts and asset checksums can be consumed by NAS-to-remote publication without account collections.

- [ ] **[GL-SYNC-001] Define publishable shared data and account exclusions**
  - Sequence: 271. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - An explicit allowlist includes canonical game catalogs/rules and referenced media.
  - auth, users, progress, personal libraries/builds and secret/local settings are excluded.

- [ ] **[GL-SYNC-002] Choose the authoritative writer for each shared field**
  - Sequence: 272. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-001.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - NAS editor/parser ownership and remote edits have a conflict policy.
  - avoid an undefined bidirectional full-DB synchronization design.

- [ ] **[GL-SYNC-003] Choose and provision a compatible remote database**
  - Sequence: 273. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-002.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Compare managed versus self-managed options against backup, region, TLS, version compatibility and cost.
  - get approval before spending or uploading real data.

- [ ] **[GL-SYNC-004] Create scoped publisher and application credentials**
  - Sequence: 274. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-003.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Publisher writes only approved shared collections.
  - runtime accounts have appropriate limits.
  - TLS and source network controls are verified.

- [ ] **[GL-SYNC-005] Export versioned shared-data packages with checksums**
  - Sequence: 275. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-004.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - A dry-run release manifest includes schema version, canonical IDs, counts, field diffs and all referenced asset hashes.

- [ ] **[GL-SYNC-006] Publish assets before activating referencing records**
  - Sequence: 276. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-005.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Remote media upload verifies checksums/URLs and attribution.
  - failed copies cannot leave a supposedly complete catalog release.

- [ ] **[GL-SYNC-007] Apply idempotent revision-checked shared releases**
  - Sequence: 277. Priority: p2.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-006.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Validate package/base revision, stage/apply safely, record run IDs and reject stale or incompatible releases without touching account data.

- [ ] **[GL-SYNC-008] Rehearse failed publication and shared-data rollback**
  - Sequence: 278. Priority: p1.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-007.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Partial imports, stale manifests and media failures recover to a consistent shared release while remote account writes continue to survive.

- [ ] **[GL-SYNC-009] Test remote account isolation during catalog refresh**
  - Sequence: 279. Priority: p1.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-008.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Two synthetic remote users retain inventory, character copies, teams, event completion and story position through repeated publication.

- [ ] **[GL-SYNC-010] GATE prove selective NAS-to-remote promotion**
  - Sequence: 280. Priority: p1.
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-009.
  - Master and individual files: [07 - Shared catalog publication from NAS to remote DB](03-go-live.md#files-gl-sync).
  - Signed-off manifest, audit report and restore evidence show only allowed shared records/assets moved.
  - no whole local DB replacement is used for routine publishing.

- [ ] **[AI-GAP-001] Verify existing farming sources plans and recipes**
  - Sequence: 281. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Current calculators, schedule/server selection, manual plans and character goals are compared with docs.
  - stale statements about equipment support are corrected.

- [ ] **[AI-GAP-002] Connect parsed acquisition and cost definitions**
  - Sequence: 282. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-001.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Source/material mappings and transition recipes use canonical IDs and respect manual overrides and unknown values.

- [ ] **[AI-GAP-003] Unify plan contribution and inventory subtraction rules**
  - Sequence: 283. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-002.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Shared calculators count each intended character/equipment/team/manual goal once with traceable quantities and explicit aggregation modes.

- [ ] **[AI-GAP-004] Respect server calendars and limited source availability**
  - Sequence: 284. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-003.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Weekdays, reset times, regional differences and unknown schedules determine eligibility without machine-timezone assumptions.

- [ ] **[AI-GAP-005] Add feasible source selection and resource-budget constraints**
  - Sequence: 285. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-004.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - A proposed plan respects verified stamina, entry limits and currencies where configured.
  - missing rates prevent unsupported precision claims.

- [ ] **[AI-GAP-006] Separate suggestions from confirmed actions**
  - Sequence: 286. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-005.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Planning never spends inventory, marks tasks complete or changes targets without an explicit action.
  - rescheduling preserves manual assignments.

- [ ] **[AI-GAP-007] Make source gaps stale data and impossible goals actionable**
  - Sequence: 287. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-006.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Missing costs, inaccessible sources, conflicts and outdated definitions have visible reasons and links to editor/parser follow-up.

- [ ] **[AI-GAP-008] Validate end-to-end feature interactions**
  - Sequence: 288. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-007.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Inventory, weapon/equipment services, characters, teams and farming share consistent IDs, requirements and account ownership under concurrent updates.

- [ ] **[AI-GAP-009] Record the remaining prioritized product backlog**
  - Sequence: 289. Priority: p2.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-008.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Rank feedback, accessibility, performance, data freshness, imports/exports and optional recommendation features by impact, effort and prerequisites.

- [ ] **[AI-GAP-010] GATE approve an evidence-backed feature release**
  - Sequence: 290. Priority: p1.
  - After: AI-TEAM-010, DP-DEL-010, AR-LNT-010, AI-GAP-009.
  - Master and individual files: [06 - Farming planner, gaps and release readiness](04-ai-feature-implementation.md#files-ai-gap).
  - Contract/migration tests, synthetic browser acceptance and manual review pass.
  - supported capabilities and deferred gaps are stated accurately for go-live.

- [ ] **[AR-OTH-001] Refactor authentication and transport ownership**
  - Sequence: 291. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Auth0 recovery, token handling, HTTP errors, request cancellation and retry policy have one explicit owner with no authentication bypass.

- [ ] **[AR-OTH-002] Split workspace state into domain facades**
  - Sequence: 292. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-001.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Shared catalog data, personal progress and UI preferences use typed boundaries and avoid full-layout replacement on small writes.

- [ ] **[AR-OTH-003] Refactor global and game dashboards into read models**
  - Sequence: 293. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-002.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Continue Playing uses progression timestamps.
  - task completion preserves stable cards and common scheduling assignments.

- [ ] **[AR-OTH-004] Refactor inventory and equipment adapters**
  - Sequence: 294. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-003.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Existing quantities, owned copies, recipes and assignment APIs consume canonical contracts without redesigning their working UI.

- [ ] **[AR-OTH-005] Refactor character collection and rules adapters**
  - Sequence: 295. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-004.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Shared definitions, personal progression, game rules and image references are separated and tested through current dialogs.

- [ ] **[AR-OTH-006] Refactor team and planner state adapters**
  - Sequence: 296. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-005.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Membership, owned assignments and goals remain account-specific.
  - derived plan totals are not saved as shared content.

- [ ] **[AR-OTH-007] Refactor farming source and cost calculations**
  - Sequence: 297. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-006.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Sources, availability, transition costs and missing-data diagnostics share pure helpers with inventory and characters.

- [ ] **[AR-OTH-008] Audit every remaining Angular component and utility**
  - Sequence: 298. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-007.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - All assigned app/core/layout/shared/feature files receive a retain/refactor/remove decision including pipes, directives, assets hooks, specs and styles.

- [ ] **[AR-OTH-009] Consolidate application accessibility and design primitives**
  - Sequence: 299. Priority: p2.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-008.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - Shared dropdowns, checkboxes, dialogs, loading states, focus and keyboard interactions replace remaining divergent controls.

- [ ] **[AR-OTH-010] GATE close remaining runtime and UI refactoring**
  - Sequence: 300. Priority: p1.
  - After: AR-ST2-010, AR-LNT-010, AR-OTH-009.
  - Master and individual files: [10 - Remaining runtime and UI](01-application-refactoring.md#files-ar-oth).
  - All assigned common/runtime/frontend files pass isolated domain tests, application build and representative browser regressions.

- [ ] **[DP-EXT-001] Validate the Endfield capability rollout**
  - Sequence: 301. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Each declared capability has current fixtures, live/blocked evidence, dry-run deltas and a preservation check.
  - no unsupported fields are silently filled.

- [ ] **[DP-EXT-002] Validate the Genshin capability rollout**
  - Sequence: 302. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-001.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Materials, weapons, artifacts, characters, banners, events and resets have explicit per-source coverage and region/version semantics.

- [ ] **[DP-EXT-003] Validate the Star Rail capability rollout**
  - Sequence: 303. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-002.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Light cones, relics, characters, progression and recurring endgame schedules are validated separately from broad version windows.

- [ ] **[DP-EXT-004] Validate the Wuthering Waves capability rollout**
  - Sequence: 304. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-003.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Weapons, echoes/equivalent equipment, characters and dynamic event/reset layouts have supported/partial status and test evidence.

- [ ] **[DP-EXT-005] Validate the ZZZ capability rollout**
  - Sequence: 305. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-004.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - W-Engines, equipment, agents, banners and cleaned event identities have independent acceptance evidence.

- [ ] **[DP-EXT-006] Validate FGO GF2 and NTE applicability**
  - Sequence: 306. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-005.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Each game's app/content version meaning, region, weapon/equipment applicability and unsupported source areas are documented.
  - Final Fantasy XIV remains excluded unless explicitly scoped later.

- [ ] **[DP-EXT-007] Propose acquisition and upgrade-economy extensions**
  - Sequence: 307. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-006.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Rank EXP tables, currency conversions, verified drop ranges and shop limits by benefit/source reliability.
  - no drop-rate optimizer ships without verified data.

- [ ] **[DP-EXT-008] Propose quest achievement and localization deltas**
  - Sequence: 308. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-007.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Define an opt-in backlog for quest graphs, achievements, translations and relationship extraction with source permission and identity prerequisites.

- [ ] **[DP-EXT-009] Propose source-health and freshness automation**
  - Sequence: 309. Priority: p2.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-008.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Plan stale-data badges, layout-change detection, conditional fetching, approved API preference and per-capability coverage reports.

- [ ] **[DP-EXT-010] GATE schedule a bounded weekly parser release**
  - Sequence: 310. Priority: p1.
  - After: DP-DEL-010, AR-LNT-010, DP-EXT-009.
  - Master and individual files: [08 - Per-game rollout and proposed next capabilities](02-data-parser-expansion.md#files-dp-ext).
  - Monday runs use a two-month horizon, a single scheduler, timeouts, reports and alerting.
  - blocked sources require permitted alternatives or manual review rather than protection bypass.

- [ ] **[AR-OPS-001] Audit tooling aliases lint and test runner configuration**
  - Sequence: 311. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - Every maintained configuration/tooling file has an owner.
  - build/type/lint/test tasks use consistent project boundaries and direct dependencies.

- [ ] **[AR-OPS-002] Audit root project and editor configuration**
  - Sequence: 312. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-001.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - Package scripts, lockfile, Node/npm declarations, Angular configs, tsconfigs, editor settings and ignores have a retain/refactor/remove decision.

- [ ] **[AR-OPS-003] Reconcile all documentation with implemented behavior**
  - Sequence: 313. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-002.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - Each documentation/changelog file is current, superseded with a link, or retained as dated evidence.
  - completed work is not rewritten as future work.

- [ ] **[AR-OPS-004] Audit environment contract without exposing secrets**
  - Sequence: 314. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-003.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - Every .env.example key has a consumer/default/scope entry.
  - live .env contents remain private and are never copied into plans or exports.

- [ ] **[AR-OPS-005] Audit database binaries backups and migrations**
  - Sequence: 315. Priority: p1.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-004.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - Binary/data/backup paths are accounted for as operational assets.
  - retention and recovery are reviewed without modifying live data during cleanup.

- [ ] **[AR-OPS-006] Audit every image asset and sidecar**
  - Sequence: 316. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-005.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - Local assets, metadata, DB-owned references, licenses and orphan candidates are reconciled.
  - absence from code alone never authorizes deletion.

- [ ] **[AR-OPS-007] Audit VCS metadata and branch housekeeping**
  - Sequence: 317. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-006.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - .git internals are inventory-only managed artifacts.
  - review hooks/attributes/branch policy without hand-editing objects, refs or logs.

- [ ] **[AR-OPS-008] Audit ignored generated output and local caches**
  - Sequence: 318. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-007.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - dist, coverage, tmp and .angular files have lifecycle/retention rules.
  - generated artifacts are accounted for rather than refactored as source code.

- [ ] **[AR-OPS-009] Resolve unassigned files and record refactoring debt**
  - Sequence: 319. Priority: p2.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-008.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - The complete file inventory has zero unassigned rows.
  - new or changed maintained files under completed scopes create explicit follow-up work.

- [ ] **[AR-OPS-010] GATE rebuild the whole application from a clean checkout**
  - Sequence: 320. Priority: p1.
  - After: AR-OTH-010, AR-LNT-010, AR-OPS-009.
  - Master and individual files: [11 - Remaining files, tooling and operations](01-application-refactoring.md#files-ar-ops).
  - npm ci, lint, full tests, production build and disposable browser integration pass.
  - all file coverage owners and type checklist updates are recorded.

- [ ] **[GL-PUB-001] Compare self-hosting with managed external deployment**
  - Sequence: 321. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Record cost, uptime, patching, bandwidth, TLS, backups and ops burden.
  - keep public hosting separate from the private NAS plan and choose an owner-approved option.

- [ ] **[GL-PUB-002] Configure public origins DNS TLS and production authentication**
  - Sequence: 322. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-001.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Validate real provider callback/logout/origins, cookie/token settings, HTTPS redirects and least-privilege CORS for the chosen host.

- [ ] **[GL-PUB-003] Automate external deployment from verified release digests**
  - Sequence: 323. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-002.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Deploy exact tested artifacts with protected secrets, health gates, migration controls and rollback.
  - no production checkout npm install or unreviewed latest tag.

- [ ] **[GL-PUB-004] Provide private friend review with release identity**
  - Sequence: 324. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-003.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Invite reviewers through approved private access/accounts, document enabled games/features and collect device/workflow findings against a specific build.

- [ ] **[GL-PUB-005] Add maintained changelog and actionable feedback**
  - Sequence: 325. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-004.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Users can identify version/SHA, report issues with redacted context and see reviewed changes.
  - feedback has ownership, access control and spam limits.

- [ ] **[GL-PUB-006] Complete public security privacy and content-rights checks**
  - Sequence: 326. Priority: p1.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-005.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Validate account isolation, editor authorization, rate limits, dependency findings, secret rotation, retention/export/delete flows and permission to redistribute source content/media.

- [ ] **[GL-PUB-007] Exercise production restore and incident procedures**
  - Sequence: 327. Priority: p1.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-006.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Monitor uptime/errors/data freshness/storage and rehearse DB plus media restore, catalog rollback, failed deploy and credential compromise to agreed RPO/RTO.

- [ ] **[GL-PUB-008] Release a bounded public launch candidate**
  - Sequence: 328. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-007.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Close blockers, select ready features, migrate deliberately, run guest/account/editor smoke tests and record a go/no-go decision with accountable owners.

- [ ] **[GL-PUB-009] Publish evidence-backed portfolio and promotion material**
  - Sequence: 329. Priority: p2.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-008.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Resume/demo/repository descriptions explain real contributions and AI assistance accurately, use permitted artwork and omit private data/credentials.

- [ ] **[GL-PUB-010] GATE maintain the launched service**
  - Sequence: 330. Priority: p1.
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-009.
  - Master and individual files: [08 - External hosting, friend review and ongoing go-live](03-go-live.md#files-gl-pub).
  - Assign recurring dependency/source/schema/backup/permission reviews, support triage and cost checks.
  - collect first-week feedback and plan the next release.

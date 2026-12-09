# Combined active work queue

Generated 2026-12-08. **250 unfinished tasks**, capped at 250. This is one combined batch from all four masters, not 250 per document.

Read in queue order. After/dependency IDs are instructions, not enforced Todoist dependencies. Complete/check evidence in the owning master, then regenerate. This file is a generated view; edits here are not a source of completion state.

| Queue | Task | Master | After | Individual files |
| ---: | --- | --- | --- | --- |
| 1 | [AR-T01-001] Record the existing GameDocument and GameRegistration baseline | [application](01-application-refactoring.md) | Start here | [35 paths](01-application-refactoring.md#files-ar-t01) |
| 2 | [AR-T01-002] Document the game configuration ownership boundary | [application](01-application-refactoring.md) | AR-T01-001 | [35 paths](01-application-refactoring.md#files-ar-t01) |
| 3 | [AR-T01-003] Replace unknown game content arrays with domain contracts | [application](01-application-refactoring.md) | AR-T01-002 | [35 paths](01-application-refactoring.md#files-ar-t01) |
| 4 | [AR-T01-004] Separate omitted features from empty enabled features | [application](01-application-refactoring.md) | AR-T01-003 | [35 paths](01-application-refactoring.md#files-ar-t01) |
| 5 | [AR-T01-005] Normalize game and feature visibility semantics | [application](01-application-refactoring.md) | AR-T01-004 | [35 paths](01-application-refactoring.md#files-ar-t01) |
| 6 | [AR-T01-006] Specify revision and schema version meanings | [application](01-application-refactoring.md) | AR-T01-005 | [35 paths](01-application-refactoring.md#files-ar-t01) |
| 7 | [AR-T01-007] Keep game version values as strings | [application](01-application-refactoring.md) | AR-T01-006 | [35 paths](01-application-refactoring.md#files-ar-t01) |
| 8 | [AR-T01-008] Design a reversible game-document migration | [application](01-application-refactoring.md) | AR-T01-007 | [35 paths](01-application-refactoring.md#files-ar-t01) |
| 9 | [AR-T01-009] Align game document runtime validation and serialization | [application](01-application-refactoring.md) | AR-T01-008 | [35 paths](01-application-refactoring.md#files-ar-t01) |
| 10 | [AR-T01-010] GATE review every Game Overview contract consumer | [application](01-application-refactoring.md) | AR-T01-009 | [35 paths](01-application-refactoring.md#files-ar-t01) |
| 11 | [AR-T02-001] Inventory every shared type and declaration export | [application](01-application-refactoring.md) | AR-T01-010 | [78 paths](01-application-refactoring.md#files-ar-t02) |
| 12 | [AR-T02-002] Split shared definitions from personal instances | [application](01-application-refactoring.md) | AR-T01-010, AR-T02-001 | [78 paths](01-application-refactoring.md#files-ar-t02) |
| 13 | [AR-T02-003] Name canonical material and inventory contracts | [application](01-application-refactoring.md) | AR-T01-010, AR-T02-002 | [78 paths](01-application-refactoring.md#files-ar-t02) |
| 14 | [AR-T02-004] Name weapon and equipment definition and instance contracts | [application](01-application-refactoring.md) | AR-T01-010, AR-T02-003 | [78 paths](01-application-refactoring.md#files-ar-t02) |
| 15 | [AR-T02-005] Normalize character definition and collection contracts | [application](01-application-refactoring.md) | AR-T01-010, AR-T02-004 | [78 paths](01-application-refactoring.md#files-ar-t02) |
| 16 | [AR-T02-006] Normalize event definition and occurrence contracts | [application](01-application-refactoring.md) | AR-T01-010, AR-T02-005 | [78 paths](01-application-refactoring.md#files-ar-t02) |
| 17 | [AR-T02-007] Normalize quest group route and completion contracts | [application](01-application-refactoring.md) | AR-T01-010, AR-T02-006 | [78 paths](01-application-refactoring.md#files-ar-t02) |
| 18 | [AR-T02-008] Normalize team plan farming and dashboard contracts | [application](01-application-refactoring.md) | AR-T01-010, AR-T02-007 | [78 paths](01-application-refactoring.md#files-ar-t02) |
| 19 | [AR-T02-009] Validate account revision and conflict response contracts | [application](01-application-refactoring.md) | AR-T01-010, AR-T02-008 | [78 paths](01-application-refactoring.md#files-ar-t02) |
| 20 | [AR-T02-010] GATE publish the shared content contract map | [application](01-application-refactoring.md) | AR-T01-010, AR-T02-009 | [78 paths](01-application-refactoring.md#files-ar-t02) |
| 21 | [AR-T03-001] Agree domain folder and naming conventions | [application](01-application-refactoring.md) | AR-T02-010 | [84 paths](01-application-refactoring.md#files-ar-t03) |
| 22 | [AR-T03-002] Move declarations into owned lib domains incrementally | [application](01-application-refactoring.md) | AR-T02-010, AR-T03-001 | [84 paths](01-application-refactoring.md#files-ar-t03) |
| 23 | [AR-T03-003] Separate compatibility Entry from canonical models | [application](01-application-refactoring.md) | AR-T02-010, AR-T03-002 | [84 paths](01-application-refactoring.md#files-ar-t03) |
| 24 | [AR-T03-004] Consolidate duplicate constants and enum terminology | [application](01-application-refactoring.md) | AR-T02-010, AR-T03-003 | [84 paths](01-application-refactoring.md#files-ar-t03) |
| 25 | [AR-T03-005] Review type barrels and import cycles | [application](01-application-refactoring.md) | AR-T02-010, AR-T03-004 | [84 paths](01-application-refactoring.md#files-ar-t03) |
| 26 | [AR-T03-006] Make boundary validation authoritative | [application](01-application-refactoring.md) | AR-T02-010, AR-T03-005 | [84 paths](01-application-refactoring.md#files-ar-t03) |
| 27 | [AR-T03-007] Replace unsafe any and misleading unknown casts | [application](01-application-refactoring.md) | AR-T02-010, AR-T03-006 | [84 paths](01-application-refactoring.md#files-ar-t03) |
| 28 | [AR-T03-008] Keep per-game rules data-driven | [application](01-application-refactoring.md) | AR-T02-010, AR-T03-007 | [84 paths](01-application-refactoring.md#files-ar-t03) |
| 29 | [AR-T03-009] Update aliases build configs and type-check scopes | [application](01-application-refactoring.md) | AR-T02-010, AR-T03-008 | [84 paths](01-application-refactoring.md#files-ar-t03) |
| 30 | [AR-T03-010] GATE close the declaration and constants pass | [application](01-application-refactoring.md) | AR-T02-010, AR-T03-009 | [84 paths](01-application-refactoring.md#files-ar-t03) |
| 31 | [AR-LNT-001] Record the shared ESLint package as the primary rule source | [application](01-application-refactoring.md) | AR-T03-010 | [22 paths](01-application-refactoring.md#files-ar-lnt) |
| 32 | [AR-LNT-002] Make shared-config installation reproducible | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-001 | [22 paths](01-application-refactoring.md#files-ar-lnt) |
| 33 | [AR-LNT-003] Update shared package dependencies and compatibility | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-002 | [22 paths](01-application-refactoring.md#files-ar-lnt) |
| 34 | [AR-LNT-004] Scope Angular rules to the Angular app | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-003 | [22 paths](01-application-refactoring.md#files-ar-lnt) |
| 35 | [AR-LNT-005] Preserve typed linting for every TypeScript project | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-004 | [22 paths](01-application-refactoring.md#files-ar-lnt) |
| 36 | [AR-LNT-006] Provide the correct Vitest and Node test adapters | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-005 | [22 paths](01-application-refactoring.md#files-ar-lnt) |
| 37 | [AR-LNT-007] Keep local boundary and environment rules explicit | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-006 | [22 paths](01-application-refactoring.md#files-ar-lnt) |
| 38 | [AR-LNT-008] Replace copied application rules with narrow overrides | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-007 | [22 paths](01-application-refactoring.md#files-ar-lnt) |
| 39 | [AR-LNT-009] Resolve rule failures without hiding correctness problems | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-008 | [22 paths](01-application-refactoring.md#files-ar-lnt) |
| 40 | [AR-LNT-010] GATE accept the shared ESLint integration | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-009 | [22 paths](01-application-refactoring.md#files-ar-lnt) |
| 41 | [GL-BAS-001] Record the accepted current project baseline | [launch](03-go-live.md) | AR-LNT-010 | [9 paths](03-go-live.md#files-gl-bas) |
| 42 | [GL-BAS-002] Back up code configuration data and uploaded media | [launch](03-go-live.md) | AR-LNT-010, GL-BAS-001 | [9 paths](03-go-live.md#files-gl-bas) |
| 43 | [GL-BAS-003] Record the accepted branch and deployment state | [launch](03-go-live.md) | AR-LNT-010, GL-BAS-002 | [9 paths](03-go-live.md#files-gl-bas) |
| 44 | [GL-BAS-004] Document main as the production target | [launch](03-go-live.md) | AR-LNT-010, GL-BAS-003 | [9 paths](03-go-live.md#files-gl-bas) |
| 45 | [GL-BAS-005] Define dev and AI branch integration policy | [launch](03-go-live.md) | AR-LNT-010, GL-BAS-004 | [9 paths](03-go-live.md#files-gl-bas) |
| 46 | [GL-BAS-006] Define code and data release boundaries | [launch](03-go-live.md) | AR-LNT-010, GL-BAS-005 | [9 paths](03-go-live.md#files-gl-bas) |
| 47 | [GL-BAS-007] Set launch scope and readiness criteria | [launch](03-go-live.md) | AR-LNT-010, GL-BAS-006 | [9 paths](03-go-live.md#files-gl-bas) |
| 48 | [GL-BAS-008] Set maintenance budget and recovery targets | [launch](03-go-live.md) | AR-LNT-010, GL-BAS-007 | [9 paths](03-go-live.md#files-gl-bas) |
| 49 | [GL-BAS-009] Create release and decision records | [launch](03-go-live.md) | AR-LNT-010, GL-BAS-008 | [9 paths](03-go-live.md#files-gl-bas) |
| 50 | [GL-BAS-010] GATE approve a recoverable baseline | [launch](03-go-live.md) | AR-LNT-010, GL-BAS-009 | [9 paths](03-go-live.md#files-gl-bas) |
| 51 | [GL-ID-001] Define an explicit change-origin declaration | [launch](03-go-live.md) | GL-BAS-010, AR-LNT-010 | [7 paths](03-go-live.md#files-gl-id) |
| 52 | [GL-ID-002] Keep authorship distinct from assistance metadata | [launch](03-go-live.md) | GL-BAS-010, AR-LNT-010, GL-ID-001 | [7 paths](03-go-live.md#files-gl-id) |
| 53 | [GL-ID-003] Use dedicated automation service identities | [launch](03-go-live.md) | GL-BAS-010, AR-LNT-010, GL-ID-002 | [7 paths](03-go-live.md#files-gl-id) |
| 54 | [GL-ID-004] Label AI work and human maintenance consistently | [launch](03-go-live.md) | GL-BAS-010, AR-LNT-010, GL-ID-003 | [7 paths](03-go-live.md#files-gl-id) |
| 55 | [GL-ID-005] Make origin metadata survive merges and releases | [launch](03-go-live.md) | GL-BAS-010, AR-LNT-010, GL-ID-004 | [7 paths](03-go-live.md#files-gl-id) |
| 56 | [GL-ID-006] Enforce review based on risk rather than origin alone | [launch](03-go-live.md) | GL-BAS-010, AR-LNT-010, GL-ID-005 | [7 paths](03-go-live.md#files-gl-id) |
| 57 | [GL-ID-007] Evaluate CodeRabbit as advisory review with clear ownership | [launch](03-go-live.md) | GL-BAS-010, AR-LNT-010, GL-ID-006 | [7 paths](03-go-live.md#files-gl-id) |
| 58 | [GL-ID-008] Restrict privileged workflow execution paths | [launch](03-go-live.md) | GL-BAS-010, AR-LNT-010, GL-ID-007 | [7 paths](03-go-live.md#files-gl-id) |
| 59 | [GL-ID-009] Test provenance policy and exceptions end to end | [launch](03-go-live.md) | GL-BAS-010, AR-LNT-010, GL-ID-008 | [7 paths](03-go-live.md#files-gl-id) |
| 60 | [GL-ID-010] GATE trace a change from author to deployed artifact | [launch](03-go-live.md) | GL-BAS-010, AR-LNT-010, GL-ID-009 | [7 paths](03-go-live.md#files-gl-id) |
| 61 | [GL-CI-001] Record existing CI and promotion workflow capabilities | [launch](03-go-live.md) | GL-ID-010, AR-LNT-010 | [8 paths](03-go-live.md#files-gl-ci) |
| 62 | [GL-CI-002] Reproduce the declared Node npm and lockfile toolchain | [launch](03-go-live.md) | GL-ID-010, AR-LNT-010, GL-CI-001 | [8 paths](03-go-live.md#files-gl-ci) |
| 63 | [GL-CI-003] Make all required gates execute for the exact candidate SHA | [launch](03-go-live.md) | GL-ID-010, AR-LNT-010, GL-CI-002 | [8 paths](03-go-live.md#files-gl-ci) |
| 64 | [GL-CI-004] Include parser fixtures and browser integration in release gating | [launch](03-go-live.md) | GL-ID-010, AR-LNT-010, GL-CI-003 | [8 paths](03-go-live.md#files-gl-ci) |
| 65 | [GL-CI-005] Review runner OS action pinning caches and secrets | [launch](03-go-live.md) | GL-ID-010, AR-LNT-010, GL-CI-004 | [8 paths](03-go-live.md#files-gl-ci) |
| 66 | [GL-CI-006] Verify branch rulesets on the actual repository | [launch](03-go-live.md) | GL-ID-010, AR-LNT-010, GL-CI-005 | [8 paths](03-go-live.md#files-gl-ci) |
| 67 | [GL-CI-007] Implement safe dev-to-main automatic promotion | [launch](03-go-live.md) | GL-ID-010, AR-LNT-010, GL-CI-006 | [8 paths](03-go-live.md#files-gl-ci) |
| 68 | [GL-CI-008] Verify automation trigger and token behavior | [launch](03-go-live.md) | GL-ID-010, AR-LNT-010, GL-CI-007 | [8 paths](03-go-live.md#files-gl-ci) |
| 69 | [GL-CI-009] Build scan and publish immutable release artifacts | [launch](03-go-live.md) | GL-ID-010, AR-LNT-010, GL-CI-008 | [8 paths](03-go-live.md#files-gl-ci) |
| 70 | [GL-CI-010] GATE rehearse success failure hotfix and rollback promotion | [launch](03-go-live.md) | GL-ID-010, AR-LNT-010, GL-CI-009 | [8 paths](03-go-live.md#files-gl-ci) |
| 71 | [AI-LEG-001] Record existing feature implementations before extending them | [features](04-ai-feature-implementation.md) | AR-T03-010, GL-ID-010, AR-LNT-010 | [500 paths](04-ai-feature-implementation.md#files-ai-leg) |
| 72 | [AI-LEG-002] Create reviewed AI-sized implementation briefs | [features](04-ai-feature-implementation.md) | AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-001 | [500 paths](04-ai-feature-implementation.md#files-ai-leg) |
| 73 | [AI-LEG-003] Create safe branch and checkpoint practices | [features](04-ai-feature-implementation.md) | AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-002 | [500 paths](04-ai-feature-implementation.md#files-ai-leg) |
| 74 | [AI-LEG-004] Map every legacy module to consumers and replacements | [features](04-ai-feature-implementation.md) | AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-003 | [500 paths](04-ai-feature-implementation.md#files-ai-leg) |
| 75 | [AI-LEG-005] Move misplaced runtime and declaration code incrementally | [features](04-ai-feature-implementation.md) | AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-004 | [500 paths](04-ai-feature-implementation.md#files-ai-leg) |
| 76 | [AI-LEG-006] Replace monolithic feature entry points with owned modules | [features](04-ai-feature-implementation.md) | AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-005 | [500 paths](04-ai-feature-implementation.md#files-ai-leg) |
| 77 | [AI-LEG-007] Remove unused files and dependencies with evidence | [features](04-ai-feature-implementation.md) | AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-006 | [500 paths](04-ai-feature-implementation.md#files-ai-leg) |
| 78 | [AI-LEG-008] Mark remaining compatibility code with exit criteria | [features](04-ai-feature-implementation.md) | AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-007 | [500 paths](04-ai-feature-implementation.md#files-ai-leg) |
| 79 | [AI-LEG-009] Require behavioral tests and reviewable diffs | [features](04-ai-feature-implementation.md) | AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-008 | [500 paths](04-ai-feature-implementation.md#files-ai-leg) |
| 80 | [AI-LEG-010] GATE accept the cleanup foundation | [features](04-ai-feature-implementation.md) | AR-T03-010, GL-ID-010, AR-LNT-010, AI-LEG-009 | [500 paths](04-ai-feature-implementation.md#files-ai-leg) |
| 81 | [AR-PAR-001] Record active sync versus legacy parser entry points | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-010 | [70 paths](01-application-refactoring.md#files-ar-par) |
| 82 | [AR-PAR-002] Centralize parser configuration and capability schemas | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-010, AR-PAR-001 | [70 paths](01-application-refactoring.md#files-ar-par) |
| 83 | [AR-PAR-003] Separate browser acquisition from extraction | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-010, AR-PAR-002 | [70 paths](01-application-refactoring.md#files-ar-par) |
| 84 | [AR-PAR-004] Separate normalization reconciliation and persistence | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-010, AR-PAR-003 | [70 paths](01-application-refactoring.md#files-ar-par) |
| 85 | [AR-PAR-005] Unify version and release-date extraction | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-010, AR-PAR-004 | [70 paths](01-application-refactoring.md#files-ar-par) |
| 86 | [AR-PAR-006] Make recurring generation deterministic | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-010, AR-PAR-005 | [70 paths](01-application-refactoring.md#files-ar-par) |
| 87 | [AR-PAR-007] Protect catalog and personal data during imports | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-010, AR-PAR-006 | [70 paths](01-application-refactoring.md#files-ar-par) |
| 88 | [AR-PAR-008] Make partial source coverage visible | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-010, AR-PAR-007 | [70 paths](01-application-refactoring.md#files-ar-par) |
| 89 | [AR-PAR-009] Retire legacy parser code only after parity evidence | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-010, AR-PAR-008 | [70 paths](01-application-refactoring.md#files-ar-par) |
| 90 | [AR-PAR-010] GATE review every parser file and script | [application](01-application-refactoring.md) | AR-T03-010, AR-LNT-010, AR-PAR-009 | [70 paths](01-application-refactoring.md#files-ar-par) |
| 91 | [GL-REL-001] Define application and data release version policies | [launch](03-go-live.md) | GL-CI-010, AR-LNT-010 | [13 paths](03-go-live.md#files-gl-rel) |
| 92 | [GL-REL-002] Establish the canonical changelog and preserve history | [launch](03-go-live.md) | GL-CI-010, AR-LNT-010, GL-REL-001 | [13 paths](03-go-live.md#files-gl-rel) |
| 93 | [GL-REL-003] Collect reviewed change notes with each pull request | [launch](03-go-live.md) | GL-CI-010, AR-LNT-010, GL-REL-002 | [13 paths](03-go-live.md#files-gl-rel) |
| 94 | [GL-REL-004] Maintain Unreleased entries during development | [launch](03-go-live.md) | GL-CI-010, AR-LNT-010, GL-REL-003 | [13 paths](03-go-live.md#files-gl-rel) |
| 95 | [GL-REL-005] Create immutable version tags and release manifests | [launch](03-go-live.md) | GL-CI-010, AR-LNT-010, GL-REL-004 | [13 paths](03-go-live.md#files-gl-rel) |
| 96 | [GL-REL-006] Draft review and publish release notes | [launch](03-go-live.md) | GL-CI-010, AR-LNT-010, GL-REL-005 | [13 paths](03-go-live.md#files-gl-rel) |
| 97 | [GL-REL-007] Track deployment promotion separately from releases | [launch](03-go-live.md) | GL-CI-010, AR-LNT-010, GL-REL-006 | [13 paths](03-go-live.md#files-gl-rel) |
| 98 | [GL-REL-008] Document hotfix rollback and withdrawn-release handling | [launch](03-go-live.md) | GL-CI-010, AR-LNT-010, GL-REL-007 | [13 paths](03-go-live.md#files-gl-rel) |
| 99 | [GL-REL-009] Expose release identity and changelog to reviewers | [launch](03-go-live.md) | GL-CI-010, AR-LNT-010, GL-REL-008 | [13 paths](03-go-live.md#files-gl-rel) |
| 100 | [GL-REL-010] GATE rehearse the complete release lifecycle | [launch](03-go-live.md) | GL-CI-010, AR-LNT-010, GL-REL-009 | [13 paths](03-go-live.md#files-gl-rel) |
| 101 | [DP-CON-001] Record the active eight-game parser baseline | [parsers](02-data-parser-expansion.md) | AR-PAR-010, AR-LNT-010 | [75 paths](02-data-parser-expansion.md#files-dp-con) |
| 102 | [DP-CON-002] Create a game by capability coverage matrix | [parsers](02-data-parser-expansion.md) | AR-PAR-010, AR-LNT-010, DP-CON-001 | [75 paths](02-data-parser-expansion.md#files-dp-con) |
| 103 | [DP-CON-003] Define canonical ingest records and provenance | [parsers](02-data-parser-expansion.md) | AR-PAR-010, AR-LNT-010, DP-CON-002 | [75 paths](02-data-parser-expansion.md#files-dp-con) |
| 104 | [DP-CON-004] Define stable external-to-canonical ID mapping | [parsers](02-data-parser-expansion.md) | AR-PAR-010, AR-LNT-010, DP-CON-003 | [75 paths](02-data-parser-expansion.md#files-dp-con) |
| 105 | [DP-CON-005] Define per-field import ownership and editor locks | [parsers](02-data-parser-expansion.md) | AR-PAR-010, AR-LNT-010, DP-CON-004 | [75 paths](02-data-parser-expansion.md#files-dp-con) |
| 106 | [DP-CON-006] Define run manifests and reviewable change sets | [parsers](02-data-parser-expansion.md) | AR-PAR-010, AR-LNT-010, DP-CON-005 | [75 paths](02-data-parser-expansion.md#files-dp-con) |
| 107 | [DP-CON-007] Version source schemas and extraction fixtures | [parsers](02-data-parser-expansion.md) | AR-PAR-010, AR-LNT-010, DP-CON-006 | [75 paths](02-data-parser-expansion.md#files-dp-con) |
| 108 | [DP-CON-008] Add selective capability CLI and validation | [parsers](02-data-parser-expansion.md) | AR-PAR-010, AR-LNT-010, DP-CON-007 | [75 paths](02-data-parser-expansion.md#files-dp-con) |
| 109 | [DP-CON-009] Extend runtime validation and storage adapters | [parsers](02-data-parser-expansion.md) | AR-PAR-010, AR-LNT-010, DP-CON-008 | [75 paths](02-data-parser-expansion.md#files-dp-con) |
| 110 | [DP-CON-010] GATE prove additive import isolation | [parsers](02-data-parser-expansion.md) | AR-PAR-010, AR-LNT-010, DP-CON-009 | [75 paths](02-data-parser-expansion.md#files-dp-con) |
| 111 | [AR-EVT-001] Map event definitions occurrences and story references | [application](01-application-refactoring.md) | AR-PAR-010, AR-LNT-010 | [43 paths](01-application-refactoring.md#files-ar-evt) |
| 112 | [AR-EVT-002] Centralize date precision and server-day semantics | [application](01-application-refactoring.md) | AR-PAR-010, AR-LNT-010, AR-EVT-001 | [43 paths](01-application-refactoring.md#files-ar-evt) |
| 113 | [AR-EVT-003] Unify event classification and source normalization | [application](01-application-refactoring.md) | AR-PAR-010, AR-LNT-010, AR-EVT-002 | [43 paths](01-application-refactoring.md#files-ar-evt) |
| 114 | [AR-EVT-004] Make balanced scheduling a shared pure service | [application](01-application-refactoring.md) | AR-PAR-010, AR-LNT-010, AR-EVT-003 | [43 paths](01-application-refactoring.md#files-ar-evt) |
| 115 | [AR-EVT-005] Stabilize completion updates and conflict recovery | [application](01-application-refactoring.md) | AR-PAR-010, AR-LNT-010, AR-EVT-004 | [43 paths](01-application-refactoring.md#files-ar-evt) |
| 116 | [AR-EVT-006] Normalize filter and calendar preference persistence | [application](01-application-refactoring.md) | AR-PAR-010, AR-LNT-010, AR-EVT-005 | [43 paths](01-application-refactoring.md#files-ar-evt) |
| 117 | [AR-EVT-007] Separate event view models from account write models | [application](01-application-refactoring.md) | AR-PAR-010, AR-LNT-010, AR-EVT-006 | [43 paths](01-application-refactoring.md#files-ar-evt) |
| 118 | [AR-EVT-008] Harden event reconciliation migrations | [application](01-application-refactoring.md) | AR-PAR-010, AR-LNT-010, AR-EVT-007 | [43 paths](01-application-refactoring.md#files-ar-evt) |
| 119 | [AR-EVT-009] Consolidate event tests and browser scenarios | [application](01-application-refactoring.md) | AR-PAR-010, AR-LNT-010, AR-EVT-008 | [43 paths](01-application-refactoring.md#files-ar-evt) |
| 120 | [AR-EVT-010] GATE review every events-management file | [application](01-application-refactoring.md) | AR-PAR-010, AR-LNT-010, AR-EVT-009 | [43 paths](01-application-refactoring.md#files-ar-evt) |
| 121 | [GL-NAS-001] Inspect the existing NAS MongoDB deployment | [launch](03-go-live.md) | GL-REL-010, AR-LNT-010 | [11 paths](03-go-live.md#files-gl-nas) |
| 122 | [GL-NAS-002] Package a production app and API runtime | [launch](03-go-live.md) | GL-REL-010, AR-LNT-010, GL-NAS-001 | [11 paths](03-go-live.md#files-gl-nas) |
| 123 | [GL-NAS-003] Move uploads outside the source checkout | [launch](03-go-live.md) | GL-REL-010, AR-LNT-010, GL-NAS-002 | [11 paths](03-go-live.md#files-gl-nas) |
| 124 | [GL-NAS-004] Define a reproducible private container stack | [launch](03-go-live.md) | GL-REL-010, AR-LNT-010, GL-NAS-003 | [11 paths](03-go-live.md#files-gl-nas) |
| 125 | [GL-NAS-005] Protect NAS and MongoDB network access | [launch](03-go-live.md) | GL-REL-010, AR-LNT-010, GL-NAS-004 | [11 paths](03-go-live.md#files-gl-nas) |
| 126 | [GL-NAS-006] Verify existing NAS data and prepare app connectivity | [launch](03-go-live.md) | GL-REL-010, AR-LNT-010, GL-NAS-005 | [11 paths](03-go-live.md#files-gl-nas) |
| 127 | [GL-NAS-007] Implement simple pull-based deployment and rollback | [launch](03-go-live.md) | GL-REL-010, AR-LNT-010, GL-NAS-006 | [11 paths](03-go-live.md#files-gl-nas) |
| 128 | [GL-NAS-008] Rehearse updates without a staging environment | [launch](03-go-live.md) | GL-REL-010, AR-LNT-010, GL-NAS-007 | [11 paths](03-go-live.md#files-gl-nas) |
| 129 | [GL-NAS-009] Document NAS patching backups and resource limits | [launch](03-go-live.md) | GL-REL-010, AR-LNT-010, GL-NAS-008 | [11 paths](03-go-live.md#files-gl-nas) |
| 130 | [GL-NAS-010] GATE operate one stable private NAS deployment | [launch](03-go-live.md) | GL-REL-010, AR-LNT-010, GL-NAS-009 | [11 paths](03-go-live.md#files-gl-nas) |
| 131 | [AR-GAM-001] Consolidate game registry and configuration adapters | [application](01-application-refactoring.md) | AR-EVT-010, AR-LNT-010 | [24 paths](01-application-refactoring.md#files-ar-gam) |
| 132 | [AR-GAM-002] Audit editor-only publication configuration | [application](01-application-refactoring.md) | AR-EVT-010, AR-LNT-010, AR-GAM-001 | [24 paths](01-application-refactoring.md#files-ar-gam) |
| 133 | [AR-GAM-003] Separate personal library state from shared game state | [application](01-application-refactoring.md) | AR-EVT-010, AR-LNT-010, AR-GAM-002 | [24 paths](01-application-refactoring.md#files-ar-gam) |
| 134 | [AR-GAM-004] Unify feature-aware navigation and route guards | [application](01-application-refactoring.md) | AR-EVT-010, AR-LNT-010, AR-GAM-003 | [24 paths](01-application-refactoring.md#files-ar-gam) |
| 135 | [AR-GAM-005] Remove duplicate game metadata projections | [application](01-application-refactoring.md) | AR-EVT-010, AR-LNT-010, AR-GAM-004 | [24 paths](01-application-refactoring.md#files-ar-gam) |
| 136 | [AR-GAM-006] Refactor game editor validation and upload save boundaries | [application](01-application-refactoring.md) | AR-EVT-010, AR-LNT-010, AR-GAM-005 | [24 paths](01-application-refactoring.md#files-ar-gam) |
| 137 | [AR-GAM-007] Serialize personal library saves across tabs | [application](01-application-refactoring.md) | AR-EVT-010, AR-LNT-010, AR-GAM-006 | [24 paths](01-application-refactoring.md#files-ar-gam) |
| 138 | [AR-GAM-008] Audit game lifecycle reference preservation | [application](01-application-refactoring.md) | AR-EVT-010, AR-LNT-010, AR-GAM-007 | [24 paths](01-application-refactoring.md#files-ar-gam) |
| 139 | [AR-GAM-009] Align game collection list search and sorting models | [application](01-application-refactoring.md) | AR-EVT-010, AR-LNT-010, AR-GAM-008 | [24 paths](01-application-refactoring.md#files-ar-gam) |
| 140 | [AR-GAM-010] GATE review every game-management consumer | [application](01-application-refactoring.md) | AR-EVT-010, AR-LNT-010, AR-GAM-009 | [24 paths](01-application-refactoring.md#files-ar-gam) |
| 141 | [AR-ST1-001] Map canonical content and story placement identities | [application](01-application-refactoring.md) | AR-GAM-010, AR-LNT-010 | [24 paths](01-application-refactoring.md#files-ar-st1) |
| 142 | [AR-ST1-002] Consolidate template-to-domain adapters | [application](01-application-refactoring.md) | AR-GAM-010, AR-LNT-010, AR-ST1-001 | [24 paths](01-application-refactoring.md#files-ar-st1) |
| 143 | [AR-ST1-003] Centralize completion totals and eligibility | [application](01-application-refactoring.md) | AR-GAM-010, AR-LNT-010, AR-ST1-002 | [24 paths](01-application-refactoring.md#files-ar-st1) |
| 144 | [AR-ST1-004] Make requirements lookup use canonical references | [application](01-application-refactoring.md) | AR-GAM-010, AR-LNT-010, AR-ST1-003 | [24 paths](01-application-refactoring.md#files-ar-st1) |
| 145 | [AR-ST1-005] Specify branching route rules and reversibility | [application](01-application-refactoring.md) | AR-GAM-010, AR-LNT-010, AR-ST1-004 | [24 paths](01-application-refactoring.md#files-ar-st1) |
| 146 | [AR-ST1-006] Isolate template conversion and preserved-content logic | [application](01-application-refactoring.md) | AR-GAM-010, AR-LNT-010, AR-ST1-005 | [24 paths](01-application-refactoring.md#files-ar-st1) |
| 147 | [AR-ST1-007] Unify character and event reference editing | [application](01-application-refactoring.md) | AR-GAM-010, AR-LNT-010, AR-ST1-006 | [24 paths](01-application-refactoring.md#files-ar-st1) |
| 148 | [AR-ST1-008] Remove obsolete sub-quest and split-note behavior safely | [application](01-application-refactoring.md) | AR-GAM-010, AR-LNT-010, AR-ST1-007 | [24 paths](01-application-refactoring.md#files-ar-st1) |
| 149 | [AR-ST1-009] Validate catalog reference graphs on the server | [application](01-application-refactoring.md) | AR-GAM-010, AR-LNT-010, AR-ST1-008 | [24 paths](01-application-refactoring.md#files-ar-st1) |
| 150 | [AR-ST1-010] GATE close story contract and progression migration | [application](01-application-refactoring.md) | AR-GAM-010, AR-LNT-010, AR-ST1-009 | [24 paths](01-application-refactoring.md#files-ar-st1) |
| 151 | [AR-ST2-001] Split the oversized story editor by responsibility | [application](01-application-refactoring.md) | AR-ST1-010, AR-LNT-010 | [81 paths](01-application-refactoring.md#files-ar-st2) |
| 152 | [AR-ST2-002] Share content row and header presentation consistently | [application](01-application-refactoring.md) | AR-ST1-010, AR-LNT-010, AR-ST2-001 | [81 paths](01-application-refactoring.md#files-ar-st2) |
| 153 | [AR-ST2-003] Keep shared selector configuration centralized | [application](01-application-refactoring.md) | AR-ST1-010, AR-LNT-010, AR-ST2-002 | [81 paths](01-application-refactoring.md#files-ar-st2) |
| 154 | [AR-ST2-004] Make navigation reflect page order and hash links | [application](01-application-refactoring.md) | AR-ST1-010, AR-LNT-010, AR-ST2-003 | [81 paths](01-application-refactoring.md#files-ar-st2) |
| 155 | [AR-ST2-005] Stabilize scroll position and active-section detection | [application](01-application-refactoring.md) | AR-ST1-010, AR-LNT-010, AR-ST2-004 | [81 paths](01-application-refactoring.md#files-ar-st2) |
| 156 | [AR-ST2-006] Preserve DOM identity during completion saves | [application](01-application-refactoring.md) | AR-ST1-010, AR-LNT-010, AR-ST2-005 | [81 paths](01-application-refactoring.md#files-ar-st2) |
| 157 | [AR-ST2-007] Consolidate story search and completion filters | [application](01-application-refactoring.md) | AR-ST1-010, AR-LNT-010, AR-ST2-006 | [81 paths](01-application-refactoring.md#files-ar-st2) |
| 158 | [AR-ST2-008] Audit light dark and responsive template styling | [application](01-application-refactoring.md) | AR-ST1-010, AR-LNT-010, AR-ST2-007 | [81 paths](01-application-refactoring.md#files-ar-st2) |
| 159 | [AR-ST2-009] Replace brittle browser selectors with behavior contracts | [application](01-application-refactoring.md) | AR-ST1-010, AR-LNT-010, AR-ST2-008 | [81 paths](01-application-refactoring.md#files-ar-st2) |
| 160 | [AR-ST2-010] GATE review every story UI and associated style file | [application](01-application-refactoring.md) | AR-ST1-010, AR-LNT-010, AR-ST2-009 | [81 paths](01-application-refactoring.md#files-ar-st2) |
| 161 | [DP-MAT-001] Select and record authoritative material sources | [parsers](02-data-parser-expansion.md) | DP-CON-010, AR-LNT-010 | [35 paths](02-data-parser-expansion.md#files-dp-mat) |
| 162 | [DP-MAT-002] Extract material identities and metadata | [parsers](02-data-parser-expansion.md) | DP-CON-010, AR-LNT-010, DP-MAT-001 | [35 paths](02-data-parser-expansion.md#files-dp-mat) |
| 163 | [DP-MAT-003] Extract material artwork and attribution references | [parsers](02-data-parser-expansion.md) | DP-CON-010, AR-LNT-010, DP-MAT-002 | [35 paths](02-data-parser-expansion.md#files-dp-mat) |
| 164 | [DP-MAT-004] Extract currency and experience material semantics | [parsers](02-data-parser-expansion.md) | DP-CON-010, AR-LNT-010, DP-MAT-003 | [35 paths](02-data-parser-expansion.md#files-dp-mat) |
| 165 | [DP-MAT-005] Extract acquisition source mappings | [parsers](02-data-parser-expansion.md) | DP-CON-010, AR-LNT-010, DP-MAT-004 | [35 paths](02-data-parser-expansion.md#files-dp-mat) |
| 166 | [DP-MAT-006] Extract crafting and conversion recipes | [parsers](02-data-parser-expansion.md) | DP-CON-010, AR-LNT-010, DP-MAT-005 | [35 paths](02-data-parser-expansion.md#files-dp-mat) |
| 167 | [DP-MAT-007] Extract availability and reset metadata | [parsers](02-data-parser-expansion.md) | DP-CON-010, AR-LNT-010, DP-MAT-006 | [35 paths](02-data-parser-expansion.md#files-dp-mat) |
| 168 | [DP-MAT-008] Stage material additions and updates for review | [parsers](02-data-parser-expansion.md) | DP-CON-010, AR-LNT-010, DP-MAT-007 | [35 paths](02-data-parser-expansion.md#files-dp-mat) |
| 169 | [DP-MAT-009] Test material parsing across supported layouts | [parsers](02-data-parser-expansion.md) | DP-CON-010, AR-LNT-010, DP-MAT-008 | [35 paths](02-data-parser-expansion.md#files-dp-mat) |
| 170 | [DP-MAT-010] GATE import materials without changing inventory counts | [parsers](02-data-parser-expansion.md) | DP-CON-010, AR-LNT-010, DP-MAT-009 | [35 paths](02-data-parser-expansion.md#files-dp-mat) |
| 171 | [AI-INV-001] Verify current inventory workflows against acceptance criteria | [features](04-ai-feature-implementation.md) | AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010 | [23 paths](04-ai-feature-implementation.md#files-ai-inv) |
| 172 | [AI-INV-002] Connect canonical parsed material definitions | [features](04-ai-feature-implementation.md) | AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-001 | [23 paths](04-ai-feature-implementation.md#files-ai-inv) |
| 173 | [AI-INV-003] Enforce personal quantity and shared catalog separation | [features](04-ai-feature-implementation.md) | AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-002 | [23 paths](04-ai-feature-implementation.md#files-ai-inv) |
| 174 | [AI-INV-004] Harden optimistic quantity writes and retry recovery | [features](04-ai-feature-implementation.md) | AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-003 | [23 paths](04-ai-feature-implementation.md#files-ai-inv) |
| 175 | [AI-INV-005] Harden import preview and reset semantics | [features](04-ai-feature-implementation.md) | AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-004 | [23 paths](04-ai-feature-implementation.md#files-ai-inv) |
| 176 | [AI-INV-006] Harden recipes and atomic crafting calculations | [features](04-ai-feature-implementation.md) | AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-005 | [23 paths](04-ai-feature-implementation.md#files-ai-inv) |
| 177 | [AI-INV-007] Make requirements provenance and double-counting explicit | [features](04-ai-feature-implementation.md) | AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-006 | [23 paths](04-ai-feature-implementation.md#files-ai-inv) |
| 178 | [AI-INV-008] Complete category rarity and item editor integration | [features](04-ai-feature-implementation.md) | AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-007 | [23 paths](04-ai-feature-implementation.md#files-ai-inv) |
| 179 | [AI-INV-009] Test large inventories accessibility and offline recovery | [features](04-ai-feature-implementation.md) | AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-008 | [23 paths](04-ai-feature-implementation.md#files-ai-inv) |
| 180 | [AI-INV-010] GATE sign off inventory end to end | [features](04-ai-feature-implementation.md) | AI-LEG-010, AR-GAM-010, DP-MAT-010, AR-LNT-010, AI-INV-009 | [23 paths](04-ai-feature-implementation.md#files-ai-inv) |
| 181 | [GL-CRON-001] Validate the parser container on the actual NAS | [launch](03-go-live.md) | GL-NAS-010, DP-CON-010, AR-LNT-010 | [5 paths](03-go-live.md#files-gl-cron) |
| 182 | [GL-CRON-002] Validate headed browser requirements honestly | [launch](03-go-live.md) | GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-001 | [5 paths](03-go-live.md#files-gl-cron) |
| 183 | [GL-CRON-003] Create one Monday scheduler for a two-month horizon | [launch](03-go-live.md) | GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-002 | [5 paths](03-go-live.md#files-gl-cron) |
| 184 | [GL-CRON-004] Prevent overlapping crawler and deployment runs | [launch](03-go-live.md) | GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-003 | [5 paths](03-go-live.md#files-gl-cron) |
| 185 | [GL-CRON-005] Store secrets reports and browser state safely | [launch](03-go-live.md) | GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-004 | [5 paths](03-go-live.md#files-gl-cron) |
| 186 | [GL-CRON-006] Handle partial source failures and protection pages | [launch](03-go-live.md) | GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-005 | [5 paths](03-go-live.md#files-gl-cron) |
| 187 | [GL-CRON-007] Add run health alerts and freshness checks | [launch](03-go-live.md) | GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-006 | [5 paths](03-go-live.md#files-gl-cron) |
| 188 | [GL-CRON-008] Test replay retry and idempotence on NAS | [launch](03-go-live.md) | GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-007 | [5 paths](03-go-live.md#files-gl-cron) |
| 189 | [GL-CRON-009] Document scheduler maintenance and source review | [launch](03-go-live.md) | GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-008 | [5 paths](03-go-live.md#files-gl-cron) |
| 190 | [GL-CRON-010] GATE observe scheduled runs and recovery evidence | [launch](03-go-live.md) | GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-009 | [5 paths](03-go-live.md#files-gl-cron) |
| 191 | [DP-WPN-001] Map per-game weapon systems and terminology | [parsers](02-data-parser-expansion.md) | DP-MAT-010, AR-LNT-010 | [39 paths](02-data-parser-expansion.md#files-dp-wpn) |
| 192 | [DP-WPN-002] Extract weapon identity rarity and allowed types | [parsers](02-data-parser-expansion.md) | DP-MAT-010, AR-LNT-010, DP-WPN-001 | [39 paths](02-data-parser-expansion.md#files-dp-wpn) |
| 193 | [DP-WPN-003] Extract level promotion and enhancement limits | [parsers](02-data-parser-expansion.md) | DP-MAT-010, AR-LNT-010, DP-WPN-002 | [39 paths](02-data-parser-expansion.md#files-dp-wpn) |
| 194 | [DP-WPN-004] Extract base and scaling stats by level | [parsers](02-data-parser-expansion.md) | DP-MAT-010, AR-LNT-010, DP-WPN-003 | [39 paths](02-data-parser-expansion.md#files-dp-wpn) |
| 195 | [DP-WPN-005] Extract passive effects and enhancement descriptions | [parsers](02-data-parser-expansion.md) | DP-MAT-010, AR-LNT-010, DP-WPN-004 | [39 paths](02-data-parser-expansion.md#files-dp-wpn) |
| 196 | [DP-WPN-006] Extract upgrade material and currency costs | [parsers](02-data-parser-expansion.md) | DP-MAT-010, AR-LNT-010, DP-WPN-005 | [39 paths](02-data-parser-expansion.md#files-dp-wpn) |
| 197 | [DP-WPN-007] Resolve weapon restrictions and character compatibility | [parsers](02-data-parser-expansion.md) | DP-MAT-010, AR-LNT-010, DP-WPN-006 | [39 paths](02-data-parser-expansion.md#files-dp-wpn) |
| 198 | [DP-WPN-008] Review weapon diff and editor-override behavior | [parsers](02-data-parser-expansion.md) | DP-MAT-010, AR-LNT-010, DP-WPN-007 | [39 paths](02-data-parser-expansion.md#files-dp-wpn) |
| 199 | [DP-WPN-009] Test weapon fixture and identity edge cases | [parsers](02-data-parser-expansion.md) | DP-MAT-010, AR-LNT-010, DP-WPN-008 | [39 paths](02-data-parser-expansion.md#files-dp-wpn) |
| 200 | [DP-WPN-010] GATE import weapon definitions without personal side effects | [parsers](02-data-parser-expansion.md) | DP-MAT-010, AR-LNT-010, DP-WPN-009 | [39 paths](02-data-parser-expansion.md#files-dp-wpn) |
| 201 | [DP-EQP-001] Map equipment families and slot models per game | [parsers](02-data-parser-expansion.md) | DP-WPN-010, AR-LNT-010 | [31 paths](02-data-parser-expansion.md#files-dp-eqp) |
| 202 | [DP-EQP-002] Extract equipment and set identities | [parsers](02-data-parser-expansion.md) | DP-WPN-010, AR-LNT-010, DP-EQP-001 | [31 paths](02-data-parser-expansion.md#files-dp-eqp) |
| 203 | [DP-EQP-003] Extract set bonuses and effect text | [parsers](02-data-parser-expansion.md) | DP-WPN-010, AR-LNT-010, DP-EQP-002 | [31 paths](02-data-parser-expansion.md#files-dp-eqp) |
| 204 | [DP-EQP-004] Extract permitted main and substat pools | [parsers](02-data-parser-expansion.md) | DP-WPN-010, AR-LNT-010, DP-EQP-003 | [31 paths](02-data-parser-expansion.md#files-dp-eqp) |
| 205 | [DP-EQP-005] Extract equipment progression rules | [parsers](02-data-parser-expansion.md) | DP-WPN-010, AR-LNT-010, DP-EQP-004 | [31 paths](02-data-parser-expansion.md#files-dp-eqp) |
| 206 | [DP-EQP-006] Extract upgrade and salvage rules where verified | [parsers](02-data-parser-expansion.md) | DP-WPN-010, AR-LNT-010, DP-EQP-005 | [31 paths](02-data-parser-expansion.md#files-dp-eqp) |
| 207 | [DP-EQP-007] Extract equipment acquisition sources | [parsers](02-data-parser-expansion.md) | DP-WPN-010, AR-LNT-010, DP-EQP-006 | [31 paths](02-data-parser-expansion.md#files-dp-eqp) |
| 208 | [DP-EQP-008] Stage conflicting set and stat changes | [parsers](02-data-parser-expansion.md) | DP-WPN-010, AR-LNT-010, DP-EQP-007 | [31 paths](02-data-parser-expansion.md#files-dp-eqp) |
| 209 | [DP-EQP-009] Test equipment source variants and missing tables | [parsers](02-data-parser-expansion.md) | DP-WPN-010, AR-LNT-010, DP-EQP-008 | [31 paths](02-data-parser-expansion.md#files-dp-eqp) |
| 210 | [DP-EQP-010] GATE import shared equipment only | [parsers](02-data-parser-expansion.md) | DP-WPN-010, AR-LNT-010, DP-EQP-009 | [31 paths](02-data-parser-expansion.md#files-dp-eqp) |
| 211 | [AI-EQP-001] Define the no-new-UI equipment delivery boundary | [features](04-ai-feature-implementation.md) | AI-INV-010, DP-EQP-010, AR-LNT-010 | [23 paths](04-ai-feature-implementation.md#files-ai-eqp) |
| 212 | [AI-EQP-002] Unify weapon and equipment shared definition lookups | [features](04-ai-feature-implementation.md) | AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-001 | [23 paths](04-ai-feature-implementation.md#files-ai-eqp) |
| 213 | [AI-EQP-003] Validate multiple owned copies and stable instance IDs | [features](04-ai-feature-implementation.md) | AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-002 | [23 paths](04-ai-feature-implementation.md#files-ai-eqp) |
| 214 | [AI-EQP-004] Enforce valid character slot assignments atomically | [features](04-ai-feature-implementation.md) | AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-003 | [23 paths](04-ai-feature-implementation.md#files-ai-eqp) |
| 215 | [AI-EQP-005] Track current and target progression independently | [features](04-ai-feature-implementation.md) | AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-004 | [23 paths](04-ai-feature-implementation.md#files-ai-eqp) |
| 216 | [AI-EQP-006] Compute upgrade costs from verified canonical recipes | [features](04-ai-feature-implementation.md) | AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-005 | [23 paths](04-ai-feature-implementation.md#files-ai-eqp) |
| 217 | [AI-EQP-007] Add idempotent upgrade application and concurrency checks | [features](04-ai-feature-implementation.md) | AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-006 | [23 paths](04-ai-feature-implementation.md#files-ai-eqp) |
| 218 | [AI-EQP-008] Migrate legacy equipment names without data loss | [features](04-ai-feature-implementation.md) | AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-007 | [23 paths](04-ai-feature-implementation.md#files-ai-eqp) |
| 219 | [AI-EQP-009] Test account isolation transfer unequip and deletion constraints | [features](04-ai-feature-implementation.md) | AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-008 | [23 paths](04-ai-feature-implementation.md#files-ai-eqp) |
| 220 | [AI-EQP-010] GATE publish the tracking service contract | [features](04-ai-feature-implementation.md) | AI-INV-010, DP-EQP-010, AR-LNT-010, AI-EQP-009 | [23 paths](04-ai-feature-implementation.md#files-ai-eqp) |
| 221 | [DP-CHR-001] Map shared character IDs to existing story references | [parsers](02-data-parser-expansion.md) | DP-EQP-010, AR-LNT-010 | [40 paths](02-data-parser-expansion.md#files-dp-chr) |
| 222 | [DP-CHR-002] Extract character name rarity and classification | [parsers](02-data-parser-expansion.md) | DP-EQP-010, AR-LNT-010, DP-CHR-001 | [40 paths](02-data-parser-expansion.md#files-dp-chr) |
| 223 | [DP-CHR-003] Extract character release version and date precision | [parsers](02-data-parser-expansion.md) | DP-EQP-010, AR-LNT-010, DP-CHR-002 | [40 paths](02-data-parser-expansion.md#files-dp-chr) |
| 224 | [DP-CHR-004] Extract icon splash art and banner references | [parsers](02-data-parser-expansion.md) | DP-EQP-010, AR-LNT-010, DP-CHR-003 | [40 paths](02-data-parser-expansion.md#files-dp-chr) |
| 225 | [DP-CHR-005] Extract skills and passive descriptions | [parsers](02-data-parser-expansion.md) | DP-EQP-010, AR-LNT-010, DP-CHR-004 | [40 paths](02-data-parser-expansion.md#files-dp-chr) |
| 226 | [DP-CHR-006] Extract progression profiles and game-rule links | [parsers](02-data-parser-expansion.md) | DP-EQP-010, AR-LNT-010, DP-CHR-005 | [40 paths](02-data-parser-expansion.md#files-dp-chr) |
| 227 | [DP-CHR-007] Extract character upgrade costs and unlock requirements | [parsers](02-data-parser-expansion.md) | DP-EQP-010, AR-LNT-010, DP-CHR-006 | [40 paths](02-data-parser-expansion.md#files-dp-chr) |
| 228 | [DP-CHR-008] Preserve resources and manually curated guide links | [parsers](02-data-parser-expansion.md) | DP-EQP-010, AR-LNT-010, DP-CHR-007 | [40 paths](02-data-parser-expansion.md#files-dp-chr) |
| 229 | [DP-CHR-009] Test character variants aliases and incomplete pages | [parsers](02-data-parser-expansion.md) | DP-EQP-010, AR-LNT-010, DP-CHR-008 | [40 paths](02-data-parser-expansion.md#files-dp-chr) |
| 230 | [DP-CHR-010] GATE unify parsed characters across consumers | [parsers](02-data-parser-expansion.md) | DP-EQP-010, AR-LNT-010, DP-CHR-009 | [40 paths](02-data-parser-expansion.md#files-dp-chr) |
| 231 | [AI-CHR-001] Verify the existing shared catalog and collection baseline | [features](04-ai-feature-implementation.md) | AI-EQP-010, DP-CHR-010, AR-LNT-010 | [53 paths](04-ai-feature-implementation.md#files-ai-chr) |
| 232 | [AI-CHR-002] Connect parsed shared characters without duplicate story records | [features](04-ai-feature-implementation.md) | AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-001 | [53 paths](04-ai-feature-implementation.md#files-ai-chr) |
| 233 | [AI-CHR-003] Complete per-game attribute and progression validation | [features](04-ai-feature-implementation.md) | AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-002 | [53 paths](04-ai-feature-implementation.md#files-ai-chr) |
| 234 | [AI-CHR-004] Harden collection add remove favorite and target semantics | [features](04-ai-feature-implementation.md) | AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-003 | [53 paths](04-ai-feature-implementation.md#files-ai-chr) |
| 235 | [AI-CHR-005] Integrate domain equipment tracking into existing build state | [features](04-ai-feature-implementation.md) | AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-004 | [53 paths](04-ai-feature-implementation.md#files-ai-chr) |
| 236 | [AI-CHR-006] Keep shared editing and personal build saves separate | [features](04-ai-feature-implementation.md) | AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-005 | [53 paths](04-ai-feature-implementation.md#files-ai-chr) |
| 237 | [AI-CHR-007] Unify material cost and missing-data feedback | [features](04-ai-feature-implementation.md) | AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-006 | [53 paths](04-ai-feature-implementation.md#files-ai-chr) |
| 238 | [AI-CHR-008] Harden details dialog accessibility drafts and performance | [features](04-ai-feature-implementation.md) | AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-007 | [53 paths](04-ai-feature-implementation.md#files-ai-chr) |
| 239 | [AI-CHR-009] Test existing saves rule changes and cross-account behavior | [features](04-ai-feature-implementation.md) | AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-008 | [53 paths](04-ai-feature-implementation.md#files-ai-chr) |
| 240 | [AI-CHR-010] GATE accept character workflows on supported games | [features](04-ai-feature-implementation.md) | AI-EQP-010, DP-CHR-010, AR-LNT-010, AI-CHR-009 | [53 paths](04-ai-feature-implementation.md#files-ai-chr) |
| 241 | [DP-EVD-001] Inventory event details required by current consumers | [parsers](02-data-parser-expansion.md) | DP-CHR-010, AR-EVT-010, AR-LNT-010 | [15 paths](02-data-parser-expansion.md#files-dp-evd) |
| 242 | [DP-EVD-002] Extract event summaries artwork and source references | [parsers](02-data-parser-expansion.md) | DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-001 | [15 paths](02-data-parser-expansion.md#files-dp-evd) |
| 243 | [DP-EVD-003] Extract objectives stages and progression units | [parsers](02-data-parser-expansion.md) | DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-002 | [15 paths](02-data-parser-expansion.md#files-dp-evd) |
| 244 | [DP-EVD-004] Extract access requirements and related quests | [parsers](02-data-parser-expansion.md) | DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-003 | [15 paths](02-data-parser-expansion.md#files-dp-evd) |
| 245 | [DP-EVD-005] Extract rewards and participation metadata where supported | [parsers](02-data-parser-expansion.md) | DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-004 | [15 paths](02-data-parser-expansion.md#files-dp-evd) |
| 246 | [DP-EVD-006] Separate announced unknown and withdrawn dates | [parsers](02-data-parser-expansion.md) | DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-005 | [15 paths](02-data-parser-expansion.md#files-dp-evd) |
| 247 | [DP-EVD-007] Audit summoning banners and permanent modes per game | [parsers](02-data-parser-expansion.md) | DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-006 | [15 paths](02-data-parser-expansion.md#files-dp-evd) |
| 248 | [DP-EVD-008] Fix documented dynamic-source layout gaps with fixtures | [parsers](02-data-parser-expansion.md) | DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-007 | [15 paths](02-data-parser-expansion.md#files-dp-evd) |
| 249 | [DP-EVD-009] Test deduplication of file links titles and repeated cycles | [parsers](02-data-parser-expansion.md) | DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-008 | [15 paths](02-data-parser-expansion.md#files-dp-evd) |
| 250 | [DP-EVD-010] GATE validate two-month recurrence and dynamic coverage | [parsers](02-data-parser-expansion.md) | DP-CHR-010, AR-EVT-010, AR-LNT-010, DP-EVD-009 | [15 paths](02-data-parser-expansion.md#files-dp-evd) |

80 unfinished master tasks remain outside this batch. No filler tasks are generated if fewer than 250 remain.

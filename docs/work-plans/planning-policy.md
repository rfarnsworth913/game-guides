# Planning policy and accepted baseline

Updated 2026-12-28. Checkout: dev @ 40c23ef81e6fa1210da017096d956ac92639ad72.

## Execution order

1. Stabilize Game Overview types (AR-T01).
2. Stabilize the remaining shared types (AR-T02).
3. Settle type locations, constants and import boundaries (AR-T03).
4. Integrate the personal ESLint package (AR-LNT).
5. Continue with parsers, events, games and story guides.
6. Complete the remaining feature and go-live work after its gates.

All data-type tasks have Todoist priority p1. Other phases depend on AR-LNT-010. Completed task IDs and notes remain unchanged. Revised definitions are flagged for review instead of silently clearing history.

## Current project and branches

- Accept the current checkout and working tree as the starting point.
- Keep the existing branches. Do not merge, reset, delete or rename them to match a historical snapshot.
- Use main as the future production target.
- Preserve the existing NAS MongoDB deployment and its data.
- The app, parsers and deployment automation have not been deployed.
- Existing deployment does not imply that backup, security or recovery checks are complete.
- The refs below are local observations. This planning update did not fetch or verify remote GitHub settings.

| Observed ref | Commit | Upstream | Cached tracking status |
| --- | --- | --- | --- |
| ai | 53acebd | origin/ai | [behind 13] |
| ai-test | 53acebd | origin/ai-test | - |
| backup/ai-before-pipeline-20261019 | 53acebd | origin/ai-test | - |
| backup/dev-before-main-20261221 | af64e7c | - | - |
| backup/dev-before-pipeline-20261019 | bbba64e | origin/dev | [behind 220] |
| backup/main-before-pipeline-20261019 | 737a0a1 | origin/main | [behind 214] |
| delta-manager | e5b5370 | origin/delta-manager | - |
| dev | 40c23ef | origin/dev | [ahead 15] |
| main | 8691de3 | origin/main | - |
| master | 9070581 | origin/master | - |
| setup/ci-review | c93e9a3 | origin/setup/ci-review | [gone] |
| setup/connect-main-history | 5c8787a | origin/setup/connect-main-history | [gone] |
| setup/reconcile-ai | 7cd539f | origin/setup/reconcile-ai | [gone] |
| sync/dev-into-ai | ecd4215 | origin/sync/dev-into-ai | [gone] |
| themes-rework | 72e758b | - | - |
| origin | 8691de3 | - | - |
| origin/ai | 716189d | - | - |
| origin/ai-test | 53acebd | - | - |
| origin/delta-manager | e5b5370 | - | - |
| origin/dependabot/github_actions/actions-b95fd611be | a2cd615 | - | - |
| origin/dependabot/github_actions/actions-c1b28bbcaa | e08be0a | - | - |
| origin/dependabot/npm_and_yarn/angular-c99acf06b4 | 419bed8 | - | - |
| origin/dependabot/npm_and_yarn/angular-eslint-22.9.0 | b680cfc | - | - |
| origin/dependabot/npm_and_yarn/angular-eslint/builder-22.9.0 | 2a5e727 | - | - |
| origin/dependabot/npm_and_yarn/angular-eslint/eslint-plugin-22.8.0 | a0ed6b2 | - | - |
| origin/dependabot/npm_and_yarn/angular-fa15ab1621 | aa51ccb | - | - |
| origin/dependabot/npm_and_yarn/angular-fc7d4f1550 | 3a83b78 | - | - |
| origin/dependabot/npm_and_yarn/auth0/auth0-angular-2.18.0 | 53093a9 | - | - |
| origin/dependabot/npm_and_yarn/bootstrap-5.3.9 | f133a10 | - | - |
| origin/dependabot/npm_and_yarn/eslint-plugin-jsdoc-65.8.0 | e4c36c4 | - | - |
| origin/dependabot/npm_and_yarn/eslint-plugin-jsdoc-65.8.7 | 3420704 | - | - |
| origin/dependabot/npm_and_yarn/jsdom-31.2.0 | 2f955fb | - | - |
| origin/dependabot/npm_and_yarn/jsdom-31.3.0 | 5ccd612 | - | - |
| origin/dependabot/npm_and_yarn/mongodb-8.0.0 | ff0d0fa | - | - |
| origin/dependabot/npm_and_yarn/playwright-1.66.0 | 387939c | - | - |
| origin/dependabot/npm_and_yarn/playwright-1.66.1 | 5facf84 | - | - |
| origin/dependabot/npm_and_yarn/rxjs-7.8.2 | db16ca5 | - | - |
| origin/dependabot/npm_and_yarn/vitest-42f2e69636 | 78fcec0 | - | - |
| origin/dependabot/npm_and_yarn/vitest-70c42550c0 | b12202c | - | - |
| origin/dependabot/npm_and_yarn/vitest-a1640b2dbb | 745ae4c | - | - |
| origin/dev | 348525c | - | - |
| origin/main | 8691de3 | - | - |
| origin/master | 9070581 | - | - |

## Primary lint source

- Package: ../eslint-config-personal.
- Main exports: root, Angular and Angular templates.
- The current package also exports Jest rules. This app uses Vitest and Node tests.
- Add a scoped Vitest adapter. Do not apply the Jest preset to this app.
- The shared Angular preset currently targets app selectors. Retain this app's gg selectors through a scoped override.
- The shared root enables projectService. Reconcile it with this repo's per-project lint TSConfigs.
- Keep project-boundary rules as a local extension.
- Align installed package versions before adoption. The inspected sibling requests ESLint ^10.13.0 and optional angular-eslint 22.6.0; this app currently declares ESLint 10.11.0 and Angular lint packages 22.1.0.
- Pin a published version or immutable commit for CI. A parent-directory-only install is not a deployable dependency strategy.
- AR-LNT lists every shared-package file and application adapter file to update.
- No ESLint package installation or rule activation is performed by this planning update.

## File-list rules

- Each phase contains an expandable list of individual paths.
- Each task links to its phase file list.
- file-modification-plan.json maps every task ID to the same paths.
- Proposed new files are labelled. They are not created by plan generation.
- Consumer files require compatibility review. Only edit them when a contract change affects them.
- Data, uploaded artwork, dependencies, caches and Git internals remain in the coverage inventory. They are not code-refactoring targets.
- Update file lists before implementation adds a new path.

## Writing and preservation

- Use short task titles.
- Put separate actions in separate sub-bullets.
- Keep IDs stable.
- Keep user evidence inside the marked notes.
- Imported historical chapters retain their original wording and checklist states. They do not override this policy or create more active tasks.

# Repository file coverage

Generated 2026-12-09: 10670 file paths; 0 explicitly assigned fallback-review files; zero unassigned paths.

The scanner includes hidden and ignored directories and excludes every directory named node_modules. Git object paths, .env, database files and backup paths are counted without reading their contents. Symlinks are recorded but not followed outside the project. Access failures abort generation instead of claiming full coverage.

Generated build/cache data, backups, media and VCS internals receive lifecycle-review owners. These assignments do not authorize deletion or claim file-by-file code analysis is complete. [Every filename and owner](file-coverage.csv) is available for the relevant gate task.

| Kind | Files |
| --- | ---: |
| asset-or-sidecar | 1295 |
| database-or-backup | 192 |
| environment-contract | 2 |
| generated-or-cache | 2444 |
| maintained | 629 |
| planning-output | 32 |
| vcs-metadata | 6076 |

| Root | Files |
| --- | ---: |
| .angular | 46 |
| .dockerignore | 1 |
| .editorconfig | 1 |
| .env | 1 |
| .env.example | 1 |
| .git | 6076 |
| .github | 6 |
| .gitignore | 1 |
| .node-version | 1 |
| .vscode | 4 |
| CHANGLOG.md | 1 |
| README.md | 1 |
| angular.json | 1 |
| backups | 85 |
| coverage | 526 |
| dist | 76 |
| docs | 33 |
| eslint.config.js | 1 |
| package-lock.json | 1 |
| package.json | 1 |
| projects/common | 57 |
| projects/data-parser | 56 |
| projects/database | 107 |
| projects/guides-app | 1619 |
| projects/lib | 56 |
| projects/middleware | 103 |
| tmp | 1796 |
| tooling | 11 |
| tsconfig.json | 1 |

## Changes under completed review owners

No maintained-file changes under completed review owners were detected against the preceding generated snapshot.

This comparison uses size/mtime, not semantic hashes. For final acceptance use Git diffs and actual review; generated output changes are not treated as code changes. Follow-ups survive regeneration until the review owner is explicitly reopened. Record the follow-up decision in its notes before reopening.

# Game Guides

A multi-game progression workspace for Genshin Impact, Honkai: Star Rail, Wuthering Waves,
Zenless Zone Zero, and Arknights: Endfield.

## Start the application

```sh
npm install
npm start
```

`npm start` (also `npm run ui:start`) starts MongoDB, waits for the middleware API, then
launches Angular at **http://localhost:4200**. Ctrl+C stops the processes it started.
An already-running MongoDB instance is reused and is not stopped when the app exits.

The root `.env` is shared with the data parsers. The existing configuration is used without
modification. For a new checkout, copy `.env.example` to `.env` and set:

```dotenv
DB_CONN_STRING=mongodb://127.0.0.1:27017
DB_NAME=gamesData
DB_COLLECTION=games
MIDDLEWARE_PORT=3001
UI_PORT=4200
```

See the [environment configuration reference](docs/work-plans/03-go-live.md#reference-docs-environment-md) for all supported fields,
Auth0 editor access, defaults, parser overrides and troubleshooting. Do not commit your `.env`.

MongoDB is launched from `projects/database/mongod.exe` on Windows when present, otherwise
from `MONGOD_PATH` or `mongod` on PATH. The launcher uses the existing
`projects/database/mongod.cfg`; if absent, it uses `projects/database/db`. A configured
remote MongoDB instance must already be running. Startup checks port availability and
reports configuration/startup failures rather than silently launching a partial stack.

## Data storage

Each game has one document in the same MongoDB collection used by the parsers. The
middleware stores `gameId`, `version`, `gameConfiguration`, and a `content` object containing
the achievement, character, event, inventory, plan, story and team arrays. Existing catalog documents
migrate automatically at startup, with originals retained in `<DB_COLLECTION>_schema_v1_backup`.
See [game management](docs/work-plans/01-application-refactoring.md#reference-docs-game-management-md) for schema-v3 backups, workspace visibility and public shared-data behavior.
Parser events and version information are preserved. Honkai: Star Rail uses the parser's
existing document name, `Honkai Star Rail`.

- MongoDB stores game definitions: inventory items, characters, teams, plans, story steps,
  events, achievement categories, achievements, their descriptions/rewards, and ordering.
- Guests keep player state in localStorage. Signed-in players sync completion, owned quantities
  and targets to a separate MongoDB collection. Auth0 SDK sign-in uses public settings in `projects/lib/constants/auth0-config.constants.ts`, with editor access configured
  through the root .env; see [authentication setup](docs/work-plans/03-go-live.md#reference-projects-middleware-readme-md--authentication-and-account-progress).
  Without provider configuration, catalog/image edits are locked and guest completion still works.
- Existing `gg-workspace-v1` data migrates on the first successful connection. Missing
  catalog entries are added for editor accounts, existing server definitions win, and player progress moves to
  `gg-player-v1`. The old key is removed only after every game has migrated successfully.
- Settings & backups, in the avatar menu, exports both definitions and local progress.
  Import updates shared game definitions in MongoDB and player state in this browser.
  Multi-game imports save one game at a time; an error identifies possible partial success.
- Shared-data saves use revisions. A stale session is asked to reload instead of overwriting
  another session's edits. If the backend is unavailable, definition changes are not reported
  as saved. Completion changes on already-loaded data remain local.

Use the same frontend origin (hostname and port) to retain the same local player profile.
`localhost` and `127.0.0.1` have separate browser storage.

## Features

Choose a game to open `/games/:game/:page`. Each game owns its inventory, characters,
teams, planner, events, farming, story guide, and achievements. The dashboard summarizes
progress across games. Global and game dashboards share compact widgets, calendar tasks,
deadline lists, and permission-scoped summaries; see [dashboard design and data flow](docs/work-plans/01-application-refactoring.md#reference-docs-dashboard-redesign-md).
Material requirements are entered manually and farming shortages
are calculated against owned quantities.

Achievements support categories, reference links, descriptions, icon URLs, reward icons,
live search, collapse/expand, and drag ordering. Categories and achievements can be reordered
using drag handles or arrow keys; achievements can move between categories within a game.
Completing a plan removes its farming requirements without consuming inventory.

## Development and checks

| Command | Purpose |
| --- | --- |
| `npm test` | Standard suite: middleware type checking, API/security tests, frontend/account-sync tests, and parser tests |
| `npm run test:ci` | The standard checks with middleware, Angular and parser coverage reports under `coverage/` |
| `npm run test:security` | Run the backend authentication and authorization security tests alone |
| `npm start` / `npm run ui:start` | Launch the complete application |
| `npm run ui:only` | Angular only (requires middleware/database already running) |
| `npm run middleware:start` | Middleware only |
| `npm run db:start` | Start or reuse MongoDB |
| `npm run parser:start` | Run the existing data parsers |
| `npm run ui:build` | Production frontend build |
| `npm run ui:test -- --watch=false` | Frontend/store tests |
| `npm run middleware:check` | Middleware TypeScript check |
| `npm run middleware:test` | API validation and security tests |
| `npm run ui:e2e` | Type-check, build, and run browser integration tests with a disposable database, uploads, and browser profiles |

See [continuous integration](docs/work-plans/03-go-live.md#reference-docs-continuous-integration-md) for required branch checks, build/coverage artifacts, dependency auditing and one-time auto-merge setup.

Security tests are mandatory in `npm test`, discovered by the middleware's recursive `*.test.ts` discovery.
They cover Auth0 token signatures, issuer/audience/expiry and authorized client checks, legacy session regressions, editor permissions,
account isolation, and conflicting progress writes. Frontend tests also check account sync and guest
import isolation. The standard suite runs once, exits nonzero on failure, and needs no live provider
credentials or running MongoDB. VS Code's default test task runs the same command.

Run `npm run ui:e2e` separately with MongoDB available on `127.0.0.1:27017`, or set
`E2E_MONGODB_URI` to a test instance. It verifies signed-token validation, guest progress,
account restoration and isolation, editor permissions, shared edits, uploads, concurrent writes,
and SDK logout. Logging out clears browser credentials; previously issued JWTs remain valid until expiry.

The harness creates and removes a random test database, including its schema backups and private
progress, plus temporary uploads and isolated browser profiles. It does not read the normal `.env`.
The unused historical smoke scripts have been removed; the maintained suite lives in
`projects/middleware/e2e/`. See [browser integration](docs/work-plans/03-go-live.md#reference-docs-browser-integration-md) for setup,
coverage, and provider-login limitations. Legacy migration and parser preservation are covered
by the normal middleware/parser tests.

See [middleware documentation](projects/middleware/README.md) for the document schema and API.

See the [documentation index](docs/README.md) for maintained feature and operations guides.

Use the [deployment roadmap](docs/work-plans/03-go-live.md#reference-docs-deployment-roadmap-2026-11-24-md) for protected dev-to-main promotion, private NAS deployment, parser scheduling, friend review and eventual cloud launch. The [combined active Todoist CSV](docs/work-plans/active-250-todoist.csv) contains the current 250-task batch; the imported older roadmap is historical reference. These are planned steps, not claims that deployment automation is already configured.

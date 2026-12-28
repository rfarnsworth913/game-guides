# Game Guides

A multi-game progression workspace for Genshin Impact, Honkai: Star Rail, Wuthering Waves,
Zenless Zone Zero, and Arknights: Endfield.

See the [changelog](CHANGELOG.md) and [how to record a change](docs/operations/release-policy.md).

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
Stored achievement categories and achievements use the current shared definitions, with
stable IDs and array order. Workspace/API entries carry these definitions explicitly.
Older achievement import formats are rejected and require separate conversion. The retired
achievement migration command is no longer run at startup; existing backups are retained.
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
| `npm run parser:videos -- --headed` | Compare registered YouTube channels with their game story-guide links |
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


Endfield event imports now visit each listed event's wiki article and read its Druid infobox:

- `Type` supplies the event subtype; reviewed overrides and exclusions still apply.
- `Version` resolves through the version index when possible, then the linked release's explicit `Version number` field. Patch pages are cached across events.
- The infobox supplies banner artwork and the duration matching Endfield's configured server UTC offset. Published local times are converted to UTC without guessing dates.
- Recurring daily/weekly tasks retain their configured reset rules. Other games do not use this detail-page step.
- Run only event imports and objective discovery with `npm run parser:weekly -- --game=endfield --events-only`. Weekly runs default to a visible browser. Add `--skip-event-tasks` to skip discovery.
- After a live event sync, the weekly command scans eligible event pages with randomized 30–60 second navigation delays. If a source fails, discovery continues for games with a successful event listing and saved events. The weekly command still reports failure. Interruptions, dry runs, historical runs and unrelated source modes skip this step.
- Open **Content Review → Event Objectives** after a weekly scan. Select objectives within an event, edit titles and approve the selection. Ignore hides a proposal for this scan. Reject suppresses its ID on future scans. Approving writes a backup and appends the selected rows to the event.
- To refresh only the objective queue, run `npm run parser:event-tasks -- --live --publish`. Snapshot replay leaves the editor queue unchanged. A failed game scan retains its previous queue.
- The Markdown report is available in `tmp/event-tasks/all/review.md`. Filtered runs use the sorted game IDs as the folder name, for example `tmp/event-tasks/fgo,zzz/`.
- Preview with `npm run parser:event-tasks:import`. After review, use `npm run parser:event-tasks:import -- --apply --reviewed=<SHA256>` with the printed checksum. For filtered reports pass the same `--game=endfield` or comma-separated selection after `--` on both commands. The importer archives the reviewed JSON and backs up affected event arrays before writing.
- Blocked pages, unresolved versions and invalid durations are reported. Failed detail records are excluded from writes, preserving existing records for retry.
- Normal browser pacing and cache apply. `--capture-sources` includes event and release pages; offline `--replay-sources` needs those captures too.

The weekly parser now incrementally reviews regular uploads from the Videos tab of
`https://www.youtube.com/@arknightsendfieldEN` (official content),
`https://www.youtube.com/@Adsik-Slake` and `https://www.youtube.com/@draknus2009` (Endfield lore). It compares YouTube video IDs against Endfield story
links, including shared characters and events explicitly referenced by story content.

- `npm run parser:videos -- --headed` scans since the previous successful scan, stopping at known video IDs on each listing. It does not update events or versions.
- `npm run parser:videos -- --full-history --headed` traverses each listing to its end. Pagination waits 10-15 seconds between scrolls; separate page navigations retain 30-60 second delays; incomplete/stalled crawls fail without advancing the saved checkpoint.
- `--initial-history` resumes onboarding: it skips channels with saved successful history scans and can reuse complete listing captures from the explicit `--capture-sources` directory. `--full-history` still forces a fresh channel-history scan.
- Discovered uploads accumulate in `${DB_COLLECTION}_content_review`, separate from shared game content and player progress.
- Unmatched uploads appear in Content Review under their configured category: **Official videos**, **Lore videos** or **Community videos**. Editors decide whether they belong in the guide.
- The first incremental scan traverses to the end when no checkpoint exists. Full history covers publicly visible regular uploads on the Videos tab. Shorts and live-stream listings are excluded; private, deleted and inaccessible videos cannot be discovered. Failed scans retain the previous successful comparison.
- After a successful full-history scan, the channel leaves the Data Sources review queue. Unmatched videos remain available for individual review.
- `--dry-run` captures discoveries without database access, comparison or persistence. `--capture-sources=<directory>` retains raw page fixtures for replay.

Use `--video-source=endfield-official`, `--video-source=endfield-adsik-slake` or `--video-source=endfield-draknus2009` to run one channel. Each channel has an independent database record, Videos-tab checkpoint and review category. Without this flag, the weekly job processes all registered channels. Use `--game=endfield` or `--game=genshin` to restrict video scans to one game.

Genshin Impact also has 11 registered community channels (Zagorsek, hamelin_, two channel-ID sources, KKOMDASTRO, KieruArt, ProjectMons, Rawfler, SubutaiProduction, BranOnline and JordinaryYT). Video matches use that game's story collection; mixed-game uploads remain review candidates until an editor assesses relevance.

### Patch-triggered collectible discovery

Collectibles use game-defined categories, separate from achievements and story quests.
Shared definitions are typed as `GameDocument.content.collectibles`: categories have
stable IDs, names and collectible records with IDs, names and source URLs.
Personal collection/completion tracking and a collectible editing screen are not implemented yet.

- Configure sources and category names in `projects/data-parser/sources/collectibles.json`.
- Endfield Audio Records is configured as **Audio Logs**. No category enum is required.
- Normal weekly runs verify the released patch, then fetch each collectible source only if its successful patch checkpoint differs. The first run establishes a baseline.
- Collectible categories require a reference URL; configured categories use their source article. Item icons, locations and introduced versions are optional. A new patch scan retains previously captured item metadata and IDs by URL; it does not infer the introduced version from the scan patch.
- `npm run parser:collectibles -- --game=endfield --headed` runs only the version check and collectible comparison. It does not update events or scan YouTube.
- Unchanged patches reuse saved discoveries and recompute URL matches against the current collectible catalog without fetching the source again.
- Missing release metadata, future releases, failed extraction and failed persistence do not advance the checkpoint.
- Comparisons/checkpoints are stored in `${DB_COLLECTION}_collectible_review`, independently per game and source. The patch key uses the release URL/title and release date.
- Unmatched records appear in editor **Content Review ? Individual Content ? Collectibles / Audio Logs**. A successfully managed source is removed from the raw Data Sources queue.
- Discovery does not automatically insert shared catalog records or modify account progress. Review candidates before importing.
- Capture with `--capture-sources=tmp/parser-sync/collectibles`; use `--replay-sources=...` with `--dry-run` for offline extraction checks. Dry runs do not save checkpoints or claim a database comparison.


### Source review setup

- Discovery seeds are defined in `docs/work-plans/reference-data/delta-indexing-sources.json`. A saved capture is evidence for review, not proof that its records are missing from the application.
- Managed video definitions are shared by the parser and middleware in `projects/lib/constants/story-video-sources.constants.ts`.
- Every managed channel is visible in Data Sources until its initial history comparison succeeds. Successful channels leave that queue; unmatched videos stay in Individual Content.
- Collectible sources and game-specific category names are configured in `projects/data-parser/sources/collectibles.json`.
- Captures that failed remain visible as failed. Do not remove or mark a source successful solely because its URL is syntactically valid.
- Individual Content supports both **Needs comparison** (raw discoveries) and **Needs review** (managed comparison candidates).
- Initial channel scans can resume with `npm run parser:videos -- --game=genshin --initial-history --headed --capture-sources=tmp/parser-sync/genshin-youtube-sources`. Use a capture directory belonging to the intended onboarding run; complete captures are deliberately reused.

### Weekly story section comparisons

- `projects/lib/constants/story-page-sources.constants.ts` defines section-scoped sources, their game, review category and weekly schedule.
- Endfield **Echoes of War** extracts only **List of Stages**. Seasons, cycles, rewards, gallery entries and image-file links are excluded.
- Stage article URLs are compared with story rows, group/route headers, Markdown notes and shared character/event records referenced by the guide. Wiki URL encoding, spaces, fragments and tracking parameters are normalized.
- Stages whose wiki article does not exist remain explicit manual-review items. They are not assigned invented article URLs or marked missing by title.
- The normal weekly parser runs these comparisons. Use `npm run parser:story-sources -- --game=endfield --headed` to run them alone.
- Successful comparisons are stored in `${DB_COLLECTION}_story_source_review`. Unmatched stages appear under **End-Game Activities / Echoes of War stages** in Individual Content.
- A successfully onboarded source leaves Data Sources. Newly configured sources stay visible until their first successful comparison.
- Failed or empty extraction retains the previous successful comparison. Preview runs do not persist or claim a catalog comparison. Existing story definitions and player progress are never modified by discovery.

### Variety YouTube channels

`https://www.youtube.com/@eizenTV` is registered as `variety-eizentv` under **Various Games**. The weekly job scans its Videos tab once, using one checkpoint, and compares video URLs against every stored game's story guide and explicitly referenced shared character/event records. This includes future editor-created games. Shorts and live listings are excluded. Unmatched uploads remain unassigned editor review candidates; no game is guessed from the title, and no story content is inserted automatically.

- Initial history: `npm run parser:videos -- --video-source=variety-eizentv --initial-history --headed`
- Weekly/incremental: `npm run parser:videos -- --video-source=variety-eizentv --headed`
- The unfiltered weekly job includes variety channels. A `--game` filter restricts the job to that game's dedicated sources.

### Etchspace Salvage zone discovery

The weekly Endfield story-source job scans the **Zones** section of `https://endfield.wiki.gg/wiki/Etchspace_Salvage`. Each direct zone subsection becomes a candidate using its captured heading anchor. Comparison preserves that fragment: linking the activity page alone does not mark every zone as covered. Other sections and incidental body links are excluded. Missing hierarchy, missing anchors or an empty inventory retains the previous successful review.

Run `npm run parser:story-sources -- --game=endfield --headed` to refresh Endfield story sources, including Echoes of War stages. Results appear in Content Review under **End-Game Activities / Etchspace Salvage zones**. No guide content or player progress is changed.

`https://www.youtube.com/@FindingPurposes` is also a weekly multi-game story source (`variety-findingpurposes`). It uses the same global URL comparison and Videos-only policy as eizenTV, with a separate channel checkpoint. Run `npm run parser:videos -- --video-source=variety-findingpurposes --initial-history --headed` for initial history, or omit `--initial-history` for incremental updates. Unmatched videos appear under **Various Games / Community videos** for editor review.

### Game8 Endfield mission inventory

The weekly story-source job compares `https://game8.co/games/Arknights-Endfield/archives/526121` against Endfield story-guide URLs. It reads the **All Main Mission Chapters and Processes** table (including linked chapter headers) and the mission column of **All Operator Side Missions**. Operator profiles, mission-type index links, related guides and navigation are excluded. Side/exploration missions are linked to separate index pages rather than enumerated on this page; those indexes are outside this source's current coverage. No recursive crawling or title-based cross-wiki matching is performed.

Run `npm run parser:story-sources -- --game=endfield --headed`. Unmatched URLs appear under **Missions / Game8** in Content Review. Missing or empty required tables retain the previous successful review; no story content or player progress is changed.

### Findings collectible discovery

`https://endfield.wiki.gg/wiki/Findings` is configured as `endfield-findings` in `projects/data-parser/sources/collectibles.json`, under the **Findings** collectible category. It reads only the lists in **E-Files**, **Manuscripts**, and **Peculiars**. URL matching preserves article fragments so separate findings sharing an article remain distinct. Navigation and unrelated article links are excluded.

The existing released-patch checkpoint controls fetching: one successful capture per confirmed patch, with saved items compared against the current shared collectible catalog between patches. Failed/incomplete extraction does not advance the checkpoint. Run `npm run parser:collectibles -- --game=endfield --headed`. Unmatched findings appear in Content Review under **Collectibles / Findings**; they are candidates for review, not automatic catalog imports. Existing collection records and player progress are preserved.

`https://www.youtube.com/@GachaGamerYouTube` is a weekly multi-game source (`variety-gachagamer`) using the standard Videos-only crawler. It has one independent global checkpoint and compares video IDs across all stored story guides and their referenced shared records. Shorts, live listings and explicitly ignored videos are excluded. Run `npm run parser:videos -- --video-source=variety-gachagamer --initial-history --headed` for onboarding; omit `--initial-history` for incremental scans. Unmatched videos remain editor review candidates under **Various Games / Community videos**, without automatic game assignment or catalog imports.

`https://www.youtube.com/@GachaHubs` is a weekly multi-game source (`variety-gachahubs`). It uses the standard crawler with one global channel checkpoint and URL comparison across stored story guides. This channel explicitly includes both Videos and Shorts; live listings and explicitly ignored videos remain excluded. Videos and Shorts keep separate pagination checkpoints. Other channels retain the Videos-only default. Run `npm run parser:videos -- --video-source=variety-gachahubs --initial-history --headed` for initial history; omit `--initial-history` for incremental scans. Unmatched uploads appear under **Various Games / Community videos** for editor review.

`https://www.youtube.com/@1paimon/shorts` is registered as `genshin-1paimon` for Genshin Impact. Only its Shorts listing is scanned, with URL/video-ID comparison against story content. Live content remains excluded. Use `npm run parser:videos -- --video-source=genshin-1paimon --initial-history` for initial history; omit `--initial-history` for weekly incremental updates.

The Genshin Archon Quest index (`genshin-archon-quests`) compares named acts from the Teyvat Storyline and Interludes tables with stored story URLs. It fetches the index once per confirmed released patch, then reuses the saved list for subsequent comparisons. Character appearances, prerequisites and navigation tables are excluded. Run `npm run parser:story-sources -- --game=genshin --headed` to check it independently of event and video parsing. Failed captures retain the previous successful comparison.

### Character gear data sources

- `npm run parser:gear -- --game=endfield,genshin --headed` scans only equipment sources and checks released versions.
- The regular weekly parser also checks these sources. Gear pages are fetched once per released patch; later runs reuse the saved inventory and compare URLs again.
- Endfield: Gear ? Armor, Gloves and Kit lists. Genshin: Artifact ? Artifact/Sets, plus detail pages for pieces whose slot is not established by the set list.
- Shared records contain name, URL, maximum rarity, slot, original icon URL, local icon path, set membership and piece-count bonuses.
- Data is stored in `<DB_COLLECTION>_gear_source_review`, keyed by game/source. Missing or incomplete equipment appears in editor Content Review. This does not import items into inventory or change personal equipment/counts.
- Icons use `<PARSER_IMAGES_PATH>/<game-name-slug>/icons`. The default root is `projects/guides-app/src/assets`; the game folders are `arknights-endfield` and `genshin-impact`.
- Icons are converted to WebP with stable URL-based IDs. Existing downloaded icons are reused. Failed downloads are flagged in `missingFields` and retried on subsequent runs without repeating a same-patch page crawl.
- Use `--capture-sources=<folder>` to retain raw page JSON/HTML. `--replay-sources=<folder> --dry-run` tests extraction without database or image writes.
- Source failures preserve the last successful patch checkpoint. Unknown metadata is flagged rather than guessed. Set bonuses can be empty for equipment that has no set effect.

If Windows-trusted HTTPS sources fail with `UNABLE_TO_VERIFY_LEAF_SIGNATURE`, set `NODE_USE_SYSTEM_CA=1` in the parser scheduler environment (Node 26), then rerun. TLS verification stays enabled; do not set `NODE_TLS_REJECT_UNAUTHORIZED=0`. Saved same-patch gear data retries missing icons without a new gear crawl.

Endfield image downloads are paced and respect HTTP 429 `Retry-After`. A rate-limited host is held for the run rather than repeatedly requested. Existing icons remain usable; missing icons stay flagged for a later retry.

### Event definitions and imports

- `Event` in `projects/lib/types/events.type.ts` is the single shared event contract.
- Parsers emit `classification`, `schedule`, and optional `content` directly. Calendar/editor code reads that same definition; flat event-type/date/reset projections are no longer supported.
- Imports validate the complete result before an optimistic-concurrency write. Invalid schedules or completion links leave existing records untouched.
- Repeating activities keep a stable ID and one current occurrence. Daily, weekly and monthly resets advance on catalog reads/imports; monthly reset days clamp to the last day when necessary.
- `Custom` periods use explicit source/editor dates. They do not advance automatically. One-time history and editor-authored objectives are retained.
- HSR Currency Wars and Simulated Universe use reciprocal weekly completion links. Links only apply within the same game and matching cycle.
- The completed event migration/cleanup commands and unused pre-sync parsers have been retired. Existing database backups and migration reports remain available for recovery; they are not runtime dependencies. Restore older data into a separate database for investigation rather than feeding old event shapes into the application.
- Read-only `_eventProgressAliases` remain outside event definitions to recover current-cycle progress from older browser profiles. Account completion does not depend on these mappings. Recovery preserves activity timestamps and never restores a previous cycle.
- Content Review → Individual Content → Events / Classification lists classifications and schedules requiring editor review.

Event schedule validation is shared by the editor, middleware catalog writes and parser imports:

| Recurrence | Required settings |
| --- | --- |
| None | No reset clock, weekday, month day or linked-event reference. Dates may be unset. |
| Daily | Reset clock, including integer hour, minute, second and UTC offset in minutes. |
| Weekly | Reset clock and weekday (0 = Sunday through 6 = Saturday). |
| Weekly linked | Weekly settings plus an existing, different weekly-linked event in the same game. Reset clock, weekday and occurrence dates must match. Reciprocal completion links are allowed. |
| Monthly | Reset clock and month day 1?31. Days absent from a month clamp to that month's final day. |
| Custom | Explicit start and end dates, maintained by the parser/editor. An optional clock interprets date-only boundaries; it never triggers automatic rollover. |

Fields incompatible with the selected recurrence are rejected. Server offsets describe the configured game server, independently of the browser timezone. The event editor prefills automatic clocks only from existing game configuration, shows actionable errors and disables saving incomplete schedules. Parser imports validate the full result before writing; invalid input retains existing events.

Run `npm run middleware:event-schedule-audit` for a read-only audit of all stored schedules and completion links. The command reports per-game issues and exits unsuccessfully when any are found. The December 6, 2026 audit is recorded in `docs/work-plans/reference-data/event-schedule-audit-2026-12-06.json`: 268 events, 31 automatic schedules, 11 source-managed Custom schedules, and no issues or data repairs required.


### Story Checklist Grid

Story content rows support optional Checklist Grid sub-templates with independent player completion, compact responsive columns and editor bulk entry tools. See the [usage and implementation report](docs/README.md#story-checklist-grid). Existing content requires no migration.

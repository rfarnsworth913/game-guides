/** Permanent task IDs: never renumber a section or reuse an ID for different work. */
export const documents = [
    { id: 'application', file: '01-application-refactoring.md', title: 'Application Refactoring', purpose: 'Refactor the existing application from its game document contracts outward. Preserve identities, stored content and personal progress; change structure through tested adapters and reversible migrations, not a replacement application.' },
    { id: 'parsers', file: '02-data-parser-expansion.md', title: 'Data Parsers Refactoring / Expansion', purpose: 'Extend the active synchronization pipeline to shared materials, weapons, equipment, characters, detailed events and content deltas. Reuse existing registries and import safeguards. A successful scrape of configured pages is not proof of complete game coverage.' },
    { id: 'launch', file: '03-go-live.md', title: 'Go-Live and Maintenance', purpose: 'Establish trustworthy delivery, private NAS operation and crawler automation, then selectively publish shared data and deploy externally. The NAS remains LAN/VPN-only. There is no permanent staging environment; use disposable CI and restore targets.' },
    { id: 'features', file: '04-ai-feature-implementation.md', title: 'AI Implementation of Features', purpose: 'Close verified feature gaps after contract and ingestion work. Inventory, characters, equipment copies, teams and farming already have implementations; retain working behavior and extend missing capabilities. New weapon/equipment work in this plan is domain/API/test work, with no new UI.' },
];

// Each row is Title | observable acceptance criteria. Shared scopes include tests and sibling styles/templates.
// IDs below are position-based within each section: append rows only. Never insert,
// reorder or remove a row in place; retire IDs explicitly before changing the catalog shape.
const sections = [];
function section(document, key, title, rank, scopes, after, rows, completed = []) {
    const parsed = rows.trim().split('\n').map(row => row.trim().split(' | '));
    if (parsed.some(row => row.length !== 2)) throw new Error(`Malformed task in ${key}`);
    sections.push({ document, key, title, rank, scopes, after, tasks: parsed.map(([title, doneWhen], index) => ({
        id: `${key}-${String(index + 1).padStart(3, '0')}`, title, doneWhen,
        priority: /gate|backup|restore|isolation|security|migration|protect|rollback/i.test(title) ? 1 : 2,
        completed: completed.includes(index + 1),
    })) });
}

section('application','AR-T01','01 - Data Types: Game Overview first',10,
    ['projects/lib/types/games.type.ts','projects/lib/types/version.type.ts','projects/common/workspace/game-overview.ts','projects/middleware/src/modules/documents'],[],`
Record the existing GameDocument and GameRegistration baseline | Source inspection confirms gameId, version, gameConfiguration, content, GameRegistration and public/editors visibility in games.type.ts; this records the shell, not completion of the full refactor.
Document the game configuration ownership boundary | One diagram maps persisted GameDocument, API GameRegistration and derived navigation/dashboard models without duplicating game identity.
Replace unknown game content arrays with domain contracts | Every GameDocument.content key uses an agreed shared definition type or explicit adapter; no unchecked unknown-to-domain assertions remain at its consumers.
Separate omitted features from empty enabled features | Round-trip fixtures distinguish a disabled missing feature from an enabled feature with zero records; disabling preserves previously stored content.
Normalize game and feature visibility semantics | Shared types and API validators use public/editors consistently; the redundant feature field agrees with its record key or is deprecated with a migration.
Specify revision and schema version meanings | Configuration revision, content revision, parser source version and schema migration version have separate names and concurrency semantics.
Keep game version values as strings | Tests preserve 1.0, 1.10, named updates and unavailable release dates without numeric coercion or invented values.
Design a reversible game-document migration | A dry-run report, backup manifest, identifier map, rollback path and idempotence test cover old/new representations before any real database write.
Align game document runtime validation and serialization | Validators reject malformed feature keys, IDs and visibility; persistence and API fixtures round-trip the same typed document.
GATE review every Game Overview contract consumer | All assigned file-coverage rows are reviewed, generated types compile, migration fixtures pass and data-types-tracker.md records review status for the agreed contracts.
`,[1]);

section('application','AR-T02','02 - Data Types: shared content and account contracts',20,
    ['projects/lib/types','projects/lib/enums','projects/common/player','docs/work-plans/data-types-tracker.md'],['AR-T01-010'],`
Inventory every shared type and declaration export | The type checklist lists every type file and exported declaration, its owner, supporting constants/validators and known consumers.
Split shared definitions from personal instances | Character, equipment, inventory, team, plan and event contracts identify public shared fields versus account-owned values and prohibit mixed-owner persistence.
Name canonical material and inventory contracts | Stable material definitions, quantities, currencies, categories and recipes have explicit types; legacy Entry projections are documented as adapters.
Name weapon and equipment definition and instance contracts | Shared weapon/equipment types reuse existing EquipmentDefinition and owned-copy identities while allowing game-specific progression rules.
Normalize character definition and collection contracts | Shared identity, attributes, artwork and skills are distinct from ownership, current/target progression and equipment assignments. Round-trip incomplete imports through unrelated saves. Preserve source metadata, artwork, role IDs and review flags when rarity is unknown.
Normalize event definition and occurrence contracts | Separate broad type, configurable subtype, recurrence, availability and retention. Distinguish shared definitions, cycles, reset clocks and personal assignments. Canonical Event migration is implemented. Review remaining classification mappings and guest-progress recovery without reintroducing flat event adapters. Reuse canonical content groups and rows.
Normalize quest group route and completion contracts | Row, header and route IDs, requirements, progression roles and optional completion fields retain existing saved identifiers.
Normalize team plan farming and dashboard contracts | Each model explicitly distinguishes editable data, account goals and derived projections; computed shortages/progress are not new authoritative quantities.
Validate account revision and conflict response contracts | Request/response types include revision semantics and recoverable conflicts without accepting user-supplied ownership as authority.
GATE publish the shared content contract map | All assigned lib/type and player files have reviewed ownership, runtime-validator links and consumer examples; compatibility fixtures preserve old saves.
`);

section('application','AR-T03','03 - Data Types: location, constants and runtime boundaries',30,
    ['projects/lib/constants','projects/lib/enums','projects/lib/types/index.ts','projects/common','tsconfig.json','tooling/eslint'],['AR-T02-010'],`
Agree domain folder and naming conventions | A short decision records where declarations, constants, pure functions, adapters, repositories and Angular presentation types belong.
Move declarations into owned lib domains incrementally | Moves retain temporary export shims where needed and avoid importing Angular or middleware runtime code into shared declarations.
Separate compatibility Entry from canonical models | Each Entry consumer is classified and converted through an explicit adapter; deleting the compatibility type is a later evidence-based decision.
Consolidate duplicate constants and enum terminology | Feature names, event types, icons, date formats, category labels and color tokens have one documented authority per concern.
Review type barrels and import cycles | Public exports have a deliberate surface; a cycle check and project-boundary tests prevent accidental backend/frontend coupling.
Make boundary validation authoritative | JSON, browser storage, database reads and parser payloads enter through validators rather than TypeScript casts alone.
Replace unsafe any and misleading unknown casts | Each replacement narrows external values with tested predicates; unresolved external payloads remain explicitly unknown until validated.
Keep per-game rules data-driven | Levels, slots, attributes and progression costs reference shared game rules rather than UI conditionals or fabricated universal defaults.
Update aliases build configs and type-check scopes | @lib/@common aliases resolve consistently in Angular, middleware, parser, tests and packaged builds.
GATE close the declaration and constants pass | All assigned declaration/constant/helper files are covered, type checklist statuses have evidence, and lint/type/build checks pass without suppressing type-aware rules.
`);

section('application','AR-PAR','04 - Data Parsers: refactor the existing pipeline',50,
    ['projects/data-parser','projects/common/events','projects/lib/types/data-file.type.ts','projects/lib/types/data-collections.type.ts'],['AR-T03-010'],`
Record active sync versus legacy parser entry points | main.ts delegates to sync/runner.ts. Unused legacy/parsers has been removed; record the active adapters, fixture coverage and retained browser executable dependencies.
Centralize parser configuration and capability schemas | Every configuration file maps to a registered game, source list and declared supported capabilities; unknown games fail explicitly.
Separate browser acquisition from extraction | Saved source documents can be parsed without network access and extraction functions return structured outcomes.
Separate normalization reconciliation and persistence | Adapters emit canonical candidates; reconciliation produces a reviewable change set before import applies it.
Unify version and release-date extraction | Configured adapters preserve source meaning, region and precision; absence is reported instead of substituting another version kind silently.
Make recurring generation deterministic | A supplied clock/server calendar generates two months reproducibly, with boundary tests and no duplicate occurrences. Verify one Endfield Daily Activities and Weekly Routine per reset. Check the FGO weekly mission link. Confirm four weekly tasks and alternating Expansion Drills and Extreme Peak resets for Girls Frontline 2.
Protect catalog and personal data during imports | Parser writes cannot modify personal progress, manually owned fields or unrelated shared features; recurring retention is explicitly bounded.
Make partial source coverage visible | Empty, blocked, malformed, unpublished and genuinely no-current-events outcomes have different report states and exit policies.
Retire legacy parser code only after parity evidence | Each legacy file has a mapped replacement, fixture parity or explicit retirement reason; remove unused dependencies only after reference checks.
GATE review every parser file and script | All assigned parser/config/Docker/test files are reviewed; fixtures, type checks, parser browser checks and dry-run preservation tests pass.
`);

section('application','AR-EVT','05 - Events Management',60,
    ['projects/common/events','projects/lib/types/events.type.ts','projects/lib/types/data-collections.type.ts','projects/lib/types/story-template.type.ts','projects/lib/types/story-group.type.ts','projects/lib/types/player-progress.type.ts','projects/lib/constants/event-schedules.constants.ts','projects/lib/enums/event-types.enum.ts','projects/middleware/src/modules/events','projects/guides-app/src/app/features/games/activities/events'],['AR-PAR-010'],`
Map event definitions occurrences and story references | A single identity map explains dashboard, calendar and story placements without creating duplicate completion records.
Centralize date precision and server-day semantics | Distinguish availability timestamps, labeled calendar dates, server reset clocks and personal assigned dates. Document current 23:59 date-only display behavior. Test DST, server offsets and inclusive boundaries. Renaming EventSchedule must preserve serialized metadata. Test biweekly anchors, reset boundaries and schedule audits against parser output.
Unify event classification and source normalization | Choose one canonical enum authority for stable classifications. Map per-game and per-source labels without guessing unknown subtypes. Keep recurrence and deletion policy independent. Preserve ZZZ aliases and distinct event occurrences.
Make balanced scheduling a shared pure service | Dashboard and calendar use the same persisted assignments, explicit rebalance operation, manual pins and weekday preference semantics. Check seven-day lead times against short windows, daily limits and manual assignments.
Stabilize completion updates and conflict recovery | Checking one item preserves other rows, schedule assignments and component identity; concurrent account writes recover without retry loops.
Normalize filter and calendar preference persistence | Game scope, categories, date range, status, balance settings and schema-versioned localStorage restore consistently.
Separate event view models from account write models | Calendar/list/dashboard projections do not accidentally persist computed progress, presentation flags or sorting state. Verify game artwork fallbacks, subtype icons, countdown alignment and display toggles in both themes.
Harden event reconciliation migrations | Completed event migration commands are retired. Preserve backups, canonical IDs and read-only guest-progress aliases. Test current-cycle rollover and retain non-repeating definitions; do not recreate pruning of one-time events.
Consolidate event tests and browser scenarios | Shared fixtures cover active/upcoming/expired, partial objectives, recurring resets, timezone edges and stable navigation.
GATE review every events-management file | All assigned shared/backend/frontend event files have owners and evidence; current regression suites and calendar browser checks pass.
`);

section('application','AR-GAM','06 - Games Management',70,
    ['projects/common/workspace','projects/middleware/src/modules/games','projects/middleware/src/modules/game-library','projects/guides-app/src/app/features/workspace/game-library','projects/guides-app/src/app/features/administration/game-configuration','projects/guides-app/src/app/core/state/game-navigation.ts'],['AR-EVT-010'],`
Consolidate game registry and configuration adapters | Game creation/update/read paths use the canonical contracts while retaining stable gameId and old document compatibility.
Audit editor-only publication configuration | Editors control game/feature visibility; shared data remains public as intended and route visibility is not mistaken for data confidentiality.
Separate personal library state from shared game state | Pins, favorites, collections, recently visited and last progression position update only their owning account records.
Unify feature-aware navigation and route guards | Enabled visible features consistently determine sidebar links, library shortcuts, dashboard sections and unsupported-route behavior.
Remove duplicate game metadata projections | Names, genres, icon, banner and highlight colors resolve from one registry through explicit read models.
Refactor game editor validation and upload save boundaries | Create/edit, deferred media, fixed-height tabs and retry/cancel behavior remain consistent and tested.
Serialize personal library saves across tabs | Visits and preferences merge by intent and revision; repeated 409 writes and stale full-snapshot overwrites are prevented.
Audit game lifecycle reference preservation | Removing or disabling a game/feature has documented reversible behavior for catalogs, images, favorites and personal progress.
Align game collection list search and sorting models | Shared selectors, alpha ordering, accessible keyboard switching and bounded recent lists use one tested navigation contract.
GATE review every game-management consumer | Assigned game registry, navigation, manager, library and persistence files have passing account-isolation and feature-visibility evidence.
`);

section('application','AR-ST1','07 - Story Guides: content and progression',75,
    ['projects/common/quests','projects/lib/types/story-content.type.ts','projects/lib/types/story-group.type.ts','projects/lib/types/world-quest.type.ts','projects/middleware/src/modules/documents/stories'],['AR-GAM-010'],`
Map canonical content and story placement identities | Shared characters/events, quest records and chronological placements have separate stable IDs and explicit links. Validate parentRowId within one group. Reject missing parents, nested grandchildren and grids below child quests.
Consolidate template-to-domain adapters | Main, character, world, patch, lore, event, endgame and divider templates project shared contracts without duplicating editable records.
Centralize completion totals and eligibility | Manual headers, automatic headers, routes, alternatives, optional and untracked rows calculate consistently without double counting. Count child quests once. Test grid inclusion settings, route assignment and preserved completion after parent removal.
Make requirements lookup use canonical references | Main quest/group headers and individual quests are searchable by title; unresolved IDs preserve readable fallback text. Review chainRequirements and older quest references. Suppress duplicate prerequisites while retaining unique links and notes.
Specify branching route rules and reversibility | Header/route metadata, any/all rules, optional objectives and disabling tracking preserve saved history and traditional defaults.
Isolate template conversion and preserved-content logic | Switching and undoing templates preserve incompatible fields deliberately; explicit removals stay removed after repeated save/reload.
Unify character and event reference editing | Editing a referenced shared record updates the canonical definition while placement order and account completion remain independent.
Remove obsolete sub-quest and split-note behavior safely | Legacy fields are inventoried and adapted; removal follows fixtures and backups rather than dropping historical data.
Validate catalog reference graphs on the server | Cross-game links, missing targets and invalid requirement cycles are reported without inventing access conditions.
GATE close story contract and progression migration | Every assigned shared story/validator/migration file is reviewed and old/new fixture totals, IDs and completion histories agree.
`);

section('application','AR-ST2','08 - Story Guides: editor, templates and navigation',76,
    ['projects/guides-app/src/app/features/games/guides/story','projects/common/dashboard/story-progress.ts','docs/story-navigation.md'],['AR-ST1-010'],`
Split the oversized story editor by responsibility | Overview, Template Details, groups, rows, requirements and route editing have owned components with a single parent draft/save boundary. Test isolated requirement drafts, linked descriptions, keyboard ordering and cancellation. Block parent saves during unfinished edits.
Share content row and header presentation consistently | Every template uses the same source identifiers, checkbox, patch badge, subtype, requirements and notes alignment rules. Check the shared quest editor, child quest controls and Checklist Grid menu. Verify parent moves keep children together and deletion retains independent rows.
Keep shared selector configuration centralized | Image and dropdown presets replace local variants; pending uploads survive panel switches and failed saves. Verify embedded banner legends, group icon previews, sidebar defaults and reference URL actions.
Make navigation reflect page order and hash links | Top-level patch/main quests and ordered secondary content support right-click/new-window links and no empty expand controls.
Stabilize scroll position and active-section detection | Viewport-based highlighting and drag/drop centering coexist with collapsed navigation and the compact header.
Preserve DOM identity during completion saves | Stable keys and targeted state updates prevent unrelated header/row flicker across templates and routes.
Consolidate story search and completion filters | Current-game search, incomplete-only rules, suggestions and keyboard handling preserve the same eligibility model.
Audit light dark and responsive template styling | Header contrast, image credits, text shadows, full-width distinctions and reduced-motion behavior match shared tokens. Review Group Settings switches, expandable requirement rows and nested editors at mobile widths.
Replace brittle browser selectors with behavior contracts | E2E scenarios use accessible names or stable test hooks; visual assertions target meaningful layout behavior.
GATE review every story UI and associated style file | All assigned template/component/spec/style files pass legacy-save, keyboard, mobile, cancellation and completion regression scenarios.
`);

section('application','AR-OTH','09 - Remaining application features and shared UI',145,
    ['projects/guides-app/src/app/features','projects/guides-app/src/app/shared','projects/guides-app/src/app/core','projects/guides-app/src/app/layouts','projects/common/inventory','projects/common/farming','projects/common/characters'],['AR-ST2-010'],`
Refactor authentication and transport ownership | Auth0 recovery, token handling, HTTP errors, request cancellation and retry policy have one explicit owner with no authentication bypass.
Split workspace state into domain facades | Shared catalog data, personal progress and UI preferences use typed boundaries and avoid full-layout replacement on small writes.
Refactor global and game dashboards into read models | Continue Playing uses progression timestamps; task completion preserves stable cards and common scheduling assignments.
Refactor inventory and equipment adapters | Existing quantities, owned copies, recipes and assignment APIs consume canonical contracts without redesigning their working UI.
Refactor character collection and rules adapters | Shared definitions, personal progression, game rules and image references are separated and tested through current dialogs.
Refactor team and planner state adapters | Membership, owned assignments and goals remain account-specific; derived plan totals are not saved as shared content.
Refactor farming source and cost calculations | Sources, availability, transition costs and missing-data diagnostics share pure helpers with inventory and characters.
Audit every remaining Angular component and utility | All assigned app/core/layout/shared/feature files receive a retain/refactor/remove decision including pipes, directives, assets hooks, specs and styles.
Consolidate application accessibility and design primitives | Shared dropdowns, checkboxes, dialogs, loading states, focus and keyboard interactions replace remaining divergent controls.
GATE close remaining runtime and UI refactoring | All assigned common/runtime/frontend files pass isolated domain tests, application build and representative browser regressions.
`);

section('application','AR-OPS','10 - Remaining repository files, tooling and recovery',155,
    ['tooling','.github','docs','projects/database','projects/middleware','projects/guides-app/src/assets','.env.example','package.json','angular.json','tsconfig.json'],['AR-OTH-010'],`
Audit tooling aliases lint and test runner configuration | Every maintained configuration/tooling file has an owner; build/type/lint/test tasks use consistent project boundaries and direct dependencies.
Audit root project and editor configuration | Package scripts, lockfile, Node/npm declarations, Angular configs, tsconfigs, editor settings and ignores have a retain/refactor/remove decision.
Reconcile all documentation with implemented behavior | Each documentation/changelog file is current, superseded with a link, or retained as dated evidence; completed work is not rewritten as future work.
Audit environment contract without exposing secrets | Every .env.example key has a consumer/default/scope entry; live .env contents remain private and are never copied into plans or exports.
Audit database binaries backups and migrations | Binary/data/backup paths are accounted for as operational assets; retention and recovery are reviewed without modifying live data during cleanup.
Audit every image asset and sidecar | Local assets, metadata, DB-owned references, licenses and orphan candidates are reconciled; absence from code alone never authorizes deletion.
Audit VCS metadata and branch housekeeping | .git internals are inventory-only managed artifacts; review hooks/attributes/branch policy without hand-editing objects, refs or logs.
Audit ignored generated output and local caches | dist, coverage, tmp and .angular files have lifecycle/retention rules; generated artifacts are accounted for rather than refactored as source code.
Resolve unassigned files and record refactoring debt | The complete file inventory has zero unassigned rows; new or changed maintained files under completed scopes create explicit follow-up work.
GATE rebuild the whole application from a clean checkout | npm ci, lint, full tests, production build and disposable browser integration pass; all file coverage owners and type checklist updates are recorded.
`);

section('parsers','DP-CON','01 - Ingestion contracts and source capabilities',51,
    ['projects/data-parser/src/sync','projects/data-parser/config','projects/data-parser/src/services','projects/lib/types'],['AR-PAR-010'],`
Record the active eight-game parser baseline | Source inspection records runner, profiles and canonical version/events/recurrence commands. Unused legacy parsers are removed; historical live reports remain dated evidence, not current success claims.
Create a game by capability coverage matrix | Record version, recurrence, materials, weapons, equipment, characters, collectibles, video discovery, event details and delta support. Distinguish captured evidence, URL comparison and approved imports. Scope variety channels globally without duplicating scans per game.
Define canonical ingest records and provenance | Imported candidates carry game ID, source ID/URL, region/language, fetched time, source revision and transformation version outside personal progress.
Define stable external-to-canonical ID mapping | Renames, punctuation changes, aliases and localized titles resolve to stable identities instead of generating new records on each scrape.
Define per-field import ownership and editor locks | Source-owned, manually curated and derived fields have explicit merge precedence; parser reruns preserve editor overrides.
Define run manifests and reviewable change sets | Dry runs produce adds, updates, unchanged, unresolved and retirement candidates with counts, reasons and affected references.
Version source schemas and extraction fixtures | Retain dated raw captures and fixture schemas. Test wiki headings, anchored zones, collectible list links and Game8 chapter headers. Missing sections or pagination failures must retain successful checkpoints. Exclude configured reference sections.
Add selective capability CLI and validation | Commands can target games/capabilities and validate config before network or DB access; unsupported selections fail clearly.
Extend runtime validation and storage adapters | Schema validation rejects malformed candidates and imports through canonical game contracts rather than unknown arrays.
GATE prove additive import isolation | Fixture and disposable-DB runs show idempotence, no personal writes, preservation of unrelated fields and safe rollback manifests for each capability.
`,[1]);

section('parsers','DP-MAT','02 - Materials data parsing',80,
    ['projects/data-parser/src/sync','projects/lib/types/inventory.type.ts','projects/common/inventory','projects/common/farming'],['DP-CON-010'],`
Select and record authoritative material sources | Each game has reviewed source/licensing/locale coverage and an explicit unsupported status where no reliable source is available.
Extract material identities and metadata | Canonical IDs, English names, descriptions, rarity, category, stack rules and source URLs are validated without inventing absent values.
Extract material artwork and attribution references | Image URLs/credits link to existing asset infrastructure with a controlled download/cache policy and no personal media writes.
Extract currency and experience material semantics | Currencies, EXP items and generic materials are distinguished with exact quantity/unit representations.
Extract acquisition source mappings | Many-to-many material/source relationships include locations and URLs; unknown locations remain visible as unknown.
Extract crafting and conversion recipes | Inputs, outputs, currency costs, quantities and unlock references use existing material IDs and reject cycles/ambiguous identities.
Extract availability and reset metadata | Weekdays, server regions, reset calendars and exceptions retain provenance and do not use machine-local assumptions.
Stage material additions and updates for review | Field diffs respect manual category overrides, stable IDs and currently referenced recipes and plans.
Test material parsing across supported layouts | Saved fixtures cover pagination, missing rarity, renamed items, duplicate sources and unsupported schedules.
GATE import materials without changing inventory counts | Repeated disposable imports are no-ops after first application; user quantities, equipment copies and recipe references remain intact.
`);

section('parsers','DP-WPN','03 - Weapons data parsing',90,
    ['projects/data-parser/src/sync','projects/lib/types/equipment.type.ts','projects/common/characters'],['DP-MAT-010'],`
Map per-game weapon systems and terminology | Weapons, light cones, W-Engines and equivalent systems map through configured definitions; non-applicable games are explicit.
Extract weapon identity rarity and allowed types | Definitions retain stable IDs, display labels, base metadata, artwork and source provenance without creating owned copies.
Extract level promotion and enhancement limits | Game rules and weapon rarity determine valid caps and transitions; unavailable rules are reported as gaps.
Extract base and scaling stats by level | Curves/tables use validated units and precision; mixed percentage/flat stats cannot be silently combined.
Extract passive effects and enhancement descriptions | Structured known effects retain original text and source links; unsupported formulas remain descriptions.
Extract upgrade material and currency costs | Per-transition recipes use canonical material IDs and distinguish missing costs from verified zero-cost transitions.
Resolve weapon restrictions and character compatibility | Known type/slot restrictions reference game rules; unverified best-in-slot recommendations are outside parser authority.
Review weapon diff and editor-override behavior | Source changes are staged per field and cannot overwrite curated descriptions or personal upgrade goals.
Test weapon fixture and identity edge cases | Fixtures cover renamed weapons, duplicated variants, regional differences and incomplete progression tables.
GATE import weapon definitions without personal side effects | No owned weapon, assignment, current level or target is created or changed; all recipe references resolve.
`);

section('parsers','DP-EQP','04 - Equipment data parsing',100,
    ['projects/data-parser/src/sync','projects/lib/types/equipment.type.ts','projects/lib/types/farming-config.type.ts'],['DP-WPN-010'],`
Map equipment families and slot models per game | Relics, artifacts, gear and equivalent systems have configured slots and supported applicability before extraction begins.
Extract equipment and set identities | Pieces, sets, names, rarity, artwork and canonical source references remain stable across reruns.
Extract set bonuses and effect text | Piece-count thresholds and descriptions are typed without assuming every game shares the same set model.
Extract permitted main and substat pools | Slot, rarity, tier and unit restrictions are captured with provenance; randomized personal rolls are never scraped as account data.
Extract equipment progression rules | Level/enhancement caps and allowed transitions map to the existing progression contracts.
Extract upgrade and salvage rules where verified | Costs and outputs use canonical materials; unsupported salvage systems are flagged rather than approximated.
Extract equipment acquisition sources | Set/piece/source links deduplicate materials and preserve source availability semantics.
Stage conflicting set and stat changes | Reports identify existing character assignments or plans affected by changed rules without rewriting those assignments.
Test equipment source variants and missing tables | Fixtures distinguish cosmetic variants, pieces, sets, base stats and unknown progression data.
GATE import shared equipment only | Imports preserve every personal EquipmentInstance ID, rolled stat, assignment and current/target progression value.
`);

section('parsers','DP-CHR','05 - Character data parsing',110,
    ['projects/data-parser/src/sync','projects/lib/types/character.type.ts','projects/lib/types/character-progress.type.ts','projects/lib/types/workspace.type.ts','projects/common/characters'],['DP-EQP-010'],`
Map shared character IDs to existing story references | An alias/identity report resolves current story/catalog characters before new source candidates are admitted.
Extract character name rarity and classification | Weapon/damage types, roles and affiliations use configured game-rule vocabularies with unresolved-value diagnostics.
Extract character release version and date precision | Introduced patch, actual date and unknown dates remain separate and retain region/source meaning.
Extract icon splash art and banner references | The three artwork roles reuse shared character fields and preserve editor-selected images and attribution.
Extract skills and passive descriptions | Stable skill IDs, names, unlock conditions and level caps remain independent of personal skill levels.
Extract progression profiles and game-rule links | Per-character exceptions reference shared profiles rather than copying universal limits into every character.
Extract character upgrade costs and unlock requirements | Recipes use material IDs and valid transition keys; missing costs remain visible warnings.
Preserve resources and manually curated guide links | Parser imports enrich source-owned fields while retaining existing lore/media/community links and descriptions.
Test character variants aliases and incomplete pages | Fixtures cover protagonists, alternate forms, unreleased characters, duplicate names and missing artwork.
GATE unify parsed characters across consumers | Catalog, planner and story references resolve the same shared definition; ownership, equipment and user targets are unchanged.
`);

section('parsers','DP-EVD','06 - Detailed events and recurring activities',120,
    ['projects/data-parser/src/sync/source-adapters.ts','projects/data-parser/src/sync/extract.ts','projects/data-parser/src/sync/event-dates.spec.ts','projects/common/events'],['DP-CHR-010','AR-EVT-010'],`
Inventory event details required by current consumers | The matrix lists calendar/story/dashboard fields, known source coverage and deliberately unsupported reward/objective systems.
Extract event summaries artwork and source references | Details enrich a shared event definition rather than generating duplicate story/calendar records.
Extract objectives stages and progression units | Reuse standard content groups and rows for event objectives. Preserve row, header and route identities across reordered source lists. Keep shared objectives separate from personal completion. Test partial and optional objectives.
Extract access requirements and related quests | Searchable canonical references are resolved when possible; plain-text conditions remain valid and uncertainty is explicit.
Extract rewards and participation metadata where supported | Reward quantities, eligibility and units are validated independently of owned inventory or claimed status.
Separate announced unknown and withdrawn dates | Unpublished dates are not invented; missing rows are reported and do not erase existing events.
Audit summoning banners and permanent modes per game | Dedicated coverage distinguishes banners, shops, battle passes, recurring endgame cycles and one-off limited events.
Fix documented dynamic-source layout gaps with fixtures | Revalidate Endfield/Genshin/HSR/Wuwa/ZZZ and other configured adapters against fresh evidence rather than assuming November 21 findings still apply.
Test deduplication of file links titles and repeated cycles | ZZZ File: candidates, Final Callback aliases and Theater overlap produce one canonical definition per actual occurrence.
GATE validate two-month recurrence and dynamic coverage | A fixed-clock expectation report proves configured coverage per game and lists every skipped/unsupported dynamic source separately.
`);

section('parsers','DP-DEL','07 - Content deltas and safe publication',130,
    ['projects/data-parser/src/sync','projects/data-parser/sources','projects/data-parser/src/services/data-service.ts','projects/lib/types/content-review.type.ts','projects/lib/types/collectibles.type.ts','projects/lib/constants/story-video-sources.constants.ts','projects/lib/constants/story-video-exclusions.constants.ts','projects/lib/constants/story-page-sources.constants.ts','projects/common/quests','projects/middleware/src/modules/content-review','projects/guides-app/src/app/features/administration/content-review','projects/middleware/src/modules/documents','projects/middleware/scripts/migrations'],['DP-EVD-010'],`
Define content snapshot and delta identity | Inventory the existing discovery registry, managed source registries and review collections. Separate captures, comparisons and approved deltas. Record source scope, extraction version and identity rules without personal data. Historical scan counts are dated evidence. Verify excluded Administrative District links stay out of the review queue after rescans.
Generate field-level additions updates and unchanged sets | Build true field-level deltas beyond the existing missing-URL comparisons. Preserve wiki zone fragments and distinct Findings fragments where configured. Compare Game8 mission and chapter URLs without profile/navigation links. Do not infer cross-wiki equivalence from titles.
Represent missing source records as retirement candidates | Never clear catalog content because a source is absent, blocked or partially paginated. Keep YouTube Videos-only exclusions and ignored-video decisions. Scan patch-gated collectibles only after confirmed releases. Retain unmapped and unlinked evidence for review.
Provide a review and apply workflow | Extend the existing editor-only global Content Review screen. Add explicit game assignment, ignore, restore and approve actions. Persist decisions across weekly rescans. Require checksum and base-revision validation before imports. A source promotion is not a catalog import.
Preserve editor overrides and merge conflicts | Locked/manual fields survive; competing source/editor updates create reviewable conflicts instead of last-writer-wins overwrites.
Link patch changes to affected content and plans | Impact reports enumerate shared references and derived calculations while preserving user quantities and completion.
Store bounded delta history and rollback metadata | Applied run IDs, old/new values and schema versions support audited recovery with explicit retention limits.
Add atomic or resumable import batches | Preserve channel-specific incremental and full-history checkpoints. Bound history jobs and retain completed captures for recovery. Test interruption before save, partial imports and retry idempotence. Promote raw sources only after saved comparisons are verified.
Test identical stale conflicting and interrupted deltas | Fixtures and disposable DB checks prove no-op reruns, revision failures and safe recovery without duplicate records.
GATE export a shared-data-only release package | A manifest, schema version, record counts and asset checksums can be consumed by NAS-to-remote publication without account collections.
`);

section('parsers','DP-EXT','08 - Per-game rollout and proposed next capabilities',150,
    ['projects/data-parser/config','projects/data-parser/src/sync/game-profiles.ts','docs/data-parsers.md','projects/data-parser/Dockerfile'],['DP-DEL-010'],`
Validate the Endfield capability rollout | Each declared capability has current fixtures, live/blocked evidence, dry-run deltas and a preservation check; no unsupported fields are silently filled.
Validate the Genshin capability rollout | Materials, weapons, artifacts, characters, banners, events and resets have explicit per-source coverage and region/version semantics.
Validate the Star Rail capability rollout | Light cones, relics, characters, progression and recurring endgame schedules are validated separately from broad version windows.
Validate the Wuthering Waves capability rollout | Weapons, echoes/equivalent equipment, characters and dynamic event/reset layouts have supported/partial status and test evidence.
Validate the ZZZ capability rollout | W-Engines, equipment, agents, banners and cleaned event identities have independent acceptance evidence.
Validate FGO GF2 and NTE applicability | Each game's app/content version meaning, region, weapon/equipment applicability and unsupported source areas are documented; Final Fantasy XIV remains excluded unless explicitly scoped later.
Propose acquisition and upgrade-economy extensions | Rank EXP tables, currency conversions, verified drop ranges and shop limits by benefit/source reliability; no drop-rate optimizer ships without verified data.
Propose quest achievement and localization deltas | Define an opt-in backlog for quest graphs, achievements, translations and relationship extraction with source permission and identity prerequisites.
Propose source-health and freshness automation | Plan stale-data badges, layout-change detection, conditional fetching, approved API preference and per-capability coverage reports.
GATE schedule a bounded weekly parser release | Monday runs use a two-month horizon, a single scheduler, timeouts, reports and alerting; blocked sources require permitted alternatives or manual review rather than protection bypass.
`);

section('launch','GL-BAS','01 - Release baseline, branches and ownership',5,
    ['.github','package.json','.node-version','docs/deployment-roadmap-2026-11-24.md'],[],`
Record the current local branch integration baseline | Generation records the checkout SHA/branch; the completed local main-to-dev fast-forward is history evidence, not proof that origin or NAS is synchronized.
Back up code configuration data and uploaded media | Private checksummed recovery copies include DB, asset bytes/metadata, configuration contract and current release; restoration is rehearsed before cleanup.
Inspect origin refs protection settings and deployed SHA | Fetch when authorized and compare actual remote/main/dev/master/ai histories, active rulesets and the real installed version; do not infer settings from local JSON.
Choose main as the sole production branch | Update default-branch consumers, documentation, promotion rules and deployment triggers before retiring master or other active aliases.
Define dev and AI branch integration policy | Human feature branches and AI/agent branches merge through reviewed PRs into dev, then one protected dev-to-main promotion path.
Define code and data release boundaries | Separate app image, schema migrations, parser releases, shared catalog publication and personal DB recovery with independent rollback conditions.
Set launch scope and readiness criteria | Ready games/features, supported devices, reviewer group, data quality thresholds and release-blocking defects are agreed explicitly.
Set maintenance budget and recovery targets | Owners choose acceptable spend, RPO/RTO, backup retention, maintenance windows and support capacity before selecting paid providers.
Create release and decision records | Current SHA, environment, image digests, DB/schema versions, chosen providers and operational owners have one maintained location.
GATE approve a recoverable baseline | All baseline evidence is recorded and restore results meet agreed targets; no branches or live data are deleted as a planning action.
`,[1]);

section('launch','GL-ID','02 - Human, AI and automation provenance',35,
    ['.github','docs/code-organization.md','CHANGELOG.md'],['GL-BAS-010'],`
Define an explicit change-origin declaration | PR templates require human, AI-assisted or agent-generated origin, tools/model where relevant, human reviewer and validation evidence.
Keep authorship distinct from assistance metadata | Real authors and co-authors remain accurate; AI assistance is declared in PR/trailer metadata without impersonating users or relying on branch names.
Use dedicated automation service identities | Bots/GitHub Apps have narrowly scoped credentials and auditable ownership separate from human signing and deployment credentials.
Label AI work and human maintenance consistently | Labels and optional trailers can be machine-validated; mixed-origin PRs remain representable and human overrides require a reason.
Make origin metadata survive merges and releases | Squash/merge policies retain PR origin and reviewer links in release records; branch deletion does not erase provenance.
Enforce review based on risk rather than origin alone | AI and human changes pass the same checks; schema/auth/deployment changes require an accountable human review regardless of author.
Evaluate CodeRabbit as advisory review with clear ownership | Confirm integration/privacy/settings and false-positive handling; automated review does not substitute for required human decisions.
Restrict privileged workflow execution paths | Review pull_request_target, forks, checkout, token permissions and untrusted script execution before enabling unattended automation.
Test provenance policy and exceptions end to end | Human, AI-assisted, bot and mixed-author sample PRs record attribution and pass/fail the intended checks without forged identities.
GATE trace a change from author to deployed artifact | A selected release maps its commit, PR, AI declaration, human approval, CI run and artifact digest in an auditable record.
`);

section('launch','GL-CI','03 - Existing build pipeline and protected promotion',40,
    ['.github/workflows',' .github/rulesets/protected-branches.json'.trim(),'tooling/eslint','package.json'],['GL-ID-010'],`
Record existing CI and promotion workflow capabilities | Source inspection confirms lint/test/build, workflow validation, dependency review, separate browser integration and opt-in auto-merge; remote enforcement remains unverified.
Reproduce the declared Node npm and lockfile toolchain | Clean checkout and npm ci work on the supported runner/image; dependency changes are deliberate and browser image/package versions match.
Make all required gates execute for the exact candidate SHA | Unit/type/lint/build/security/browser checks cover PR, merge-group and merged-main paths; skipped/cancelled/stale runs cannot count as success.
Include parser fixtures and browser integration in release gating | Real auth validation, disposable MongoDB, isolated progress/backups/uploads and cleanup checks remain required and produce artifacts on failure.
Review runner OS action pinning caches and secrets | Supported OS images, pinned action revisions, least privilege, lockfile caches and dependency/security scans have maintained update policies.
Verify branch rulesets on the actual repository | Required reviews/check contexts, force-push restrictions and bypass roles are tested against a deliberately failing PR.
Implement safe dev-to-main automatic promotion | A protected promotion PR uses match-head SHA and required checks/reviews; no direct push or blanket admin bypass replaces approval gates.
Verify automation trigger and token behavior | Chosen App/token identity actually triggers subsequent checks and deployments; same-repo restrictions and no privileged PR checkout are tested.
Build scan and publish immutable release artifacts | App/parser images, SBOM, checksums and provenance are keyed to verified SHA/digest; failed scans or tests block publication.
GATE rehearse success failure hotfix and rollback promotion | Failed dev stays unmerged, passing reviewed dev promotes, a main hotfix returns to dev and the previous tested artifact remains deployable.
`,[1]);

section('launch','GL-REL','04 - Release management and changelog lifecycle',50,
    ['package.json','package-lock.json','CHANGELOG.md','.github/workflows','.github/rulesets/protected-branches.json','docs/work-plans'],['GL-CI-010'],`
Define application and data release version policies | Choose version rules for web/API/parser artifacts, schema migrations and shared catalog publication. Keep application versions separate from game patch versions. Record ownership and compatibility guarantees.
Establish the canonical changelog and preserve history | Adopt CHANGELOG.md as the canonical file. Migrate CHANGLOG.md without dropping dated entries. Define Unreleased, Added, Changed, Fixed, Deprecated, Removed and Security sections and a reviewer.
Collect reviewed change notes with each pull request | Select one notes workflow such as changesets, release-please or reviewed PR fragments. Require meaningful user-facing changes, migration impact and issue links without exposing secrets or private data.
Maintain Unreleased entries during development | Add notes before merge, review them for accuracy and deduplicate related changes. Keep internal maintenance separate from user-facing changes. An empty release must not fabricate notes.
Create immutable version tags and release manifests | A release links its version and tag to the exact tested SHA, image digests, checksums, schema compatibility, source/data release IDs and CI evidence. Never reuse a published version or mutable artifact identity.
Draft review and publish release notes | Generate a draft from approved notes and changelog entries, obtain human approval, then publish the release. Move Unreleased entries into a dated version section and record migration and rollback requirements.
Track deployment promotion separately from releases | Promote the same verified artifact through approved destinations without rebuilding. Record environment, version, digest, migration result and health verification. A released artifact is not automatically a successful deployment.
Document hotfix rollback and withdrawn-release handling | Define emergency review, hotfix versioning, merge-back to dev and rollback to a compatible artifact/data state. Record withdrawn releases and corrective notes; never erase published history.
Expose release identity and changelog to reviewers | The app identifies its version/build and links maintained changes. Feedback includes a redacted release identifier. Changelog publication is independent of game content or personal progress.
GATE rehearse the complete release lifecycle | A sample PR supplies notes, passes required checks, produces a reviewed changelog/tag/manifest, deploys one immutable artifact and demonstrates rollback and a subsequent hotfix without rewriting history.
`);

section('launch','GL-NAS','05 - Private NAS deployment and controlled data',65,
    ['projects/data-parser/Dockerfile','projects/middleware/src/app','projects/middleware/src/config','docs/environment.md'],['GL-REL-010'],`
Inventory Synology hardware DSM and Container Manager | Verify DS1522-series model, CPU features, RAM/storage, DSM version, supported MongoDB image and actual current volumes before writing deployment values.
Package a production app and API runtime | A same-origin Angular/API image has configurable listen host/port, static serving, health/readiness checks and graceful shutdown; developer npm start is not the production command.
Move uploads outside the source checkout | Durable media storage preserves existing public URLs and metadata with permissions, backup/restore and upgrade-safe mounts.
Define a reproducible private container stack | Versioned Compose/Container Manager project separates app, DB, parser, secrets, health checks and durable volumes; bridge networking and explicit bindings are documented.
Protect NAS and MongoDB network access | Keep NAS LAN/VPN-only, DB off public internet, use scoped DB accounts, private HTTPS where configured and tested local Auth0 origins/callback/logout URLs.
Seed controlled NAS data with a verified migration | Consistent source backup, compatible DB/tools versions, record/index counts and asset checksums prove the initial move without silently overwriting account progress.
Implement simple pull-based deployment and rollback | NAS pulls only an approved release digest/manifest with health checks, backup-before-migration and a one-command previous-release rollback.
Rehearse updates without a staging environment | Disposable CI and temporary restore containers verify migrations; production maintenance windows and restore steps replace an assumed second permanent environment.
Document NAS patching backups and resource limits | OS/container updates, logs, disk alerts, UPS/restart behavior and off-NAS recovery copies have owners and a tested schedule.
GATE operate one stable private NAS deployment | Local/VPN clients can authenticate, edit, upload and restore data; no router forwarding or public NAS endpoint is required.
`);

section('launch','GL-CRON','06 - NAS crawler scheduling and operational reports',85,
    ['projects/data-parser/Dockerfile','projects/data-parser/src/sync/runner.ts','projects/data-parser/src/sync/run-report.ts','docs/data-parsers.md'],['GL-NAS-010','DP-CON-010'],`
Validate the parser container on the actual NAS | Match supported browser/runtime versions, non-root browser sandbox settings, resource limits and required fonts/libraries with a real source smoke test.
Validate headed browser requirements honestly | If headed mode is required, test Xvfb/display setup and unattended behavior; desktop browser success or Cloudflare access is not assumed to transfer to NAS.
Create one Monday scheduler for a two-month horizon | DSM Task Scheduler or cron runs an explicit timezone, command, environment and working directory; exactly one schedule owns the import.
Prevent overlapping crawler and deployment runs | A durable lock, bounded runtime, retry/backoff and missed-run behavior prevent duplicate imports and abandoned lock files.
Store secrets reports and browser state safely | Scoped catalog-only credentials, protected source sessions, bounded snapshots and sanitized logs live outside the image and repository.
Handle partial source failures and protection pages | Distinct statuses, permitted alternate sources and manual follow-up preserve existing data; do not try to bypass source protection.
Add run health alerts and freshness checks | Failed/missed/partial runs, unexpectedly empty sources and stale capabilities alert an owner with run IDs and actionable diagnostics.
Test replay retry and idempotence on NAS | Repeated fixtures, interrupted writes and reruns preserve identities and personal data; valid partial imports follow the agreed policy.
Document scheduler maintenance and source review | Updating browser versions, expiring sessions, adding sources and disabling a broken capability have a reproducible runbook.
GATE observe scheduled runs and recovery evidence | Multiple scheduled/manual rehearsals meet coverage and freshness targets, with verified locks, alert delivery and report retention.
`);

section('launch','GL-SYNC','07 - Shared catalog publication from NAS to remote DB',135,
    ['projects/middleware/src/modules/documents','projects/data-parser/src/sync','projects/guides-app/src/assets','docs/shared-story-characters.md','docs/shared-story-events.md'],['GL-CRON-010','DP-DEL-010'],`
Define publishable shared data and account exclusions | An explicit allowlist includes canonical game catalogs/rules and referenced media; auth, users, progress, personal libraries/builds and secret/local settings are excluded.
Choose the authoritative writer for each shared field | NAS editor/parser ownership and remote edits have a conflict policy; avoid an undefined bidirectional full-DB synchronization design.
Choose and provision a compatible remote database | Compare managed versus self-managed options against backup, region, TLS, version compatibility and cost; get approval before spending or uploading real data.
Create scoped publisher and application credentials | Publisher writes only approved shared collections; runtime accounts have appropriate limits; TLS and source network controls are verified.
Export versioned shared-data packages with checksums | A dry-run release manifest includes schema version, canonical IDs, counts, field diffs and all referenced asset hashes.
Publish assets before activating referencing records | Remote media upload verifies checksums/URLs and attribution; failed copies cannot leave a supposedly complete catalog release.
Apply idempotent revision-checked shared releases | Validate package/base revision, stage/apply safely, record run IDs and reject stale or incompatible releases without touching account data.
Rehearse failed publication and shared-data rollback | Partial imports, stale manifests and media failures recover to a consistent shared release while remote account writes continue to survive.
Test remote account isolation during catalog refresh | Two synthetic remote users retain inventory, character copies, teams, event completion and story position through repeated publication.
GATE prove selective NAS-to-remote promotion | Signed-off manifest, audit report and restore evidence show only allowed shared records/assets moved; no whole local DB replacement is used for routine publishing.
`);

section('launch','GL-PUB','08 - External hosting, friend review and ongoing go-live',170,
    ['.github/workflows','docs/deployment-roadmap-2026-11-24.md','projects/middleware/src/core','projects/guides-app/src/app/core'],['GL-SYNC-010','AI-GAP-010'],`
Compare self-hosting with managed external deployment | Record cost, uptime, patching, bandwidth, TLS, backups and ops burden; keep public hosting separate from the private NAS plan and choose an owner-approved option.
Configure public origins DNS TLS and production authentication | Validate real provider callback/logout/origins, cookie/token settings, HTTPS redirects and least-privilege CORS for the chosen host.
Automate external deployment from verified release digests | Deploy exact tested artifacts with protected secrets, health gates, migration controls and rollback; no production checkout npm install or unreviewed latest tag.
Provide private friend review with release identity | Invite reviewers through approved private access/accounts, document enabled games/features and collect device/workflow findings against a specific build.
Add maintained changelog and actionable feedback | Users can identify version/SHA, report issues with redacted context and see reviewed changes; feedback has ownership, access control and spam limits.
Complete public security privacy and content-rights checks | Validate account isolation, editor authorization, rate limits, dependency findings, secret rotation, retention/export/delete flows and permission to redistribute source content/media.
Exercise production restore and incident procedures | Monitor uptime/errors/data freshness/storage and rehearse DB plus media restore, catalog rollback, failed deploy and credential compromise to agreed RPO/RTO.
Release a bounded public launch candidate | Close blockers, select ready features, migrate deliberately, run guest/account/editor smoke tests and record a go/no-go decision with accountable owners.
Publish evidence-backed portfolio and promotion material | Resume/demo/repository descriptions explain real contributions and AI assistance accurately, use permitted artwork and omit private data/credentials.
GATE maintain the launched service | Assign recurring dependency/source/schema/backup/permission reviews, support triage and cost checks; collect first-week feedback and plan the next release.
`);

section('features','AI-LEG','01 - AI implementation discipline and legacy cleanup',45,
    ['projects/data-parser/src/legacy','projects/lib','projects/common','projects/guides-app/src/app','projects/middleware/src','docs/code-organization.md'],['AR-T03-010','GL-ID-010'],`
Record existing feature implementations before extending them | Inventory, character catalog/builds, owned equipment, teams and farming are mapped to their current code/docs; no working feature is scheduled for blind replacement.
Create reviewed AI-sized implementation briefs | Each feature slice names allowed files, contracts, invariants, acceptance fixtures, prohibited changes and a human reviewer.
Create safe branch and checkpoint practices | AI changes use an isolated scoped branch/PR, preserve user edits, declare assistance and avoid committing credentials, data files or generated output.
Map every legacy module to consumers and replacements | Active imports, migrations, compatibility shims and retained historical evidence are distinguished before code deletion.
Move misplaced runtime and declaration code incrementally | Domain contracts go to lib, pure helpers to common, transport/persistence to middleware and presentation/state to Angular features.
Replace monolithic feature entry points with owned modules | Small slices reduce workspace/editor/parser coupling while preserving public imports and route behavior through adapters.
Remove unused files and dependencies with evidence | Reference checks, asset/database checks and regression results justify each removal; migration/backup code is retained when recovery still depends on it.
Mark remaining compatibility code with exit criteria | Every deprecated/legacy item has a replacement owner and removal condition; ordinary working code is not labelled legacy merely because AI generated it.
Require behavioral tests and reviewable diffs | Tests target data preservation, ownership, domain rules and failure modes; no blanket lint suppression or repository-wide formatting is included.
GATE accept the cleanup foundation | Human review and clean-checkout checks prove boundaries and recovery; unresolved legacy debt remains as stable-ID tasks rather than disappearing from the plan.
`,[1]);

section('features','AI-INV','02 - Inventory management completion and hardening',82,
    ['projects/common/inventory','projects/middleware/src/modules/inventory','projects/guides-app/src/app/features/games/collection/inventory','projects/lib/types/inventory.type.ts'],['AI-LEG-010','AR-GAM-010','DP-MAT-010'],`
Verify current inventory workflows against acceptance criteria | Existing search/categories/quantities/import/reset/crafting/editor workflows are retained; evidence identifies concrete gaps before implementing changes.
Connect canonical parsed material definitions | Imported materials resolve current item IDs/categories/icons and preserve manual overrides, deactivated records and historical quantities.
Enforce personal quantity and shared catalog separation | Shared changes cannot alter account counts; updates reject foreign-game IDs, invalid stacks and non-integer amounts.
Harden optimistic quantity writes and retry recovery | Two-tab revisions, rapid edits and failed requests preserve intended values without duplicate writes, layout redraw or silent lost updates.
Harden import preview and reset semantics | Imports are validated as a whole, omitted items stay untouched, reset is confirmed and equipped owned copies cannot disappear.
Harden recipes and atomic crafting calculations | Cycles, alternative recipes, currency, unlocks, reservations and stack limits share server-authoritative calculations and idempotent application.
Make requirements provenance and double-counting explicit | Character/equipment goals and manual plans contribute once per intended source; unknown costs are shown as unknown rather than free.
Complete category rarity and item editor integration | Shared selectors, deferred images, local drafts and validation use common components without exposing editor actions to normal users.
Test large inventories accessibility and offline recovery | Incremental rendering, keyboard quantity edits, disabled/loading states and guest/account persistence meet agreed performance and accessibility limits.
GATE sign off inventory end to end | Synthetic multi-user browser and API scenarios pass without modifying live quantities; verified gaps and implemented fixes are linked to the release.
`);

section('features','AI-EQP','03 - Weapons and equipment tracking: domain/API only',102,
    ['projects/lib/types/equipment.type.ts','projects/common/characters','projects/middleware/src/modules/inventory','projects/middleware/src/modules/characters'],['AI-INV-010','DP-EQP-010'],`
Define the no-new-UI equipment delivery boundary | Work changes contracts, services, endpoints, migrations and tests; existing equipment UI behavior remains supported through adapters.
Unify weapon and equipment shared definition lookups | Parsed definitions resolve canonical type, set, stat and progression rule references without conflating owned copies.
Validate multiple owned copies and stable instance IDs | Same-definition duplicates can differ in level/stats/targets; all instance IDs remain account-local and stable.
Enforce valid character slot assignments atomically | One copy cannot be assigned incompatibly or to multiple characters; server checks current game rules and ownership.
Track current and target progression independently | Setting targets does not spend inventory or change current state; invalid transitions/caps are rejected per game.
Compute upgrade costs from verified canonical recipes | Equipped and unequipped goals aggregate once by copy ID; missing costs produce explicit diagnostics.
Add idempotent upgrade application and concurrency checks | Explicit confirmed upgrades revalidate costs, ownership and revision and cannot double-spend or partially assign state.
Migrate legacy equipment names without data loss | A reversible mapping keeps unresolved names and old builds visible rather than fabricating matching owned copies.
Test account isolation transfer unequip and deletion constraints | API/domain fixtures cover two users, two copies, stale revisions, wrong-game IDs and referenced instance deletion.
GATE publish the tracking service contract | API examples, migration evidence and tests are complete; no new weapon/equipment screen is required for acceptance.
`);

section('features','AI-CHR','04 - Character management completion',112,
    ['projects/common/characters','projects/middleware/src/modules/characters','projects/guides-app/src/app/features/games/collection/characters','projects/lib/types/character.type.ts'],['AI-EQP-010','DP-CHR-010'],`
Verify the existing shared catalog and collection baseline | Catalog ownership, details, shared editor, rules, images and personal progression have an acceptance matrix with observed gaps.
Connect parsed shared characters without duplicate story records | Existing characterId references resolve one definition across story, catalog and planner while retaining curated resources.
Complete per-game attribute and progression validation | Configured rarities, types, roles, caps, skills and exception profiles determine valid values in client and server.
Harden collection add remove favorite and target semantics | Removing ownership retains or removes personal builds according to an explicit reversible policy and never deletes shared definitions.
Integrate domain equipment tracking into existing build state | Current slots and target goals reference stable owned copies; no second name-only equipment authority is introduced.
Keep shared editing and personal build saves separate | Editor-only definition changes do not overwrite account state; personal updates cannot mutate shared skills/artwork/rules.
Unify material cost and missing-data feedback | Character upgrade views use inventory/farming calculators and distinguish complete, partial-known and unavailable costs.
Harden details dialog accessibility drafts and performance | Tab navigation, image fallbacks, close/discard, failure retry and large catalogs preserve drafts without unnecessary redraw.
Test existing saves rule changes and cross-account behavior | Fixtures cover old profiles, changed game rules, alternate forms and independent two-user ownership/builds.
GATE accept character workflows on supported games | Synthetic browser/API acceptance and source coverage evidence establish which games/progression systems are actually ready.
`);

section('features','AI-TEAM','05 - Team management completion',125,
    ['projects/common/player/teams.ts','projects/middleware/src/modules/teams','projects/guides-app/src/app/features/games/progression/teams','projects/lib/types/team.type.ts'],['AI-CHR-010'],`
Verify existing team state editor and persistence | Current team features are documented and gaps distinguish missing rules from missing UI or API support.
Define game-specific team composition rules | Slot counts, required/support roles and duplicate allowances reference configured game rules, not a universal hard-coded team size.
Use canonical character references and owned status | Team members resolve shared definitions and the current user's collection; optional borrowed/support characters are explicit when supported.
Keep team plans independent of character ownership mutations | Adding/removing a member cannot silently add ownership, spend items or change character current progression.
Define build and equipment reference semantics | Teams reference live builds or explicit snapshots by policy; incompatible or removed equipment produces a visible unresolved state.
Add team validation with actionable diagnostics | Missing members, wrong-game references, rule violations and stale builds are reported without fabricated optimization advice.
Harden rename reorder duplicate and deletion behavior | Local drafts, stable IDs and account revisions preserve membership and ordering through retries and concurrent edits.
Integrate team goals with planner requirements carefully | Combined material needs deduplicate the same character/build/copy and retain contribution provenance.
Test account isolation rule changes and unsupported systems | Multi-user API/domain/browser cases cover invalid composition, missing definitions and backwards-compatible existing teams.
GATE accept configurable team workflows | Supported games, borrowed-character limits and deferred strategy recommendations are documented with passing acceptance evidence.
`);

section('features','AI-GAP','06 - Farming planner, gaps and release readiness',140,
    ['projects/common/farming','projects/guides-app/src/app/features/games/progression/farming','projects/guides-app/src/app/features/games/progression/planner','docs/farming-planner.md','docs/teams.md'],['AI-TEAM-010','DP-DEL-010'],`
Verify existing farming sources plans and recipes | Current calculators, schedule/server selection, manual plans and character goals are compared with docs; stale statements about equipment support are corrected.
Connect parsed acquisition and cost definitions | Source/material mappings and transition recipes use canonical IDs and respect manual overrides and unknown values.
Unify plan contribution and inventory subtraction rules | Shared calculators count each intended character/equipment/team/manual goal once with traceable quantities and explicit aggregation modes.
Respect server calendars and limited source availability | Weekdays, reset times, regional differences and unknown schedules determine eligibility without machine-timezone assumptions.
Add feasible source selection and resource-budget constraints | A proposed plan respects verified stamina, entry limits and currencies where configured; missing rates prevent unsupported precision claims.
Separate suggestions from confirmed actions | Planning never spends inventory, marks tasks complete or changes targets without an explicit action; rescheduling preserves manual assignments.
Make source gaps stale data and impossible goals actionable | Missing costs, inaccessible sources, conflicts and outdated definitions have visible reasons and links to editor/parser follow-up.
Validate end-to-end feature interactions | Inventory, weapon/equipment services, characters, teams and farming share consistent IDs, requirements and account ownership under concurrent updates.
Record the remaining prioritized product backlog | Rank feedback, accessibility, performance, data freshness, imports/exports and optional recommendation features by impact, effort and prerequisites.
GATE approve an evidence-backed feature release | Contract/migration tests, synthetic browser acceptance and manual review pass; supported capabilities and deferred gaps are stated accurately for go-live.
`);

section('application','AR-LNT','04 - Shared personal ESLint configuration',35,
    ['../eslint-config-personal/package.json','../eslint-config-personal/README.md','../eslint-config-personal/eslint/eslint-config-root.mjs','../eslint-config-personal/eslint/rules-root.mjs','../eslint-config-personal/eslint/eslint-config-angular.mjs','../eslint-config-personal/eslint/rules-angular.mjs','../eslint-config-personal/eslint/eslint-config-angular-template.mjs','../eslint-config-personal/eslint/rules-angular-template.mjs','eslint.config.js','package.json','package-lock.json','projects/lib/tsconfig.lint.json','projects/common/tsconfig.lint.json','projects/middleware/tsconfig.lint.json','projects/data-parser/tsconfig.lint.json','projects/guides-app/tsconfig.lint.json','tooling/eslint'],['AR-T03-010'],`
Record the shared ESLint package as the primary rule source | Use ../eslint-config-personal as the development source. Record its existing exports and installed-version differences. Keep the application config as a thin adapter.
Make shared-config installation reproducible | Choose a published version or immutable Git commit. Update package.json and package-lock.json. Prove npm ci works without the sibling checkout or personal SSH state.
Update shared package dependencies and compatibility | Align supported ESLint, TypeScript, angular-eslint and JSDoc versions. Declare directly imported packages. Test the exported config arrays before adopting them.
Scope Angular rules to the Angular app | Apply Angular presets only to guides-app TypeScript and templates. Keep inline-template extraction. Override app selector defaults with the existing gg conventions.
Preserve typed linting for every TypeScript project | Set tsconfigRootDir in the consumer. Test shared lib, common, middleware, parser and UI TSConfigs. Include tests. Keep type-aware checking enabled.
Provide the correct Vitest and Node test adapters | Add a Vitest export to the shared package. Scope Vitest globals and rules to Vitest files. Keep Node test files separate. Do not import the Jest preset here.
Keep local boundary and environment rules explicit | Retain project-boundaries.mjs after shared presets. Define Node and browser globals by file scope. Exclude dependencies, builds, databases, backups and caches.
Replace copied application rules with narrow overrides | Import the shared root and Angular exports. Remove duplicate local rule blocks. Document each remaining override and its owner.
Resolve rule failures without hiding correctness problems | Fix parser and project-association failures first. Apply the agreed shared style rules in isolated changes. Record warnings explicitly. Do not disable required CI failures.
GATE accept the shared ESLint integration | Print effective configs for representative files. Run lint, type checks, tests and builds. Verify clean installation and no Jest-only rules in this app.
`);

// Plan revision: stabilize contracts first. Existing IDs and completion history stay intact.
for(const phase of sections) {
    if(phase.key.startsWith('AR-T'))for(const task of phase.tasks)task.priority=1;
    else if(phase.key!=='AR-LNT')phase.after=[...new Set([...phase.after,'AR-LNT-010'])];
}
for(const [key,title] of Object.entries({
    'AR-PAR':'05 - Data Parsers: refactor the existing pipeline',
    'AR-EVT':'06 - Events Management',
    'AR-GAM':'07 - Games Management',
    'AR-ST1':'08 - Story Guides: contracts and progression',
    'AR-ST2':'09 - Story Guides: templates and editors',
    'AR-OTH':'10 - Remaining runtime and UI',
    'AR-OPS':'11 - Remaining files, tooling and operations',
}))sections.find(phase=>phase.key===key).title=title;
const baseline=sections.find(phase=>phase.key==='GL-BAS');
Object.assign(baseline.tasks[0],{
    title:'Record the accepted current project baseline',
    doneWhen:'Use the current checkout, working tree and cached branch refs. Do not require synchronization with an older snapshot. Keep existing user changes.',
});
Object.assign(baseline.tasks[2],{
    title:'Record the accepted branch and deployment state',
    doneWhen:'Use the current branch layout as the baseline. Record the existing NAS MongoDB deployment. Record the app and parsers as not deployed. Treat remote-tracking refs as cached observations. Verify hosted rules later in GL-CI.',
});
Object.assign(baseline.tasks[3],{
    title:'Document main as the production target',
    doneWhen:'Keep the current branches. Point future production releases at main. Record required trigger changes. Do not merge, delete or rename branches just to recreate an older plan.',
});
const nas=sections.find(phase=>phase.key==='GL-NAS');
Object.assign(nas.tasks[0],{
    title:'Inspect the existing NAS MongoDB deployment',
    doneWhen:'Record the running MongoDB container and version. Record DSM, Container Manager, published ports and persistent volumes. Preserve the existing database. Verify backup and recovery separately.',
});
Object.assign(nas.tasks[5],{
    title:'Verify existing NAS data and prepare app connectivity',
    doneWhen:'Back up the existing NAS database and media. Verify record counts, indexes and scoped credentials. Test application connectivity. Plan an additional import only if required data is missing. Do not recreate a completed database deployment.',
});
sections.sort((a,b)=>documents.findIndex(doc=>doc.id===a.document)-documents.findIndex(doc=>doc.id===b.document)||a.rank-b.rank);

export { sections };

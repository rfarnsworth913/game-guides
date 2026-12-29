# Go-Live and Maintenance

Establish trustworthy delivery, private NAS operation and crawler automation, then selectively publish shared data and deploy externally. The NAS remains LAN/VPN-only. There is no permanent staging environment; use disposable CI and restore targets.

Generated 2026-12-28 (America/New_York), checkout dev @ 8aae9a5f649601c3ebc20436125cb60581cc2bc4. **0/80 complete**; 60 tasks in the current combined active batch.

Edit checkboxes and the marked evidence/decision blocks. Regenerate using the [working-plan instructions](README.md); IDs and completed work survive regeneration. A checked baseline task only records its stated acceptance, not completion of its whole feature. Unchecked review tasks may concern code that already works.

This checkout and its existing branches are the accepted starting point. No branch synchronization, reset or recreation is a prerequisite. MongoDB is deployed on the NAS. The app, parsers and deployment automation are not deployed yet. See GL-BAS-003.

Execute the data-type phases first. Complete AR-T01, AR-T02 and AR-T03 before AR-LNT. Then continue with parsers, events, games and story guides. Other masters wait for the shared lint gate.

Tasks describe proposed changes. They do not change code, branches or deployment settings. Expand each phase file list for individual paths. A compatibility-check file only needs an edit if the contract change affects it. Proposed new files are labelled. Update the list before adding implementation files.

See [current implementation status](full-task-list.md#implementation-evidence) for completed schema changes and remaining work. Historical reference chapters below retain their original wording; current status and active task definitions take precedence.

See the [data types tracker](data-types-tracker.md) for declarations in each source file.

## Sequence and files

| Phase | Complete | Individual files |
| --- | ---: | --- |
| 01 - Release baseline, branches and ownership | 0/10 | [10 paths](#files-gl-bas) |
| 02 - Human, AI and automation provenance | 0/10 | [9 paths](#files-gl-id) |
| 03 - Existing build pipeline and protected promotion | 0/10 | [8 paths](#files-gl-ci) |
| 04 - Release management and changelog lifecycle | 0/10 | [12 paths](#files-gl-rel) |
| 05 - Private NAS deployment and controlled data | 0/10 | [11 paths](#files-gl-nas) |
| 06 - NAS crawler scheduling and operational reports | 0/10 | [5 paths](#files-gl-cron) |
| 07 - Shared catalog publication from NAS to remote DB | 0/10 | [82 paths](#files-gl-sync) |
| 08 - External hosting, friend review and ongoing go-live | 0/10 | [47 paths](#files-gl-pub) |

Public hosting is a later separate decision, not public NAS exposure. There is one active deployment per target and no assumed permanent staging environment. Routine catalog publication must use a shared-data allowlist; a whole local DB restore is not a safe ongoing synchronization mechanism for a remote DB with personal accounts.

## Checklist

### 01 - Release baseline, branches and ownership

<a id="files-gl-bas"></a>
<details><summary>Individual files for GL-BAS (10)</summary>

- [.github/dependabot.yml](../../.github/dependabot.yml) — Planned edit / compatibility check.
- [.github/pull_request_template.md](../../.github/pull_request_template.md) — Planned edit / compatibility check.
- [.github/rulesets/protected-branches.json](../../.github/rulesets/protected-branches.json) — Planned edit / compatibility check.
- [.github/workflows/auto-merge.yml](../../.github/workflows/auto-merge.yml) — Planned edit / compatibility check.
- [.github/workflows/browser-integration.yml](../../.github/workflows/browser-integration.yml) — Planned edit / compatibility check.
- [.github/workflows/ci.yml](../../.github/workflows/ci.yml) — Planned edit / compatibility check.
- [.github/workflows/dependency-audit.yml](../../.github/workflows/dependency-audit.yml) — Planned edit / compatibility check.
- [.node-version](../../.node-version) — Planned edit / compatibility check.
- [docs/work-plans/03-go-live.md](../../docs/work-plans/03-go-live.md) — Regenerate reference chapter.
- [package.json](../../package.json) — Planned edit / compatibility check.

</details>

- [ ] **[GL-BAS-001] Record the accepted current project baseline**
  - After: AR-LNT-010.
  - Priority: p2.
  - Active queue: 41.
  - Tasks:
    - Use the current checkout, working tree and cached branch refs.
    - Do not require synchronization with an older snapshot.
    - Keep existing user changes.
  - Individual files: [GL-BAS file list](#files-gl-bas).
  <!-- notes:GL-BAS-001 -->
_Add evidence or decisions here._
  <!-- /notes:GL-BAS-001 -->

- [ ] **[GL-BAS-002] Back up code configuration data and uploaded media**
  - After: AR-LNT-010, GL-BAS-001.
  - Priority: p2.
  - Active queue: 42.
  - Tasks:
    - Private checksummed recovery copies include DB, asset bytes/metadata, configuration contract and current release.
    - restoration is rehearsed before cleanup.
  - Individual files: [GL-BAS file list](#files-gl-bas).
  <!-- notes:GL-BAS-002 -->
_Add evidence or decisions here._
  <!-- /notes:GL-BAS-002 -->

- [ ] **[GL-BAS-003] Record the accepted branch and deployment state**
  - After: AR-LNT-010, GL-BAS-002.
  - Priority: p1.
  - Active queue: 43.
  - Tasks:
    - Use the current branch layout as the baseline.
    - Record the existing NAS MongoDB deployment.
    - Record the app and parsers as not deployed.
    - Treat remote-tracking refs as cached observations.
    - Verify hosted rules later in GL-CI.
  - Individual files: [GL-BAS file list](#files-gl-bas).
  <!-- notes:GL-BAS-003 -->
MongoDB is deployed on the NAS. The application, data parsers and deployment automation have not been deployed. Preserve the existing database and its data.
  <!-- /notes:GL-BAS-003 -->

- [ ] **[GL-BAS-004] Document main as the production target**
  - After: AR-LNT-010, GL-BAS-003.
  - Priority: p2.
  - Active queue: 44.
  - Tasks:
    - Keep the current branches.
    - Point future production releases at main.
    - Record required trigger changes.
    - Do not merge, delete or rename branches just to recreate an older plan.
  - Individual files: [GL-BAS file list](#files-gl-bas).
  <!-- notes:GL-BAS-004 -->
_Add evidence or decisions here._
  <!-- /notes:GL-BAS-004 -->

- [ ] **[GL-BAS-005] Define dev and AI branch integration policy**
  - After: AR-LNT-010, GL-BAS-004.
  - Priority: p2.
  - Active queue: 45.
  - Tasks:
    - Human feature branches and AI/agent branches merge through reviewed PRs into dev, then one protected dev-to-main promotion path.
  - Individual files: [GL-BAS file list](#files-gl-bas).
  <!-- notes:GL-BAS-005 -->
_Add evidence or decisions here._
  <!-- /notes:GL-BAS-005 -->

- [ ] **[GL-BAS-006] Define code and data release boundaries**
  - After: AR-LNT-010, GL-BAS-005.
  - Priority: p2.
  - Active queue: 46.
  - Tasks:
    - Separate app image, schema migrations, parser releases, shared catalog publication and personal DB recovery with independent rollback conditions.
  - Individual files: [GL-BAS file list](#files-gl-bas).
  <!-- notes:GL-BAS-006 -->
_Add evidence or decisions here._
  <!-- /notes:GL-BAS-006 -->

- [ ] **[GL-BAS-007] Set launch scope and readiness criteria**
  - After: AR-LNT-010, GL-BAS-006.
  - Priority: p2.
  - Active queue: 47.
  - Tasks:
    - Ready games/features, supported devices, reviewer group, data quality thresholds and release-blocking defects are agreed explicitly.
  - Individual files: [GL-BAS file list](#files-gl-bas).
  <!-- notes:GL-BAS-007 -->
_Add evidence or decisions here._
  <!-- /notes:GL-BAS-007 -->

- [ ] **[GL-BAS-008] Set maintenance budget and recovery targets**
  - After: AR-LNT-010, GL-BAS-007.
  - Priority: p2.
  - Active queue: 48.
  - Tasks:
    - Owners choose acceptable spend, RPO/RTO, backup retention, maintenance windows and support capacity before selecting paid providers.
  - Individual files: [GL-BAS file list](#files-gl-bas).
  <!-- notes:GL-BAS-008 -->
_Add evidence or decisions here._
  <!-- /notes:GL-BAS-008 -->

- [ ] **[GL-BAS-009] Create release and decision records**
  - After: AR-LNT-010, GL-BAS-008.
  - Priority: p2.
  - Active queue: 49.
  - Tasks:
    - Current SHA, environment, image digests, DB/schema versions, chosen providers and operational owners have one maintained location.
  - Individual files: [GL-BAS file list](#files-gl-bas).
  <!-- notes:GL-BAS-009 -->
_Add evidence or decisions here._
  <!-- /notes:GL-BAS-009 -->

- [ ] **[GL-BAS-010] GATE approve a recoverable baseline**
  - After: AR-LNT-010, GL-BAS-009.
  - Priority: p1.
  - Active queue: 50.
  - Tasks:
    - All baseline evidence is recorded and restore results meet agreed targets.
    - no branches or live data are deleted as a planning action.
  - Individual files: [GL-BAS file list](#files-gl-bas).
  <!-- notes:GL-BAS-010 -->
_Add evidence or decisions here._
  <!-- /notes:GL-BAS-010 -->

### 02 - Human, AI and automation provenance

<a id="files-gl-id"></a>
<details><summary>Individual files for GL-ID (9)</summary>

- [.github/dependabot.yml](../../.github/dependabot.yml) — Planned edit / compatibility check.
- [.github/pull_request_template.md](../../.github/pull_request_template.md) — Planned edit / compatibility check.
- [.github/rulesets/protected-branches.json](../../.github/rulesets/protected-branches.json) — Planned edit / compatibility check.
- [.github/workflows/auto-merge.yml](../../.github/workflows/auto-merge.yml) — Planned edit / compatibility check.
- [.github/workflows/browser-integration.yml](../../.github/workflows/browser-integration.yml) — Planned edit / compatibility check.
- [.github/workflows/ci.yml](../../.github/workflows/ci.yml) — Planned edit / compatibility check.
- [.github/workflows/dependency-audit.yml](../../.github/workflows/dependency-audit.yml) — Planned edit / compatibility check.
- [CHANGELOG.md](../../CHANGELOG.md) — Review contract only.
- [docs/work-plans/01-application-refactoring.md](../../docs/work-plans/01-application-refactoring.md) — Regenerate reference chapter.

</details>

- [ ] **[GL-ID-001] Define an explicit change-origin declaration**
  - After: GL-BAS-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 51.
  - Tasks:
    - PR templates require human, AI-assisted or agent-generated origin, tools/model where relevant, human reviewer and validation evidence.
  - Individual files: [GL-ID file list](#files-gl-id).
  <!-- notes:GL-ID-001 -->
_Add evidence or decisions here._
  <!-- /notes:GL-ID-001 -->

- [ ] **[GL-ID-002] Keep authorship distinct from assistance metadata**
  - After: GL-BAS-010, AR-LNT-010, GL-ID-001.
  - Priority: p2.
  - Active queue: 52.
  - Tasks:
    - Real authors and co-authors remain accurate.
    - AI assistance is declared in PR/trailer metadata without impersonating users or relying on branch names.
  - Individual files: [GL-ID file list](#files-gl-id).
  <!-- notes:GL-ID-002 -->
_Add evidence or decisions here._
  <!-- /notes:GL-ID-002 -->

- [ ] **[GL-ID-003] Use dedicated automation service identities**
  - After: GL-BAS-010, AR-LNT-010, GL-ID-002.
  - Priority: p2.
  - Active queue: 53.
  - Tasks:
    - Bots/GitHub Apps have narrowly scoped credentials and auditable ownership separate from human signing and deployment credentials.
  - Individual files: [GL-ID file list](#files-gl-id).
  <!-- notes:GL-ID-003 -->
_Add evidence or decisions here._
  <!-- /notes:GL-ID-003 -->

- [ ] **[GL-ID-004] Label AI work and human maintenance consistently**
  - After: GL-BAS-010, AR-LNT-010, GL-ID-003.
  - Priority: p2.
  - Active queue: 54.
  - Tasks:
    - Labels and optional trailers can be machine-validated.
    - mixed-origin PRs remain representable and human overrides require a reason.
  - Individual files: [GL-ID file list](#files-gl-id).
  <!-- notes:GL-ID-004 -->
_Add evidence or decisions here._
  <!-- /notes:GL-ID-004 -->

- [ ] **[GL-ID-005] Make origin metadata survive merges and releases**
  - After: GL-BAS-010, AR-LNT-010, GL-ID-004.
  - Priority: p2.
  - Active queue: 55.
  - Tasks:
    - Squash/merge policies retain PR origin and reviewer links in release records.
    - branch deletion does not erase provenance.
  - Individual files: [GL-ID file list](#files-gl-id).
  <!-- notes:GL-ID-005 -->
_Add evidence or decisions here._
  <!-- /notes:GL-ID-005 -->

- [ ] **[GL-ID-006] Enforce review based on risk rather than origin alone**
  - After: GL-BAS-010, AR-LNT-010, GL-ID-005.
  - Priority: p2.
  - Active queue: 56.
  - Tasks:
    - AI and human changes pass the same checks.
    - schema/auth/deployment changes require an accountable human review regardless of author.
  - Individual files: [GL-ID file list](#files-gl-id).
  <!-- notes:GL-ID-006 -->
_Add evidence or decisions here._
  <!-- /notes:GL-ID-006 -->

- [ ] **[GL-ID-007] Evaluate CodeRabbit as advisory review with clear ownership**
  - After: GL-BAS-010, AR-LNT-010, GL-ID-006.
  - Priority: p2.
  - Active queue: 57.
  - Tasks:
    - Confirm integration/privacy/settings and false-positive handling.
    - automated review does not substitute for required human decisions.
  - Individual files: [GL-ID file list](#files-gl-id).
  <!-- notes:GL-ID-007 -->
_Add evidence or decisions here._
  <!-- /notes:GL-ID-007 -->

- [ ] **[GL-ID-008] Restrict privileged workflow execution paths**
  - After: GL-BAS-010, AR-LNT-010, GL-ID-007.
  - Priority: p2.
  - Active queue: 58.
  - Tasks:
    - Review pull_request_target, forks, checkout, token permissions and untrusted script execution before enabling unattended automation.
  - Individual files: [GL-ID file list](#files-gl-id).
  <!-- notes:GL-ID-008 -->
_Add evidence or decisions here._
  <!-- /notes:GL-ID-008 -->

- [ ] **[GL-ID-009] Test provenance policy and exceptions end to end**
  - After: GL-BAS-010, AR-LNT-010, GL-ID-008.
  - Priority: p2.
  - Active queue: 59.
  - Tasks:
    - Human, AI-assisted, bot and mixed-author sample PRs record attribution and pass/fail the intended checks without forged identities.
  - Individual files: [GL-ID file list](#files-gl-id).
  <!-- notes:GL-ID-009 -->
_Add evidence or decisions here._
  <!-- /notes:GL-ID-009 -->

- [ ] **[GL-ID-010] GATE trace a change from author to deployed artifact**
  - After: GL-BAS-010, AR-LNT-010, GL-ID-009.
  - Priority: p1.
  - Active queue: 60.
  - Tasks:
    - A selected release maps its commit, PR, AI declaration, human approval, CI run and artifact digest in an auditable record.
  - Individual files: [GL-ID file list](#files-gl-id).
  <!-- notes:GL-ID-010 -->
_Add evidence or decisions here._
  <!-- /notes:GL-ID-010 -->

### 03 - Existing build pipeline and protected promotion

<a id="files-gl-ci"></a>
<details><summary>Individual files for GL-CI (8)</summary>

- [.github/rulesets/protected-branches.json](../../.github/rulesets/protected-branches.json) — Planned edit / compatibility check.
- [.github/workflows/auto-merge.yml](../../.github/workflows/auto-merge.yml) — Planned edit / compatibility check.
- [.github/workflows/browser-integration.yml](../../.github/workflows/browser-integration.yml) — Planned edit / compatibility check.
- [.github/workflows/ci.yml](../../.github/workflows/ci.yml) — Planned edit / compatibility check.
- [.github/workflows/dependency-audit.yml](../../.github/workflows/dependency-audit.yml) — Planned edit / compatibility check.
- [package.json](../../package.json) — Planned edit / compatibility check.
- [tooling/eslint/project-boundaries.mjs](../../tooling/eslint/project-boundaries.mjs) — Planned edit / compatibility check.
- [tooling/eslint/project-boundaries.test.mjs](../../tooling/eslint/project-boundaries.test.mjs) — Planned edit / compatibility check.

</details>

- [ ] **[GL-CI-001] Record existing CI and promotion workflow capabilities**
  - After: GL-ID-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 61.
  - Tasks:
    - Source inspection confirms lint/test/build, workflow validation, dependency review, separate browser integration and opt-in auto-merge.
    - remote enforcement remains unverified.
  - Individual files: [GL-CI file list](#files-gl-ci).
  <!-- notes:GL-CI-001 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CI-001 -->

- [ ] **[GL-CI-002] Reproduce the declared Node npm and lockfile toolchain**
  - After: GL-ID-010, AR-LNT-010, GL-CI-001.
  - Priority: p2.
  - Active queue: 62.
  - Tasks:
    - Clean checkout and npm ci work on the supported runner/image.
    - dependency changes are deliberate and browser image/package versions match.
  - Individual files: [GL-CI file list](#files-gl-ci).
  <!-- notes:GL-CI-002 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CI-002 -->

- [ ] **[GL-CI-003] Make all required gates execute for the exact candidate SHA**
  - After: GL-ID-010, AR-LNT-010, GL-CI-002.
  - Priority: p1.
  - Active queue: 63.
  - Tasks:
    - Unit/type/lint/build/security/browser checks cover PR, merge-group and merged-main paths.
    - skipped/cancelled/stale runs cannot count as success.
  - Individual files: [GL-CI file list](#files-gl-ci).
  <!-- notes:GL-CI-003 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CI-003 -->

- [ ] **[GL-CI-004] Include parser fixtures and browser integration in release gating**
  - After: GL-ID-010, AR-LNT-010, GL-CI-003.
  - Priority: p2.
  - Active queue: 64.
  - Tasks:
    - Real auth validation, disposable MongoDB, isolated progress/backups/uploads and cleanup checks remain required and produce artifacts on failure.
  - Individual files: [GL-CI file list](#files-gl-ci).
  <!-- notes:GL-CI-004 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CI-004 -->

- [ ] **[GL-CI-005] Review runner OS action pinning caches and secrets**
  - After: GL-ID-010, AR-LNT-010, GL-CI-004.
  - Priority: p2.
  - Active queue: 65.
  - Tasks:
    - Supported OS images, pinned action revisions, least privilege, lockfile caches and dependency/security scans have maintained update policies.
  - Individual files: [GL-CI file list](#files-gl-ci).
  <!-- notes:GL-CI-005 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CI-005 -->

- [ ] **[GL-CI-006] Verify branch rulesets on the actual repository**
  - After: GL-ID-010, AR-LNT-010, GL-CI-005.
  - Priority: p2.
  - Active queue: 66.
  - Tasks:
    - Required reviews/check contexts, force-push restrictions and bypass roles are tested against a deliberately failing PR.
  - Individual files: [GL-CI file list](#files-gl-ci).
  <!-- notes:GL-CI-006 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CI-006 -->

- [ ] **[GL-CI-007] Implement safe dev-to-main automatic promotion**
  - After: GL-ID-010, AR-LNT-010, GL-CI-006.
  - Priority: p2.
  - Active queue: 67.
  - Tasks:
    - A protected promotion PR uses match-head SHA and required checks/reviews.
    - no direct push or blanket admin bypass replaces approval gates.
  - Individual files: [GL-CI file list](#files-gl-ci).
  <!-- notes:GL-CI-007 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CI-007 -->

- [ ] **[GL-CI-008] Verify automation trigger and token behavior**
  - After: GL-ID-010, AR-LNT-010, GL-CI-007.
  - Priority: p2.
  - Active queue: 68.
  - Tasks:
    - Chosen App/token identity actually triggers subsequent checks and deployments.
    - same-repo restrictions and no privileged PR checkout are tested.
  - Individual files: [GL-CI file list](#files-gl-ci).
  <!-- notes:GL-CI-008 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CI-008 -->

- [ ] **[GL-CI-009] Build scan and publish immutable release artifacts**
  - After: GL-ID-010, AR-LNT-010, GL-CI-008.
  - Priority: p2.
  - Active queue: 69.
  - Tasks:
    - App/parser images, SBOM, checksums and provenance are keyed to verified SHA/digest.
    - failed scans or tests block publication.
  - Individual files: [GL-CI file list](#files-gl-ci).
  <!-- notes:GL-CI-009 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CI-009 -->

- [ ] **[GL-CI-010] GATE rehearse success failure hotfix and rollback promotion**
  - After: GL-ID-010, AR-LNT-010, GL-CI-009.
  - Priority: p1.
  - Active queue: 70.
  - Tasks:
    - Failed dev stays unmerged, passing reviewed dev promotes, a main hotfix returns to dev and the previous tested artifact remains deployable.
  - Individual files: [GL-CI file list](#files-gl-ci).
  <!-- notes:GL-CI-010 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CI-010 -->

### 04 - Release management and changelog lifecycle

<a id="files-gl-rel"></a>
<details><summary>Individual files for GL-REL (12)</summary>

- [.github/release.yml](../../.github/release.yml) — Proposed new file (not created yet).
- [.github/rulesets/protected-branches.json](../../.github/rulesets/protected-branches.json) — Planned edit / compatibility check.
- [.github/workflows/auto-merge.yml](../../.github/workflows/auto-merge.yml) — Planned edit / compatibility check.
- [.github/workflows/browser-integration.yml](../../.github/workflows/browser-integration.yml) — Planned edit / compatibility check.
- [.github/workflows/ci.yml](../../.github/workflows/ci.yml) — Planned edit / compatibility check.
- [.github/workflows/dependency-audit.yml](../../.github/workflows/dependency-audit.yml) — Planned edit / compatibility check.
- [.github/workflows/release.yml](../../.github/workflows/release.yml) — Proposed new file (not created yet).
- [CHANGELOG.md](../../CHANGELOG.md) — Planned edit.
- [docs/operations/release-manifest.schema.json](../../docs/operations/release-manifest.schema.json) — Proposed new file (not created yet).
- [docs/operations/release-policy.md](../../docs/operations/release-policy.md) — Planned edit.
- [package-lock.json](../../package-lock.json) — Planned edit / compatibility check.
- [package.json](../../package.json) — Planned edit / compatibility check.

</details>

- [ ] **[GL-REL-001] Define application and data release version policies**
  - After: GL-CI-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 91.
  - Tasks:
    - Choose version rules for web/API/parser artifacts, schema migrations and shared catalog publication.
    - Keep application versions separate from game patch versions.
    - Record ownership and compatibility guarantees.
  - Individual files: [GL-REL file list](#files-gl-rel).
  <!-- notes:GL-REL-001 -->
_Add evidence or decisions here._
  <!-- /notes:GL-REL-001 -->

- [ ] **[GL-REL-002] Establish the canonical changelog and preserve history**
  - After: GL-CI-010, AR-LNT-010, GL-REL-001.
  - Priority: p2.
  - Active queue: 92.
  - Tasks:
    - Adopt CHANGELOG.md as the canonical file.
    - Migrate CHANGLOG.md without dropping dated entries.
    - Define Unreleased, Added, Changed, Fixed, Deprecated, Removed and Security sections and a reviewer.
  - Individual files: [GL-REL file list](#files-gl-rel).
  <!-- notes:GL-REL-002 -->
_Add evidence or decisions here._
  <!-- /notes:GL-REL-002 -->

- [ ] **[GL-REL-003] Collect reviewed change notes with each pull request**
  - After: GL-CI-010, AR-LNT-010, GL-REL-002.
  - Priority: p2.
  - Active queue: 93.
  - Tasks:
    - Select one notes workflow such as changesets, release-please or reviewed PR fragments.
    - Require meaningful user-facing changes, migration impact and issue links without exposing secrets or private data.
  - Individual files: [GL-REL file list](#files-gl-rel).
  <!-- notes:GL-REL-003 -->
_Add evidence or decisions here._
  <!-- /notes:GL-REL-003 -->

- [ ] **[GL-REL-004] Maintain Unreleased entries during development**
  - After: GL-CI-010, AR-LNT-010, GL-REL-003.
  - Priority: p2.
  - Active queue: 94.
  - Tasks:
    - Add notes before merge, review them for accuracy and deduplicate related changes.
    - Keep internal maintenance separate from user-facing changes.
    - An empty release must not fabricate notes.
  - Individual files: [GL-REL file list](#files-gl-rel).
  <!-- notes:GL-REL-004 -->
_Add evidence or decisions here._
  <!-- /notes:GL-REL-004 -->

- [ ] **[GL-REL-005] Create immutable version tags and release manifests**
  - After: GL-CI-010, AR-LNT-010, GL-REL-004.
  - Priority: p2.
  - Active queue: 95.
  - Tasks:
    - A release links its version and tag to the exact tested SHA, image digests, checksums, schema compatibility, source/data release IDs and CI evidence.
    - Never reuse a published version or mutable artifact identity.
  - Individual files: [GL-REL file list](#files-gl-rel).
  <!-- notes:GL-REL-005 -->
_Add evidence or decisions here._
  <!-- /notes:GL-REL-005 -->

- [ ] **[GL-REL-006] Draft review and publish release notes**
  - After: GL-CI-010, AR-LNT-010, GL-REL-005.
  - Priority: p2.
  - Active queue: 96.
  - Tasks:
    - Generate a draft from approved notes and changelog entries, obtain human approval, then publish the release.
    - Move Unreleased entries into a dated version section and record migration and rollback requirements.
  - Individual files: [GL-REL file list](#files-gl-rel).
  <!-- notes:GL-REL-006 -->
_Add evidence or decisions here._
  <!-- /notes:GL-REL-006 -->

- [ ] **[GL-REL-007] Track deployment promotion separately from releases**
  - After: GL-CI-010, AR-LNT-010, GL-REL-006.
  - Priority: p2.
  - Active queue: 97.
  - Tasks:
    - Promote the same verified artifact through approved destinations without rebuilding.
    - Record environment, version, digest, migration result and health verification.
    - A released artifact is not automatically a successful deployment.
  - Individual files: [GL-REL file list](#files-gl-rel).
  <!-- notes:GL-REL-007 -->
_Add evidence or decisions here._
  <!-- /notes:GL-REL-007 -->

- [ ] **[GL-REL-008] Document hotfix rollback and withdrawn-release handling**
  - After: GL-CI-010, AR-LNT-010, GL-REL-007.
  - Priority: p1.
  - Active queue: 98.
  - Tasks:
    - Define emergency review, hotfix versioning, merge-back to dev and rollback to a compatible artifact/data state.
    - Record withdrawn releases and corrective notes.
    - never erase published history.
  - Individual files: [GL-REL file list](#files-gl-rel).
  <!-- notes:GL-REL-008 -->
_Add evidence or decisions here._
  <!-- /notes:GL-REL-008 -->

- [ ] **[GL-REL-009] Expose release identity and changelog to reviewers**
  - After: GL-CI-010, AR-LNT-010, GL-REL-008.
  - Priority: p2.
  - Active queue: 99.
  - Tasks:
    - The app identifies its version/build and links maintained changes.
    - Feedback includes a redacted release identifier.
    - Changelog publication is independent of game content or personal progress.
  - Individual files: [GL-REL file list](#files-gl-rel).
  <!-- notes:GL-REL-009 -->
_Add evidence or decisions here._
  <!-- /notes:GL-REL-009 -->

- [ ] **[GL-REL-010] GATE rehearse the complete release lifecycle**
  - After: GL-CI-010, AR-LNT-010, GL-REL-009.
  - Priority: p1.
  - Active queue: 100.
  - Tasks:
    - A sample PR supplies notes, passes required checks, produces a reviewed changelog/tag/manifest, deploys one immutable artifact and demonstrates rollback and a subsequent hotfix without rewriting history.
  - Individual files: [GL-REL file list](#files-gl-rel).
  <!-- notes:GL-REL-010 -->
_Add evidence or decisions here._
  <!-- /notes:GL-REL-010 -->

### 05 - Private NAS deployment and controlled data

<a id="files-gl-nas"></a>
<details><summary>Individual files for GL-NAS (11)</summary>

- [deploy/nas/.env.example](../../deploy/nas/.env.example) — Proposed new file (not created yet).
- [deploy/nas/compose.yml](../../deploy/nas/compose.yml) — Proposed new file (not created yet).
- [docs/work-plans/03-go-live.md](../../docs/work-plans/03-go-live.md) — Regenerate reference chapter.
- [projects/data-parser/Dockerfile](../../projects/data-parser/Dockerfile) — Planned edit / compatibility check.
- [projects/middleware/Dockerfile](../../projects/middleware/Dockerfile) — Proposed new file (not created yet).
- [projects/middleware/src/app/app.ts](../../projects/middleware/src/app/app.ts) — Planned edit / compatibility check.
- [projects/middleware/src/app/app.types.ts](../../projects/middleware/src/app/app.types.ts) — Planned edit / compatibility check.
- [projects/middleware/src/app/routes.ts](../../projects/middleware/src/app/routes.ts) — Planned edit / compatibility check.
- [projects/middleware/src/app/server.ts](../../projects/middleware/src/app/server.ts) — Planned edit / compatibility check.
- [projects/middleware/src/config/cors.ts](../../projects/middleware/src/config/cors.ts) — Planned edit / compatibility check.
- [projects/middleware/src/config/environment.ts](../../projects/middleware/src/config/environment.ts) — Planned edit / compatibility check.

</details>

- [ ] **[GL-NAS-001] Inspect the existing NAS MongoDB deployment**
  - After: GL-REL-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 121.
  - Tasks:
    - Record the running MongoDB container and version.
    - Record DSM, Container Manager, published ports and persistent volumes.
    - Preserve the existing database.
    - Verify backup and recovery separately.
  - Individual files: [GL-NAS file list](#files-gl-nas).
  <!-- notes:GL-NAS-001 -->
_Add evidence or decisions here._
  <!-- /notes:GL-NAS-001 -->

- [ ] **[GL-NAS-002] Package a production app and API runtime**
  - After: GL-REL-010, AR-LNT-010, GL-NAS-001.
  - Priority: p2.
  - Active queue: 122.
  - Tasks:
    - A same-origin Angular/API image has configurable listen host/port, static serving, health/readiness checks and graceful shutdown.
    - developer npm start is not the production command.
  - Individual files: [GL-NAS file list](#files-gl-nas).
  <!-- notes:GL-NAS-002 -->
_Add evidence or decisions here._
  <!-- /notes:GL-NAS-002 -->

- [ ] **[GL-NAS-003] Move uploads outside the source checkout**
  - After: GL-REL-010, AR-LNT-010, GL-NAS-002.
  - Priority: p2.
  - Active queue: 123.
  - Tasks:
    - Durable media storage preserves existing public URLs and metadata with permissions, backup/restore and upgrade-safe mounts.
  - Individual files: [GL-NAS file list](#files-gl-nas).
  <!-- notes:GL-NAS-003 -->
_Add evidence or decisions here._
  <!-- /notes:GL-NAS-003 -->

- [ ] **[GL-NAS-004] Define a reproducible private container stack**
  - After: GL-REL-010, AR-LNT-010, GL-NAS-003.
  - Priority: p2.
  - Active queue: 124.
  - Tasks:
    - Versioned Compose/Container Manager project separates app, DB, parser, secrets, health checks and durable volumes.
    - bridge networking and explicit bindings are documented.
  - Individual files: [GL-NAS file list](#files-gl-nas).
  <!-- notes:GL-NAS-004 -->
_Add evidence or decisions here._
  <!-- /notes:GL-NAS-004 -->

- [ ] **[GL-NAS-005] Protect NAS and MongoDB network access**
  - After: GL-REL-010, AR-LNT-010, GL-NAS-004.
  - Priority: p1.
  - Active queue: 125.
  - Tasks:
    - Keep NAS LAN/VPN-only, DB off public internet, use scoped DB accounts, private HTTPS where configured and tested local Auth0 origins/callback/logout URLs.
  - Individual files: [GL-NAS file list](#files-gl-nas).
  <!-- notes:GL-NAS-005 -->
_Add evidence or decisions here._
  <!-- /notes:GL-NAS-005 -->

- [ ] **[GL-NAS-006] Verify existing NAS data and prepare app connectivity**
  - After: GL-REL-010, AR-LNT-010, GL-NAS-005.
  - Priority: p1.
  - Active queue: 126.
  - Tasks:
    - Back up the existing NAS database and media.
    - Verify record counts, indexes and scoped credentials.
    - Test application connectivity.
    - Plan an additional import only if required data is missing.
    - Do not recreate a completed database deployment.
  - Individual files: [GL-NAS file list](#files-gl-nas).
  <!-- notes:GL-NAS-006 -->
_Add evidence or decisions here._
  <!-- /notes:GL-NAS-006 -->

- [ ] **[GL-NAS-007] Implement simple pull-based deployment and rollback**
  - After: GL-REL-010, AR-LNT-010, GL-NAS-006.
  - Priority: p1.
  - Active queue: 127.
  - Tasks:
    - NAS pulls only an approved release digest/manifest with health checks, backup-before-migration and a one-command previous-release rollback.
  - Individual files: [GL-NAS file list](#files-gl-nas).
  <!-- notes:GL-NAS-007 -->
_Add evidence or decisions here._
  <!-- /notes:GL-NAS-007 -->

- [ ] **[GL-NAS-008] Rehearse updates without a staging environment**
  - After: GL-REL-010, AR-LNT-010, GL-NAS-007.
  - Priority: p2.
  - Active queue: 128.
  - Tasks:
    - Disposable CI and temporary restore containers verify migrations.
    - production maintenance windows and restore steps replace an assumed second permanent environment.
  - Individual files: [GL-NAS file list](#files-gl-nas).
  <!-- notes:GL-NAS-008 -->
_Add evidence or decisions here._
  <!-- /notes:GL-NAS-008 -->

- [ ] **[GL-NAS-009] Document NAS patching backups and resource limits**
  - After: GL-REL-010, AR-LNT-010, GL-NAS-008.
  - Priority: p1.
  - Active queue: 129.
  - Tasks:
    - OS/container updates, logs, disk alerts, UPS/restart behavior and off-NAS recovery copies have owners and a tested schedule.
  - Individual files: [GL-NAS file list](#files-gl-nas).
  <!-- notes:GL-NAS-009 -->
_Add evidence or decisions here._
  <!-- /notes:GL-NAS-009 -->

- [ ] **[GL-NAS-010] GATE operate one stable private NAS deployment**
  - After: GL-REL-010, AR-LNT-010, GL-NAS-009.
  - Priority: p1.
  - Active queue: 130.
  - Tasks:
    - Local/VPN clients can authenticate, edit, upload and restore data.
    - no router forwarding or public NAS endpoint is required.
  - Individual files: [GL-NAS file list](#files-gl-nas).
  <!-- notes:GL-NAS-010 -->
_Add evidence or decisions here._
  <!-- /notes:GL-NAS-010 -->

### 06 - NAS crawler scheduling and operational reports

<a id="files-gl-cron"></a>
<details><summary>Individual files for GL-CRON (5)</summary>

- [deploy/nas/run-parsers.sh](../../deploy/nas/run-parsers.sh) — Proposed new file (not created yet).
- [docs/work-plans/02-data-parser-expansion.md](../../docs/work-plans/02-data-parser-expansion.md) — Regenerate reference chapter.
- [projects/data-parser/Dockerfile](../../projects/data-parser/Dockerfile) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/run-report.ts](../../projects/data-parser/src/sync/run-report.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/runner.ts](../../projects/data-parser/src/sync/runner.ts) — Planned edit / compatibility check.

</details>

- [ ] **[GL-CRON-001] Validate the parser container on the actual NAS**
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: 181.
  - Tasks:
    - Match supported browser/runtime versions, non-root browser sandbox settings, resource limits and required fonts/libraries with a real source smoke test.
  - Individual files: [GL-CRON file list](#files-gl-cron).
  <!-- notes:GL-CRON-001 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CRON-001 -->

- [ ] **[GL-CRON-002] Validate headed browser requirements honestly**
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-001.
  - Priority: p2.
  - Active queue: 182.
  - Tasks:
    - If headed mode is required, test Xvfb/display setup and unattended behavior.
    - desktop browser success or Cloudflare access is not assumed to transfer to NAS.
  - Individual files: [GL-CRON file list](#files-gl-cron).
  <!-- notes:GL-CRON-002 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CRON-002 -->

- [ ] **[GL-CRON-003] Create one Monday scheduler for a two-month horizon**
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-002.
  - Priority: p2.
  - Active queue: 183.
  - Tasks:
    - DSM Task Scheduler or cron runs an explicit timezone, command, environment and working directory.
    - exactly one schedule owns the import.
  - Individual files: [GL-CRON file list](#files-gl-cron).
  <!-- notes:GL-CRON-003 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CRON-003 -->

- [ ] **[GL-CRON-004] Prevent overlapping crawler and deployment runs**
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-003.
  - Priority: p2.
  - Active queue: 184.
  - Tasks:
    - A durable lock, bounded runtime, retry/backoff and missed-run behavior prevent duplicate imports and abandoned lock files.
  - Individual files: [GL-CRON file list](#files-gl-cron).
  <!-- notes:GL-CRON-004 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CRON-004 -->

- [ ] **[GL-CRON-005] Store secrets reports and browser state safely**
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-004.
  - Priority: p2.
  - Active queue: 185.
  - Tasks:
    - Scoped catalog-only credentials, protected source sessions, bounded snapshots and sanitized logs live outside the image and repository.
  - Individual files: [GL-CRON file list](#files-gl-cron).
  <!-- notes:GL-CRON-005 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CRON-005 -->

- [ ] **[GL-CRON-006] Handle partial source failures and protection pages**
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-005.
  - Priority: p1.
  - Active queue: 186.
  - Tasks:
    - Distinct statuses, permitted alternate sources and manual follow-up preserve existing data.
    - do not try to bypass source protection.
  - Individual files: [GL-CRON file list](#files-gl-cron).
  <!-- notes:GL-CRON-006 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CRON-006 -->

- [ ] **[GL-CRON-007] Add run health alerts and freshness checks**
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-006.
  - Priority: p2.
  - Active queue: 187.
  - Tasks:
    - Failed/missed/partial runs, unexpectedly empty sources and stale capabilities alert an owner with run IDs and actionable diagnostics.
  - Individual files: [GL-CRON file list](#files-gl-cron).
  <!-- notes:GL-CRON-007 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CRON-007 -->

- [ ] **[GL-CRON-008] Test replay retry and idempotence on NAS**
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-007.
  - Priority: p2.
  - Active queue: 188.
  - Tasks:
    - Repeated fixtures, interrupted writes and reruns preserve identities and personal data.
    - valid partial imports follow the agreed policy.
  - Individual files: [GL-CRON file list](#files-gl-cron).
  <!-- notes:GL-CRON-008 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CRON-008 -->

- [ ] **[GL-CRON-009] Document scheduler maintenance and source review**
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-008.
  - Priority: p2.
  - Active queue: 189.
  - Tasks:
    - Updating browser versions, expiring sessions, adding sources and disabling a broken capability have a reproducible runbook.
  - Individual files: [GL-CRON file list](#files-gl-cron).
  <!-- notes:GL-CRON-009 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CRON-009 -->

- [ ] **[GL-CRON-010] GATE observe scheduled runs and recovery evidence**
  - After: GL-NAS-010, DP-CON-010, AR-LNT-010, GL-CRON-009.
  - Priority: p1.
  - Active queue: 190.
  - Tasks:
    - Multiple scheduled/manual rehearsals meet coverage and freshness targets, with verified locks, alert delivery and report retention.
  - Individual files: [GL-CRON file list](#files-gl-cron).
  <!-- notes:GL-CRON-010 -->
_Add evidence or decisions here._
  <!-- /notes:GL-CRON-010 -->

### 07 - Shared catalog publication from NAS to remote DB

<a id="files-gl-sync"></a>
<details><summary>Individual files for GL-SYNC (82)</summary>

- [docs/work-plans/01-application-refactoring.md](../../docs/work-plans/01-application-refactoring.md) — Regenerate reference chapter.
- [projects/data-parser/src/sync/achievement-source.spec.ts](../../projects/data-parser/src/sync/achievement-source.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/achievement-source.ts](../../projects/data-parser/src/sync/achievement-source.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/browser-source.ts](../../projects/data-parser/src/sync/browser-source.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/collectible-review.spec.ts](../../projects/data-parser/src/sync/collectible-review.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/collectible-review.ts](../../projects/data-parser/src/sync/collectible-review.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/endfield-event-details.spec.ts](../../projects/data-parser/src/sync/endfield-event-details.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/endfield-event-details.ts](../../projects/data-parser/src/sync/endfield-event-details.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/endfield-items.spec.ts](../../projects/data-parser/src/sync/endfield-items.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/endfield-items.ts](../../projects/data-parser/src/sync/endfield-items.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/event-dates.spec.ts](../../projects/data-parser/src/sync/event-dates.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/event-source.ts](../../projects/data-parser/src/sync/event-source.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/event-task-import.spec.ts](../../projects/data-parser/src/sync/event-task-import.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/extract.ts](../../projects/data-parser/src/sync/extract.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/game-profiles.ts](../../projects/data-parser/src/sync/game-profiles.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/game-sync.ts](../../projects/data-parser/src/sync/game-sync.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/gear-icons.spec.ts](../../projects/data-parser/src/sync/gear-icons.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/gear-icons.ts](../../projects/data-parser/src/sync/gear-icons.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/gear-review.spec.ts](../../projects/data-parser/src/sync/gear-review.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/gear-review.ts](../../projects/data-parser/src/sync/gear-review.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/genshin-event-types.spec.ts](../../projects/data-parser/src/sync/genshin-event-types.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/genshin-event-types.ts](../../projects/data-parser/src/sync/genshin-event-types.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/hsr-achievement-source.spec.ts](../../projects/data-parser/src/sync/hsr-achievement-source.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/index-sources.ts](../../projects/data-parser/src/sync/index-sources.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/infobox.ts](../../projects/data-parser/src/sync/infobox.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/recurring-events.ts](../../projects/data-parser/src/sync/recurring-events.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/redemption-codes.spec.ts](../../projects/data-parser/src/sync/redemption-codes.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/redemption-codes.ts](../../projects/data-parser/src/sync/redemption-codes.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/retry-queue.spec.ts](../../projects/data-parser/src/sync/retry-queue.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/retry-queue.ts](../../projects/data-parser/src/sync/retry-queue.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/run-report.spec.ts](../../projects/data-parser/src/sync/run-report.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/run-report.ts](../../projects/data-parser/src/sync/run-report.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/runner.ts](../../projects/data-parser/src/sync/runner.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/silver-palace.spec.ts](../../projects/data-parser/src/sync/silver-palace.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/silver-palace.ts](../../projects/data-parser/src/sync/silver-palace.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/source-adapters.ts](../../projects/data-parser/src/sync/source-adapters.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/source-archive.spec.ts](../../projects/data-parser/src/sync/source-archive.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/source-archive.ts](../../projects/data-parser/src/sync/source-archive.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/source-health.spec.ts](../../projects/data-parser/src/sync/source-health.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/source-health.ts](../../projects/data-parser/src/sync/source-health.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/source-id.ts](../../projects/data-parser/src/sync/source-id.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/story-source-review.spec.ts](../../projects/data-parser/src/sync/story-source-review.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/story-source-review.ts](../../projects/data-parser/src/sync/story-source-review.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/sync.spec.ts](../../projects/data-parser/src/sync/sync.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/types.ts](../../projects/data-parser/src/sync/types.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/weekly-review.spec.ts](../../projects/data-parser/src/sync/weekly-review.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/weekly-review.ts](../../projects/data-parser/src/sync/weekly-review.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/wuwa-event-types.spec.ts](../../projects/data-parser/src/sync/wuwa-event-types.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/wuwa-event-types.ts](../../projects/data-parser/src/sync/wuwa-event-types.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/wuwa-supplement.ts](../../projects/data-parser/src/sync/wuwa-supplement.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/youtube-sources.ts](../../projects/data-parser/src/sync/youtube-sources.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/youtube-story-review.spec.ts](../../projects/data-parser/src/sync/youtube-story-review.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/youtube-story-review.ts](../../projects/data-parser/src/sync/youtube-story-review.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/zzz-achievement-source.spec.ts](../../projects/data-parser/src/sync/zzz-achievement-source.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/zzz-event-types.spec.ts](../../projects/data-parser/src/sync/zzz-event-types.spec.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/zzz-event-types.ts](../../projects/data-parser/src/sync/zzz-event-types.ts) — Planned edit / compatibility check.
- [projects/data-parser/src/sync/zzz-source-subtype.ts](../../projects/data-parser/src/sync/zzz-source-subtype.ts) — Planned edit / compatibility check.
- [projects/middleware/scripts/publish-shared-catalog.ts](../../projects/middleware/scripts/publish-shared-catalog.ts) — Proposed new file (not created yet).
- [projects/middleware/src/modules/documents/achievements.test.ts](../../projects/middleware/src/modules/documents/achievements.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/character-document.test.ts](../../projects/middleware/src/modules/documents/character-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/character-document.ts](../../projects/middleware/src/modules/documents/character-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/entity-id.test.ts](../../projects/middleware/src/modules/documents/entity-id.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/game-configuration-document.test.ts](../../projects/middleware/src/modules/documents/game-configuration-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/game-configuration-document.ts](../../projects/middleware/src/modules/documents/game-configuration-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/game-document.test.ts](../../projects/middleware/src/modules/documents/game-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/game-document.ts](../../projects/middleware/src/modules/documents/game-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/inventory-document.test.ts](../../projects/middleware/src/modules/documents/inventory-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/inventory-document.ts](../../projects/middleware/src/modules/documents/inventory-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/main-quests/main-quest-document.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/main-quests/main-quest.test.ts](../../projects/middleware/src/modules/documents/main-quests/main-quest.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stored-document.types.ts](../../projects/middleware/src/modules/documents/stored-document.types.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/content-reference.test.ts](../../projects/middleware/src/modules/documents/stories/content-reference.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/content-relationships.test.ts](../../projects/middleware/src/modules/documents/stories/content-relationships.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-checklist.test.ts](../../projects/middleware/src/modules/documents/stories/story-checklist.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-document.test.ts](../../projects/middleware/src/modules/documents/stories/story-document.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-document.ts](../../projects/middleware/src/modules/documents/stories/story-document.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-group-progress.test.ts](../../projects/middleware/src/modules/documents/stories/story-group-progress.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-preservation.test.ts](../../projects/middleware/src/modules/documents/stories/story-preservation.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-progress.service.ts](../../projects/middleware/src/modules/documents/stories/story-progress.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-redesign.test.ts](../../projects/middleware/src/modules/documents/stories/story-redesign.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/story-template.test.ts](../../projects/middleware/src/modules/documents/stories/story-template.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/modules/documents/stories/template-conversion.test.ts](../../projects/middleware/src/modules/documents/stories/template-conversion.test.ts) — Planned edit / compatibility check.

</details>

- [ ] **[GL-SYNC-001] Define publishable shared data and account exclusions**
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - An explicit allowlist includes canonical game catalogs/rules and referenced media.
    - auth, users, progress, personal libraries/builds and secret/local settings are excluded.
  - Individual files: [GL-SYNC file list](#files-gl-sync).
  <!-- notes:GL-SYNC-001 -->
_Add evidence or decisions here._
  <!-- /notes:GL-SYNC-001 -->

- [ ] **[GL-SYNC-002] Choose the authoritative writer for each shared field**
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-001.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - NAS editor/parser ownership and remote edits have a conflict policy.
    - avoid an undefined bidirectional full-DB synchronization design.
  - Individual files: [GL-SYNC file list](#files-gl-sync).
  <!-- notes:GL-SYNC-002 -->
_Add evidence or decisions here._
  <!-- /notes:GL-SYNC-002 -->

- [ ] **[GL-SYNC-003] Choose and provision a compatible remote database**
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-002.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Compare managed versus self-managed options against backup, region, TLS, version compatibility and cost.
    - get approval before spending or uploading real data.
  - Individual files: [GL-SYNC file list](#files-gl-sync).
  <!-- notes:GL-SYNC-003 -->
_Add evidence or decisions here._
  <!-- /notes:GL-SYNC-003 -->

- [ ] **[GL-SYNC-004] Create scoped publisher and application credentials**
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-003.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Publisher writes only approved shared collections.
    - runtime accounts have appropriate limits.
    - TLS and source network controls are verified.
  - Individual files: [GL-SYNC file list](#files-gl-sync).
  <!-- notes:GL-SYNC-004 -->
_Add evidence or decisions here._
  <!-- /notes:GL-SYNC-004 -->

- [ ] **[GL-SYNC-005] Export versioned shared-data packages with checksums**
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-004.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - A dry-run release manifest includes schema version, canonical IDs, counts, field diffs and all referenced asset hashes.
  - Individual files: [GL-SYNC file list](#files-gl-sync).
  <!-- notes:GL-SYNC-005 -->
_Add evidence or decisions here._
  <!-- /notes:GL-SYNC-005 -->

- [ ] **[GL-SYNC-006] Publish assets before activating referencing records**
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-005.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Remote media upload verifies checksums/URLs and attribution.
    - failed copies cannot leave a supposedly complete catalog release.
  - Individual files: [GL-SYNC file list](#files-gl-sync).
  <!-- notes:GL-SYNC-006 -->
_Add evidence or decisions here._
  <!-- /notes:GL-SYNC-006 -->

- [ ] **[GL-SYNC-007] Apply idempotent revision-checked shared releases**
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-006.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Validate package/base revision, stage/apply safely, record run IDs and reject stale or incompatible releases without touching account data.
  - Individual files: [GL-SYNC file list](#files-gl-sync).
  <!-- notes:GL-SYNC-007 -->
_Add evidence or decisions here._
  <!-- /notes:GL-SYNC-007 -->

- [ ] **[GL-SYNC-008] Rehearse failed publication and shared-data rollback**
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-007.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Partial imports, stale manifests and media failures recover to a consistent shared release while remote account writes continue to survive.
  - Individual files: [GL-SYNC file list](#files-gl-sync).
  <!-- notes:GL-SYNC-008 -->
_Add evidence or decisions here._
  <!-- /notes:GL-SYNC-008 -->

- [ ] **[GL-SYNC-009] Test remote account isolation during catalog refresh**
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-008.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Two synthetic remote users retain inventory, character copies, teams, event completion and story position through repeated publication.
  - Individual files: [GL-SYNC file list](#files-gl-sync).
  <!-- notes:GL-SYNC-009 -->
_Add evidence or decisions here._
  <!-- /notes:GL-SYNC-009 -->

- [ ] **[GL-SYNC-010] GATE prove selective NAS-to-remote promotion**
  - After: GL-CRON-010, DP-DEL-010, AR-LNT-010, GL-SYNC-009.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Signed-off manifest, audit report and restore evidence show only allowed shared records/assets moved.
    - no whole local DB replacement is used for routine publishing.
  - Individual files: [GL-SYNC file list](#files-gl-sync).
  <!-- notes:GL-SYNC-010 -->
_Add evidence or decisions here._
  <!-- /notes:GL-SYNC-010 -->

### 08 - External hosting, friend review and ongoing go-live

<a id="files-gl-pub"></a>
<details><summary>Individual files for GL-PUB (47)</summary>

- [.github/workflows/auto-merge.yml](../../.github/workflows/auto-merge.yml) — Planned edit / compatibility check.
- [.github/workflows/browser-integration.yml](../../.github/workflows/browser-integration.yml) — Planned edit / compatibility check.
- [.github/workflows/ci.yml](../../.github/workflows/ci.yml) — Planned edit / compatibility check.
- [.github/workflows/dependency-audit.yml](../../.github/workflows/dependency-audit.yml) — Planned edit / compatibility check.
- [docs/work-plans/03-go-live.md](../../docs/work-plans/03-go-live.md) — Regenerate reference chapter.
- [projects/guides-app/src/app/core/auth/auth.store.spec.ts](../../projects/guides-app/src/app/core/auth/auth.store.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/auth/auth.store.ts](../../projects/guides-app/src/app/core/auth/auth.store.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/auth/editor-review.guard.spec.ts](../../projects/guides-app/src/app/core/auth/editor-review.guard.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/auth/editor-review.guard.ts](../../projects/guides-app/src/app/core/auth/editor-review.guard.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/auth/game-workspace.guard.spec.ts](../../projects/guides-app/src/app/core/auth/game-workspace.guard.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/auth/game-workspace.guard.ts](../../projects/guides-app/src/app/core/auth/game-workspace.guard.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-library-account.spec.ts](../../projects/guides-app/src/app/core/state/game-library-account.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-navigation-preferences.spec.ts](../../projects/guides-app/src/app/core/state/game-navigation-preferences.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-navigation-preferences.ts](../../projects/guides-app/src/app/core/state/game-navigation-preferences.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-navigation.spec.ts](../../projects/guides-app/src/app/core/state/game-navigation.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-navigation.ts](../../projects/guides-app/src/app/core/state/game-navigation.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-registry.store.spec.ts](../../projects/guides-app/src/app/core/state/game-registry.store.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-switcher-control.spec.ts](../../projects/guides-app/src/app/core/state/game-switcher-control.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/game-switcher-control.ts](../../projects/guides-app/src/app/core/state/game-switcher-control.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/linked-events.spec.ts](../../projects/guides-app/src/app/core/state/linked-events.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/merge-updates.ts](../../projects/guides-app/src/app/core/state/merge-updates.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/account-progress-client.ts](../../projects/guides-app/src/app/core/state/services/account-progress-client.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/catalog-client.ts](../../projects/guides-app/src/app/core/state/services/catalog-client.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/character-edits.ts](../../projects/guides-app/src/app/core/state/services/character-edits.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/game-library-merge.spec.ts](../../projects/guides-app/src/app/core/state/services/game-library-merge.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/game-library-merge.ts](../../projects/guides-app/src/app/core/state/services/game-library-merge.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/guest-progress-storage-migration.spec.ts](../../projects/guides-app/src/app/core/state/services/guest-progress-storage-migration.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/guest-progress-storage.spec.ts](../../projects/guides-app/src/app/core/state/services/guest-progress-storage.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/guest-progress-storage.ts](../../projects/guides-app/src/app/core/state/services/guest-progress-storage.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/inventory-edits.ts](../../projects/guides-app/src/app/core/state/services/inventory-edits.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/team-edits.ts](../../projects/guides-app/src/app/core/state/services/team-edits.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/services/workspace-api.ts](../../projects/guides-app/src/app/core/state/services/workspace-api.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/workspace.store.spec.ts](../../projects/guides-app/src/app/core/state/workspace.store.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/state/workspace.store.ts](../../projects/guides-app/src/app/core/state/workspace.store.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/theme/theme.service.spec.ts](../../projects/guides-app/src/app/core/theme/theme.service.spec.ts) — Planned edit / compatibility check.
- [projects/guides-app/src/app/core/theme/theme.service.ts](../../projects/guides-app/src/app/core/theme/theme.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/auth/auth.middleware.ts](../../projects/middleware/src/core/auth/auth.middleware.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/auth/auth.service.ts](../../projects/middleware/src/core/auth/auth.service.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/auth/auth.types.ts](../../projects/middleware/src/core/auth/auth.types.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/auth/providers/auth0.provider.test.ts](../../projects/middleware/src/core/auth/providers/auth0.provider.test.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/auth/providers/auth0.provider.ts](../../projects/middleware/src/core/auth/providers/auth0.provider.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/database/connection.ts](../../projects/middleware/src/core/database/connection.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/errors/app-error.ts](../../projects/middleware/src/core/errors/app-error.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/errors/error-handler.ts](../../projects/middleware/src/core/errors/error-handler.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/http/rate-limit.ts](../../projects/middleware/src/core/http/rate-limit.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/http/request-body.ts](../../projects/middleware/src/core/http/request-body.ts) — Planned edit / compatibility check.
- [projects/middleware/src/core/http/response.ts](../../projects/middleware/src/core/http/response.ts) — Planned edit / compatibility check.

</details>

- [ ] **[GL-PUB-001] Compare self-hosting with managed external deployment**
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Record cost, uptime, patching, bandwidth, TLS, backups and ops burden.
    - keep public hosting separate from the private NAS plan and choose an owner-approved option.
  - Individual files: [GL-PUB file list](#files-gl-pub).
  <!-- notes:GL-PUB-001 -->
_Add evidence or decisions here._
  <!-- /notes:GL-PUB-001 -->

- [ ] **[GL-PUB-002] Configure public origins DNS TLS and production authentication**
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-001.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Validate real provider callback/logout/origins, cookie/token settings, HTTPS redirects and least-privilege CORS for the chosen host.
  - Individual files: [GL-PUB file list](#files-gl-pub).
  <!-- notes:GL-PUB-002 -->
_Add evidence or decisions here._
  <!-- /notes:GL-PUB-002 -->

- [ ] **[GL-PUB-003] Automate external deployment from verified release digests**
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-002.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Deploy exact tested artifacts with protected secrets, health gates, migration controls and rollback.
    - no production checkout npm install or unreviewed latest tag.
  - Individual files: [GL-PUB file list](#files-gl-pub).
  <!-- notes:GL-PUB-003 -->
_Add evidence or decisions here._
  <!-- /notes:GL-PUB-003 -->

- [ ] **[GL-PUB-004] Provide private friend review with release identity**
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-003.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Invite reviewers through approved private access/accounts, document enabled games/features and collect device/workflow findings against a specific build.
  - Individual files: [GL-PUB file list](#files-gl-pub).
  <!-- notes:GL-PUB-004 -->
_Add evidence or decisions here._
  <!-- /notes:GL-PUB-004 -->

- [ ] **[GL-PUB-005] Add maintained changelog and actionable feedback**
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-004.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Users can identify version/SHA, report issues with redacted context and see reviewed changes.
    - feedback has ownership, access control and spam limits.
  - Individual files: [GL-PUB file list](#files-gl-pub).
  <!-- notes:GL-PUB-005 -->
_Add evidence or decisions here._
  <!-- /notes:GL-PUB-005 -->

- [ ] **[GL-PUB-006] Complete public security privacy and content-rights checks**
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-005.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Validate account isolation, editor authorization, rate limits, dependency findings, secret rotation, retention/export/delete flows and permission to redistribute source content/media.
  - Individual files: [GL-PUB file list](#files-gl-pub).
  <!-- notes:GL-PUB-006 -->
_Add evidence or decisions here._
  <!-- /notes:GL-PUB-006 -->

- [ ] **[GL-PUB-007] Exercise production restore and incident procedures**
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-006.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Monitor uptime/errors/data freshness/storage and rehearse DB plus media restore, catalog rollback, failed deploy and credential compromise to agreed RPO/RTO.
  - Individual files: [GL-PUB file list](#files-gl-pub).
  <!-- notes:GL-PUB-007 -->
_Add evidence or decisions here._
  <!-- /notes:GL-PUB-007 -->

- [ ] **[GL-PUB-008] Release a bounded public launch candidate**
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-007.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Close blockers, select ready features, migrate deliberately, run guest/account/editor smoke tests and record a go/no-go decision with accountable owners.
  - Individual files: [GL-PUB file list](#files-gl-pub).
  <!-- notes:GL-PUB-008 -->
_Add evidence or decisions here._
  <!-- /notes:GL-PUB-008 -->

- [ ] **[GL-PUB-009] Publish evidence-backed portfolio and promotion material**
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-008.
  - Priority: p2.
  - Active queue: not in current batch.
  - Tasks:
    - Resume/demo/repository descriptions explain real contributions and AI assistance accurately, use permitted artwork and omit private data/credentials.
  - Individual files: [GL-PUB file list](#files-gl-pub).
  <!-- notes:GL-PUB-009 -->
_Add evidence or decisions here._
  <!-- /notes:GL-PUB-009 -->

- [ ] **[GL-PUB-010] GATE maintain the launched service**
  - After: GL-SYNC-010, AI-GAP-010, AR-LNT-010, GL-PUB-009.
  - Priority: p1.
  - Active queue: not in current batch.
  - Tasks:
    - Assign recurring dependency/source/schema/backup/permission reviews, support triage and cost checks.
    - collect first-week feedback and plan the next release.
  - Individual files: [GL-PUB file list](#files-gl-pub).
  <!-- notes:GL-PUB-010 -->
_Add evidence or decisions here._
  <!-- /notes:GL-PUB-010 -->

## Reference evidence

- Consolidated references: [docs/application-type-checklist.md](01-application-refactoring.md#reference-docs-application-type-checklist-md), [docs/code-organization.md](01-application-refactoring.md#reference-docs-code-organization-md), [docs/data-parsers.md](02-data-parser-expansion.md#reference-docs-data-parsers-md), [docs/parser-validation-2026-11-21.md](02-data-parser-expansion.md#reference-docs-parser-validation-2026-11-21-md).
- [docs/deployment-roadmap-2026-11-24.md](03-go-live.md#reference-docs-deployment-roadmap-2026-11-24-md) is historical planning input; this plan owns active cross-project sequencing and status. Re-check older factual claims against current code and actual infrastructure.
- [Todoist CSV format and manual import](https://www.todoist.com/help/account-and-billing/security/import-or-export-a-project-as-a-csv-file-in-todoist-YC8YvN) (consulted 2026-12-28; recheck before implementation).
- [GitHub protected PR auto-merge](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/automatically-merging-a-pull-request) (consulted 2026-12-28; recheck before implementation).
- [Playwright Docker/version and browser guidance](https://playwright.dev/docs/docker) (consulted 2026-12-28; recheck before implementation).
- [MongoDB backup/tool compatibility](https://www.mongodb.com/docs/database-tools/mongodump/) (consulted 2026-12-28; recheck before implementation).

<!-- reference-material:start -->

## Consolidated reference material

The following chapters retain the full imported documentation, including original examples, checklists and dated findings. They are reference material, not additional active tasks. Historical completion marks are not imported into the new progress ledger. The active checklist and its acceptance criteria above govern new work; dated claims below require revalidation. Original paths identify provenance and do not require keeping those files.

- [docs/browser-integration.md](#reference-docs-browser-integration-md)
- [docs/continuous-integration.md](#reference-docs-continuous-integration-md)
- [docs/deployment-roadmap-2026-11-24.md](#reference-docs-deployment-roadmap-2026-11-24-md)
- [docs/deployment-roadmap-todoist-2026-11-24.csv](#reference-docs-deployment-roadmap-todoist-2026-11-24-csv)
- [docs/environment.md](#reference-docs-environment-md)
- [projects/middleware/README.md](#reference-projects-middleware-readme-md)

<a id="reference-docs-browser-integration-md"></a>
### Reference: docs/browser-integration.md

Imported 2026-11-29. Stored reference SHA-256: `683e5df6815ccd106e80751c5378760294c42cde82c421155adf5b402d6d2524`.

<a id="reference-docs-browser-integration-md--browser-integration"></a>
### Browser integration

Run `npm run ui:e2e` with a local MongoDB instance available on `127.0.0.1:27017`. Set `E2E_MONGODB_URI` explicitly to use another test MongoDB instance. Install Chromium with `npx playwright install chromium`; on Ubuntu use `npx playwright install --with-deps chromium` to install system libraries too. The application smoke harness and weekly parser both use Playwright. The legacy parser classes still use Puppeteer. Run `npm run parser:browser-test` for local source-extraction browser fixtures without MongoDB or external sites.

The Ubuntu workflow installs Playwright Chromium and its system dependencies before running parser browser fixtures and the application integration suite. Browser installation and host security-policy failures must be diagnosed separately from application test failures; the presence of a workflow file does not establish that a particular runner is configured correctly.

The command type-checks the E2E harness, builds the real Angular application using the explicit `e2e` configuration, then starts a static UI server and the real API on automatically assigned loopback ports. It does not start, stop, or reconfigure your normal application or MongoDB server. The harness does not read `.env` or use `DB_NAME`, `DB_COLLECTION`, or production upload directories.

<a id="reference-docs-browser-integration-md--authentication-boundary"></a>
#### Authentication boundary

The E2E Angular build replaces only the public Auth0 settings with synthetic `.invalid` settings. Production builds keep the normal Auth0 configuration. A fresh RSA keypair signs test access tokens for a synthetic issuer, audience, client, and subjects. The harness constructs the existing `Auth0Security` validator with its public-key parameter, just as the Auth0 unit tests do. The official bearer-token validator still enforces signatures, issuer, audience, expiry, and authorized client; the API still enforces the editor allowlist and origin checks.

No test authentication route, environment-variable bypass, or test signing key is added to production code. Test settings and generated private keys are confined to the harness. Browser requests use the actual Angular Auth0 SDK, with a pre-authenticated local-storage cache fixture. The fixture depends on the installed Auth0 SPA SDK cache format; an SDK upgrade may require updating this helper.

This suite does not test Auth0 hosted login, Google login, MFA, refresh-token rotation, or remote provider logout. Those need a separate dedicated test tenant/application. Unexpected external browser requests fail the suite. The provider logout URL is intercepted only by the Playwright harness to return to the local application after the SDK clears its cache and cookies. Previously issued valid JWTs remain usable until expiry; the suite explicitly verifies this limitation.

<a id="reference-docs-browser-integration-md--isolation-and-cleanup"></a>
#### Isolation and cleanup

Each run creates a database named `game_guides_e2e_<random UUID>`. Catalog, schema backups, and player progress all live inside that database. The harness passes a temporary upload directory to `createApi`, and all browser contexts/profiles are disposable. It verifies guest and player accounts cannot edit shared data or upload assets, and it verifies a second account cannot see the editor's completion data.

Cleanup stops the browser/API/UI, verifies the generated database name and temporary-directory path, drops the entire test database, verifies no collections remain, and removes temporary uploads and profiles. Cleanup failures fail the command. A killed process cannot run `finally`; after an interrupted local run, inspect and remove only `game_guides_e2e_*` databases and `game-guides-e2e-*` OS temporary directories. The CI MongoDB service is discarded with its job even if the process is terminated.

Failure screenshots are saved to ignored `tmp/e2e-artifacts/`; no tokens or private keys are written to these artifacts.

<a id="reference-docs-browser-integration-md--coverage-and-ci"></a>
#### Coverage and CI

The suite also launches the real middleware application entry on a temporary port, verifies database health and graceful shutdown, and loads every extracted global/game feature through the existing routes, including their deferred bundles. It verifies guest local completion and reload persistence; signed-in completion and restoration in a fresh context; account isolation; editor-only UI and API access; invalid signatures/claims; shared UI edits; real image upload/download/persistence; concurrent catalog and progress revision conflicts; browser logout; and cleanup. Ordinary API, Angular, and parser tests remain in `npm test`.

`.github/workflows/browser-integration.yml` runs this suite separately on Ubuntu with MongoDB 7 and Playwright Chromium/browser dependencies, including merge-queue candidates. Failure artifacts contain screenshots and installation/parser/integration logs. After observing it pass on GitHub, require the `browser-integration` check alongside the other [CI gates](03-go-live.md#reference-docs-continuous-integration-md). The workflow's presence does not itself configure branch protection. Keep provider-specific testing tracked separately; this automated suite is not a claim that hosted provider flows were exercised.

The obsolete scripts under `scripts/` and the unused middleware story, patch, and parser smoke helpers have been removed. `projects/middleware/scripts/stack-smoke.mjs` remains the active launcher for the maintained E2E suite. Parser persistence and legacy migration checks remain in the normal parser/middleware test suites.


<a id="reference-docs-continuous-integration-md"></a>
### Reference: docs/continuous-integration.md

Imported 2026-11-29. Stored reference SHA-256: `7c73142298858e8bd39fee4fad936819840a5e7d5cf157acaf6bdd6538ddee22`.

<a id="reference-docs-continuous-integration-md--continuous-integration-and-promotion"></a>
### Continuous integration and promotion

The workflows validate pull requests, pushes to `main`, `dev` and `ai`, and merge-queue candidates. Deployment remains separate from CI. Nothing here connects a GitHub-hosted runner to the NAS or grants access to the application database or Auth0 tenant.

<a id="reference-docs-continuous-integration-md--required-checks"></a>
#### Required checks

| Check name | Work performed |
| --- | --- |
| `lint` | Repository ESLint checks; errors block the job. Existing stylistic warnings remain visible. |
| `test` | Middleware/parser type checks, tooling tests, middleware/security tests, Angular tests and parser unit tests, with coverage enabled. |
| `build` | Production Angular build including bundle budgets; uploads `dist/guides-app/` with its commit SHA. |
| `workflow-validation` | All workflow YAML and embedded shell are checked with checksum-verified actionlint 1.7.12. |
| `dependency-review` | Pull requests introducing high/critical dependency vulnerabilities fail. This job is skipped for non-PR events, including merge groups; the normal PR check still runs. Enable the dependency graph in repository settings. |
| `browser-integration` | Parser browser fixtures and the full application suite using disposable MongoDB, isolated test tokens and Playwright Chromium. |

The workflow source does not enable GitHub branch rules. After these checks have run on GitHub, an administrator must configure the following once:

1. Open **Settings → Rules → Rulesets → Import a ruleset** and import [protected-branches.json](../../.github/rulesets/protected-branches.json). Review it before saving. It applies only to `main`, requires pull requests, current successful checks and resolved review threads, and prevents deletion/force-pushes. There are no bypass actors. It permits zero mandatory human approvals so solo development remains possible; raise this when a reviewer is available.
2. Confirm that the six check names above match the actual checks GitHub reports. Resolve any existing conflicting rules rather than creating contradictory requirements.
3. Enable **Dependency graph** and **Dependabot alerts** under repository security settings. Dependency review is available for this public repository; private repositories need the corresponding GitHub security entitlement.
4. Under **Settings → General → Pull Requests**, enable **Allow auto-merge** and allow merge commits. Merge commits retain the history between the long-lived `dev` and `main` branches.
5. Add an Actions repository variable named `ENABLE_DEV_AUTO_MERGE` with the value `true` only after the required checks and ruleset are active.
6. Open a pull request from this repository's `dev` branch into `main`. The promotion workflow enables auto-merge for that PR. It never creates a PR, checks out PR code, bypasses checks, or enables auto-merge for forks, other branches or draft PRs. The workflow first verifies effective main-branch rules; if the required gates are absent it fails closed.

The auto-merge workflow uses `pull_request_target` solely for GitHub API operations from the trusted base workflow. Keep it free of checkout, package installation and execution of PR content. Read/write permissions are confined to its promotion job. Disable the repository variable to stop enabling auto-merge on future events; also disable auto-merge on already-enabled PRs if needed.

Merge queues are optional. The CI/browser workflows already handle `merge_group`; enabling a queue still requires repository settings and plan support. Do not make the promotion helper itself a required check: it is intentionally absent on most PRs.

<a id="reference-docs-continuous-integration-md--coverage-and-artifacts"></a>
#### Coverage and artifacts

Run `npm run test:ci` locally to execute the same coverage-enabled checks. The normal `npm test` remains available without coverage overhead.

- `coverage/guides-app/`: Angular HTML, LCOV, JSON summary and console summary.
- `coverage/data-parser/`: parser HTML, LCOV, JSON summary and console summary. Includes shared common modules used by the parsers; test fixtures and CLI entry points are excluded.
- `coverage/middleware/`: native V8 JSON profiles. Node prints its coverage summary in the test log. These raw profiles are not LCOV and must be converted before use by an LCOV-only service.

CI retains coverage and production build artifacts for 14 days. Browser failures retain screenshots and installation/parser/integration logs for seven days. Bash pipe failures propagate through `tee`; logging cannot turn a failed test into a successful job. Uploaded build artifacts come from the tested commit but are not deployed automatically.

Coverage currently establishes a baseline; no arbitrary percentage gate has been added. Review the reports, agree on useful module-level thresholds, and raise them alongside meaningful tests. Coverage reporting does not replace browser integration or authentication tests.

<a id="reference-docs-continuous-integration-md--dependency-and-workflow-maintenance"></a>
#### Dependency and workflow maintenance

Dependabot checks npm dependencies and pinned GitHub Actions weekly on Mondays. Vitest and its coverage provider are grouped to keep their versions aligned. Dependency update PRs receive the same checks as other PRs and are not automatically merged by the dev-promotion workflow.

The separate **Dependency audit** workflow runs Mondays at 13:00 UTC and can be started manually. It audits the full lockfile, fails on high/critical advisories, and retains its JSON report for 30 days even when the audit fails. It is deliberately separate from the required PR gate: dependency review blocks newly introduced high/critical findings, while the scheduled audit tracks the existing backlog. The November 26 installation reported 31 advisories, including 10 high and two critical; those findings need a dependency-remediation review. No `npm audit fix --force` was applied and no advisories were suppressed.

All third-party Actions are pinned to verified full commit SHAs. actionlint is downloaded at a fixed version and its archive is SHA-256 checked before extraction. To upgrade actionlint, update both its version and archive checksum, verify against the official release, and run it locally or in CI.

NAS deployment, production credentials and a deployment runner require the separate [deployment roadmap](03-go-live.md#reference-docs-deployment-roadmap-2026-11-24-md). A future deployment job should consume a successful `main` build and use its own environment/permissions; it should not run on pull requests.


<a id="reference-docs-deployment-roadmap-2026-11-24-md"></a>
### Reference: docs/deployment-roadmap-2026-11-24.md

Imported 2026-11-29. Stored reference SHA-256: `19832e09a5d91877268e718c06d95aec7a546e8a9ce361f7901b19f6e80c8444`.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--application-deployment-roadmap"></a>
### Application deployment roadmap

Prepared November 24, 2026, from the current checkout. This is an implementation and release plan, not a record of completed deployment work.

Deliverables: this guide and [the Todoist import CSV](03-go-live.md#reference-docs-deployment-roadmap-todoist-2026-11-24-csv). The numbered tasks below and the CSV are the same checklist. This roadmap replaces the earlier NAS/parser task lists, which have been removed to avoid conflicting instructions. Use the [documentation index](01-application-refactoring.md#reference-docs-readme-md) for maintained feature and operations guides.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--recommended-rollout"></a>
#### Recommended rollout

1. Establish the source and recovery baseline.
2. Implement server-enforced publication permissions, navigation, feedback and release identity.
3. Require complete CI and review; promote dev into protected main automatically.
4. Package immutable app/parser images and deploy privately to the NAS.
5. Schedule parsers and obtain private friend review.
6. Move the database to a managed provider while the NAS application still works.
7. Deploy the tested app image to external hosting, then publish after the go-live gate.
8. Monitor, promote and document the work for your portfolio.

The NAS remains LAN/VPN-only throughout. Public internet access belongs to the later external-hosting phase, not port forwarding to the NAS. No persistent staging environment is required: use disposable CI databases and test containers, then one active production deployment. Backups and isolated restore targets are still required.

MongoDB Atlas plus a Render Docker web service and compatible object storage are proposed choices, not already selected or provisioned services. P00-04 confirms budget, region and capabilities before spending money. Other providers can replace them if they satisfy the same gates.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--current-baseline-and-gaps"></a>
#### Current baseline and gaps

| Area | Observed in this checkout | Work still needed |
| --- | --- | --- |
| Branches | dev is checked out; local main, master and ai branches exist; working tree contains unfinished changes | Preserve work, fetch remote state and establish one production branch; do not reuse historical ahead/behind counts |
| CI | ci.yml runs lint, npm test and UI build; browser-integration.yml separately runs parser browser fixtures and UI E2E with disposable MongoDB | Confirm actual GitHub branch rules, aggregate all mandatory results and prove candidate/merge SHA handling |
| Review | CodeRabbit configuration exists | Verify the installed integration and enforce an achievable review policy |
| Toolchain | .node-version is 26.13.0; packageManager declares npm 10.8.2 | Reproduce this deliberately across CI and images; future upgrades require checks |
| Runtime | npm start is a developer launcher; API binds to 127.0.0.1 | Add production serving/startup, configurable container host/port and health checks |
| Containers | Parser Dockerfile exists; no production app deployment bundle was found | Build the application image and versioned deployment scripts/configuration |
| Uploaded media | API image storage points into projects/guides-app/src/assets | Move to persistent storage and provide durable cloud storage without breaking URLs or access controls |
| Game permissions | Feature selection and archived state exist; neither is a publication/read-access policy | Add inherited game/content visibility and enforce it in middleware, references and media |
| Parsers | Eight profiles, preview/weekly commands, two-month horizon and reports already exist | Operationalize one scheduler, alerting, durable reports, locks and source-gap handling |
| Changelog | CHANGLOG.md exists and contains a future-dated entry | Preserve history, fix naming/dating, and add reviewed in-app release notes |

Application build/test suites were not run for this documentation change. The CSV was parsed back and checked for row structure, task/section counts, unique IDs, priorities and dependency references. Previous passing application results are useful context, but every release must collect fresh evidence for its own SHA. GitHub settings, NAS configuration and provider accounts have not been changed by creating this plan.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--target-delivery-architecture"></a>
#### Target delivery architecture

```text
Feature/AI work -> dev -> complete CI + review -> protected promotion PR -> main
                                                                   |
                                              complete merged-main checks
                                                                   |
                                         build + scan + smoke-test images
                                                                   |
                                             approved SHA + image digests
                                                     /             \
                              NAS pulls release manifest          Cloud deploy API
                              private HTTPS app + API              public HTTPS app + API
                                      |                                  |
                              local MongoDB initially ---> managed MongoDB
                                      |
                       separate scheduled parser image; one active scheduler

Uploaded media: durable NAS volume first -> authorized cloud object storage
Recovery: consistent DB backup + uploaded media/metadata + release/config manifest
```

The application image should serve the Angular build and API at one origin. This reduces cross-origin configuration and makes the same artifact usable on the NAS and a Docker web host. This requires new production-serving code; the existing launcher is not a production server. Keep the browser-heavy parser in a separate image.

Use merge commits for repeated long-lived dev-to-main promotion, and reconcile production hotfixes back to dev. Auto-merge must wait for branch requirements; a failed, cancelled, skipped or stale check cannot count as green. GitHub feature availability depends on repository visibility and plan. See [GitHub auto-merge](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/automatically-merging-a-pull-request).

Automation identity matters: current GitHub documentation describes approval-required PR runs and suppressed push workflows for some GITHUB_TOKEN actions. Test the complete event chain; use a narrowly scoped GitHub App when needed for unattended promotion and verify merged-main checks actually execute. See [workflow-trigger behavior](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow).

<a id="reference-docs-deployment-roadmap-2026-11-24-md--import-into-todoist"></a>
#### Import into Todoist

1. Download or locate deployment-roadmap-todoist-2026-11-24.csv from this folder.
2. Create an empty Todoist project called Game Guides - Deployment Roadmap.
3. Open the project's three-dot menu, then Import & export -> Import from CSV.
4. Select the CSV and verify the section/task counts listed below, priorities and task descriptions.
5. Assign owners and dates after reviewing the sequence. Do not import the same file repeatedly into the same project; it can create duplicates.

The file uses UTF-8, the documented Todoist columns, lowercase task/section row types and explicit priorities: 1 is highest and 4 lowest. Dates, deadlines, assignees and durations are intentionally blank. Stable IDs such as P06-05 and the After text describe dependencies; CSV import does not implement dependency enforcement. All tasks are pending, including verification of capabilities that already exist. Follow [Todoist's CSV import instructions](https://www.todoist.com/help/account-and-billing/security/import-or-export-a-project-as-a-csv-file-in-todoist-YC8YvN).

<a id="reference-docs-deployment-roadmap-2026-11-24-md--how-to-execute-the-checklist"></a>
#### How to execute the checklist

The default dependency is the preceding task. P01 and P03 can begin independently after P00; the permissions and CI work can proceed in parallel when practical. Gates collect evidence before the next release stage, not merely a checked box. Save test links, release SHA/digests, restore results and reviewer findings in each gate's Todoist description/comment.

P11's public-launch gate requires every earlier gate, including permissions and feedback work that is not directly required to build an image. Auto-merge can be enabled before unattended deployment: initially approve first installs and data-changing migrations explicitly, then automate compatible routine releases after rehearsals pass.

Checklist totals: **120 tasks in 13 sections**.

| Phase | Tasks | Milestone |
| --- | --- | --- |
| 00 - Establish the release baseline | 8 | the source, production branch, recovery copies and target architecture are agreed. |
| 01 - Permissioned games, content and navigation | 9 | restricted content cannot be read through the UI, API, search or media URLs. |
| 02 - Changelog, feedback and release identity | 8 | reviewers can identify the deployed version and submit actionable private feedback. |
| 03 - Build pipeline, tests and security gates | 10 | a single trustworthy result describes all required checks for the exact candidate SHA. |
| 04 - Automatic dev-to-main promotion | 8 | dev is merged automatically through a protected PR only after all required checks pass. |
| 05 - Production packaging and persistent storage | 12 | the tested app and parser images run without the checkout or developer machine. |
| 06 - Private NAS production deployment | 10 | one private NAS production deployment can safely update and roll back a tested release. |
| 07 - Scheduled parser operations | 10 | scheduled imports are repeatable, observable and preserve existing user and shared data. |
| 08 - Private friend review and release candidate | 8 | normal users validate the real deployment and release-blocking feedback is resolved. |
| 09 - Managed database migration | 10 | the private NAS application and parser use a backed-up managed database without lost data. |
| 10 - Public hosting and automated deployment | 10 | a tested release is deployed to the public host with durable data and controlled promotion. |
| 11 - Public go-live readiness and operations | 9 | the application is safe to publish, supportable and recoverable. |
| 12 - Launch, promotion and portfolio | 8 | the public launch is verified and the portfolio describes evidence-backed work. |

<a id="reference-docs-deployment-roadmap-2026-11-24-md--implementation-checklist"></a>
#### Implementation checklist

<a id="reference-docs-deployment-roadmap-2026-11-24-md--00---establish-the-release-baseline"></a>
##### 00 - Establish the release baseline

Exit gate: the source, production branch, recovery copies and target architecture are agreed.

- [ ] **P00-01 - Preserve current work and take recovery copies**
  - After: Start here. Priority: p1. Done when: Review the dirty working tree, commit intended code explicitly, and privately back up environment files, the current database, uploaded files and image metadata. Never commit secrets or discard unrelated changes.
- [ ] **P00-02 - Inventory the existing installation**
  - After: P00-01. Priority: p2. Done when: Record DSM and Container Manager versions, NAS CPU/RAM/free disk, MongoDB image/version and volume paths, database/collection names, Auth0 tenant, DNS, backup destinations and current users. Record where the app actually runs today.
- [ ] **P00-03 - Reconcile dev, main and master once**
  - After: P00-02. Priority: p1. Done when: Fetch remote refs, inspect history and actual deployed SHA, and choose main as the single production branch unless existing deployment requires a documented alternative. Merge reviewed work without resetting histories; retire master only after updating every consumer.
- [ ] **P00-04 - Choose providers and a monthly spending limit**
  - After: P00-03. Priority: p2. Done when: Evaluate MongoDB Atlas, Render Docker hosting and compatible object storage as the proposed cloud stack. Confirm region, backups, outbound networking, cron/browser support, account ownership and monthly cost before provisioning paid services.
- [ ] **P00-05 - Define production access and publication policy**
  - After: P00-04. Priority: p1. Done when: NAS stays LAN/VPN-only. Friends initially use private access; public access begins only at the cloud launch gate. Define guest, account and editor permissions, which games/content may be published, and who can approve publication.
- [ ] **P00-06 - Set launch scope and recovery targets**
  - After: P00-05. Priority: p2. Done when: Choose ready games/features, supported browsers, expected initial users, proposed RPO of 24 hours and RTO of 2 hours, and an acceptable maintenance window. Adjust these targets explicitly to match backup cost and restore evidence.
- [ ] **P00-07 - Record the release architecture and environment contract**
  - After: P00-06. Priority: p2. Done when: Agree on one same-origin Angular-plus-API application image, a separate parser image, persistent media, secret storage and one active parser scheduler. Record NAS/public origins and required variables without values containing secrets.
- [ ] **P00-08 - GATE - approve the baseline and rollout sequence**
  - After: P00-07. Priority: p1. Done when: Confirm recovery copies are usable, production branch is unambiguous, provider/budget decisions have owners, and phases use one production environment at a time plus disposable CI services.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--01---permissioned-games-content-and-navigation"></a>
##### 01 - Permissioned games, content and navigation

Exit gate: restricted content cannot be read through the UI, API, search or media URLs.

- [ ] **P01-01 - Design visibility fields and inheritance**
  - After: P00-08. Priority: p2. Done when: Add public/editors visibility to game and supported shared-content contracts. Effective visibility must honor every parent; feature flags and archived state remain separate. Newly created content defaults to editors until explicitly published.
- [ ] **P01-02 - Back up and migrate existing visibility safely**
  - After: P01-01. Priority: p1. Done when: Inventory existing visibility expectations, back up affected collections, migrate idempotently and preserve IDs, references and account completion. Review existing public items before retaining their public status; do not silently delete data.
- [ ] **P01-03 - Enforce visibility in middleware reads and writes**
  - After: P01-02. Priority: p1. Done when: Apply authorization before serialization to lists, individual records, game documents, events, character/story references and protected writes. Return consistent denied/not-found behavior without leaking hidden names or counts.
- [ ] **P01-04 - Protect search, relationships and image access**
  - After: P01-03. Priority: p1. Done when: Apply the same policy to search suggestions, linked requirements, media, thumbnails, bulk responses and downloads. Restricted objects must not remain accessible from public object-storage URLs or a static assets directory.
- [ ] **P01-05 - Add editor publication controls**
  - After: P01-04. Priority: p2. Done when: Add visible editor-only controls for game/content visibility and show effective inherited restrictions. Explain why a child cannot be public beneath a restricted parent; record publication changes in an audit trail.
- [ ] **P01-06 - Improve switching and navigation between games**
  - After: P01-05. Priority: p2. Done when: Show only authorized games and enabled features in the expanded game switcher. Preserve useful per-game context, favorites and recent selections; support keyboard search and provide a valid fallback when the current game becomes inaccessible.
- [ ] **P01-07 - Handle denied deep links and account changes**
  - After: P01-06. Priority: p1. Done when: Recheck access for direct URLs, hashes, sign-in/out and editor-role changes. Clear or partition user-dependent caches so a previous editor's hidden content cannot appear for a guest on the same browser.
- [ ] **P01-08 - Add permission and navigation regression coverage**
  - After: P01-07. Priority: p1. Done when: Test guest/account/editor access across API endpoints and media, crafted IDs, hidden parent/public child combinations, reference resolution, game switching and two accounts. Existing user progress must survive becoming temporarily inaccessible.
- [ ] **P01-09 - GATE - approve permissioned browsing**
  - After: P01-08. Priority: p1. Done when: Demonstrate that an editor sees a restricted game/content while a normal friend and guest cannot retrieve it directly or indirectly. Verify the allowed game's enabled navigation and completion still work.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--02---changelog-feedback-and-release-identity"></a>
##### 02 - Changelog, feedback and release identity

Exit gate: reviewers can identify the deployed version and submit actionable private feedback.

- [ ] **P02-01 - Establish one canonical changelog**
  - After: P01-09. Priority: p2. Done when: Preserve CHANGLOG.md history while correcting the filename to CHANGELOG.md and updating references. Verify the future-dated 2026-11-26 entry; place unreleased changes under Unreleased rather than inventing a release date.
- [ ] **P02-02 - Expose a safe application version**
  - After: P02-01. Priority: p2. Done when: Display release version and short commit SHA in About/settings and feedback context. Generate these from the tested build; do not expose environment variables or deployment credentials.
- [ ] **P02-03 - Add the in-app changelog**
  - After: P02-02. Priority: p2. Done when: Show reviewed user-facing release notes with dates and feature summaries. Keep internal-only games, hidden content and security-sensitive details out of public notes; link notes to the release SHA.
- [ ] **P02-04 - Implement a feedback intake and editor inbox**
  - After: P02-03. Priority: p2. Done when: Add bug, usability and feature-request categories, optional contact, route/game context and version. Keep submissions private, validate lengths, rate-limit intake and authorize inbox access on the server.
- [ ] **P02-05 - Add consent and safe diagnostics**
  - After: P02-04. Priority: p1. Done when: Let users review diagnostics and explicitly opt into screenshots/contact information. Never attach access tokens, refresh tokens, cookies, database URLs or unrelated account data. Define retention and deletion behavior.
- [ ] **P02-06 - Support feedback triage and resolution**
  - After: P02-05. Priority: p2. Done when: Track new, accepted, in-progress and resolved feedback with severity, reproduction steps and a link to the eventual fix/release. Choose an owner and avoid duplicating private submissions into public issues automatically.
- [ ] **P02-07 - Test feedback and release-note access**
  - After: P02-06. Priority: p2. Done when: Verify logged-out and signed-in flows, denied inbox access, malformed/spam submissions, safe error states and keyboard/mobile behavior. Confirm a failed submission preserves the user's text.
- [ ] **P02-08 - GATE - approve the reviewer support loop**
  - After: P02-07. Priority: p1. Done when: A normal reviewer can find the running version, submit a private report and receive a clear acknowledgement; an editor can triage it and document its resolution.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--03---build-pipeline-tests-and-security-gates"></a>
##### 03 - Build pipeline, tests and security gates

Exit gate: a single trustworthy result describes all required checks for the exact candidate SHA.

- [ ] **P03-01 - Audit the two current CI workflows**
  - After: P00-08. Priority: p2. Done when: Review ci.yml, browser-integration.yml and CodeRabbit configuration. Record actual required check names, branch rules, permissions and timeouts; distinguish configuration present in Git from settings actually enabled on GitHub.
- [ ] **P03-02 - Pin a consistent toolchain**
  - After: P03-01. Priority: p2. Done when: Use .node-version and a deliberate npm version across developer, CI and image builds. Pin reviewed action versions/SHAs and container bases; reconcile current checkout/setup-node v4 versus v6 usage without blind major upgrades.
- [ ] **P03-03 - Run all existing quality commands on clean installs**
  - After: P03-02. Priority: p1. Done when: Require npm ci, npm run lint:ci, npm test and npm run ui:build. Fix errors and deliberately ratchet warnings; keep broad formatting cleanup separate. Save commands and results against the candidate SHA.
- [ ] **P03-04 - Keep browser integration a required check**
  - After: P03-03. Priority: p1. Done when: Run npm run parser:browser-test and npm run ui:e2e on Ubuntu with disposable MongoDB and installed Playwright libraries. Verify auth, account isolation, persistence, concurrent updates, uploads, logout and cleanup; no production DB or Auth0 bypass.
- [ ] **P03-05 - Expand deployment-related regression coverage**
  - After: P03-04. Priority: p2. Done when: Add visibility, enabled-feature navigation, private images, changelog/feedback and direct-link cases. Validate auth and refresh recovery without weakening production JWT verification. Add readiness and deployed-image smoke checks when packaging exists.
- [ ] **P03-06 - Add dependency, secret and container scanning**
  - After: P03-05. Priority: p1. Done when: Scan commits/dependencies and later built images; set an explicit policy for actionable high/critical issues with time-limited documented exceptions. Add an update bot and lockfile review. Ensure scanner failures cannot silently pass.
- [ ] **P03-07 - Make code review enforceable and practical**
  - After: P03-06. Priority: p2. Done when: Confirm CodeRabbit runs on relevant PRs, resolve actionable findings, and choose supported blocking checks or an explicit release-review policy. Do not require an unavailable second human for every solo-authored PR or assume comments equal approval.
- [ ] **P03-08 - Create an aggregate release-readiness check**
  - After: P03-07. Priority: p1. Done when: One stable required check must fail when lint, tests, build, browser integration or mandatory security/review checks fail, cancel or skip. It must evaluate the same candidate commit, not the last successful run on a branch.
- [ ] **P03-09 - Harden workflow credentials and artifacts**
  - After: P03-08. Priority: p1. Done when: Untrusted PRs receive no deployment secrets and never execute on the NAS. Use least-privilege workflow tokens, safe checkout, bounded artifact retention and redacted failure diagnostics; do not execute PR code through privileged pull_request_target jobs.
- [ ] **P03-10 - GATE - demonstrate passing and failing candidates**
  - After: P03-09. Priority: p1. Done when: Show a complete green candidate and intentionally failing/cancelled checks that block promotion. Verify a subsequent push invalidates old success, and document the exact required checks and measured runtime.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--04---automatic-dev-to-main-promotion"></a>
##### 04 - Automatic dev-to-main promotion

Exit gate: dev is merged automatically through a protected PR only after all required checks pass.

- [ ] **P04-01 - Configure production branch protections**
  - After: P03-10. Priority: p1. Done when: Protect main against force pushes, deletion and direct writes; require current checks and an up-to-date merge candidate. Verify GitHub plan support for these protections and auto-merge. AI-authored changes use the same policy.
- [ ] **P04-02 - Choose a promotion merge strategy**
  - After: P04-01. Priority: p2. Done when: Use merge commits for recurring dev-to-main promotion so long-lived branch ancestry stays coherent. Short-lived feature branches may use squash. Document conflict resolution and how any main hotfix returns to dev.
- [ ] **P04-03 - Create or update one dev-to-main promotion PR**
  - After: P04-02. Priority: p2. Done when: After dev's aggregate check succeeds, automation updates one same-repository PR with head dev and base main. Include changelog/test evidence and deduplicate retries; revalidate the current SHA before taking action.
- [ ] **P04-04 - Configure a scoped automation identity**
  - After: P04-03. Priority: p1. Done when: Use a minimally privileged GitHub App where needed for unattended PR/check/merge events. Verify the actual event chain: GITHUB_TOKEN-created PR checks can require approval and token-driven pushes may not start later workflows. Avoid a broad personal token.
- [ ] **P04-05 - Enable protected auto-merge**
  - After: P04-04. Priority: p1. Done when: Enable auto-merge for the approved promotion PR; allow required checks and review policy to decide readiness. Never use administrator bypass or force a merge after only unit tests pass. New pushes must rerun checks.
- [ ] **P04-06 - Verify the merged main commit before publishing**
  - After: P04-05. Priority: p1. Done when: Run the complete required suite for the resulting main commit, then authorize artifact publication for that SHA. Prove the chosen merge identity triggers the main workflow; otherwise dispatch and verify it explicitly.
- [ ] **P04-07 - Handle conflicts, stale results and emergency holds**
  - After: P04-06. Priority: p2. Done when: Notify on conflicts, failed review, cancelled runs and protected-branch failures. Add a release hold/kill switch; do not auto-resolve conflicts or promote an old green SHA after dev advances.
- [ ] **P04-08 - GATE - rehearse two promotions and a blocked merge**
  - After: P04-07. Priority: p1. Done when: Demonstrate two successive dev-to-main merges, an intentionally failing PR, a new-commit rerun and a main hotfix reconciliation. Confirm unrelated branches/forks cannot trigger promotion.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--05---production-packaging-and-persistent-storage"></a>
##### 05 - Production packaging and persistent storage

Exit gate: the tested app and parser images run without the checkout or developer machine.

- [ ] **P05-01 - Add an explicit production runtime**
  - After: P04-08. Priority: p2. Done when: Create a production start command without ng serve, --watch or the local database launcher. Bundle/compile the API with working @lib/@common resolution and runtime dependencies; do not assume tsc rewrites import aliases.
- [ ] **P05-02 - Make the application host and port configurable**
  - After: P05-01. Priority: p2. Done when: Replace the hard-coded API bind to 127.0.0.1 with configuration: keep a safe local-development default and bind 0.0.0.0 inside the production container. Honor the cloud PORT contract while keeping database ports private.
- [ ] **P05-03 - Serve the Angular build and API from one origin**
  - After: P05-02. Priority: p2. Done when: Add production static serving with safe paths, correct MIME/cache headers and SPA deep-link fallback. API 404s must remain JSON rather than index.html; protected uploads must never be exposed through static fallback.
- [ ] **P05-04 - Externalize public Auth0 and origin configuration**
  - After: P05-03. Priority: p2. Done when: Support NAS and cloud origins without embedding environment-specific values in the immutable image. Provide only non-secret SPA configuration; preserve server issuer/audience/client validation and exact allowed origins.
- [ ] **P05-05 - Move uploaded media out of the source tree**
  - After: P05-04. Priority: p1. Done when: Replace the current source-assets imageRoot with configurable persistent storage. Migrate files and JSON metadata with checksums, retain existing /api/games/.../images URLs and support bundled legacy assets during migration.
- [ ] **P05-06 - Add a storage adapter suitable for cloud hosting**
  - After: P05-05. Priority: p2. Done when: Provide an object-storage implementation or equivalent durable cloud storage. Preserve metadata, attribution, authorization and deletion rules; restricted media stays private with authorized delivery. Test lost-upload/retry and restore behavior.
- [ ] **P05-07 - Build a minimal non-root application image**
  - After: P05-06. Priority: p2. Done when: Add a multi-stage Dockerfile and .dockerignore excluding .env, Git, databases, uploads, tmp and credentials. Include only required runtime dependencies, graceful shutdown and health checks; verify amd64 on the DS1522+.
- [ ] **P05-08 - Harden and test the existing parser image**
  - After: P05-07. Priority: p2. Done when: Keep its supported headed-under-Xvfb behavior and browser dependencies until parity is proven. Separate parser credentials, persistent reports/locks and execution limits; test container permissions, termination and dry-run mode.
- [ ] **P05-09 - Create readiness, liveness and migration contracts**
  - After: P05-08. Priority: p2. Done when: Add safe liveness and dependency-aware readiness without credential leaks. Migrations must be backed up, idempotent and serialized; one elected migration runner must protect multi-instance/cloud startup.
- [ ] **P05-10 - Publish verified immutable images**
  - After: P05-09. Priority: p1. Done when: After merged-main checks pass, build app/parser images once, scan them, record SBOM/provenance and publish commit tags plus digests. Smoke-test those exact images with disposable services before updating a deployable release manifest.
- [ ] **P05-11 - Add a versioned production deployment bundle**
  - After: P05-10. Priority: p2. Done when: Check in Compose/runtime templates, example non-secret configuration, a release manifest and deployment/rollback scripts. Record image digests and supported schema versions; provide first-install and upgrade instructions.
- [ ] **P05-12 - GATE - rehearse install, restart, upgrade and restore**
  - After: P05-11. Priority: p1. Done when: In a disposable environment, prove deep links, Auth0 configuration, private images, uploads, migrations, SIGTERM and data persistence across container replacement. App and parser must run without the working tree.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--06---private-nas-production-deployment"></a>
##### 06 - Private NAS production deployment

Exit gate: one private NAS production deployment can safely update and roll back a tested release.

- [ ] **P06-01 - Prepare NAS folders and service permissions**
  - After: P05-12. Priority: p2. Done when: Create separate restricted directories for configuration, media, database, reports, logs, release manifests and backups. Record numeric ownership, quota/free-space checks and an off-NAS encrypted backup destination.
- [ ] **P06-02 - Configure private container networking**
  - After: P06-01. Priority: p1. Done when: Use a bridge network with internal service names. Expose only the application through the NAS reverse proxy; do not publish MongoDB, the API administration surface or DSM to the internet. Verify actual firewall rules.
- [ ] **P06-03 - Set up a stable HTTPS NAS application address**
  - After: P06-02. Priority: p1. Done when: Configure LAN/VPN DNS, reverse proxy and trusted TLS. Choose an internal CA installed on reviewer devices or a valid domain/certificate approach without opening NAS inbound internet access. Never disable HTTPS/auth validation to make login work.
- [ ] **P06-04 - Configure production Auth0 and database credentials**
  - After: P06-03. Priority: p1. Done when: Register exact NAS callback/logout/web origins, verify refresh behavior and preserve existing issuer/sub account identity. Use separate least-privilege app/parser DB users and keep secrets outside Git/images.
- [ ] **P06-05 - Back up and deploy the first tested release**
  - After: P06-04. Priority: p1. Done when: Capture consistent DB plus media/metadata backups, restore-test them, install the versioned bundle and pull the approved digests. Verify migrations, readiness, guest operation and editor access before enabling normal writes.
- [ ] **P06-06 - Implement a NAS-initiated deployment job**
  - After: P06-05. Priority: p2. Done when: DSM Task Scheduler or an equivalent local service polls a trusted release manifest, verifies approved SHA/digests, takes an exclusive deploy lock, pulls images and runs health checks. Hosted CI never needs inbound SSH access to the LAN.
- [ ] **P06-07 - Add safe deployment controls and rollback**
  - After: P06-06. Priority: p1. Done when: Provide deploy-latest-tested, deploy-specific-release and rollback commands. Retain previous images/config; on failed app health restore the compatible previous image, not an automatic destructive DB restore. Record deployment logs and status.
- [ ] **P06-08 - Protect first releases and schema changes**
  - After: P06-07. Priority: p2. Done when: Allow main merges automatically, but require an explicit promotion approval for the first NAS release and migrations with data impact. Enable unattended routine deployments only after rollback and compatibility evidence are recorded.
- [ ] **P06-09 - Exercise restart, outage and backup recovery**
  - After: P06-08. Priority: p2. Done when: Reboot NAS/containers, simulate DB outage and failed image start, and verify graceful recovery. Restore DB and uploaded media together to an isolated target and compare counts/checksums against RPO/RTO.
- [ ] **P06-10 - GATE - approve private NAS production**
  - After: P06-09. Priority: p1. Done when: Confirm a real LAN client can log in, navigate, edit, upload and persist progress, and an unauthorized network cannot reach the service. A failed release must leave a usable previous deployment.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--07---scheduled-parser-operations"></a>
##### 07 - Scheduled parser operations

Exit gate: scheduled imports are repeatable, observable and preserve existing user and shared data.

- [ ] **P07-01 - Review the supported parser profiles**
  - After: P06-10. Priority: p2. Done when: Confirm the current eight profiles: Endfield, Genshin, HSR, Wuthering Waves, ZZZ, Fate/Grand Order, Girls Frontline 2 and Neverness to Everness. Exclude FFXIV deliberately; do not reuse obsolete unsupported-game checklists.
- [ ] **P07-02 - Document parser inputs, time rules and expected outputs**
  - After: P07-01. Priority: p2. Done when: Record current-version sources, dynamic-event sources and recurring daily/weekly/monthly/endgame definitions per game. Verify next-two-month coverage, local calendar-day handling and server reset rules with fixed-clock fixtures.
- [ ] **P07-03 - Run a containerized preview against protected credentials**
  - After: P07-02. Priority: p1. Done when: Execute parser:preview with --report and per-game filters as needed. Inspect proposed changes without writes, source failures and data-loss risks; verify existing permanent/dynamic history and completion IDs are preserved.
- [ ] **P07-04 - Establish one active scheduler and lock**
  - After: P07-03. Priority: p1. Done when: Use a persistent lock for NAS execution and prevent overlapping manual/scheduled jobs. Before any cross-host scheduling, add a durable shared lease or disable the other scheduler; filesystem locks do not coordinate separate hosts.
- [ ] **P07-05 - Create the Monday NAS scheduled task**
  - After: P07-04. Priority: p2. Done when: Use DSM Task Scheduler at Monday 06:00 America/New_York, equivalent to 0 6 * * 1 in that scheduler timezone. Run the pinned parser image's parser:weekly command with --months=2 and a unique report path; verify DST behavior.
- [ ] **P07-06 - Set runtime, source pacing and failure policy**
  - After: P07-05. Priority: p1. Done when: Preserve the existing 10-30 second navigation pacing and 10-second parse wait where needed. Bound total runtime/retries; report Cloudflare blocks and partial source failures distinctly. Never treat a blocked source as an empty dataset to delete.
- [ ] **P07-07 - Monitor reports and send failure alerts**
  - After: P07-06. Priority: p2. Done when: Persist timestamped reports, latest summary, exit status, run duration, source freshness and counts of inserted/updated/skipped records. Notify the operator on partial/failed/missed runs; redact URLs containing credentials.
- [ ] **P07-08 - Test replay, manual recovery and parser rollback**
  - After: P07-07. Priority: p1. Done when: Run one approved live import after a backup, repeat it to prove idempotency, interrupt a run to verify lock recovery and test per-game retry. Retain valid partial results; historical events and player completion remain intact.
- [ ] **P07-09 - Verify coverage in the actual events UI**
  - After: P07-08. Priority: p2. Done when: Check Today/List/Calendar, type filters, Balance events and month boundaries for all eight games. Confirm daily tasks appear on intended days, reset cycles remain separate and expiring events sort correctly.
- [ ] **P07-10 - GATE - approve unattended parser scheduling**
  - After: P07-09. Priority: p1. Done when: Record one successful scheduled run plus a controlled failure/alert and safe retry. Confirm the next Monday run, two-month horizon, backups and sole active writer before leaving automation enabled.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--08---private-friend-review-and-release-candidate"></a>
##### 08 - Private friend review and release candidate

Exit gate: normal users validate the real deployment and release-blocking feedback is resolved.

- [ ] **P08-01 - Set up private reviewer connectivity**
  - After: P07-10. Priority: p1. Done when: Use a limited VPN/device-sharing arrangement such as Tailscale, or trusted LAN access. Grant only the application service; deny DSM, SSH, MongoDB and unrelated NAS shares. Verify HTTPS and the selected Auth0 origin on a friend's device.
- [ ] **P08-02 - Create a reviewer onboarding checklist**
  - After: P08-01. Priority: p2. Done when: Explain sign-in, private-beta scope, test games, known limitations, feedback location and how to revoke access. Use individual accounts; friends are ordinary users unless editor access is explicitly required.
- [ ] **P08-03 - Prepare safe review data and permissions**
  - After: P08-02. Priority: p2. Done when: Keep private/unreleased games editor-only, separate test progress per account and avoid sharing your credentials. Review media and personal information before granting access; document whether beta data will carry into public launch.
- [ ] **P08-04 - Run the friend acceptance script**
  - After: P08-03. Priority: p2. Done when: Ask reviewers to switch games, follow story deep links, track completion across refresh/tabs, manage characters/inventory, filter/balance events, upload only when authorized and sign out. Include mobile and keyboard use.
- [ ] **P08-05 - Validate account isolation and editor boundaries**
  - After: P08-04. Priority: p1. Done when: Verify one reviewer cannot read another account's progress or perform editor actions. Test direct requests and restricted content/media access as well as hidden UI controls.
- [ ] **P08-06 - Collect, prioritize and fix beta findings**
  - After: P08-05. Priority: p2. Done when: Triage reports using deployed version, severity and reproduction steps. Resolve data loss, access leaks, login failures and incorrect completion first; publish known nonblocking issues and retest fixes on the NAS.
- [ ] **P08-07 - Measure the deployment under realistic usage**
  - After: P08-06. Priority: p2. Done when: Check initial/deep-link loads, event-list rendering, memory, API latency, concurrency, storage growth and parser impact. Set practical launch thresholds from evidence instead of invented capacity claims.
- [ ] **P08-08 - GATE - sign off the cloud release candidate**
  - After: P08-07. Priority: p1. Done when: Have at least one friend complete the acceptance flow, confirm blockers are closed, prove access revocation and record the tested release digest. Private-beta signoff does not automatically publish the NAS.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--09---managed-database-migration"></a>
##### 09 - Managed database migration

Exit gate: the private NAS application and parser use a backed-up managed database without lost data.

- [ ] **P09-01 - Provision the chosen managed MongoDB service**
  - After: P08-08. Priority: p2. Done when: Use the approved provider/region and production tier. Verify actual source/target MongoDB and driver compatibility, storage limits, backup/restore capabilities, cost alerts and separate administrative ownership.
- [ ] **P09-02 - Create app, parser and migration database roles**
  - After: P09-01. Priority: p1. Done when: Use distinct credentials scoped to required databases/collections; avoid root/admin users in normal app/parser runtime. Enable provider-account MFA and store credentials only in approved secret stores.
- [ ] **P09-03 - Restrict Atlas network access and require TLS**
  - After: P09-02. Priority: p1. Done when: Allow only confirmed NAS egress and later hosting egress/private networking. Plan for changing residential IPs; do not default to 0.0.0.0/0. Validate TLS/SRV/DNS connectivity without printing a connection string.
- [ ] **P09-04 - Rehearse a complete migration in an isolated database**
  - After: P09-03. Priority: p1. Done when: Use an encrypted consistent dump/restore with compatible tools. Include shared catalogs, game rules, account/player progress, schema backups and indexes; separately verify uploaded file/metadata backups. Compare IDs, types, counts and sample references.
- [ ] **P09-05 - Schedule and announce a short write freeze**
  - After: P09-04. Priority: p1. Done when: Choose a maintenance window and cutover owner. Pause the parser and all old app writers, drain in-flight work and take final database plus media manifests/backups. No standalone dump is assumed consistent while writes continue.
- [ ] **P09-06 - Restore the final dataset and switch NAS configuration**
  - After: P09-05. Priority: p1. Done when: Restore into the managed target, verify indexes and integrity, update only DB secrets/config and start one application writer. Preserve Auth0 issuer/sub mapping, game/character/event IDs and completion records.
- [ ] **P09-07 - Validate production against the managed database**
  - After: P09-06. Priority: p1. Done when: Check guest/editor/user permissions, story completion, character collections, inventory, image references, concurrency and one controlled parser run. Confirm no old local writers remain connected.
- [ ] **P09-08 - Enable tested backups and recovery monitoring**
  - After: P09-07. Priority: p2. Done when: Set automated backup retention, encrypt an independent export as appropriate and restore to an isolated target. Monitor connectivity, capacity, long-lived catalog document size and account/progress writes.
- [ ] **P09-09 - Document a non-destructive cutover rollback**
  - After: P09-08. Priority: p1. Done when: Before writes resume, reverting the connection is straightforward. After new writes exist, keep the managed DB authoritative or reconcile them deliberately; never point back to a stale local snapshot and silently lose user progress.
- [ ] **P09-10 - GATE - accept the managed database**
  - After: P09-09. Priority: p1. Done when: Record integrity checks, one restore drill and successful NAS operation for an agreed observation period. Retain the old DB as a restricted recovery copy, with its parser/app writers disabled.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--10---public-hosting-and-automated-deployment"></a>
##### 10 - Public hosting and automated deployment

Exit gate: a tested release is deployed to the public host with durable data and controlled promotion.

- [ ] **P10-01 - Provision the approved cloud application service**
  - After: P09-10. Priority: p2. Done when: Create a Docker web service in the chosen region with budget/usage alerts and least-privilege provider accounts. Restrict reviewer access until launch and keep this inactive replacement from accepting competing production writes. Verify the tested image's PORT, health checks and limits.
- [ ] **P10-02 - Finish durable cloud media migration**
  - After: P10-01. Priority: p1. Done when: Copy uploaded media and metadata to the approved storage adapter, compare checksums and preserve existing API references. Restart/redeploy the service to prove images survive; do not rely on ephemeral container disk.
- [ ] **P10-03 - Configure production secrets and network policies**
  - After: P10-02. Priority: p1. Done when: Store DB/Auth0/storage values in provider secrets, restrict object-store permissions and allow the service's actual outbound network in Atlas. Deploy no root DB user or SPA client secret.
- [ ] **P10-04 - Configure domain, HTTPS and authentication**
  - After: P10-03. Priority: p1. Done when: Set the final domain, DNS, TLS and exact Auth0 callbacks/logout/web origins. Preserve existing account identities, verify refresh/logout and reject mismatched tokens; test deep links and private image access under the final origin.
- [ ] **P10-05 - Automate digest-specific cloud promotion**
  - After: P10-04. Priority: p1. Done when: After all checks and image smoke tests pass for merged main, deploy the approved image digest through the provider API. Verify the deployment reports the expected SHA; disable any competing deploy-on-push path that can skip the gate.
- [ ] **P10-06 - Add deployment concurrency and rollback controls**
  - After: P10-05. Priority: p1. Done when: Serialize releases, hold migrations with data impact for approval, poll health and run a post-deploy smoke. On failure restore the previous compatible image and alert; record the last known good digest and keep deployment credentials secret.
- [ ] **P10-07 - Choose the final parser execution location**
  - After: P10-06. Priority: p2. Done when: Prefer a managed scheduled container if cost/browser/network tests pass; otherwise retain NAS scheduling against the managed DB with monitoring. Record the single authoritative scheduler and avoid a second active writer.
- [ ] **P10-08 - Cut parser scheduling over safely if moving it**
  - After: P10-07. Priority: p1. Done when: Stop the NAS job first. Make leases/reports durable in MongoDB/object storage, run the exact parser image and preserve --months=2. For Render UTC cron, choose 11:00 Monday UTC for 06:00 New York standard time and 10:00 UTC during daylight time, or use a timezone-aware scheduler.
- [ ] **P10-09 - Move active production traffic to cloud hosting**
  - After: P10-08. Priority: p2. Done when: Freeze writes briefly if needed, verify cloud health, then switch the canonical application URL and retire the NAS web writer. Keep NAS private as a compatible recovery target; both recovery configuration and bookmarks must point to the authoritative managed DB.
- [ ] **P10-10 - GATE - rehearse a public-host release and rollback**
  - After: P10-09. Priority: p1. Done when: Verify one automated release, a failed rollout, a rollback, persisted uploads/progress and scheduled parser recovery. The final SHA/digest must match CI evidence and no NAS port forwarding should be required.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--11---public-go-live-readiness-and-operations"></a>
##### 11 - Public go-live readiness and operations

Exit gate: the application is safe to publish, supportable and recoverable.

- [ ] **P11-01 - Complete a public security review**
  - After: P10-10. Priority: p1. Done when: Review access control, account isolation, upload/file validation, unsafe Markdown/XSS, request limits, CORS, proxy headers, CSP and other security headers. Address findings with regression tests; do not mistake passing CI for a full security assessment.
- [ ] **P11-02 - Verify secrets and administrative access**
  - After: P11-01. Priority: p1. Done when: Scan source/history/images and public diagnostics, rotate any exposed or obsolete credentials, enforce MFA and least privilege, and document emergency revocation. Remove unused NAS/cloud/Auth0 permissions and temporary DB access-list entries.
- [ ] **P11-03 - Publish privacy, support and content policies**
  - After: P11-02. Priority: p2. Done when: Explain personal data, auth/storage providers, feedback retention, account deletion/export and support contacts. Review licensed artwork/source attribution and visibility before publication; obtain appropriate policy/legal review for the intended audience.
- [ ] **P11-04 - Exercise data export and deletion**
  - After: P11-03. Priority: p2. Done when: Verify users can recover/export intended personal data and request or perform deletion. Ensure deletion removes the correct account's progress/feedback without deleting shared game data; document backups and retention exceptions.
- [ ] **P11-05 - Check accessibility and essential browser journeys**
  - After: P11-04. Priority: p2. Done when: Verify keyboard focus, screen-reader labels, dropdowns, contrast, reduced motion, responsive layouts, 404/error recovery, empty/loading states and expired-login recovery. Confirm game navigation and shared links work without a developer session.
- [ ] **P11-06 - Configure monitoring and actionable alerts**
  - After: P11-05. Priority: p2. Done when: Monitor readiness, error rates, slow requests, DB/storage capacity, certificate expiry, failed deploys, stale parser data and missed backups. Set an accountable alert destination and remove tokens/PII from logs.
- [ ] **P11-07 - Practice incidents and database/media restoration**
  - After: P11-06. Priority: p1. Done when: Rehearse bad release, auth failure, provider outage, corrupt upload and parser failure. Restore into an isolated target, measure RPO/RTO and document when to roll back code versus restore data or fix forward.
- [ ] **P11-08 - Create recurring operating checklists**
  - After: P11-07. Priority: p2. Done when: Assign weekly failed-job/feedback review, monthly dependency and cost review, periodic access review and restore drills. Track renewal dates and backup retention; create recurring Todoist tasks separately once owners/cadence are agreed.
- [ ] **P11-09 - GATE - approve public launch**
  - After: P11-08. Priority: p1. Done when: Require P01-09, P02-08, P03-10, P04-08, P05-12, P06-10, P07-10, P08-08, P09-10, P10-10 and the tasks in this phase. Publish only reviewed games/features, with no unresolved access/data-loss blockers and a named rollback owner.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--12---launch-promotion-and-portfolio"></a>
##### 12 - Launch, promotion and portfolio

Exit gate: the public launch is verified and the portfolio describes evidence-backed work.

- [ ] **P12-01 - Publish the first public release**
  - After: P11-09. Priority: p1. Done when: Tag the tested release, publish reviewed changelog notes, confirm domain/login/guest paths from an external network and watch errors, usage and costs during the initial launch window. Announce only after the launch gate passes.
- [ ] **P12-02 - Perform post-launch acceptance and feedback review**
  - After: P12-01. Priority: p2. Done when: Check real user sign-in, account isolation, event freshness, saved progress and image delivery after launch. Review early feedback and execute the rollback plan if a release blocker appears.
- [ ] **P12-03 - Prepare a public project landing page and README**
  - After: P12-02. Priority: p3. Done when: Explain the product, supported games/features, screenshots, live URL, setup boundaries and contribution/support process. Keep credentials, internal NAS details and private-user data out of examples.
- [ ] **P12-04 - Create a portfolio case study**
  - After: P12-03. Priority: p3. Done when: Describe Angular/TypeScript UI, shared-data versus personal-progress design, Auth0 authorization, CI/browser tests, parser scheduling, Docker/NAS and managed-cloud delivery. Include architecture, tradeoffs and measured results with redacted screenshots.
- [ ] **P12-05 - Add accurate resume and profile entries**
  - After: P12-04. Priority: p3. Done when: Summarize your own engineering and product decisions, describe AI-assisted development candidly and link the live demo/repository where appropriate. Use only verified user, coverage, performance or reliability metrics; do not invent scale.
- [ ] **P12-06 - Prepare promotion materials and a safe demo**
  - After: P12-05. Priority: p4. Done when: Create a short walkthrough and guest/demo path that cannot alter another user's data. Verify screenshot/media permissions, label beta limits and choose relevant communities whose promotion rules permit the post.
- [ ] **P12-07 - Publish announcements and collect results**
  - After: P12-06. Priority: p4. Done when: After reviewing the final text yourself, share through selected personal/professional/community channels. Track useful feedback, engagement and conversion without invasive analytics; do not post automatically as part of a code deployment.
- [ ] **P12-08 - Review the first month and prioritize improvements**
  - After: P12-07. Priority: p3. Done when: Compare support issues, parser freshness, cost, reliability and real usage against launch targets. Update the roadmap, recurring maintenance tasks and portfolio evidence; remove unused infrastructure.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--operational-details-that-must-not-be-lost"></a>
#### Operational details that must not be lost

<a id="reference-docs-deployment-roadmap-2026-11-24-md--permissioned-publication"></a>
##### Permissioned publication

Use editor-only visibility as a real server-side policy. Hiding a game in navigation is insufficient. Game data, story sections, shared characters/events, search suggestions, relationships, counts and image delivery must obey effective parent visibility. Shared records referenced by both public and restricted content need an explicit publication policy; a reference must never implicitly publish its target. Public release notes and feedback attachments also need review for hidden content.

Preserve all IDs and personal completion during visibility/data migrations. Keep private user collections separate from the shared game catalog. New games/content should require deliberate publication; migrate existing items only after checking their intended audience.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--nas-deployment-and-friend-access"></a>
##### NAS deployment and friend access

Use bridge networking for containers; expose the app through private HTTPS and keep MongoDB internal. Have the NAS pull tested releases, avoiding inbound access from hosted CI. Do not put an untrusted-PR self-hosted runner on your production NAS. Protect the Docker/Container Manager control surface: deployment automation has powerful local permissions and must accept only trusted release metadata and fixed commands.

Friends can initially use a restricted VPN/shared-device arrangement. Tailscale provides device sharing; verify the actual application port, DNS, certificate trust and network policy before inviting users. Give no DSM/SSH/database access. See [Tailscale device sharing](https://tailscale.com/docs/features/sharing).

Use individual Auth0 accounts and preserve the existing tenant issuer/sub identity during migration. The current identity mapping depends on issuer plus subject; casually changing tenants can disconnect users from stored progress. A new domain or SPA client requires deliberate origin/client configuration and identity verification, not a production authentication bypass.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--parser-schedule-and-source-reliability"></a>
##### Parser schedule and source reliability

The initial schedule is Monday at 06:00 America/New_York. DSM Task Scheduler uses the configured NAS timezone; verify it. Cron equivalent: 0 6 * * 1 in that timezone. Game server reset offsets and calendar-day normalization are independent of the scheduler timezone.

The current parser image already runs headed browsers through Xvfb; preserve that behavior until headless parity is demonstrated. The normal write command is npm run parser:weekly -- --report=/reports/<timestamp>.json; its script already requests --months=2. Preview first with npm run parser:preview -- --report=/reports/<timestamp>-preview.json. Pass supported --game filters for targeted recovery. These are implementation instructions, not commands executed by this plan.

Measure each game's source freshness and distinguish complete, partial, blocked and failed imports. Keep static recurrence generation reliable even when a dynamic source fails. Do not delete dynamic/history records merely because a source is unavailable. A parser run that imports valid data but fails another source is still partial, not a fully green run.

If using Render cron later, its schedule is UTC and cron containers have no persistent disk. A New York 06:00 schedule therefore requires daylight-saving handling or a different timezone-aware scheduler. Reports and cross-host leases must move to durable services; never rely on an ephemeral file lock as a distributed lock. See [Render scheduled containers](https://render.com/docs/cronjobs).

<a id="reference-docs-deployment-roadmap-2026-11-24-md--database-and-cloud-cutovers"></a>
##### Database and cloud cutovers

Migrate the database separately from the website. First keep the NAS app working against the managed database; only then move application hosting. Freeze all writers for a consistent final transfer, preserve indexes and account/shared IDs, and validate uploads separately. An old local database is a recovery snapshot, not an automatic failback target after cloud writes have resumed.

Atlas network access is allowlisted; account for changing residential egress during the NAS-to-Atlas phase. Later use the hosting service's confirmed outbound ranges or approved private/dedicated networking rather than opening the database globally. See [Atlas access lists](https://www.mongodb.com/docs/atlas/security/ip-access-list/) and [Render outbound networking](https://render.com/docs/outbound-ip-addresses).

A Render image-backed service can consume registry images by digest, supporting the proposed build-once promotion model. Verify the selected provider API updates the intended digest and confirms the running version before enabling automatic releases. Public/private media must survive replacement containers; object storage is the proposed durable solution, with authorized delivery for restricted files. See [prebuilt-image deployment](https://render.com/docs/deploying-an-image).

<a id="reference-docs-deployment-roadmap-2026-11-24-md--release-and-recovery-rules"></a>
##### Release and recovery rules

| Failure | Immediate action | Recovery requirement |
| --- | --- | --- |
| CI/review fails | Keep the promotion PR blocked | New green candidate and current merge checks |
| New container fails readiness | Stop promotion; restore previous compatible app digest | Retain previous image/config and inspect failure logs |
| Migration is incompatible | Keep writes stopped; assess fix-forward or restore | Explicit data-impact decision; no automatic destructive rollback |
| Parser is partial/blocked | Alert, preserve valid data and retry bounded sources | Durable report, safe lease recovery and no deletion of history |
| Managed DB outage after new writes | Stop unsafe writes and preserve authoritative state | Provider recovery or deliberate reconciliation; never stale-snapshot failback |
| Permission/data leak | Restrict affected access and revoke credentials if needed | Fix, regression tests, incident assessment and appropriate user communication |

Keep backups encrypted and off the NAS as well as any local copy. A database-only backup is incomplete: uploaded binaries, attribution/metadata, configuration and release manifests also matter. A successful backup job does not prove a successful restore; practice recovery to an isolated target and measure the agreed RPO/RTO.

<a id="reference-docs-deployment-roadmap-2026-11-24-md--portfolio-example-to-adapt-after-launch"></a>
##### Portfolio example to adapt after launch

Built and deployed a multi-game progress application using Angular, TypeScript, Auth0 and MongoDB; implemented editor-controlled publication, automated CI and browser tests, container deployments, and scheduled event-data imports.

Add a verified result once available, such as measured load-time improvement or real active-user count. Describe your own design, implementation and operating work accurately, including AI assistance where relevant. Link to a safe demo and case study; keep personal data and private infrastructure details out of screenshots.


<a id="reference-docs-deployment-roadmap-todoist-2026-11-24-csv"></a>
### Reference: docs/deployment-roadmap-todoist-2026-11-24.csv

Imported 2026-11-29. Stored reference SHA-256: `49541513457fbe79805938a9daa2db9a2a829260bae651e41ff92ef1a4aea665`.

Historical/evidence dataset; this is not the current Todoist import. A byte-preserving copy is available at [reference-data/deployment-roadmap-todoist-2026-11-24.csv](reference-data/deployment-roadmap-todoist-2026-11-24.csv).

```csv
﻿"TYPE","CONTENT","DESCRIPTION","PRIORITY","INDENT","AUTHOR","RESPONSIBLE","DATE","DATE_LANG","TIMEZONE","DURATION","DURATION_UNIT"
"section","00 - Establish the release baseline","Exit gate: the source, production branch, recovery copies and target architecture are agreed.","","","","","","","","",""
"task","[P00-01] Preserve current work and take recovery copies","After: Start here. Done when: Review the dirty working tree, commit intended code explicitly, and privately back up environment files, the current database, uploaded files and image metadata. Never commit secrets or discard unrelated changes.","1","1","","","","","","",""
"task","[P00-02] Inventory the existing installation","After: P00-01. Done when: Record DSM and Container Manager versions, NAS CPU/RAM/free disk, MongoDB image/version and volume paths, database/collection names, Auth0 tenant, DNS, backup destinations and current users. Record where the app actually runs today.","2","1","","","","","","",""
"task","[P00-03] Reconcile dev, main and master once","After: P00-02. Done when: Fetch remote refs, inspect history and actual deployed SHA, and choose main as the single production branch unless existing deployment requires a documented alternative. Merge reviewed work without resetting histories; retire master only after updating every consumer.","1","1","","","","","","",""
"task","[P00-04] Choose providers and a monthly spending limit","After: P00-03. Done when: Evaluate MongoDB Atlas, Render Docker hosting and compatible object storage as the proposed cloud stack. Confirm region, backups, outbound networking, cron/browser support, account ownership and monthly cost before provisioning paid services.","2","1","","","","","","",""
"task","[P00-05] Define production access and publication policy","After: P00-04. Done when: NAS stays LAN/VPN-only. Friends initially use private access; public access begins only at the cloud launch gate. Define guest, account and editor permissions, which games/content may be published, and who can approve publication.","1","1","","","","","","",""
"task","[P00-06] Set launch scope and recovery targets","After: P00-05. Done when: Choose ready games/features, supported browsers, expected initial users, proposed RPO of 24 hours and RTO of 2 hours, and an acceptable maintenance window. Adjust these targets explicitly to match backup cost and restore evidence.","2","1","","","","","","",""
"task","[P00-07] Record the release architecture and environment contract","After: P00-06. Done when: Agree on one same-origin Angular-plus-API application image, a separate parser image, persistent media, secret storage and one active parser scheduler. Record NAS/public origins and required variables without values containing secrets.","2","1","","","","","","",""
"task","[P00-08] GATE - approve the baseline and rollout sequence","After: P00-07. Done when: Confirm recovery copies are usable, production branch is unambiguous, provider/budget decisions have owners, and phases use one production environment at a time plus disposable CI services.","1","1","","","","","","",""
"section","01 - Permissioned games, content and navigation","Exit gate: restricted content cannot be read through the UI, API, search or media URLs.","","","","","","","","",""
"task","[P01-01] Design visibility fields and inheritance","After: P00-08. Done when: Add public/editors visibility to game and supported shared-content contracts. Effective visibility must honor every parent; feature flags and archived state remain separate. Newly created content defaults to editors until explicitly published.","2","1","","","","","","",""
"task","[P01-02] Back up and migrate existing visibility safely","After: P01-01. Done when: Inventory existing visibility expectations, back up affected collections, migrate idempotently and preserve IDs, references and account completion. Review existing public items before retaining their public status; do not silently delete data.","1","1","","","","","","",""
"task","[P01-03] Enforce visibility in middleware reads and writes","After: P01-02. Done when: Apply authorization before serialization to lists, individual records, game documents, events, character/story references and protected writes. Return consistent denied/not-found behavior without leaking hidden names or counts.","1","1","","","","","","",""
"task","[P01-04] Protect search, relationships and image access","After: P01-03. Done when: Apply the same policy to search suggestions, linked requirements, media, thumbnails, bulk responses and downloads. Restricted objects must not remain accessible from public object-storage URLs or a static assets directory.","1","1","","","","","","",""
"task","[P01-05] Add editor publication controls","After: P01-04. Done when: Add visible editor-only controls for game/content visibility and show effective inherited restrictions. Explain why a child cannot be public beneath a restricted parent; record publication changes in an audit trail.","2","1","","","","","","",""
"task","[P01-06] Improve switching and navigation between games","After: P01-05. Done when: Show only authorized games and enabled features in the expanded game switcher. Preserve useful per-game context, favorites and recent selections; support keyboard search and provide a valid fallback when the current game becomes inaccessible.","2","1","","","","","","",""
"task","[P01-07] Handle denied deep links and account changes","After: P01-06. Done when: Recheck access for direct URLs, hashes, sign-in/out and editor-role changes. Clear or partition user-dependent caches so a previous editor's hidden content cannot appear for a guest on the same browser.","1","1","","","","","","",""
"task","[P01-08] Add permission and navigation regression coverage","After: P01-07. Done when: Test guest/account/editor access across API endpoints and media, crafted IDs, hidden parent/public child combinations, reference resolution, game switching and two accounts. Existing user progress must survive becoming temporarily inaccessible.","1","1","","","","","","",""
"task","[P01-09] GATE - approve permissioned browsing","After: P01-08. Done when: Demonstrate that an editor sees a restricted game/content while a normal friend and guest cannot retrieve it directly or indirectly. Verify the allowed game's enabled navigation and completion still work.","1","1","","","","","","",""
"section","02 - Changelog, feedback and release identity","Exit gate: reviewers can identify the deployed version and submit actionable private feedback.","","","","","","","","",""
"task","[P02-01] Establish one canonical changelog","After: P01-09. Done when: Preserve CHANGLOG.md history while correcting the filename to CHANGELOG.md and updating references. Verify the future-dated 2026-11-26 entry; place unreleased changes under Unreleased rather than inventing a release date.","2","1","","","","","","",""
"task","[P02-02] Expose a safe application version","After: P02-01. Done when: Display release version and short commit SHA in About/settings and feedback context. Generate these from the tested build; do not expose environment variables or deployment credentials.","2","1","","","","","","",""
"task","[P02-03] Add the in-app changelog","After: P02-02. Done when: Show reviewed user-facing release notes with dates and feature summaries. Keep internal-only games, hidden content and security-sensitive details out of public notes; link notes to the release SHA.","2","1","","","","","","",""
"task","[P02-04] Implement a feedback intake and editor inbox","After: P02-03. Done when: Add bug, usability and feature-request categories, optional contact, route/game context and version. Keep submissions private, validate lengths, rate-limit intake and authorize inbox access on the server.","2","1","","","","","","",""
"task","[P02-05] Add consent and safe diagnostics","After: P02-04. Done when: Let users review diagnostics and explicitly opt into screenshots/contact information. Never attach access tokens, refresh tokens, cookies, database URLs or unrelated account data. Define retention and deletion behavior.","1","1","","","","","","",""
"task","[P02-06] Support feedback triage and resolution","After: P02-05. Done when: Track new, accepted, in-progress and resolved feedback with severity, reproduction steps and a link to the eventual fix/release. Choose an owner and avoid duplicating private submissions into public issues automatically.","2","1","","","","","","",""
"task","[P02-07] Test feedback and release-note access","After: P02-06. Done when: Verify logged-out and signed-in flows, denied inbox access, malformed/spam submissions, safe error states and keyboard/mobile behavior. Confirm a failed submission preserves the user's text.","2","1","","","","","","",""
"task","[P02-08] GATE - approve the reviewer support loop","After: P02-07. Done when: A normal reviewer can find the running version, submit a private report and receive a clear acknowledgement; an editor can triage it and document its resolution.","1","1","","","","","","",""
"section","03 - Build pipeline, tests and security gates","Exit gate: a single trustworthy result describes all required checks for the exact candidate SHA.","","","","","","","","",""
"task","[P03-01] Audit the two current CI workflows","After: P00-08. Done when: Review ci.yml, browser-integration.yml and CodeRabbit configuration. Record actual required check names, branch rules, permissions and timeouts; distinguish configuration present in Git from settings actually enabled on GitHub.","2","1","","","","","","",""
"task","[P03-02] Pin a consistent toolchain","After: P03-01. Done when: Use .node-version and a deliberate npm version across developer, CI and image builds. Pin reviewed action versions/SHAs and container bases; reconcile current checkout/setup-node v4 versus v6 usage without blind major upgrades.","2","1","","","","","","",""
"task","[P03-03] Run all existing quality commands on clean installs","After: P03-02. Done when: Require npm ci, npm run lint:ci, npm test and npm run ui:build. Fix errors and deliberately ratchet warnings; keep broad formatting cleanup separate. Save commands and results against the candidate SHA.","1","1","","","","","","",""
"task","[P03-04] Keep browser integration a required check","After: P03-03. Done when: Run npm run parser:browser-test and npm run ui:e2e on Ubuntu with disposable MongoDB and installed Playwright libraries. Verify auth, account isolation, persistence, concurrent updates, uploads, logout and cleanup; no production DB or Auth0 bypass.","1","1","","","","","","",""
"task","[P03-05] Expand deployment-related regression coverage","After: P03-04. Done when: Add visibility, enabled-feature navigation, private images, changelog/feedback and direct-link cases. Validate auth and refresh recovery without weakening production JWT verification. Add readiness and deployed-image smoke checks when packaging exists.","2","1","","","","","","",""
"task","[P03-06] Add dependency, secret and container scanning","After: P03-05. Done when: Scan commits/dependencies and later built images; set an explicit policy for actionable high/critical issues with time-limited documented exceptions. Add an update bot and lockfile review. Ensure scanner failures cannot silently pass.","1","1","","","","","","",""
"task","[P03-07] Make code review enforceable and practical","After: P03-06. Done when: Confirm CodeRabbit runs on relevant PRs, resolve actionable findings, and choose supported blocking checks or an explicit release-review policy. Do not require an unavailable second human for every solo-authored PR or assume comments equal approval.","2","1","","","","","","",""
"task","[P03-08] Create an aggregate release-readiness check","After: P03-07. Done when: One stable required check must fail when lint, tests, build, browser integration or mandatory security/review checks fail, cancel or skip. It must evaluate the same candidate commit, not the last successful run on a branch.","1","1","","","","","","",""
"task","[P03-09] Harden workflow credentials and artifacts","After: P03-08. Done when: Untrusted PRs receive no deployment secrets and never execute on the NAS. Use least-privilege workflow tokens, safe checkout, bounded artifact retention and redacted failure diagnostics; do not execute PR code through privileged pull_request_target jobs.","1","1","","","","","","",""
"task","[P03-10] GATE - demonstrate passing and failing candidates","After: P03-09. Done when: Show a complete green candidate and intentionally failing/cancelled checks that block promotion. Verify a subsequent push invalidates old success, and document the exact required checks and measured runtime.","1","1","","","","","","",""
"section","04 - Automatic dev-to-main promotion","Exit gate: dev is merged automatically through a protected PR only after all required checks pass.","","","","","","","","",""
"task","[P04-01] Configure production branch protections","After: P03-10. Done when: Protect main against force pushes, deletion and direct writes; require current checks and an up-to-date merge candidate. Verify GitHub plan support for these protections and auto-merge. AI-authored changes use the same policy.","1","1","","","","","","",""
"task","[P04-02] Choose a promotion merge strategy","After: P04-01. Done when: Use merge commits for recurring dev-to-main promotion so long-lived branch ancestry stays coherent. Short-lived feature branches may use squash. Document conflict resolution and how any main hotfix returns to dev.","2","1","","","","","","",""
"task","[P04-03] Create or update one dev-to-main promotion PR","After: P04-02. Done when: After dev's aggregate check succeeds, automation updates one same-repository PR with head dev and base main. Include changelog/test evidence and deduplicate retries; revalidate the current SHA before taking action.","2","1","","","","","","",""
"task","[P04-04] Configure a scoped automation identity","After: P04-03. Done when: Use a minimally privileged GitHub App where needed for unattended PR/check/merge events. Verify the actual event chain: GITHUB_TOKEN-created PR checks can require approval and token-driven pushes may not start later workflows. Avoid a broad personal token.","1","1","","","","","","",""
"task","[P04-05] Enable protected auto-merge","After: P04-04. Done when: Enable auto-merge for the approved promotion PR; allow required checks and review policy to decide readiness. Never use administrator bypass or force a merge after only unit tests pass. New pushes must rerun checks.","1","1","","","","","","",""
"task","[P04-06] Verify the merged main commit before publishing","After: P04-05. Done when: Run the complete required suite for the resulting main commit, then authorize artifact publication for that SHA. Prove the chosen merge identity triggers the main workflow; otherwise dispatch and verify it explicitly.","1","1","","","","","","",""
"task","[P04-07] Handle conflicts, stale results and emergency holds","After: P04-06. Done when: Notify on conflicts, failed review, cancelled runs and protected-branch failures. Add a release hold/kill switch; do not auto-resolve conflicts or promote an old green SHA after dev advances.","2","1","","","","","","",""
"task","[P04-08] GATE - rehearse two promotions and a blocked merge","After: P04-07. Done when: Demonstrate two successive dev-to-main merges, an intentionally failing PR, a new-commit rerun and a main hotfix reconciliation. Confirm unrelated branches/forks cannot trigger promotion.","1","1","","","","","","",""
"section","05 - Production packaging and persistent storage","Exit gate: the tested app and parser images run without the checkout or developer machine.","","","","","","","","",""
"task","[P05-01] Add an explicit production runtime","After: P04-08. Done when: Create a production start command without ng serve, --watch or the local database launcher. Bundle/compile the API with working @lib/@common resolution and runtime dependencies; do not assume tsc rewrites import aliases.","2","1","","","","","","",""
"task","[P05-02] Make the application host and port configurable","After: P05-01. Done when: Replace the hard-coded API bind to 127.0.0.1 with configuration: keep a safe local-development default and bind 0.0.0.0 inside the production container. Honor the cloud PORT contract while keeping database ports private.","2","1","","","","","","",""
"task","[P05-03] Serve the Angular build and API from one origin","After: P05-02. Done when: Add production static serving with safe paths, correct MIME/cache headers and SPA deep-link fallback. API 404s must remain JSON rather than index.html; protected uploads must never be exposed through static fallback.","2","1","","","","","","",""
"task","[P05-04] Externalize public Auth0 and origin configuration","After: P05-03. Done when: Support NAS and cloud origins without embedding environment-specific values in the immutable image. Provide only non-secret SPA configuration; preserve server issuer/audience/client validation and exact allowed origins.","2","1","","","","","","",""
"task","[P05-05] Move uploaded media out of the source tree","After: P05-04. Done when: Replace the current source-assets imageRoot with configurable persistent storage. Migrate files and JSON metadata with checksums, retain existing /api/games/.../images URLs and support bundled legacy assets during migration.","1","1","","","","","","",""
"task","[P05-06] Add a storage adapter suitable for cloud hosting","After: P05-05. Done when: Provide an object-storage implementation or equivalent durable cloud storage. Preserve metadata, attribution, authorization and deletion rules; restricted media stays private with authorized delivery. Test lost-upload/retry and restore behavior.","2","1","","","","","","",""
"task","[P05-07] Build a minimal non-root application image","After: P05-06. Done when: Add a multi-stage Dockerfile and .dockerignore excluding .env, Git, databases, uploads, tmp and credentials. Include only required runtime dependencies, graceful shutdown and health checks; verify amd64 on the DS1522+.","2","1","","","","","","",""
"task","[P05-08] Harden and test the existing parser image","After: P05-07. Done when: Keep its supported headed-under-Xvfb behavior and browser dependencies until parity is proven. Separate parser credentials, persistent reports/locks and execution limits; test container permissions, termination and dry-run mode.","2","1","","","","","","",""
"task","[P05-09] Create readiness, liveness and migration contracts","After: P05-08. Done when: Add safe liveness and dependency-aware readiness without credential leaks. Migrations must be backed up, idempotent and serialized; one elected migration runner must protect multi-instance/cloud startup.","2","1","","","","","","",""
"task","[P05-10] Publish verified immutable images","After: P05-09. Done when: After merged-main checks pass, build app/parser images once, scan them, record SBOM/provenance and publish commit tags plus digests. Smoke-test those exact images with disposable services before updating a deployable release manifest.","1","1","","","","","","",""
"task","[P05-11] Add a versioned production deployment bundle","After: P05-10. Done when: Check in Compose/runtime templates, example non-secret configuration, a release manifest and deployment/rollback scripts. Record image digests and supported schema versions; provide first-install and upgrade instructions.","2","1","","","","","","",""
"task","[P05-12] GATE - rehearse install, restart, upgrade and restore","After: P05-11. Done when: In a disposable environment, prove deep links, Auth0 configuration, private images, uploads, migrations, SIGTERM and data persistence across container replacement. App and parser must run without the working tree.","1","1","","","","","","",""
"section","06 - Private NAS production deployment","Exit gate: one private NAS production deployment can safely update and roll back a tested release.","","","","","","","","",""
"task","[P06-01] Prepare NAS folders and service permissions","After: P05-12. Done when: Create separate restricted directories for configuration, media, database, reports, logs, release manifests and backups. Record numeric ownership, quota/free-space checks and an off-NAS encrypted backup destination.","2","1","","","","","","",""
"task","[P06-02] Configure private container networking","After: P06-01. Done when: Use a bridge network with internal service names. Expose only the application through the NAS reverse proxy; do not publish MongoDB, the API administration surface or DSM to the internet. Verify actual firewall rules.","1","1","","","","","","",""
"task","[P06-03] Set up a stable HTTPS NAS application address","After: P06-02. Done when: Configure LAN/VPN DNS, reverse proxy and trusted TLS. Choose an internal CA installed on reviewer devices or a valid domain/certificate approach without opening NAS inbound internet access. Never disable HTTPS/auth validation to make login work.","1","1","","","","","","",""
"task","[P06-04] Configure production Auth0 and database credentials","After: P06-03. Done when: Register exact NAS callback/logout/web origins, verify refresh behavior and preserve existing issuer/sub account identity. Use separate least-privilege app/parser DB users and keep secrets outside Git/images.","1","1","","","","","","",""
"task","[P06-05] Back up and deploy the first tested release","After: P06-04. Done when: Capture consistent DB plus media/metadata backups, restore-test them, install the versioned bundle and pull the approved digests. Verify migrations, readiness, guest operation and editor access before enabling normal writes.","1","1","","","","","","",""
"task","[P06-06] Implement a NAS-initiated deployment job","After: P06-05. Done when: DSM Task Scheduler or an equivalent local service polls a trusted release manifest, verifies approved SHA/digests, takes an exclusive deploy lock, pulls images and runs health checks. Hosted CI never needs inbound SSH access to the LAN.","2","1","","","","","","",""
"task","[P06-07] Add safe deployment controls and rollback","After: P06-06. Done when: Provide deploy-latest-tested, deploy-specific-release and rollback commands. Retain previous images/config; on failed app health restore the compatible previous image, not an automatic destructive DB restore. Record deployment logs and status.","1","1","","","","","","",""
"task","[P06-08] Protect first releases and schema changes","After: P06-07. Done when: Allow main merges automatically, but require an explicit promotion approval for the first NAS release and migrations with data impact. Enable unattended routine deployments only after rollback and compatibility evidence are recorded.","2","1","","","","","","",""
"task","[P06-09] Exercise restart, outage and backup recovery","After: P06-08. Done when: Reboot NAS/containers, simulate DB outage and failed image start, and verify graceful recovery. Restore DB and uploaded media together to an isolated target and compare counts/checksums against RPO/RTO.","2","1","","","","","","",""
"task","[P06-10] GATE - approve private NAS production","After: P06-09. Done when: Confirm a real LAN client can log in, navigate, edit, upload and persist progress, and an unauthorized network cannot reach the service. A failed release must leave a usable previous deployment.","1","1","","","","","","",""
"section","07 - Scheduled parser operations","Exit gate: scheduled imports are repeatable, observable and preserve existing user and shared data.","","","","","","","","",""
"task","[P07-01] Review the supported parser profiles","After: P06-10. Done when: Confirm the current eight profiles: Endfield, Genshin, HSR, Wuthering Waves, ZZZ, Fate/Grand Order, Girls Frontline 2 and Neverness to Everness. Exclude FFXIV deliberately; do not reuse obsolete unsupported-game checklists.","2","1","","","","","","",""
"task","[P07-02] Document parser inputs, time rules and expected outputs","After: P07-01. Done when: Record current-version sources, dynamic-event sources and recurring daily/weekly/monthly/endgame definitions per game. Verify next-two-month coverage, local calendar-day handling and server reset rules with fixed-clock fixtures.","2","1","","","","","","",""
"task","[P07-03] Run a containerized preview against protected credentials","After: P07-02. Done when: Execute parser:preview with --report and per-game filters as needed. Inspect proposed changes without writes, source failures and data-loss risks; verify existing permanent/dynamic history and completion IDs are preserved.","1","1","","","","","","",""
"task","[P07-04] Establish one active scheduler and lock","After: P07-03. Done when: Use a persistent lock for NAS execution and prevent overlapping manual/scheduled jobs. Before any cross-host scheduling, add a durable shared lease or disable the other scheduler; filesystem locks do not coordinate separate hosts.","1","1","","","","","","",""
"task","[P07-05] Create the Monday NAS scheduled task","After: P07-04. Done when: Use DSM Task Scheduler at Monday 06:00 America/New_York, equivalent to 0 6 * * 1 in that scheduler timezone. Run the pinned parser image's parser:weekly command with --months=2 and a unique report path; verify DST behavior.","2","1","","","","","","",""
"task","[P07-06] Set runtime, source pacing and failure policy","After: P07-05. Done when: Preserve the existing 10-30 second navigation pacing and 10-second parse wait where needed. Bound total runtime/retries; report Cloudflare blocks and partial source failures distinctly. Never treat a blocked source as an empty dataset to delete.","1","1","","","","","","",""
"task","[P07-07] Monitor reports and send failure alerts","After: P07-06. Done when: Persist timestamped reports, latest summary, exit status, run duration, source freshness and counts of inserted/updated/skipped records. Notify the operator on partial/failed/missed runs; redact URLs containing credentials.","2","1","","","","","","",""
"task","[P07-08] Test replay, manual recovery and parser rollback","After: P07-07. Done when: Run one approved live import after a backup, repeat it to prove idempotency, interrupt a run to verify lock recovery and test per-game retry. Retain valid partial results; historical events and player completion remain intact.","1","1","","","","","","",""
"task","[P07-09] Verify coverage in the actual events UI","After: P07-08. Done when: Check Today/List/Calendar, type filters, Balance events and month boundaries for all eight games. Confirm daily tasks appear on intended days, reset cycles remain separate and expiring events sort correctly.","2","1","","","","","","",""
"task","[P07-10] GATE - approve unattended parser scheduling","After: P07-09. Done when: Record one successful scheduled run plus a controlled failure/alert and safe retry. Confirm the next Monday run, two-month horizon, backups and sole active writer before leaving automation enabled.","1","1","","","","","","",""
"section","08 - Private friend review and release candidate","Exit gate: normal users validate the real deployment and release-blocking feedback is resolved.","","","","","","","","",""
"task","[P08-01] Set up private reviewer connectivity","After: P07-10. Done when: Use a limited VPN/device-sharing arrangement such as Tailscale, or trusted LAN access. Grant only the application service; deny DSM, SSH, MongoDB and unrelated NAS shares. Verify HTTPS and the selected Auth0 origin on a friend's device.","1","1","","","","","","",""
"task","[P08-02] Create a reviewer onboarding checklist","After: P08-01. Done when: Explain sign-in, private-beta scope, test games, known limitations, feedback location and how to revoke access. Use individual accounts; friends are ordinary users unless editor access is explicitly required.","2","1","","","","","","",""
"task","[P08-03] Prepare safe review data and permissions","After: P08-02. Done when: Keep private/unreleased games editor-only, separate test progress per account and avoid sharing your credentials. Review media and personal information before granting access; document whether beta data will carry into public launch.","2","1","","","","","","",""
"task","[P08-04] Run the friend acceptance script","After: P08-03. Done when: Ask reviewers to switch games, follow story deep links, track completion across refresh/tabs, manage characters/inventory, filter/balance events, upload only when authorized and sign out. Include mobile and keyboard use.","2","1","","","","","","",""
"task","[P08-05] Validate account isolation and editor boundaries","After: P08-04. Done when: Verify one reviewer cannot read another account's progress or perform editor actions. Test direct requests and restricted content/media access as well as hidden UI controls.","1","1","","","","","","",""
"task","[P08-06] Collect, prioritize and fix beta findings","After: P08-05. Done when: Triage reports using deployed version, severity and reproduction steps. Resolve data loss, access leaks, login failures and incorrect completion first; publish known nonblocking issues and retest fixes on the NAS.","2","1","","","","","","",""
"task","[P08-07] Measure the deployment under realistic usage","After: P08-06. Done when: Check initial/deep-link loads, event-list rendering, memory, API latency, concurrency, storage growth and parser impact. Set practical launch thresholds from evidence instead of invented capacity claims.","2","1","","","","","","",""
"task","[P08-08] GATE - sign off the cloud release candidate","After: P08-07. Done when: Have at least one friend complete the acceptance flow, confirm blockers are closed, prove access revocation and record the tested release digest. Private-beta signoff does not automatically publish the NAS.","1","1","","","","","","",""
"section","09 - Managed database migration","Exit gate: the private NAS application and parser use a backed-up managed database without lost data.","","","","","","","","",""
"task","[P09-01] Provision the chosen managed MongoDB service","After: P08-08. Done when: Use the approved provider/region and production tier. Verify actual source/target MongoDB and driver compatibility, storage limits, backup/restore capabilities, cost alerts and separate administrative ownership.","2","1","","","","","","",""
"task","[P09-02] Create app, parser and migration database roles","After: P09-01. Done when: Use distinct credentials scoped to required databases/collections; avoid root/admin users in normal app/parser runtime. Enable provider-account MFA and store credentials only in approved secret stores.","1","1","","","","","","",""
"task","[P09-03] Restrict Atlas network access and require TLS","After: P09-02. Done when: Allow only confirmed NAS egress and later hosting egress/private networking. Plan for changing residential IPs; do not default to 0.0.0.0/0. Validate TLS/SRV/DNS connectivity without printing a connection string.","1","1","","","","","","",""
"task","[P09-04] Rehearse a complete migration in an isolated database","After: P09-03. Done when: Use an encrypted consistent dump/restore with compatible tools. Include shared catalogs, game rules, account/player progress, schema backups and indexes; separately verify uploaded file/metadata backups. Compare IDs, types, counts and sample references.","1","1","","","","","","",""
"task","[P09-05] Schedule and announce a short write freeze","After: P09-04. Done when: Choose a maintenance window and cutover owner. Pause the parser and all old app writers, drain in-flight work and take final database plus media manifests/backups. No standalone dump is assumed consistent while writes continue.","1","1","","","","","","",""
"task","[P09-06] Restore the final dataset and switch NAS configuration","After: P09-05. Done when: Restore into the managed target, verify indexes and integrity, update only DB secrets/config and start one application writer. Preserve Auth0 issuer/sub mapping, game/character/event IDs and completion records.","1","1","","","","","","",""
"task","[P09-07] Validate production against the managed database","After: P09-06. Done when: Check guest/editor/user permissions, story completion, character collections, inventory, image references, concurrency and one controlled parser run. Confirm no old local writers remain connected.","1","1","","","","","","",""
"task","[P09-08] Enable tested backups and recovery monitoring","After: P09-07. Done when: Set automated backup retention, encrypt an independent export as appropriate and restore to an isolated target. Monitor connectivity, capacity, long-lived catalog document size and account/progress writes.","2","1","","","","","","",""
"task","[P09-09] Document a non-destructive cutover rollback","After: P09-08. Done when: Before writes resume, reverting the connection is straightforward. After new writes exist, keep the managed DB authoritative or reconcile them deliberately; never point back to a stale local snapshot and silently lose user progress.","1","1","","","","","","",""
"task","[P09-10] GATE - accept the managed database","After: P09-09. Done when: Record integrity checks, one restore drill and successful NAS operation for an agreed observation period. Retain the old DB as a restricted recovery copy, with its parser/app writers disabled.","1","1","","","","","","",""
"section","10 - Public hosting and automated deployment","Exit gate: a tested release is deployed to the public host with durable data and controlled promotion.","","","","","","","","",""
"task","[P10-01] Provision the approved cloud application service","After: P09-10. Done when: Create a Docker web service in the chosen region with budget/usage alerts and least-privilege provider accounts. Restrict reviewer access until launch and keep this inactive replacement from accepting competing production writes. Verify the tested image's PORT, health checks and limits.","2","1","","","","","","",""
"task","[P10-02] Finish durable cloud media migration","After: P10-01. Done when: Copy uploaded media and metadata to the approved storage adapter, compare checksums and preserve existing API references. Restart/redeploy the service to prove images survive; do not rely on ephemeral container disk.","1","1","","","","","","",""
"task","[P10-03] Configure production secrets and network policies","After: P10-02. Done when: Store DB/Auth0/storage values in provider secrets, restrict object-store permissions and allow the service's actual outbound network in Atlas. Deploy no root DB user or SPA client secret.","1","1","","","","","","",""
"task","[P10-04] Configure domain, HTTPS and authentication","After: P10-03. Done when: Set the final domain, DNS, TLS and exact Auth0 callbacks/logout/web origins. Preserve existing account identities, verify refresh/logout and reject mismatched tokens; test deep links and private image access under the final origin.","1","1","","","","","","",""
"task","[P10-05] Automate digest-specific cloud promotion","After: P10-04. Done when: After all checks and image smoke tests pass for merged main, deploy the approved image digest through the provider API. Verify the deployment reports the expected SHA; disable any competing deploy-on-push path that can skip the gate.","1","1","","","","","","",""
"task","[P10-06] Add deployment concurrency and rollback controls","After: P10-05. Done when: Serialize releases, hold migrations with data impact for approval, poll health and run a post-deploy smoke. On failure restore the previous compatible image and alert; record the last known good digest and keep deployment credentials secret.","1","1","","","","","","",""
"task","[P10-07] Choose the final parser execution location","After: P10-06. Done when: Prefer a managed scheduled container if cost/browser/network tests pass; otherwise retain NAS scheduling against the managed DB with monitoring. Record the single authoritative scheduler and avoid a second active writer.","2","1","","","","","","",""
"task","[P10-08] Cut parser scheduling over safely if moving it","After: P10-07. Done when: Stop the NAS job first. Make leases/reports durable in MongoDB/object storage, run the exact parser image and preserve --months=2. For Render UTC cron, choose 11:00 Monday UTC for 06:00 New York standard time and 10:00 UTC during daylight time, or use a timezone-aware scheduler.","1","1","","","","","","",""
"task","[P10-09] Move active production traffic to cloud hosting","After: P10-08. Done when: Freeze writes briefly if needed, verify cloud health, then switch the canonical application URL and retire the NAS web writer. Keep NAS private as a compatible recovery target; both recovery configuration and bookmarks must point to the authoritative managed DB.","2","1","","","","","","",""
"task","[P10-10] GATE - rehearse a public-host release and rollback","After: P10-09. Done when: Verify one automated release, a failed rollout, a rollback, persisted uploads/progress and scheduled parser recovery. The final SHA/digest must match CI evidence and no NAS port forwarding should be required.","1","1","","","","","","",""
"section","11 - Public go-live readiness and operations","Exit gate: the application is safe to publish, supportable and recoverable.","","","","","","","","",""
"task","[P11-01] Complete a public security review","After: P10-10. Done when: Review access control, account isolation, upload/file validation, unsafe Markdown/XSS, request limits, CORS, proxy headers, CSP and other security headers. Address findings with regression tests; do not mistake passing CI for a full security assessment.","1","1","","","","","","",""
"task","[P11-02] Verify secrets and administrative access","After: P11-01. Done when: Scan source/history/images and public diagnostics, rotate any exposed or obsolete credentials, enforce MFA and least privilege, and document emergency revocation. Remove unused NAS/cloud/Auth0 permissions and temporary DB access-list entries.","1","1","","","","","","",""
"task","[P11-03] Publish privacy, support and content policies","After: P11-02. Done when: Explain personal data, auth/storage providers, feedback retention, account deletion/export and support contacts. Review licensed artwork/source attribution and visibility before publication; obtain appropriate policy/legal review for the intended audience.","2","1","","","","","","",""
"task","[P11-04] Exercise data export and deletion","After: P11-03. Done when: Verify users can recover/export intended personal data and request or perform deletion. Ensure deletion removes the correct account's progress/feedback without deleting shared game data; document backups and retention exceptions.","2","1","","","","","","",""
"task","[P11-05] Check accessibility and essential browser journeys","After: P11-04. Done when: Verify keyboard focus, screen-reader labels, dropdowns, contrast, reduced motion, responsive layouts, 404/error recovery, empty/loading states and expired-login recovery. Confirm game navigation and shared links work without a developer session.","2","1","","","","","","",""
"task","[P11-06] Configure monitoring and actionable alerts","After: P11-05. Done when: Monitor readiness, error rates, slow requests, DB/storage capacity, certificate expiry, failed deploys, stale parser data and missed backups. Set an accountable alert destination and remove tokens/PII from logs.","2","1","","","","","","",""
"task","[P11-07] Practice incidents and database/media restoration","After: P11-06. Done when: Rehearse bad release, auth failure, provider outage, corrupt upload and parser failure. Restore into an isolated target, measure RPO/RTO and document when to roll back code versus restore data or fix forward.","1","1","","","","","","",""
"task","[P11-08] Create recurring operating checklists","After: P11-07. Done when: Assign weekly failed-job/feedback review, monthly dependency and cost review, periodic access review and restore drills. Track renewal dates and backup retention; create recurring Todoist tasks separately once owners/cadence are agreed.","2","1","","","","","","",""
"task","[P11-09] GATE - approve public launch","After: P11-08. Done when: Require P01-09, P02-08, P03-10, P04-08, P05-12, P06-10, P07-10, P08-08, P09-10, P10-10 and the tasks in this phase. Publish only reviewed games/features, with no unresolved access/data-loss blockers and a named rollback owner.","1","1","","","","","","",""
"section","12 - Launch, promotion and portfolio","Exit gate: the public launch is verified and the portfolio describes evidence-backed work.","","","","","","","","",""
"task","[P12-01] Publish the first public release","After: P11-09. Done when: Tag the tested release, publish reviewed changelog notes, confirm domain/login/guest paths from an external network and watch errors, usage and costs during the initial launch window. Announce only after the launch gate passes.","1","1","","","","","","",""
"task","[P12-02] Perform post-launch acceptance and feedback review","After: P12-01. Done when: Check real user sign-in, account isolation, event freshness, saved progress and image delivery after launch. Review early feedback and execute the rollback plan if a release blocker appears.","2","1","","","","","","",""
"task","[P12-03] Prepare a public project landing page and README","After: P12-02. Done when: Explain the product, supported games/features, screenshots, live URL, setup boundaries and contribution/support process. Keep credentials, internal NAS details and private-user data out of examples.","3","1","","","","","","",""
"task","[P12-04] Create a portfolio case study","After: P12-03. Done when: Describe Angular/TypeScript UI, shared-data versus personal-progress design, Auth0 authorization, CI/browser tests, parser scheduling, Docker/NAS and managed-cloud delivery. Include architecture, tradeoffs and measured results with redacted screenshots.","3","1","","","","","","",""
"task","[P12-05] Add accurate resume and profile entries","After: P12-04. Done when: Summarize your own engineering and product decisions, describe AI-assisted development candidly and link the live demo/repository where appropriate. Use only verified user, coverage, performance or reliability metrics; do not invent scale.","3","1","","","","","","",""
"task","[P12-06] Prepare promotion materials and a safe demo","After: P12-05. Done when: Create a short walkthrough and guest/demo path that cannot alter another user's data. Verify screenshot/media permissions, label beta limits and choose relevant communities whose promotion rules permit the post.","4","1","","","","","","",""
"task","[P12-07] Publish announcements and collect results","After: P12-06. Done when: After reviewing the final text yourself, share through selected personal/professional/community channels. Track useful feedback, engagement and conversion without invasive analytics; do not post automatically as part of a code deployment.","4","1","","","","","","",""
"task","[P12-08] Review the first month and prioritize improvements","After: P12-07. Done when: Compare support issues, parser freshness, cost, reliability and real usage against launch targets. Update the roadmap, recurring maintenance tasks and portfolio evidence; remove unused infrastructure.","3","1","","","","","","",""

```

<a id="reference-docs-environment-md"></a>
### Reference: docs/environment.md

Imported 2026-11-29. Stored reference SHA-256: `00bf1dce5c20ef5651623c71bc914ea24954ff0fde8c420b3d62f300f7bfaff5`.

<a id="reference-docs-environment-md--environment-configuration"></a>
### Environment configuration

Copy the root `.env.example` to `.env` and run application/parser commands from the repository root. `.env` is ignored by Git; `.env.example` contains safe examples and is committed. Keep real database credentials and editor account IDs in your local configuration or deployment secret store.

The middleware, development launcher, database helper and Angular development proxy load the root `.env` through `dotenv`. The parser loads it when initializing its database service. Existing process environment variables take precedence: editing `.env` will not replace a value already exported by your terminal, container or scheduler. Restart the affected processes after changing configuration.

<a id="reference-docs-environment-md--database"></a>
#### Database

| Field | Required | Purpose |
| --- | --- | --- |
| `DB_CONN_STRING` | Yes | MongoDB connection URI shared by the API and parsers. Use a local, NAS or hosted MongoDB URI as appropriate. |
| `DB_NAME` | Yes | Database containing the shared catalog and application collections. |
| `DB_COLLECTION` | Yes | Shared game catalog collection. It does not rename every collection: account progress and schema backups use separate collections. |

The middleware and complete application launcher reject missing database settings. The database helper has a localhost URI fallback, but that does not make these fields optional for the application. The parser uses the same database target, so verify it before running a parser or migration.

For authenticated MongoDB connections, specify the correct `authSource` for the database where the user was created. Percent-encode reserved characters in the username/password portions of the URI; do not encode the entire URI. Quote values containing `#` in `.env` so dotenv does not interpret the remainder as a comment. Do not paste connection strings containing credentials into logs, screenshots or bug reports.

<a id="reference-docs-environment-md--application-and-authentication"></a>
#### Application and authentication

| Field | Default | Purpose |
| --- | --- | --- |
| `MIDDLEWARE_PORT` | `3001` | API listening port, also used by the complete application launcher and Angular development proxy. Must be an integer from 1 to 65535. |
| `UI_PORT` | `4200` | Angular port when using `npm start` / `npm run ui:start`. Also supplies the default `APP_ORIGIN` port when that field is absent. `npm run ui:only` runs Angular directly; pass `-- --port=...` to change its port. |
| `APP_ORIGIN` | `http://localhost:<UI_PORT>` | Browser application origin used by middleware origin checks and authentication configuration. Use only scheme, hostname and optional port, without a page path, query or fragment. |
| `AUTH0_EDITOR_SUBJECTS` | Empty | Comma-separated exact Auth0 user subject IDs permitted to edit shared data. An empty allowlist grants no editor access. These are user IDs, not email addresses. |
| `NODE_ENV` | Unset | Setting `production` enables production origin validation. |

The current middleware requires HTTPS for `APP_ORIGIN`, except HTTP on `localhost` or `127.0.0.1` outside production. An HTTP NAS LAN address is therefore not accepted by the current validation. `APP_ORIGIN` does not configure the server listening address, create TLS certificates, or change the Angular port. Keep the Auth0 application's allowed callback URLs, logout URLs and web origins consistent with the actual browser address; see [authentication setup](03-go-live.md#reference-projects-middleware-readme-md--authentication-and-account-progress).

Auth0's public domain, client ID and API audience are defined in [`auth0-config.constants.ts`](../../projects/lib/constants/auth0-config.constants.ts), shared by frontend and middleware. The Angular application does not read these values from `.env`; rebuild it after changing that constant. No Auth0 client secret belongs in the Angular application.

`OIDC_ISSUER`, `OIDC_CLIENT_ID` and `OIDC_CLIENT_SECRET` are obsolete and unused. `OIDC_EDITOR_SUBJECTS` remains a legacy compatibility fallback only when `AUTH0_EDITOR_SUBJECTS` is absent. Prefer the Auth0 field for all current installations; an explicitly empty Auth0 field also overrides the fallback.

<a id="reference-docs-environment-md--local-database-launcher"></a>
#### Local database launcher

`MONGOD_PATH` optionally selects the `mongod` executable for `npm run db:start` and the complete application launcher. If omitted, the helper uses the bundled Windows executable when available, otherwise `mongod` on PATH. An existing remote/NAS database must already be running; this setting does not start MongoDB on another machine.

<a id="reference-docs-environment-md--parser-automation"></a>
#### Parser automation

These optional overrides must be exported in the **shell, container or scheduler environment**. The current parser reads them before its database service loads `.env`, including during dry runs.

| Field | Default | Purpose |
| --- | --- | --- |
| `PARSER_HEADLESS` | `true` | Accepts exactly `true` or `false`. CLI `--headed` / `--headless` overrides the default. A headed browser needs a graphical session. |
| `PARSER_BROWSER_EXECUTABLE` | Browser selected by the CLI | Explicit browser executable path; otherwise the Chrome option uses Puppeteer's executable. |
| `PARSER_LOCK_PATH` | `projects/data-parser/.weekly-sync.lock` | Lock file preventing overlapping parser jobs. Keep its parent directory writable and use the same path for jobs that must not overlap. |

Use `npm run parser:preview` for a dry run, or `npm run parser:weekly` for the two-month update. A scheduler must set its working directory to the repository root and use the intended database settings. See [data parsers](02-data-parser-expansion.md#reference-docs-data-parsers-md) for CLI options and lock recovery.

<a id="reference-docs-environment-md--browser-integration-tests"></a>
#### Browser integration tests

`E2E_MONGODB_URI` is a test-only process environment override, defaulting to `mongodb://127.0.0.1:27017`. The browser integration harness does not read the normal `.env`; it creates a disposable database and supplies isolated application configuration. Use a test MongoDB instance. See [browser integration](03-go-live.md#reference-docs-browser-integration-md).

<a id="reference-docs-environment-md--troubleshooting"></a>
#### Troubleshooting

- **Changes have no effect:** restart the relevant process and check whether its shell/container already defines the same variable. Check the working directory too.
- **Database authentication fails:** verify the target, user credentials, URI encoding and `authSource` without exposing the password.
- **Signed in but cannot edit:** verify the exact subject ID in `AUTH0_EDITOR_SUBJECTS`, then restart middleware. Signing in alone does not grant editor access.
- **Origin rejected:** ensure `APP_ORIGIN` matches the browser address and satisfies the HTTPS/localhost rules above.
- **Parser browser override ignored:** export it before launching the parser rather than relying on `.env`.


<a id="reference-projects-middleware-readme-md"></a>
### Reference: projects/middleware/README.md

Imported 2026-11-29. Stored reference SHA-256: `071a7fe758c250ab12ffed1525c3e75c6e7645602dd63fbe49cd9e94c96fb616`.

<a id="reference-projects-middleware-readme-md--middleware"></a>
### Middleware

This local-development Node/TypeScript API uses the installed MongoDB driver and Node HTTP
server. No additional framework dependency is required. `npm start` launches the full stack;
`npm run middleware:start` launches just this service. MongoDB settings come from the same
root `.env` keys as `projects/data-parser/src/services/data-service.ts`.

The development launcher watches middleware and its imported shared TypeScript files, so
schema changes restart the API along with Angular's UI updates. After changing the launcher
itself, restart `npm start` once. This prevents a new UI from sending entry types to an older
API process that does not recognize them.

The service listens on loopback at `127.0.0.1:3001` by default. Angular proxies `/api/**`
through `projects/guides-app/proxy.conf.cjs`. Set `UI_PORT` and `MIDDLEWARE_PORT` in `.env`
to change ports. Configure Auth0 below to enable account sync and editor access.

<a id="reference-projects-middleware-readme-md--document-layout"></a>
#### Document layout

The configured collection has a unique index on string `name` fields. Startup refuses
duplicate game names instead of guessing which document to update. It does not merge or
delete pre-existing duplicates. UI IDs map to the parser's canonical game names.

```text
{
  _id: ObjectId(...),
  name: "Genshin Impact",
  gameId: "genshin",
  gameConfiguration: { name: "Genshin Impact", genres: ["RPG"], visibility: "public", revision: 0, ... },
  version: { title: "3.8.0 Example", releaseDate: "2024-06-01", url: "https://example.com" },
  content: {
  achievements: [{
    _id: "stable-category-id", title: "Category title", order: 1,
    icon: "", reward: "", rewardIcon: "", description: "", url: "",
    achievements: [{
      _id: "stable-achievement-id", title: "Achievement title", order: 1,
      icon: "", reward: "", rewardIcon: "", description: "", requirements: "", url: ""
    }]
  }],
  characters: [], events: [], inventory: [], plans: [], story: [], teams: [],
  },
  _schemaVersion: 3,
  _revision: 4
}
```

Story guides use a horizontal, editable main-section menu per game.

Story guides open in standard mode, with navigation and completion checkboxes available.
The **Edit mode** switch reveals section/subsection creation, ordering, editing and deletion,
including template editors. It resets to standard mode on reload or when switching games;
changing modes does not write shared definitions or player progress.

Sections and subsections are global shared game content: titles, icons, ordering, topics,
guide content, and additions/removals apply to everyone using this database. Only story
completion is player-specific: guests use browser localStorage, and signed-in accounts use
a separate MongoDB collection. Account progress loads on sign-in/reload and saves on changes;
concurrent stale writes are rejected with 409. Other sessions see changes when they reload.

Each element of `story` has the following shape (MongoDB definitions contain no player completion state):

```text
{
  category: {
    _id: "stable-section-id",
    title: "Mondstadt / Version 1.0",
    order: 1,
    icon: "",
    content: {
      subsections: [ /* story definitions, with stable IDs and a topic in category */ ]
    }
  }
}
```

The API exposes main sections as `story-category` entries and subsections as `story` entries
linked by `storySection`. Topic IDs match the CSS palette: `patch-overview`, `main-story`,
`side-stories`, `world-quests`, `events`, `lore`, and `character-information`.
Subsections currently support a title, topic, guide notes, integer order and local completion;
topic-specific content templates can extend `content` later. Existing extra content fields
are preserved when section titles, icons or ordering change.

The `patch-overview` topic now has a structured `patchOverview` definition on its subsection:
`imageUrl`, `imageAlt`, `sourceName`, `sourceUrl`, and ordered `rows`. Optional `patchVersion`,
`patchTitle`, `releaseDate`, and `summary` populate the banner and patch information strip.
Users create, rename, reorder, and remove `groups` (`id`, `title`); no game-specific group
names are predefined. Rows reference their group using `groupId`. Removing a group keeps
its rows in the ungrouped Overview area. Legacy `contentType` values are retained and
converted to editable groups when an existing overview is edited.

The displayed columns are Completed, Content, Patch, and Notes (five physical columns).
Content can use a separate HTTP(S) `contentUrl`; Patch values are centered. Each row retains
its stable `id`, `content`, `patch`, `notes`, and optional `notesRight`. Omitting `notesRight`
merges Notes across two columns; providing it renders two separate cells. Content Type is
no longer displayed as a column. The left guide navigator links to each subsection and its
patch groups, and moves above the guide on narrow screens.
The banner uses a responsive 3:1 aspect ratio (recommended source size: 1200 × 400).
Row completion is held in the player's `storyRowCompletion` map inside `gg-player-v1`,
keyed by stable row ID. It is excluded from API writes and MongoDB, and included in browser
backups. Reordering rows preserves completion. A Patch Overview counts as complete when
all of its content rows are complete.

Legacy flat story records are migrated into a `General` section at middleware startup.
Old browser backups receive the same grouping on import, preserving IDs and completion.
Deleting a main section requires confirmation and removes its nested subsections; editing
a subsection can move it to another section in the same game.

Achievement categories contain their achievements directly. IDs remain stable across
migration, edits and moves, preserving local completion keys. Orders are stored as integers. Existing string orders are converted automatically at startup. Icons accept symbols or
URLs. Legacy nonempty notes are retained as an optional `notes` field.

The content arrays retain their existing record fields. Parser event records and manually authored
events share `events`; manual entries have `id` and `kind`, parser entries use their existing
`title`, dates, URL and event type. Parser records remain read-only in the UI adapter.
Unknown legacy root fields are preserved. The two internal metadata fields support schema
migration and optimistic concurrency. Version information remains owned by the parser.

Startup automatically migrates all existing documents, including parser-only games, and
removes the old `catalog` envelope. Before changing a document it saves the original, with
its original MongoDB `_id`, to `<DB_COLLECTION>_schema_v1_backup` in the same database.
The subsequent schema-v3 migration backs up the pre-v3 document in the same collection under
`migration: "game-configuration-v3"` and `originalId`, with the document stored in `original`.
It moves arrays under `content` and replaces `_gameOverview` with `gameConfiguration`.
Repeated startup skips completed schema-v3 conversions and does not overwrite backups. A concurrent
change aborts migration; restart to retry. Keep backups until you have verified your data.
To migrate without starting the UI, with MongoDB running, use `npm run middleware:migrate`.

The HTTP API continues to use flat entries for compatibility with existing browser backups.
The repository maps them to nested documents, and validates same-game references.
`completed`, `quantity`, and `target` remain in the browser's `gg-player-v1` state map;
parser writes strip these fields too. Migration removes old parser completion defaults.

Game saves atomically update content arrays using `_revision` in the update filter. Parser
appends and cleanup also increment this revision and use atomic array operations so neither
writer overwrites another writer's changes. No replica set is required. Imports across games
are sequential, not a cross-game transaction. Requests are capped at 8 MiB and resulting
game documents at 15 MiB, below MongoDB's 16 MiB document limit.

<a id="reference-projects-middleware-readme-md--api"></a>
#### API

| Method | Path                     | Result                                                             |
| ------ | ------------------------ | ------------------------------------------------------------------ |
| GET    | `/api/health`            | Service identity and database ping                                 |
| GET    | `/api/games`             | All game catalogs and revisions                                    |
| GET    | `/api/games/:id`         | One catalog and revision                                           |
| GET    | `/api/games/:id/parsed`  | Game document excluding MongoDB ID and internal metadata       |
| PUT    | `/api/games/:id/catalog` | Validate and save `{ revision, entries }`; return the new revision |
| GET    | `/api/games/:id/images` | List this game's uploaded images |
| POST   | `/api/games/:id/images?name=filename.png` | Upload raw image bytes with their image Content-Type |
| GET    | `/api/games/:id/images/:filename` | Serve an uploaded image |

Patch Overview's header and version background image pickers share a per-game library.
Uploads are stored in `projects/guides-app/src/assets/<game-name>/<image>` using lowercase,
hyphenated game names (for example `genshin-impact` and `arknights-endfield`). Filenames
include a unique suffix to avoid overwriting existing images. PNG, JPEG, WebP and GIF
are supported, with a 10 MiB limit and signature validation. The middleware serves these
files immediately, without an Angular rebuild; keep the API available to display them.
Only image references are saved in MongoDB. Back up the assets directory alongside the
database: browser JSON backups do not embed uploaded files. Uploads remain in the game
library even when an editing dialog is cancelled.

The image picker opens a separate library dialog with search, image-type filters, and
explicit selection confirmation. Banner position is stored with the story template.
"Save Details to Library" writes a JSON sidecar beside an uploaded image, containing its
friendly title, category, search tags, dimensions, description, and attribution. These details
are reused when selecting that image elsewhere. Include sidecars when backing up assets.
Use `PUT /api/games/:id/images/:filename` with a JSON details object to update them.

Game IDs: `genshin`, `hsr`, `wuwa`, `zzz`, `endfield`.
Invalid schemas/references return 400; unknown games 404; stale revisions 409;
oversized payloads 413; non-JSON writes 415; unavailable database 503.
Browser origins are restricted to the configured localhost frontend addresses.

The startup coordinator waits for MongoDB and API health before starting Angular,
reuses an existing database, and shuts down only processes it started. MongoDB logs go
to `projects/database/db/application-mongod.log`. Existing parser commands remain separate.

Use `npm run middleware:test`, `npm run middleware:check`, and `npm run ui:e2e` to validate.


<a id="reference-projects-middleware-readme-md--authentication-and-account-progress"></a>
#### Authentication and account progress

The client-rendered Angular app uses the official `@auth0/auth0-angular` SDK for Universal
Login, sign-up, callback handling, silent token acquisition and logout. Auth0 access tokens
stay in the SDK's memory cache and are attached only to same-origin `/api/` requests.
The middleware uses Auth0's `express-oauth2-jwt-bearer` validator through an adapter for
its existing Node HTTP server. Tokens must have a valid RS256 signature, the configured
issuer and API audience, an unexpired lifetime, and this SPA's authorized client ID.
ID tokens are not accepted as API access tokens. The default app no longer uses the
older server-side `/api/auth/login` and `/api/auth/callback` routes or cookie sessions.

<a id="reference-projects-middleware-readme-md--auth0-dashboard-setup"></a>
##### Auth0 dashboard setup

1. Open **Applications > Applications**, select the app with client ID
   `eKDUQTPL8t5blNeq3rpK3rO88Bl5xUsx` in tenant `dev-pliiugqmxtabpg15.us.auth0.com`.
2. Change Application Type to **Single Page Application**, and set Token Endpoint
   Authentication Method to **None**. A client secret is not used by this SPA.
3. Set the following development URLs:

   | Auth0 setting | Value |
   | --- | --- |
   | Allowed Callback URLs | `http://localhost:4200/` |
   | Allowed Logout URLs | `http://localhost:4200/` |
   | Allowed Web Origins | `http://localhost:4200` |

4. Under **Applications > APIs**, create an API named **Game Guides** with Identifier
   **`https://game-guides/api`** and signing algorithm **RS256**. This identifier is a
   token audience; it does not need to be a reachable website. Configure user access for
   the SPA if your tenant requires explicit API client grants.
5. Public domain, client ID and API audience settings live together in
   `projects/lib/constants/auth0-config.constants.ts`, imported by Angular and middleware. If using an
   existing API, put its exact Identifier in `audience` there. Do not use the SPA client ID
   or the Auth0 Management API as this app's audience.
6. Set `APP_ORIGIN=http://localhost:4200` in root `.env`. Set `AUTH0_EDITOR_SUBJECTS` to
   comma-separated exact Auth0 user IDs (for example `auth0|...`) for trusted editors.
   Empty means no accounts can edit shared catalogs or images. The previous
   `OIDC_EDITOR_SUBJECTS` key remains a fallback for existing installations.
7. Restart `npm start` and consistently open `http://localhost:4200`. The coordinator
   checks port availability before launching Angular with its explicit port; it fails if
   the configured port is busy. Do not accept an alternative port without updating Auth0.
8. Open the avatar menu, choose **Sign up** or **Sign in to sync progress**, and verify
   your profile name appears after returning from Universal Login. Editor controls appear
   only for allowlisted accounts. Import browser progress through its explicit confirmation.

Application Type, allowed URLs, API creation, connections and user permissions must be
saved in the Auth0 dashboard. Local code changes do not update the tenant configuration.
The Auth0 MCP connection was not available in this session to apply those settings.

<a id="reference-projects-middleware-readme-md--account-data-and-authorization"></a>
##### Account data and authorization

- `<DB_COLLECTION>_player_progress` stores each account's validated progress and revision.
  Identity is derived from the verified issuer plus subject, preserving the same account
  key used by the previous implementation when the issuer value is identical.
- `GET /api/auth/session` returns the verified account and server-derived editor permission;
  requests without a bearer token return an anonymous account. Responses are not cached.
- `GET /api/me/progress` and `PATCH /api/me/progress` require a validated bearer token.
  Progress updates are deltas with revision checks; one account cannot select another
  account's data through client-supplied IDs.
- Catalog and image mutations additionally require an allowlisted editor subject and the
  exact `APP_ORIGIN` request origin. Public game definitions and images remain readable.
- Guest completion remains local. Signing in does not automatically import it. Account
  progress is not written into the guest localStorage key.
- Logout uses the Auth0 SDK to clear its local state and return through Auth0 logout to
  the configured origin. Previously issued API tokens remain valid until their expiry;
  logout does not revoke JWTs held elsewhere. Keep API token lifetimes appropriate.
- Existing legacy session collections are not deleted. They are unused by the default
  Auth0 API integration; the previous auth module remains only for compatibility tests.

<a id="reference-projects-middleware-readme-md--deployment-and-validation"></a>
##### Deployment and validation

If Auth0's `/oauth/token` endpoint returns `invalid_grant` with "Unknown or invalid
refresh token", reload the application and use **Sign in again**. The app clears only
the Auth0 SDK session and stops retrying the invalid token; guest progress, preferences
and server-side account progress are retained. Normal network failures and API editor
permission denials do not trigger this reset. Auth0 recommends treating this refresh
token as permanently invalid and obtaining a new login, rather than retrying it:
[Auth0 refresh-token troubleshooting](https://support.auth0.com/center/s/article/troubleshoot-refresh-token-unknown-or-invalid-before-expiry-403-unknown-or-invalid-refresh-token).

Serve Angular and `/api` from the same HTTPS origin. Set `NODE_ENV=production` and
`APP_ORIGIN` to the real browser origin. Add its callback, logout and web-origin URLs to
Auth0. This app does not enable Angular SSR. Authentication is initialized on the browser.
Never put a client secret or Management API token in Angular or the public configuration.
Keep Authorization headers and callback codes out of logs.

Run `npm run middleware:check`, `npm run middleware:test`, `npm run ui:test -- --watch=false`
and `npm run ui:build`. `npm run test:security` includes both legacy regression coverage and
Auth0 token validation tests. They check signatures, issuer/audience, expiry, authorized
client IDs, editor allowlists and origin checks without a live Auth0 tenant. A real login,
logout and API sync smoke test still requires the dashboard settings above and a browser.

References:
- https://github.com/auth0/auth0-angular
- https://auth0.com/docs/quickstart/backend/nodejs


<a id="reference-projects-middleware-readme-md--middleware-architecture"></a>
#### Middleware architecture

The backend remains one Node HTTP application with one MongoDB client/pool per process. No new framework or public endpoints were introduced. The Angular API contract and persisted MongoDB documents are unchanged.

```text
src/
  app/                    Startup, HTTP server factory, ordered route dispatch, API dependency ports
  config/                 Environment loading and allowed-origin checks
  core/
    auth/                 Security contract, fail-closed default, legacy regression implementation
      providers/          Auth0 bearer-token validation
    database/             MongoClient construction shared by runtime and migration entry points
    errors/               ApiError and uniform HTTP error handling
    http/                 Bounded JSON reading, JSON responses, per-server rate limits
  modules/
    auth/                 Provider-backed auth route dispatch
    health/               Health route and database ping
    games/                Catalog routes, controller, validation service, MongoDB repository
    progress/             Account progress routes, controller, orchestration, MongoDB repository
    images/               Image routes, controller, validation service/schema, filesystem repository
    characters/           Character progress validation
    inventory/            Inventory quantity validation
    teams/                Team ownership and capacity checks
    farming/              Existing shared farming regression tests
    documents/            Game document conversion and migrations
      stories/            Story conversion and completion-history validation
      main-quests/        Main/character quest document conversion
  tests/
    integration/          Auth, games, and image HTTP integration suites
    helpers/              Explicit test-only editor fixture
scripts/
  start.mjs               Development stack launcher
  database.mjs            Local database lifecycle helper
  stack-smoke.mjs         E2E type-check/build/runner launcher
  test.mjs                Cross-platform recursive middleware test discovery
  migrate.ts              Existing schema migration command
  migrations/             Existing backed-up quest migration command
e2e/                      Disposable database, signed-token and browser integration harness
```

`app/server.ts` applies response headers, rate limiting, and allowed-origin validation before routing. `app/routes.ts` preserves the original route order: provider auth handling, account progress, images, health, games. Route modules own method checks and authorization; controllers parse requests and return responses; services validate and coordinate work; repositories own MongoDB or filesystem persistence. Progress validation still applies to one complete request and commits through one existing account-progress revision check.

Auth0 uses `core/auth/auth.types.ts` for the application security contract and `core/auth/providers/auth0.provider.ts` for the provider. The legacy session/OIDC implementation is retained for its existing regression coverage; production startup continues to instantiate Auth0 only. Test fixtures and signing keys are not production authentication options.

`GameRepository` owns shared game documents and their schema backups, so it lives under Games rather than a generic database folder. `ProgressRepository` retains the existing account collection, revision handling and account keys. The image repository preserves the original `projects/guides-app/src/assets/<game>/` files, metadata sidecars, MIME handling, public URLs and upload limits. No live data migration or file move is required for this code reorganization.

Cross-application declarations remain in `projects/lib`; reusable game algorithms remain in `projects/common`. No duplicate backend shared-model layer or empty repositories were added for domains stored inside catalog/progress documents. `app/app.types.ts` contains the backend-only dependency ports used by routes and services.

<a id="reference-projects-middleware-readme-md--commands-and-tests"></a>
##### Commands and tests

Key source moves:

| Previous location | Current location |
| --- | --- |
| `src/main.ts`, `src/server.ts` | `src/app/app.ts`, `src/app/server.ts`; domain dispatch is in `src/app/routes.ts` |
| `src/config.ts` | `src/config/environment.ts` |
| `src/auth.ts`, `src/auth0.ts` | `src/core/auth/` contract/service/default and `providers/auth0.provider.ts` |
| `src/repository.ts` | `src/modules/games/games.repository.ts`; `ApiError` is in `src/core/errors/` |
| `src/progress.ts` | `src/modules/progress/progress.repository.ts`; orchestration is in `progress.service.ts` |
| `src/game-images.ts` | `src/modules/images/` routes, controller, service, schema, and filesystem repository |
| `src/game-document.ts`, story/quest helpers | `src/modules/documents/` and its story/main-quest folders |
| Root launchers and executable migrations | `scripts/` and `scripts/migrations/` |
| Flat HTTP tests and `src/test-support.ts` | `src/tests/integration/` and `src/tests/helpers/` |

Existing npm task names are preserved. Operational source paths moved, so prefer the npm commands over obsolete `src/main.ts`/`src/migrate.ts` paths.

- `npm run middleware:start` runs the new application bootstrap with watch mode.
- `npm start` and `npm run db:start` run the moved operational launchers.
- `npm run middleware:migrate` and `npm run middleware:main-quests -- <arguments>` retain their previous behavior. Backup/apply migrations were not run as part of this refactor.
- `npm run middleware:check` includes runtime code and TypeScript operational scripts.
- `npm run middleware:test` discovers every nested `src/**/*.test.ts` cross-platform. Unit/domain tests stay beside their code; HTTP suites and explicit fixtures live under `src/tests`.
- `npm run test:security` selects the same Auth0 and legacy security regression suites through the shared runner.
- `npm test`, `npm run ui:build`, and `npm run ui:e2e` remain the full project checks. E2E additionally exercises the real application entry against its disposable database.

<a id="reference-projects-middleware-readme-md--deferred-work"></a>
##### Deferred work

Existing lint/formatting debt is not silently disabled. The legacy session implementation can be retired in a separate decision once its compatibility/regression requirements are reviewed. Farming still uses canonical shared calculations and has no independent API or persistence; separate farming, inventory and character endpoints/collections are future features, not part of this refactor. Hosted Auth0 login and production deployment continue to require their separate integration setup.

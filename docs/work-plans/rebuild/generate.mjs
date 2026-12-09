import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { phases, proposedFiles } from './definition.mjs';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const directory = 'docs/work-plans/rebuild';
const master = 'docs/work-plans/05-application-rebuild.md';
const outputs = [master, `${directory}/source-files.md`, `${directory}/all-files.csv`, `${directory}/progress.json`, `${directory}/snapshot.json`];
const dateToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const quote = value => `"${String(value).replaceAll('"', '""')}"`;
const read = path => existsSync(path) ? readFileSync(path, 'utf8') : '';
const json = value => JSON.stringify(value, null, 2) + '\n';
const fileLink = path => `[${path.replaceAll('|', '\\|')}](${encodeURI('../../../' + path).replaceAll('#', '%23').replaceAll('(', '%28').replaceAll(')', '%29')})`;

/** Read filenames only, including hidden/ignored files. Never follow links outside the repository. */
export function census(base) {
    const paths = [];
    function walk(current) {
        for (const entry of readdirSync(current, { withFileTypes: true })) {
            if (entry.name === 'node_modules' && entry.isDirectory()) { continue; }
            const absolute = join(current, entry.name);
            if (entry.isDirectory() && !entry.isSymbolicLink()) { walk(absolute); }
            else { paths.push({ path: relative(base, absolute).replaceAll('\\', '/'), symlink: entry.isSymbolicLink() }); }
        }
    }
    walk(base);
    return paths.sort((a, b) => a.path.localeCompare(b.path));
}

/** Phase scopes are applied in dependency order; the first matching domain owns the reference. */
export function classifyFile(file, definitions = phases) {
    const path = file.path;
    if (file.symlink) { return { phase: 'OPS', lifecycle: 'symlink', action: 'Inspect reference; do not follow or rewrite external targets.' }; }
    if (path === '.git' || path.startsWith('.git/')) { return { phase: 'OPS', lifecycle: 'git-metadata', action: 'Preserve through normal Git operations; never rewrite as application source.' }; }
    if (path === '.env' || /^\.env\.(?!example$|sample$)/.test(path)) { return { phase: 'OPS', lifecycle: 'local-secret', action: 'Document variable names from examples; never export values.' }; }
    if (/^(tmp|dist|coverage|\.angular|out-tsc|bazel-out)\//.test(path)) { return { phase: 'OPS', lifecycle: 'runtime-output', action: 'Review capture/report/cache retention; not a code rebuild target.' }; }
    if (/^(backups|projects\/database)\//.test(path)) { return { phase: 'OPS', lifecycle: 'recovery-or-database', action: 'Protect recovery data; validate restore/retention before retiring local tools.' }; }
    if (/projects\/guides-app\/(src\/assets|public)\//.test(path)) { return { phase: 'OPS', lifecycle: 'asset', action: 'Retain artwork/metadata; validate references and provenance. Do not recreate blindly.' }; }
    const owner = definitions.find(phase => phase.scopes.some(scope => path.startsWith(scope)))?.id
        ?? (path.startsWith('projects/') ? 'FND' : path.startsWith('docs/') ? 'CUT' : 'OPS');
    const data = /\.(json|csv|html\.fixture|xml|ya?ml)$/i.test(path);
    return { phase: owner, lifecycle: data ? 'configuration-or-reference' : 'maintained', action: data ? 'Review contract, configuration and consumers; preserve source/reference evidence.' : 'Review and rebuild/reuse/replace; record replacement and evidence before retirement.' };
}

/** Preserve manual completion and evidence separately from generated checklist text. */
export function readEdits(text) {
    const edits = {};
    for (const match of text.matchAll(/^- \[([ xX])\] \*\*\[([\w-]+)\]/gm)) {
        const id = match[2], start = `<!-- notes:${id} -->`, end = `<!-- /notes:${id} -->`;
        if (edits[id]) { throw new Error(`Duplicate rebuild task ${id}.`); }
        const a = text.indexOf(start), b = text.indexOf(end, a + start.length);
        if (a < 0 || b < 0) { throw new Error(`Missing evidence markers for ${id}; restore them before regenerating.`); }
        const notes = text.slice(a + start.length, b).trim();
        edits[id] = { completed: match[1].toLowerCase() === 'x', notes: notes === '_Add evidence or decisions here._' ? '' : notes };
    }
    return edits;
}

export function validateDefinitions(definitions) {
    const phaseIds = new Set(), taskIds = new Set();
    for (const phase of definitions) {
        if (phaseIds.has(phase.id) || phase.after.some(id => !phaseIds.has(id))) { throw new Error(`Invalid phase ordering: ${phase.id}.`); }
        phaseIds.add(phase.id);
        for (const task of phase.tasks) {
            if (taskIds.has(task.id) || !task.title || !task.actions.length || !task.done) { throw new Error(`Invalid task: ${task.id}.`); }
            taskIds.add(task.id);
        }
    }
}

export function generate({ base = root, check = false, date = dateToday(), definitions = phases } = {}) {
    validateDefinitions(definitions);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { throw new Error('Use --date YYYY-MM-DD.'); }
    const current = read(join(base, master));
    const ledgerText = read(join(base, directory, 'progress.json'));
    const progress = { ...(ledgerText ? JSON.parse(ledgerText) : {}), ...readEdits(current) };
    // Register generated paths before taking a census, so the first generation includes itself.
    if (!check) {
        mkdirSync(join(base, directory), { recursive: true });
        for (const path of outputs) { if (!existsSync(join(base, path))) { writeFileSync(join(base, path), ''); } }
    }
    const files = census(base).map(file => ({ ...file, ...classifyFile(file, definitions) }));
    const tasks = definitions.flatMap(phase => phase.tasks);
    for (const task of tasks) { progress[task.id] ??= { completed: false, notes: '' }; }
    const activeIds = new Set(tasks.map(task => task.id));
    let branch = 'unavailable', sha = 'unavailable';
    try {
        branch = execFileSync('git', ['branch', '--show-current'], { cwd: base, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
        sha = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: base, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch { /* Fixture repositories may not have Git metadata. */ }
    const counts = Object.fromEntries([...new Set(files.map(file => file.lifecycle))].sort().map(kind => [kind, files.filter(file => file.lifecycle === kind).length]));
    const summary = ['# Application rebuild — Story first', '', `Working baseline: ${date} (America/New_York). Checkout: \`${branch}\` at \`${sha.slice(0, 12)}\`.`, '',
        `Tasks: **${tasks.length}**; completed: **${tasks.filter(task => progress[task.id].completed).length}**. Filename census: **${files.length}** existing files outside every node_modules directory.`, '',
        'This is a new implementation plan, not a request to delete the current application. Existing refactoring masters and their completed work remain intact. Rebuild completion must be demonstrated; previous refactoring checkmarks are not automatic rebuild sign-off.', '',
        '## How to execute', '',
        '- Start with ST0, STR and STE: deliver Story reading, editing and personal completion as the first complete vertical slice.',
        '- Build only the minimal game/auth/storage/UI foundation needed by Story first. Expand that infrastructure in FND after Story parity.',
        '- Keep existing IDs, content, images, source checkpoints and personal history. Use versioned migrations, backups, dry runs and tested rollback.',
        '- Use one temporary opt-in replacement path. Avoid maintaining two permanent applications or broad dual writes.',
        '- Keep work in small reviewable PRs. Re-run relevant gates as each slice lands; do not postpone build and security checks until OPS.',
        '- Treat the current checkout and local branch history as the accepted baseline. This plan does not authorize merges, branch resets, data deletion or deployment.',
        '- MongoDB on the NAS is the only already-deployed component. Application/parser deployment is still planned; no staging environment or internet exposure is assumed.', '',
        '## Target organization', '',
        '| Layer | Target responsibility |', '| --- | --- |',
        '| projects/lib/types/<domain>, enums, constants | Canonical declarations, DTOs and configuration contracts; no framework or application imports |',
        '| projects/common/<domain> | Pure validation, selectors, calculations, source-independent normalization and domain behavior |',
        '| projects/guides-app/src/app/features/<domain> | Readers, editors, routes and feature stores; remove gacha folder naming as each feature moves |',
        '| guides-app/core and shared | Authentication/API clients, shell, standard controls, themes and image selection |',
        '| middleware/modules/<domain> | HTTP validation, permissions, services and repositories; storage mapping stays outside UI contracts |',
        '| data-parser | Fetch/capture, extraction, normalization, comparison and import as distinct steps |', '',
        'Proposed paths are targets, not claims that these folders already exist. Preserve explicit module boundaries; do not replace feature contracts with one giant generic workspace record.', '',
        'Each phase names proposed replacement entry points below. Consolidate or adjust them during design review rather than creating empty scaffolding. Existing files and cross-domain consumers remain the reference for behavior.', '',
        '## File references and coverage', '',
        '- [Individual maintained files and assets](rebuild/source-files.md) lists exact paths, an owner phase and a disposition for each file.',
        '- [All existing file paths](rebuild/all-files.csv) also accounts for ignored captures, build output, backups, local secrets and Git metadata. Those paths are lifecycle references, not files to rewrite.',
        '- The census reads names only. It does not read secrets, databases, backup contents or Git object payloads. Symlinks are recorded without following external targets. Read failures abort generation.',
        '- An owner phase is a review obligation, not proof a file needs an edit. Shared consumers must be checked again when dependent contracts change.',
        '- New files are not yet in the census. Record their intended destination in task evidence and regenerate after adding them.', '',
        '| File class | Count |', '| --- | ---: |', ...Object.entries(counts).map(([kind, count]) => `| ${kind} | ${count} |`), '',
        '## Delivery order', '', '| Phase | Depends on | Tasks |', '| --- | --- | ---: |',
        ...definitions.map(phase => `| [${phase.id}: ${phase.title}](#phase-${phase.id.toLowerCase()}) | ${phase.after.join(', ') || 'Start here'} | ${phase.tasks.length} |`), '',
        '## Acceptance matrix', '',
        '- Story: every template, group/route policy, requirement, hash link, ordering operation and personal resume case.',
        '- Games: dynamic registrations, feature visibility, pins/favorites/visits and supported routes.',
        '- Events: current occurrences, daily/reset boundaries, stable balanced assignments and linked weekly completion.',
        '- Parsers: each configured source, offline replay, failure checkpoints, idempotency, reviewed exclusions and icon/source persistence.',
        '- Shared catalogs: achievements, collectibles, materials, equipment and characters retain IDs and authored overrides.',
        '- Personal state: ownership, quantities, goals, teams and completion never leak into shared definitions or another account.',
        '- UI: both themes, configured game colors, mobile/zoom, keyboard access, reduced motion and large catalogs.',
        '- Operations: clean checkout, emitted server/parser artifacts, container startup, CI checks, migration, backup restore and rollback.', '',
        '## Build and tooling priorities', '',
        'Current CI has lint/test/UI-build jobs, workflow validation, dependency review and a separate browser-integration workflow. Keep those protections. The root scripts type-check middleware/parser code but do not currently expose dedicated production build commands for both runtimes.', '',
        '- Early Story work: make its focused build/test loop reproducible and retain all existing gates.',
        '- FND: enforce domain imports, centralize API/error handling, and stop coupling browser feature stores through whole-workspace updates.',
        '- PAR: use deterministic captures/replay, structured run reports, source checkpoints and supported browser/container combinations.',
        '- OPS: add explicit middleware/parser build outputs and clean-image smoke tests; verify runtime aliases and copied dependencies.',
        '- OPS: integrate ../eslint-config-personal through a pinned distributable dependency; keep local boundary rules and Vitest/Node adapters.',
        '- OPS: prove hosted rules, required status names, review and auto-merge settings instead of assuming the YAML has configured them.',
        '- CUT: remove obsolete implementations and temporary compatibility only after migration and dormant-progress recovery are proven.', '',
        'External lint input files (outside the repository census):', '',
        ...['package.json', 'README.md', 'eslint/eslint-config-root.mjs', 'eslint/rules-root.mjs', 'eslint/eslint-config-angular.mjs', 'eslint/rules-angular.mjs', 'eslint/eslint-config-angular-template.mjs', 'eslint/rules-angular-template.mjs', 'eslint/eslint-config-jest.mjs', 'eslint/rules-jest.mjs'].map(path => `- [../eslint-config-personal/${path}](../../../eslint-config-personal/${path})`), '',
        '## Regeneration and evidence', '',
        '`node docs/work-plans/rebuild/generate.mjs`', '',
        '`node docs/work-plans/rebuild/generate.mjs --check`', '',
        '`node --test docs/work-plans/rebuild/generate.test.mjs`', '',
        '- Edit task definitions in [definition.mjs](rebuild/definition.mjs). Keep IDs stable and append new IDs.',
        '- Mark completion in this master with `- [x]`. Add evidence inside the matching notes markers.',
        '- Regeneration preserves completion, notes and retired task state in [progress.json](rebuild/progress.json). Removing a task does not erase its evidence.',
        '- Use `--date YYYY-MM-DD` to select the reporting date. Refresh after adding files or changing the checkout.',
        '- These files are a separate rebuild queue. They do not change the existing 250-task Todoist batch.', '',
    ];
    for (const phase of definitions) {
        summary.push(`<a id="phase-${phase.id.toLowerCase()}"></a>`, `## ${phase.id} — ${phase.title}`, '',
            `Dependencies: ${phase.after.join(', ') || 'none'}. [Exact existing files](rebuild/source-files.md#files-${phase.id.toLowerCase()}).`, '',
            `Exit gate: ${phase.gate}`, '');
        if (proposedFiles[phase.id]) {
            summary.push('Proposed replacement entry points (new or relocated):', '', ...proposedFiles[phase.id].map(path => `- \`${path}\``), '');
        }
        for (const task of phase.tasks) {
            const state = progress[task.id];
            summary.push(`- [${state.completed ? 'x' : ' '}] **[${task.id}] ${task.title}**`,
                ...task.actions.map(action => `  - ${action}`),
                `  - Done when: ${task.done}`, `  - File scope: [${phase.id} individual file list](rebuild/source-files.md#files-${phase.id.toLowerCase()}); record exact edits and new paths in evidence.`, '',
                `<!-- notes:${task.id} -->`, state.notes || '_Add evidence or decisions here._', `<!-- /notes:${task.id} -->`, '');
        }
    }
    const retired = Object.entries(progress).filter(([id]) => !activeIds.has(id));
    if (retired.length) { summary.push('## Retired task evidence', '', ...retired.map(([id, state]) => `- ${id}: ${state.completed ? 'completed' : 'unfinished'} — ${state.notes || 'No evidence recorded.'}`), ''); }
    summary.push('## Related working documents', '',
        '- [Application Refactoring](01-application-refactoring.md)', '- [Parser Expansion](02-data-parser-expansion.md)',
        '- [Go-Live and Maintenance](03-go-live.md)', '- [Feature Implementation](04-ai-feature-implementation.md)',
        '- [Data types tracker](data-types-tracker.md)', '- [Planning policy](planning-policy.md)', '');
    const source = ['# Rebuild — individual file references', '', `Snapshot: ${date}. Every maintained file and asset is listed below. For all protected/runtime paths, use [all-files.csv](all-files.csv).`, '',
        'Review checklists live in [the master](../05-application-rebuild.md). File ownership is provisional until task evidence records the replacement path, reuse decision or retirement reason.', ''];
    for (const phase of definitions) {
        source.push(`<a id="files-${phase.id.toLowerCase()}"></a>`, `## ${phase.id} — ${phase.title}`, '', '| Existing file | Disposition |', '| --- | --- |',
            ...files.filter(file => file.phase === phase.id && ['maintained', 'configuration-or-reference', 'asset'].includes(file.lifecycle)).map(file => `| ${fileLink(file.path)} | ${file.action} |`), '');
    }
    const csv = [['Path', 'Phase', 'Class', 'Disposition'], ...files.map(file => [file.path, file.phase, file.lifecycle, file.action])].map(row => row.map(quote).join(',')).join('\n') + '\n';
    const result = new Map([[master, summary.join('\n')], [`${directory}/source-files.md`, source.join('\n')], [`${directory}/all-files.csv`, csv],
        [`${directory}/progress.json`, json(progress)], [`${directory}/snapshot.json`, json({ date, branch, sha, files: files.length, counts, taskCount: tasks.length, phases: definitions.map(phase => ({ id: phase.id, tasks: phase.tasks.map(task => task.id), files: files.filter(file => file.phase === phase.id).length })) })]]);
    if (check) {
        const stale = [...result].filter(([path, value]) => read(join(base, path)) !== value).map(([path]) => path);
        if (stale.length) { throw new Error(`Rebuild plan is stale. Regenerate:\n${stale.join('\n')}`); }
    } else { for (const [path, value] of result) { mkdirSync(dirname(join(base, path)), { recursive: true }); writeFileSync(join(base, path), value); } }
    return { files: files.length, tasks: tasks.length, completed: tasks.filter(task => progress[task.id].completed).length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
    try {
        const index = process.argv.indexOf('--date');
        console.log(json(generate({ check: process.argv.includes('--check'), ...(index >= 0 ? { date: process.argv[index + 1] } : {}) })));
    } catch (error) { console.error(error.message); process.exitCode = 1; }
}

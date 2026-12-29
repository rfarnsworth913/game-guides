import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { documents, sections } from './catalog.mjs';
import { loadReferences, referenceTarget, renderMigrationMap, renderReferences } from './reference-material.mjs';
import { actionsFor, phaseFileLists, renderFileList } from './plan-details.mjs';
import { renderDataTypes } from './data-types.mjs';
import { fileReviews, reviewEdits, specialistPlan } from './file-reviews.mjs';
import { trackingSummary } from './tracking-summary.mjs';

export const outputDirectory = 'docs/work-plans';
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const hash = text => createHash('sha256').update(text).digest('hex');
const quote = value => `"${String(value ?? '').replaceAll('"', '""')}"`;
const csv = rows => rows.map(row => row.map(quote).join(',')).join('\r\n') + '\r\n';
const json = value => JSON.stringify(value, null, 2) + '\n';
const readJson = (path, fallback) => existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : fallback;

export function taskGraph(sourceSections = sections) {
    const tasks = sourceSections.flatMap(section => section.tasks.map((task, index) => ({
        ...task, section: section.key, document: section.document, rank: section.rank,
        phase: section.title, scopes: section.scopes,
        after: [...new Set([...section.after, ...(index ? [section.tasks[index - 1].id] : [])])],
    })));
    const ids = new Set(tasks.map(task => task.id));
    if (ids.size !== tasks.length) throw new Error('Duplicate task IDs.');
    for (const task of tasks) {
        if (!/^\w[\w-]+$/.test(task.id) || !task.title || !task.doneWhen || !task.scopes.length) throw new Error(`Incomplete task ${task.id}.`);
        for (const dependency of task.after) if (!ids.has(dependency)) throw new Error(`${task.id}: missing dependency ${dependency}.`);
    }
    const ordered = [], remaining = new Map(tasks.map(task => [task.id, task])), visited = new Set();
    while (remaining.size) {
        const next = [...remaining.values()].filter(task => task.after.every(id => visited.has(id)))
            .sort((a, b) => a.rank - b.rank || a.id.localeCompare(b.id))[0];
        if (!next) throw new Error('Task dependency cycle.');
        ordered.push(next); visited.add(next.id); remaining.delete(next.id);
    }
    return ordered;
}

/** Only checkbox state and marked notes are manual content; generation never guesses Todoist completion. */
export function masterEdits(text) {
    text=text.split('<!-- reference-material:start -->')[0];
    const edits = new Map();
    for (const match of text.matchAll(/^- \[([ xX])\] \*\*\[([\w-]+)\]/gm)) {
        const id = match[2];
        if (edits.has(id)) throw new Error(`Duplicate checklist ID ${id}.`);
        const marker = `<!-- notes:${id} -->`, end = `<!-- /notes:${id} -->`;
        const start = text.indexOf(marker), stop = text.indexOf(end, start + marker.length);
        if (start === -1 || stop === -1) throw new Error(`Missing notes markers for ${id}; restore them before regeneration.`);
        const notes = text.slice(start + marker.length, stop).trim();
        edits.set(id, { completed: match[1].toLowerCase() === 'x', notes: notes === '_Add evidence or decisions here._' ? '' : notes });
    }
    return edits;
}

function gitSnapshot(root) {
    try {
        return { sha: execFileSync('git', ['rev-parse', 'HEAD'], {cwd:root, encoding:'utf8', stdio:['ignore','pipe','ignore']}).trim(),
            branch: execFileSync('git', ['branch', '--show-current'], {cwd:root, encoding:'utf8', stdio:['ignore','pipe','ignore']}).trim(),
            refs: execFileSync('git',['for-each-ref','--format=%(refname:short)|%(objectname:short)|%(upstream:short)|%(upstream:track)','refs/heads','refs/remotes'],{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim().split('\n').filter(Boolean).map(line=>{const [name,sha,upstream,tracking]=line.trim().split('|');return {name,sha,upstream,tracking};}) };
    } catch { return { sha: 'unavailable', branch: 'unavailable', refs:[] }; }
}

/** Filename-only inventory. Never read .env, database contents, backups or Git object payloads. */
export function inventory(root) {
    const files = [], errors = [];
    function walk(directory) {
        let entries;
        try { entries = readdirSync(directory, {withFileTypes:true}); }
        catch (error) { errors.push(`${relative(root, directory)}: ${error.code}`); return; }
        for (const entry of entries) {
            if (entry.name === 'node_modules' && entry.isDirectory()) continue;
            const absolute = join(directory, entry.name), path = relative(root, absolute).replaceAll('\\','/');
            if (entry.isDirectory() && !entry.isSymbolicLink()) walk(absolute);
            else {
                try {
                    const stat = lstatSync(absolute);
                    files.push({path, bytes:stat.size, mtime:stat.mtimeMs, ...classify(path), symlink:entry.isSymbolicLink()});
                } catch(error) { errors.push(`${path}: ${error.code}`); }
            }
        }
    }
    walk(root);
    if (errors.length) throw new Error(`Inventory incomplete; no reports written.\n${errors.join('\n')}`);
    return files.sort((a,b)=>a.path.localeCompare(b.path));
}

export function classify(path) {
    const own = (owner, kind='maintained') => ({owner,kind});
    if (path.startsWith('docs/work-plans/')) return own('AR-OPS-003','planning-output');
    if (path === '.git' || path.startsWith('.git/')) return own('AR-OPS-007','vcs-metadata');
    if (/^(dist|coverage|tmp|\.angular)\//.test(path)) return own('AR-OPS-008','generated-or-cache');
    if (/^(projects\/database|backups)\//.test(path)) return own('AR-OPS-005','database-or-backup');
    if (path.startsWith('projects/guides-app/src/assets/')) return own('AR-OPS-006','asset-or-sidecar');
    if (/^\.env(?:\.|$)/.test(path)) return own('AR-OPS-004','environment-contract');
    if (path.startsWith('projects/data-parser/')) return own('AR-PAR-010');
    if (/projects\/lib\/types\/(games|version)\.type\.ts$/.test(path)) return own('AR-T01-010');
    if (path.startsWith('projects/lib/types/') || path.startsWith('projects/lib/enums/')) return own('AR-T02-010');
    if (path.startsWith('projects/lib/constants/')) return own('AR-T03-010');
    if (/projects\/common\/events\/|\/modules\/events\/|\/features\/games\/activities\/events\//.test(path)) return own('AR-EVT-010');
    if (/projects\/common\/quests\/|\/modules\/documents\/stories\//.test(path)) return own('AR-ST1-010');
    if (path.includes('/features/games/guides/story/')) return own('AR-ST2-010');
    if (/projects\/common\/workspace\/|\/modules\/(games|game-library)\/|\/features\/workspace\/game-library\/|\/game-configuration\/|\/game-navigation[^/]*\.ts$/.test(path)) return own('AR-GAM-010');
    if (path.startsWith('tooling/')) return own('AR-OPS-001');
    if (path.startsWith('docs/') || /^(README|THEME|CHANGLOG)\.md$/.test(path)) return own('AR-OPS-003');
    if (path.startsWith('.github/')) return own('AR-OPS-001');
    if (path.startsWith('projects/middleware/')) return own('AR-OTH-010');
    if (path.startsWith('projects/common/') || path.startsWith('projects/guides-app/src/app/')) return own('AR-OTH-010');
    if (/^(projects\/(lib|common|guides-app)\/|\.vscode\/)|\.(json|[cm]?js|[cm]?ts|[sy]?css)$|^\.(gitignore|dockerignore|editorconfig|node-version)$/.test(path)) return own('AR-OPS-002');
    return own('AR-OPS-009','unclassified-review');
}

function csvTask(task, queueNumber) {
    const master=documents.find(doc=>doc.id===task.document).file;
    const description = [`Queue: ${queueNumber}`,`Master: ${master}`,`Phase: ${task.phase}`,`After: ${task.after.join(', ') || 'Start here'}`,'Tasks:',...actionsFor(task).map(item=>'- '+item),`Individual files: ${master}#files-${task.section.toLowerCase()}`,`Machine-readable file list: file-modification-plan.json -> tasks -> ${task.id}`,'Record completion by stable ID in the master.'].join('\n');
    return ['task',`[${task.id}] ${task.title}`,description,task.priority,1,'','','','','','',''];
}

function renderTask(task, state, active) {
    const record = state.tasks[task.id];
    const scopeChanged = record.completed && record.completedDefinitionHash !== hash(json(task));
    return [
        `- [${record.completed ? 'x' : ' '}] **[${task.id}] ${task.title}**`,
        `  - After: ${task.after.join(', ') || 'Start here'}.`,
        `  - Priority: p${task.priority}.`,
        `  - Active queue: ${active.has(task.id) ? active.get(task.id) : 'not in current batch'}.`,
        '  - Tasks:', ...actionsFor(task).map(item=>`    - ${item}`),
        `  - Individual files: [${task.section} file list](#files-${task.section.toLowerCase()}).`,
        ...(record.completed ? [`  - Completion recorded: ${record.completedAt}. ${record.initialBaseline ? 'Existing source baseline only; no live deployment or full feature acceptance is implied.' : 'See evidence/decisions below.'}`] : []),
        ...(scopeChanged ? ['  - **Definition changed since completion.** Keep historical completion and add/reopen a follow-up after reviewing the new scope.'] : []),
        `  <!-- notes:${task.id} -->`,record.notes || '_Add evidence or decisions here._',`  <!-- /notes:${task.id} -->`,'',
    ].join('\n');
}

const sources = [
    ['Todoist CSV format and manual import','https://www.todoist.com/help/account-and-billing/security/import-or-export-a-project-as-a-csv-file-in-todoist-YC8YvN'],
    ['GitHub protected PR auto-merge','https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/automatically-merging-a-pull-request'],
    ['Playwright Docker/version and browser guidance','https://playwright.dev/docs/docker'],
    ['MongoDB backup/tool compatibility','https://www.mongodb.com/docs/database-tools/mongodump/'],
];

function renderMaster(doc, tasks, state, active, snapshot, files, date, references, fileLists) {
    const link = path => `[${path}](${referenceTarget(path,references)??'../../'+path})`;
    const owned = tasks.filter(task=>task.document===doc.id), complete = owned.filter(task=>state.tasks[task.id].completed).length;
    const lines = [`# ${doc.title}`, '', doc.purpose, '',
        `Generated ${date} (America/New_York), checkout ${snapshot.branch} @ ${snapshot.sha}. **${complete}/${owned.length} complete**; ${owned.filter(task=>active.has(task.id)).length} tasks in the current combined active batch.`, '',
        'Edit checkboxes and the marked evidence/decision blocks. Regenerate using the [working-plan instructions](README.md); IDs and completed work survive regeneration. A checked baseline task only records its stated acceptance, not completion of its whole feature. Unchecked review tasks may concern code that already works.', '',
        'This checkout and its existing branches are the accepted starting point. No branch synchronization, reset or recreation is a prerequisite. MongoDB is deployed on the NAS. The app, parsers and deployment automation are not deployed yet. See GL-BAS-003.', '',
        'Execute the data-type phases first. Complete AR-T01, AR-T02 and AR-T03 before AR-LNT. Then continue with parsers, events, games and story guides. Other masters wait for the shared lint gate.', '',
        'Tasks describe proposed changes. They do not change code, branches or deployment settings. Expand each phase file list for individual paths. A compatibility-check file only needs an edit if the contract change affects it. Proposed new files are labelled. Update the list before adding implementation files.', '',
        'See [current implementation status](full-task-list.md#implementation-evidence) for completed schema changes and remaining work. Historical reference chapters below retain their original wording; current status and active task definitions take precedence.', '',
        'See the [data types tracker](data-types-tracker.md) for declarations in each source file.', '',
        '## Sequence and files', '', '| Phase | Complete | Individual files |', '| --- | ---: | --- |'];
    for (const section of sections.filter(section=>section.document===doc.id)) {
        lines.push(`| ${section.title} | ${section.tasks.filter(task=>state.tasks[task.id].completed).length}/${section.tasks.length} | [${fileLists[section.key].length} paths](#files-${section.key.toLowerCase()}) |`);
    }
    if(doc.id==='application') lines.push('',`Repository coverage: **${files.length} files** outside every node_modules directory. [File-by-file owner inventory](file-coverage.csv) includes ignored generated files, assets, data/backups and Git metadata as separate lifecycle categories. This is an ownership census, not a claim that every file has already been code-reviewed. No sensitive file contents are read by the generator.`, '',
        'Rebuild order:', '', '- Game Overview types.', '- Remaining shared types.', '- Type locations, constants and import boundaries.', '- Shared personal ESLint integration.', '- Parsers.', '- Events.', '- Games.', '- Story Guides.', '- Remaining runtime, UI and tooling.', '',
        'The primary rule source is ../eslint-config-personal. AR-LNT plans its package updates and the thin application adapter. The generator does not install the package or activate new lint rules.');
    if(doc.id==='parsers') lines.push('', 'Supported source scope starts with every parser configuration: Endfield, FGO, Genshin, GF2, Star Rail, NTE, Wuthering Waves and ZZZ. Final Fantasy XIV is excluded by the existing parser scope; new game configurations must be added to the capability matrix. Unsupported systems are explicit, not fabricated universal weapon/equipment rules.');
    if(doc.id==='launch') lines.push('', 'Public hosting is a later separate decision, not public NAS exposure. There is one active deployment per target and no assumed permanent staging environment. Routine catalog publication must use a shared-data allowlist; a whole local DB restore is not a safe ongoing synchronization mechanism for a remote DB with personal accounts.');
    if(doc.id==='features') lines.push('', 'AR tasks own structural refactoring, DP tasks own ingestion, AI tasks own missing domain behavior and feature acceptance, and GL tasks own operational release. Weapon/equipment additions here have **no new UI**; existing dialogs/adapters remain compatible.');
    lines.push('', '## Checklist', '');
    for (const section of sections.filter(section=>section.document===doc.id)) {
        lines.push(`### ${section.title}`, '', renderFileList(section,fileLists));
        for (const task of owned.filter(task=>task.section===section.key)) lines.push(renderTask(task,state,active));
    }
    lines.push('## Reference evidence', '',
        `- Consolidated references: ${['docs/application-type-checklist.md','docs/code-organization.md','docs/data-parsers.md','docs/parser-validation-2026-11-21.md'].map(link).join(', ')}.`,
        `- ${link('docs/deployment-roadmap-2026-11-24.md')} is historical planning input; this plan owns active cross-project sequencing and status. Re-check older factual claims against current code and actual infrastructure.`,
        ...sources.map(([label,url])=>`- [${label}](${url}) (consulted ${date}; recheck before implementation).`),'');
    lines.push(renderReferences(doc.id,references));
    return lines.join('\n').trimEnd()+'\n';
}

export function generate({root=resolve(fileURLToPath(new URL('../..',import.meta.url))), date=today(), complete=[], reopen=[], check=false} = {}) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('Use an ISO --date YYYY-MM-DD.');
    const output = join(root,outputDirectory), progressPath = join(output,'progress.json');
    const state = readJson(progressPath,{schemaVersion:1,tasks:{}});
    if (state.schemaVersion!==1 || !state.tasks || Array.isArray(state.tasks)) throw new Error('Unsupported progress ledger.');
    const tasks = taskGraph(), known = new Set(tasks.map(task=>task.id));
    const references=loadReferences(root);
    const edits = new Map();
    for(const doc of documents) {
        const path=join(output,doc.file);
        if(existsSync(path)) for(const [id,edit] of masterEdits(readFileSync(path,'utf8'))) {
            if(edits.has(id)) throw new Error(`Duplicate cross-document ID ${id}.`);
            edits.set(id,edit);
        }
    }
    const readPlan = name => existsSync(join(output, name)) ? readFileSync(join(output, name), 'utf8') : '';
    const master = readPlan('full-task-list.md');
    const checks = reviewEdits(master);
    if (master.includes('<!-- editable-master -->')) {
        for (const [id, change] of masterEdits(master)) {
            const base = state.tasks[id];
            if (!base) continue;
            const merged = edits.get(id) ?? { completed: base.completed, notes: base.notes };
            for (const field of ['completed', 'notes']) {
                if (change[field] === base[field]) continue;
                if (merged[field] !== base[field] && merged[field] !== change[field]) throw new Error('Conflicting edits for ' + id);
                merged[field] = change[field];
            }
            edits.set(id, merged);
        }
    }
    for(const id of [...complete,...reopen]) if(!known.has(id)) throw new Error(`Unknown task ID ${id}.`);
    for(const task of tasks) {
        const previous=state.tasks[task.id];
        const edit=edits.get(task.id);
        let completed=edit?.completed ?? previous?.completed ?? task.completed;
        if(complete.includes(task.id)) completed=true;
        if(reopen.includes(task.id)) completed=false;
        state.tasks[task.id]={...previous,completed,notes:edit?.notes ?? previous?.notes ?? '',
            completedAt:completed ? previous?.completedAt ?? date : null,
            initialBaseline:previous?.initialBaseline ?? (!edit && task.completed),
            completedDefinitionHash:completed ? (previous?.completed && previous.completedDefinitionHash ? previous.completedDefinitionHash : hash(json(task))) : null};
    }
    const retired=Object.keys(state.tasks).filter(id=>!known.has(id));
    const activeTasks=tasks.filter(task=>!state.tasks[task.id].completed).slice(0,250);
    const active=new Map(activeTasks.map((task,index)=>[task.id,index+1]));
    const outputs = new Map();
    const snapshot=gitSnapshot(root);
    const files=inventory(root);
    const expected=['file-reviews.json','README.md','progress.json','full-task-list.md','active-250-todoist.csv','file-coverage.csv','coverage-summary.md','snapshot.json','documentation-migration.md','file-modification-plan.json','planning-policy.md','data-types-tracker.md',...documents.map(doc=>doc.file),...references.sources.filter(source=>source.path.endsWith('.csv')).map(source=>'reference-data/'+source.path.split('/').at(-1))];
    for(const name of expected) {
        const path=`${outputDirectory}/${name}`;
        if(!files.some(file=>file.path===path)) files.push({path,bytes:0,mtime:0,...classify(path),symlink:false});
    }
    files.sort((a,b)=>a.path.localeCompare(b.path));
    for(const file of files) if(!known.has(file.owner)) throw new Error(`Unowned file: ${file.path}`);
    const oldSnapshot=readJson(join(output,'snapshot.json'),null);
    const previousFiles = new Map((oldSnapshot?.maintainedFiles ?? []).map(file=>[file.path,file]));
    const changedUnderCompleted=files.filter(file=>file.kind==='maintained' && state.tasks[file.owner].completed &&
        oldSnapshot && (!previousFiles.has(file.path) || previousFiles.get(file.path).bytes!==file.bytes || previousFiles.get(file.path).mtime!==file.mtime));
    // Keep follow-ups across snapshots until their review owner is explicitly reopened.
    const followups = new Map((state.followups ?? []).filter(item=>state.tasks[item.owner]?.completed).map(item=>[item.path,item]));
    for(const file of changedUnderCompleted) followups.set(file.path,{path:file.path,owner:file.owner});
    state.followups=[...followups.values()].sort((a,b)=>a.path.localeCompare(b.path));
    const counts={};for(const file of files)counts[file.kind]=(counts[file.kind]??0)+1;
    const fileLists=phaseFileLists(root,sections,files,references);
    const review = fileReviews(root, files, fileLists, readJson(join(output,'file-reviews.json'), null), readPlan('data-types-tracker.md'), checks, date);
    outputs.set('file-reviews.json', json(review.ledger));
    outputs.set('file-modification-plan.json',json({schemaVersion:1,phases:fileLists,tasks:Object.fromEntries(tasks.map(task=>[task.id,{phase:task.section,files:fileLists[task.section].map(item=>item.path)}]))}));
    outputs.set('planning-policy.md',renderPolicy(snapshot,date));
    for(const doc of documents) outputs.set(doc.file,renderMaster(doc,tasks,state,active,snapshot,files,date,references,fileLists));
    outputs.set('documentation-migration.md',renderMigrationMap(references,root));
    for(const source of references.sources.filter(source=>source.path.endsWith('.csv'))) outputs.set('reference-data/'+source.path.split('/').at(-1),source.content);
    outputs.set('progress.json',json(state));

    const tracker = renderDataTypes(root, files, date, review.synced);
    const current = JSON.parse(readFileSync(new URL('./current-state.json', import.meta.url), 'utf8'));
    const seenSections = new Set();
    outputs.set('full-task-list.md', [
        '# Full task checklist', '', '<!-- editable-master -->', '',
        `Generated ${date}. **${tasks.length} tasks; ${tasks.filter(task => state.tasks[task.id].completed).length} completed; ${tasks.filter(task => !state.tasks[task.id].completed).length} unfinished.**`, '',
        ...(state.planningReset ? [`Planning baseline reset ${state.planningReset.date}: all tasks require fresh review. Previous completion and evidence are preserved in [the history archive](${state.planningReset.archive}). Existing implementation is reference material, not proof that a task is complete.`, ''] : []),
        ...trackingSummary(tasks, state, documents, tracker, current, review, path => {
            const text = readPlan(path);
            const { rows, updated } = specialistPlan(path, text, checks);
            if (text !== updated) outputs.set(path, updated);
            return rows;
        }),
        ...tasks.flatMap((task, index) => {
            const record = state.tasks[task.id];
            const master = documents.find(doc => doc.id === task.document).file;
            const first = !seenSections.has(task.section);
            seenSections.add(task.section);
            return [
                ...(first ? [`### ${task.section}`, '', task.phase, '', '[Contents](#contents) ? [Phase index](#phase-progress) ? [File reviews](#file-reviews)', ''] : []),
                '<a id="task-' + task.id.toLowerCase() + '"></a>',
                `- [${record.completed ? 'x' : ' '}] **[${task.id}] ${task.title}**`,
                `  - Sequence: ${index + 1}. Priority: p${task.priority}.`,
                `  - After: ${task.after.join(', ') || 'Start here'}.`,
                `  - Master and individual files: [${task.phase}](${master}#files-${task.section.toLowerCase()}).`,
                ...actionsFor(task).map(action => `  - ${action}`),
                ...(record.completed ? [`  - Completion recorded: ${record.completedAt}. See the master for evidence.`] : []),
                '<!-- notes:' + task.id + ' -->', record.notes || '_Add evidence or decisions here._', '<!-- /notes:' + task.id + ' -->', '',
            ];
        }),
        '## Active queue', '', '[Contents](#contents) | [Todoist CSV](active-250-todoist.csv)', '',
        'The batch contains up to 250 unfinished tasks in dependency order. Follow a task for its dependencies, files and notes.', '',
        ...activeTasks.map((task, index) => `${index + 1}. [${task.id}](#task-${task.id.toLowerCase()}) ${task.title}`), '',
        '## Retired task history', '', '[Contents](#contents)', '',
        ...(retired.length ? retired.map(id => `- **${id}** (${state.tasks[id].completed ? 'completed' : 'open'}) - ${state.tasks[id].notes || 'No additional notes.'}`) : ['No retired task IDs.']), '',
    ].join('\n'));
    // One ordered section avoids regrouping tasks by document and breaking dependency order.
    outputs.set('active-250-todoist.csv',csv([
        ['TYPE','CONTENT','DESCRIPTION','PRIORITY','INDENT','AUTHOR','RESPONSIBLE','DATE','DATE_LANG','TIMEZONE','DURATION','DURATION_UNIT'],
        ['section','Game Guides - Combined Active Work','Use queue order and stable IDs; manual synchronization only.','','','','','','','','',''],
        ...activeTasks.map((task,index)=>csvTask(task,index+1)),
    ]));
    outputs.set('file-coverage.csv',csv([
        ['PATH','KIND','REVIEW_OWNER','OWNER_COMPLETE','REVIEW_STATUS','SYMLINK','FILE_REVIEW'],
        ...files.map(file=>[file.path,file.kind,file.owner,state.tasks[file.owner].completed?'yes':'no',
            followups.has(file.path)?'changed-since-completed-owner; follow-up required':state.tasks[file.owner].completed?'owner-complete; verify recorded evidence':'assigned; review pending',file.symlink?'yes':'no',
            review.ledger.files[file.path] ? (review.ledger.files[file.path].done ? 'reviewed' : 'open') : 'lifecycle']),
    ]));
    const roots={};for(const file of files){const key=file.path.startsWith('projects/')?file.path.split('/').slice(0,2).join('/'):file.path.split('/')[0];roots[key]=(roots[key]??0)+1;}
    outputs.set('coverage-summary.md',[
        '# Repository file coverage','',`Generated ${date}: ${files.length} file paths; ${files.filter(file=>file.kind==='unclassified-review').length} explicitly assigned fallback-review files; zero unassigned paths.`,
        '', 'The scanner includes hidden and ignored directories and excludes every directory named node_modules. Git object paths, .env, database files and backup paths are counted without reading their contents. Symlinks are recorded but not followed outside the project. Access failures abort generation instead of claiming full coverage.',
        '', 'Generated build/cache data, backups, media and VCS internals receive lifecycle-review owners. These assignments do not authorize deletion or claim file-by-file code analysis is complete. [Every filename and owner](file-coverage.csv) is available for the relevant gate task.',
        '', '| Kind | Files |','| --- | ---: |',...Object.entries(counts).sort().map(([kind,count])=>`| ${kind} | ${count} |`),
        '', '| Root | Files |','| --- | ---: |',...Object.entries(roots).sort().map(([path,count])=>`| ${path} | ${count} |`),
        '', '## Changes under completed review owners','',
        ...(state.followups.length?state.followups.map(file=>`- [ ] Reopen ${file.owner} or add a new stable-ID task for changed/new file: ${file.path}.`):['No maintained-file changes under completed review owners were detected against the preceding generated snapshot.']),
        '', 'This comparison uses size/mtime, not semantic hashes. For final acceptance use Git diffs and actual review; generated output changes are not treated as code changes. Follow-ups survive regeneration until the review owner is explicitly reopened. Record the follow-up decision in its notes before reopening.',''].join('\n'));
    outputs.set('snapshot.json',json({schemaVersion:1,date,git:snapshot,taskCount:tasks.length,completed:tasks.filter(task=>state.tasks[task.id].completed).length,active:activeTasks.map(task=>task.id),
        files:files.length,kinds:counts,maintainedFiles:files.filter(file=>file.kind==='maintained').map(({path,bytes,mtime})=>({path,bytes,mtime})),
        changedUnderCompleted:state.followups}));
    outputs.set('README.md',renderReadme(tasks,state,activeTasks,files,date,references));
    outputs.set('data-types-tracker.md', tracker);
    if(check) {
        const stale=[...outputs].filter(([name,text])=>!existsSync(join(output,name)) || readFileSync(join(output,name),'utf8').replaceAll('\r\n','\n')!==text.replaceAll('\r\n','\n')).map(([name])=>name);
        if(stale.length) throw new Error(`Regenerate working plans; stale outputs: ${stale.join(', ')}`);
    } else {
        mkdirSync(output,{recursive:true});
        // Write ledger before generated views, so interrupted runs keep imported checkbox progress.
        for(const [name,text] of [['progress.json',outputs.get('progress.json')],...[...outputs].filter(([name])=>name!=='progress.json')]) {
            mkdirSync(dirname(join(output,name)),{recursive:true});
            writeFileSync(join(output,name),text,'utf8');
        }
    }
    return {tasks:tasks.length,complete:tasks.filter(task=>state.tasks[task.id].completed).length,active:activeTasks.length,files:files.length,outputs:[...outputs.keys()]};
}

function renderPolicy(snapshot,date) {
    return [
        '# Planning policy and accepted baseline','',
        `Updated ${date}. Checkout: ${snapshot.branch} @ ${snapshot.sha}.`,'',
        '## Execution order','',
        '1. Stabilize Game Overview types (AR-T01).',
        '2. Stabilize the remaining shared types (AR-T02).',
        '3. Settle type locations, constants and import boundaries (AR-T03).',
        '4. Integrate the personal ESLint package (AR-LNT).',
        '5. Continue with parsers, events, games and story guides.',
        '6. Complete the remaining feature and go-live work after its gates.', '',
        'All data-type tasks have Todoist priority p1. Other phases depend on AR-LNT-010. Completed task IDs and notes remain unchanged. Revised definitions are flagged for review instead of silently clearing history.', '',
        '## Current project and branches','',
        '- Accept the current checkout and working tree as the starting point.',
        '- Keep the existing branches. Do not merge, reset, delete or rename them to match a historical snapshot.',
        '- Use main as the future production target.',
        '- Preserve the existing NAS MongoDB deployment and its data.',
        '- The app, parsers and deployment automation have not been deployed.',
        '- Existing deployment does not imply that backup, security or recovery checks are complete.',
        '- The refs below are local observations. This planning update did not fetch or verify remote GitHub settings.', '',
        '| Observed ref | Commit | Upstream | Cached tracking status |',
        '| --- | --- | --- | --- |',
        ...snapshot.refs.map(ref=>`| ${ref.name} | ${ref.sha} | ${ref.upstream||'-'} | ${ref.tracking||'-'} |`), '',
        '## Primary lint source','',
        '- Package: ../eslint-config-personal.',
        '- Main exports: root, Angular and Angular templates.',
        '- The current package also exports Jest rules. This app uses Vitest and Node tests.',
        '- Add a scoped Vitest adapter. Do not apply the Jest preset to this app.',
        '- The shared Angular preset currently targets app selectors. Retain this app\'s gg selectors through a scoped override.',
        '- The shared root enables projectService. Reconcile it with this repo\'s per-project lint TSConfigs.',
        '- Keep project-boundary rules as a local extension.',
        '- Align installed package versions before adoption. The inspected sibling requests ESLint ^10.13.0 and optional angular-eslint 22.6.0; this app currently declares ESLint 10.11.0 and Angular lint packages 22.1.0.',
        '- Pin a published version or immutable commit for CI. A parent-directory-only install is not a deployable dependency strategy.',
        '- AR-LNT lists every shared-package file and application adapter file to update.',
        '- No ESLint package installation or rule activation is performed by this planning update.', '',
        '## File-list rules','',
        '- Each phase contains an expandable list of individual paths.',
        '- Each task links to its phase file list.',
        '- file-modification-plan.json maps every task ID to the same paths.',
        '- Proposed new files are labelled. They are not created by plan generation.',
        '- Consumer files require compatibility review. Only edit them when a contract change affects them.',
        '- Data, uploaded artwork, dependencies, caches and Git internals remain in the coverage inventory. They are not code-refactoring targets.',
        '- Update file lists before implementation adds a new path.', '',
        '## Writing and preservation','',
        '- Use short task titles.',
        '- Put separate actions in separate sub-bullets.',
        '- Keep IDs stable.',
        '- Keep user evidence inside the marked notes.',
        '- Imported historical chapters retain their original wording and checklist states. They do not override this policy or create more active tasks.', '',
    ].join('\n');
}

function renderReadme(tasks,state,active,files,date,references) {
    return `# Game Guides working plans

Start with the [unified refactoring tracker](full-task-list.md) for progress, next tasks, type reviews and specialist plans.

Updated ${date} (America/New_York).

${state.planningReset ? `Planning baseline reset ${state.planningReset.date}. All tasks were reopened for fresh review. Previous completion and evidence are retained in [the history archive](${state.planningReset.archive}). Existing implementation facts remain documented; they do not automatically complete tasks.\n` : ''}

- Master tasks: **${tasks.length}**.
- Completed tasks: **${tasks.filter(task=>state.tasks[task.id].completed).length}**.
- Active Todoist batch: **${active.length} unfinished tasks**.
- Repository coverage: **${files.length} files**, excluding node_modules.
- Consolidated reference sources: **${references.sources.length}**.

## Start here

1. Stabilize Game Overview types.
2. Stabilize the remaining data types.
3. Settle declaration locations and import boundaries.
4. Integrate **../eslint-config-personal** as the primary lint rules.
5. Continue with the dependent application, parser, feature and deployment tasks.

The current project and branches are the accepted baseline. No branch reconciliation is a prerequisite. MongoDB is deployed on the NAS. The app, parsers and deployment automation are not deployed yet. See [planning policy](planning-policy.md) for the observed refs and shared-config update requirements.

| Master | Tasks | Active batch |
| --- | ---: | ---: |
${documents.map(doc=>`| [${doc.title}](${doc.file}) | ${tasks.filter(task=>task.document===doc.id).length} | ${active.filter(task=>task.document===doc.id).length} |`).join('\n')}

## Individual files

- [Current implementation status](full-task-list.md#implementation-evidence) records recent schema work, validation evidence and remaining gaps.
- [Data types tracker](data-types-tracker.md) lists each declaration file and its type aliases, interfaces and enums. File checkmarks survive regeneration.
- Expand the file list at the start of each phase.
- Each task links to that list.
- [File modification plan](file-modification-plan.json) maps every task ID to exact paths.
- Proposed new files are labelled.
- Consumer files require compatibility review. They only need edits when affected.
- [File coverage](file-coverage.csv) accounts for every project file outside node_modules.
- [Coverage summary](coverage-summary.md) separates source code from data, assets and managed output.
- [Snapshot](snapshot.json) records the current checkout and file census.

## Track completed work

1. Check a task in [the master checklist](full-task-list.md) using \`- [x]\`.
2. Add evidence inside that task's \`<!-- notes:ID -->\` markers.
3. Keep task IDs and markers intact.
4. Run \`npm run plans:generate\`.
5. Review the generated diff.

Regeneration preserves completion, notes and retired IDs. The full checklist accepts task checkboxes, marked notes, file, declaration, lifecycle and specialist checks. Linked plan edits also sync against the [progress ledger](progress.json). Keep review markers intact. Missing masters retain their ledger state. [Retired task history](full-task-list.md#retired-task-history) preserves removed IDs.

Use these commands for manual Todoist updates:

\`npm run plans:generate -- --complete AR-T01-002\`

\`npm run plans:generate -- --reopen AR-T01-002\`

Repeat flags for multiple IDs. Definition changes under completed tasks are flagged. Completion is not silently erased.

## Regenerate definitions

- Edit [catalog.mjs](../../tooling/planning/catalog.mjs) for task definitions and dependencies.
- Edit [plan-details.mjs](../../tooling/planning/plan-details.mjs) for short action lists and proposed filenames.
- Never renumber or reuse an ID.
- Append new rows within a phase. Do not insert rows above existing IDs.
- Run \`npm run plans:generate\`.
- Use \`--date YYYY-MM-DD\` for a selected reporting date.
- Run \`npm run plans:check\` to check generated views.
- Regenerate after checkout metadata or the file census changes.

## Todoist import and manual synchronization

- Upload [active-250-todoist.csv](active-250-todoist.csv) into an empty project.
- Use [Active queue](full-task-list.md#active-queue) to inspect execution order and file-list links.
- Use [full-task-list.md](full-task-list.md) for the complete checklist, including completed tasks and work outside the active batch.
- The batch contains at most 250 unfinished tasks across all four masters.
- Dependencies are descriptive. Todoist does not enforce them through this CSV.
- Copy completed IDs and evidence back to the full checklist before regeneration.
- Standard Todoist CSV export omits completed tasks. Missing rows do not prove completion.
- Re-importing creates tasks; it does not update existing ones.
- Use a fresh project per batch, or manually add only new IDs.
- If fewer than 250 tasks remain, the batch shrinks.
- Historical CSVs under reference-data/ are evidence. Do not import them as another active queue.

## Reference material

- The four masters include the complete imported guides and datasets.
- [Documentation migration map](documentation-migration.md) records source checksums and new anchors.
- [reference-material.json](../../tooling/planning/reference-material.json) is the canonical input.
- Old guides are not required for regeneration.
- Retired sources are frozen during refresh.
- Edit canonical reference content, run \`npm run plans:references:rehash\`, then regenerate.
- Use \`npm run plans:references:refresh\` only to explicitly import available source-guide changes.
- Direct edits to generated reference chapters are overwritten.
- Historical checklist states are not active-task completion.
- Historical prose is preserved verbatim. New checklist tasks use separate action bullets.

## Baseline and limits

- Five original source-baseline activities were initially prechecked.
- Later user completions and notes remain authoritative.
- GameDocument.content still contains unknown[] contracts to stabilize first.
- Inventory, equipment copies, character builds, teams and farming already exist.
- Existing features need targeted hardening, not automatic replacement.
- Keep the NAS LAN/VPN-only.
- Do not assume a staging environment.
- Publish shared catalog data separately from personal accounts and progress.
- Use permitted sources or manual review for protected pages.
- Planning does not execute migrations, deployments or branch changes.

## Validation

- Run \`npm run tooling:test\` for planning and boundary tests.
- Run \`npm run plans:check\` for generated consistency.
- Application tests and live infrastructure verification remain separate tasks.

${sources.map(([label,url])=>`- [${label}](${url}).`).join('\n')}
`;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
    try {
        const options={};
        for(let index=2;index<process.argv.length;index++) {
            const flag=process.argv[index];
            if(flag==='--check') options.check=true;
            else if(['--root','--date','--complete','--reopen'].includes(flag)) {
                const value=process.argv[++index];if(!value || value.startsWith('--'))throw new Error(`Missing ${flag} value.`);
                const key=flag.slice(2);if(['complete','reopen'].includes(key))(options[key]??=[]).push(value);else options[key]=key==='root'?resolve(value):value;
            } else throw new Error(`Unknown argument ${flag}.`);
        }
        console.log(json(generate(options)));
    } catch(error) { console.error(error.message);process.exitCode=1; }
}

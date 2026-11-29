import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { documents, sections } from './catalog.mjs';
import { loadReferences, referenceTarget, renderMigrationMap, renderReferences } from './reference-material.mjs';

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
            branch: execFileSync('git', ['branch', '--show-current'], {cwd:root, encoding:'utf8', stdio:['ignore','pipe','ignore']}).trim() };
    } catch { return { sha: 'unavailable', branch: 'unavailable' }; }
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
    if (/projects\/common\/events\/|\/modules\/events\/|\/features\/gacha\/events\//.test(path)) return own('AR-EVT-010');
    if (/projects\/common\/quests\/|\/modules\/documents\/stories\//.test(path)) return own('AR-ST1-010');
    if (path.includes('/features/gacha/story-guide/')) return own('AR-ST2-010');
    if (/projects\/common\/workspace\/|\/modules\/(games|game-library)\/|\/features\/global\/game-library\/|\/game-manager\/|\/game-navigation[^/]*\.ts$/.test(path)) return own('AR-GAM-010');
    if (path.startsWith('tooling/')) return own('AR-OPS-001');
    if (path.startsWith('docs/') || /^(README|THEME|CHANGLOG)\.md$/.test(path)) return own('AR-OPS-003');
    if (path.startsWith('.github/')) return own('AR-OPS-001');
    if (path.startsWith('projects/middleware/')) return own('AR-OTH-010');
    if (path.startsWith('projects/common/') || path.startsWith('projects/guides-app/src/app/')) return own('AR-OTH-010');
    if (/^(projects\/(lib|common|guides-app)\/|\.vscode\/)|\.(json|[cm]?js|[cm]?ts|[sy]?css)$|^\.(gitignore|dockerignore|editorconfig|node-version)$/.test(path)) return own('AR-OPS-002');
    return own('AR-OPS-009','unclassified-review');
}

function csvTask(task, queueNumber, references) {
    const description = `Queue ${queueNumber}. Master: ${documents.find(doc=>doc.id===task.document).file}. Phase: ${task.phase}. After: ${task.after.join(', ') || 'Start here'}. Done when: ${task.doneWhen} Scope: ${task.scopes.map(path=>referenceTarget(path,references)??path).join('; ')}. Record evidence and mirror completion by stable ID before regenerating.`;
    return ['task',`[${task.id}] ${task.title}`,description,task.priority,1,'','','','','','',''];
}

function renderTask(task, state, active) {
    const record = state.tasks[task.id];
    const scopeChanged = record.completed && record.completedDefinitionHash !== hash(json(task));
    return [
        `- [${record.completed ? 'x' : ' '}] **[${task.id}] ${task.title}**`,
        `  - After: ${task.after.join(', ') || 'Start here'}. Priority: p${task.priority}. Active queue: ${active.has(task.id) ? active.get(task.id) : 'not in current batch'}.`,
        `  - Done when: ${task.doneWhen}`,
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

function renderMaster(doc, tasks, state, active, snapshot, files, date, references) {
    const link = path => `[${path}](${referenceTarget(path,references)??'../../'+path})`;
    const owned = tasks.filter(task=>task.document===doc.id), complete = owned.filter(task=>state.tasks[task.id].completed).length;
    const lines = [`# ${doc.title}`, '', doc.purpose, '',
        `Generated ${date} (America/New_York), checkout ${snapshot.branch} @ ${snapshot.sha}. **${complete}/${owned.length} complete**; ${owned.filter(task=>active.has(task.id)).length} tasks in the current combined active batch.`, '',
        'Edit checkboxes and the marked evidence/decision blocks. Regenerate using the [working-plan instructions](README.md); IDs and completed work survive regeneration. A checked baseline task only records its stated acceptance, not completion of its whole feature. Unchecked review tasks may concern code that already works.', '',
        'These are proposed activities, not executed code changes or verified production settings. Section scopes include sibling tests, templates, styles, configuration and documentation. Cross-document dependencies identify the implementing owner; do not independently rebuild the same feature in both plans.', '',
        '## Sequence and scope', '', '| Phase | Complete | Source scope |', '| --- | ---: | --- |'];
    for (const section of sections.filter(section=>section.document===doc.id)) {
        lines.push(`| ${section.title} | ${section.tasks.filter(task=>state.tasks[task.id].completed).length}/${section.tasks.length} | ${section.scopes.map(link).join(', ')} |`);
    }
    if(doc.id==='application') lines.push('',`Repository coverage: **${files.length} files** outside every node_modules directory. [File-by-file owner inventory](file-coverage.csv) includes ignored generated files, assets, data/backups and Git metadata as separate lifecycle categories. This is an ownership census, not a claim that every file has already been code-reviewed. No sensitive file contents are read by the generator.`, '',
        'Rebuild order is mandatory within this document: Game Overview -> other data types -> parser refactoring -> Events -> Games -> Story Guides -> remaining runtime/UI/tooling. Other masters can prepare independent operational work while respecting their dependency IDs.');
    if(doc.id==='parsers') lines.push('', 'Supported source scope starts with every parser configuration: Endfield, FGO, Genshin, GF2, Star Rail, NTE, Wuthering Waves and ZZZ. Final Fantasy XIV is excluded by the existing parser scope; new game configurations must be added to the capability matrix. Unsupported systems are explicit, not fabricated universal weapon/equipment rules.');
    if(doc.id==='launch') lines.push('', 'Public hosting is a later separate decision, not public NAS exposure. There is one active deployment per target and no assumed permanent staging environment. Routine catalog publication must use a shared-data allowlist; a whole local DB restore is not a safe ongoing synchronization mechanism for a remote DB with personal accounts.');
    if(doc.id==='features') lines.push('', 'AR tasks own structural refactoring, DP tasks own ingestion, AI tasks own missing domain behavior and feature acceptance, and GL tasks own operational release. Weapon/equipment additions here have **no new UI**; existing dialogs/adapters remain compatible.');
    lines.push('', '## Checklist', '');
    for (const section of sections.filter(section=>section.document===doc.id)) {
        lines.push(`### ${section.title}`, '', `Scope: ${section.scopes.map(link).join(', ')}.`, '');
        for (const task of owned.filter(task=>task.section===section.key)) lines.push(renderTask(task,state,active));
    }
    lines.push('## Reference evidence', '',
        `- Consolidated references: ${['docs/application-type-checklist.md','docs/code-organization.md','docs/data-parsers.md','docs/parser-validation-2026-11-21.md'].map(link).join(', ')}.`,
        `- ${link('docs/deployment-roadmap-2026-11-24.md')} is historical planning input; this plan owns active cross-project sequencing and status. Re-check older factual claims against current code and actual infrastructure.`,
        ...sources.map(([label,url])=>`- [${label}](${url}) (consulted ${date}; recheck before implementation).`),'');
    lines.push(renderReferences(doc.id,references));
    return lines.join('\n');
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
    const expected=['README.md','progress.json','active-250.md','active-250-todoist.csv','file-coverage.csv','coverage-summary.md','snapshot.json','retired-tasks.md','documentation-migration.md',...documents.map(doc=>doc.file),...references.sources.filter(source=>source.path.endsWith('.csv')).map(source=>'reference-data/'+source.path.split('/').at(-1))];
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
    for(const doc of documents) outputs.set(doc.file,renderMaster(doc,tasks,state,active,snapshot,files,date,references));
    outputs.set('documentation-migration.md',renderMigrationMap(references,root));
    for(const source of references.sources.filter(source=>source.path.endsWith('.csv'))) outputs.set('reference-data/'+source.path.split('/').at(-1),source.content);
    outputs.set('progress.json',json(state));
    outputs.set('active-250.md',[
        '# Combined active work queue','',`Generated ${date}. **${activeTasks.length} unfinished tasks**, capped at 250. This is one combined batch from all four masters, not 250 per document.`,
        '', 'Read in queue order. After/dependency IDs are instructions, not enforced Todoist dependencies. Complete/check evidence in the owning master, then regenerate. This file is a generated view; edits here are not a source of completion state.', '',
        '| Queue | Task | Master | After |','| ---: | --- | --- | --- |',
        ...activeTasks.map((task,index)=>`| ${index+1} | [${task.id}] ${task.title} | [${task.document}](${documents.find(doc=>doc.id===task.document).file}) | ${task.after.join(', ') || 'Start here'} |`), '',
        `${tasks.filter(task=>!state.tasks[task.id].completed).length-activeTasks.length} unfinished master tasks remain outside this batch. No filler tasks are generated if fewer than 250 remain.`,''].join('\n'));
    // One ordered section avoids regrouping tasks by document and breaking dependency order.
    outputs.set('active-250-todoist.csv',csv([
        ['TYPE','CONTENT','DESCRIPTION','PRIORITY','INDENT','AUTHOR','RESPONSIBLE','DATE','DATE_LANG','TIMEZONE','DURATION','DURATION_UNIT'],
        ['section','Game Guides - Combined Active Work','Use queue order and stable IDs; manual synchronization only.','','','','','','','','',''],
        ...activeTasks.map((task,index)=>csvTask(task,index+1,references)),
    ]));
    outputs.set('file-coverage.csv',csv([
        ['PATH','KIND','REVIEW_OWNER','OWNER_COMPLETE','REVIEW_STATUS','SYMLINK'],
        ...files.map(file=>[file.path,file.kind,file.owner,state.tasks[file.owner].completed?'yes':'no',
            followups.has(file.path)?'changed-since-completed-owner; follow-up required':state.tasks[file.owner].completed?'owner-complete; verify recorded evidence':'assigned; review pending',file.symlink?'yes':'no']),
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
    outputs.set('retired-tasks.md',['# Retired task history','', 'Tasks removed from the catalog retain their progress/evidence here. Never reuse their IDs for different work.','',
        ...(retired.length?retired.map(id=>`- [${state.tasks[id].completed?'x':' '}] **[${id}]** ${state.tasks[id].notes || 'No additional notes.'}`):['No retired task IDs.']),''].join('\n'));
    outputs.set('snapshot.json',json({schemaVersion:1,date,git:snapshot,taskCount:tasks.length,completed:tasks.filter(task=>state.tasks[task.id].completed).length,active:activeTasks.map(task=>task.id),
        files:files.length,kinds:counts,maintainedFiles:files.filter(file=>file.kind==='maintained').map(({path,bytes,mtime})=>({path,bytes,mtime})),
        changedUnderCompleted:state.followups}));
    outputs.set('README.md',renderReadme(tasks,state,activeTasks,files,date,references));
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

function renderReadme(tasks,state,active,files,date,references) {
    return `# Game Guides working plans

Generated ${date} (America/New_York). There are **${tasks.length} master tasks**, **${tasks.filter(task=>state.tasks[task.id].completed).length} completed baseline tasks**, and **${active.length} unfinished tasks** in the current single combined Todoist batch. The complete repository filename census covers **${files.length} files** excluding node_modules.

| Master | Purpose | Tasks | Active batch |
| --- | --- | ---: | ---: |
${documents.map(doc=>`| [${doc.title}](${doc.file}) | ${doc.id==='application'?'Existing-code refactoring in dependency order':doc.id==='parsers'?'Shared-data ingestion expansion':doc.id==='launch'?'Private NAS, controlled publication, external go-live and maintenance':'Feature gaps and acceptance; equipment/weapon additions have no new UI'} | ${tasks.filter(task=>task.document===doc.id).length} | ${active.filter(task=>task.document===doc.id).length} |`).join('\n')}

## Files to work from

- Four master checklists above: authoritative manual completion and marked evidence blocks.
- [Combined 250-task breakdown](active-250.md): the ordered working view; future tasks may still have unfinished dependencies.
- [Todoist import CSV](active-250-todoist.csv): exactly the current unfinished batch, with stable IDs, acceptance criteria, priority, dependencies and source scopes.
- [Progress ledger](progress.json): generated durable completion/evidence history, including retired IDs.
- [Coverage report](coverage-summary.md) and [every filename/owner](file-coverage.csv): include source, tests, styles, configs, assets, backups, databases, generated output, local ignored files and Git metadata. This census is not a completed code review.
- [Snapshot](snapshot.json): current local SHA/branch, counts, task IDs and maintained-file comparison metadata. Remote branch settings and deployed state require separate verification.
- [Documentation migration map](documentation-migration.md): ${references.sources.length} complete source documents/datasets are consolidated into reference chapters in the four masters. Historical CSV datasets are also preserved under reference-data/. These chapters contain the detailed commands, schemas, decisions, original checklists and evidence; they are not just links to the old docs.

## Execution flow and ownership

Start Application Refactoring with Game Overview, other types, active parser structure, Events, Games, Story Guides, then remaining runtime/UI/tooling. Data Parser Expansion builds on those contracts. AI tasks extend verified gaps rather than replacing existing inventory/character/equipment/team/farming implementations. Go-Live can prepare recovery/CI independently but public release waits for shared-data and feature acceptance gates.

Each task's **After** IDs are dependencies. The active queue is topologically ordered across masters; one Todoist section retains that ordering. Source scopes include corresponding tests, styles, templates and adapters. Grouped audit/gate tasks own the file inventory; no claim is made that every file has already been inspected in depth. Missing feature keys stay disabled, stored data stays intact, and no task authorizes an unreviewed destructive migration.

## Regenerate without losing completed work

1. Check completed tasks in their master using \`- [x]\`; uncheck to reopen. Add evidence/decisions only inside that task's \`<!-- notes:ID -->\` markers. Keep IDs and markers intact.
2. Edit task definitions, add tasks with new IDs, or adjust dependencies/scopes in [catalog.mjs](../../tooling/planning/catalog.mjs). Never renumber or reuse an ID. Generated acceptance text is overwritten; manual notes are retained.
3. Run \`npm run plans:generate\` from the repository root. It imports current master checkboxes/notes, updates the ledger, re-inventories files, validates the DAG and creates the next unfinished batch up to 250.
4. Inspect Git diffs and the coverage report. Existing completions remain checked. New IDs start pending unless explicitly documented as an existing baseline. Changed definitions under completed tasks are flagged; changed/new maintained files under completed review owners require follow-up.
5. Commit catalog, master views and ledger together. The generated inventory contains filenames only, never .env/DB/backup/Git object contents. Review local filenames before publishing the repository publicly.

Manual Todoist updates can also use \`npm run plans:generate -- --complete AR-T01-002\` or \`--reopen AR-T01-002\` (repeat a flag for multiple IDs). These flags override the current master state for that run. Do not directly edit progress.json while keeping contradictory master checkboxes: **current master edits take precedence**. If a master is missing, its ledger state is retained. Retired catalog IDs retain history in [retired-tasks.md](retired-tasks.md).

Use \`npm run plans:generate -- --date YYYY-MM-DD\` to reproduce a selected reporting date. \`npm run plans:check\` verifies generated outputs against current state, catalog, checkout metadata and file census; rerun generation after a commit changes the recorded SHA. It does not execute application tests or validate external accounts. If fewer than 250 tasks remain, the export shrinks rather than reintroducing completed tasks.

## Manual Todoist workflow

Import [active-250-todoist.csv](active-250-todoist.csv) into a new empty project using Import & export -> Import from CSV. UTF-8, lowercase row types, explicit priorities (1 highest, 4 lowest) and INDENT=1 follow the [Todoist CSV format](https://www.todoist.com/help/account-and-billing/security/import-or-export-a-project-as-a-csv-file-in-todoist-YC8YvN). No owners, deadlines or durations are invented. CSV dependencies are descriptive, not enforced by Todoist.

When tasks finish, manually copy their stable IDs and evidence back into the masters before regeneration. Standard Todoist CSV export omits completed tasks, so absence from an exported file must never be interpreted as completion. Re-importing is not an update/sync operation and can duplicate tasks: use a fresh project per regenerated batch, or manually add only new IDs to the existing project. Archive the previous batch when appropriate; do not upload the full 310-task master backlog as the active batch.

## Current baseline and limitations

Only narrowly source-verified baseline activities are prechecked. Existing type checklist checks are not blanket acceptance of new refactoring scope. Current code has a GameDocument shell but its content arrays still need stronger typing; a working eight-game version/event sync coexists with legacy parsers and documented historical source gaps. Inventory, owned equipment, character builds, teams and farming already exist. CI and an opt-in promotion workflow exist, but actual hosted branch rules, NAS deployment, scheduler success and cloud accounts have not been inspected by generating this plan.

The private NAS stays LAN/VPN-only; external public hosting is a later separately approved decision. No permanent staging environment is assumed. Local-to-remote **shared catalog publication** must exclude personal accounts/progress and credentials, preserve remote users, move referenced media consistently and support rollback. Source-protected pages require permitted alternatives or manual review, not protection bypasses.

The November 24 deployment plan and its CSV are included in full in the Go-Live master as historical input. These masters and IDs own active work from now on. Do not import both backlogs as duplicate active projects. Imported feature guides document existing behavior; stale claims are explicitly subject to reconciliation, and their historical checkboxes do not change active-task completion.

## Replacing the older documentation

All imported content is stored in [reference-material.json](../../tooling/planning/reference-material.json), so regeneration works after the old guides are removed. It is the canonical input for the consolidated reference chapters, not a dependency on old document files. See the [migration map](documentation-migration.md) for source checksums and replacement anchors. Markdown links between imported guides now point into these masters. Keep the canonical store, progress ledger and historical CSV copies with the new docs.

While the original files still exist, use \`npm run plans:references:refresh\` explicitly to import edits or newly added guides, then \`npm run plans:generate\`. Missing original files are retained. Normal generation never refreshes them automatically. Root/project READMEs can remain brief entry points. No old files are deleted by either command.

## Verification and primary references

Run \`npm run plans:test\` for graph/order, CSV schema/count, completion round trips, notes, reopening, missing masters, malformed markers, file inventory, sensitive-content non-disclosure and regeneration checks. This planning change does not deploy, merge, run crawlers or modify the database.

${sources.map(([label,url])=>`- [${label}](${url}) (consulted ${date}).`).join('\n')}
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

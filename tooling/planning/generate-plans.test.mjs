import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { documents, sections } from './catalog.mjs';
import { classify, generate, inventory, masterEdits, taskGraph } from './generate-plans.mjs';
import { captureReferences, loadReferences, rehashReferences, referenceStore, referenceTarget, relocateMarkdown } from './reference-material.mjs';
import { actionsFor } from './plan-details.mjs';
import { declarationUsages, typeDeclarations } from './data-types.mjs';

function sandbox(run) {
    const root=mkdtempSync(join(tmpdir(),'game-guides-plans-'));
    try { return run(root); }
    finally { rmSync(root,{recursive:true,force:true}); }
}
const options=root=>({root,date:'2026-11-29'});
const output=(root,name)=>join(root,'docs/work-plans',name);

test('type tracker parses real declarations and preserves file review state',()=>sandbox(root=>{
    const folder='projects/lib/types';
    mkdirSync(join(root,folder),{recursive:true});
    const source='// type Fake = string;\nexport type Actual<T> = { value: T };\ninterface Local { id: string }\nexport enum Mode { One }\nexport namespace Nested { export type Child = string; }\nfunction helper() { type Draft = number; }';
    writeFileSync(join(root,folder,'example.type.ts'),source);
    writeFileSync(join(root,folder,'index.ts'),'export type { Actual } from "./example.type";');
    mkdirSync(join(root,'dist'),{recursive:true});
    writeFileSync(join(root,'dist/generated.ts'),'type Ignored = string;');
    const parsed=typeDeclarations('example.type.ts',source);
    assert.deepEqual(parsed.declarations.map(item=>[item.name,item.kind,item.exported]),[
        ['Actual','type',true],['Local','interface',false],['Mode','enum',true],['Nested.Child','type',true],['helper.Draft','type',false],
    ]);
    generate(options(root));
    const trackerPath=output(root,'data-types-tracker.md');
    const completed = text => text.match(/^- \[x\] \*\*\[.+$/gm) ?? [];
    const before = completed(readFileSync(output(root,'full-task-list.md'),'utf8'));
    let tracker=readFileSync(trackerPath,'utf8');
    assert.match(tracker,/2 files; 5 declarations/);
    assert.match(tracker,/export type \{ Actual \}/);
    assert.doesNotMatch(tracker,/Ignored|Fake/);
    assert.match(tracker,/## \[projects\/lib\/types\/example.type.ts\]/);
    tracker=tracker.replace('- [ ] Reviewed this file.', '- [x] Reviewed this file.').replace('| ☐ | Actual |', '| ☑ | Actual |');
    writeFileSync(trackerPath,tracker);
    writeFileSync(output(root,'character-unification.md'), '- [x] Existing review\n- [ ] Remaining work\n');
    generate(options(root));
    const full = readFileSync(output(root,'full-task-list.md'),'utf8');
    assert.ok(full.includes('[Type files](#type-reviews) | 1 | 1 | 2 |'));
    assert.ok(full.includes('[Declarations](#type-reviews) | 1 | 4 | 5 |'));
    assert.ok(full.includes('[Character unification](#character-unification) | 1 | 1 | 2 |'));
    assert.ok(full.includes('- [x] · Existing review'));
    assert.deepEqual(completed(full), before);
    assert.match(readFileSync(trackerPath,'utf8'),/- \[x\] Reviewed this file\./);
    assert.match(readFileSync(trackerPath,'utf8'),/\| ☑ \| Actual \|/);
    assert.doesNotThrow(()=>generate({...options(root),check:true}));
}));

test('type usage counts resolve aliases and barrels while excluding import-only and same-name symbols',()=>sandbox(root=>{
    const paths=['definitions.ts','barrel.ts','consumer.ts','other.ts'];
    writeFileSync(join(root,paths[0]),'export type Used = string;\nexport interface Unused { id: string }\nexport enum Mode { One }');
    writeFileSync(join(root,paths[1]),'export { Used as Renamed, Unused, Mode } from "./definitions";');
    writeFileSync(join(root,paths[2]),'import { Renamed as Item, Unused, Mode } from "./barrel";\nconst value: Item = "value";\nconst selected = Mode.One;\n// Used Mode Unused\nconst label = "Unused";');
    writeFileSync(join(root,paths[3]),'type Used = number;\nconst value: Used = 1;');
    const counts=declarationUsages(root,paths);
    assert.equal(counts.get('definitions.ts:1:Used'),1);
    assert.equal(counts.get('definitions.ts:2:Unused'),0);
    assert.equal(counts.get('definitions.ts:3:Mode'),1);
    assert.equal(counts.get('other.ts:1:Used'),1);
}));

/** Parse RFC-style quoted CSV, including commas, escaped quotes and embedded line breaks. */
function parseCsv(text) {
    const rows=[];let row=[],cell='',quoted=false;
    for(let i=0;i<text.length;i++) {
        const c=text[i];
        if(c==='"') {if(quoted&&text[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}
        else if(c===','&&!quoted) {row.push(cell);cell='';}
        else if(c==='\n'&&!quoted) {row.push(cell.replace(/\r$/,''));rows.push(row);row=[];cell='';}
        else cell+=c;
    }
    assert.equal(quoted,false);return rows;
}

test('catalog has four masters and an acyclic dependency-first rebuild flow',()=>{
    const ordered=taskGraph(),position=new Map(ordered.map((task,index)=>[task.id,index]));
    assert.equal(ordered.length,330);assert.equal(documents.length,4);
    for(const task of ordered)for(const id of task.after)assert.ok(position.get(id)<position.get(task.id));
    for(const [before,after] of [['AR-T01-010','AR-T02-001'],['AR-T03-010','AR-PAR-001'],['AR-PAR-010','AR-EVT-001'],['AR-EVT-010','AR-GAM-001'],['AR-GAM-010','AR-ST1-001'],['AR-ST2-010','AR-OTH-001']])assert.ok(position.get(before)<position.get(after));
    assert.ok(position.get('AR-T03-010')<position.get('AR-LNT-001'));
    for(const task of ordered.filter(task=>!task.section.startsWith('AR-T')&&task.section!=='AR-LNT'))assert.ok(position.get('AR-LNT-010')<position.get(task.id));
    assert.ok(ordered.filter(task=>task.section.startsWith('AR-T')).every(task=>task.priority===1));
    assert.equal(ordered.filter(task=>task.section==='GL-REL').length,10);
    assert.ok(position.get('GL-CI-010')<position.get('GL-REL-001'));
    assert.ok(position.get('GL-REL-010')<position.get('GL-NAS-001'));
});

test('missing references and dependency cycles fail before output',()=>{
    const missing=structuredClone(sections);missing[0].after=['missing'];
    assert.throws(()=>taskGraph(missing),/missing dependency/);
    const cycle=structuredClone(sections);cycle[0].after=['AR-OPS-010'];
    assert.throws(()=>taskGraph(cycle),/cycle/);
});

test('full checklist includes every task in dependency order and preserves completed entries',()=>sandbox(root=>{
    generate({...options(root),complete:['AR-T01-002']});
    const text=readFileSync(output(root,'full-task-list.md'),'utf8');
    const entries=[...text.matchAll(/^- \[([ x])\] \*\*\[([^\]]+)\]/gm)];
    assert.deepEqual(entries.map(entry=>entry[2]),taskGraph().map(task=>task.id));
    const state=JSON.parse(readFileSync(output(root,'progress.json'),'utf8'));
    assert.deepEqual(entries.filter(entry=>entry[1]==='x').map(entry=>entry[2]).sort(),
        Object.entries(state.tasks).filter(([,task])=>task.completed).map(([id])=>id).sort());
    assert.equal(entries.find(entry=>entry[2]==='AR-T01-002')[1],'x');
    const active=JSON.parse(readFileSync(output(root,'snapshot.json'),'utf8')).active;
    assert.ok(entries.some(entry=>entry[1]===' '&&!active.includes(entry[2])));
    assert.match(text,/Check items here and write evidence/);
    for(const doc of documents)assert.ok(text.includes(`](${doc.file}#files-`));
    assert.doesNotThrow(()=>generate({...options(root),check:true}));
}));

test('export contains exactly 250 unique unfinished tasks with valid priorities and ordered dependencies',()=>sandbox(root=>{
    const result=generate(options(root));assert.equal(result.active,250);
    const rows=parseCsv(readFileSync(output(root,'active-250-todoist.csv'),'utf8'));
    assert.equal(rows[0].length,12);
    const tasks=rows.slice(1).filter(row=>row[0]==='task');
    assert.equal(tasks.length,250);assert.ok(tasks.every(row=>row.length===12&&['1','2','3','4'].includes(row[3])&&row[4]==='1'));
    const ids=tasks.map(row=>/^\[([^\]]+)\]/.exec(row[1])[1]);assert.equal(new Set(ids).size,250);
    const state=JSON.parse(readFileSync(output(root,'progress.json'),'utf8'));
    const graph=new Map(taskGraph().map(task=>[task.id,task]));
    const seen=new Set(Object.entries(state.tasks).filter(([,value])=>value.completed).map(([id])=>id));
    for(const id of ids){assert.equal(state.tasks[id].completed,false);for(const dep of graph.get(id).after)assert.ok(seen.has(dep),`${id} before ${dep}`);seen.add(id);}
    for(const doc of documents)assert.ok(ids.some(id=>graph.get(id).document===doc.id));
}));

test('regeneration preserves checked and unchecked state, notes and evidence dates',()=>sandbox(root=>{
    generate(options(root));const path=output(root,documents[0].file);
    let text=readFileSync(path,'utf8').replace('- [ ] **[AR-T01-002]','- [x] **[AR-T01-002]');
    text=text.replace('<!-- notes:AR-T01-002 -->\n_Add evidence or decisions here._','<!-- notes:AR-T01-002 -->\nReviewed with fixture PR #42; keep legacy IDs.');
    writeFileSync(path,text);
    generate({...options(root),date:'2026-11-30'});
    const state=JSON.parse(readFileSync(output(root,'progress.json'),'utf8'));
    assert.equal(state.tasks['AR-T01-002'].completed,true);assert.equal(state.tasks['AR-T01-002'].completedAt,'2026-11-30');
    assert.match(state.tasks['AR-T01-002'].notes,/PR #42/);
    assert.ok(!JSON.parse(readFileSync(output(root,'snapshot.json'),'utf8')).active.includes('AR-T01-002'));
    generate({...options(root),date:'2026-12-01'});
    assert.match(readFileSync(path,'utf8'),/Completion recorded: 2026-11-30/);
    generate({...options(root),reopen:['AR-T01-002']});
    assert.match(readFileSync(path,'utf8'),/- \[ \] \*\*\[AR-T01-002\]/);
}));

test('CLI completion flags preserve absent masters and reject unknown IDs',()=>sandbox(root=>{
    generate({...options(root),complete:['AR-T01-002']});
    rmSync(output(root,documents[0].file));
    generate(options(root));
    assert.match(readFileSync(output(root,documents[0].file),'utf8'),/- \[x\] \*\*\[AR-T01-002\]/);
    assert.throws(()=>generate({...options(root),complete:['made-up']}),/Unknown task ID/);
}));

test('malformed notes and duplicate manual IDs cannot silently discard work',()=>{
    assert.throws(()=>masterEdits('- [x] **[AR-T01-002] Thing**'),/Missing notes/);
    const task='- [x] **[AR-T01-002] Thing**\n<!-- notes:AR-T01-002 -->\nEvidence\n<!-- /notes:AR-T01-002 -->';
    assert.throws(()=>masterEdits(task+'\n'+task),/Duplicate/);
});

test('inventory covers hidden ignored assets and data without reading sensitive contents',()=>sandbox(root=>{
    for(const folder of ['node_modules/x','nested/node_modules/x','.git/objects','dist','backups','projects/database','projects/guides-app/src/assets','projects/lib/types'])mkdirSync(join(root,folder),{recursive:true});
    for(const path of ['node_modules/x/skip.js','nested/node_modules/x/skip.js','.git/objects/opaque','dist/build.js','backups/catalog.json','projects/database/local.db','projects/guides-app/src/assets/icon.png','projects/lib/types/new.type.ts','.env','mystery.bin'])writeFileSync(join(root,path),'PRIVATE_SENTINEL_DO_NOT_COPY');
    const files=inventory(root);assert.ok(!files.some(file=>file.path.includes('node_modules/')));assert.equal(files.length,8);
    assert.equal(classify('.env').owner,'AR-OPS-004');assert.equal(classify('mystery.bin').owner,'AR-OPS-009');
    generate(options(root));
    const coverage=readFileSync(output(root,'file-coverage.csv'),'utf8');
    assert.match(coverage,/\.git\/objects\/opaque/);assert.match(coverage,/local\.db/);assert.match(coverage,/mystery\.bin/);
    assert.ok(!coverage.includes('PRIVATE_SENTINEL'));assert.ok(!readFileSync(output(root,'snapshot.json'),'utf8').includes('PRIVATE_SENTINEL'));
}));

test('no-op regeneration is reproducible and check mode detects stale masters',()=>sandbox(root=>{
    generate(options(root));generate(options(root));
    assert.doesNotThrow(()=>generate({...options(root),check:true}));
    const path=output(root,documents[0].file);writeFileSync(path,readFileSync(path,'utf8').replace('- [ ] **[AR-T01-002]','- [x] **[AR-T01-002]'));
    assert.throws(()=>generate({...options(root),check:true}),/stale outputs/);
}));

test('completed-owner source changes are flagged without losing completion history',()=>sandbox(root=>{
    mkdirSync(join(root,'projects/lib/types'),{recursive:true});
    writeFileSync(join(root,'projects/lib/types/games.type.ts'),'old');
    generate({...options(root),complete:['AR-T01-010']});
    writeFileSync(join(root,'projects/lib/types/games.type.ts'),'changed contract');
    generate(options(root));
    assert.match(readFileSync(output(root,'coverage-summary.md'),'utf8'),/Reopen AR-T01-010/);
    assert.equal(JSON.parse(readFileSync(output(root,'progress.json'),'utf8')).tasks['AR-T01-010'].completed,true);
    generate(options(root));
    assert.match(readFileSync(output(root,'coverage-summary.md'),'utf8'),/Reopen AR-T01-010/);
    assert.doesNotThrow(()=>generate({...options(root),check:true}));
    generate({...options(root),reopen:['AR-T01-010']});
    assert.equal(JSON.parse(readFileSync(output(root,'progress.json'),'utf8')).followups.length,0);
}));

test('a nearly finished backlog shrinks instead of repeating completed tasks',()=>sandbox(root=>{
    const ids=taskGraph().map(task=>task.id);generate({...options(root),complete:ids.slice(0,-2)});
    const tasks=parseCsv(readFileSync(output(root,'active-250-todoist.csv'),'utf8')).filter(row=>row[0]==='task');assert.equal(tasks.length,2);
}));

test('reference consolidation survives removal of old guides and keeps active progress separate',()=>sandbox(root=>{
    mkdirSync(join(root,'docs'),{recursive:true});
    const source='# Shared selection controls\n\nA preserved rule.\n\n- [x] **[OLD-CHECK-001] Historical checklist**\n\n[Parser commands](data-parsers.md#commands)\n';
    const parser='# Data parsers\n\n## Commands\n\n```sh\nnpm run parser:preview\n```\n';
    const dataset='TYPE,CONTENT\r\ntask,"Old, historical task"\r\n';
    writeFileSync(join(root,'docs/shared-select.md'),source);
    writeFileSync(join(root,'docs/data-parsers.md'),parser);
    writeFileSync(join(root,'docs/deployment-roadmap-todoist-2026-11-24.csv'),dataset);
    assert.equal(captureReferences(root,'2026-11-29').sources,3);
    generate(options(root));
    const master=output(root,documents[0].file);
    assert.match(readFileSync(master,'utf8'),/A preserved rule/);
    assert.match(readFileSync(master,'utf8'),/02-data-parser-expansion.md#reference-docs-data-parsers-md--commands/);
    writeFileSync(master,readFileSync(master,'utf8').replace('- [ ] **[AR-T01-002]','- [x] **[AR-T01-002]'));
    for(const name of ['shared-select.md','data-parsers.md','deployment-roadmap-todoist-2026-11-24.csv'])rmSync(join(root,'docs',name));
    assert.equal(captureReferences(root,'2026-11-30').sources,3);
    generate(options(root));generate(options(root));
    assert.doesNotThrow(()=>generate({...options(root),check:true}));
    assert.equal(loadReferences(root).sources.find(item=>item.path==='docs/shared-select.md').content,source);
    assert.equal(readFileSync(output(root,'reference-data/deployment-roadmap-todoist-2026-11-24.csv'),'utf8'),dataset);
    assert.equal(JSON.parse(readFileSync(output(root,'progress.json'),'utf8')).tasks['AR-T01-002'].completed,true);
    assert.ok(!Object.hasOwn(JSON.parse(readFileSync(output(root,'progress.json'),'utf8')).tasks,'OLD-CHECK-001'));
    assert.match(readFileSync(output(root,'documentation-migration.md'),'utf8'),/shared-select.md/);
}));

test('reference links relocate code paths, anchors and definitions without changing fenced examples',()=>sandbox(root=>{
    mkdirSync(join(root,'docs'),{recursive:true});
    writeFileSync(join(root,'docs/shared-select.md'),'# Shared select\n\n## Existing forms\n');
    captureReferences(root,'2026-11-29');
    const references=loadReferences(root);
    const result=relocateMarkdown('[Self](#existing-forms)\n[Code](../projects/lib/types/games.type.ts)\n[guide]: shared-select.md\n```md\n[Example](shared-select.md)\n```','docs/shared-select.md',references);
    assert.match(result,/01-application-refactoring.md#reference-docs-shared-select-md--existing-forms/);
    assert.match(result,/\.\.\/\.\.\/projects\/lib\/types\/games.type.ts/);
    assert.match(result,/\[guide\]: 01-application-refactoring.md#reference-docs-shared-select-md/);
    assert.match(result,/```md\n\[Example\]\(shared-select.md\)\n```/);
    assert.equal(referenceTarget('docs/shared-select.md',references),'01-application-refactoring.md#reference-docs-shared-select-md');
    const store=join(root,referenceStore),data=JSON.parse(readFileSync(store,'utf8'));
    data.sources[0].content+='unverified edit';writeFileSync(store,JSON.stringify(data));
    assert.throws(()=>loadReferences(root),/Invalid reference record/);
    assert.equal(rehashReferences(root).sources,1);
    assert.match(loadReferences(root).sources[0].content,/unverified edit/);
}));

test('refresh cannot replace a retired full guide with its entry-point pointer',()=>sandbox(root=>{
    mkdirSync(join(root,'docs'),{recursive:true});
    writeFileSync(join(root,'docs/README.md'),'# Original index\n\nOriginal detail.\n');
    captureReferences(root,'2026-11-29');
    const path=join(root,referenceStore),data=loadReferences(root);
    data.sources[0].retiredAt='2026-11-29';writeFileSync(path,JSON.stringify(data));
    writeFileSync(join(root,'docs/README.md'),'# New entry point\n');
    captureReferences(root,'2026-11-30');
    assert.match(loadReferences(root).sources[0].content,/Original detail/);
    assert.equal(loadReferences(root).sources[0].retiredAt,'2026-11-29');
    generate(options(root));
    assert.match(readFileSync(output(root,'documentation-migration.md'),'utf8'),/Retained entry point; original reference frozen/);
}));

test('type-first planning has short actions and exact consumer file manifests',()=>sandbox(root=>{
    for(const folder of ['projects/lib/types','projects/guides-app/src/app','projects/data-parser/src/sync'])mkdirSync(join(root,folder),{recursive:true});
    writeFileSync(join(root,'projects/lib/types/games.type.ts'),'export type GameDocument = { gameId: string };');
    writeFileSync(join(root,'projects/guides-app/src/app/consumer.ts'),'import type { GameDocument } from "@lib/types";');
    writeFileSync(join(root,'projects/data-parser/src/sync/types.ts'),'export interface ParserCandidate { id: string }');
    generate(options(root));
    const manifest=JSON.parse(readFileSync(output(root,'file-modification-plan.json'),'utf8'));
    assert.equal(Object.keys(manifest.tasks).length,330);
    assert.ok(manifest.tasks['AR-T01-003'].files.includes('projects/lib/types/games.type.ts'));
    assert.ok(manifest.tasks['AR-T01-003'].files.includes('projects/guides-app/src/app/consumer.ts'));
    assert.ok(manifest.tasks['AR-T02-001'].files.includes('projects/data-parser/src/sync/types.ts'));
    assert.ok(manifest.phases['AR-LNT'].some(file=>file.path==='../eslint-config-personal/eslint/eslint-config-vitest.mjs'&&file.role==='Proposed new file'));
    const master=readFileSync(output(root,documents[0].file),'utf8');
    assert.match(master,/    - Replace unknown\[\] in GameDocument.content\./);
    assert.match(master,/\[projects\/guides-app\/src\/app\/consumer.ts\]/);
    const rows=parseCsv(readFileSync(output(root,'active-250-todoist.csv'),'utf8')).filter(row=>row[0]==='task');
    assert.match(rows[0][1],/AR-T01-002/);
    assert.match(rows[0][2],/Individual files: 01-application-refactoring.md#files-ar-t01/);
    assert.ok(rows.slice(0,29).every(row=>row[1].startsWith('[AR-T')&&row[3]==='1'));
    for(const task of taskGraph())for(const action of actionsFor(task))assert.ok(action.split(/\s+/).length<=30,task.id+' needs shorter action bullets');
}));

test('the master updates reviews independently and carries unique source renames through regeneration',()=>sandbox(root=>{
    const dir=join(root,'projects/lib/types');
    mkdirSync(dir,{recursive:true});
    const code='export type First = string;';
    writeFileSync(join(dir,'first.type.ts'),code);
    writeFileSync(join(root,'.editorconfig'),'root = true');
    generate(options(root));
    const path=output(root,'full-task-list.md');
    const read=()=>readFileSync(path,'utf8');
    writeFileSync(output(root,'character-unification.md'),'- [ ] **CU-01** Review sample\n');
    generate(options(root));
    writeFileSync(path,read().replace('- [ ] [first.type.ts]', '- [x] [first.type.ts]')
        .replace('- [ ] First ', '- [x] First ')
        .replace('- [ ] **[AR-T01-002]', '- [x] **[AR-T01-002]')
        .replace('<!-- notes:AR-T01-002 -->\n_Add evidence or decisions here._','<!-- notes:AR-T01-002 -->\nConfirmed')
        .replace('- [ ] planning-output', '- [x] planning-output')
        .replace(/- \[ \] (.*Review sample)/,'- [x] $1'));
    generate(options(root));
    assert.match(readFileSync(output(root,'character-unification.md'),'utf8'),/^- \[x\]/);
    assert.match(readFileSync(output(root,'data-types-tracker.md'),'utf8'),/\| ☑ \| First /);
    assert.match(readFileSync(output(root,'data-types-tracker.md'),'utf8'),/\[x\] Reviewed this file/);
    const tasks=JSON.parse(readFileSync(output(root,'progress.json'),'utf8')).tasks;
    assert.equal(tasks['AR-T01-002'].notes,'Confirmed');
    assert.equal(tasks['AR-T01-002'].completed,true);
    assert.equal(tasks['AR-T01-010'].completed,false);
    assert.ok(read().includes('- [x] planning-output'));
    assert.ok(read().includes('- [ ] [.editorconfig]'));
    rmSync(join(dir,'first.type.ts'));
    writeFileSync(join(dir,'second.type.ts'),code);
    writeFileSync(join(dir,'new.type.ts'),'export type New = number;');
    generate(options(root));
    assert.match(read(),/Renamed .*first.type.ts .*second.type.ts/);
    assert.ok(read().includes('- [x] [second.type.ts]'));
    assert.ok(read().includes('- [ ] [new.type.ts]'));
    rmSync(join(dir,'second.type.ts'));
    generate(options(root));
    assert.match(read(),/Removed .*second.type.ts \(reviewed\)/);
    generate({...options(root),check:true});
}));

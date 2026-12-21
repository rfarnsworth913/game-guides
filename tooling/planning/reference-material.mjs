import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, posix, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { documents } from './catalog.mjs';

export const referenceStore = 'tooling/planning/reference-material.json';
const digest = text => createHash('sha256').update(text).digest('hex');
const destinations = {
    parsers: ['data-parsers.md', 'parser-validation-2026-11-21.md'],
    launch: ['environment.md', 'browser-integration.md', 'continuous-integration.md', 'deployment-roadmap-2026-11-24.md', 'deployment-roadmap-todoist-2026-11-24.csv'],
    features: ['character-details.md', 'character-management.md', 'character-management-extension.md', 'inventory-management.md', 'teams.md', 'farming-planner.md'],
};
const masterFor = path => path === 'projects/middleware/README.md' ? 'launch'
    : path === 'projects/data-parser/src/legacy/README.md' ? 'parsers'
    : Object.entries(destinations).find(([,names]) => names.includes(posix.basename(path)))?.[0] ?? 'application';
export const sourceId = path => 'reference-' + path.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
const slug = text => text.replace(/!?\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/<[^>]+>/g,'').toLowerCase().replace(/[^\p{L}\p{N}_\-\s]/gu,'').trim().replace(/\s/g,'-');

/** Explicit import only. Normal plan regeneration never needs the old documents. */
export function captureReferences(root, date) {
    const location = resolve(root, referenceStore);
    const previous = existsSync(location) ? JSON.parse(readFileSync(location,'utf8')) : {schemaVersion:1,sources:[]};
    const files = [
        ...readdirSync(resolve(root,'docs'),{withFileTypes:true}).filter(item=>item.isFile() && /\.(md|csv)$/.test(item.name)).map(item=>'docs/'+item.name),
        ...['README.md','THEME.md','CHANGELOG.md','projects/middleware/README.md','projects/data-parser/src/legacy/README.md'].filter(path=>existsSync(resolve(root,path))),
    ];
    const records = new Map(previous.sources.map(source=>[source.path,source]));
    for(const path of files) {
        // Retired guides may be replaced with short entry points. Never overwrite
        // their full preserved content when those pointers are refreshed.
        if(records.get(path)?.retiredAt)continue;
        const content = readFileSync(resolve(root,path),'utf8');
        records.set(path,{path,document:masterFor(path),capturedAt:date,sha256:digest(content),content});
    }
    const result={schemaVersion:1,sources:[...records.values()].sort((a,b)=>a.path.localeCompare(b.path))};
    mkdirSync(dirname(location),{recursive:true});
    writeFileSync(location,JSON.stringify(result,null,2)+'\n','utf8');
    return {sources:result.sources.length,characters:result.sources.reduce((sum,item)=>sum+item.content.length,0)};
}

export function loadReferences(root) {
    const location=resolve(root,referenceStore);
    if(!existsSync(location))return {schemaVersion:1,sources:[]};
    const data=JSON.parse(readFileSync(location,'utf8'));
    if(data.schemaVersion!==1 || !Array.isArray(data.sources))throw new Error('Unsupported reference store.');
    const seen=new Set();
    for(const source of data.sources) {
        if(seen.has(source.path) || !documents.some(doc=>doc.id===source.document) || digest(source.content)!==source.sha256)throw new Error(`Invalid reference record: ${source.path}`);
        seen.add(source.path);
    }
    return data;
}

export function referenceTarget(path, references, fragment='') {
    const source=references.sources.find(item=>item.path===path);
    if(!source)return null;
    return documents.find(doc=>doc.id===source.document).file+'#'+sourceId(path)+(fragment?'--'+fragment:'');
}

export function rehashReferences(root) {
    const location=resolve(root,referenceStore);
    const data=JSON.parse(readFileSync(location,'utf8'));
    if(data.schemaVersion!==1 || !Array.isArray(data.sources))throw new Error('Unsupported reference store.');
    for(const source of data.sources)source.sha256=digest(source.content);
    writeFileSync(location,JSON.stringify(data,null,2)+'\n','utf8');
    return {sources:loadReferences(root).sources.length};
}

/** Relocate Markdown links, images and reference definitions; leave code examples untouched. */
export function relocateMarkdown(text, sourcePath, references) {
    const relocate = raw => {
        if(/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(raw))return raw;
        const split=raw.indexOf('#');
        const file=split<0?raw:raw.slice(0,split), fragment=split<0?'':raw.slice(split+1);
        let decoded;try{decoded=decodeURIComponent(file);}catch{decoded=file;}
        const absolute=file?posix.normalize(posix.join(posix.dirname(sourcePath),decoded)):sourcePath;
        const target=referenceTarget(absolute,references,fragment);
        return target ?? posix.relative('docs/work-plans',absolute)+(fragment?'#'+fragment:'');
    };
    let fence=null;const used=new Map();
    return text.split(/\r?\n/).map(line=>{
        const match=/^\s*(`{3,}|~{3,})/.exec(line);
        if(match){if(!fence)fence=match[1][0];else if(fence===match[1][0])fence=null;return line;}
        if(fence)return line;
        let anchor='';
        const heading=/^(#{1,6})\s+(.+)$/.exec(line);
        if(heading){const base=slug(heading[2]);const count=used.get(base)??0;used.set(base,count+1);anchor=`<a id="${sourceId(sourcePath)}--${base}${count?'-'+count:''}"></a>\n`;line='#'.repeat(Math.min(6,heading[1].length+2))+' '+heading[2];}
        line=line.replace(/(!?\[[^\]\n]*\]\()(<[^>]*>|[^\s)]*)([^)]*\))/g,(_,before,url,after)=>before+(url.startsWith('<')?'<'+relocate(url.slice(1,-1))+'>':relocate(url))+after);
        line=line.replace(/^(\s*\[[^\]]+\]:\s*)(\S+)(.*)$/,(_,before,url,after)=>before+relocate(url)+after);
        return anchor+line;
    }).join('\n');
}

export function renderReferences(document, references) {
    const owned=references.sources.filter(source=>source.document===document);
    if(!owned.length)return '';
    return [
        '<!-- reference-material:start -->','', '## Consolidated reference material','',
        'The following chapters retain the full imported documentation, including original examples, checklists and dated findings. They are reference material, not additional active tasks. Historical completion marks are not imported into the new progress ledger. The active checklist and its acceptance criteria above govern new work; dated claims below require revalidation. Original paths identify provenance and do not require keeping those files.', '',
        ...owned.map(source=>`- [${source.path}](#${sourceId(source.path)})`),'',
        ...owned.flatMap(source=>[
            `<a id="${sourceId(source.path)}"></a>`, `### Reference: ${source.path}`, '',
            `Imported ${source.capturedAt}. Stored reference SHA-256: \`${source.sha256}\`.`, '',
            ...(source.path.endsWith('.csv') ? ['Historical/evidence dataset; this is not the current Todoist import. A byte-preserving copy is available at [reference-data/'+posix.basename(source.path)+'](reference-data/'+posix.basename(source.path)+').', '', '```csv',source.content,'```'] : [relocateMarkdown(source.content,source.path,references)]), '',
        ]),
    ].join('\n');
}

export function renderMigrationMap(references, root) {
    return ['# Documentation migration map','',
        'Every source below is included in full in a new master, backed by the canonical reference store. Regeneration uses that store even after old files are removed. Markdown links are relocated to the new chapters; raw paths and code examples remain original evidence.', '',
        'Superseded guides can be removed once their full content is preserved here. Keep the new masters, tooling/planning/reference-material.json, preserved CSV datasets and progress ledger together. Root/project READMEs remain entry points. Retired reference records are frozen during refresh so a replacement pointer cannot overwrite the original guide. Do not treat dated deployment or validation claims as current verification.', '',
        '| Original source | New location | Source status | Captured | Stored reference SHA-256 |','| --- | --- | --- | --- | --- |',
        ...references.sources.map(source=>`| \`${source.path}\` | [${source.document}](${referenceTarget(source.path,references)}) | ${root&&!existsSync(resolve(root,source.path))?'Removed; full reference retained':source.retiredAt?'Retained entry point; original reference frozen':'Retained source / entry point'} | ${source.capturedAt} | \`${source.sha256}\` |`), '',
        '## Maintaining the replacement documentation','',
        '- Active work: edit master task checkboxes and marked notes; regenerate as usual.',
        '- Reference chapters: edit the corresponding content in tooling/planning/reference-material.json, run npm run plans:references:rehash to explicitly accept edited content checksums, then regenerate. Alternatively, while original guides still exist, edit them and run npm run plans:references:refresh before generation. Review the full diff; refresh is an explicit import, never an automatic read during regeneration. Direct edits to generated reference chapters are overwritten; record task evidence only in marked task notes.',
        '- Missing original sources are retained during an explicit refresh. A new top-level docs Markdown/CSV file is captured by that refresh; assign its owning master in reference-material.mjs when appropriate.',
        '- The snapshot contains documentation only. It does not capture .env values, database contents or backup payloads.', '',
    ].join('\n');
}

if(process.argv[1] && pathToFileURL(resolve(process.argv[1])).href===import.meta.url) {
    const root=fileURLToPath(new URL('../..',import.meta.url));
    const date=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    if(process.argv.slice(2).some(flag=>flag!=='--rehash'))throw new Error('Only --rehash is supported.');
    console.log(JSON.stringify(process.argv.includes('--rehash')?rehashReferences(root):captureReferences(root,date),null,2));
}

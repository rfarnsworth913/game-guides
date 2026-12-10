import {mkdtemp,readFile,readdir,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {afterEach,expect,it,vi} from 'vitest';
import {SourceArchive} from './source-archive';
import {parseOptions} from './runner';
import type {SourcePage} from './types';

const folders:string[]=[];
async function folder(){const directory=await mkdtemp(join(tmpdir(),'gg-source-archive-'));folders.push(directory);return directory;}
afterEach(async()=>{for(const directory of folders.splice(0)){if(!directory.startsWith(join(tmpdir(),'gg-source-archive-'))) {throw new Error('Unexpected test cleanup path.');}await rm(directory,{recursive:true,force:true});}});
const url='https://example.com/events';
const page:SourcePage={url,title:'Events',text:'Raw source text',links:[],tables:[{heading:'Events',headers:['Title','Dates'],rows:[[{text:'A festival',links:[]}]]}]};
it('captures complete page inputs, HTML and JSON under each game and replays without network calls',async()=>{
    const directory=await folder();
    const read=vi.fn(async(_url:string,capture?: (page:SourcePage,html:string)=>Promise<void>)=>{await capture?.(page,'<main>Original HTML</main>');return page;});
    const json=vi.fn(async()=>({results:[{version:'1.6'}]}));
    const archive=new SourceArchive(directory,'genshin',false,{read,json});
    expect(await archive.read(url)).toEqual(page);expect(await archive.json('https://example.com/api')).toEqual({results:[{version:'1.6'}]});
    const files=await readdir(join(directory,'genshin'));expect(files).toHaveLength(2);
    const snapshot=JSON.parse(await readFile(join(directory,'genshin',files.find(file=>file.startsWith('page-'))!),'utf8')) as {html:string;data:SourcePage};
    expect(snapshot.html).toBe('<main>Original HTML</main>');expect(snapshot.data).toEqual(page);
    read.mockClear();json.mockClear();const replay=new SourceArchive(directory,'genshin',true,{read,json});
    expect(await replay.read(url)).toEqual(page);expect(await replay.json('https://example.com/api')).toEqual({results:[{version:'1.6'}]});
    expect(read).not.toHaveBeenCalled();expect(json).not.toHaveBeenCalled();
    await expect(new SourceArchive(directory,'hsr',true,{read,json}).read(url)).rejects.toThrow('Missing');
    await expect(replay.read('https://example.com/not-captured')).rejects.toThrow('does not access live sources');
    expect(read).not.toHaveBeenCalled();
});
it('rejects mismatched metadata instead of silently replaying the wrong game',async()=>{
    const directory=await folder();const json=vi.fn(async()=>({value:1}));
    await new SourceArchive(directory,'genshin',false,{read:vi.fn(),json}).json(url);
    const [name]=await readdir(join(directory,'genshin'));const file=join(directory,'genshin',name);
    const data=JSON.parse(await readFile(file,'utf8')) as {gameId:string};data.gameId='hsr';await writeFile(file,JSON.stringify(data));
    await expect(new SourceArchive(directory,'genshin',true,{read:vi.fn(),json}).json(url)).rejects.toThrow('metadata');
});
it('capture and replay are opt-in and replay cannot write to the database',()=>{
    expect(parseOptions([]).captureSources).toBeUndefined();expect(parseOptions([]).replaySources).toBeUndefined();
    expect(parseOptions(['--capture-sources=tmp/capture']).captureSources).toContain('capture');
    expect(()=>parseOptions(['--replay-sources=tmp/capture'])).toThrow('--dry-run');
    expect(()=>parseOptions(['--dry-run','--capture-sources=a','--replay-sources=b'])).toThrow('not both');
    expect(parseOptions(['--dry-run','--replay-sources=tmp/capture']).replaySources).toContain('capture');
    expect(()=>new SourceArchive('tmp','../escape',true,{read:vi.fn(),json:vi.fn()})).toThrow('game ID');
});

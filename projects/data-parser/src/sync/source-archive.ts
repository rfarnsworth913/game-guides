import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import type {SourcePage} from './types';
import type {SourceCapture} from './browser-source';

type Sources = {read:(url:string,capture?:SourceCapture)=>Promise<SourcePage>;json:(url:string)=>Promise<unknown>};
type Snapshot = {schemaVersion:1;gameId:string;url:string;kind:'page'|'json';capturedAt:string;data:unknown;html?:string};
/**
 * Opt-in weekly diagnostics; ordinary jobs do not capture sources.
 * Capture: npm run parser:weekly -- --capture-sources=tmp/parser-sync/YYYY-MM-DD-sources
 * Replay: npm run parser:preview -- --replay-sources=tmp/parser-sync/YYYY-MM-DD-sources --at=<original startedFor>
 * Keep the same --at/--months to compare outputs. Replay never accesses live sources or writes the DB.
 * Each game folder contains the exact SourcePage plus rendered HTML, or the JSON API response.
 */
export class SourceArchive {
    constructor(private readonly directory:string,private readonly gameId:string,private readonly replay:boolean,private readonly sources:Sources) {
        if(!/^[a-z][a-z0-9-]*$/.test(gameId)) {throw new Error('Invalid capture game ID.');}
    }
    private path(url:string,kind:Snapshot['kind']):string {
        const host=new URL(url).hostname.replace(/[^a-z0-9.-]/gi,'-');
        return join(this.directory,this.gameId,`${kind}-${host}-${createHash('sha256').update(url).digest('hex').slice(0,24)}.json`);
    }
    private async save(url:string,kind:Snapshot['kind'],data:unknown,html?:string):Promise<void> {
        await mkdir(join(this.directory,this.gameId),{recursive:true});
        const snapshot:Snapshot={schemaVersion:1,gameId:this.gameId,url,kind,capturedAt:new Date().toISOString(),data,...(html===globalThis.undefined?{}:{html})};
        await writeFile(this.path(url,kind),JSON.stringify(snapshot,null,2),'utf8');
    }
    private async load(url:string,kind:Snapshot['kind']):Promise<unknown> {
        let input:unknown;
        try {input=JSON.parse(await readFile(this.path(url,kind),'utf8'));}
        catch {throw new Error(`Missing or unreadable ${kind} capture for ${this.gameId}: ${url}. Replay does not access live sources.`);}
        if(!input||typeof input!=='object'||!('schemaVersion' in input)||input.schemaVersion!==1||!('gameId' in input)||input.gameId!==this.gameId||!('url' in input)||input.url!==url||!('kind' in input)||input.kind!==kind||!('data' in input)) {throw new Error(`Capture metadata does not match ${this.gameId}: ${url}.`);}
        return input.data;
    }
    readonly read=async(url:string):Promise<SourcePage>=>{
        if(this.replay) {
            const data=await this.load(url,'page');
            if(!data||typeof data!=='object'||!('url' in data)||typeof data.url!=='string'||!('title' in data)||typeof data.title!=='string'||!('text' in data)||typeof data.text!=='string'||!('links' in data)||!Array.isArray(data.links)||!('tables' in data)||!Array.isArray(data.tables)) {throw new Error(`Invalid page capture for ${this.gameId}: ${url}.`);}
            return data as SourcePage;
        }
        return this.sources.read(url,async(page,html)=>this.save(url,'page',page,html));
    };
    readonly json=async(url:string):Promise<unknown>=>{
        if(this.replay) {return this.load(url,'json');}
        const data=await this.sources.json(url);
        await this.save(url,'json',data);
        return data;
    };
}

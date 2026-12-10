import type {EventProgressAliases} from '@lib/types/event-progress-migration.type';
import type {Event} from '@lib/types/events.type';
import type {PlayerState} from '@lib/types/workspace.type';
import {eventCycle} from './event-definition';

export function validEventProgressAliases(value:unknown):value is EventProgressAliases {
    // eslint-disable-next-line no-control-regex -- Reject unsafe migration identifiers.
    const id=(value:unknown):value is string=>typeof value==='string' && value.length>0 && value.length<=300 && !/[.$\x00-\x1f]/.test(value);
    return !!value && typeof value==='object' && !Array.isArray(value) && Object.keys(value).length<=20000 &&
        Object.entries(value).every(([key,aliases]:[string,unknown])=>id(key) && Array.isArray(aliases) && aliases.length<=10000 && aliases.every((alias:unknown)=>
            !!alias && typeof alias==='object' && 'id' in alias && id(alias.id) && (!('cycle' in alias) || typeof alias.cycle==='string' && alias.cycle.length<=100)));
}

/** Restore merged IDs or current-cycle mappings without overriding later completion edits. */
export function eventStateFromHistory(event:Event|undefined,game:string,states:Record<string,PlayerState>,current?:PlayerState,aliases:EventProgressAliases={}) {
    const cycle=event && eventCycle(event);
    if (!event || (!cycle && current) || (cycle && current?.eventCycle===cycle)) {return current;}
    const matches=(aliases[event.id] ?? []).filter(alias=>alias.cycle===cycle).flatMap(alias=>{
        const state=states[`${game}/${alias.id}`];
        return state && (!state.eventCycle || state.eventCycle===cycle) ? [{...state,...(cycle ? {eventCycle:cycle} : {})}] : [];
    });
    if (!matches.length) {return current;}
    if (current) {matches.push(current);}
    const selected=matches.find(state=>state.completed) ?? current ?? matches[0];
    const rows:Record<string,boolean>={};
    for (const state of matches) {for (const [id,done] of Object.entries(state.storyRowCompletion ?? {})) {rows[id]=rows[id] || done;}}
    return {...selected,...(Object.keys(rows).length ? {storyRowCompletion:rows} : {})};
}


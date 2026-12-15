import type { CharacterProgress, CharacterProgression } from '@lib/types/character-progress.type';
import type { WorkspaceCharacterProgression } from '@lib/types/workspace.type';
import type { ProgressSnapshot } from '@lib/types/player-progress.type';

type State = ProgressSnapshot['state'];
export type StoredState = Record<string,Omit<State[string],'characterCollection'> & {characterProgress?:CharacterProgress}>;

export type RankIds = ReadonlyMap<string, readonly string[]>;
function rankIndex(id:string, ranks:readonly string[]):number {
    const index=ranks.indexOf(id);
    if (index>=0) {return index;}
    if (/^rank-\d+$/.test(id)) {return Number(id.slice(5));}
    throw new Error('Unknown character ascension rank: '+id);
}

function storeLevel(p:WorkspaceCharacterProgression,ranks:readonly string[],enhancementId?:string):CharacterProgression {
    const {level,ascensionRank,skillLevels,gear,trackValues,nodeStates,progression}=p;
    const remaining={...progression};
    const enhancementRank=enhancementId ? remaining[enhancementId] : globalThis.undefined;
    if (enhancementId) {Reflect.deleteProperty(remaining,enhancementId);}
    return {level,currentExp:p.currentExp ?? 0,...(Object.keys(gear).length ? {gear}:{}),...(Object.keys(remaining).length ? {progression:remaining}:{}),
        ...(enhancementRank!==globalThis.undefined ? {enhancementId,enhancementRank}:{}),skillLevels:Object.entries(skillLevels ?? {}).map(([skillId,value])=>({skillId,level:value})),
        ...(ascensionRank===globalThis.undefined ? {} : {ascensionRankId:ranks[ascensionRank] ?? 'rank-'+ascensionRank}),
        ...(trackValues ? {trackValues}:{}),...(nodeStates ? {nodeStates}:{})};
}

function toWorkspaceLevel(p:CharacterProgression,ranks:readonly string[]):WorkspaceCharacterProgression {
    const {level,gear,progression,ascensionRankId,skillLevels,trackValues,nodeStates}=p;
    return {level,...(p.currentExp ? {currentExp:p.currentExp}:{}),gear:gear ?? {},progression:{...progression,...(p.enhancementId ? {[p.enhancementId]:p.enhancementRank ?? 0}:{})},...(ascensionRankId ? {ascensionRank:rankIndex(ascensionRankId,ranks)}:{}),
        ...(skillLevels.length ? {skillLevels:Object.fromEntries(skillLevels.map(s=>[s.skillId,s.level]))}:{}),
        ...(trackValues ? {trackValues}:{}),...(nodeStates ? {nodeStates}:{})};
}

export function storeProgress(state:State, enhancements:ReadonlyMap<string,string>=new Map(),rankIds:RankIds=new Map()):StoredState {
    return Object.fromEntries(Object.entries(state).map(([key,{characterCollection:p,...value}])=>{
        const ranks=rankIds.get(key.split('/')[0]) ?? [];
        if (!p) {return [key,value];}
        const enhancement=enhancements.get(key.split('/')[0]);
        const characterProgress:CharacterProgress={characterId:key.slice(key.indexOf('/')+1),owned:p.owned,favorite:p.favorite ?? false,
            current:storeLevel(p,ranks,enhancement),...(p.target ? {target:storeLevel(p.target,ranks,enhancement)}:{}),
            ...(p.notes!==globalThis.undefined ? {notes:p.notes}:{}),...(p.completedGoals ? {completedGoals:p.completedGoals}:{})};
        return [key,{...value,characterProgress}];
    }));
}
export function toWorkspaceProgress(state:StoredState,rankIds:RankIds=new Map()):State {
    return Object.fromEntries(Object.entries(state).map(([key,{characterProgress:p,...value}])=>{
        const ranks=rankIds.get(key.split('/')[0]) ?? [];
        if (!p) {return [key,value];}
        return [key,{...value,characterCollection:{owned:p.owned,favorite:p.favorite,...toWorkspaceLevel(p.current,ranks),
            ...(p.target ? {target:toWorkspaceLevel(p.target,ranks)}:{}),...(p.notes!==globalThis.undefined ? {notes:p.notes}:{}),
            ...(p.completedGoals ? {completedGoals:p.completedGoals}:{})}}];
    }));
}

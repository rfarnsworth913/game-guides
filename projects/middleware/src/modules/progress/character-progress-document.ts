import type { CharacterProgress, CharacterProgression } from '@lib/types/character-progress.type';
import type { CharacterProgression as EditorProgress } from '@lib/types/character-editor.type';
import type { ProgressSnapshot } from '@lib/types/player-progress.type';

type StoredLevel = CharacterProgression & Partial<Pick<EditorProgress,'gear'|'trackValues'|'nodeStates'|'progression'>> & {enhancementId?:string};
type StoredProgress = CharacterProgress & {current:StoredLevel;target?:StoredLevel;completedGoals?:Record<string,boolean>};
type State = ProgressSnapshot['state'];
export type StoredState = Record<string,Omit<State[string],'characterCollection'> & {characterProgress?:StoredProgress}>;

function storeLevel(p:EditorProgress,enhancementId?:string):StoredLevel {
    const {level,ascensionRank,skillLevels,gear,trackValues,nodeStates,progression}=p;
    const remaining={...progression};
    const enhancementRank=enhancementId ? remaining[enhancementId] : globalThis.undefined;
    if (enhancementId) {Reflect.deleteProperty(remaining,enhancementId);}
    return {level,...(Object.keys(gear).length ? {gear}:{}),...(Object.keys(remaining).length ? {progression:remaining}:{}),
        ...(enhancementRank!==globalThis.undefined ? {enhancementId,enhancementRank}:{}),skillLevels:Object.entries(skillLevels ?? {}).map(([skillId,value])=>({skillId,level:value})),
        ...(ascensionRank===globalThis.undefined ? {} : {ascensionRankId:'rank-'+ascensionRank}),
        ...(trackValues ? {trackValues}:{}),...(nodeStates ? {nodeStates}:{})};
}

function editorLevel(p:StoredLevel):EditorProgress {
    const {level,gear,progression,ascensionRankId,skillLevels,trackValues,nodeStates}=p;
    return {level,gear:gear ?? {},progression:{...progression,...(p.enhancementId ? {[p.enhancementId]:p.enhancementRank ?? 0}:{})},...(ascensionRankId ? {ascensionRank:Number(ascensionRankId.slice(5))}:{}),
        ...(skillLevels.length ? {skillLevels:Object.fromEntries(skillLevels.map(s=>[s.skillId,s.level]))}:{}),
        ...(trackValues ? {trackValues}:{}),...(nodeStates ? {nodeStates}:{})};
}

export function storeProgress(state:State, enhancements:ReadonlyMap<string,string>=new Map()):StoredState {
    return Object.fromEntries(Object.entries(state).map(([key,{characterCollection:p,...value}])=>{
        if (!p) {return [key,value];}
        const enhancement=enhancements.get(key.split('/')[0]);
        const characterProgress:StoredProgress={characterId:key.slice(key.indexOf('/')+1),owned:p.owned,favorite:p.favorite ?? false,
            current:storeLevel(p,enhancement),...(p.target ? {target:storeLevel(p.target,enhancement)}:{}),
            ...(p.notes!==globalThis.undefined ? {notes:p.notes}:{}),...(p.completedGoals ? {completedGoals:p.completedGoals}:{})};
        return [key,{...value,characterProgress}];
    }));
}
export function editorProgress(state:StoredState):State {
    return Object.fromEntries(Object.entries(state).map(([key,{characterProgress:p,...value}])=>{
        if (!p) {return [key,value];}
        return [key,{...value,characterCollection:{owned:p.owned,favorite:p.favorite,...editorLevel(p.current),
            ...(p.target ? {target:editorLevel(p.target)}:{}),...(p.notes!==globalThis.undefined ? {notes:p.notes}:{}),
            ...(p.completedGoals ? {completedGoals:p.completedGoals}:{})}}];
    }));
}

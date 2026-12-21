import type { CharacterProgress } from '@lib/types/character-progress.type';
import type { ProgressSnapshot } from '@lib/types/player-progress.type';

type State = ProgressSnapshot['state'];
export type StoredState = Record<string,Omit<State[string],'characterCollection'> & {characterProgress?:CharacterProgress}>;

export function storeProgress(state: State): StoredState {
    return Object.fromEntries(Object.entries(state).map(([key, {characterCollection, ...rest}]) =>
        [key, characterCollection ? {...rest, characterProgress: characterCollection} : rest]));
}

export function toWorkspaceProgress(state: StoredState): State {
    return Object.fromEntries(Object.entries(state).map(([key, {characterProgress, ...rest}]) =>
        [key, characterProgress ? {...rest, characterCollection: characterProgress} : rest]));
}

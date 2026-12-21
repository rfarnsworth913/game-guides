import type { CharacterProgress } from '@lib/types/character-progress.type';
import { controlValues } from './character-values';
import type { ProgressionTrackDefinition, ControlValues } from '@lib/types/progression-control.type';
import type { WorkspaceCharacterDefinition as CharacterDefinition, WorkspaceCharacterRules as CharacterRules } from '@lib/types/workspace.type';
import { characterTrackValue } from '@common/characters/character-progression';
import { trackMinimum, trackMaximum } from '@common/characters/character-extension';

export function characterDetailsTracks(rules: CharacterRules, definition?: CharacterDefinition): ProgressionTrackDefinition[] {
    if (definition?.playable === false) {return [];}
    const tracks: ProgressionTrackDefinition[] = [{ id: 'level', label: 'Character level', type: 'level', minValue: 1, maxValue: rules.levelCap, displayOrder: 0 }];
    if (rules.ascensionRanks?.length) {tracks.push({id:'ascension', label:'Ascension rank', type:'ascension', minValue:0, maxValue:rules.ascensionRanks.length - 1, displayOrder:1});}
    for (const [index, skill] of [...(definition?.skills ?? []), ...(definition?.passiveSkills ?? [])].entries()) {
        const active = index < (definition?.skills.length ?? 0);
        const key = skill.id ?? (active ? `skill-${index}` : `passive-${index - (definition?.skills.length ?? 0)}`);
        if ((skill.maxLevel ?? 1) > 1) {tracks.push({id:`skill-${key}`, label:skill.name, type:'skill', minValue:1, maxValue:skill.maxLevel, displayOrder:tracks.length, storage:{field:'skillLevels', key}});}
    }
    for (const track of rules.progressionTracks.slice(0,1)) {tracks.push({id:track.id, label:track.label, type:'enhancement', minValue:0, maxValue:track.max, displayOrder:tracks.length, storage:{field:'progression', key:track.id}});}
    return tracks;
}
export function setCharacterTrack(state: ControlValues, track: ProgressionTrackDefinition, value: number): void {
    const storage = track.storage ?? (track.type === 'level' ? {field:'level' as const} : track.type === 'ascension' ? {field:'ascensionRank' as const} : null);
    if (storage?.field === 'level') {state.level = value;}
    else if (storage?.field === 'ascensionRank') {state.ascensionRank = value;}
    else if (storage) {(state[storage.field] ??= {})[storage.key!] = value;}
    else if (track.type === 'unlock') {(state.nodeStates ??= {})[track.id] = {unlocked:value === 1};}
    else {(state.trackValues ??= {})[track.id] = value;}
}
export function requiredPromotion(rules: CharacterRules, level: number): number | null {
    if (!rules.ascensionRanks?.length) {return level <= rules.levelCap ? 0 : null;}
    const rank = rules.ascensionRanks.findIndex(rank => level <= rank.levelCap);
    return rank < 0 ? null : rank;
}
/** Omitted goals must not inflate completion when a character is already invested. */
export function trackGoalPercent(build: CharacterProgress, rules: CharacterRules, tracks: ProgressionTrackDefinition[]): number {
    const goal = build.target;
    if (!goal) {return 0;}
    const current = controlValues(build,rules);
    const target = controlValues(build,rules,true);
    const goals = tracks.filter(track => {
        switch (track.type) {
            case 'level': return goal.level !== globalThis.undefined;
            case 'ascension': return goal.ascensionRankId !== globalThis.undefined;
            case 'enhancement': return goal.enhancementRankId !== globalThis.undefined;
            case 'skill': return goal.skillLevels?.some(skill => skill.skillId === track.storage?.key);
            default: return false;
        }
    });
    if (!goals.length) {return 0;}
    const total = goals.reduce((sum, track) => {
        const from = characterTrackValue(current,track);
        const to = characterTrackValue(target,track);
        const min = trackMinimum(track);
        return sum + (from >= to ? 1 : Math.max(0,(from-min)/(to-min)));
    },0);
    return Math.round(total / goals.length * 100);
}
export function progressionCap(rules: CharacterRules, state: ControlValues, track: ProgressionTrackDefinition): number {
    const rank = rules.ascensionRanks?.[state.ascensionRank ?? 0];
    if (track.type === 'level' || track.storage?.field === 'level') {return Math.min(trackMaximum(track), rank?.levelCap ?? rules.levelCap);}
    if (track.storage?.field === 'skillLevels') {return Math.min(trackMaximum(track), rank?.skillLevelCap ?? trackMaximum(track));}
    return trackMaximum(track);
}

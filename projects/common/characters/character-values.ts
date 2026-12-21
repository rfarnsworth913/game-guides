import type { CharacterProgress, CharacterProgression } from '@lib/types/character-progress.type';
import type { WorkspaceCharacterRules as Rules } from '@lib/types/workspace.type';
import type { ControlValues, ProgressionTrackDefinition } from '@lib/types/progression-control.type';

export function rankIndex(id?: string, rules?: Rules): number {
    if (!id) {return 0;}
    if (rules) {return rules.ascensionRanks?.findIndex((rank, index) => (rank.id ?? 'rank-' + index) === id) ?? -1;}
    return /^rank-\d+$/.test(id) ? Number(id.slice(5)) : -1;
}

/** Resolve omitted targets for numeric inputs only. Never persist the projection. */
export function controlValues(build: CharacterProgress, rules?: Rules, target = false): ControlValues {
    const current = build.current;
    const goal = target ? build.target : globalThis.undefined;
    const enhancement = rules?.progressionTracks[0];
    return {
        level: goal?.level ?? current.level,
        ascensionRank: rankIndex(goal?.ascensionRankId ?? current.ascensionRankId, rules),
        skillLevels: Object.fromEntries([...current.skillLevels, ...goal?.skillLevels ?? []].map(s => [s.skillId, s.level])),
        progression: enhancement ? {[enhancement.id]: goal?.enhancementRankId ?? current.enhancementRankId ?? 0} : {},
    };
}

export function writeTrack(state: Partial<CharacterProgression>, track: ProgressionTrackDefinition, value: number, rules: Rules): void {
    const field = track.storage?.field ?? track.type;
    if (field === 'level') {state.level = value;}
    else if (field === 'ascensionRank' || field === 'ascension') {
        state.ascensionRankId = rules.ascensionRanks?.[value]?.id ?? 'rank-' + value;
    } else if (field === 'skillLevels' && track.storage?.key) {
        const skillId = track.storage.key;
        const skills = state.skillLevels ??= [];
        const skill = skills.find(s => s.skillId === skillId);
        if (skill) {skill.level = value;} else {skills.push({skillId,level:value});}
    } else if (field === 'progression' || field === 'enhancement') {state.enhancementRankId = value;}
}

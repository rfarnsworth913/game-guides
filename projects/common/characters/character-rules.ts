import type { WorkspaceCharacterRules as CharacterRules } from '@lib/types/workspace.type';

/** Conservative protection for shared definitions: account progress may exist outside the loaded catalog. */
export function characterRulesCompatibility(previous: CharacterRules | undefined, next: CharacterRules): string[] {
    if (!previous) {return [];}
    const issues: string[] = [];
    if (next.levelCap < previous.levelCap || previous.progressionTracks.some(old => {
        const track = next.progressionTracks.find(track => track.id === old.id);
        return !track || track.max < old.max;
    }) || previous.equipmentSlots.some(old => {
        const slot = next.equipmentSlots.find(slot => slot.id === old.id);
        return !slot || slot.limit < old.limit;
    }) || (previous.ascensionRanks ?? []).some((old, index) => {
        const rank = next.ascensionRanks?.[index];
        return !rank || rank.levelCap < old.levelCap || rank.skillLevelCap < old.skillLevelCap;
    })) {issues.push('Reducing existing progression/equipment limits or removing slots/ranks requires an explicit migration.');}
    return issues;
}

import type { ProgressionTrackDefinition, ControlValues } from '@lib/types/progression-control.type';
import { trackAllows, trackMinimum } from '@common/characters/character-extension';

export function characterTrackValue(state: ControlValues, track: ProgressionTrackDefinition): number {
    const binding = track.storage ?? (track.type === 'level' ? { field: 'level' as const } : track.type === 'ascension' ? { field: 'ascensionRank' as const } : null);
    if (binding) {
        if (binding.field === 'level') {return state.level;}
        if (binding.field === 'ascensionRank') {return state.ascensionRank ?? 0;}
        return state[binding.field]?.[binding.key!] ?? trackMinimum(track);
    }
    return track.type === 'unlock' ? Number(state.nodeStates?.[track.id]?.unlocked ?? false) : state.trackValues?.[track.id] ?? trackMinimum(track);
}
const bound = (track: ProgressionTrackDefinition) => !!track.storage || track.type === 'level' || track.type === 'ascension';



export type EquipmentProgressIssue = { trackId: string; state: 'current' | 'target'; message: string };
/** Invested numeric values and independent unlock nodes share dependency checking. */
export function equipmentProgressIssues(collection: ControlValues & {target?: ControlValues}, tracks: ProgressionTrackDefinition[]): EquipmentProgressIssue[] {
    const byId = new Map(tracks.map(track => [track.id, track]));
    const issues: EquipmentProgressIssue[] = [];
    const amount = (state: ControlValues, id: string): number => {
        const track = byId.get(id);
        return track ? characterTrackValue(state, track) : state.trackValues?.[id] ?? Number(state.nodeStates?.[id]?.unlocked ?? false);
    };
    const check = (state: ControlValues, kind: 'current' | 'target') => {
        for (const id of new Set([...Object.keys(state.trackValues ?? {}), ...Object.keys(state.nodeStates ?? {}), ...tracks.filter(bound).map(track => track.id)])) {
            const track = byId.get(id), value = amount(state, id);
            const fail = (message: string) => {
                issues.push({ trackId: id, state: kind, message });
            };
            if (!track) {fail('This track is not in the equipment configuration.'); continue;}
            if ((bound(track) && state.trackValues?.[id] !== globalThis.undefined) || (track.type === 'unlock' && state.trackValues?.[id] !== globalThis.undefined) || (track.type !== 'unlock' && state.nodeStates?.[id] !== globalThis.undefined) || !trackAllows(track, value)) {fail('Value or node type is outside the configured progression rules.'); continue;}
            if (value > trackMinimum(track) && (track.dependencies ?? []).some(dependency => amount(state, dependency.trackId) < dependency.requiredValue)) {fail('Progression prerequisites have not been met.');}
            if (kind === 'target' && value < amount(collection, id)) {fail('A target cannot be below current invested progression.');}
        }
    };
    check(collection, 'current');
    if (collection.target) {
        const target = { ...collection.target, trackValues: { ...collection.trackValues, ...collection.target.trackValues }, nodeStates: { ...collection.nodeStates, ...collection.target.nodeStates } };
        check(target, 'target');
    }
    return issues;
}

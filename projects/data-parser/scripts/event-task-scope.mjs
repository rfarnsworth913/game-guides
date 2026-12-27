import { GAME_PROFILES } from '../src/sync/game-profiles.ts';

export function eventTaskScope(args) {
    const ids = [...new Set(args.filter(arg => arg.startsWith('--game=')).flatMap(arg => arg.slice(7).split(',')))].sort();
    const profiles = GAME_PROFILES.filter(profile => !ids.length || ids.includes(profile.id));
    if (!profiles.length || (ids.length && profiles.length !== ids.length) || args.includes('--game')) {
        throw new Error('Use --game= with registered game IDs.');
    }
    return {profiles, output: 'tmp/event-tasks/' + (ids.join(',') || 'all')};
}

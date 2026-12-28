import type { Options } from './runner';

export function weeklyReviewArgs(options: Options, args: string[], status = 0, saved: string[] = []): string[] | null {
    // A failed achievement or video check should not suppress discovery for saved event catalogs.
    if (status !== 0 && (status !== 1 || !saved.length)) {return null;}
    if (options.dryRun || options.replaySources || options.achievementsOnly || options.gearOnly ||
        options.storySourcesOnly || options.collectiblesOnly || options.videosOnly ||
        args.includes('--skip-event-tasks') || args.some(arg => arg === '--at' || arg.startsWith('--at='))) {
        return null;
    }
    const games = [...new Set(status === 1 ? saved : options.games)].sort();
    return games.length ? ['--live', '--game=' + games.join(',')] : ['--live'];
}

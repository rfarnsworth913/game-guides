import type { Options } from './runner';

export function weeklyReviewArgs(options: Options, args: string[]): string[] | null {
    if (options.dryRun || options.replaySources || options.achievementsOnly || options.gearOnly ||
        options.storySourcesOnly || options.collectiblesOnly || options.videosOnly ||
        args.includes('--skip-event-tasks') || args.some(arg => arg === '--at' || arg.startsWith('--at='))) {
        return null;
    }
    const games = [...new Set(options.games)].sort();
    return games.length ? ['--live', '--game=' + games.join(',')] : ['--live'];
}

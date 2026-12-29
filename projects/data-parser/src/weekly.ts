import { spawnSync } from 'node:child_process';
import { parseOptions, runCli } from './sync/runner';
import { weeklyReviewArgs } from './sync/weekly-review';

async function runWeekly(args: string[]): Promise<number> {
    const syncArgs = args.filter(arg => arg !== '--skip-event-tasks');
    const options = parseOptions(syncArgs);
    const saved: string[] = [];
    const status = await runCli(syncArgs, game => saved.push(game));
    const review = weeklyReviewArgs(options, args, status, saved);
    const codes = weeklyReviewArgs(options, args.filter(arg => arg !== '--skip-event-tasks'), status, saved);
    const codeStatus = codes ? spawnSync(process.execPath, [
        '--use-system-ca', '--import', 'tsx', 'projects/data-parser/scripts/redemption-codes.mjs',
        ...codes.filter(arg => arg.startsWith('--game='))
    ], {stdio: 'inherit'}).status ?? 1 : 0;
    if (!review) {return status || codeStatus;}
    console.log('Reviewing event objectives against the refreshed catalog.');
    const child = spawnSync(process.execPath, [
        '--import', 'tsx', 'projects/data-parser/scripts/review-event-tasks.mjs', '--publish', ...review
    ], {stdio: 'inherit'});
    if (child.error) {throw child.error;}
    return status || codeStatus || (child.status ?? 1);
}

runWeekly(process.argv.slice(2)).then(code => {process.exitCode = code;}).catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
});

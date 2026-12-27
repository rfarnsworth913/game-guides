import { describe, expect, it } from 'vitest';
import { parseOptions } from './runner';
import { weeklyReviewArgs } from './weekly-review';

describe('weekly objective discovery', () => {
    const review = (...args: string[]) => weeklyReviewArgs(parseOptions(args), args);
    it('reviews all games or just the requested event catalogs', () => {
        expect(review()).toEqual(['--live']);
        expect(review('--events-only', '--game=zzz,fgo')).toEqual(['--live', '--game=fgo,zzz']);
    });
    it('avoids live discovery for historic runs, previews and unrelated sources', () => {
        for (const flag of ['--dry-run', '--at=2026-01-01', '--gear-only', '--achievements-only',
            '--collectibles-only', '--videos-only', '--story-sources-only']) {
            expect(review(flag)).toBeNull();
        }
        expect(weeklyReviewArgs(parseOptions([]), ['--skip-event-tasks'])).toBeNull();
    });
});

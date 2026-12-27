import assert from 'node:assert/strict';
import test from 'node:test';
import { walkthrough } from './fgo-walkthrough.mjs';

test('preserves separate episode unlocks and ignores navigation and time gates', () => {
    const result = walkthrough(`
        <h2>Walkthrough - Day 4 (Ep4: 12/27/2026 20:00 / Ep5: 12/28/2026 14:00 PST)</h2>
        <table><tr><td>Quick Navigation</td></tr></table>
        <table><tr><th>#</th><th>Quest</th></tr>
        <tr><td>19</td><td>Ep4-1(5 AP)</td></tr>
        <tr><td>24</td><td>Ep5-1(0 AP)</td></tr>
        <tr><td>25</td><td>Free: Example</td></tr>
        <tr><td>Time Gate</td><td>Next unlock</td></tr></table>`, 'https://grandorder.gamepress.gg/p/example');
    assert.deepEqual(result.rows.map(row => row.candidate.context?.startDate),
        ['2026-12-27T20:00:00-08:00', '2026-12-28T14:00:00-08:00', undefined]);
    assert.equal(result.rows[2].needsTimingReview, true);
    assert.deepEqual(result.rows.map(row => row.candidate.contentType), ['Story', 'Story', 'Limited']);
});

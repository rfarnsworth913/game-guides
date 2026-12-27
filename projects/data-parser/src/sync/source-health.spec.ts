import { expect, it } from 'vitest';
import { canonicalWikiUrl } from '@lib/constants/wiki-domains';
import { evaluateHealth, checkDestination } from './source-health';
import type { GameReport } from './types';

const empty = { emptySince: {}, issues: [] };
const report: GameReport = { game: 'wuwa', name: 'Wuthering Waves', status: 'ok', dynamic: 0, recurring: 0, errors: [],
    sources: [{ id: 'Events', url: 'https://wutheringwaves.wiki.gg/wiki/Event', status: 'ok', count: 0 }] };

it('flags omitted event dates even when other rows were imported and clears corrected rows', () => {
    const skipped = [{title:'Northward to Peril',period:'2026-07-10 – 2026-04-16',reason:'Missing or invalid start/end dates'}];
    const source = {...report.sources[0],count:10};
    const health = evaluateHealth({...report,sources:[{...source,skipped}]},new Date(),empty);
    expect(health.issues[0].detail).toContain(skipped[0].period);
    expect(evaluateHealth({...report,sources:[source]},new Date(),health).issues).toEqual([]);
});

it('only rewrites exact retired wiki hosts and retains article fragments', () => {
    expect(canonicalWikiUrl('https://acecombat.fandom.com/wiki/Aces?a=1#A')).toBe('https://acecombat.wiki.gg/wiki/Aces?a=1#A');
    expect(canonicalWikiUrl('https://wutheringwaves.fandom.com/wiki/Event')).toBe(report.sources[0].url);
    const other = 'https://acecombat.fandom.com.example/wiki/Aces';
    expect(canonicalWikiUrl(other)).toBe(other);
    expect(() => checkDestination(other, report.sources[0].url)).toThrow(/Unexpected redirect/);
    checkDestination('https://www.example.com', 'https://example.com/wiki');
});

it('requires a full week of empty results and clears a recovered listing', () => {
    const first = evaluateHealth(report, new Date('2026-12-01'), empty);
    expect(first.issues).toHaveLength(0);
    const later = evaluateHealth(report, new Date('2026-12-08'), first);
    expect(later.issues[0].status).toBe('needs-review');
    const restored = {...report, sources: [{...report.sources[0], count: 1}]};
    expect(evaluateHealth(restored, new Date('2026-12-09'), later)).toEqual(empty);
});

it('flags stale patches and keeps raw parser errors private', () => {
    const now = new Date('2026-12-18');
    const version = {title: '1.0', url: report.sources[0].url, releaseDate: '2026-08-01'};
    expect(evaluateHealth({...report, version, sources: [{...report.sources[0], id: 'Version'}]}, now, empty).issues[0].detail).toContain('70 days');
    const failed = evaluateHealth({...report, sources: [{...report.sources[0], status: 'failed', error: 'private path'}]}, now, empty);
    expect(failed.issues[0].detail).not.toContain('private path');
});

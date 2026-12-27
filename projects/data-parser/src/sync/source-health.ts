import { createHash } from 'node:crypto';
import { mkdir, readFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ContentReviewRow } from '@lib/types/content-review.type';
import type { GameReport } from './types';
import { writeRunReport } from './run-report';

type Health = { emptySince: Record<string, string>; issues: ContentReviewRow[] };
const day = 86400000;

export function checkDestination(requested: string, actual: string): void {
    const host = (value: string) => new URL(value).hostname.replace(/^www\./, '');
    if (host(requested) !== host(actual)) {
        throw new Error('Unexpected redirect to ' + host(actual));
    }
}

export function evaluateHealth(report: GameReport, now: Date, previous: Health): Health {
    const next: Health = { emptySince: { ...previous.emptySince }, issues: [...previous.issues] };
    for (const source of report.sources) {
        const id = 'health-' + createHash('sha256').update(JSON.stringify([report.game, source.id, source.url])).digest('hex').slice(0, 24);
        next.issues = next.issues.filter(row => row.id !== id);
        Reflect.deleteProperty(next.emptySince, id);
        let detail = '';
        if (source.status === 'failed') {
            detail = source.error?.match(/^Unexpected redirect to [a-z0-9.-]+$/i)?.[0] ?? 'Source could not be read or parsed. Check the weekly parser report.';
            if (previous.emptySince[id]) { next.emptySince[id] = previous.emptySince[id]; }
        } else if (source.skipped?.length) {
            detail = source.skipped.map(row => row.title + ' (' + row.period + ') — ' + row.reason).join(' · ');
        } else if (source.id === 'Version' && report.version) {
            const released = new Date(report.version.releaseDate ?? '').getTime();
            if (!Number.isFinite(released)) { detail = 'No release date could be verified.'; }
            else if (now.getTime() - released >= 70 * day) {
                detail = 'Latest release is at least 70 days old (' + report.version.releaseDate + '). Check the release schedule.';
            }
        } else if (['Events', 'Banners'].includes(source.id) && source.count === 0) {
            const since = previous.emptySince[id] ?? now.toISOString();
            next.emptySince[id] = since;
            if (now.getTime() - Date.parse(since) >= 7 * day) {
                detail = 'No current or upcoming entries found since ' + since.slice(0, 10) + '. Check for a new listing or a schedule gap.';
            }
        }
        if (detail) {
            const url = source.url.replace('{year}', String(now.getUTCFullYear()));
            next.issues.push({ id, gameId: report.game, gameName: report.name, category: 'Source health',
                title: source.id + ' - ' + new URL(url).hostname, url, sourceUrl: url, system: 'weekly-parser',
                capturedAt: now.toISOString(), status: source.status === 'failed' ? 'failed' : 'needs-review', detail });
        }
    }
    return next;
}

export async function saveHealth(report: GameReport, now: Date): Promise<void> {
    const path = fileURLToPath(new URL('../../../../tmp/parser-sync/source-health/' + report.game + '.json', import.meta.url));
    await mkdir(dirname(path), { recursive: true });
    const previous = await readFile(path, 'utf8').catch((error: NodeJS.ErrnoException) => {
        if (error.code !== 'ENOENT') { throw error; }
        return '{"emptySince":{},"issues":[]}';
    });
    await writeRunReport(path, evaluateHealth(report, now, JSON.parse(previous) as Health));
}

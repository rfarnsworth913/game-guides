import { checkDestination } from "./source-health";
import type { DataFile, Event, Version } from "@lib/types";
import type { EventExtraction } from "./extract";
import { readSource } from "./source-adapters";
import { recurringEvents } from "./recurring-events";
import type { GameProfile, GameReport, ImportService, SourcePage } from "./types";
import { durationCandidates, enrichEndfieldEvents } from './endfield-event-details';
import { enrichGenshinEvents } from './genshin-event-types';
import { isImportedBattlePass } from '@common/events/event-classification';
import { enrichWuwaEvents } from './wuwa-event-types';
import { enrichZzzEvents } from './zzz-event-types';
import { RateLimited } from './retry-queue';

type CategoryReader = (page: SourcePage, incoming: Event[], stored: Event[], read: (url: string) => Promise<SourcePage>,
    now: Date, queued?: (url: string) => boolean) => ReturnType<typeof enrichZzzEvents>;
const categoryReaders = new Map<string, CategoryReader>([
    ['genshin', enrichGenshinEvents],
    ['wuwa', enrichWuwaEvents],
    ['zzz', enrichZzzEvents],
]);

type Dependencies = {
    queued?: (url: string) => boolean;
    read: (url: string) => Promise<SourcePage>;
    json: (url: string) => Promise<unknown>;
    service?: ImportService;
    onEventsSaved?: (game: string) => void;
};
export async function jsonSource (url: string): Promise<unknown> {
    let last: unknown;
    for (let attempt = 0; attempt < 3; attempt++) {
        try {
            const response = await fetch(url, { signal: AbortSignal.timeout(30_000), headers: { Accept: "application/json" } });
            checkDestination(url, response.url || url);
            if (response.status === 429) { throw new RateLimited(url, response.headers.get('retry-after') ?? globalThis.undefined); }
            if (!response.ok) { throw new Error(`HTTP ${response.status} at ${url}.`); }
            return await response.json() as unknown;
        } catch (error) {
            if (error instanceof RateLimited || (error instanceof Error && error.message.startsWith("Unexpected redirect"))) { throw error; }
            last = error;
            if (attempt < 2) { await new Promise((resolve) => { setTimeout(resolve, 1000 * (attempt + 1)); }); }
        }
    }
    throw last;
}

/** All adapters use the same staged, non-destructive import and explicit per-source outcomes. */
export class GameSync {
    constructor (private readonly profile: GameProfile, private readonly config: DataFile, private readonly dependencies: Dependencies) {}

    async run (now: Date, months = 2): Promise<GameReport> {
        const report: GameReport = { game: this.profile.id, name: this.profile.name, status: "ok", recurring: 0, dynamic: 0, sources: [], errors: [] };
        const scheduled = recurringEvents(this.profile, now, months);
        const dynamic: Array<Event> = [];
        let version: Version | null = null;
        let versionPage: SourcePage | undefined;
        let eventPage: SourcePage | undefined;
        const enrich = categoryReaders.get(this.profile.id);
        const stored = this.profile.id === 'endfield' || enrich ? await this.dependencies.service?.storedEvents?.(this.profile.name) ?? [] : [];
        const sources = [...new Map(this.config.sourceList.map(source => [`${source.id}\n${source.url}`, source])).values()];
        for (const configured of sources) {
            const source = { ...configured, url: configured.url.replace(/\{year\}|%7Byear%7D/gi, String(now.getUTCFullYear())) };
            let events: EventExtraction | null = null;
            try {
                const result = await readSource(this.profile, source, now, this.dependencies, stored, eventPage);
                if (result.version) {version = result.version;}
                if (result.versionPage) { versionPage = result.versionPage; }
                if (result.eventPage) { eventPage = result.eventPage; }
                events = result.events;
                if (events) {
                    if (!events.recognizedTables) { throw new Error("No event schedule recognized; stored events were not cleared."); }
                    if (!events.events.length && events.undated) { throw new Error(`${events.undated} event rows have missing or invalid dates; no reliable schedule extracted.`); }
                    if (events.undated) { report.status = "failed"; report.errors.push(`${source.id}: ${events.undated} undated/invalid rows omitted; dates must be confirmed.`); }
                    dynamic.push(...events.events);
                }
                report.sources.push({ id: source.id, url: source.url, status: "ok", count: events?.events.length ?? (version ? 1 : 0), skipped: events?.skipped });
            } catch (error) {
                report.sources.push({ id: source.id, url: source.url, status: "failed", count: 0, error: error instanceof Error ? error.message : String(error), skipped: events?.skipped });
                report.status = "failed";
            }
        }
        if (!version && !this.profile.recurringOnly) { report.status = "failed"; report.errors.push("Current version could not be confirmed; previous version remains unchanged."); }
        const failedDetailIds = new Set<string>();
        if (enrich && eventPage) {
            const details = await enrich(eventPage, dynamic, stored, this.dependencies.read, now, this.dependencies.queued);
            dynamic.splice(0, dynamic.length, ...details.events);
            report.sources.push(...details.outcomes);
            for (const outcome of details.outcomes.filter(item => item.status === 'failed')) {
                report.status = 'failed';
                report.errors.push(`${outcome.id}: ${outcome.error}`);
            }
        }
        if (this.profile.id === 'endfield') {
            const backfill = new Set<string>();
            for (const event of durationCandidates(stored, eventPage, now)) {
                if (!dynamic.some(item => item.id === event.id)) {
                    backfill.add(event.id);
                    dynamic.push(event);
                }
            }
            const details = await enrichEndfieldEvents(dynamic, this.dependencies.read, this.profile.resetClock.utcOffset, versionPage, backfill);
            dynamic.splice(0, dynamic.length, ...details.events);
            report.sources.push(...details.outcomes);
            for (const outcome of details.outcomes.filter(item => item.status === 'failed')) {
                report.status = 'failed'; report.errors.push(`${outcome.id}: ${outcome.error}`);
            }
            for (const id of details.failedIds) { failedDetailIds.add(id); }
        }
        // Configured reset cycles own their boundaries. Source pages often give the
        // next reset date as the end, while our calendar uses inclusive end dates.
        const cycleKey = (event: Event) => JSON.stringify([event.name.trim().toLowerCase(), event.schedule.startDate]);
        const resetCycles = new Set(scheduled.map(cycleKey));
        const activities = dynamic.filter(event => !resetCycles.has(cycleKey(event)) && !isImportedBattlePass(this.profile.id,event));
        const events = [...new Map([...scheduled, ...activities].map(event => [JSON.stringify([event.name, event.schedule.startDate, event.schedule.endDate]), event])).values()];
        report.recurring = scheduled.length;
        report.dynamic = events.length - scheduled.length;
        report.version = version ?? globalThis.undefined;
        report.events = events;
        if (this.dependencies.service) {
            try {
                if (version) { await this.dependencies.service.updateVersion(this.profile.name, version); }
                const verifiedEvents = events.filter(event => !failedDetailIds.has(event.id));
                if (verifiedEvents.length) {
                    await this.dependencies.service.addRecords(this.profile.name, "events", verifiedEvents);
                    if (report.sources.some(source => source.id === 'Events' && source.status === 'ok')) {
                        this.dependencies.onEventsSaved?.(this.profile.id);
                    }
                }
            } catch (error) {
                report.status = "failed"; report.errors.push(error instanceof Error ? error.message : String(error));
            }
        }
        return report;
    }
}

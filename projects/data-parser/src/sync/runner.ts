import { canonicalWikiUrl } from "@lib/constants/wiki-domains";
import { saveHealth } from "./source-health";
import { GEAR_SOURCES } from "@lib/constants/gear-sources.constants";
import { reviewGear } from "./gear-review";
import { syncAchievements } from './achievement-source';
import { getAchievementSource } from '@lib/constants/achievement-sources.constants';
import { downloadGearIcon } from "./gear-icons";
import { videosOnlyReview } from "@common/quests/youtube-review-policy";
import { STORY_PAGE_SOURCES } from "@lib/constants/story-page-sources.constants";
import { reviewStorySource } from "./story-source-review";
import { collectibleSources, reviewCollectibles } from "./collectible-review";
import { readSource } from "./source-adapters";
import { YOUTUBE_STORY_SOURCES } from "./youtube-sources";
import { SourceArchive } from './source-archive';
import { mkdir, open, readdir, readFile, unlink } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";
import { SchemaValidator } from "../services/schema-validator";
import { DataService } from "../services/data-service";
import { GAME_PROFILES } from "./game-profiles";
import { BrowserSource } from "./browser-source";
import { GameSync, jsonSource } from "./game-sync";
import type { DataFile } from "@lib/types";
import type { GameReport } from "./types";
import { writeRunReport } from "./run-report";
import { cooldown, RetryQueue } from './retry-queue';
import { setTimeout as pause } from 'node:timers/promises';
import { reviewEndfieldVideos } from "./youtube-story-review";

export type Options = { eventsOnly?: boolean; achievementsOnly?: boolean; skipGearIcons?: boolean; gearOnly?: boolean; storySourcesOnly?: boolean; initialHistory?: boolean; collectiblesOnly?: boolean; videoSource?: string; videoMode?: "incremental" | "full"; videosOnly?: boolean; captureSources?: string; replaySources?: string; games: Array<string>; dryRun: boolean; months: number; now: Date; report: string; headless: boolean; browser: "chrome" | "chromium" };
export function parseOptions (args: Array<string>): Options {
    const mode = process.env["PARSER_HEADLESS"] ?? "true";
    if (!["true", "false"].includes(mode)) {throw new Error("PARSER_HEADLESS must be true or false.");}
    const options: Options = { games: [], dryRun: false, months: 2, now: new Date(), report: resolve("tmp/parser-sync/report.json"), headless: mode === "true", browser: "chrome" };
    for (let index = 0; index < args.length; index++) {
        const [key, inline] = args[index].split("=", 2);
        if (key === '--events-only') { options.eventsOnly = true; continue; }
        if (key === '--achievements-only') { options.achievementsOnly = true; continue; }
        if (key === "--gear-only") { options.gearOnly = true; continue; }
        if (key === "--skip-gear-icons") { options.skipGearIcons = true; continue; }
        if (key === "--story-sources-only") { options.storySourcesOnly = true; continue; }
        if (key === "--collectibles-only") { options.collectiblesOnly = true; continue; }
        if (key === "--initial-history") { options.initialHistory = true; options.videoMode = "full"; continue; }
        if (key === "--full-history") { options.videoMode = "full"; continue; }
        if (key === "--videos-only") { options.videosOnly = true; continue; }
        if (key === "--dry-run") { options.dryRun = true; continue; }
        if (key === "--headed") { options.headless = false; continue; }
        if (key === "--headless") { options.headless = true; continue; }
        if (!["--game", "--months", "--at", "--report", "--browser", "--capture-sources", "--replay-sources", "--video-source"].includes(key)) { throw new Error(`Unknown option ${key}.`); }
        const value = inline ?? args[++index];
        if (!value || value.startsWith("--")) { throw new Error(`Missing value for ${key}.`); }
        if (key === "--video-source") { options.videoSource = value; }
        if (key === "--capture-sources") {options.captureSources = resolve(value);}
        if (key === "--replay-sources") {options.replaySources = resolve(value);}
        if (key === "--game") { options.games.push(...value.split(",")); }
        if (key === "--months") { options.months = Number(value); }
        if (key === "--at") { options.now = new Date(value); }
        if (key === "--report") { options.report = resolve(value); }
        if (key === "--browser") {
            if (value !== "chrome" && value !== "chromium") {throw new Error("--browser must be chrome or chromium.");}
            options.browser = value;
        }
    }
    if (!Number.isFinite(options.now.getTime()) || !Number.isInteger(options.months) || options.months < 1 || options.months > 12) { throw new Error("Invalid --at date or --months (1–12)."); }
    for (const game of options.games) { if (!GAME_PROFILES.some(profile => profile.id === game)) { throw new Error(`Unsupported game ${game}; FFXIV is intentionally excluded.`); } }
    if (options.videoSource && !YOUTUBE_STORY_SOURCES.some(source => source.id === options.videoSource)) { throw new Error("Unknown --video-source."); }
    if (options.videoSource && options.games.length && !options.games.includes(YOUTUBE_STORY_SOURCES.find(source => source.id === options.videoSource)!.gameId)) {
        throw new Error("--video-source does not belong to the selected game.");
    }
    if (options.captureSources && options.replaySources) {throw new Error('Choose capture or replay, not both.');}
    if (options.replaySources && !options.dryRun) {throw new Error('Source replay requires --dry-run; archived data must not overwrite live game data.');}
    if ([options.eventsOnly, options.achievementsOnly, options.gearOnly, options.collectiblesOnly, options.videosOnly, options.storySourcesOnly].filter(Boolean).length > 1) { throw new Error("Choose only one focused source mode."); }
    return options;
}

export async function runCli (args = process.argv.slice(2), onEventsSaved?: (game: string) => void): Promise<number> {
    const options = parseOptions(args);
    const executablePath = options.replaySources ? globalThis.undefined : process.env["PARSER_BROWSER_EXECUTABLE"] ?? (options.browser === "chrome" ? await puppeteer.executablePath() : globalThis.undefined);
    const configFolder = fileURLToPath(new URL("../../config/", import.meta.url));
    const configs: Map<string, DataFile> = new Map();
    const errors: Array<string> = [];
    for (const name of (await readdir(configFolder)).filter(name => name.endsWith(".json")).sort()) {
        try {
            const parsed: unknown = JSON.parse(await readFile(resolve(configFolder, name), "utf8"));
            if (!SchemaValidator.validate(parsed)) { throw new Error(SchemaValidator.errors(parsed).join(" ")); }
            const config = parsed;
            // Legacy name-only configurations remain readable; new configurations use gameId.
            const id = config.gameId ?? GAME_PROFILES.find(profile => profile.name === config.id)?.id;
            if (!id || !GAME_PROFILES.some(profile => profile.id === id)) {throw new Error(`Unsupported configuration ${config.id}.`);}
            if (configs.has(id)) {throw new Error(`Duplicate game configuration: ${id}.`);}
            configs.set(id, { ...config, sourceList: config.sourceList.map(source => ({ ...source, url: canonicalWikiUrl(source.url) })) });
        } catch (error) { errors.push(`${name}: ${error instanceof Error ? error.message : String(error)}`); }
    }
    const collectibleRegistry = await collectibleSources();
    const globalVideos = !options.games.length && !options.eventsOnly && !options.achievementsOnly && !options.gearOnly && !options.collectiblesOnly && !options.storySourcesOnly && YOUTUBE_STORY_SOURCES.some(source => source.gameId === "global" && (!options.videoSource || source.id === options.videoSource));
    const profiles = [...GAME_PROFILES, ...(globalVideos ? [{ ...GAME_PROFILES[0], id: "global", name: "Various Games" }] : [])].filter(profile => (!options.games.length || options.games.includes(profile.id)) && (!options.achievementsOnly || !!getAchievementSource(profile.id)) && (!options.gearOnly || GEAR_SOURCES.some(source => source.gameId === profile.id)) && (!options.videosOnly || YOUTUBE_STORY_SOURCES.some(source => source.gameId === profile.id && (!options.videoSource || source.id === options.videoSource))) && (!options.collectiblesOnly || collectibleRegistry.some(source => source.gameId === profile.id)) && (!options.storySourcesOnly || STORY_PAGE_SOURCES.some(source => source.gameId === profile.id)));
    await mkdir(dirname(options.report), { recursive: true });
    const lockPath = process.env["PARSER_LOCK_PATH"] ?? fileURLToPath(new URL("../../.weekly-sync.lock", import.meta.url));
    const lock = await open(lockPath, "wx").catch((error: NodeJS.ErrnoException) => {
        if (error.code !== "EEXIST") { throw error; }
        throw new Error("Another parser job is running, or .weekly-sync.lock remains from an interrupted run. Check the recorded PID before removing it.");
    });
    await lock.writeFile(JSON.stringify({ pid: process.pid, started: new Date().toISOString() }));
    const headless = options.headless && !profiles.some(profile => ["silver-palace", "wuwa", "zzz"].includes(profile.id));
    const queuePath = resolve('tmp/parser-sync/retry-queue.json');
    const queue = new RetryQueue(queuePath);
    const retries: Array<{urls: string[]; report: GameReport; run: (target: GameReport) => Promise<void>}> = [];
    const shutdown = new AbortController();
    const browser = new BrowserSource(headless, 45_000, {
        retryQueue: queue,
        navigationDelay: { min: 30_000, max: 60_000 },
        paginationDelay: { min: 10_000, max: 15_000 },
        executablePath, diagnosticsDirectory: join(dirname(options.report), "browser-errors"),
        snapshotsDirectory: join(dirname(options.report), "source-pages"),
    });
    const reports: Array<GameReport> = [];
    let interrupted = false;
    const checkpoint = async (complete = false, success = false) => {
        await writeRunReport(options.report, {
            startedFor: options.now.toISOString(),
            finished: complete ? new Date().toISOString() : null,
            checkpoint: new Date().toISOString(),
            complete,
            months: options.months,
            dryRun: options.dryRun,
            captureSources: options.captureSources,
            replaySources: options.replaySources,
            eventsOnly: !!options.eventsOnly,
            skipGearIcons: !!options.skipGearIcons,
            headless,
            browser: process.env["PARSER_BROWSER_EXECUTABLE"] ? "custom executable" : options.browser,
            success: complete && success,
            interrupted,
            retryQueue: queue.pending(),
            errors,
            games: reports
        });
    };
    const stop = () => { interrupted = true; shutdown.abort(); browser.close().catch((error) => { console.error("Browser shutdown failed:", String(error)); }); };
    process.once("SIGINT", stop); process.once("SIGTERM", stop);
    try {
        if (!options.replaySources) {
            await mkdir(dirname(queuePath), {recursive: true});
            await queue.load();
        }
        await checkpoint();
        for (const profile of profiles) {
            if (interrupted) { break; }
            const config = configs.get(profile.id);
            if (profile.id !== "global" && !config) { errors.push(`${profile.name}: missing parser configuration.`); continue; }
            if (profile.id !== "global" && !profile.recurringOnly && !config?.sourceList.some(source => source.id === "Version")) { errors.push(`${profile.name}: a Version source is required.`); continue; }
            let service: DataService | undefined;
            try {
                if (!options.dryRun) { service = new DataService(profile.id); await service.connect(); }
                const live = {read: browser.read.bind(browser), json: (url: string) => queue.request(url, () => jsonSource(url))};
                const archiveDirectory = options.captureSources ?? options.replaySources;
                const sources = archiveDirectory ? new SourceArchive(archiveDirectory, profile.id, !!options.replaySources, live) : live;
                const eventUrls = new Set<string>();
                const syncEvents = (database?: DataService) => new GameSync(profile, config!, {
                    read: url => { eventUrls.add(url); return sources.read(url); },
                    json: url => { eventUrls.add(url); return sources.json(url); },
                    service: database, onEventsSaved, queued: url => queue.next(url) !== globalThis.undefined,
                }).run(options.now, options.months);
                const report: GameReport = profile.id === "global" || options.achievementsOnly || options.videosOnly || options.collectiblesOnly || options.storySourcesOnly || options.gearOnly
                    ? { game: profile.id, name: profile.name, status: "ok", recurring: 0, dynamic: 0, sources: [], errors: [] }
                    : await syncEvents(service);
                const urls = [...eventUrls].filter(url => queue.next(url) !== globalThis.undefined);
                if (urls.length) {
                    const sourceCount = report.sources.length;
                    const errorCount = report.errors.length;
                    retries.push({urls, report, run: async (target) => {
                        const database = options.dryRun ? globalThis.undefined : new DataService(profile.id);
                        try {
                            await database?.connect();
                            const updated = await syncEvents(database);
                            updated.sources.push(...target.sources.slice(sourceCount));
                            updated.errors.push(...target.errors.slice(errorCount));
                            if (updated.errors.length || updated.sources.some(item => item.status === 'failed')) {
                                updated.status = 'failed';
                            }
                            Object.assign(target, updated);
                            if (database && !shutdown.signal.aborted) { await saveHealth(target, options.now); }
                            console.log('Event retry', profile.name, target.status, target.dynamic, 'dynamic events');
                        } finally { await database?.disconnect(); }
                    }});
                }

                if (options.achievementsOnly || options.gearOnly || options.collectiblesOnly || options.storySourcesOnly && STORY_PAGE_SOURCES.some(source => source.gameId === profile.id && source.updatePolicy === "released-patch")) {
                    const versionSource = config!.sourceList.find(source => source.id === "Version")!;
                    const parsed = await readSource(profile, versionSource, options.now, sources);
                    if (parsed.version) { report.version = parsed.version; }
                }
                if (getAchievementSource(profile.id) && !options.eventsOnly && !options.gearOnly && !options.videosOnly && !options.collectiblesOnly && !options.storySourcesOnly) {
                    try {
                        if (!report.version) { throw new Error('No confirmed released patch available for achievements.'); }
                        const outcome = await syncAchievements(profile.id, report.version, options.now, {read:sources.read,
                            ...(service ? {previous:()=>service!.achievementPatchKey(),save:(categories,patchKey)=>service!.importAchievementCategories(categories,patchKey)} : {}),
                        });
                        report.sources.push({id:`${profile.id}-achievements`,url:getAchievementSource(profile.id)!.url,status:'ok',count:outcome.achievements});
                        await writeRunReport(join(dirname(options.report), `${profile.id}-achievements.json`), outcome);
                    } catch (error) {
                        report.status = 'failed';
                        report.sources.push({ id: profile.id + "-achievements", url: getAchievementSource(profile.id)!.url, status: "failed", count: 0, error: error instanceof Error ? error.message : String(error) });
                        report.errors.push(`${profile.id}-achievements: ${error instanceof Error ? error.message : String(error)}`);
                    }
                }
                if (profile.id !== "global" && !options.eventsOnly && !options.achievementsOnly && !options.gearOnly && !options.videosOnly && !options.collectiblesOnly) {
                    for (const source of STORY_PAGE_SOURCES.filter(source => source.gameId === profile.id)) {
                        try {
                            const review = await reviewStorySource(source, options.now, { read: sources.read,
                                ...(service ? { story: () => service!.storyForVideoReview(), previous: () => service!.previousStorySourceReview(source.id), save: review => service!.saveStorySourceReview(review) } : {}),
                            }, report.version);
                            (report.storySourceReviews ??= []).push(review);
                            report.sources.push({ id: source.id, url: source.url, status: "ok", count: review.items.length });
                            await writeRunReport(join(dirname(options.report), `${source.id}-review.json`), review);
                        } catch (error) {
                            report.status = "failed";
                            report.sources.push({ id: source.id, url: source.url, status: "failed", count: 0, error: error instanceof Error ? error.message : String(error) });
                            report.errors.push(`${source.id}: ${error instanceof Error ? error.message : String(error)}`);
                        }
                    }
                }
                if (profile.id !== "global" && !options.eventsOnly && !options.achievementsOnly && !options.gearOnly && !options.videosOnly && !options.storySourcesOnly) {
                    for (const source of collectibleRegistry.filter(source => source.gameId === profile.id)) {
                        try {
                            if (!report.version) { throw new Error("No confirmed released patch available."); }
                            const outcome = await reviewCollectibles(source, report.version, options.now, {
                                read: sources.read,
                                ...(service ? { previous: () => service!.previousCollectibleReview(source.id), catalog: () => service!.collectiblesForReview(), save: review => service!.saveCollectibleReview(review) } : {}),
                            });
                            (report.collectibleReviews ??= []).push(outcome);
                            report.sources.push({ id: source.id, url: source.url, status: "ok", count: outcome.review.items.length });
                            await writeRunReport(join(dirname(options.report), `${source.id}-collectible-review.json`), outcome);
                        } catch (error) {
                            report.status = "failed";
                            report.sources.push({ id: source.id, url: source.url, status: "failed", count: 0, error: error instanceof Error ? error.message : String(error) });
                            report.errors.push(`${source.id}: ${error instanceof Error ? error.message : String(error)}`);
                        }
                    }
                }
                if (!options.eventsOnly && !options.achievementsOnly && !options.videosOnly && !options.collectiblesOnly && !options.storySourcesOnly) {
                    for (const source of GEAR_SOURCES.filter(source => source.gameId === profile.id)) {
                        try {
                            if (!report.version) { throw new Error("No confirmed released patch available for gear."); }
                            const outcome = await reviewGear(source, report.version, options.now, {
                                read: sources.read,
                                ...(service ? { previous: () => service!.previousGearReview(source.id), catalog: () => service!.inventoryForGearReview(), save: review => service!.saveGearReview(review) } : {}),
                                ...(!options.dryRun && !options.skipGearIcons ? { icon: (url, item) => downloadGearIcon(source, url, item) } : {}),
                            });
                            (report.gearReviews ??= []).push(outcome);
                            report.sources.push({ id: source.id, url: source.url, status: "ok", count: outcome.review.items.length });
                            await writeRunReport(join(dirname(options.report), `${source.id}-gear-review.json`), outcome);
                        } catch (error) {
                            report.status = "failed";
                            report.sources.push({ id: source.id, url: source.url, status: "failed", count: 0, error: error instanceof Error ? error.message : String(error) });
                            report.errors.push(`${source.id}: ${error instanceof Error ? error.message : String(error)}`);
                        }
                    }
                }
                for (const videoSource of YOUTUBE_STORY_SOURCES.filter(source => !options.eventsOnly && !options.achievementsOnly && !options.gearOnly && !options.collectiblesOnly && !options.storySourcesOnly && source.gameId === profile.id && (!options.videoSource || source.id === options.videoSource))) {
                    if (interrupted) { break; }
                    try {
                        const savedReview = service ? await service.previousVideoReview(videoSource.url) : null;
                        const previous = savedReview ? videosOnlyReview(savedReview) : null;
                        if (options.initialHistory && previous?.fullHistoryScannedAt && previous.comparisonPerformed) {
                            (report.videoReviews ??= []).push(previous);
                            report.sources.push({ id: videoSource.description, url: videoSource.url, status: "ok", count: previous.videos.length });
                            console.log(`SKIP ${videoSource.id}: successful initial history already saved.`);
                            continue;
                        }
                        const videoReview = await reviewEndfieldVideos({ read: async (url, scan) => {
                            const videoLive = { read: (target: string, capture?: import("./browser-source").SourceCapture) => browser.read(target, capture, scan), json: jsonSource };
                            if (options.initialHistory && options.captureSources) {
                                try {
                                    const saved = await new SourceArchive(options.captureSources, profile.id, true, videoLive).read(url);
                                    if (saved.youtubeListing?.mode === "full" && saved.youtubeListing.reachedEnd) {
                                        console.log(`RESUME ${url}: complete listing capture reused.`);
                                        return saved;
                                    }
                                } catch { /* An unfinished listing must be fetched normally. */ }
                            }
                            return archiveDirectory ? new SourceArchive(archiveDirectory, profile.id, !!options.replaySources, videoLive).read(url) : videoLive.read(url);
                        },
                            ...(service ? { story: () => service!.storyForVideoReview(), previous: () => service!.previousVideoReview(videoSource.url), save: review => service!.saveVideoReview(review) } : {}),
                        }, options.now, options.videoMode ?? "incremental", videoSource);
                        (report.videoReviews ??= []).push(videoReview);
                        if (videoSource.id === "endfield-official") { report.videoReview = videoReview; }
                        await writeRunReport(join(dirname(options.report), `${videoSource.id}-youtube-review.json`), videoReview);
                        report.sources.push({ id: videoSource.description, url: videoReview.sourceUrl, status: "ok", count: videoReview.videos.length });
                    } catch (error) {
                        report.status = "failed";
                        console.error(`FAILED ${videoSource.id}: ${error instanceof Error ? error.message : String(error)}`);
                        report.sources.push({ id: videoSource.id, url: videoSource.url, status: "failed", count: 0, error: error instanceof Error ? error.message : String(error) });
                        report.errors.push(`${videoSource.id} comparison failed: ${error instanceof Error ? error.message : String(error)}`);
                    }
                }
                reports.push(report);
                if (!options.dryRun && !options.replaySources && !interrupted && report.sources.length) {
                    await saveHealth(report, options.now);
                }
                console.log(`${report.status.toUpperCase()} ${profile.name}: ${report.recurring} recurring, ${report.dynamic} dynamic; version ${report.version?.title ?? "unavailable"}`);
            } catch (error) { errors.push(`${profile.name}: ${error instanceof Error ? error.message : String(error)}`); } finally {
                await service?.disconnect().catch((error) => { errors.push(`${profile.name}: disconnect failed: ${String(error)}`); });
                await checkpoint();
            }
        }
        // One bounded retry pass. Longer server cooldowns carry over to the next matching run.
        const deadline = Date.now() + cooldown;
        for (const retry of retries) {
            if (interrupted) { break; }
            const due = Math.min(...retry.urls.map(url => queue.next(url) ?? 0));
            if (due > deadline && due > Date.now()) { continue; }
            if (due > Date.now()) {
                console.log('Waiting for event retry until', new Date(due).toISOString());
                await pause(Math.max(0, due - Date.now()), globalThis.undefined, {signal: shutdown.signal})
                    .catch(error => { if (!shutdown.signal.aborted) { throw error; } });
            }
            if (interrupted) { break; }
            await retry.run(retry.report).catch(error => { errors.push('Event retry failed: ' + String(error)); });
            await checkpoint();
        }
    } finally {
        try { await browser.close(); } finally {
            process.removeListener("SIGINT", stop); process.removeListener("SIGTERM", stop);
            await lock.close(); await unlink(lockPath);
        }
    }
    const success = !interrupted && !errors.length && reports.length === profiles.length && reports.every(report => report.status === "ok");
    await checkpoint(true, success);
    console.log(`Report: ${options.report}`);
    return success ? 0 : interrupted ? 130 : 1;
}

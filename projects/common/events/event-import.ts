import { EventAvailability, EventRecurrence } from '@lib/enums/event-types.enum';
import { eventBoundary } from './event-dates';
import type { Event } from '@lib/types/events.type';
import { eventDateText, validEventDefinition } from './event-definition';
import { currentEventOccurrence } from './event-occurrence';
import { configureWeeklyEventLinks } from './linked-events';
import { eventCollectionIssues } from './event-catalog-validation';
import { classifyGameEvent, reviewedEventIdentity, excludedReviewedEvent } from './event-classification';
import { EVENT_SCHEDULES } from '@lib/constants/event-schedules.constants';

/** Only remove reviewed one-off events after a confirmed deadline. Keep authored or linked content. */
export function clearExpiredReviewedEvents(game: string, events: Event[], story: unknown, now = new Date()): Event[] {
    if (game !== 'endfield' && game !== 'fgo') {return events;}
    const references = JSON.stringify(story ?? []);
    // The FGO US wiki lists inclusive Pacific calendar dates.
    const today = game === 'fgo' ? new Intl.DateTimeFormat('sv-SE', {timeZone:'America/Los_Angeles'}).format(now) : '';
    return events.filter(event => {
        const { classification, schedule } = event;
        const subtype = classification.subType?.trim() ?? '';
        const clearable = game === 'fgo' ? /^(Login Event|Support Campaign|Interludes)$/i.test(subtype) :
            /^(Narrative|Guide)$/i.test(subtype) || /^(Combat Drills|Contin?gency Contract)\b/i.test(event.name.trim());
        if (!clearable || classification.availability !== EventAvailability.Limited || schedule.recurrence !== EventRecurrence.None) {return true;}
        const end = eventBoundary(schedule.endDate, true);
        const date = eventDateText(schedule.endDate);
        const expired = today && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date < today : end && end < now;
        return !end || !expired || !!event.content || !!event.linkedEventId || references.includes(event.id) ||
            events.some(other => other.linkedEventId === event.id);
    });
}

/** Merge canonical source definitions without replacing authored content or stable progress IDs. */
export function mergeEventDefinitions(existing: readonly Event[], incoming: readonly Event[], game: string, now = new Date()): Event[] {
    for (const event of [...existing, ...incoming]) {
        if (!validEventDefinition(event)) { throw new Error(`Invalid event definition: ${String(Reflect.get(event, "name"))}. Existing records retained.`); }
    }
    const rename = new Map([
        ['endfield', { previous: ['Daily Activities'], current: 'Daily Missions' }],
        ['gf2', { previous: ['Daily Mission', 'Daily Missions'], current: 'Daily Objectives' }],
        ['nte', { previous: ['Daily Quests'], current: 'Daily Activities' }],
    ]).get(game);
    const daily = rename && incoming.find(event => event.source === 'parser' &&
        event.schedule.recurrence === EventRecurrence.Daily && event.name === rename.current);
    const consolidate = game === 'endfield' && !!daily;
    const retired = (event: Event) => consolidate && event.source === 'parser' &&
        event.schedule.recurrence === EventRecurrence.Daily &&
        ['Daily Routine', 'Stock Redistribution', 'Stamina Spend'].includes(event.name);
    const splitMissions = game === 'gf2' && ['Boss Fight', 'Peak Value Assessment', 'Boundary Push', 'Phase Clash', 'Expansion Drills', 'Extreme Peak']
        .every(name => incoming.some(event => event.name === name && event.source === 'parser'));
    const genericMission = (event: Event) => splitMissions && event.source === 'parser' &&
        event.name === 'Weekly Missions' && event.schedule.recurrence === EventRecurrence.Weekly;
    const result = structuredClone(existing.filter(event => !genericMission(event)));
    // Match the renamed definition before merging so existing personal progress retains its ID.
    if (daily && rename) {
        for (const event of result) {
            if (event.source === 'parser' && event.schedule.recurrence === EventRecurrence.Daily && rename.previous.includes(event.name)) {
                event.name = daily.name;
                event.url = daily.url;
            }
        }
    }
    const weeklyUrl = 'https://endfield.wiki.gg/wiki/Weekly_Routine';
    const weeklyRoutine = (event: Event) => game === 'endfield' && event.source === 'parser' &&
        event.name === 'Weekly Routine' && event.schedule.recurrence === EventRecurrence.Weekly &&
        (event.url === weeklyUrl || event.url === 'https://endfield.wiki.gg/wiki/Operational_Manual#Weekly');
    if (incoming.some(weeklyRoutine)) {
        const keep = result.find(event => weeklyRoutine(event) && event.url === weeklyUrl) ?? result.find(weeklyRoutine);
        if (keep) {
            keep.url = weeklyUrl;
            for (const duplicate of result.filter(event => event !== keep && weeklyRoutine(event))) {
                if (duplicate.content) { keep.content ??= duplicate.content; }
                if (duplicate.banner) { keep.banner ??= duplicate.banner; }
                result.splice(result.indexOf(duplicate), 1);
            }
        }
    }
    if (consolidate) {
        const keep = result.find(event => event.name === daily.name && event.schedule.recurrence === EventRecurrence.Daily)
            ?? result.find(event => retired(event) && event.name === 'Daily Routine');
        for (const event of result.filter(retired)) {
            if (event === keep) { event.name = daily.name; }
            else { result.splice(result.indexOf(event), 1); }
        }
    }
    // Endfield detail pages refine date-only server dates into UTC timestamps.
    // Use their published server-calendar days for identity so enrichment cannot duplicate an occurrence.
    const identityDate = (value: Event['schedule']['startDate']): string => {
        const text = eventDateText(value);
        if (game !== 'endfield' || /^\d{4}-\d{2}-\d{2}$/.test(text) || !Number.isFinite(Date.parse(text))) { return text; }
        return new Date(Date.parse(text) + EVENT_SCHEDULES['endfield'].utcOffset * 60_000).toISOString().slice(0, 10);
    };
    const identity = (event: Event) => {
        const name = event.name.normalize('NFKC').trim().toLowerCase();
        if (game === 'fgo' && event.schedule.recurrence === EventRecurrence.None) {
            const start = identityDate(event.schedule.startDate);
            const end = identityDate(event.schedule.endDate);
            if (/^mystery house crafters(?: \(us\))?$/.test(name) && start && end) {
                return JSON.stringify(['mystery house crafters', event.classification.type, start, end]);
            }
            // The US listing corrected the start from December 12 to December 11 PST.
            if (name === 'christmas 2026 event (us)' && /^2026-12-1[12]$/.test(start) && end === '2026-12-24') {
                return JSON.stringify([name, event.classification.type, end]);
            }
        }
        if (game === 'hsr' && name === 'apocalyptic shadow' && event.schedule.recurrence === EventRecurrence.Custom) {
            const url = event.url.replace(/\/Stages\/\d+\.\d+\/?$/, '/Stages');
            return JSON.stringify([name, url, event.classification.type, identityDate(event.schedule.startDate), identityDate(event.schedule.endDate)]);
        }
        if (event.schedule.recurrence === EventRecurrence.Monthly) {
            // Monthly shops used to be activities. Theater's authored guide points to its seasons page.
            const url = game === 'genshin' && name === 'imaginarium theater'
                ? event.url.replace(/\/Imaginarium_Theater\/Seasons\/?$/, '/Imaginarium_Theater') : event.url;
            const type = event.classification.type === 'shop' ? 'activity' : event.classification.type;
            return JSON.stringify(['monthly', name, url, type, event.schedule.resetDayOfMonth]);
        }
        return reviewedEventIdentity(game, event.name) ?? JSON.stringify([name, event.url, event.classification.type,
            ...(event.schedule.recurrence === EventRecurrence.None ? [identityDate(event.schedule.startDate), identityDate(event.schedule.endDate)] : [])]);
    };
    // The listing uses Asia dates; Americas infobox times can fall on the previous day.
    // Match only a date-only definition being refined to timestamps, with both boundaries
    // within two days. Do not merge independently timed rotations or other games.
    const refinesRegionalDates = (previous: Event, candidate: Event): boolean => game === 'endfield'
        && previous.name === candidate.name && !!previous.url && previous.url === candidate.url
        && previous.classification.type === candidate.classification.type
        && previous.schedule.recurrence === EventRecurrence.None && candidate.schedule.recurrence === EventRecurrence.None
        && Date.parse(eventDateText(candidate.schedule.startDate)) < Date.parse(eventDateText(previous.schedule.endDate)) + 86_400_000
        && Date.parse(eventDateText(candidate.schedule.endDate)) >= Date.parse(eventDateText(previous.schedule.startDate))
        && (['startDate', 'endDate'] as const).every(key => {
            const before = eventDateText(previous.schedule[key]), after = eventDateText(candidate.schedule[key]);
            return /^\d{4}-\d{2}-\d{2}$/.test(before) && after.includes('T')
                && Math.abs(Date.parse(before) - Date.parse(after)) <= 48 * 60 * 60 * 1000;
        });
    // Match the reviewed editor placeholders and aliases without folding a later rerun into this one.
    const sameRun = (left: Event, right: Event): boolean => {
        if (game !== 'endfield') {return false;}
        const title = (item: Event) => item.name.trim().toLowerCase().replace(/^roaming wilderpaw sign-in$/, 'roaming wilderpaw');
        if (!['rise! mega arena!', 'roaming wilderpaw'].includes(title(left)) || title(left) !== title(right)) {return false;}
        const a = eventBoundary(left.schedule.startDate), b = eventBoundary(right.schedule.startDate);
        return !a || !b || Math.abs(a.getTime() - b.getTime()) <= 48 * 60 * 60 * 1000;
    };
    for (const source of incoming) {
        const candidate = weeklyRoutine(source) ? { ...source, url: weeklyUrl } : source;
        if (genericMission(candidate) || retired(candidate) || excludedReviewedEvent(game, candidate.name)) { continue; }
        const index = result.findIndex(event => event.id === candidate.id || identity(event) === identity(candidate) || refinesRegionalDates(event, candidate) || sameRun(event, candidate));
        if (index < 0) { result.push(structuredClone(candidate)); continue; }
        const previous = result[index];
        if (previous.source === 'editor') {
            if (game === 'endfield' && candidate.url.startsWith('https://endfield.wiki.gg/wiki/') &&
                (previous.url === candidate.url || (!previous.url && previous.id === candidate.id)) && previous.name === candidate.name &&
                previous.schedule.recurrence === EventRecurrence.None && candidate.schedule.recurrence === EventRecurrence.None &&
                previous.classification.availability === EventAvailability.Limited &&
                [previous.schedule.startDate, previous.schedule.endDate].every(value => !value || /^\d{4}-\d{2}-\d{2}$/.test(String(value))) &&
                [candidate.schedule.startDate, candidate.schedule.endDate].every(value => /T/.test(eventDateText(value)))) {
                result[index] = { ...previous, url: candidate.url, schedule: { ...previous.schedule, startDate: candidate.schedule.startDate, endDate: candidate.schedule.endDate } };
            }
            continue;
        }
        if (game === 'hsr' && candidate.name === 'Apocalyptic Shadow' && candidate.schedule.recurrence === EventRecurrence.Custom &&
            previous.schedule.resetClock && !candidate.schedule.resetClock && identity(previous) === identity(candidate)) { continue; }
        // Explicit future cycles must not displace the currently playable occurrence.
        const start = eventDateText(candidate.schedule.startDate);
        const clock = candidate.schedule.resetClock;
        const day = new Date(now.getTime() + (clock ? (clock.utcOffset - clock.hour * 60 - clock.minute) * 60000 - clock.second * 1000 : 0)).toISOString().slice(0, 10);
        const future = /^\d{4}-\d{2}-\d{2}$/.test(start) ? start > day : Date.parse(start) > now.getTime();
        if (candidate.schedule.recurrence !== EventRecurrence.None && future && eventDateText(previous.schedule.startDate) < start) { continue; }
        result[index] = { ...structuredClone(candidate), id: previous.id,
            version: candidate.version === '0' ? previous.version : candidate.version,
            ...(previous.content ? { content: previous.content } : {}),
            ...(previous.banner ? { banner: previous.banner } : {}),
            ...(previous.linkedEventId ? { linkedEventId: previous.linkedEventId } : {}) };
    }
    if (new Set(result.map(event => event.id)).size !== result.length) { throw new Error('Duplicate event IDs; existing records retained.'); }
    const events = configureWeeklyEventLinks(result.map(event => currentEventOccurrence({ ...event,
        classification: classifyGameEvent(game, event.name, event.classification) }, now)), game);
    const errors = eventCollectionIssues(events);
    if (errors.length) { throw new Error(`Invalid event schedules: ${errors.join(' ')} Existing records retained.`); }
    return events;
}

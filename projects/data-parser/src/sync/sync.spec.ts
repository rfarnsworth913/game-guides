import { describe, expect, it, vi } from "vitest";
import { readdir, readFile } from "node:fs/promises";
import { GAME_PROFILES } from "./game-profiles";
import { addCalendarMonths, recurringEvents } from "./recurring-events";
import { mergeEventDefinitions } from "@common/events/event-import";
import { EventRecurrence, EventType } from "@lib/enums/event-types.enum";
import { currentEventOccurrence } from "@common/events/event-occurrence";
import { datesIn, extractEvents, extractFgoEvents, extractGf2Banners, extractNoticeEvents, extractVersion } from "./extract";
import { GameSync } from "./game-sync";
import { parseOptions } from "./runner";
import type { Cell, SourcePage } from "./types";
import type { DataFile } from "@lib/types";

const now = new Date("2026-11-21T18:00:00Z");
const cell = (text: string, url = ""): Cell => ({ text, links: url ? [{ text, title: text, url }] : [] });
const page = (headers: Array<string>, rows: Array<Array<Cell>>, heading = "Events"): SourcePage => ({
    url: "https://example.com/events", title: heading, text: "", links: [], tables: [{ heading, headers, rows }],
});
const versions = page(["Version", "Release Date"], [
    [cell("Future", "https://example.com/future"), cell("December 1, 2026")],
    [cell("Current", "https://example.com/current"), cell("November 11, 2026")],
    [cell("Previous"), cell("September 30, 2026")],
], "Version History");

describe('Wuthering Waves schedules', () => {
    const scan = new Date('2026-12-12T12:00:00Z');
    it('combines the wiki.gg overview and in-game list without duplicating shared rotations', async () => {
        const config = JSON.parse(await readFile(new URL('../../config/wuthering-waves.json', import.meta.url), 'utf8')) as DataFile;
        const profile = GAME_PROFILES.find(game => game.id === 'wuwa')!;
        const sources = config.sourceList.filter(source => ['Events', 'Version'].includes(source.id));
        const wiki = 'https://wutheringwaves.wiki.gg/wiki/';
        const podcast = [cell('Pioneer Podcast 2026-11-12', wiki + 'Pioneer_Podcast/2026-11-12'), cell('November 12, 2026 – December 20, 2026'), cell('3.8')];
        const wind = [cell('Whither the Wind', wiki + 'Whither_the_Wind'), cell('December 7, 2026 – December 21, 2026'), cell('3.8')];
        const read = async (url: string) => {
            if (url === wiki + 'Version') { return versions; }
            const rows = url === wiki + 'In-Game_Events' ? [podcast, wind] : [podcast];
            return { ...page(['Event', 'Duration', 'Version'], rows), url,
                links: [{text: 'Login Events', title: 'Login Events', url: wiki + 'Login_Events'}] };
        };
        const report = await new GameSync(profile, {...config, sourceList: sources}, {read, json: vi.fn()}).run(scan);
        expect(report.dynamic).toBe(1);
        expect(report.events?.some(event => event.name === 'Pioneer Podcast')).toBe(false);
        expect(report.events?.some(event => event.name === 'Whither the Wind')).toBe(true);
        expect(report.errors).toEqual([]);
    });
    it('reads versioned event durations and reports unannounced rows without importing them', () => {
        const source = page(['Event', 'Duration', 'Version'], [
            [cell('Pioneer Podcast'), cell('November 12, 2026 - December 20, 2026'), cell('3.8')],
            [cell('Cubie Wars'), cell('TBA \u2013 TBA'), cell('3.7')],
            [cell('Ended'), cell('July 10, 2026 - August 7, 2026'), cell('3.5')],
        ], 'Current[]');
        const result = extractEvents(source, 'Events', scan, 'EN', 'wuwa');
        expect(result.events).toMatchObject([{name:'Pioneer Podcast', version:'3.8', schedule:{startDate:'2026-11-12',endDate:'2026-12-20'}}]);
        expect(result.skipped).toHaveLength(1);
        expect(result.undated).toBe(0);
        expect(extractEvents(versions, 'Events', scan, 'EN', 'wuwa').events).toEqual([]);
    });

    it('uses the Game8 Hazard Zone reset as an exclusive boundary and requires a confirmed duration', () => {
        const source = page([], []);
        const extract = () => extractEvents(source, 'Tower of Adversity', scan, 'EN', 'wuwa');
        source.text = 'The Hazard Zone of Tower of Adversity will reset on January 4, 2027';
        expect(extract().recognizedTables).toBe(0);
        source.text += ', running for a total of 28 days.';
        expect(extract().events).toMatchObject([{name:'Tower of Adversity',schedule:{startDate:'2026-12-07',endDate:'2027-01-03'}}]);
    });
});

describe("server calendar recurrence", () => {
    it("keeps monthly shop IDs and the authored Theater guide across repeat imports", () => {
        const incoming = recurringEvents(GAME_PROFILES.find(game => game.id === "genshin")!, now)
            .filter(event => event.name === "Paimon's Bargains" || event.name === "Imaginarium Theater");
        const shop = incoming.find(event => event.name === "Paimon's Bargains")!;
        const theater = incoming.find(event => event.name === "Imaginarium Theater")!;
        const guide = { ...theater, id: "guide", source: "editor" as const, url: theater.url + "/Seasons", banner: "/art" };
        const legacy = { ...shop, id: "old-shop", classification: { ...shop.classification, type: EventType.Activity } };
        const merged = mergeEventDefinitions([legacy, guide], incoming, "genshin", now);
        expect(merged).toEqual([{ ...shop, id: legacy.id }, guide]);
        expect(mergeEventDefinitions(merged, incoming, "genshin", now)).toEqual(merged);
    });
    it("replaces GF2 Weekly Missions with four weeklies and alternating two-week rotations", () => {
        const profile = GAME_PROFILES.find(game => game.id === "gf2")!;
        const at = new Date("2026-12-15T08:00:00Z");
        const incoming = recurringEvents(profile, at);
        const old = { ...incoming.find(event => event.name === "Boss Fight")!, id: "generic", name: "Weekly Missions" };
        const merged = mergeEventDefinitions([old], incoming, profile.id, at);
        expect(merged.filter(e => e.schedule.recurrence === EventRecurrence.Weekly).map(e => e.name))
            .toEqual(["Boss Fight", "Peak Value Assessment", "Boundary Push", "Phase Clash"]);
        expect(merged.filter(e => e.schedule.recurrence === EventRecurrence.Biweekly)).toHaveLength(2);
        const drills = merged.find(e => e.name === "Expansion Drills")!;
        const peak = merged.find(e => e.name === "Extreme Peak")!;
        expect(drills.schedule.startDate).toBe("2026-12-15");
        expect(peak.schedule.startDate).toBe("2026-12-08");
        const reset = new Date("2026-12-22T08:00:00Z");
        expect(currentEventOccurrence(drills, reset)).toEqual(drills);
        expect(currentEventOccurrence(peak, new Date(reset.getTime() - 1))).toEqual(peak);
        expect(currentEventOccurrence(peak, reset).schedule.startDate).toBe("2026-12-22");
        expect(mergeEventDefinitions(merged, incoming, profile.id, at)).toEqual(merged);
    });
    it.each(["endfield", "genshin", "hsr", "zzz"])("keeps %s web login independent across the UTC+8 reset", game => {
        const profile = GAME_PROFILES.find(item => item.id === game)!;
        const at = (time: string) => {
            const date = new Date("2026-12-27T" + time + "Z");
            return mergeEventDefinitions([], recurringEvents(profile, date), game, date)
                .filter(event => event.schedule.recurrence === EventRecurrence.Daily);
        };
        const before = at("15:59:59");
        expect(before).toHaveLength(2);
        const login = before.find(event => event.name === "Web Login")!;
        expect(login.classification.subType).toBe("Web Login");
        expect(new URL(login.url).hostname).toBe(game === "endfield" ? "game.skport.com" : "act.hoyolab.com");
        expect(login.schedule.startDate).toBe("2026-12-27");
        expect(at("16:00:00").find(event => event.id === login.id)?.schedule.startDate).toBe("2026-12-28");
    });
    it("uses the Genshin daily check-in campaign", () => {
        const profile = GAME_PROFILES.find(item => item.id === "genshin")!;
        const login = recurringEvents(profile, new Date("2026-12-27T15:59:59Z")).find(event => event.name === "Web Login")!;
        expect(new URL(login.url).searchParams.get("act_id")).toBe("e202102251931481");
    });
    it("consolidates Endfield dailies once and retains Daily Routine progress IDs", () => {
        const profile = GAME_PROFILES.find(game => game.id === "endfield")!;
        const incoming = recurringEvents(profile, now);
        const daily = incoming.filter(event => event.schedule.recurrence === EventRecurrence.Daily);
        expect([...new Set(daily.map(event => event.name))]).toEqual(["Daily Missions", "Web Login"]);
        expect(daily[0].classification.subType).toBe("Daily");
        const old = ["Daily Routine", "Stamina Spend", "Stock Redistribution"].map((name, index) =>
            ({ ...daily[0], name, id: "old-" + index }));
        const merged = mergeEventDefinitions(old, incoming, profile.id, now);
        expect(merged.filter(event => event.schedule.recurrence === EventRecurrence.Daily)).toEqual([{ ...daily[0], id: "old-0" }, daily.find(event => event.name === "Web Login")]);
        expect(mergeEventDefinitions(merged, incoming, profile.id, now)).toEqual(merged);
    });
    it.each([
        ["endfield", "Daily Activities", "Daily Missions"],
        ["gf2", "Daily Missions", "Daily Objectives"],
        ["gf2", "Daily Mission", "Daily Objectives"],
        ["nte", "Daily Quests", "Daily Activities"],
    ])("preserves %s progress when renaming %s", (game, name, current) => {
        const profile = GAME_PROFILES.find(item => item.id === game)!;
        const incoming = recurringEvents(profile, now).filter(event => event.schedule.recurrence === EventRecurrence.Daily && event.name === current);
        expect(incoming[0].name).toBe(current);
        const previous = { ...incoming[0], id: "previous", name, url: game === "nte" ? "https://nte.perfectworld.com/en/index.html" : incoming[0].url };
        const merged = mergeEventDefinitions([previous], incoming, game, now);
        expect(merged).toEqual([{ ...incoming[0], id: "previous" }]);
        expect(mergeEventDefinitions(merged, incoming, game, now)).toEqual(merged);
    });
    it("uses the NTE daily routine guide", () => {
        const profile = GAME_PROFILES.find(item => item.id === "nte")!;
        const daily = recurringEvents(profile, now).find(event => event.schedule.recurrence === EventRecurrence.Daily);
        expect(daily?.url).toBe("https://nteguide.com/en/guides/daily-routine/");
    });
    it('merges both Endfield Weekly Routine URLs and keeps the dedicated page on subsequent imports', () => {
        const weekly = recurringEvents(GAME_PROFILES[0], now).find(event => event.name === 'Weekly Routine')!;
        const manual = { ...weekly, id: 'old-weekly', url: 'https://endfield.wiki.gg/wiki/Operational_Manual#Weekly' };
        const merged = mergeEventDefinitions([manual, weekly], [weekly, manual], 'endfield', now);
        expect(merged).toEqual([weekly]);
        expect(mergeEventDefinitions(merged, [weekly], 'endfield', now)).toEqual(merged);
        expect(mergeEventDefinitions([manual], [weekly], 'endfield', now)).toEqual([{ ...weekly, id: manual.id }]);
    });
    it('classifies Endfield Weekly Routine as Weekly Task while retaining Monday resets', () => {
        const events = recurringEvents(GAME_PROFILES[0], now).filter(event => event.name === 'Weekly Routine');
        expect(events.length).toBeGreaterThan(0);
        expect(events.every(event => event.classification.subType === 'Weekly Task' && event.schedule.resetDayOfWeek === 1)).toBe(true);
    });
    it.each(GAME_PROFILES)("generates unique occurrences for $name", profile => {
        const events = recurringEvents(profile, now);
        expect(events.length).toBeGreaterThan(60);
        expect(new Set(events.map(event => JSON.stringify([event.name, event.schedule.startDate, event.schedule.endDate]))).size).toBe(events.length);
        expect(events.every(event => String(event.schedule.endDate) >= String(event.schedule.startDate))).toBe(true);
    });
    it("clamps month ends and supports leap years", () => {
        expect(addCalendarMonths(new Date("2028-01-31T00:00:00Z"), 1).toISOString()).toBe("2028-02-29T00:00:00.000Z");
        expect(addCalendarMonths(new Date("2026-12-31T00:00:00Z"), 2).toISOString()).toBe("2027-02-28T00:00:00.000Z");
    });
    it("generates the current cycle and two calendar months independently of versions", () => {
        const events = recurringEvents(GAME_PROFILES.find(profile => profile.id === "genshin")!, now);
        const abyss = events.filter(event => event.name === "Spiral Abyss");
        expect(abyss.map(event => [event.schedule.startDate, event.schedule.endDate])).toEqual([
            ["2026-11-16", "2026-12-15"], ["2026-12-16", "2027-01-15"], ["2027-01-16", "2027-02-15"],
        ]);
        expect(events.filter(event => event.name === "Daily Commissions")).toHaveLength(61);
        expect(events.find(event => event.name === "Trounce Domain")?.schedule.startDate).toBe("2026-11-16");
        expect(events.every(event => !("completed" in event))).toBe(true);
        expect(recurringEvents(GAME_PROFILES[2], now)).toEqual(events);
    });
    it("uses the previous server day before reset without depending on host timezone", () => {
        const daily = recurringEvents(GAME_PROFILES[2], new Date("2026-11-23T08:59:00Z")).find(event => event.name === "Daily Commissions");
        expect(daily?.schedule.startDate).toBe("2026-11-22");
        const after = recurringEvents(GAME_PROFILES[2], new Date("2026-11-23T09:00:00Z")).find(event => event.name === "Daily Commissions");
        expect(after?.schedule.startDate).toBe("2026-11-23");
    });
    it("includes the active monthly cycle when its reset is later this month", () => {
        expect(recurringEvents(GAME_PROFILES[2], new Date("2026-11-01T18:00:00Z")).find(event => event.name === "Spiral Abyss")?.schedule.startDate).toBe("2026-10-16");
    });
    it.each([0, -1, 13, 1.5])("rejects invalid horizons %s", (months) => {
        expect(() => recurringEvents(GAME_PROFILES[0], now, months)).toThrow();
    });
});

describe("dated source extraction", () => {
    it('excludes the reviewed Endfield login event from future imports', () => {
        const source = page(['Event', 'Duration'], [[cell('The Stars Are With Me'), cell('November 16, 2026 - November 30, 2026')]]);
        expect(extractEvents(source, 'Events', now, 'EN', 'endfield').events).toEqual([]);
        expect(extractEvents(source, 'Events', now, 'EN', 'genshin').events).toHaveLength(1);
    });
    it('does not import the excluded Endfield giveaway or its broken image caption', () => {
        const source = page(['Event','Duration'], [
            [cell("Worker's Guards: Roll Call"), cell('2026-11-04 – 2026-12-15')],
            [cell("Workers' Guard: Roll Call\nFile:Workers' Guard Roll Call event.png"), cell('2026-11-04 – 2026-12-15')],
        ]);
        expect(extractEvents(source, 'Events', now, 'EN', 'endfield').events).toEqual([]);
        expect(extractEvents(source, 'Events', now, 'EN', 'genshin').events).toHaveLength(2);
    });
    it('cleans broken thumbnail captions even when no article link exists', () => {
        const source = page(['Event', 'Duration'], [[{
            text: 'File:Event Repair! Drifting Art.pngRepair! Drifting Art',
            links: [{ text: 'File:Event Repair! Drifting Art.pngRepair! Drifting Art', title: '', url: 'https://zenless-zone-zero.fandom.com/wiki/Special:Upload?wpDestFile=Event_Repair.png' }],
        }, cell('November 16, 2026 - November 30, 2026')]]);
        expect(extractEvents(source, 'Events', now).events).toMatchObject([
            expect.objectContaining({ name: 'Repair! Drifting Art', url: source.url }),
        ]);
    });
    it("uses article links rather than file placeholders and removes a displayed rotation date from event titles", () => {
        const url = 'https://zenless-zone-zero.fandom.com/wiki/The_Final_Callback/2026-11-11';
        const source = page(['Event', 'Duration'], [[{
            text: 'File:Event The Final Callback .pngThe Final Callback 2026-11-11',
            links: [
                { text: 'File:Event The Final Callback .png', title: '', url: 'https://zenless-zone-zero.fandom.com/wiki/Special:Upload?wpDestFile=Event.png' },
                { text: 'The Final Callback 2026-11-11', title: '', url },
            ],
        }, cell('November 11, 2026 - December 1, 2026')]]);
        expect(extractEvents(source, 'Events', now).events).toMatchObject([
            { url, name: 'The Final Callback', schedule: { startDate: '2026-11-11', endDate: '2026-12-01' } },
        ]);
    });
    it("reads FGO's current duration cards instead of declaring an empty historical table successful", () => {
        const source = {...page(["Event", "Date"], []), sections: [
            {heading: "Current campaign (US)", text: "Duration: November 20, 2026 ~ December 3, 2026 PST", links: [{text: "Current campaign", title: "Current campaign", url: "https://example.com/campaign"}]},
            {heading: "Expired campaign (US)", text: "Duration: June 12, 2026 ~ July 2, 2026 PDT", links: []},
            {heading: "Upcoming", text: "ETA December 2026", links: []},
        ]};
        const result = extractFgoEvents(source, now);
        expect(result.events).toMatchObject([{ url: "https://example.com/campaign", name: "Current campaign (US)", schedule: { startDate: "2026-11-20", endDate: "2026-12-03" }, classification: { type: 'activity' } }]);
        expect(result.recognizedTables).toBe(2);
        expect(extractFgoEvents(page(["Date"], []), now).recognizedTables).toBe(0);
    });
    it("reads the EN banner text cards without importing CN banners", () => {
        const source = {...page([], []), text: "CN\n2026/11/01 ~ 2026/12/01\nDolls: CN Character, Other\nEN\n2025\nNov 5 - Dec 2\nDolls: Old Character, Other\n2026\nNov 5, 09:00 - Dec 2, 16:59\nDolls: EN Character, Other\n2026/10/01 ~ 2026/10/20\nDolls: Expired, Other"};
        const result = extractGf2Banners(source, now);
        expect(result.undated).toBe(0);
        expect(result.events).toMatchObject([{ url: source.url, name: "EN Character Procurement", schedule: { startDate: "2026-11-05", endDate: "2026-12-02" }, classification: { type: 'banner' } }]);
    });
    it.each([
        ["November 1–12, 2026", ["2026-11-01", "2026-11-12"]],
        ["2026-11-01 10:00 – 2026-12-02 09:59", ["2026-11-01", "2026-12-02"]],
        ["30 November 2026 – 4 December 2026", ["2026-11-30", "2026-12-04"]],
        ["December 30, 2026 – January 3, 2027", ["2026-12-30", "2027-01-03"]],
        ["December 30 – January 3, 2027", ["2026-12-30", "2027-01-03"]],
        ["November 21, 2026 – November 21, 2026", ["2026-11-21", "2026-11-21"]],
        ["February 30, 2026", []],
        ["Coming soon", []],
        ["2025/5/1 9:00 ~ 2025/5/2118:59(UTC-4)", ["2025-05-01", "2025-05-21"]],
        ["Endstate Matrix StagesNovember 12, 2026 - December 22, 2026", ["2026-11-12", "2026-12-22"]],
    ])("parses %s without inventing unknown dates", (text, expected) => {
        expect(datesIn(text, 2026)).toEqual(expected);
    });
    it("chooses latest released version rather than a future first row", () => {
        expect(extractVersion(versions, now)).toEqual({ title: "Current", releaseDate: "2026-11-11", url: "https://example.com/current" });
        expect(() => extractVersion(page([], []), now)).toThrow("No released version");
    });
    it("uses the visible patch name rather than a wiki route title", () => {
        const name = cell("A New Journey", "https://example.com/wiki/Version/7.2");
        name.links[0].title = "Version/7.2";
        expect(extractVersion(page(["Version", "Name", "Release Date"], [[cell("7.2"), name, cell("2026-11-04")]], "Version History"), now).title)
            .toBe("7.2: A New Journey");
    });
    it("excludes version-release tables from dynamic events", () => {
        expect(extractEvents(page(["Event", "Release Date"], [[cell("Patch 7.2"), cell("2026-11-04 – 2026-12-15")]], "Version"), "Events", now).events).toEqual([]);
    });
    it("keeps global schedules, skips expired and other-server rows and diagnoses missing dates", () => {
        const result = extractEvents(page(["Title", "Period", "Server"], [
            [cell("Global", "https://example.com/global"), cell("2026-11-20 – 2026-12-02"), cell("EN")],
            [cell("CN"), cell("2026-11-20 – 2026-12-02"), cell("CN")],
            [cell("Expired"), cell("2026-10-01 – 2026-10-12"), cell("EN")],
            [cell("Unannounced"), cell("TBA"), cell("EN")],
        ]), "Events", now);
        expect(result.events.map(event => event.name)).toEqual(["Global"]);
        expect(result.undated).toBe(0);
        expect(result.recognizedTables).toBe(1);
    });
    it("skips blank upcoming schedules but reports reversed dates", () => {
        const listing = page(["Event", "Duration"], [[cell("Later"), cell("")], [cell("Invalid"), cell("2026-07-10 - 2026-04-16")]]);
        listing.tables[0].heading = "Upcoming";
        const result = extractEvents(listing, "Events", now);
        expect(result.undated).toBe(1);
        expect(result.skipped?.map(row => row.reason)).toEqual(["Schedule not announced", "Missing or invalid start/end dates"]);
    });
    it("does not mistake a non-schedule for a successful empty import", () => {
        expect(extractEvents(page(["Name", "Reward"], []), "Events", now).recognizedTables).toBe(0);
    });
    it("ignores navigation headings containing date substrings and non-date period captions", () => {
        const source = page(["Game Updates", "Characters"], [[cell("Story"), cell("Dolls List")]]);
        source.tables[0].periods = ["Events in 2026"];
        expect(extractEvents(source, "Events", now)).toMatchObject({events: [], undated: 0, recognizedTables: 0});
    });
    it("does not require artificial end dates for permanent activities", () => {
        const source = page(["Event", "Duration"], [[cell("Permanent mode"), cell("April 26, 2023")]], "Permanent");
        expect(extractEvents(source, "Events", now)).toMatchObject({events: [], undated: 0, recognizedTables: 0});
    });
    it("classifies summoning and endgame separately", () => {
        const source = page(["Name", "Duration"], [[cell("A cycle"), cell("2026-11-01 – 2026-12-01")]]);
        expect(extractEvents(source, "Banners", now).events[0].classification.type).toBe("banner");
        expect(extractEvents(source, "Pure Fiction", now).events[0].classification.type).toBe("end-game");
    });
    it.each(['AIC Support: Chubby Lung Attacks', 'AIC Support: Palm-Top Savior'])("maps %s to Endfield's approved AIC Production subtype", title => {
        const source = page(['Name', 'Duration'], [[cell(title), cell('2026-11-04 – 2026-12-15')]]);
        expect(extractEvents(source, 'Events', now, 'EN', 'endfield').events[0].classification).toEqual({ type: 'activity', availability: 'limited', subType: 'AIC Production' });
        expect(extractEvents(source, 'Events', now, 'EN', 'genshin').events[0].classification.subType).toBeUndefined();
    });
    it.each(['Umbral Monument: Searing Scars', 'Umbral Monument: Inorganic Construct'])("maps %s to Combat without changing its limited reward window", title => {
        const source = page(['Name', 'Duration'], [[cell(title), cell('2026-11-04 – 2026-12-15')]]);
        expect(extractEvents(source, 'Events', now, 'EN', 'endfield').events[0].classification).toEqual({ type: 'activity', availability: 'limited', subType: 'Combat' });
    });
    it('prefers current endgame rotations over overlapping historical version windows and ignores maintenance links', () => {
        const source = page(['Duration', 'Effect'], [[cell('November 2, 2026 - December 14, 2026', 'https://example.com/events?action=purge'), cell('Current buff')]], 'Memory of Chaos');
        source.tables.push({ heading: 'History', headers: ['Cycle', 'Start', 'End'], rows: [[cell('4.6'), cell('September 28, 2026'), cell('December 14, 2026')]] });
        const result = extractEvents(source, 'Forgotten Hall', now);
        expect(result.events).toMatchObject([{ url: source.url, name: 'Forgotten Hall', schedule: { startDate: '2026-11-02', endDate: '2026-12-14' }, classification: { type: 'end-game' } }]);
    });
    it.each([
        ["Stygian Onslaught", "end-game"],
        ["Heated Battle Mode", "activity"],
        ["The Forge Realm's Temper", "activity"],
        ["Miliastra Pass", "battle-pass"],
        ["Glittering Starwish", "activity"],
    ])("classifies %s using its activity type", (title, expected) => {
        expect(extractEvents(page(["Name", "Duration"], [[cell(title), cell("2026-11-04 – 2026-12-15")]]), "Events", now).events[0].classification.type).toBe(expected);
    });
    it("reads official duration blocks while excluding maintenance", () => {
        const result = extractNoticeEvents("● Maintenance Period: Nov 11, 2026, 06:00 – 11:00\n● New Event: City Lights\nEvent Duration: Nov 20 – Dec 2, 2026\n● Mystery\nEvent Duration: TBA", "https://example.com/notice", now, now);
        expect(result.events).toHaveLength(1);
        expect(result.events[0].name).toBe("New Event: City Lights");
        expect(result.undated).toBe(1);
    });
    it("uses contest submission windows and ignores maintenance-only notices", () => {
        const contest = extractNoticeEvents("Fan Creation Contest\n[Event Duration]\nSubmission: November 5, 2026 – December 13, 2026\nJudging: December 14 – December 30, 2026", "https://example.com/contest", now, now);
        expect(contest.events[0]).toMatchObject({ schedule: { endDate: "2026-12-13" }, classification: { type: 'activity', subType: 'Fan Creation' } });
        const maintenance = extractNoticeEvents("Server Maintenance Notice: October 21\n● Duration: October 21, 2026, 06:00 – 11:00", "https://example.com/maintenance", now, now);
        expect(maintenance.undated).toBe(0);
        expect(maintenance.events).toEqual([]);
    });
});

describe("weekly synchronization", () => {
    const config: DataFile = { id: "Genshin Impact", sourceList: [{ id: "Version", url: "https://example.com/version" }, { id: "Events", url: "https://example.com/events" }] };
    const events = page(["Event", "Duration"], [[cell("A festival"), cell("2026-11-20 – 2026-12-02")]]);
    it("previews complete event payloads without creating a database service", async () => {
        const read = vi.fn(async (url: string) => url.endsWith('/version') ? versions : events);
        const report = await new GameSync(GAME_PROFILES[2], config, { read, json: vi.fn() }).run(now);
        expect(report.status).toBe("ok");
        expect(report.dynamic).toBe(1);
        expect(report.events?.find(event => event.name === "A festival")?.schedule.endDate).toBe("2026-12-02");
        expect(report.version?.title).toBe("Current");
    });
    it("continues other sources after a failure and never clears stored records", async () => {
        const service = { updateVersion: vi.fn(async () => false), addRecords: vi.fn(async () => {}), disconnect: vi.fn(async () => {}) };
        const report = await new GameSync(GAME_PROFILES[2], config, {
            read: async (url) => { if (url.endsWith("/version")) { throw new Error("HTTP 403"); } return events; }, json: vi.fn(), service,
        }).run(now);
        expect(report.status).toBe("failed");
        expect(report.sources.map(source => source.status)).toEqual(["failed", "ok"]);
        expect(service.updateVersion).not.toHaveBeenCalled();
        expect(service.addRecords).toHaveBeenCalledOnce();
        expect(report.recurring).toBeGreaterThan(60);
    });
    it("deduplicates duplicate source records and marks partial extraction as incomplete", async () => {
        const source = page(["Event", "Duration"], [...events.tables[0].rows, ...events.tables[0].rows, [cell("Unknown"), cell("invalid")]]);
        const report = await new GameSync(GAME_PROFILES[2], config, { read: async url => url.endsWith('/version') ? versions : source, json: vi.fn() }).run(now);
        expect(report.status).toBe("failed");
        expect(report.dynamic).toBe(1);
        expect(report.errors[0]).toContain("1 undated");
    });
    it('uses configured reset boundaries when a source repeats the same monthly cycle with an exclusive end date', async () => {
        const source = page(['Event', 'Duration'], [
            [cell('Imaginarium Theater'), cell('2026-11-01 – 2026-12-01')],
            [cell('Imaginarium Theater'), cell('2026-12-01 – 2027-01-01')],
        ]);
        const report = await new GameSync(GAME_PROFILES[2], config, { read: async url => url.endsWith('/version') ? versions : source, json: vi.fn() }).run(now);
        const theater = report.events!.filter(event => event.name === 'Imaginarium Theater');
        expect(theater.filter(event => event.schedule.startDate === '2026-11-01')).toHaveLength(1);
        expect(theater.find(event => event.schedule.startDate === '2026-11-01')).toMatchObject({ schedule: { endDate: '2026-11-30', resetClock: { hour: 4 } } });
        expect(theater.filter(event => event.schedule.startDate === '2026-12-01')).toHaveLength(1);
        expect(theater.find(event => event.schedule.startDate === '2026-12-01')?.schedule.endDate).toBe('2026-12-31');
        expect(report.dynamic).toBe(0);
    });
    it("resets Silver Palace daily and weekly tasks at 04:00 Americas server time (UTC-5)", () => {
        const profile = GAME_PROFILES.find(game => game.id === "silver-palace")!;
        const before = recurringEvents(profile, new Date("2026-12-16T08:59:59Z"));
        const after = recurringEvents(profile, new Date("2026-12-16T09:00:00Z"));
        expect(new Set(after.map(event => event.id))).toEqual(new Set(before.map(event => event.id)));
        expect(after.find(event => event.name === "Hilbert's Hotel")?.schedule).toMatchObject({
            recurrence: "weekly", startDate: "2026-12-14T09:00:00.000Z", endDate: "2026-12-21T08:59:59.000Z"
        });
        expect(before[0].schedule.startDate).toBe("2026-12-15T09:00:00.000Z");
        expect(currentEventOccurrence(before[0], new Date("2026-12-16T09:00:00Z"))).toEqual(after[0]);
        expect(after[0]).toMatchObject({
            name: "Daily Activities", url: "https://silverpalacegame.wiki/guides/daily-and-weekly-routine/",
            classification: { type: EventType.Activity, subType: "Daily" },
            schedule: { recurrence: "daily", resetClock: {utcOffset: -300, hour: 4}, startDate: "2026-12-16T09:00:00.000Z", endDate: "2026-12-17T08:59:59.000Z" }
        });
    });
    it("requires version sources except for recurring-only games", async () => {
        const folder = new URL("../../config/", import.meta.url);
        const files = (await readdir(folder)).filter(name => name.endsWith(".json"));
        const configs = await Promise.all(files.map(async name => JSON.parse(await readFile(new URL(name, folder), "utf8")) as DataFile));
        expect(configs.map(item => item.id).sort()).toEqual(GAME_PROFILES.map(profile => profile.name).sort());
        for (const profile of GAME_PROFILES) {
            const config = configs.find(item => item.gameId === profile.id)!;
            const validSources = profile.recurringOnly
                ? config.sourceList.length === 0
                : config.sourceList.some(source => source.id === "Version");
            expect(validSources).toBe(true);
        }
        expect(GAME_PROFILES).toHaveLength(9);
    });
    it("validates CLI game selection, horizon and unknown flags", () => {
        expect(parseOptions(["--videos-only", "--game=genshin", "--initial-history"])).toMatchObject({ videosOnly: true, games: ["genshin"], initialHistory: true, videoMode: "full" });
        expect(parseOptions(["--videos-only", "--video-source=genshin-branonline"]).videoSource).toBe("genshin-branonline");
        expect(parseOptions(["--videos-only", "--video-source=variety-eizentv"]).videoSource).toBe("variety-eizentv");
        expect(parseOptions(["--events-only", "--game=endfield"])).toMatchObject({ eventsOnly: true, games: ["endfield"] });
        for (const mode of ["--achievements-only", "--gear-only", "--collectibles-only", "--videos-only", "--story-sources-only"]) {
            expect(() => parseOptions(["--events-only", mode])).toThrow("focused source mode");
        }
        expect(parseOptions([]).browser).toBe("chrome");
        expect(parseOptions(["--skip-gear-icons"]).skipGearIcons).toBe(true);
        expect(parseOptions([]).skipGearIcons).toBeUndefined();
        expect(parseOptions(["--browser=chromium"]).browser).toBe("chromium");
        expect(() => parseOptions(["--browser=invalid"])).toThrow("--browser");
        expect(parseOptions(["--dry-run", "--game=genshin,hsr", "--months", "2", "--at=2026-11-21"]).games).toEqual(["genshin", "hsr"]);
        expect(() => parseOptions(["--game=endfield", "--video-source=genshin-branonline"])).toThrow("selected game");
        expect(() => parseOptions(["--game=ffxiv"])).toThrow("excluded");
        expect(() => parseOptions(["--months=0"])).toThrow();
        expect(() => parseOptions(["--wrong"])).toThrow();
        expect(() => parseOptions(["--game"])).toThrow();
    });
    it("allows a persistent browser mode and explicit CLI overrides", () => {
        vi.stubEnv("PARSER_HEADLESS", "false");
        try {
            expect(parseOptions([]).headless).toBe(false);
            expect(parseOptions(["--headless"]).headless).toBe(true);
            vi.stubEnv("PARSER_HEADLESS", "true");
            expect(parseOptions(["--headed"]).headless).toBe(false);
            vi.stubEnv("PARSER_HEADLESS", "invalid");
            expect(() => parseOptions([])).toThrow("PARSER_HEADLESS");
        } finally {vi.unstubAllEnvs();}
    });
    it("uses released App Store metadata and rejects incomplete results", async () => {
        const config: DataFile = {id: "Fate Grand Order", sourceList: [{id: "Version", url: "https://itunes.apple.com/lookup?id=1183802626"}]};
        const json = vi.fn().mockResolvedValue({results: [{version: "2.95.0", currentVersionReleaseDate: "2026-11-11T00:00:00Z", trackViewUrl: "https://apps.apple.com/app/1183802626"}]});
        const report = await new GameSync(GAME_PROFILES[1], config, {read: vi.fn(), json}).run(now);
        expect(report.version?.title).toBe("2.95.0");
        expect(report.status).toBe("ok");
        json.mockResolvedValue({results: []});
        const failed = await new GameSync(GAME_PROFILES[1], config, {read: vi.fn(), json}).run(now);
        expect(failed.status).toBe("failed");
        expect(failed.version).toBeUndefined();
    });
    it("uses the latest published publisher update and excludes future Steam announcements", async () => {
        const config: DataFile = {id: "Girls Frontline 2", sourceList: [{id: "Version", url: "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3347400"}]};
        const json = vi.fn().mockResolvedValue({appnews: {newsitems: [
            {title: "Update Contents 12/11", date: Date.parse("2026-12-11") / 1000, url: "https://example.com/future"},
            {title: "Update Contents 11/11", date: Date.parse("2026-11-11") / 1000, url: "https://example.com/current"},
        ]}});
        const report = await new GameSync(GAME_PROFILES[3], config, {read: vi.fn(), json}).run(now);
        expect(report.version?.title).toBe("Update Contents 11/11");
        expect(report.status).toBe("ok");
    });
    it('keeps NTE numbered notice dates and details within their own sections', () => {
        const notice = [
            '● New Accessory "Eagle Eye"', 'How to Get: Purchase the bundle.',
            '5. New Mystery Box Event "Open Roads Ahead"', 'Duration: Nov 11 - Dec 23',
            '6. New Events', '● Gold Clash', 'Duration: Nov 23 - Dec 7', 'Details: Earn Fons at 2x efficiency.',
            '● Festival', 'Duration: Nov 23 - Dec 7', 'Details: Join the celebration.',
            '● Circle Gifts Login Event', 'Duration: Nov 23 - Dec 7', 'Details: Clear challenge stages.',
        ].join('\n');
        const result = extractNoticeEvents(notice, 'https://nte.perfectworld.com/', now, now);
        expect(result.events.map(e => [e.name, e.classification.subType])).toEqual([
            ['Open Roads Ahead', 'Mystery Box'], ['Gold Clash', 'Farming'], ['Festival', globalThis.undefined], ['Circle Gifts Login Event', 'Login'],
        ]);
        expect(result.events[0].schedule.endDate).toBe('2026-12-23');
    });
    it("extracts NTE patch dates, events and summoning windows from linked official notices", async () => {
        const url = "https://nte.perfectworld.com/en/article/news/gamenews/20261109/1.html";
        const index: SourcePage = {...page([], []), links: [
            {url, title: "Version 1.5", text: "Version 1.5"},
            {url: "https://nte.perfectworld.com/en/article/news/gamenews/index1.html", title: "Next", text: "Next"},
            {url: "https://example.com/en/article/news/gamenews/20261109/1.html", title: "External", text: "External"},
        ]};
        const notice: SourcePage = {...page([], []), url, title: "Version 1.5 Patch Notes-NTE (Neverness to Everness)",
            text: "NTE will undergo maintenance on Nov 11, 2026.\n● New Limited S-Class Character: Test\nAvailability: Nov 11 – Dec 2\n● City Race\nEvent Duration: Nov 20 – Dec 3"};
        const report = await new GameSync(GAME_PROFILES[5], {id: "Neverness to Everness", sourceList: [{id: "Version", url: "https://nte.perfectworld.com/en/article/news/gamenews/index.html"}]}, {
            read: vi.fn(async (address: string) => address === url ? notice : index), json: vi.fn(),
        }).run(now);
        expect(report.status).toBe("ok");
        expect(report.version).toEqual({title: "Version 1.5 Patch Notes", releaseDate: "2026-11-11", url});
        expect(report.dynamic).toBe(2);
        expect(report.events?.find(event => event.name.includes("S-Class"))?.classification.type).toBe("banner");
        expect(report.events?.find(event => event.name.includes("S-Class"))?.classification.subType).toBe("Character Banner");
    });
});

describe('Star Rail source labels', () => {
    it('uses specific labels and title defaults while leaving generic events for review', () => {
        const data = page(['Event', 'Duration', 'Type(s)'], [
            ['Gift', 'In-Game, Login'], ['Pass', 'In-Game, Nameless Honor'], ['Tour', 'Web'],
            ['New activity', 'In-Game'], ['Realm of the Strange', 'In-Game'],
            ['Aptitude Showcase - A', 'In-Game'], ['Cyclical Extrapolation: A', 'In-Game'],
            ['Mode', 'In-Game, Simulated Universe, Divergent Universe'],
        ].map(([name, type]) => [cell(name), cell('November 1, 2026 - December 1, 2026'), cell(type)]));
        const result = extractEvents(data, 'Events', now, 'EN', 'hsr');
        expect(result.events.map(event => event.classification.subType)).toEqual([
            'Login', 'Battle Pass', 'Web', globalThis.undefined, 'Farming', 'Character Trial', 'Cyclical Extrapolation', 'Divergent Universe',
        ]);
        expect(extractEvents(data, 'Events', now, 'EN', 'wuwa').events[0].classification.subType).toBeUndefined();
    });
    it('reads multiline warp types for every linked banner', () => {
        const data = page(['Type', 'Warps', 'Duration'], [
            [cell('Light\nCone\nEvent'), {...cell('A'), links: [...cell('A','https://example.com/a').links, ...cell('B','https://example.com/b').links]}, cell('November 1, 2026 - December 1, 2026')],
            [cell('Character Collaboration'), cell('C'), cell('November 1, 2026 - December 1, 2026')],
        ]);
        expect(extractEvents(data, 'Banners', now, 'EN', 'hsr').events.map(e => e.classification.subType))
            .toEqual(['Light Cone Warp', 'Light Cone Warp', 'Character Collaboration Warp']);
    });
});

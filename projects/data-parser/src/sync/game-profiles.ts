import { wikiDomains } from "@lib/constants/wiki-domains";
import { EVENT_SCHEDULES } from '@lib/constants/event-schedules.constants';
import { EventType } from "@lib/enums/event-types.enum";
import type { GameProfile, Recurrence } from "./types";

const daily = (title: string, url: string): Recurrence => ({ title, url, cadence: "daily", type: EventType.Activity });
const weekly = (title: string, url: string): Recurrence => ({ title, url, cadence: "weekly", type: EventType.Activity });
const monthly = (title: string, url: string, day = 1, type = EventType.Shop): Recurrence => ({ title, url, day, cadence: "monthly", type });

// Fixed game-server offsets, deliberately independent of the machine's timezone/DST.
// Dates remain server-calendar dates, matching the current application's inclusive end-date model.
export const GAME_PROFILES: Array<GameProfile> = [
    {
        id: "endfield",
        name: "Arknights: Endfield",
        resetClock: EVENT_SCHEDULES["endfield"],
        recurring: [
            daily("Daily Missions", `https://${wikiDomains.endfield.host}/wiki/Operational_Manual#Daily`),
            weekly("Weekly Routine", `https://${wikiDomains.endfield.host}/wiki/Weekly_Routine`),
        ]
    },
    {
        id: "fgo",
        name: "Fate Grand Order",
        resetClock: EVENT_SCHEDULES["fgo"],
        recurring: [
            daily("Daily Quests", `https://${wikiDomains.fgo.host}/wiki/Daily_Event_Quests`),
            weekly("Weekly Master Missions", "https://www.reddit.com/r/grandorder/search/?q=NA+Mission+author%3Ablazethefallen&sort=relevance&restrict_sr=on&t=week"),
            monthly("Da Vinci's Workshop", `https://${wikiDomains.fgo.host}/wiki/Da_Vinci%27s_Workshop`),
        ]
    },
    {
        id: "genshin",
        name: "Genshin Impact",
        resetClock: EVENT_SCHEDULES["genshin"],
        recurring: [
            daily("Daily Commissions", `https://${wikiDomains.genshin.host}/wiki/Commission`),
            weekly("Trounce Domain", `https://${wikiDomains.genshin.host}/wiki/Trounce_Domain`),
            monthly("Paimon's Bargains", `https://${wikiDomains.genshin.host}/wiki/Paimon%27s_Bargains`),
            monthly("Spiral Abyss", `https://${wikiDomains.genshin.host}/wiki/Spiral_Abyss`, 16, EventType.EndGame),
            monthly("Imaginarium Theater", `https://${wikiDomains.genshin.host}/wiki/Imaginarium_Theater`, 1, EventType.EndGame),
        ]
    },
    {
        id: "gf2",
        name: "Girls Frontline 2",
        resetClock: EVENT_SCHEDULES["gf2"],
        recurring: [
            daily("Daily Objectives", `https://${wikiDomains.gf2.host}/wiki/GFL2_Main_Screen#Daily_Missions`),
            weekly("Boss Fight", `https://${wikiDomains.gf2.host}/wiki/GFL2_Main_Screen#Combat_Simulations`),
            weekly("Peak Value Assessment", `https://${wikiDomains.gf2.host}/wiki/GFL2_Main_Screen#Combat_Simulations`),
            weekly("Boundary Push", `https://${wikiDomains.gf2.host}/wiki/Boundary_Push`),
            weekly("Phase Clash", `https://${wikiDomains.gf2.host}/wiki/Boundary_Push#Phase_Clash`),
            // Global phase changes at 08:00 UTC, alternating Tuesdays (gagether.wiki/en/games/gfl2).
            ...["Expansion Drills", "Extreme Peak"].map((title, index): Recurrence => ({
                title, type: EventType.Activity, cadence: "biweekly",
                url: `https://${wikiDomains.gf2.host}/wiki/GFL2_Main_Screen#Combat_Simulations`,
                anchor: index === 0 ? "2026-12-15" : "2026-12-08",
                resetClock: { utcOffset: 0, hour: 8, minute: 0, second: 0 }
            })),
        ]
    },
    {
        id: "hsr",
        name: "Honkai Star Rail",
        resetClock: EVENT_SCHEDULES["hsr"],
        recurring: [
            daily("Daily Training", `https://${wikiDomains.hsr.host}/wiki/Interastral_Peace_Guide/Daily_Training`),
            weekly("Echo of War", `https://${wikiDomains.hsr.host}/wiki/Echo_of_War`),
            { ...weekly("Currency Wars", `https://${wikiDomains.hsr.host}/wiki/Currency_Wars`), linked: true },
            { ...weekly("Simulated Universe", `https://${wikiDomains.hsr.host}/wiki/Simulated_Universe`), linked: true },
            monthly("Embers Exchange", `https://${wikiDomains.hsr.host}/wiki/Embers_Exchange`),
        ]
    },
    {
        id: "nte",
        name: "Neverness to Everness",
        resetClock: EVENT_SCHEDULES["nte"],
        recurring: [
            daily("Daily Activities", "https://nteguide.com/en/guides/daily-routine/"),
            weekly("City Stamina", "https://nte.perfectworld.com/en/index.html"),
            weekly("Circle Bounty Weekly Quests", "https://nte.perfectworld.com/en/index.html"),
        ]
    },
    {
        id: "wuwa",
        name: "Wuthering Waves",
        resetClock: EVENT_SCHEDULES["wuwa"],
        recurring: [
            daily("Daily Activities", `https://${wikiDomains.wuwa.host}/wiki/Guidebook/Activity`),
            weekly("Weekly Challenge", `https://${wikiDomains.wuwa.host}/wiki/Weekly_Challenge`),
            weekly("Fantasies of the Thousand Gateways", `https://${wikiDomains.wuwa.host}/wiki/Fantasies_of_the_Thousand_Gateways`),
            monthly("Shop Reset", `https://${wikiDomains.wuwa.host}/wiki/Store`),
        ]
    },
    {
        id: "zzz",
        name: "Zenless Zone Zero",
        resetClock: EVENT_SCHEDULES["zzz"],
        recurring: [
            daily("Errands", `https://${wikiDomains.zzz.host}/wiki/Compendium#Errands`),
            weekly("Notorious Hunt", `https://${wikiDomains.zzz.host}/wiki/Notorious_Hunt`),
            weekly("Hollow Zero", `https://${wikiDomains.zzz.host}/wiki/Hollow_Zero`),
            monthly("Signal Shop", `https://${wikiDomains.zzz.host}/wiki/Signal_Shop`),
        ]
    },
    {
        id: "silver-palace",
        name: "Silver Palace",
        resetClock: EVENT_SCHEDULES["silver-palace"],
        recurring: [
            daily("Daily Activities", `https://${wikiDomains.silverPalace.host}/guides/daily-and-weekly-routine/`),
            { ...weekly("Hilbert's Hotel", "https://tooltip.gg/silver-palace/guides/endgame/"), type: EventType.EndGame },
        ]
    },
];

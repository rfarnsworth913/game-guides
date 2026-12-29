import type { Event, EventClassification } from '@lib/types/events.type';
import { nteSubtype } from './nte-classification';
import { wuwaNeedsSubtype, wuwaSubtype } from './wuwa-classification';
import { zzzNeedsSubtype, zzzSubtype } from './zzz-classification';
import { EventAvailability, EventRecurrence, EventType } from '@lib/enums/event-types.enum';

/** Only these reviewed titles represent one enduring definition across source listings. */
export function reviewedEventIdentity(game: string, name: string): string | undefined {
    if (game !== 'endfield') { return globalThis.undefined; }
    const title = name.trim().replace(/\s+/g, ' ');
    if (/^Endmin! Let['’]s Sort the Prezzies!$/i.test(title)) { return "Endmin! Let's Sort the Prezzies!"; }
    if (/^Lucky Carrot['’]s Games of Wonder$/i.test(title)) { return "Lucky Carrot's Games of Wonder"; }
    if (/^Yuanyuan['’]s Blazing Stoves$/i.test(title)) { return "Yuanyuan's Blazing Stoves"; }
    if (/^Array Building: Mend(?:ing)? the Old Gash$/i.test(title)) { return 'Array Building: Mend the Old Gash'; }
    if (/^Caps! Shrooms! FUNGI!$/i.test(title)) { return 'Caps! Shrooms! FUNGI!'; }
    return globalThis.undefined;
}

/** Editor-requested exclusions; other games and similarly named activities remain untouched. */
export function excludedReviewedEvent(game: string, name: string): boolean {
    // The cycle advances through existing daily and weekly missions.
    if (game === 'genshin') {return /^To Temper Thyself and Journey Far\b/i.test(name.trim());}
    if (game === 'zzz') { return /^(?:Angels Support Operation|Watch Your Step)$/i.test(name.trim()); }
    if (game === 'endfield' && /^(?:The Stars Are With Me|Delver of the Cryptic|Purry Big Feline! RAWR!)$/i.test(name.trim())) { return true; }
    return game === 'endfield' && /^Workers?\s+Guards?:\s*Roll Call$/i.test(name.split(/\s*File:/i)[0].replace(/['’]/g, '').trim());
}

type EventReview = {subType: string; clearAfterExpiry?: true | 'season'};

const gf2Reviews = new Map<string, EventReview>([
    ['boss fight', {subType: 'Combat'}],
    ['boundary push', {subType: 'Combat'}],
    ['custom procurement', {subType: 'Summoning', clearAfterExpiry: true}],
    ['daily objectives', {subType: 'Daily'}],
    ['expansion drills', {subType: 'Combat'}],
    ['extreme peak', {subType: 'Combat'}],
    ['glittering starwish', {subType: 'Combat', clearAfterExpiry: true}],
    ['glittering starwish: stargazing pilgrimage', {subType: 'Combat', clearAfterExpiry: true}],
    ['iliad - part 1', {subType: 'Story'}],
    ['iliad - part 1.5', {subType: 'Story'}],
    ['iliad - part 2', {subType: 'Story'}],
    ['koleda procurement', {subType: 'Summoning', clearAfterExpiry: true}],
    ['nikketa procurement', {subType: 'Summoning', clearAfterExpiry: true}],
    ['ots-14 procurement', {subType: 'Summoning', clearAfterExpiry: true}],
    ['peak value assessment', {subType: 'Combat'}],
    ['phase clash', {subType: 'Combat'}],
]);

const genshinReviews = new Map<string, EventReview>([
    ['stygian onslaught: battle amid the great waves', {subType: 'Combat', clearAfterExpiry: 'season'}],
    ['test run - mitya, furina, valeriy, charlotte, rosaria', {subType: 'Test Run', clearAfterExpiry: true}],
    ['test run - zibai, linnea, illuga, aino, ningguang', {subType: 'Test Run', clearAfterExpiry: true}],
    ['the chalk prince and the dragon', {subType: 'Flagship'}],
    ['trial of the bastion', {subType: 'Puzzle'}],
    ['serenitea pot', {subType: 'Serenitea Pot'}],
    ['silverwing in pursuit of the moon', {subType: 'Flagship'}],
    ['spiral abyss', {subType: 'Combat'}],
    ['starlight voyage: spontaneous composition', {subType: 'Miliastra Wonderland', clearAfterExpiry: true}],
    ['stress block smashing project', {subType: 'Puzzle'}],
    ['mutual aid in bloom: into the frostlands', {subType: 'Guide'}],
    ['overflowing favor', {subType: 'Overflowing Favor', clearAfterExpiry: true}],
    ["paimon's bargains", {subType: 'Shop'}],
    ['predictive victory dynamics', {subType: 'Ranking'}],
    ['raiment collection: radiance ablaze', {subType: 'Miliastra Wonderland', clearAfterExpiry: true}],
    ['imaginarium theater', {subType: 'Combat'}],
    ['ley line overflow', {subType: 'Farming', clearAfterExpiry: true}],
    ['long night', {subType: 'Web', clearAfterExpiry: true}],
    ['miliastra wonderland', {subType: 'Miliastra Wonderland'}],
    ['miliastra wonderland: moments to treasure', {subType: 'Web', clearAfterExpiry: true}],
    ['daily commissions', {subType: 'Daily'}],
    ['encounter: interlude of the long journey', {subType: 'Repertoire of Myriad Melodies', clearAfterExpiry: true}],
    ['genius invokation tcg', {subType: 'TCG'}],
    ['great expeditionist challenge', {subType: 'Flagship Event'}],
    ['hour of ruin', {subType: 'Story', clearAfterExpiry: true}],
    ['trounce domain', {subType: 'Combat'}],
    ['unreconciled stars', {subType: 'Story'}],
    ['wishful drops', {subType: 'Story'}],
    ['where kristall roots run deep', {subType: 'Exploration'}],
    ['ya-hoho! compendium', {subType: 'Character Wish'}],
    ['carefree snowball fight', {subType: 'Co-op Event'}],
    ['chronicle of polyphony', {subType: 'Battle Pass'}],
]);

export function genshinEventTitle(name: string): string {
    if (/^Overflowing Favor(?: \d{4}-\d{2}-\d{2})?$/i.test(name.trim())) {return 'Overflowing Favor';}
    return /^Ley Line Overflow(?: \d{4}-\d{2}-\d{2})?$/i.test(name.trim()) ? 'Ley Line Overflow' : name;
}

export function gameEventReview(game: string, name: string): EventReview | undefined {
    const title = name.trim().replace(/\s+/g, ' ').replaceAll('’', "'").toLowerCase();
    if (game === 'wuwa' && title === 'glamour couture') {return {subType: 'Costume Trial', clearAfterExpiry: true};}
    if (game === 'gf2') {return gf2Reviews.get(title);}
    if (game === 'genshin') {return genshinReviews.get(genshinEventTitle(title).toLowerCase());}
    return globalThis.undefined;
}

/** Explicit editor-approved naming rules; unrelated titles and games retain their classification. */
const starRailTasks = new Map([
    ['interastral peace gala: road to fame', 'Combat'],
    ['the fluffy movie: overheated', 'Flagship'],
    ['cosmic aesthetics: phantasia showstage', 'Costume Warp'],
    ['myriad symphony', 'Login'],
    ['planar fissure', 'Bonus Drops Event'],
    ['relic recon', 'Relic Recon'],
    ['stellar companions', 'Character Selector'],
    ['daily training', 'Daily'], ['echo of war', 'Combat'], ['currency wars', 'Currency Wars'],
    ['simulated universe', 'Simulated Universe'], ['embers exchange', 'Shop'],
    ['anomaly arbitration', 'Combat'], ['apocalyptic shadow', 'Combat'],
    ['forgotten hall', 'Combat'], ['pure fiction', 'Combat'],
]);

function starRailSubtype(title: string): string | undefined {
    if (/^Cyclical Extrapolation(?:\s*:|$)/i.test(title)) { return 'Cyclical Extrapolation'; }
    if (/^Aptitude Showcase(?:\s*[-\u2013\u2014:]|$)/i.test(title)) { return 'Character Trial'; }
    if (/^Realm of the Strange$/i.test(title)) { return 'Farming'; }
    return starRailTasks.get(title.toLowerCase());
}

export function classifyGameEvent(game: string, name: string, classification: EventClassification): EventClassification {
    if (game === 'zzz' && zzzNeedsSubtype(classification.subType)) {
        const subType = zzzSubtype(name);
        if (subType) { return { ...classification, subType }; }
    }
    if (game === 'wuwa' && wuwaNeedsSubtype(classification.subType, name)) {
        const subType = wuwaSubtype(name);
        if (subType) { return { ...classification, subType }; }
    }
    if (game === 'nte' && !classification.subType?.trim()) {
        const subType = nteSubtype(name.trim());
        if (subType) { return { ...classification, subType }; }
    }
    if (game === 'hsr' && (!classification.subType?.trim() || classification.subType.trim().toLowerCase() === 'temporary')) {
        const subType = starRailSubtype(name.trim());
        if (subType) { return { ...classification, subType }; }
    }
    const review = gameEventReview(game, name);
    if (review) { return { ...classification, subType: review.subType }; }
    if (game === 'genshin') {
        if (/^crafting$/i.test(classification.subType?.trim() ?? '')) { return { ...classification, subType: 'Crafting' }; }
        return classification;
    }
    if (game === 'fgo') {
        const title = name.trim().replace(/\s+\(US\)$/i, '');
        if (/^Da Vinci['\u2019]s Workshop$/i.test(title)) { return { ...classification, subType: 'Shop' }; }
        if (/^Daily Quests?$/i.test(title)) { return { ...classification, subType: 'Daily' }; }
        if (/^Weekly Master Missions$/i.test(title)) { return { ...classification, subType: 'Weekly Mission' }; }
        if (/^Winter Reinforcements & Story Clear Support Campaign 2026$/i.test(title)) {
            return { ...classification, subType: 'Login Event' };
        }
        if (/^Interlude Campaign 21$/i.test(title)) { return { ...classification, subType: 'Interludes' }; }
        if (/^Lostbelt No\.\s*[67] Clear Support Campaign$/i.test(title)) { return { ...classification, subType: 'Support Campaign' }; }
        if (/^(?:Christmas 2026 Event|Mystery House Crafters|Space Phantasmoon)$/i.test(title)) {
            return { ...classification, subType: 'Narrative Event' };
        }
        if (/^(?:Another Christmas Countdown Calendar 2026|Christmas 2026 Pre-Release Campaign|FGO Advent Calendar 2026|FGO Thanksgiving Special 2026)$/i.test(title)) {
            return { ...classification, subType: 'Login Event' };
        }
    }
    if (game === 'silver-palace' && name === 'Starlight Gleaning') {
        return { ...classification, subType: 'Skin Gacha' };
    }
    if (game === 'silver-palace' && name === "Hilbert's Hotel") {
        return { ...classification, type: EventType.EndGame, subType: 'Roguelike' };
    }
    if (game === 'silver-palace' && name === 'Daily Activities') {
        return { ...classification, type: EventType.Activity, subType: 'Daily' };
    }
    if (game === 'endfield') {
        const title = name.trim();
        if (/^Delver of the Cryptic\s*:/i.test(title)) { return { ...classification, subType: 'Delver of the Cryptic' }; }
        if (/^Echoes of War$/i.test(title)) { return { ...classification, subType: 'Combat' }; }
        if (/^Etchings of Our Cosmic Dreams$/i.test(title)) { return { ...classification, subType: 'Space Exploration' }; }
        if (/^Etchspace Salvage$/i.test(title)) { return { ...classification, subType: 'Etchspace Salvage' }; }
        if (/^Monumental Revelation: Tyranny$/i.test(title)) { return { ...classification, subType: 'Challenge' }; }
        if (/^Purry Big Feline! RAWR!$/i.test(title)) { return { ...classification, subType: 'Giveaway' }; }
        if (/^(?:Combat Drills|Contin?gency Contract)\b/i.test(title)) {
            return { type: EventType.Combat, subType: 'Combat', availability: EventAvailability.Limited };
        }
        if (/^Curious Use of Xiranite$/i.test(title)) {
            return { type: EventType.Activity, subType: 'Guide', availability: EventAvailability.Limited };
        }
        if (/^New Era for the Myriad Souls$/i.test(title) || /^(Endmin!|Lucky Carrot)/.test(reviewedEventIdentity(game, title) ?? '')) {
            return { ...classification, type: EventType.Activity, subType: 'Fun & Games' };
        }
        if (/^Season of Fervor$/i.test(title)) { return { ...classification, subType: 'Echoes of War', availability: EventAvailability.Limited }; }
        if (/^(?:Sanity Supply|Roaming Wilderpaw(?: Sign-In)?)$/i.test(title)) { return { ...classification, subType: 'Login Event', availability: EventAvailability.Limited }; }
        if (/^Runners['\u2019] Steeplechase$/i.test(title)) { return { ...classification, subType: 'Fun & Games' }; }
        if (/^RISE! MEGA ARENA!$/i.test(title)) { return { ...classification, subType: 'Challenge' }; }
        if (/^(?:Supply: Wuling Super Chef|Supply Exploration Day)$/i.test(title)) { return { ...classification, subType: 'Supply' }; }
        if (/^(?:Stock Redistribution|Stamina Spend)$/i.test(title)) { return { ...classification, subType: 'Repeatable' }; }
        if (/^Shroomy Gathering$/i.test(title)) { return { ...classification, subType: 'Login', availability: EventAvailability.Limited }; }
        if (/^Weekly Routine$/i.test(title)) { return { ...classification, type: EventType.Activity, subType: 'Weekly Task' }; }
        if (/^Trial of Swordmancy$/i.test(title)) { return { ...classification, subType: 'Combat' }; }
        if (/^The Stars Are With Me$/i.test(title)) { return { ...classification, type: EventType.Activity, subType: 'Login' }; }
        if (/^The Rooted Realm$/i.test(title)) { return { ...classification, type: EventType.Activity, subType: 'Fun & Games' }; }
        if (/^Survival Training$/i.test(title)) { return { ...classification, type: EventType.Activity, subType: 'Challenge' }; }
        if (reviewedEventIdentity(game, title) === "Yuanyuan's Blazing Stoves") { return { ...classification, type: EventType.Activity, subType: 'Fun & Games' }; }
        if (/^Trial of the Bow$/i.test(title)) { return { ...classification, type: EventType.Activity, subType: 'Challenge' }; }
        if (/^Workers?/i.test(title) && excludedReviewedEvent(game, title)) { return { ...classification, type: EventType.Activity, subType: 'Giveaway', availability: EventAvailability.Limited }; }
        if (/^Umbral Monument\b/i.test(title)) { return { ...classification, subType: 'Combat' }; }
        if (/^Carly['’]s\b/i.test(title)) { return { ...classification, type: EventType.Activity, subType: 'Camera' }; }
        if (/^Cleanse and Rinse$/i.test(title)) { return { ...classification, type: EventType.Activity, subType: 'Fun & Games' }; }
        if (/^Daily (Routine|Activities|Missions)$/i.test(title)) { return { ...classification, type: EventType.Activity, subType: 'Daily' }; }
        if (/^Arena of Games$/i.test(title)) { return { ...classification, type: EventType.Activity, subType: 'Challenge' }; }
        if (reviewedEventIdentity(game, title) === 'Array Building: Mend the Old Gash') {
            return { type: EventType.Activity, subType: 'Building', availability: EventAvailability.Permanent };
        }
        if (/^Back to the Rustics$/i.test(title)) { return { type: EventType.Story, subType: 'Narrative', availability: EventAvailability.Limited }; }
        if (reviewedEventIdentity(game, title) === 'Caps! Shrooms! FUNGI!') { return { ...classification, type: EventType.Activity, subType: 'Guide' }; }
    }
    if (game === 'endfield' && /^AIC Support\b/i.test(name.trim())) {
        return { ...classification, subType: 'AIC Production' };
    }
    return classification;
}

export function isImportedBattlePass(game: string, event: Event): boolean {
    if (event.source === 'editor') {return false;}
    // Circle Bounty Weekly Quests is a configured weekly mission, independent of the pass listing.
    if (game === 'nte' && event.name === 'Circle Bounty Weekly Quests' && event.schedule.recurrence === EventRecurrence.Weekly) {return false;}
    const classification = classifyGameEvent(game, event.name, event.classification);
    return [event.classification, classification].some(item => item.type === EventType.BattlePass ||
        /^battle[ -]?pass(?: event)?$/i.test(item.subType?.trim() ?? '')) ||
        (game === 'genshin' && /^Bequeathed Bounty(?: 20\d\d-\d\d-\d\d)?$/i.test(event.name.trim()));
}


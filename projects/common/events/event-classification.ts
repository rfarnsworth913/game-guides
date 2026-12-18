import type { EventClassification } from '@lib/types/events.type';
import { EventAvailability, EventType } from '@lib/enums/event-types.enum';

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
    if (game === 'endfield' && /^(?:The Stars Are With Me|Delver of the Cryptic|Purry Big Feline! RAWR!)$/i.test(name.trim())) { return true; }
    return game === 'endfield' && /^Workers?\s+Guards?:\s*Roll Call$/i.test(name.split(/\s*File:/i)[0].replace(/['’]/g, '').trim());
}

/** Explicit editor-approved naming rules; unrelated titles and games retain their classification. */
export function classifyGameEvent(game: string, name: string, classification: EventClassification): EventClassification {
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


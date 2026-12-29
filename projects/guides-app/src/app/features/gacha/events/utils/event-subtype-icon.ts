import {
    type LucideIcon, LucideTag,
    LucideClipboardCheck, LucideCalendarDays, LucideRepeat, LucideHourglass, LucideInfinity,
    LucideKeyRound, LucideLogIn, LucideCalendarCheck, LucideSparkles, LucideSprout,
    LucideGift, LucideTicket, LucideStore, LucidePackage, LucideBookOpen,
    LucideScrollText, LucideFlag, LucideCompass, LucideOrbit, LucideUsers,
    LucideGlobe, LucideClapperboard, LucideAudioLines, LucidePenTool, LucideCamera,
    LucideCrosshair, LucideSwords, LucideTrophy, LucideChartNoAxesColumn, LucideRoute,
    LucidePuzzle, LucideLayers, LucideStar, LucideSword, LucideUserRoundCheck,
    LucideShirt, LucideGamepad2, LucideClub, LucideGauge, LucideFish,
    LucideHammer, LucideBuilding, LucideFactory,
} from '@lucide/angular';

const normalize = (value: string) => value.trim().toLowerCase().replace(/-/g, ' ');
const icons = new Map<string, LucideIcon>();

function register(icon: LucideIcon, ...labels: string[]): void {
    for (const label of labels) {icons.set(normalize(label), icon);}
}

register(LucideClipboardCheck, "Daily", "Daily Task");
register(LucideCalendarDays, "Weekly", "Weekly Mission", "Weekly Task", "Weekly Linked", "Biweekly", "Monthly", "Patch");
register(LucideRepeat, "Custom", "Repeatable");
register(LucideHourglass, "temporary", "Limited-time");
register(LucideInfinity, "permanent");
register(LucideKeyRound, "Early Unlock Event");
register(LucideLogIn, "Login", "Login Event", "Return");
register(LucideCalendarCheck, "Web Login");
register(LucideSparkles, "Bonus Drops Event", "Overflowing Favor", "Ley Line Overflow", "Planar Fissure", "Realm of the Strange", "Double Drops", "Drop Boost", "Bonus Drops");
register(LucideSprout, "Farming");
register(LucideGift, "Giveaway", "Limited Rewards", "Milestone", "Mail");
register(LucideTicket, "Redemption Codes", "Battle Pass");
register(LucideStore, "Shop");
register(LucidePackage, "Supply", "Support Campaign");
register(LucideBookOpen, "Story", "Narrative", "Narrative Event", "Archon Quest", "Interludes");
register(LucideScrollText, "Guide");
register(LucideFlag, "Flagship", "Flagship Event");
register(LucideCompass, "Exploration");
register(LucideOrbit, "Space Exploration", "Simulated Universe");
register(LucideUsers, "Co-op Event", "Collaboration");
register(LucideGlobe, "Web", "Web Event");
register(LucideClapperboard, "Film Festival");
register(LucideAudioLines, "Repertoire", "Monologue");
register(LucidePenTool, "Fan Creation");
register(LucideCamera, "Camera", "Kamera");
register(LucideCrosshair, "Echoes of War", "Critical Node", "Threshold Simulation");
register(LucideSwords, "Combat", "Echo Combat", "Annihilation Simulacrum", "Stygian Onslaught", "Heated Battle Mode", "Currency Wars");
register(LucideTrophy, "Challenge", "End-game", "Endstate Matrix");
register(LucideChartNoAxesColumn, "Ranking");
register(LucideRoute, "Roguelike", "Delver of the Cryptic", "Enigma of the Labyrinth", "Cyclical Extrapolation");
register(LucidePuzzle, "Puzzle", "Brainstorm");
register(LucideLayers, "Etchspace Salvage", "Relic Recon");
register(LucideStar, "Banner", "Character Wish", "Chronicled Wish", "Character Warp", "Resonator Convene", "Summoning");
register(LucideSword, "Weapon Wish", "Weapon Convene", "Light Cone Warp");
register(LucideUserRoundCheck, "Character Trial", "Test Run", "Anniversary 5-Star Character Selection", "Character Selector");
register(LucideShirt, "Costume", "Skin Gacha", "Costume Warp");
register(LucideGamepad2, "Activity", "Fun & Games", "Miliastra Wonderland");
register(LucideClub, "TCG", "The Forge Realm's Temper");
register(LucideGauge, "Racing");
register(LucideFish, "Fishing");
register(LucideHammer, "Crafting");
register(LucideBuilding, "Building", "Serenitea Pot");
register(LucideFactory, "AIC Production", "Management");

export function eventTypeIcon(type: string): LucideIcon {
    return icons.get(normalize(type)) ?? LucideTag;
}

export function eventSubtypeIcon(subtype: string, type = ''): LucideIcon {
    return icons.get(normalize(subtype)) ?? eventTypeIcon(type);
}

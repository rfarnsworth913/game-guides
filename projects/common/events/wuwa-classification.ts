const namedSubtypes = new Map([
    ['All Out! Towards the Peaks of Prestige', 'Echo Combat'],
    ['Capturing Starlight', 'Camera'],
    ['Cube, Cubic n Cubie', 'Puzzle'],
    ['Daily Activities', 'Daily'],
    ['Doubled Pawns Matrix', 'Combat'],
    ['Dreaming Deep', 'Film Festival'],
    ['Endstate Matrix: Doomsday Cycle', 'Endstate Matrix'],
    ['Fantasies of the Thousand Gateways', 'Roguelike'],
    ['Footprints on Frostlands', 'Camera'],
    ['Peaks of Prestige: Rekindled Duel', 'Echo Combat'],
    ['Phantasma Dreamland', 'Puzzle'],
    ['Somnium Labyrinth', 'Combat'],
    ['Tidal Defense Simulator', 'Combat'],
    ['Your Summer Will Never Wither', 'Story'],
    ['Pioneer Podcast', 'Battle Pass'],
    ['Shop Reset', 'Shop'],
    ['Tower of Adversity', 'Combat'],
    ['Weekly Challenge', 'Weekly'],
    ['Whimpering Wastes', 'Combat'],
    ['Starpath Reverbs II', 'Selectable Resonator Convene'],
    ['Tideforge Reverbs II', 'Selectable Weapon Convene'],
]);

export function wuwaSubtype(name: string): string | undefined {
    return namedSubtypes.get(name.trim().replace(/^Pioneer Podcast 20\d\d-\d\d-\d\d$/, 'Pioneer Podcast'));
}

export function wuwaNeedsSubtype(value?: string): boolean {
    return /^(?:temporary|permanent)?$/i.test(value?.trim() ?? '');
}

export function wuwaClearable(value: string): boolean {
    return /^(?:(?:Selectable )?(?:Resonator|Weapon) Convene|Login|Character Trial|Redemption Code|Battle Pass|Web)$/i.test(value);
}

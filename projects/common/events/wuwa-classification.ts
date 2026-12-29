const namedSubtypes = new Map([
    ['Absolute Pulsation: Skull Thrasher', 'Weapon Convene'],
    ['Absolute Pulsation: Spectral Trigger', 'Weapon Convene'],
    ['All Out! Towards the Peaks of Prestige', 'Echo Combat'],
    ["Behold, New Federation's Tomorrow!", 'Login'],
    ['Capturing Starlight', 'Camera'],
    ['Cube, Cubic n Cubie', 'Puzzle'],
    ['Daily Activities', 'Daily'],
    ['Doubled Pawns Matrix', 'Combat'],
    ['Dreaming Deep', 'Film Festival'],
    ['Dreaming Upon the Moon', 'Resonator Convene'],
    ['Endstate Matrix: Doomsday Cycle', 'Endstate Matrix'],
    ['Fantasies of the Thousand Gateways', 'Roguelike'],
    ['Footprints on Frostlands', 'Camera'],
    ['New Federation Encounters', 'Web Login'],
    ['Peaks of Prestige: Rekindled Duel', 'Echo Combat'],
    ['Phantasma Dreamland', 'Puzzle'],
    ['Rekindled Embers of Rage', 'Resonator Convene'],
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

export function wuwaNeedsSubtype(value: string | undefined, name: string): boolean {
    if (value === 'Web' && wuwaSubtype(name) === 'Web Login') {return true;}
    return /^(?:temporary|permanent)?$/i.test(value?.trim() ?? '');
}

export function wuwaClearable(value: string): boolean {
    return /^(?:(?:Selectable )?(?:Resonator|Weapon) Convene|Login|Character Trial|Redemption Code|Battle Pass|Web|Web Login)$/i.test(value);
}

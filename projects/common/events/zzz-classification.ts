const reviewed = new Map([
    ['Battle Trial: Tidal Wave', 'Combat'],
    ['Shiyu Defense', 'Combat'],
    ['Trails of the Hobbling Crow', 'Story'],
    ['Errands', 'Daily'],
    ['Hollow Zero', 'Roguelike'],
    ['Notorious Hunt', 'Combat'],
    ['Signal Shop', 'Shop'],
    ['Deadly Assault', 'Combat'],
    ['New Eridu City Fund', 'Battle Pass'],
    ['Data Bounty: Combat Simulation', 'Farming'],
    ['Enigma of the Labyrinth: Spooky Trial', 'Enigma of the Labyrinth'],
    ['Shiyu Defense: Critical Node', 'Critical Node'],
]);

export function zzzSubtype(name: string): string | undefined {
    return reviewed.get(name.trim().replace(/ 20\d\d-\d\d-\d\d$/, ''));
}

export function zzzNeedsSubtype(value?: string): boolean {
    return /^(?:temporary|permanent|in-game|limited(?:-time)?)?$/i.test(value?.trim() ?? '');
}

export function zzzClearable(value: string): boolean {
    return /^(?:Login|Character Trial|Web|Social Media|Battle Pass|Farming|Collaboration|Mail)$/i.test(value);
}

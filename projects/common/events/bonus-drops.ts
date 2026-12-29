// Farming also covers activities without a daily bonus. Match those by title only.
const titles: Record<string, string[]> = {
    genshin: ['overflowing favor', 'ley line overflow', 'overflowing mastery'],
    hsr: ['planar fissure', 'realm of the strange', 'garden of plenty'],
    wuwa: ['bountiful crescendo', 'chord cleansing'],
    zzz: ['data bounty: combat simulation', 'data bounty: routine cleanup'],
};

export function isBonusDrop(game: string, name: string, subtype = ''): boolean {
    const title = name.trim().toLowerCase().replace(/ 20\d\d-\d\d-\d\d$/, '');
    return titles[game]?.includes(title) || /^(?:(?:bonus|double|triple) (?:drops?|rewards?)|drop (?:boost|bonus)|overflowing favor)(?: event)?$/i.test((subtype ?? '').trim().replace(/-/g, ' '));
}

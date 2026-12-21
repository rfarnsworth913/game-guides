/** Exact hosts only. Keep former hosts here so old bookmarks and scan definitions resolve consistently. */
export const wikiDomains = {
    aceCombat: { host: 'acecombat.wiki.gg', aliases: ['acecombat.fandom.com'] },
    wuwa: { host: 'wutheringwaves.wiki.gg', aliases: ['wutheringwaves.fandom.com'] },
    endfield: { host: 'endfield.wiki.gg', aliases: [] },
    fgo: { host: 'fategrandorder.fandom.com', aliases: [] },
    genshin: { host: 'genshin-impact.fandom.com', aliases: [] },
    hsr: { host: 'honkai-star-rail.fandom.com', aliases: [] },
    zzz: { host: 'zenless-zone-zero.fandom.com', aliases: [] },
    nte: { host: 'neverness-to-everness.fandom.com', aliases: [] },
    gf2: { host: 'iopwiki.com', aliases: [] },
    silverPalace: { host: 'silverpalacegame.wiki', aliases: [] },
    silverPalaceAlt: { host: 'silver-palace.wiki', aliases: [] },
};

const replacements = new Map(Object.values(wikiDomains).flatMap(({ host, aliases }) =>
    aliases.map(alias => [alias, host] as const)));

export function canonicalWikiUrl(value: string): string {
    if (!/^https?:\/\//i.test(value)) { return value; }
    const url = new URL(value);
    const host = replacements.get(url.hostname);
    if (!host || url.username || url.password || url.port) { return value; }
    url.hostname = host;
    url.protocol = 'https:';
    return url.href;
}

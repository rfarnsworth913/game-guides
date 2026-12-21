/** Managed story sources use independent checkpoints and review records. */
export const YOUTUBE_STORY_SOURCES = [
    { id: "endfield-official", gameId: "endfield", url: "https://www.youtube.com/@arknightsendfieldEN", description: "Official source for Endfield content", category: "Official videos" },
    { id: "endfield-adsik-slake", gameId: "endfield", url: "https://www.youtube.com/@Adsik-Slake", description: "Lore content for Endfield", category: "Lore videos" },
    { id: "endfield-draknus2009", gameId: "endfield", url: "https://www.youtube.com/@draknus2009", description: "Lore about Endfield", category: "Lore videos" },
    { id: "endfield-kukkikaze", gameId: "endfield", url: "https://www.youtube.com/@kukkikaze", description: "Endfield story and lore from kukkikaze", category: "Lore videos", newUploadsOnly: true },
    { id: "genshin-zagorsek", gameId: "genshin", url: "https://www.youtube.com/@Zagorsek", description: "Genshin Impact community videos: @Zagorsek", category: "Community videos" },
    { id: "genshin-hamelin", gameId: "genshin", url: "https://www.youtube.com/@hamelin_", description: "Genshin Impact community videos: @hamelin_", category: "Community videos" },
    { id: "genshin-ucb7ve", gameId: "genshin", url: "https://www.youtube.com/channel/UCb7ve-ncnLh41F4sYpFTcXA", description: "Genshin Impact community videos: channel/UCb7ve-ncnLh41F4sYpFTcXA", category: "Community videos" },
    { id: "genshin-uctm9", gameId: "genshin", url: "https://www.youtube.com/channel/UCtm9x4vJs9E5ztTLgs_pxig", description: "Genshin Impact community videos: channel/UCtm9x4vJs9E5ztTLgs_pxig", category: "Community videos" },
    { id: "genshin-kkomdastro", gameId: "genshin", url: "https://www.youtube.com/@KKOMDASTRO", description: "Genshin Impact community videos: @KKOMDASTRO", category: "Community videos" },
    { id: "genshin-kieruart", gameId: "genshin", url: "https://www.youtube.com/@KieruArt", description: "Genshin Impact community videos: @KieruArt", category: "Community videos" },
    { id: "genshin-projectmons", gameId: "genshin", url: "https://www.youtube.com/@ProjectMons", description: "Genshin Impact community videos: @ProjectMons", category: "Community videos" },
    { id: "genshin-rawfler", gameId: "genshin", url: "https://www.youtube.com/@Rawfler", description: "Genshin Impact community videos: @Rawfler", category: "Community videos" },
    { id: "genshin-subutai-production", gameId: "genshin", url: "https://www.youtube.com/@SubutaiProduction", description: "Genshin Impact community videos: @SubutaiProduction", category: "Community videos" },
    { id: "genshin-branonline", gameId: "genshin", url: "https://www.youtube.com/@BranOnline", description: "Genshin Impact community videos: @BranOnline", category: "Community videos" },
    { id: "genshin-jordinary", gameId: "genshin", url: "https://www.youtube.com/@JordinaryYT", description: "Genshin Impact community videos: @JordinaryYT", category: "Community videos" },
    { id: "genshin-1paimon", includeShorts: true, shortsOnly: true, gameId: "genshin", url: "https://www.youtube.com/@1paimon", description: "Genshin Impact Shorts: @1paimon", category: "Community videos" },
    { id: "variety-eizentv", gameId: "global", url: "https://www.youtube.com/@eizenTV", description: "Various Games: @eizenTV", category: "Community videos" },
    { id: "variety-findingpurposes", gameId: "global", url: "https://www.youtube.com/@FindingPurposes", description: "Multi-game story content: @FindingPurposes", category: "Community videos" },
    { id: "variety-gachagamer", gameId: "global", url: "https://www.youtube.com/@GachaGamerYouTube", description: "Variety of games: @GachaGamerYouTube", category: "Community videos" },
    { id: "variety-gachahubs", includeShorts: true, gameId: "global", url: "https://www.youtube.com/@GachaHubs", description: "Variety of games: @GachaHubs", category: "Community videos" },
] as const;
export type YouTubeStorySource = typeof YOUTUBE_STORY_SOURCES[number];

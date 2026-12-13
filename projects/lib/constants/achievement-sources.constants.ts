export const GENSHIN_ACHIEVEMENT_SOURCE = "https://genshin-impact.fandom.com/wiki/Achievement";
export const HSR_ACHIEVEMENT_SOURCE = "https://honkai-star-rail.fandom.com/wiki/Achievement";
export const ZZZ_ACHIEVEMENT_SOURCE = "https://zenless-zone-zero.fandom.com/wiki/Achievement";

/** Managed category indexes; successful imports are refreshed once per confirmed released patch. */
export const ACHIEVEMENT_SOURCES = [
    { gameId: "genshin", url: GENSHIN_ACHIEVEMENT_SOURCE, section: "achievement categories", rewardName: "Primogem", updatePolicy: "released-patch" },
    { gameId: "hsr", url: HSR_ACHIEVEMENT_SOURCE, section: "achievement categories", rewardName: "Stellar Jade", updatePolicy: "released-patch" },
    { gameId: "zzz", url: ZZZ_ACHIEVEMENT_SOURCE, section: "achievement groups", rewardName: "Polychrome", updatePolicy: "released-patch" },
] as const;

export const getAchievementSource = (gameId?: string) => ACHIEVEMENT_SOURCES.find(source => source.gameId === gameId);

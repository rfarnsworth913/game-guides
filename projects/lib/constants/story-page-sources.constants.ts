import { wikiDomains } from "./wiki-domains";
/** Section-scoped URL comparisons against each game's story collection. */
export const STORY_PAGE_SOURCES = [
    { id: "endfield-echoes-of-war-stages", gameId: "endfield", url: `https://${wikiDomains.endfield.host}/wiki/Echoes_of_War`,
        description: "Endfield: Echoes of War stages", system: "wiki-gg", category: "End-Game Activities / Echoes of War stages",
        sectionHeading: "List of Stages", itemKind: "links", updatePolicy: "weekly", matchBy: "url" },
    { id: "endfield-etchspace-salvage-zones", gameId: "endfield", url: `https://${wikiDomains.endfield.host}/wiki/Etchspace_Salvage`,
        description: "Endfield: Etchspace Salvage zones", system: "wiki-gg", category: "End-Game Activities / Etchspace Salvage zones",
        sectionHeading: "Zones", itemKind: "subsections", updatePolicy: "weekly", matchBy: "url" },
    { id: "endfield-game8-missions", gameId: "endfield", url: "https://game8.co/games/Arknights-Endfield/archives/526121",
        description: "Endfield: Game8 mission inventory", system: "game8", category: "Missions / Game8",
        sectionHeading: "All Main Mission Chapters and Processes; All Operator Side Missions", itemKind: "mission-tables", updatePolicy: "weekly", matchBy: "url" },
    { id: "genshin-archon-quests", gameId: "genshin", url: `https://${wikiDomains.genshin.host}/wiki/Archon_Quest`,
        description: "Genshin Impact: primary story quests", system: "fandom", category: "Main Story / Archon Quests",
        sectionHeading: "Teyvat Storyline; Interludes", itemKind: "archon-quest-tables", updatePolicy: "released-patch", matchBy: "url" },
    { id: "endfield-intel-gathering", gameId: "endfield", url: `https://${wikiDomains.endfield.host}/wiki/Intel_Gathering`,
        description: "Endfield: Intel Gathering collection items", system: "wiki-gg", category: "Collectibles / Intel Gathering",
        sectionHeading: "List of Intel Gathering", itemKind: "links", updatePolicy: "released-patch", matchBy: "url" },
] as const;
export type StoryPageSource = typeof STORY_PAGE_SOURCES[number];

/** Section-scoped weekly URL comparisons against each game's story collection. */
export const STORY_PAGE_SOURCES = [
    { id: "endfield-echoes-of-war-stages", gameId: "endfield", url: "https://endfield.wiki.gg/wiki/Echoes_of_War",
        description: "Endfield: Echoes of War stages", system: "wiki-gg", category: "End-Game Activities / Echoes of War stages",
        sectionHeading: "List of Stages", itemKind: "links", updatePolicy: "weekly", matchBy: "url" },
    { id: "endfield-etchspace-salvage-zones", gameId: "endfield", url: "https://endfield.wiki.gg/wiki/Etchspace_Salvage",
        description: "Endfield: Etchspace Salvage zones", system: "wiki-gg", category: "End-Game Activities / Etchspace Salvage zones",
        sectionHeading: "Zones", itemKind: "subsections", updatePolicy: "weekly", matchBy: "url" },
] as const;
export type StoryPageSource = typeof STORY_PAGE_SOURCES[number];

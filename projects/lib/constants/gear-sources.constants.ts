import { wikiDomains } from "./wiki-domains";
/** Shared equipment discovery runs only after a confirmed patch release. */
export const GEAR_SOURCES = [
    { id: "endfield-gear", gameId: "endfield", gameFolder: "arknights-endfield", url: `https://${wikiDomains.endfield.host}/wiki/Gear`,
        description: "Endfield: character gear", system: "wiki-gg", updatePolicy: "released-patch", matchBy: "url" },
    { id: "genshin-artifacts", gameId: "genshin", gameFolder: "genshin-impact", url: `https://${wikiDomains.genshin.host}/wiki/Artifact`,
        description: "Genshin Impact: artifacts", system: "fandom", updatePolicy: "released-patch", matchBy: "url" },
] as const;
export type GearSource = typeof GEAR_SOURCES[number];

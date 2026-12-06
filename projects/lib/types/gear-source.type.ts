import type { EquipmentDefinition } from "./equipment.type";
import type { Version } from "./version.type";

/** Shared equippable item evidence. Owned copies and rolled stats remain account data. */
export type GearSourceItem = {
    id: string;
    name: string;
    url: string;
    rarityMax: number | null;
    slot: string;
    icon: string;
    sourceIconUrl: string;
    setName: string;
    setUrl: string;
    setBonuses: NonNullable<EquipmentDefinition["setBonuses"]>;
    missingFields: Array<string>;
    matched: boolean;
};

export type GearSourceReview = {
    sourceId: string;
    gameId: string;
    sourceUrl: string;
    description: string;
    patchKey: string;
    version: Version;
    scannedAt: string;
    comparedAt: string;
    items: Array<GearSourceItem>;
};

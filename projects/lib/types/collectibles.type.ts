/** Shared collectible definitions. Category names/IDs are game data, never an enum. */
export type Collectible = {
    id: string;
    name: string;
    url: string;
    description?: string;
};

export type CollectibleCategory = {
    id: string;
    name: string;
    url?: string;
    description?: string;
    icon?: string;
    collectibles: Array<Collectible>;
};

export type CollectibleCategory = {
    name: string;                                          // Display name of the collectible category
    icon?: string;                                         // Optional icon representing the category
    description?: string;                                  // Optional description of the category
    url: string;                                           // URL for more information about the category

    id: string;                                            // Unique identifier for the collectible category

    collectibles: Array<Collectible>;                      // List of collectibles belonging to this category
};

export type Collectible = {
    name: string;                                          // Display name of the collectible
    icon?: string;                                         // Optional icon representing the collectible
    description?: string;                                  // Optional description of the collectible
    url: string;                                           // URL for more information about the collectible

    id: string;                                            // Unique identifier for the collectible

    location?: string;                                     // Optional location of the collectible
    version?: string;                                      // Game version in which the collectible was introduced
};

import type { MaterialSourceType, MaterialUsage } from "@lib/enums/materials.enum";
import type { ItemRequirement, Rarity } from "./item.type";


export type Inventory = {
    categories: Array<InventoryCategory>;                  // List of inventory categories
    rarities?: Rarity[];
    families: Array<MaterialFamily>;                       // List of material families
    materials: Array<Material>;                            // List of materials
    recipes: Array<MaterialRecipe>;                       // List of inventory recipes
};

export type InventoryCategory = {
    id: string;                                            // Unique identifier for the inventory category
    label: string;                                         // Label or name of the inventory category
    icon?: string;                                         // Optional icon representing the category

    parentCategoryId?: string;                             // Optional parent category ID
    enabled: boolean;                                      // Whether the category is enabled
};


export type Material = {
    id: string;                                            // Unique identifier for the material
    name: string;                                          // Name of the material
    description?: string;                                  // Description of the material

    icon: string;                                          // Icon representing the material
    url: string;                                           // URL for more information about the material
    version: string;                                       // Version when material was added to the game

    rarityId: string;                                      // Rarity ID of the material
    categoryId: string;                                    // Category ID the material belongs to
    enabled?: boolean;
    requirements?: ItemRequirement[];
    maxStack?: number;
    region?: string;
    day?: string;
    notes?: string;
    usages: Array<MaterialUsage>;                          // List of usages or applications for the material

    sources?: Array<MaterialSource>;                       // Sources where the material can be obtained
    experience?: MaterialExperience;                       // Experience points provided by the material
};

export type MaterialExperience = {
    amount: number;                                        // Amount of experience provided by the material

    minimumLevel?: number;                                 // Minimum level required to gain experience
    maximumLevel?: number;                                 // Maximum level at which experience can be gained
};

export type MaterialFamily = {
    id: string;                                            // Unique identifier for the material family
    name: string;                                          // Name of the material family

    categoryId: string;                                    // Category ID the material family belongs to
    materialIds: Array<string>;                            // List of material IDs that belong to this family
};

export type MaterialSource = {
    id: string;                                            // Unique identifier for the material source
    name: string;                                          // Name of the material source
    type: MaterialSourceType;                              // Type of the material source

    description?: string;                                  // Description of the material source
    url?: string;                                          // URL for more information about the material source

    locationId?: string;                                   // Location ID associated with the material source
    contentId?: string;                                    // Content ID associated with the material source
};

export type MaterialRecipe = {
    id: string;                                            // Unique identifier for the material recipe
    enabled?: boolean;
    unlockContentIds?: string[];
    output: ItemRequirement;                               // The output item of the recipe
    ingredients: Array<ItemRequirement>;                   // List of ingredients required for the recipe
    currencyCosts?: Array<ItemRequirement>;                // List of currency costs associated with the recipe
};

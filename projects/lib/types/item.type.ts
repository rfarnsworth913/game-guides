/** Types defining the structure and attributes of item requirements */
export type ItemRequirement = {
    itemId: string;                                        // Unique identifier for the item
    quantity: number;                                      // Quantity of the item required
};

export type Rarity = {
    id: string;                                            // Unique identifier for the rarity
    name: string;                                          // Name of the rarity (e.g., Common, Rare, Epic)
    color: string;                                         // Color associated with the rarity
    stars: number;                                         // Number of stars representing the rarity level
};


/** More specific types for weapons and damage */
export type WeaponType = {
    id: string;                                            // Unique identifier for the weapon type
    name: string;                                          // Name of the weapon type (e.g., Sword, Bow, Staff)
    icon: string;                                          // URL or path to the weapon type's icon
};

export type DamageType = {
    id: string;                                            // Unique identifier for the damage type
    name: string;                                          // Name of the damage type (e.g., Physical, Fire, Ice)
    icon: string;                                          // URL or path to the damage type's icon
};

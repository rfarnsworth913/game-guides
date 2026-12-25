import { sourceId } from '@common/workspace/source-id';
import { EntityType } from '@common/workspace/entity-id';
import type {CatalogEntry, InventoryCatalogEntry} from '@lib/types/workspace.type';
import type {Inventory, Material} from '@lib/types/inventory.type';
import {validInventory} from '@common/inventory/inventory-config';

export function inventoryEntries(inventory: Inventory, game: string): InventoryCatalogEntry[] {
    if (!validInventory(inventory)) {throw new Error('Invalid material catalog for ' + game);}
    return inventory.materials.map((material, order) => ({
        kind: 'inventory', game, order, id: material.id, name: material.name,
        category: material.categoryId, day: material.day ?? '', notes: material.notes ?? '',
        rarity: inventory.rarities?.find(r => r.id === material.rarityId)?.stars ?? (Number(material.rarityId) || 1),
        members: [], requirements: material.requirements?.map(cost=>({item:cost.itemId,amount:cost.quantity})) ?? [],
        ...(material.icon ? {icon:material.icon} : {}),
        ...(material.url ? {wikiUrl:material.url} : {}),
        ...(material.description ? {description:material.description} : {}),
        ...(material.maxStack ? {maxStack:material.maxStack} : {}),
        ...(material.region ? {region:material.region} : {}),
    }));
}

/** Reconcile the workspace editor projection without dropping parser-owned fields. */
export function storeInventory(entries: CatalogEntry[], catalog?: Inventory): Inventory {
    const inventory: Inventory = structuredClone(catalog ?? {categories:[],families:[],materials:[],recipes:[]});
    const previous = new Map(inventory.materials.map(material=>[material.id,material]));
    inventory.materials = entries.filter(entry=>entry.kind==='inventory' && !entry.equipmentDefinition)
        .sort((a,b)=>a.order-b.order).map((entry):Material=>{
            const prior = previous.get(entry.id);
            let category = inventory.categories.find(c=>c.id===entry.category) ?? inventory.categories.find(c=>c.label===entry.category);
            if (!category && entry.category) {
                const key = sourceId(EntityType.InventoryCategory,entry.category);
                category = {id:key,label:entry.category,enabled:true};
                inventory.categories.push(category);
            }
            const rarity = inventory.rarities?.find(r=>r.stars===entry.rarity);
            const material: Material = {
                ...prior, id:entry.id, name:entry.name, categoryId:category?.id ?? '',
                icon:entry.icon ?? '', url:entry.wikiUrl ?? '', version:prior?.version ?? '',
                rarityId:rarity?.id ?? String(entry.rarity), usages:prior?.usages ?? [],
            };
            for (const key of ['description','region','notes','day'] as const) {
                if (entry[key]) {material[key]=entry[key];} else {Reflect.deleteProperty(material,key);}
            }
            if (entry.requirements.length) {material.requirements=entry.requirements.map(cost=>({itemId:cost.item,quantity:cost.amount}));} else {delete material.requirements;}
            if (entry.maxStack) {material.maxStack=entry.maxStack;} else {delete material.maxStack;}
            return material;
        });
    if (!validInventory(inventory)) {throw new Error('Invalid inventory. Check material categories, families and rarity assignments.');}
    return inventory;
}

/** Convert old catalogs once, before discarding any fields from the original document. */
export function migrateInventory(rows: InventoryCatalogEntry[], settings?: Inventory) {
    const catalog: Inventory = {categories:[],materials:[],families:[],recipes:[]};
    if (settings) {
        if (validInventory(settings as unknown)) {Object.assign(catalog,settings);}
        else {
            catalog.categories = [...settings.categories].sort((a,b)=>Number(Reflect.get(a,'displayOrder') ?? 0)-Number(Reflect.get(b,'displayOrder') ?? 0)).map(({id,label,icon,parentCategoryId,enabled})=>({
                id,label,enabled,...(icon ? {icon}:{}),...(parentCategoryId ? {parentCategoryId}:{})
            }));
            catalog.rarities = settings.rarities?.map(({color,...rest})=>{
                const stars = Number(Reflect.get(rest,'rarity'));
                return {id:String(stars),name:'',stars,color};
            }) ?? [];
            catalog.recipes = settings.recipes.map(({id,ingredients,currencyCosts,enabled,unlockContentIds,...rest})=>({
                id,ingredients,output:{itemId:String(Reflect.get(rest,'outputItemId')),quantity:Number(Reflect.get(rest,'outputQuantity'))},
                ...(currencyCosts ? {currencyCosts}:{}),...(unlockContentIds ? {unlockContentIds}:{}),...(enabled===false ? {enabled}:{}),
            }));
        }
    }
    const disabled = new Set<string>();
    const materials = rows.map(row=>{
        if (row.kind!=='inventory' || !row.id || !Array.isArray(row.requirements) || row.members.length) {
            throw new Error('Unrecognized inventory row. Original inventory preserved.');
        }
        const metadata = Reflect.get(row,'inventoryMetadata') as {categoryIds:string[];enabled:boolean}|undefined;
        if (!metadata) {return row;}
        if (metadata.categoryIds.length>1) {throw new Error('Multiple inventory categories for '+row.id+'. Choose a primary category before migration.');}
        if (!metadata.enabled) {disabled.add(row.id);}
        const entry = {...row,category:metadata.categoryIds[0] ?? row.category};
        Reflect.deleteProperty(entry,'inventoryMetadata');
        return entry;
    });
    const inventory = storeInventory(materials,catalog);
    const ids = new Set(inventory.materials.map(material=>material.id));
    for (const recipe of inventory.recipes) {
        if ([recipe.output,...recipe.ingredients,...recipe.currencyCosts ?? []].some(cost=>!ids.has(cost.itemId))) {
            throw new Error('Missing material in recipe '+recipe.id+'. Original inventory preserved.');
        }
    }
    for (const material of inventory.materials) {if (disabled.has(material.id)) {material.enabled=false;}}
    return {inventory,equipment:materials.filter(entry=>entry.equipmentDefinition)};
}

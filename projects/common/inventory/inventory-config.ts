import {MaterialSourceType, MaterialUsage} from '@lib/enums/materials.enum';
import type {Inventory} from '@lib/types/inventory.type';
import type {CatalogEntry} from '@lib/types/workspace.type';
export function emptyInventory():Inventory {
    return {categories:[],materials:[],families:[],rarities:[],recipes:[]};
}

const record = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);
const text = (value: unknown): value is string => typeof value === 'string' && value.length > 0 && value.length <= 160;
const id = (value: unknown): value is string => text(value) && /^[a-zA-Z0-9][\w-]*$/.test(value);
const strings = (value: unknown): value is string[] => Array.isArray(value) && value.length <= 100 && value.every(text);
const only = (value: Record<string, unknown>, keys: string[]) => Object.keys(value).every(key => keys.includes(key));
const unique = (values: {id: string}[]) => new Set(values.map(value => value.id)).size === values.length;
const amount = (value: unknown) => Number.isSafeInteger(value) && Number(value) > 0 && Number(value) <= 1e9;
export function validInventory(value: unknown): value is Inventory {
    if (!record(value) || !only(value,['categories','families','materials','rarities','recipes'])) {return false;}

    const costs = (items: unknown) => Array.isArray(items) && items.length <= 50 && items.every((item: unknown) => record(item) && only(item,['itemId','quantity']) && id(item['itemId']) && amount(item['quantity']));
    const materials = value['materials'], families = value['families'];
    const optionalText = (x:unknown) => x === globalThis.undefined || typeof x === 'string';
    const source = (x:unknown) => record(x) && only(x,['id','name','type','url','description','locationId','contentId']) && id(x['id']) && text(x['name']) &&
        Object.values(MaterialSourceType).some(type=>type===x['type']) && ['url','description','locationId','contentId'].every(key=>optionalText(x[key]));
    const experience = (x:unknown) => record(x) && only(x,['amount','minimumLevel','maximumLevel']) && amount(x['amount']) &&
        ['minimumLevel','maximumLevel'].every(key=>x[key]===globalThis.undefined || amount(x[key])) && Number(x['minimumLevel'] ?? 1)<=Number(x['maximumLevel'] ?? 1e9);
    if (!Array.isArray(materials) || !materials.every((x:unknown)=>record(x) &&
        only(x,['id','name','icon','url','description','version','categoryId','rarityId','usages','sources','experience','region','day','notes','requirements','maxStack','enabled']) &&
        id(x['id']) && text(x['name']) && ['icon','url','version','rarityId','categoryId'].every(key=>typeof x[key]==='string') &&
        ['description','region','day','notes'].every(key=>optionalText(x[key])) && (x['maxStack']===globalThis.undefined || amount(x['maxStack'])) &&
        (x['enabled']===globalThis.undefined || typeof x['enabled']==='boolean') &&
        (x['requirements']===globalThis.undefined || costs(x['requirements'])) &&
        Array.isArray(x['usages']) && x['usages'].every((usage:unknown)=>Object.values(MaterialUsage).some(type=>type===usage)) &&
        (x['sources']===globalThis.undefined || Array.isArray(x['sources']) && x['sources'].every(source)) &&
        (x['experience']===globalThis.undefined || experience(x['experience']))) || !unique(materials as Inventory['materials'])) {return false;}
    if (!Array.isArray(families) || !families.every((x:unknown)=>record(x) && only(x,['id','name','categoryId','materialIds']) &&
        id(x['id']) && text(x['name']) && id(x['categoryId']) && strings(x['materialIds']) && x['materialIds'].every(id) &&
        new Set(x['materialIds']).size===x['materialIds'].length) || !unique(families as Inventory['families'])) {return false;}
    const categories = value['categories'], recipes = value['recipes'], rarities = value['rarities'] ?? [];
    if (!Array.isArray(categories) || categories.length > 100 || !categories.every((item: unknown) => record(item) && only(item,['id','label','icon','parentCategoryId','enabled']) && id(item['id']) && text(item['label']) && typeof item['enabled'] === 'boolean' && (item['icon'] === globalThis.undefined || text(item['icon'])) && (item['parentCategoryId'] === globalThis.undefined || id(item['parentCategoryId']))) || !unique(categories as Inventory['categories'])) {return false;}
    if (!Array.isArray(rarities) || rarities.length > 20 || !rarities.every((item: unknown) => record(item) && only(item,['stars','color','name','id']) && id(item['id']) && typeof item['name']==='string' && amount(item['stars']) && Number(item['stars']) <= 20 && typeof item['color'] === 'string' && /^#[\da-fA-F]{6}$/.test(item['color'])) || new Set(rarities.map((item: {stars: number}) => item.stars)).size !== rarities.length) {return false;}
    if (!Array.isArray(recipes) || recipes.length > 1000 || !recipes.every((item: unknown) => record(item) && only(item,['id','output','ingredients','currencyCosts','unlockContentIds','enabled']) && id(item['id']) && costs([item['output']]) && costs(item['ingredients']) && (item['ingredients'] as unknown[]).length > 0 && (item['currencyCosts'] === globalThis.undefined || costs(item['currencyCosts'])) && (item['unlockContentIds'] === globalThis.undefined || strings(item['unlockContentIds']) && item['unlockContentIds'].every(id)) && (item['enabled'] === globalThis.undefined || typeof item['enabled'] === 'boolean')) || !unique(recipes as Inventory['recipes'])) {return false;}
    const config = value as unknown as Inventory;
    const acyclic = (edges: Map<string, string[]>) => {
        const done = new Set<string>(), active = new Set<string>();
        const visit = (key: string): boolean => {if (active.has(key)) {return false;} if (done.has(key)) {return true;} active.add(key); if (!(edges.get(key) ?? []).every(visit)) {return false;} active.delete(key); done.add(key); return true;};
        return [...edges.keys()].every(visit);
    };
    const categoryIds = new Set(config.categories.map(category => category.id));
    const byId = new Map(config.materials.map(material=>[material.id,material]));
    const rarityIds = new Set(config.rarities?.map(rarity=>rarity.id));
    return rarityIds.size === rarities.length &&
        config.materials.every(material=>(!material.categoryId || categoryIds.has(material.categoryId)) && (rarityIds.has(material.rarityId) || /^([1-9]|1[0-9]|20)$/.test(material.rarityId))) &&
        config.families.every(family=>categoryIds.has(family.categoryId) && family.materialIds.every(key=>byId.get(key)?.categoryId===family.categoryId)) &&
        config.categories.every(category => !category.parentCategoryId || categoryIds.has(category.parentCategoryId)) &&
        acyclic(new Map(config.categories.map(category => [category.id, category.parentCategoryId ? [category.parentCategoryId] : []]))) &&
        acyclic(new Map(config.recipes.map(recipe => [recipe.output.itemId, config.recipes.filter(other => other.output.itemId === recipe.output.itemId).flatMap(other => [...other.ingredients,...other.currencyCosts ?? []].map(cost => cost.itemId))])));
}
export function inventoryReferenceIssues(config: Inventory | undefined, entries: readonly Pick<CatalogEntry, 'id' | 'kind' | 'equipmentDefinition'>[]): string[] {
    if (!config) {return [];}
    const ids = new Map(entries.map(entry => [entry.id,entry]));
    const issues: string[] = [];
    for (const family of config.families) {if (family.materialIds.some(key=>ids.get(key)?.kind!=='inventory' || ids.get(key)?.equipmentDefinition)) {issues.push(family.name + ': missing family material.');}}
    for (const recipe of config.recipes) {
        if ([recipe.output.itemId,...recipe.ingredients.map(cost => cost.itemId),...recipe.currencyCosts?.map(cost => cost.itemId) ?? []].some(id => ids.get(id)?.kind !== 'inventory' || !!ids.get(id)?.equipmentDefinition)) {issues.push(`${recipe.id}: choose existing materials in this game.`);}
        if (recipe.unlockContentIds?.some(id => !ids.has(id) || !['story','events','achievements'].includes(ids.get(id)!.kind))) {issues.push(`${recipe.id}: choose existing quest, event or achievement unlocks.`);}
    }
    return issues;
}

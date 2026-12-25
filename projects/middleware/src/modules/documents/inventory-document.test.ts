import assert from 'node:assert/strict';
import {test} from 'node:test';
import {emptyInventory, validInventory} from '@common/inventory/inventory-config';
import {MaterialUsage, MaterialSourceType} from '@lib/enums/materials.enum';
import type {Inventory} from '@lib/types/inventory.type';
import {inventoryEntries, migrateInventory, storeInventory} from './inventory-document';
import {flatGameDocument} from './game-configuration-document';

const catalog:Inventory = {
    ...emptyInventory(),
    categories:[{id:'xp',label:'Experience',enabled:true}],
    rarities:[{id:'rare',stars:3,name:'Rare',color:'#123456'}],
    materials:[{
        id:'book',name:'Manual',categoryId:'xp',rarityId:'rare',url:'',icon:'',version:'1.0',
        usages:[MaterialUsage.CharacterExperience],experience:{amount:500},
        sources:[{id:'shop',name:'Store',type:MaterialSourceType.Shop}],maxStack:999,
    }],
    families:[{id:'books',name:'Manuals',categoryId:'xp',materialIds:['book']}],
};
await test('material projections preserve family order, sources, XP and rarity across edits without player state',()=>{
    const entries = inventoryEntries(catalog,'genshin');
    assert.deepEqual(flatGameDocument({gameId:'genshin',content:{inventory:catalog}})['inventory'],entries);
    assert.deepEqual(storeInventory(entries,catalog),catalog);
    entries[0].name='New name';
    const saved=storeInventory(entries,catalog);
    assert.deepEqual(saved.materials[0],{...catalog.materials[0],name:'New name'});
    assert.equal('quantity' in saved.materials[0],false);
    assert.throws(()=>storeInventory([],catalog),/Invalid inventory/);
});
await test('invalid references and unsupported material fields fail validation',()=>{
    for (const change of [{categoryId:'missing'},{rarityId:'missing'},{aliases:['ignored']},
        {experience:{amount:0}},{usages:['unknown']},{sources:[null]}]) {
        assert.equal(validInventory({...catalog,materials:[{...catalog.materials[0],...change}]}),false);
    }
    assert.equal(validInventory({...catalog,materials:[]}),false);
});
await test('migration retains IDs, disabled state and equipment and converts old recipe outputs',()=>{
    const [item]=inventoryEntries(catalog,'genshin');
    const old = {...item,inventoryMetadata:{categoryIds:['xp'],enabled:false,aliases:['old'],tags:[]}};
    const gear = {...item,id:'gear',equipmentDefinition:{typeId:'sword',progressionTracks:[]}};
    const settings = {categories:[{...catalog.categories[0],displayOrder:1}],rarities:[{rarity:3,color:'#123456'}],
        recipes:[{id:'convert',ingredients:[{itemId:'coin',quantity:3}],outputItemId:'book',outputQuantity:1,enabled:true}]};
    const result=migrateInventory([old,{...item,id:'coin'},gear],settings as unknown as Inventory);
    assert.deepEqual(result.equipment,[gear]);
    assert.equal(result.inventory.materials[0].enabled,false);
    assert.equal(result.inventory.materials[0].id,'book');
    assert.equal('aliases' in result.inventory.materials[0],false);
    assert.deepEqual(result.inventory.recipes[0].output,{itemId:'book',quantity:1});
    assert.throws(()=>migrateInventory([{...old,inventoryMetadata:{...old.inventoryMetadata,categoryIds:['a','b']}} as typeof old]),/Multiple/);
});

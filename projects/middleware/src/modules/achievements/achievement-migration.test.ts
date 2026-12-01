import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ObjectId,type Collection,type Document} from 'mongodb';
import {migrateAchievementDocuments,planAchievementMigration} from './achievement-migration';

function original(nested=true):Document {
    const achievements=[{_id:'category',title:'Milestones',achievements:[{_id:'first',title:'First',requirements:'Explore',notes:'discard'}]}];
    return {_id:new ObjectId(),gameId:'genshin',_revision:4,...(nested?{content:{achievements,story:[{id:'keep'}]}}:{achievements,story:[{id:'keep'}]})};
}
function storage(matchedCount=1){
    const writes:{filter:Document;update:Document}[]=[]; const backups:Document[]=[];
    const collection={updateOne:async(filter:Document,update:Document)=>{writes.push({filter,update});return {matchedCount};}} as unknown as Collection<Document>;
    const backupCollection={updateOne:async(_filter:Document,update:Document)=>{backups.push(update);return {matchedCount:1};}} as unknown as Collection<Document>;
    return {collection,backupCollection,writes,backups};
}
await test('dry run previews both old and nested storage without writes or backups',async()=>{
    const store=storage();const documents=[original(false),original()];
    const result=await migrateAchievementDocuments(store.collection,store.backupCollection,documents,false);
    assert.deepEqual(result.plans.map(plan=>plan.path),['achievements','content.achievements']);
    assert.equal(result.written,0);assert.equal(store.writes.length,0);assert.equal(store.backups.length,0);
});
await test('all games are validated before any migration writes',async()=>{
    const store=storage();const malformed={...original(),content:{achievements:[{title:'Missing ID',achievements:[]}]}};
    await assert.rejects(migrateAchievementDocuments(store.collection,store.backupCollection,[original(),malformed]));
    assert.equal(store.writes.length,0);assert.equal(store.backups.length,0);
});
await test('canonical storage and absent achievements require no write',async()=>{
    const store=storage();const document=original();const plan=planAchievementMigration(document)!;
    const canonical={...document,content:{achievements:plan.after}};
    const result=await migrateAchievementDocuments(store.collection,store.backupCollection,[canonical,{gameId:'empty'},{_id:new ObjectId(),achievements:[]}]);
    assert.equal(result.written,0);assert.equal(store.backups.length,0);
});
await test('stale revision aborts after retaining a backup; unrelated content is never written',async()=>{
    const store=storage(0);const document=original();
    await assert.rejects(migrateAchievementDocuments(store.collection,store.backupCollection,[document]),/changed during migration/);
    assert.equal(store.backups.length,1);
    assert.deepEqual(store.writes[0].filter['_revision'],4);
    assert.deepEqual(Object.keys(store.writes[0].update['$set'] as object),['content.achievements']);
    assert.deepEqual(store.writes[0].update['$inc'],{_revision:1});
});
await test('backup failure prevents the corresponding document write',async()=>{
    const store=storage();const failing={updateOne:async()=>{throw new Error('backup unavailable');}} as unknown as Collection<Document>;
    await assert.rejects(migrateAchievementDocuments(store.collection,failing,[original()]),/backup unavailable/);
    assert.equal(store.writes.length,0);
});

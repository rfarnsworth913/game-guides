import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validAchievement, validAchievementCategory} from '@common/achievements/achievements';
import {normalizeAchievementCategories} from '@common/achievements/legacy-achievements';
import {decodeEntries,encodeEntries} from './game-document';
import {AchievementType} from '@lib/enums/achievements.enum';

const legacy = [{_id:'category',title:'Milestones',order:'3',reward:'Category reward',notes:'remove',achievements:[
    {_id:'b',title:'Second',order:'2',requirements:'Win a battle',notes:'Remove me',reward:'5 gems'},
    {_id:'a',title:'First',order:'1',description:'Explore',url:'https://example.com/a',hidden:true,type:'Exploration',version:'1.6'},
]}];
await test('achievement enum accepts existing serialized values and rejects unknown classifications',()=>{
    const definition=normalizeAchievementCategories(legacy)[0].achievements[0];
    assert.deepEqual(Object.values(AchievementType), ['Collection','Combat','Exploration','Other','Quest']);
    for (const type of Object.values(AchievementType)) {
        assert.equal(validAchievement(JSON.parse(JSON.stringify({...definition,type}))),true);
    }
    assert.equal(validAchievement({...definition,type:'Invalid'}),false);
    assert.equal(validAchievement({...definition,type:0}),false);
});
await test('migration preserves identity and rewards, converts requirements, defaults fields, and removes legacy notes/order/icons',()=>{
    const [category]=normalizeAchievementCategories(legacy);
    assert.equal(category.id,'category'); assert.equal(category.name,'Milestones');
    assert.deepEqual(category.achievements.map(item=>item.id),['a','b']);
    const achievement=category.achievements[1];
    assert.deepEqual(achievement.requirements,['Win a battle']);
    assert.deepEqual(achievement.rewards,[{name:'5 gems'}]);
    assert.deepEqual(category.rewards,[{name:'Category reward'}]);
    assert.equal(achievement.version,'0');assert.equal(achievement.url,'');assert.equal(achievement.hidden,false);assert.equal(achievement.type,'Other');
    for(const item of [category,...category.achievements]) { for(const key of ['order','_id','title','notes','reward','rewardIcon']) {assert.equal(key in item,false);} }
    assert.equal(category.achievements[0].version,'1.6');
});
await test('canonical arrays preserve ordering and normalization is idempotent',()=>{
    const categories=normalizeAchievementCategories(legacy);
    categories[0].achievements.reverse();
    assert.deepEqual(normalizeAchievementCategories(categories),categories);
    const entries=decodeEntries({achievements:categories},'genshin');
    assert.deepEqual(encodeEntries(entries).achievements,categories);
    assert.deepEqual(entries.filter(item=>item.kind==='achievements').map(item=>item.id),['b','a']);
});
await test('malformed and duplicate records fail safely rather than inventing identities',()=>{
    for(const categories of [[{title:'Missing ID',achievements:[]}],[{...legacy[0],order:'bad'}], [{...legacy[0],achievements:[legacy[0].achievements[0],legacy[0].achievements[0]]}], [{...legacy[0],achievements:[{...legacy[0].achievements[0],type:'Bad'}]}]]) {assert.throws(()=>normalizeAchievementCategories(categories));}
});
await test('validators reject unsafe links, mixed requirements, invalid rewards and shared completion',()=>{
    const [category]=normalizeAchievementCategories(legacy); const achievement=category.achievements[0];
    for(const change of [{url:'javascript'+':alert(1)'},{hidden:'yes'},{requirements:[42]},{rewards:[{name:'Gems',amount:-1}]},{rewards:[{name:'Gems',amount:Infinity}]},{completed:true},{notes:'obsolete'},{version:1.6}]) {assert.equal(validAchievement({...achievement,...change}),false);}
    assert.equal(validAchievementCategory(category),true);
    assert.equal(validAchievement({...achievement,rewards:[{name:'Gems',amount:5}]}),true);
});

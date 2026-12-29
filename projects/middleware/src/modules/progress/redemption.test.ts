import {test} from 'node:test';
import assert from 'node:assert/strict';
import {RedemptionRepository} from './redemption';

await test('redemption is per user, reversible and idempotent', async () => {
    const records = new Map<string,{user:string;codeId:string}>();
    const catalog = {find: () => ({toArray: () => [{id:'gift'}]})};
    const claims = {
        distinct: (_: string, query: {user:string}) => [...records.values()].filter(row => row.user === query.user).map(row => row.codeId),
        updateOne: (key:{_id:string}, update:{$set:{user:string;codeId:string}}) => records.set(key._id,update.$set),
        deleteOne: (key:{_id:string}) => records.delete(key._id)
    };
    const repo = new RedemptionRepository(catalog as never, claims as never);
    await repo.mark('first','gift',true);
    await repo.mark('first','gift',true);
    assert.equal(records.size,1);
    assert.equal((await repo.list(['hsr'],'first'))[0].redeemed,true);
    assert.equal((await repo.list(['hsr'],'second'))[0].redeemed,false);
    assert.equal((await repo.list(['hsr']))[0].redeemed,false);
    await repo.mark('first','gift',false);
    assert.equal((await repo.list(['hsr'],'first'))[0].redeemed,false);
});

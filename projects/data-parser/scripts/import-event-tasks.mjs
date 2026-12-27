// Explicit, reviewed snapshot import. No crawling, expiry cleanup or player writes.
import 'dotenv/config';
import { BSON, MongoClient } from 'mongodb';
import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { appendEventTasks } from '../../common/events/event-task-import.ts';
import { buildEventTaskPreview } from '../../common/events/event-tasks.ts';
import { eventCatalogProjection } from '../../common/events/event-definition.ts';
import { sharedEventState } from '../../common/events/event-progress.ts';
import { eventCollectionIssues } from '../../common/events/event-catalog-validation.ts';
import { eligible } from './event-task-policy.mjs';

import { eventTaskScope } from './event-task-scope.mjs';

const {profiles, output} = eventTaskScope(process.argv.slice(2));
const input = await readFile(join(output,'tasks.json'));
const digest = createHash('sha256').update(input).digest('hex');
const apply = process.argv.includes('--apply');
if (apply && !process.argv.includes('--reviewed=' + digest)) {throw new Error('Preview first and supply the reviewed report checksum.');}
const review = JSON.parse(input).filter(row => row.tasks.length);
if (review.some(row => !profiles.some(profile => profile.id === row.game))) {throw new Error('Review outside selected game scope.');}
const client = new MongoClient(process.env.DB_CONN_STRING);
const db = client.db(process.env.DB_NAME);
const collection = db.collection(process.env.DB_COLLECTION);
const progress = db.collection(process.env.DB_COLLECTION + '_player_progress');
const plans = [];
const now = new Date();
const folder = join('tmp/event-tasks/backups',now.toISOString().replaceAll(':','-'));

async function verifyProgress() {
    const states = new Map();
    for (const plan of plans) {
        for (const [i,event] of plan.events.entries()) {
            if (event === plan.before[i]) {continue;}
            states.set(plan.game+'/'+event.id, [plan.before[i],event].map(e=>eventCatalogProjection(e, plan.game, i)));
        }
    }
    let completed = 0;
    for await (const player of progress.find({}, {projection:{state:1}})) {
        for (const [key,[oldEntry,newEntry]] of states) {
            const state = player.state?.[key];
            if (!state) {continue;}
            const before = sharedEventState(oldEntry,state);
            const after = sharedEventState(newEntry,state);
            if (before.completed) {completed++;}
            if (before.completed !== after.completed ||
                Object.entries(before.storyRowCompletion ?? {}).some(([id,value])=>after.storyRowCompletion?.[id] !== value)) {
                throw new Error('Progress conflict for ' + key);
            }
        }
    }
    console.log('Verified completed records:',completed);
}

try {
    for (const game of new Set(review.map(row=>row.game))) {
        const doc = await collection.findOne({_gameId:game},{projection:{_revision:1,'content.events':1,events:1,_dismissedObjectives:1}});
        const path = doc?.content ? 'content.events' : 'events';
        const before = (doc?.content ?? doc)?.events;
        if (!Array.isArray(before) || !Number.isSafeInteger(doc._revision)) {throw new Error('Missing catalog or revision for '+game);}
        const events = [...before];
        let count = 0;
        for (const row of review.filter(item=>item.game===game)) {
            const index = before.findIndex(e=>e.id===row.id);
            const event = before[index];
            if (!event || event.name !== row.name || row.status !== 'Review' || events[index] !== event ||
                !isDeepStrictEqual(buildEventTaskPreview(event,row.tasks), row.preview)) {throw new Error('Stale or invalid review for '+row.name);}
            if (!eligible(game,event,now)) {console.log('No longer eligible:',row.name);continue;}
            if (row.tasks.some(task => doc._dismissedObjectives?.includes(event.id+'/'+task.candidate.id))) {
                throw new Error('Editor decisions changed. Regenerate the review.');
            }
            const updated = appendEventTasks(event,row.tasks);
            if (appendEventTasks(updated,row.tasks) !== updated) {throw new Error('Repeat import changed '+row.name);}
            if (event === updated) {continue;}
            count += updated.content.rows.length - (event.content?.rows.length ?? 0);
            events[index] = updated;
        }
        const issues = eventCollectionIssues(events);
        if (issues.length) {throw new Error(issues.join(', '));}
        console.log(game, events.filter((e,i)=>e!==before[i]).length,'events,',count,'new tasks');
        if (count) {plans.push({game, before, events, path, id:doc._id, revision:doc._revision});}
    }
    console.log('Report SHA256',digest);
    await verifyProgress();
    if (apply && plans.length) {
        await mkdir(folder,{recursive:true});
        await writeFile(join(folder,'tasks.json'),input,{flag:'wx',mode:0o600});
        for (const {game,before,path,id,revision} of plans) {
            const file = join(folder,game+'.bson');
            const backup = {game,before,path,id,revision,digest};
            await writeFile(file,BSON.serialize(backup),{flag:'wx',mode:0o600});
            if (!isDeepStrictEqual(BSON.deserialize(await readFile(file)),backup)) {throw new Error('Backup verification failed for '+game);}
        }
        console.log('Verified event backups:',folder);
        for (const {game,before,events,path,id,revision} of plans) {
            const result = await collection.updateOne({_id:id,_revision:revision,[path]:before},
                {$set:{[path]:events},$inc:{_revision:1}});
            if (result.modifiedCount !== 1) {throw new Error('Catalog changed during import: '+game);}
            const saved = await collection.findOne({_id:id},{projection:{[path]:1}});
            if (!isDeepStrictEqual((saved.content ?? saved).events,events)) {throw new Error('Read-back failed for '+game);}
            console.log('Verified',game);
        }
        await verifyProgress();
    }
} finally {await client.close();}


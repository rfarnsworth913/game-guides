import {createDatabaseClient} from '../../src/core/database/connection';
import {readConfig} from '../../src/config/environment';
import {ACHIEVEMENT_MIGRATION, migrateAchievementDocuments} from '../../src/modules/achievements/achievement-migration';

const apply=process.argv.includes('--apply');
if(process.argv.slice(2).some(arg=>!['--plan','--apply'].includes(arg))) {throw new Error('Use --plan or --apply.');}
const config=readConfig(); const client=createDatabaseClient(config.uri);
try {
    await client.connect();
    const db=client.db(config.database); const collection=db.collection(config.collection); const backups=db.collection(`${config.collection}_schema_v1_backup`);
    const documents=await collection.find({$or:[{'content.achievements':{$exists:true}},{achievements:{$exists:true}}]}).toArray();
    const {plans,written}=await migrateAchievementDocuments(collection,backups,documents,apply);
    const retainedBackups=await backups.countDocuments({migration:ACHIEVEMENT_MIGRATION});
    console.log(JSON.stringify({mode:apply?'apply':'plan',games:plans.length,changes:plans.filter(item=>item.changed).length,written,retainedBackups,categories:plans.reduce((sum,item)=>sum+item.after.length,0),achievements:plans.reduce((sum,item)=>sum+item.after.reduce((count,category)=>count+category.achievements.length,0),0),backupCollection:`${config.collection}_schema_v1_backup`,migration:ACHIEVEMENT_MIGRATION}));
} catch(error) {console.error('Achievement migration failed:',error instanceof Error?error.message:'Unknown error');process.exitCode=1;}
finally {await client.close();}

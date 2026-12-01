import { BSON, type Collection, type Document, type ObjectId } from 'mongodb';
import type { AchievementCategory } from '@lib/types/achievements.type';
import { normalizeAchievementCategories } from '@common/achievements/legacy-achievements';
import { hasStoredGameIdentity } from '../documents/game-configuration-document';

export const ACHIEVEMENT_MIGRATION = 'achievement-definitions-v1';
export type AchievementMigrationPlan = {
    document: Document;
    path: 'content.achievements' | 'achievements';
    before: unknown;
    after: AchievementCategory[];
    changed: boolean;
};
/** Preflight before writing; preserve unsupported/unidentified documents without guessing identity. */
export function planAchievementMigration(document: Document): AchievementMigrationPlan | null {
    if (!hasStoredGameIdentity(document)) {return null;}
    const content = document['content'] as Record<string, unknown> | undefined;
    const path = content?.['achievements'] !== globalThis.undefined ? 'content.achievements' : 'achievements';
    const before: unknown = path === 'content.achievements' ? content!['achievements'] : document['achievements'];
    if (before === globalThis.undefined) {return null;}
    const after = normalizeAchievementCategories(before);
    const changed = JSON.stringify(before) !== JSON.stringify(after);
    const next = path === 'content.achievements' ? {...document, content: {...content, achievements:after}} : {...document, achievements:after};
    if (BSON.calculateObjectSize(next) > 15 * 1024 * 1024) {throw new Error('Achievement migration exceeds the game document size limit.');}
    return {document, path, before, after, changed};
}
/** Startup and CLI share preflight, backup and optimistic concurrency behavior. No personal state is written. */
export async function migrateAchievementDocuments(
    collection: Collection<Document>, backups: Collection<Document>,
    documents: Iterable<Document> | AsyncIterable<Document>, apply = true,
): Promise<{plans: AchievementMigrationPlan[]; written: number}> {
    const plans: AchievementMigrationPlan[] = [];
    for await (const document of documents) {
        const plan = planAchievementMigration(document);
        if (plan) {plans.push(plan);}
    }
    let written = 0;
    if (apply) {
        for (const plan of plans.filter(item => item.changed)) {
            await backups.updateOne({migration:ACHIEVEMENT_MIGRATION, originalId:plan.document['_id']},
                {$setOnInsert:{original:plan.document, migration:ACHIEVEMENT_MIGRATION}}, {upsert:true});
            const revision: unknown = plan.document['_revision'];
            const result = await collection.updateOne({
                _id:plan.document['_id'] as ObjectId, [plan.path]:plan.before,
                _revision:revision === globalThis.undefined ? {$exists:false} : revision,
            }, {$set:{[plan.path]:plan.after}, $inc:{_revision:1}});
            if (result.matchedCount !== 1) {throw new Error('Achievements changed during migration. Rerun after reviewing concurrent changes.');}
            written++;
        }
    }
    return {plans, written};
}

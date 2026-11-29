import { BSON } from 'mongodb';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { readConfig } from '../../src/config/environment';
import { createDatabaseClient } from '../../src/core/database/connection';
import { GAME_CONTENT_FIELDS, gameContentPath, readGameContent } from '../../src/modules/documents/game-configuration-document';
import { reconcileEventProgress, rewriteEventReferences } from '../../src/modules/events/theater-cycle-reconciliation';
import { reconcileZzzEvents } from '../../src/modules/events/zzz-event-reconciliation';
import type { ProgressDocument } from '../../src/modules/progress/progress.repository';

const mode = process.argv[2] ?? '--plan';
if (!['--plan', '--apply'].includes(mode)) {throw new Error('Use --plan or --apply. Apply creates a verified backup first.');}
const config = readConfig(), client = createDatabaseClient(config.uri);
const serialize = (value: unknown) => BSON.EJSON.stringify(value, { relaxed: false });
try {
    await client.connect();
    const db = client.db(config.database), catalog = db.collection(config.collection);
    const game = await catalog.findOne({ $or: [{ gameId: 'zzz' }, { _gameId: 'zzz' }] });
    if (!game) {throw new Error('ZZZ game not found.');}
    const plan = reconcileZzzEvents(game);
    const progress = db.collection<ProgressDocument>(config.collection + '_player_progress');
    const accounts = await progress.find({}).toArray();
    const updates = accounts.map(account => ({ account, state: reconcileEventProgress(account.state, plan.aliases, 'zzz') })).filter(item => serialize(item.state) !== serialize(item.account.state));
    const fields = Object.fromEntries(GAME_CONTENT_FIELDS.filter(field => readGameContent(game, field) !== globalThis.undefined).map(field => [gameContentPath(game, field), rewriteEventReferences(field === 'events' ? plan.events : readGameContent(game, field), plan.aliases)]));
    console.log(JSON.stringify({ mode, removed: plan.removed, renamed: plan.renamed, aliases: plan.aliases, accountsToMerge: updates.length }));
    if (mode === '--apply' && (plan.removed || plan.renamed)) {
        const directory = resolve('backups', 'zzz-events-' + new Date().toISOString().replace(/[:.]/g, '-') + '-' + randomUUID().slice(0, 8));
        await mkdir(directory, { recursive: true });
        const contents = serialize({ database: config.database, collection: config.collection, game, progress: accounts });
        const file = join(directory, 'before.ejson');
        await writeFile(file, contents, { flag: 'wx' });
        if (await readFile(file, 'utf8') !== contents) {throw new Error('Backup verification failed.');}
        console.log(JSON.stringify({ backup: directory, verified: true }));
        // Write progress first: the surviving ID already exists, so a concurrent
        // catalog failure cannot make earned completion inaccessible. Reruns are safe.
        for (const { account, state } of updates) {
            const result = await progress.updateOne({ _id: account._id, revision: account.revision, state: account.state }, { $set: { state }, $inc: { revision: 1 } });
            if (result.matchedCount !== 1) {throw new Error('Progress changed concurrently; rerun after reviewing the backup.');}
        }
        const result = await catalog.updateOne({ _id: game._id, _revision: game['_revision'] ?? { $exists: false }, [gameContentPath(game, 'events')]: readGameContent(game, 'events') }, { $set: fields, $inc: { _revision: 1 } });
        if (result.matchedCount !== 1) {throw new Error('Catalog changed concurrently; no catalog records removed. Rerun the reconciliation.');}
        const saved = await catalog.findOne({ _id: game._id });
        if (!saved || (reconcileZzzEvents(saved).removed || reconcileZzzEvents(saved).renamed)) {throw new Error('Post-write verification failed. Keep the backup.');}
        for (const { account, state } of updates) {
            const savedProgress = await progress.findOne({ _id: account._id });
            if (serialize(savedProgress?.state) !== serialize(state)) {throw new Error('Progress verification failed. Keep the backup.');}
        }
        console.log(JSON.stringify({ repaired: true, completionPreserved: true, referencesRewritten: true }));
    }
} finally {await client.close();}

import 'dotenv/config';
import {readFile} from 'node:fs/promises';
import {MongoClient} from 'mongodb';
import {JSDOM} from 'jsdom';
import {BrowserSource} from '../src/sync/browser-source.ts';
import {codeSources, parseCodes} from '../src/sync/redemption-codes.ts';

const args = process.argv.slice(2);
const replay = args.find(arg => arg.startsWith('--replay='))?.slice(9);
const games = args.find(arg => arg.startsWith('--game='))?.slice(7).split(',') ?? Object.keys(codeSources);
const browser = new BrowserSource(false, 45000, {
    executablePath: process.env.PARSER_BROWSER_EXECUTABLE,
    navigationDelay: {min: 30000, max: 60000}
});
const client = args.includes('--dry-run') ? null : new MongoClient(process.env.DB_CONN_STRING);
const catalog = client?.db(process.env.DB_NAME).collection(process.env.DB_COLLECTION + '_codes');
try {
    for (const game of games) {
        if (!Object.hasOwn(codeSources, game)) {continue;}
        try {
            // Retain expired identities for deduplication, never overwrite player claims.
            await catalog?.updateMany({game, status: 'active', expiresAt: {$lte: new Date().toISOString()}}, {$set: {status: 'expired'}});
            let html;
            if (replay) {html = await readFile(replay + '/codes-' + game + '.html','utf8');}
            else {await browser.read(codeSources[game], async (_, source) => {html = source;});}
            const dom = new JSDOM(html);
            let rows;
            try {rows = parseCodes(game, dom.window.document);}
            finally {dom.window.close();}
            const expired = new Set(await catalog?.distinct('_id', {game, status: 'expired'}) ?? []);
            const updates = rows.filter(row => !expired.has(row.id));
            if (updates.length) {
                await catalog?.bulkWrite(updates.map(row => ({updateOne: {
                    filter: {_id: row.id}, update: {$set: row}, upsert: true
                }})));
            }
            console.log(game, rows.length, 'listed,', updates.filter(row => row.status === 'active').length, 'active');
            const conflicts = rows.filter(row => row.status === 'unverified');
            if (conflicts.length) {console.warn('Review conflicting codes:', conflicts.map(row => row.code));}
        } catch (error) {
            console.error(game, error.message);
            process.exitCode = 1;
        }
    }
} finally {
    await browser.close();
    await client?.close();
}

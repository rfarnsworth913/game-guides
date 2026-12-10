import { storyLinkSource } from '@common/quests/story-link-source';
import { readConfig } from '../../src/config/environment';
import { createDatabaseClient } from '../../src/core/database/connection';
import { readGameContent } from '../../src/modules/documents/game-configuration-document';

/** Read-only inventory. Never prints credentials, private progress or full source URLs. */
const sources = new Map<string, { host: string; name: string; system: string; references: number; games: Set<string>; fields: Set<string> }>();
function scan(value: unknown, game: string, field = ''): void {
    if (typeof value === 'string') {
        for (const match of value.matchAll(/https?:\/\/[^\s<>"\])]+/g)) {
            const source = storyLinkSource(match[0]);
            if (!source) { continue; }
            const record = sources.get(source.host) ?? { host: source.host, name: source.name, system: source.system, references: 0, games: new Set<string>(), fields: new Set<string>() };
            record.references++; record.games.add(game); record.fields.add(field); sources.set(source.host, record);
        }
    } else if (Array.isArray(value)) {
        for (const item of value) { scan(item, game, field); }
    } else if (value && typeof value === 'object') {
        for (const [key, item] of Object.entries(value)) { scan(item, game, key); }
    }
}
const config = readConfig(), client = createDatabaseClient(config.uri);
try {
    await client.connect();
    const games = await client.db(config.database).collection(config.collection).find({}).toArray();
    for (const game of games) { scan(readGameContent(game, 'story') ?? [], String(game['gameId'] ?? game['_gameId'] ?? 'unknown')); }
    console.log(JSON.stringify([...sources.values()].map(record => ({ ...record, games: [...record.games].sort(), fields: [...record.fields].sort() })).sort((a, b) => a.host.localeCompare(b.host)), null, 2));
} finally { await client.close(); }

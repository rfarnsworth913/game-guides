import { EventRecurrence } from '@lib/enums/event-types.enum';
import { readConfig } from '../../src/config/environment';
import { createDatabaseClient } from '../../src/core/database/connection';
import { hasStoredGameIdentity, readGameContent, storedGameId } from '../../src/modules/documents/game-configuration-document';
import { validEventDefinition } from '@common/events/event-definition';
import { eventScheduleIssues } from '@common/events/event-schedule-validation';
import { eventCollectionIssues } from '@common/events/event-catalog-validation';
import type { Event } from '@lib/types/events.type';

/** Read-only audit; uncertain reset policies are reported, never inferred or written. */
const config = readConfig(), client = createDatabaseClient(config.uri);
try {
    await client.connect();
    const documents = (await client.db(config.database).collection(config.collection).find({}).toArray()).filter(hasStoredGameIdentity);
    const games = documents.map(document => {
        const records = readGameContent(document, 'events');
        if (records !== globalThis.undefined && !Array.isArray(records)) { throw new Error('Invalid event collection.'); }
        const events = (records ?? []) as Event[];
        const issues = [...events.flatMap(event => eventScheduleIssues(event.schedule).map(issue => `${event.name}: ${issue}`)), ...eventCollectionIssues(events)];
        for (const event of events) { const name = event.name; if (!validEventDefinition(event)) { issues.push(`${name}: Invalid event definition.`); } }
        return { game: storedGameId(document), events: events.length,
            automatic: events.filter(event => ['daily', 'weekly', 'weekly-linked', 'biweekly', 'monthly'].includes(event.schedule.recurrence)).length,
            custom: events.filter(event => event.schedule.recurrence === EventRecurrence.Custom).length, issues: [...new Set(issues)] };
    });
    console.log(JSON.stringify({ auditedAt: new Date().toISOString(), totalEvents: games.reduce((sum, game) => sum + game.events, 0),
        automatic: games.reduce((sum, game) => sum + game.automatic, 0), custom: games.reduce((sum, game) => sum + game.custom, 0), games }, null, 2));
    if (games.some(game => game.issues.length)) { process.exitCode = 1; }
} catch (error) { console.error(error instanceof Error ? error.message : 'Schedule audit failed.'); process.exitCode = 1; }
finally { await client.close(); }

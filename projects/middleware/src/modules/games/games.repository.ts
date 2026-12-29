import {migrateInventory,storeInventory} from '../documents/inventory-document';
import { decideObjectives, pendingObjectives, type Inbox } from '../content-review/objectives';
import type { ObjectiveDecision } from '@lib/types/content-review.type';
import type {Inventory} from '@lib/types/inventory.type';
import {toWorkspaceCharacter,toWorkspaceRules,storeCharacter,storeRules,type StoredRules,type StoredCharacter} from '../documents/character-document';
import { GameVisibility } from '@lib/enums/games.enum';
import { catalogEventScheduleIssues, eventCollectionIssues } from '@common/events/event-catalog-validation';
import {validEventProgressAliases} from '@common/events/event-progress-migration';
import {currentEventOccurrence} from '@common/events/event-occurrence';
import {validEventDefinition} from '@common/events/event-definition';
import { ApiError } from '../../core/errors/app-error';
import {inventoryReferenceIssues} from '@common/inventory/inventory-config';
import { BSON, Collection, Document } from 'mongodb';
import type {
    CatalogEntry, InventoryCatalogEntry,
    GameSnapshot,
    WorkspaceCharacterRules as CharacterRules
} from '@lib/types/workspace.type';
import { GAMES } from "@lib/constants/workspace.constants";
import { chainRelationships } from '@common/quests/content-relationships';
import { projectSharedProgress } from '@common/quests/shared-progress';
import { resolveCharacterReferences } from '@common/characters/character-story';
import { resolveEventReferences } from '@common/events/event-story';
import { fromCatalog } from '@common/workspace/workspace';
import { decodeEntries, mergeEntries, migrateDocument } from "../documents/game-document";
import { normalizeStory } from "../documents/stories/story-document";
import { characterDefinitionFits, validCharacterRules } from "@common/characters/characters";
import { characterRulesCompatibility } from '@common/characters/character-rules';
import type { GameRegistration } from '@lib/types/games.type';
import { defaultGameOverview, gameOverviewErrors, normalizeGameColor, validGameId, validGameOverview } from '@common/workspace/game-overview';
import { gameContentPath, configurationFields, documentConfiguration, flatGameDocument, GAME_CONTENT_FIELDS, hasStoredGameIdentity, storedGameId } from '../documents/game-configuration-document';

// Match parser source IDs exactly; the UI display name for HSR includes a colon.
export const gameDocumentName = (id: string) =>
    id === 'hsr' ? 'Honkai Star Rail' : GAMES.find((g) => g.id === id)?.name;
export class GameRepository {
    constructor(
        private readonly collection: Collection<Document>,
        private readonly backups: Collection<Document>,
        readonly codes?: import('../progress/redemption').RedemptionRepository,
    ) {}
    private async objectiveInbox(game: string) {
        const doc = await this.collection.findOne({_gameId:game},{projection:{_revision:1,_objectiveInbox:1,_dismissedObjectives:1,events:1,'content.events':1}});
        if (!doc) {throw new ApiError(404,'Game unavailable.');}
        const inbox: Inbox = {
            revision: Number(doc['_revision']), events: ((doc['content'] as Document | undefined)?.['events'] ?? doc['events'] ?? []) as Inbox['events'],
            batches: (doc['_objectiveInbox'] ?? []) as Inbox['batches'], dismissed:(doc['_dismissedObjectives'] ?? []) as string[]
        };
        return {doc,inbox};
    }
    async objectives(game: string, name: string) {
        return pendingObjectives(game,name,(await this.objectiveInbox(game)).inbox);
    }
    async decide(decision: ObjectiveDecision) {
        if (typeof decision?.game !== 'string') {throw new ApiError(400,'Select a game.');}
        const {doc,inbox} = await this.objectiveInbox(decision.game);
        const next = decideObjectives(inbox,decision);
        const changes: Document = {_objectiveInbox:next.batches,_dismissedObjectives:next.dismissed};
        const path = gameContentPath(doc,'events');
        if (decision.action === 'approve') {
            await this.backups.insertOne({migration:'event-objectives',originalId:doc._id,createdAt:new Date(),before:inbox});
            changes[path] = next.events;
        }
        const result = await this.collection.updateOne({_id:doc._id,_revision:inbox.revision,_objectiveInbox:inbox.batches,[path]:inbox.events},
            {$set:changes,$inc:{_revision:1}});
        if (!result.modifiedCount) {throw new ApiError(409,'Catalog changed. Refresh the review.');}
    }
    async initialize(): Promise<void> {
        await this.collection.createIndex(
            { name: 1 },
            { unique: true, partialFilterExpression: { name: { $type: 'string' } } },
        );
        await this.collection.createIndex({ _gameId: 1 }, { unique: true, partialFilterExpression: { _gameId: { $type: 'string' } } });
        for (const game of GAMES) {
            await this.collection.updateOne(
                { name: gameDocumentName(game.id) },
                { $setOnInsert: { name: gameDocumentName(game.id) } },
                { upsert: true },
            );
            await this.collection.updateOne({ name: gameDocumentName(game.id), _gameId: { $exists: false } },
                { $set: { _gameId: game.id, _gameOverview: defaultGameOverview(game.id) } });
        }
        // Include parser-only games. Back up the original once, before any schema changes.
        for await (const document of this.collection.find({
            $or: [
                { _schemaVersion: { $nin: [2, 3] } },
                { 'story.kind': 'story' },
            ],
        })) {
            if (!hasStoredGameIdentity(document)) {continue;}
            await this.backups.updateOne(
                { _id: document['_id'] },
                { $setOnInsert: document },
                { upsert: true },
            );
            const fields = migrateDocument(document);
            const migrated: Record<string, unknown> = { ...document, ...fields };
            delete migrated['catalog'];
            this.checkSize(migrated);
            const result = await this.collection.updateOne(document, {
                $set: fields,
                $unset: { catalog: '' },
            });
            if (result.matchedCount !== 1) {
                throw new Error('Game changed during migration. Restart middleware to retry.');
            }
        }
        // One-time, backed-up transition; content IDs and player progress are unchanged.
        for await (const document of this.collection.find({ _schemaVersion: { $ne: 3 } })) {
            if (!hasStoredGameIdentity(document)) {
                console.warn(`Skipped unidentified game record ${String(document['_id'])}; original data preserved.`);
                continue;
            }
            const id = storedGameId(document);
            const fields = configurationFields(document, id);
            await this.backups.updateOne({ migration: 'game-configuration-v3', originalId: document['_id'] },
                { $setOnInsert: { original: document, migration: 'game-configuration-v3' } }, { upsert: true });
            const migrated = { ...document, ...fields };
            for (const key of GAME_CONTENT_FIELDS) {Reflect.deleteProperty(migrated, key);}
            Reflect.deleteProperty(migrated, '_gameOverview');
            this.checkSize(migrated);
            const result = await this.collection.updateOne(document, { $set: { ...fields, _gameId: id, _schemaVersion: 3 },
                $unset: Object.fromEntries([...GAME_CONTENT_FIELDS, '_gameOverview'].map(key => [key, ''])) });
            if (result.matchedCount !== 1) {throw new Error('Game changed during configuration migration. Restart middleware to retry.');}
        }
        // Normalize the former genre/aliases fields without rewriting content or revisions.
        for await (const document of this.collection.find({ _schemaVersion: 3, $or: [
            { 'gameConfiguration.genre': { $exists: true } },
            { 'gameConfiguration.searchAliases': { $exists: true } },
            { 'gameConfiguration.genres': { $exists: false } },
        ] })) {
            if (!hasStoredGameIdentity(document)) {continue;}
            const id = storedGameId(document);
            const { gameId: _identity, ...gameConfiguration } = documentConfiguration(document, id);
            await this.backups.updateOne({ migration: 'game-genres-v1', originalId: document['_id'] },
                { $setOnInsert: { original: document, migration: 'game-genres-v1' } }, { upsert: true });
            const result = await this.collection.updateOne({ _id: document['_id'], gameConfiguration: document['gameConfiguration'] }, { $set: { gameConfiguration } });
            if (result.matchedCount !== 1) {throw new Error('Game changed during genre migration. Restart middleware to retry.');}
        }
        for await (const document of this.collection.find({$or:[{'content.inventory':{$type:'array'}},{'characterRules.inventory':{$exists:true}},{'characterRules.settings.inventory':{$exists:true}}]})) {
            const rows = ((document['content'] as Document)?.['inventory'] ?? []) as InventoryCatalogEntry[];
            if (!Array.isArray(rows)) {continue;}
            const path = document['characterSchema']===1 ? 'characterRules.settings.inventory':'characterRules.inventory';
            const settings = document['characterSchema']===1 ? (document['characterRules'] as StoredRules)?.settings : document['characterRules'] as CharacterRules;
            if (!settings?.inventory && !Array.isArray((document['content'] as Document)?.['inventory'])) {continue;}
            const converted = migrateInventory(rows,settings?.inventory);
            const content = {...document['content'] as Document, inventory:converted.inventory};
            if (converted.equipment.length) {
                if ('equipment' in content) {throw new Error('Existing equipment requires review before inventory migration.');}
                Object.assign(content,{equipment:converted.equipment});
            }
            this.checkSize({...document,content});
            await this.backups.updateOne({migration:'material-inventory-v1',originalId:document['_id']},
                {$setOnInsert:{original:document,migration:'material-inventory-v1'}},{upsert:true});
            const result = await this.collection.updateOne(document,{$set:{content},$unset:{[path]:''}});
            if (result.matchedCount!==1) {throw new Error('Inventory changed during migration. Restart middleware to retry.');}
        }
        await this.collection.createIndex({ gameId: 1 }, { unique: true, partialFilterExpression: { gameId: { $type: 'string' } } });
    }
    private checkSize(document: Document): void {
        if (BSON.calculateObjectSize(document) > 15 * 1024 * 1024) {
            throw new ApiError(
                413,
                'This game document is too large. Export/archive data before adding more.',
            );
        }
    }
    async document(id: string): Promise<Document> {
        if (!validGameId(id)) {throw new ApiError(404, 'Unknown game.');}
        const name = gameDocumentName(id);
        const document = await this.collection.findOne(name ? { name } : { _gameId: id });
        if (!document) {
            throw new ApiError(404, 'Game document not found.');
        }
        const flat=flatGameDocument(document);
        if (flat['characterSchema'] === 1) {
            flat['storedCharacterRules']=flat['characterRules'] as StoredRules;
            flat['characterRules']=toWorkspaceRules(flat['characterRules'] as StoredRules);
            flat['characters']=(flat['characters'] as StoredCharacter[]).map(x=>toWorkspaceCharacter(x,id,flat['storedCharacterRules'] as StoredRules));
        }
        const events=flat['events'] as unknown[] | undefined;
        if (Array.isArray(events)) {
            const next=events.map(event=>validEventDefinition(event) ? currentEventOccurrence(event) : event);
            if (JSON.stringify(events) !== JSON.stringify(next)) {
                const result=await this.collection.updateOne({_id:document['_id'],_revision:document['_revision'],[gameContentPath(document,'events')]:events},
                    {$set:{[gameContentPath(document,'events')]:next},$inc:{_revision:1}});
                if (result.matchedCount !== 1) {throw new ApiError(409,'Events advanced to a new cycle during this request. Retry.');}
                return {...flat,events:next,_revision:Number(document['_revision'] ?? 0)+1};
            }
        }
        return flat;
    }
    private overview(id: string, document: Document): GameRegistration {
        return documentConfiguration(document, id);
    }
    async list(_includeRestricted = false): Promise<GameRegistration[]> {
        const documents = await this.collection.find({ _gameId: { $type: 'string' } }, {projection:{_gameId:1,gameConfiguration:1,_gameOverview:1,name:1}}).toArray();
        return documents.map(document => this.overview(String(document['_gameId']), document))
            .sort((a, b) => a.name.localeCompare(b.name));
    }
    async saveOverview(input: unknown, create = false): Promise<GameRegistration> {
        if (!validGameOverview(input)) {throw new ApiError(400, Object.values(gameOverviewErrors(input)).join(' '));}
        const game: GameRegistration = { ...input, name: input.name.trim(), short: input.short.trim(),
            subtitle: input.subtitle.trim(), description: input.description.trim(), genres: [...new Set(input.genres.map(genre=>genre.trim()))],
            features: structuredClone(input.features),
            updatedAt: new Date().toISOString(),
            color: normalizeGameColor(input.color) ?? input.color, revision: create ? 0 : input.revision + 1 };
        if (create) {
            game.createdAt=game.updatedAt;
            if (GAMES.some(item => item.id === game.gameId) || await this.collection.findOne({ _gameId: game.gameId })) {
                throw new ApiError(409, 'This game ID is already reserved. Edit or restore the existing game instead.');
            }
            try {
                const { gameId: id, ...gameConfiguration } = game;
                await this.collection.insertOne({ name: `game:${id}`, _gameId: id, gameId: id, gameConfiguration,
                    version: { title: '', url: '', releaseDate: null }, content: {}, _schemaVersion: 3, _revision: 0 });
            } catch (error) {
                if ((error as { code?: number }).code === 11000) {throw new ApiError(409, 'This game ID already exists.');}
                throw error;
            }
        } else {
            const document = await this.document(game.gameId);
            const createdAt=this.overview(game.gameId,document).createdAt;
            if(createdAt) {game.createdAt=createdAt;} else {delete game.createdAt;}
            const { gameId: _id, ...gameConfiguration } = game;
            const revisionField = document['gameConfiguration'] ? 'gameConfiguration.revision' : '_gameOverview.revision';
            const result = await this.collection.updateOne({ _id: document['_id'] as import('mongodb').ObjectId, [revisionField]: input.revision }, { $set: { gameConfiguration } });
            if (!result.matchedCount) {throw new ApiError(409, 'This game overview changed in another session. Reload the game list before saving.');}
        }
        return game;
    }
    /** Compatibility for old remove requests: restrict workspace access, never delete shared data. */
    async archive(id: string, revision: number): Promise<GameRegistration> {
        const document = await this.document(id);
        return this.saveOverview({ ...this.overview(id, document), visibility: GameVisibility.Editors, revision });
    }
    async read(id: string): Promise<GameSnapshot> {
        const document = await this.document(id);
        const overview = this.overview(id, document);
        const entries = decodeEntries(document, id);
        const inventory = (document['content'] as Document | undefined)?.['inventory'] as Inventory | undefined;
        return {
            id,
            name: overview.name,
            ...(inventory && !Array.isArray(inventory) ? {inventory}:{}),
            overview,
            revision: Number(document['_revision'] ?? 0),
            entries,
            ...(validEventProgressAliases(document['_eventProgressAliases']) ? {eventProgressAliases:document['_eventProgressAliases']} : {}),
            ...(validCharacterRules(document['characterRules']) ? { characterRules: document['characterRules'] } : {}),
        };
    }
    async parsed(id: string): Promise<Record<string, unknown>> {
        const document = await this.document(id);
        return Object.fromEntries(
            Object.entries(document['characterSchema']===1 ? {...document,characters:(document['content'] as Document)['characters'] as StoredCharacter[]} : document).filter(
                ([key]) => !['_objectiveInbox','_dismissedObjectives','storedCharacterRules','_eventProgressAliases', '_id', '_schemaVersion', '_revision', '_gameOverview', '_gameId', 'content', 'gameConfiguration', 'gameId'].includes(key),
            ),
        );
    }
    async write(id: string, entries: CatalogEntry[], revision: number, characterRules?: CharacterRules): Promise<GameSnapshot> {
        const scheduleIssues = catalogEventScheduleIssues(entries);
        if (scheduleIssues.length) { throw new ApiError(400, scheduleIssues.join(' ')); }
        entries = normalizeStory(entries);
        try {
            const projected = resolveEventReferences(resolveCharacterReferences(entries));
            const view = projected.map(entry => fromCatalog(entry));
            chainRelationships(view, id);
            projectSharedProgress(view);
        } catch (error) {
            throw new ApiError(400, error instanceof Error ? error.message : 'Invalid content relationship.');
        }
        const document = await this.document(id);
        const overview = this.overview(id, document);
        const rules: unknown = characterRules ?? document['characterRules'];
        if (rules !== globalThis.undefined && !validCharacterRules(rules)) {throw new ApiError(400, 'Invalid character rules.');}
        const current = (document['content'] as Document | undefined)?.['inventory'] as Inventory | undefined;
        const inventoryIssues = inventoryReferenceIssues(rules?.inventory ?? (Array.isArray(current) ? globalThis.undefined : current),entries);
        if (inventoryIssues.length) {throw new ApiError(400,inventoryIssues.join(' '));}
        if (rules && validCharacterRules(document['characterRules'])) {
            const issues = characterRulesCompatibility(document['characterRules'], rules);
            if (issues.length) {throw new ApiError(400, issues.join(' '));}
        }
        const farmingSources = validCharacterRules(rules) ? rules.farming?.sources ?? [] : [];
        if (farmingSources.some(source => source.materialIds.some(id => !entries.some(entry => entry.id === id && entry.kind === 'inventory')))) {
            throw new ApiError(400, 'Farming sources must reference materials in this game’s inventory catalog.');
        }
        if (rules && entries.some(entry => entry.characterDefinition && !characterDefinitionFits(entry.characterDefinition, entry.rarity, rules))) {
            throw new ApiError(400, 'Character definitions do not match the game\'s rarity, weapon, damage, or role options. Update the options or definitions together.');
        }
        const merged = mergeEntries(document, entries);
        const mergedEvents: unknown = merged.events;
        if (Array.isArray(mergedEvents) && mergedEvents.some((event: unknown) => !!event && typeof event === 'object' && 'classification' in event)) {
            if (!mergedEvents.every(validEventDefinition)) { throw new ApiError(400, 'Invalid event definition after applying editor changes.'); }
            const issues = eventCollectionIssues(mergedEvents);
            if (issues.length) { throw new ApiError(400, issues.join(' ')); }
        }
        const characters=merged.characters.filter(x=>x.kind==='characters');
        const prior=document['storedCharacterRules'] as StoredRules | undefined;
        const previous=prior ? (document['content'] as Document)['characters'] as StoredCharacter[] : [];
        const {inventory:catalog,...settings} = rules ?? {};
        const storedRules=storeRules(id,rules ? settings as CharacterRules : globalThis.undefined,characters,prior);
        const existing = document['content'] as Document | undefined;
        const content: Document = {...existing,...merged};
        if (document['gameId']) {
            try {
                content['inventory'] = storeInventory(merged.inventory,catalog ?? (Array.isArray(current) ? globalThis.undefined : current));
            } catch (error) {throw new ApiError(400,(error as Error).message);}
            const equipment = merged.inventory.filter(entry=>entry.equipmentDefinition);
            if (equipment.length || existing?.['equipment']) {content['equipment'] = equipment;}
        }
        const stored=characters.map(entry=>storeCharacter(entry,previous.find(x=>x.id===entry.id),storedRules));
        const fields = document['gameId'] && (prior || characters.length || rules) ? {
            content:{...content,characters:stored},
            characterRules:storedRules,characterSchema:1,_revision:revision+1
        } : { ...(document['gameId'] ? { content } : merged), ...(rules ? { characterRules: rules } : {}), _revision: revision + 1 };
        this.checkSize({ ...document, ...fields });
        const result = await this.collection.updateOne(
            { _id: document['_id'] as import('mongodb').ObjectId, _revision: revision },
            { $set: fields },
        );
        if (result.matchedCount !== 1) {
            throw new ApiError(
                409,
                'This game changed in another session. Reload game data before saving again.',
            );
        }
        if (document['gameId']) {return this.read(id);}
        return { id, name: overview.name, overview, revision: revision + 1, entries, ...(rules ? { characterRules: rules } : {}) };
    }
}

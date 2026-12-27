import {isDeepStrictEqual} from 'node:util';
import { mergeAchievementCategories } from '../sync/achievement-source';
import { getAchievementSource } from '@lib/constants/achievement-sources.constants';
import type { AchievementCategory } from '@lib/types/achievements.type';
import {clearExpiredReviewedEvents, mergeEventDefinitions} from '@common/events/event-import';
import {validEventDefinition} from '@common/events/event-definition';
import type { GearSourceReview } from "@lib/types/gear-source.type";
import * as dotenv from "dotenv";
import * as mongoDB from "mongodb";

import type { Event, RootDocument, Version } from '@lib/types';
import { Logger } from "./logger";
import type { CollectibleCategory } from "@lib/types/collectibles.type";
import type { CollectibleSourceReview, StorySourceReview, YouTubeStoryReview } from "@lib/types/content-review.type";




export class DataService {

    // Internal Properties ----------------------------------------------------
    private readonly dbConnection: mongoDB.MongoClient;
    private readonly db: mongoDB.Db;


    // Constructor ------------------------------------------------------------
    constructor (private readonly gameId?: string) {
        dotenv.config();
        this.dbConnection = new mongoDB.MongoClient(process.env["DB_CONN_STRING"] ?? "");
        this.db = this.dbConnection.db(process.env["DB_NAME"]);


    }


    // Generic DB Methods -----------------------------------------------------
    /** Modern jobs target the registered game ID, including games with editor-defined names. */
    private documentFilter(name: string): {name: string} | {_gameId: string} {
        return this.gameId ? { _gameId: this.gameId } : { name };
    }

    /**
     * Establishes the database connection and prepares it for usage.
     */
    async connect (): Promise<void> {
        try {
            await this.dbConnection.connect();
            Logger.info("Database connection established successfully.");
        } catch (err) {
            Logger.error("Error establishing database connection:", err);
            throw err;
        }
    }

    /**
     * Closes the database connection and performs cleanup.
     */
    async disconnect (): Promise<void> {
        try {
            await this.dbConnection.close();
            Logger.info("Database connection closed successfully.");
        } catch (err) {
            Logger.error("Error closing database connection:", err);
            throw err;
        }
    }

    /** Read only story content and shared records explicitly referenced by it. */
    async storyForVideoReview(): Promise<unknown> {
        if (this.gameId === "global") {
            // A variety source has one checkpoint and compares against every stored game,
            // including editor-created games without a dedicated weekly parser profile.
            const documents = await this.db.collection<Record<string, unknown>>(process.env["DB_COLLECTION"] ?? "").find({}).toArray();
            return documents.map(document => {
                const content = document["content"];
                return this.storyContentForReview({ ...document, ...(content && typeof content === "object" && !Array.isArray(content) ? content : {}) });
            });
        }
        const document = await this.getRootDocument("Arknights: Endfield");
        return this.storyContentForReview(document);
    }

    private storyContentForReview(document: Record<string, unknown>): unknown {
        const story = document["story"] ?? [];
        const references = new Set<string>();
        const visit = (value: unknown): void => {
            if (Array.isArray(value)) { value.forEach(visit); }
            else if (value && typeof value === "object") {
                for (const [key, item] of Object.entries(value)) {
                    if (["characterId", "eventId"].includes(key) && typeof item === "string") { references.add(item); }
                    else { visit(item); }
                }
            }
        };
        visit(story);
        const linked = ["characters", "events"].flatMap(key => {
            const records: unknown = document[key];
            return Array.isArray(records) ? (records as unknown[]).filter((record: unknown) => !!record && typeof record === "object" && "id" in record && typeof record.id === "string" && references.has(record.id)) : [];
        });
        return { story, linked };
    }

    async collectiblesForReview(): Promise<Array<CollectibleCategory>> {
        const document = await this.getRootDocument(this.gameId ?? "");
        return (document["collectibles"] ?? []) as Array<CollectibleCategory>;
    }

    async achievementPatchKey(): Promise<string | null> {
        const document = await this.getRootDocument(this.gameId ?? '');
        const checkpoint = document['_achievementSourceCheckpoint'] as {sourceUrl?:string;patchKey?:string} | undefined;
        const source = getAchievementSource(this.gameId);
        return source && checkpoint?.sourceUrl === source.url ? checkpoint.patchKey ?? null : null;
    }

    /** Back up and merge the complete source scan atomically with its checkpoint; personal progress is untouched. */
    async importAchievementCategories(categories: Array<AchievementCategory>, patchKey: string): Promise<void> {
        const source = getAchievementSource(this.gameId);
        if (!source) { throw new Error('Unsupported achievement source game.'); }
        const collection = this.db.collection(process.env['DB_COLLECTION'] ?? '');
        for (let attempt = 0; attempt < 3; attempt++) {
            const document = await this.getRootDocument(source.gameId, 'achievements');
            const before = (document['achievements'] ?? []) as Array<AchievementCategory>;
            const achievements = mergeAchievementCategories(before, categories, source.gameId);
            if (!isDeepStrictEqual(before, achievements)) {
                await this.db.collection(`${process.env['DB_COLLECTION']}_achievement_import_backup`).insertOne({
                    gameId:this.gameId, createdAt:new Date(), revision:document['_revision'], achievements:before,
                });
            }
            const path = document['content'] ? 'content.achievements' : 'achievements';
            const result = await collection.updateOne({_id:document._id, _revision:document['_revision'] ?? {$exists:false}}, {
                $set:{[path]:achievements, _achievementSourceCheckpoint:{sourceUrl:source.url,patchKey,scannedAt:new Date().toISOString()}},
                $inc:{_revision:1},
            });
            if (result.matchedCount === 1) { return; }
        }
        throw new Error('Achievements changed during import; previous checkpoint retained. Retry the scan.');
    }

    async previousCollectibleReview(sourceId: string): Promise<CollectibleSourceReview | null> {
        const document = await this.db.collection<CollectibleSourceReview>(`${process.env["DB_COLLECTION"]}_collectible_review`).findOne({ gameId: this.gameId, sourceId });
        if (!document) { return null; }
        const { _id: _ignored, ...review } = document;
        return review;
    }

    async saveCollectibleReview(review: CollectibleSourceReview): Promise<void> {
        if (review.gameId !== this.gameId) { throw new Error("Collectible review game mismatch."); }
        const collection = this.db.collection<CollectibleSourceReview>(`${process.env["DB_COLLECTION"]}_collectible_review`);
        await collection.createIndex({ gameId: 1, sourceId: 1 }, { unique: true });
        await collection.updateOne({ gameId: review.gameId, sourceId: review.sourceId }, { $set: review }, { upsert: true });
    }

    async inventoryForGearReview(): Promise<unknown> {
        const document = await this.getRootDocument(this.gameId ?? "");
        const content = document["content"] as Record<string, unknown> | undefined;
        return content?.["equipment"] ?? content?.["inventory"] ?? document["inventory"] ?? [];
    }

    async previousGearReview(sourceId: string): Promise<GearSourceReview | null> {
        const document = await this.db.collection<GearSourceReview>(`${process.env["DB_COLLECTION"]}_gear_source_review`).findOne({ gameId: this.gameId, sourceId });
        if (!document) { return null; }
        const { _id: _ignored, ...review } = document;
        return review;
    }

    async saveGearReview(review: GearSourceReview): Promise<void> {
        if (review.gameId !== this.gameId) { throw new Error("Gear review game mismatch."); }
        const collection = this.db.collection<GearSourceReview>(`${process.env["DB_COLLECTION"]}_gear_source_review`);
        await collection.createIndex({ gameId: 1, sourceId: 1 }, { unique: true });
        await collection.updateOne({ gameId: this.gameId, sourceId: review.sourceId }, { $set: review }, { upsert: true });
    }

    async previousStorySourceReview(sourceId: string): Promise<StorySourceReview | null> {
        const document = await this.db.collection<StorySourceReview>(`${process.env["DB_COLLECTION"]}_story_source_review`).findOne({ gameId: this.gameId, sourceId });
        if (!document) { return null; }
        const { _id: _ignored, ...review } = document;
        return review;
    }

    async saveStorySourceReview(review: StorySourceReview): Promise<void> {
        if (review.gameId !== this.gameId || !review.comparisonPerformed) { throw new Error("Invalid story source comparison."); }
        const collection = this.db.collection<StorySourceReview>(`${process.env["DB_COLLECTION"]}_story_source_review`);
        await collection.createIndex({ gameId: 1, sourceId: 1 }, { unique: true });
        await collection.updateOne({ gameId: review.gameId, sourceId: review.sourceId }, { $set: review }, { upsert: true });
    }

    async previousVideoReview(sourceUrl = "https://www.youtube.com/@arknightsendfieldEN"): Promise<YouTubeStoryReview | null> {
        const document = await this.db.collection<YouTubeStoryReview>(`${process.env["DB_COLLECTION"]}_content_review`).findOne({ gameId: this.gameId ?? "endfield", sourceUrl });
        if (!document) { return null; }
        const { _id: _ignored, ...review } = document;
        return review;
    }

    async saveVideoReview(review: YouTubeStoryReview): Promise<void> {
        const collection = this.db.collection<YouTubeStoryReview>(`${process.env["DB_COLLECTION"]}_content_review`);
        await collection.createIndex({ gameId: 1, sourceUrl: 1 }, { unique: true, name: "game_source_unique" });
        // Replace the earlier one-source-per-game constraint without changing records.
        for (const index of await collection.indexes()) {
            const key = index["key"] as Record<string, unknown>;
            const name: unknown = index["name"];
            if (index["unique"] === true && typeof name === "string" && Object.keys(key).length === 1 && key["gameId"] === 1) { await collection.dropIndex(name); }
        }
        await collection.updateOne({ gameId: review.gameId, sourceUrl: review.sourceUrl }, { $set: review }, { upsert: true });
    }

    /**
     * Ensures the root document exists. If it does not exist, it creates it.
     *
     * @param rootDocumentName - The name of the root document.
     * @param subDocumentName  - The name of the sub-document to initialize (optional).
     * @returns                The root document.
     */
    private async getRootDocument (rootDocumentName: string, subDocumentName?: string): Promise<RootDocument> {
        const collection = this.db.collection(process.env["DB_COLLECTION"] ?? "");
        let rootDocument = await collection.findOne<RootDocument>(this.documentFilter(rootDocumentName));

        if (!rootDocument) {
            if (this.gameId) {throw new Error(`Game '${this.gameId}' is not registered. Create or restore the game before importing; no duplicate document was created.`);}
            Logger.info(`Root document '${rootDocumentName}' does not exist. Creating it.`);

            rootDocument = {
                _id: new mongoDB.ObjectId(), name: rootDocumentName,
                version: { title: "", releaseDate: "", url: "" },
                achievements: [], characters: [], events: [], plans: [], story: [], teams: [],
                _schemaVersion: 2, _revision: 0,
            };
            if (subDocumentName) {
                rootDocument[subDocumentName] = [];
            }
            await collection.insertOne(rootDocument);
        }

        return { ...rootDocument, ...(rootDocument['content'] as Record<string, unknown> | undefined) };
    }

    /**
     * Ensures the sub-document exists within the root document. If it does not exist, it initializes it.
     *
     * @param rootDocument      - The root document.
     * @param rootDocument._id  - The unique identifier of the root document.
     * @param rootDocument.name - The name of the root document.
     * @param subDocumentName   - The name of the sub-document.
     * @returns                 The updated root document.
     */
    private getSubDocument (rootDocument: RootDocument, subDocumentName: string): RootDocument {
        if (!rootDocument[subDocumentName]) {
            Logger.info(`Sub-document '${subDocumentName}' does not exist. Creating it.`);
            rootDocument[subDocumentName] = [];
        }
        return rootDocument;
    }


    // Common Data Handlers ---------------------------------------------------

    /**
     * Adds only new records to the specified sub-document of the root document.
     *
     * @param rootDocumentName - The name of the root document (e.g., "Genshin Impact").
     * @param subDocumentName  - The name of the sub-document (e.g., "Event").
     * @param records          - The array of records to add.
     */
    // eslint-disable-next-line @typescript-eslint/naming-convention
    async addRecords<T extends { title: string } | Event>(
        rootDocumentName: string,
        subDocumentName: string,
        records: Array<T>
    ): Promise<void> {
        try {
            const collection = this.db.collection(process.env["DB_COLLECTION"] ?? "");
            if (subDocumentName === 'events') {
                if (!records.every(validEventDefinition)) { throw new Error('Invalid parsed event definition.'); }
                await this.upsertEvents(rootDocumentName, records.map(record => { if (!validEventDefinition(record)) { throw new Error('Invalid parsed event definition.'); } return record; }));
                return;
            }
            let rootDocument = await this.getRootDocument(rootDocumentName, subDocumentName);
            rootDocument = this.getSubDocument(rootDocument, subDocumentName);
            const path = rootDocument['content'] ? `content.${subDocumentName}` : subDocumentName;

            // Add only new records to the sub-document -----------------------
            const existingRecords: Array<T> = rootDocument[subDocumentName] as Array<T>;
            const newRecords: Array<T> = [];
            const identity = (record: T) => 'title' in record ? record.title : record.id;
            const knownRecords = new Set(existingRecords.map(identity));

            records.forEach((record: T) => {
                if (!knownRecords.has(identity(record))) {
                    knownRecords.add(identity(record));
                    newRecords.push(record);
                    Logger.info(`Added new record: ${identity(record)}`);
                }
            });

            // A Monday rerun with identical occurrences must not invalidate editors' revisions.
            if (!newRecords.length) {
                return;
            }

            // Update the database with the new records -----------------------
            await collection.updateOne(
                this.documentFilter(rootDocumentName),
                [
                    { $set: {
                        [path]: { $concatArrays: [
                            { $ifNull: [`$${path}`, []] },
                            { $filter: {
                                input: { $literal: newRecords.map(record => {
                                    const { completed, quantity, target, ...shared } = record as T & { completed?: boolean; quantity?: number; target?: number };
                                    return shared;
                                }) },
                                as: "record",
                                cond: { $not: [{ $in: ["$$record.title", { $map: {
                                    input: { $ifNull: [`$${path}`, []] }, as: "existing", in: "$$existing.title",
                                } }] }] },
                            } },
                        ] },
                        _revision: { $add: [{ $ifNull: ["$_revision", 0] }, 1] },
                    } },
                ]
            );

            Logger.info(`Successfully updated '${subDocumentName}' in '${rootDocumentName}'.`);
        } catch (err) {
            Logger.error("Error adding records: ", err);
            throw err;
        }
    }

    /** Store one current occurrence per recurrence. Never clear unrelated or editor-authored events. */
    async dismissedObjectives(): Promise<string[]> {
        const doc = await this.db.collection(process.env['DB_COLLECTION'] ?? '').findOne(
            {_gameId:this.gameId}, {projection:{_dismissedObjectives:1}});
        return (doc?.['_dismissedObjectives'] ?? []) as string[];
    }

    async publishObjectives(batches: import('@lib/types/content-review.type').ObjectiveBatch[]): Promise<void> {
        const result = await this.db.collection(process.env['DB_COLLECTION'] ?? '').updateOne(
            {_gameId:this.gameId}, {$set:{_objectiveInbox:batches}});
        if (!result.matchedCount) {throw new Error('Missing objective catalog for ' + this.gameId);}
    }

    async storedEvents(name: string): Promise<Event[]> {
        const document = await this.getRootDocument(name, 'events');
        return (document['events'] ?? []) as Event[];
    }

    private async upsertEvents(name: string, records: Array<Event>): Promise<void> {
        const collection = this.db.collection(process.env["DB_COLLECTION"] ?? "");
        for (let attempt=0; attempt<3; attempt++) {
            const document=await this.getRootDocument(name, 'events');
            const before = (document['events'] ?? []) as Event[];
            const identity: unknown = document['gameId'] ?? document['_gameId'];
            const game = typeof identity === 'string' ? identity : this.gameId ?? name;
            const merged = mergeEventDefinitions(before, records, game);
            const events = clearExpiredReviewedEvents(game, merged, document['story']);
            const path=document['content'] ? 'content.events' : 'events';
            if (isDeepStrictEqual(before, events)) {return;}
            const result=await collection.updateOne({_id:document._id,_revision:document['_revision'] ?? {$exists:false}},{$set:{[path]:events},$inc:{_revision:1}});
            if (result.matchedCount === 1) {return;}
        }
        throw new Error('Events changed during import; retry after concurrent edits finish.');
    }

    /**
     * Updates the version information for the specified root document.
     *
     * @param rootDocumentName - The name of the root document (e.g., "Genshin Impact").
     * @param version          - The version information to update.
     * @returns                True when a new version was detected and stored; otherwise false.
     */
    async updateVersion (rootDocumentName: string, version: Version): Promise<boolean> {
        try {
            const collection = this.db.collection(process.env["DB_COLLECTION"] ?? "");
            let rootDocument = await this.getRootDocument(rootDocumentName);
            rootDocument = this.getSubDocument(rootDocument, "version");

            const storedVersion = rootDocument["version"] as Version | undefined;
            const isNewVersion = storedVersion?.title !== version.title;
            const nextVersion = isNewVersion ? version : { ...storedVersion, ...version };

            if (JSON.stringify(storedVersion) === JSON.stringify(nextVersion)) {
                Logger.info(`Version unchanged: ${version.title}`);
                return false;
            }

            await collection.updateOne(
                this.documentFilter(rootDocumentName),
                { $set: { version: nextVersion }, $inc: { _revision: 1 } }
            );

            Logger.info(`Updated version: ${version.title}`);
            return isNewVersion;

        } catch (err) {
            Logger.error("Error updating version: ", err);
            throw err;
        }
    }
}

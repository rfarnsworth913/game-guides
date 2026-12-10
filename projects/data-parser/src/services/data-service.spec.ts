import { eventFixture } from '@common/testing/event-fixture';
import { achievementCategoryFixture, achievementFixture } from '@common/testing/achievement-fixture';
import { GENSHIN_ACHIEVEMENT_SOURCE, HSR_ACHIEVEMENT_SOURCE } from '../sync/achievement-source';
import { EventRecurrence } from '@lib/enums/event-types.enum';
/* eslint-disable no-undefined */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as dotenv from "dotenv";
import { type Document, MongoClient, ObjectId, type UpdateFilter } from "mongodb";

import type { Event, RootDocument, Version } from '@lib/types';
import { DataService } from "./data-service";
import { Logger } from "./logger";

const { mockConnect, mockClose, mockFindOne, mockInsertOne, mockUpdateOne, mockCollection, mockDb, mockMongoClient } = vi.hoisted(() => {
    const mockConnect = vi.fn<() => Promise<void>>();
    const mockClose = vi.fn<() => Promise<void>>();
    const mockFindOne = vi.fn<(filter: { name: string } | { _gameId: string }) => Promise<RootDocument | null>>();
    const mockInsertOne = vi.fn<(document: RootDocument) => Promise<void>>();
    const mockUpdateOne = vi.fn<(filter: { name: string } | { _gameId: string }, update: UpdateFilter<Document> | Array<Document>) => Promise<{matchedCount:number}>>();
    const mockCollection = { findOne: mockFindOne, insertOne: mockInsertOne, updateOne: mockUpdateOne,
        createIndex: vi.fn(async () => "game_source_unique"),
        indexes: vi.fn(async () => [{ name: "gameId_1", unique: true, key: { gameId: 1 } }]),
        dropIndex: vi.fn(async () => true),
    };
    const mockDb = { collection: vi.fn<(name: string) => typeof mockCollection>() };
    const mockMongoClient = { connect: mockConnect, close: mockClose, db: vi.fn<(name?: string) => typeof mockDb>() };
    return { mockConnect, mockClose, mockFindOne, mockInsertOne, mockUpdateOne, mockCollection, mockDb, mockMongoClient };
});

vi.mock("dotenv", () => ({ config: vi.fn() }));
vi.mock("mongodb", () => ({
    MongoClient: vi.fn(class {
        connect = mockConnect;
        close = mockClose;
        db = mockMongoClient.db;
    }),
    ObjectId: vi.fn(class {
        toHexString (): string { return "test-id"; }
    }),
}));
vi.mock("./logger", () => ({
    Logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn() },
}));

const documentName = "Genshin Impact";
const version: Version = { title: "5.6", releaseDate: "2026-02-01", url: "https://example.com/5.6" };

/** Checks that appends preserve live database records and reject concurrent duplicate titles. */
function expectAppend (topic: string, records: Array<Record<string, unknown>>): void {
    const identity = (variable: string) => topic === 'events' ? [
        { $ifNull: [`${variable}.title`, `${variable}.name`] },
        ...['startDate', 'endDate'].map(field => ({ $convert: { input: `${variable}.${field}`, to: 'date', onError: null, onNull: null } })),
    ] : `${variable}.title`;
    expect(mockUpdateOne).toHaveBeenCalledWith({ name: documentName }, [{
        $set: {
            [topic]: {
                $concatArrays: [
                    { $ifNull: [`$${topic}`, []] },
                    {
                        $filter: {
                            input: { $literal: records },
                            as: "record",
                            cond: {
                                $not: [{
                                    $in: [identity('$$record'), {
                                        $map: {
                                            input: { $ifNull: [`$${topic}`, []] }, as: "existing", in: identity('$$existing'),
                                        }
                                    }]
                                }]
                            },
                        }
                    },
                ]
            },
            _revision: { $add: [{ $ifNull: ["$_revision", 0] }, 1] },
        }
    }]);
}

/** Creates a complete event fixture with deterministic dates. */
function createEvent (title: string, endDate = "2026-02-01T00:00:00Z"): Event {
    return eventFixture(title, { startDate: "2026-01-01T00:00:00Z", endDate }, { url: `https://example.com/${title}` });
}

/** Creates a root fixture using the shared production type. */
function createRoot (fields: Record<string, unknown> = {}): RootDocument {
    return { _id: new ObjectId(), name: documentName, ...fields };
}

describe("DataService manages database connections and stored game data", () => {
    let service: DataService;
    let originalEnv: NodeJS.ProcessEnv;

    it('backs up achievement changes and stores the catalog and successful patch checkpoint together', async () => {
        const categories=[{...achievementCategoryFixture(),achievements:[achievementFixture()]}];
        const document=createRoot({_revision:3,content:{achievements:[]}});
        mockFindOne.mockResolvedValue(document);
        const bound=new DataService('genshin');
        await bound.importAchievementCategories(categories,'patch-7.2');
        expect(mockDb.collection).toHaveBeenCalledWith('game-guides_achievement_import_backup');
        expect(mockInsertOne).toHaveBeenCalledWith(expect.objectContaining({gameId:'genshin',revision:3,achievements:[]}));
        expect(mockUpdateOne).toHaveBeenCalledWith({_id:document._id,_revision:3},{
            $set:{'content.achievements':categories,_achievementSourceCheckpoint:{sourceUrl:GENSHIN_ACHIEVEMENT_SOURCE,patchKey:'patch-7.2',scannedAt:expect.any(String) as unknown}},$inc:{_revision:1},
        });
        mockFindOne.mockResolvedValue(createRoot({_achievementSourceCheckpoint:{sourceUrl:GENSHIN_ACHIEVEMENT_SOURCE,patchKey:'patch-7.2'}}));
        expect(await bound.achievementPatchKey()).toBe('patch-7.2');
        await expect(new DataService('endfield').importAchievementCategories(categories,'patch')).rejects.toThrow('Unsupported achievement');
    });

    it('stores Star Rail imports with an independent source checkpoint', async () => {
        const categories=[{...achievementCategoryFixture(),achievements:[achievementFixture()]}];
        const document=createRoot({_revision:1,content:{achievements:[]}});
        mockFindOne.mockResolvedValue(document);
        const bound=new DataService('hsr');
        await bound.importAchievementCategories(categories,'hsr-patch-4.7');
        expect(mockUpdateOne).toHaveBeenCalledWith({_id:document._id,_revision:1},expect.objectContaining({
            $set:expect.objectContaining({_achievementSourceCheckpoint:{sourceUrl:HSR_ACHIEVEMENT_SOURCE,patchKey:'hsr-patch-4.7',scannedAt:expect.any(String) as unknown}}) as unknown,
        }));
        mockFindOne.mockResolvedValue(createRoot({_achievementSourceCheckpoint:{sourceUrl:HSR_ACHIEVEMENT_SOURCE,patchKey:'hsr-patch-4.7'}}));
        expect(await bound.achievementPatchKey()).toBe('hsr-patch-4.7');
        expect(await new DataService('genshin').achievementPatchKey()).toBeNull();
    });

    it('does not advance an achievement checkpoint when validation or concurrent writes fail',async()=>{
        const bound=new DataService('genshin');
        mockFindOne.mockResolvedValue(createRoot({content:{achievements:[]}}));
        await expect(bound.importAchievementCategories([{...achievementCategoryFixture(),name:''}],'patch')).rejects.toThrow('Invalid achievement');
        expect(mockUpdateOne).not.toHaveBeenCalled();
        mockUpdateOne.mockResolvedValue({matchedCount:0});
        await expect(bound.importAchievementCategories([achievementCategoryFixture()],'patch')).rejects.toThrow('changed during import');
        expect(mockUpdateOne).toHaveBeenCalledTimes(3);
    });

    it("reads collectible categories from nested content without changing the catalog", async () => {
        const categories = [{ id: "audio", name: "Audio Logs", url: "https://example.com/audio", collectibles: [{ id: "record", name: "Recording", url: "https://example.com/record" }] }];
        mockFindOne.mockResolvedValue(createRoot({ content: { collectibles: categories } }));
        expect(await new DataService("endfield").collectiblesForReview()).toEqual(categories);
        expect(mockFindOne).toHaveBeenCalledWith({ _gameId: "endfield" });
        expect(mockUpdateOne).not.toHaveBeenCalled();
    });

    it("saves collectible checkpoints independently per game and source", async () => {
        const review = { sourceId: "audio", gameId: "endfield", sourceUrl: "https://example.com/audio", description: "Audio",
            patchKey: "patch", version, scannedAt: "2026-12-03", comparedAt: "2026-12-03", category: { id: "audio", name: "Audio Logs", url: "https://example.com/audio" }, items: [] };
        const bound = new DataService("endfield");
        await bound.saveCollectibleReview(review);
        expect(mockDb.collection).toHaveBeenCalledWith("game-guides_collectible_review");
        expect(mockCollection.createIndex).toHaveBeenCalledWith({ gameId: 1, sourceId: 1 }, { unique: true });
        expect(mockUpdateOne).toHaveBeenCalledWith({ gameId: "endfield", sourceId: "audio" }, { $set: review }, { upsert: true });
        await expect(bound.saveCollectibleReview({ ...review, gameId: "genshin" })).rejects.toThrow("game mismatch");
    });

    beforeEach(async () => {
        originalEnv = { ...process.env };
        process.env["DB_CONN_STRING"] = "mongodb://localhost:27017";
        process.env["DB_NAME"] = "test-db";
        process.env["DB_COLLECTION"] = "game-guides";
        vi.clearAllMocks();
        mockConnect.mockReset().mockResolvedValue(undefined);
        mockClose.mockReset().mockResolvedValue(undefined);
        mockFindOne.mockReset().mockResolvedValue(null);
        mockInsertOne.mockReset().mockResolvedValue(undefined);
        mockUpdateOne.mockReset().mockResolvedValue({matchedCount:1});
        mockDb.collection.mockReset().mockReturnValue(mockCollection);
        mockMongoClient.db.mockReset().mockReturnValue(mockDb);
        service = new DataService();
        // Let the constructor's automatic connection finish before exercising methods.
        await Promise.resolve();
    });

    afterEach(() => {
        process.env = originalEnv;
        vi.restoreAllMocks();
    });

    it.each([['fgo', 'Fate Grand Order'], ['gf2', 'Girls Frontline 2']])('updates the registered %s document rather than creating a second name-based document', async (id, parserName) => {
        const bound = new DataService(id);
        mockFindOne.mockResolvedValue(createRoot({ name: 'game:' + id, _gameId: id, events: [] }));
        await bound.addRecords(parserName, 'events', [createEvent('Daily task')]);
        await bound.updateVersion(parserName, version);
        expect(mockFindOne).toHaveBeenCalledWith({ _gameId: id });
        expect(mockFindOne).not.toHaveBeenCalledWith({ name: parserName });
        expect(mockUpdateOne).toHaveBeenCalledWith(expect.objectContaining({_id:expect.any(Object) as unknown}), expect.objectContaining({$set:expect.any(Object) as unknown}));
        expect(mockUpdateOne).toHaveBeenCalledWith({ _gameId: id }, { $set: { version }, $inc: { _revision: 1 } });
        expect(mockInsertOne).not.toHaveBeenCalled();
    });

    it('refuses to create an invisible duplicate if a bound game is not registered', async () => {
        const bound = new DataService('fgo');
        await expect(bound.addRecords('Fate Grand Order', 'events', [createEvent('Daily task')])).rejects.toThrow('not registered');
        expect(mockInsertOne).not.toHaveBeenCalled();
        expect(mockUpdateOne).not.toHaveBeenCalled();
    });

    it("keeps video reviews per channel and replaces only the obsolete game-only unique index", async () => {
        const bound = new DataService("endfield");
        const sourceUrl = "https://www.youtube.com/@Adsik-Slake";
        const review = { gameId: "endfield", sourceUrl, scannedAt: "2026-12-03", comparisonPerformed: true, coverage: "full-history" as const, videos: [] };
        await bound.saveVideoReview(review);
        expect(mockCollection.createIndex).toHaveBeenCalledWith({ gameId: 1, sourceUrl: 1 }, { unique: true, name: "game_source_unique" });
        expect(mockCollection.dropIndex).toHaveBeenCalledWith("gameId_1");
        expect(mockUpdateOne).toHaveBeenCalledWith({ gameId: "endfield", sourceUrl }, { $set: review }, { upsert: true });
        await bound.previousVideoReview(sourceUrl);
        expect(mockFindOne).toHaveBeenLastCalledWith({ gameId: "endfield", sourceUrl });
        expect(mockInsertOne).not.toHaveBeenCalled();
    });

    it("compares only story and referenced shared definitions without mutating them", async () => {
        const story = [{ characterId: "operator", eventId: "event", storyContent: { rows: [] } }];
        const character = { id: "operator", characterInformation: { rows: [{ contentUrl: "https://youtu.be/abcdefghijk" }] } };
        const event = { id: "event", contentUrl: "https://youtu.be/ABCDEFGHIJK" };
        mockFindOne.mockResolvedValue(createRoot({ content: { story, characters: [character, { id: "unrelated" }], events: [event] } }));
        const bound = new DataService("endfield");
        expect(await bound.storyForVideoReview()).toEqual({ story, linked: [character, event] });
        expect(mockFindOne).toHaveBeenCalledWith({ _gameId: "endfield" });
        expect(mockUpdateOne).not.toHaveBeenCalled();
        expect(mockInsertOne).not.toHaveBeenCalled();
    });

    it("compares a variety channel across nested, legacy and future games without catalog writes", async () => {
        const documents = [
            { _gameId: "endfield", content: { story: [{ contentUrl: "https://youtu.be/abcdefghijk", characterId: "operator" }], characters: [{ id: "operator", url: "https://youtu.be/ABCDEFGHIJK" }, { id: "unrelated" }] } },
            { _gameId: "future-game", story: [{ contentUrl: "https://youtu.be/future12345" }] },
        ];
        const find = vi.fn(() => ({ toArray: async () => documents }));
        Object.assign(mockCollection, { find });
        const original = structuredClone(documents);
        const result = await new DataService("global").storyForVideoReview();
        expect(result).toEqual([
            { story: documents[0].content!.story, linked: [documents[0].content!.characters[0]] },
            { story: documents[1].story, linked: [] },
        ]);
        expect(find).toHaveBeenCalledWith({});
        expect(documents).toEqual(original);
        expect(mockUpdateOne).not.toHaveBeenCalled();
        expect(mockInsertOne).not.toHaveBeenCalled();
    });

    describe("Database connections use configured settings and handle lifecycle failures", () => {
        it("loads configuration without starting a connection", () => {
            expect(dotenv.config).toHaveBeenCalledTimes(1);
            expect(MongoClient).toHaveBeenCalledWith("mongodb://localhost:27017");
            expect(mockMongoClient.db).toHaveBeenCalledWith("test-db");
            expect(mockConnect).not.toHaveBeenCalled();
        });

        it("supports explicitly connecting and disconnecting", async () => {
            expect.hasAssertions();
            await expect(service.connect()).resolves.toBeUndefined();
            await expect(service.disconnect()).resolves.toBeUndefined();
            expect(mockConnect).toHaveBeenCalledTimes(1);
            expect(mockClose).toHaveBeenCalledTimes(1);
        });

        it.each([
            { method: "connect" as const, operation: mockConnect },
            { method: "disconnect" as const, operation: mockClose },
        ])("propagates $method failures", async ({ method, operation }) => {
            expect.hasAssertions();
            const error = new Error("Connection failure");
            operation.mockRejectedValueOnce(error);
            await expect(service[method]()).rejects.toBe(error);
            expect(Logger.error).toHaveBeenCalledWith(expect.any(String), error);
        });


    });


    describe("New records are added by title while existing records are preserved", () => {
        it('rejects invalid incoming reset clocks without changing existing event records', async () => {
            const source = eventFixture('Daily', { recurrence: EventRecurrence.Daily, resetClock: { hour: 25, minute: 0, second: 0, utcOffset: -300 } });
            const existing = createEvent('Festival');
            mockFindOne.mockResolvedValueOnce(createRoot({events:[existing]}));
            await expect(service.addRecords(documentName, 'events', [source])).rejects.toThrow('Invalid parsed event definition');
            expect(mockUpdateOne).not.toHaveBeenCalled();
        });
        it('recognizes canonical events without creating another parser record', async () => {
            const source=createEvent('Festival');
            const event=source;
            mockFindOne.mockResolvedValueOnce(createRoot({events:[event]}));
            await service.addRecords(documentName,'events',[source]);
            expect(mockUpdateOne).not.toHaveBeenCalled();
        });
        it("preserves existing records and appends only unseen titles in input order", async () => {
            expect.hasAssertions();
            const existing = { title: "Existing", value: 1 };
            const first = { title: "First", value: 2 };
            const second = { title: "Second", value: 3 };
            const stored = [existing];
            const incoming = [{ title: "Existing", value: 99 }, first, second];
            mockFindOne.mockResolvedValueOnce(createRoot({ records: stored, events: [createEvent("Other")] }));
            await service.addRecords(documentName, "records", incoming);
            expect(mockFindOne).toHaveBeenCalledWith({ name: documentName });
            expect(mockInsertOne).not.toHaveBeenCalled();
            expect(mockUpdateOne).toHaveBeenCalledTimes(1);
            expectAppend("records", [first, second]);
            expect(stored).toStrictEqual([existing]);
            expect(incoming).toStrictEqual([{ title: "Existing", value: 99 }, first, second]);
        });

        it("keeps the first record for repeated new titles within a batch", async () => {
            expect.hasAssertions();
            const first = { title: "New", value: 1 };
            mockFindOne.mockResolvedValueOnce(createRoot({ records: [] }));
            await service.addRecords(documentName, "records", [first, { title: "New", value: 2 }]);
            expectAppend("records", [first]);
        });

        it("creates a missing root with an empty topic before storing records", async () => {
            expect.hasAssertions();
            const records = [{ title: "New" }];
            await service.addRecords(documentName, "records", records);
            expect(mockFindOne).toHaveBeenCalledTimes(1);
            expect(mockInsertOne).toHaveBeenCalledTimes(1);
            expect(mockInsertOne).toHaveBeenCalledWith(expect.objectContaining({
                _id: expect.any(Object) as unknown, name: documentName, records: [], events: [], story: [], _schemaVersion: 2, _revision: 0,
            }));
            expectAppend("records", records);
        });

        it("initializes a missing topic without replacing unrelated fields", async () => {
            expect.hasAssertions();
            const root = createRoot({ version });
            mockFindOne.mockResolvedValueOnce(root);
            await service.addRecords(documentName, "records", [{ title: "New" }]);
            expect(mockInsertOne).not.toHaveBeenCalled();
            expectAppend("records", [{ title: "New" }]);
            expect(root["version"]).toStrictEqual(version);
        });

        it.each([
            ["empty input", []],
            ["existing titles only", [{ title: "Existing" }]],
        ])("preserves stored records for %s", async (_label, records) => {
            expect.hasAssertions();
            const existing = { title: "Existing", value: 1 };
            mockFindOne.mockResolvedValueOnce(createRoot({ records: [existing] }));
            await service.addRecords(documentName, "records", records);
            expect(mockUpdateOne).not.toHaveBeenCalled();
        });
    });

    describe("Version information is stored when a new version title is detected", () => {
        it.each([
            ["changed version", { version: { ...version, title: "5.5" }, events: [] }],
            ["missing version", { events: [] }],
        ])("stores the supplied version and returns true for %s", async (_label, fields) => {
            expect.hasAssertions();
            mockFindOne.mockResolvedValueOnce(createRoot(fields));
            await expect(service.updateVersion(documentName, version)).resolves.toBe(true);
            expect(mockInsertOne).not.toHaveBeenCalled();
            expect(mockUpdateOne).toHaveBeenCalledTimes(1);
            expect(mockUpdateOne).toHaveBeenCalledWith({ name: documentName }, { $set: { version }, $inc: { _revision: 1 } });
        });

        it("creates a missing root and stores the first version", async () => {
            expect.hasAssertions();
            let insertedDocument: RootDocument | undefined;
            mockInsertOne.mockImplementationOnce(async (document) => {
                insertedDocument = { ...document };
                await Promise.resolve();
            });
            await expect(service.updateVersion(documentName, version)).resolves.toBe(true);
            expect(mockFindOne).toHaveBeenCalledTimes(1);
            expect(mockInsertOne).toHaveBeenCalledTimes(1);
            expect(insertedDocument).toStrictEqual(expect.objectContaining({
                _id: expect.any(Object) as unknown,
                name: documentName,
                version: { title: "", releaseDate: "", url: "" },
                events: [],
                story: [],
                _schemaVersion: 2,
                _revision: 0,
            }));
            expect(mockUpdateOne).toHaveBeenCalledWith({ name: documentName }, { $set: { version }, $inc: { _revision: 1 } });
        });

        it("skips writes when the version title is unchanged", async () => {
            expect.hasAssertions();
            mockFindOne.mockResolvedValueOnce(createRoot({ version }));
            await expect(service.updateVersion(documentName, version)).resolves.toBe(false);
            expect(mockUpdateOne).not.toHaveBeenCalled();
        });

        it("updates corrected metadata without treating it as a new version", async () => {
            const corrected = { ...version, url: "https://example.com/changed" };
            mockFindOne.mockResolvedValueOnce(createRoot({ version }));
            await expect(service.updateVersion(documentName, corrected)).resolves.toBe(false);
            expect(mockUpdateOne).toHaveBeenCalledWith({ name: documentName }, {
                $set: { version: corrected }, $inc: { _revision: 1 },
            });
        });
    });

    describe("Database failures are logged and propagated to callers", () => {
        const operations = [
            { name: "addRecords", run: async () => service.addRecords(documentName, "events", [createEvent("New")]) },
            { name: "updateVersion", run: async () => service.updateVersion(documentName, version) },
        ];

        it.each(operations)("$name propagates lookup errors without writing", async ({ run }) => {
            expect.hasAssertions();
            const error = new Error("Lookup failed");
            mockFindOne.mockRejectedValueOnce(error);
            await expect(run()).rejects.toBe(error);
            expect(mockInsertOne).not.toHaveBeenCalled();
            expect(mockUpdateOne).not.toHaveBeenCalled();
            expect(Logger.error).toHaveBeenCalledWith(expect.any(String), error);
        });

        it.each(operations)("$name propagates insertion errors without updating", async ({ run }) => {
            expect.hasAssertions();
            const error = new Error("Insert failed");
            mockInsertOne.mockRejectedValueOnce(error);
            await expect(run()).rejects.toBe(error);
            expect(mockUpdateOne).not.toHaveBeenCalled();
            expect(Logger.error).toHaveBeenCalledWith(expect.any(String), error);
        });

        it.each(operations)("$name propagates update errors", async ({ run }) => {
            expect.hasAssertions();
            const error = new Error("Update failed");
            mockFindOne.mockResolvedValueOnce(createRoot({ events: [createEvent("Expired")] }));
            if (run === operations[0].run) {mockFindOne.mockReset().mockResolvedValue(createRoot({events:[]}));}
            mockUpdateOne.mockRejectedValueOnce(error);
            await expect(run()).rejects.toBe(error);
            expect(Logger.error).toHaveBeenCalledWith(expect.any(String), error);
        });
    });

    it('appends into nested game content without writing legacy top-level arrays', async () => {
        mockFindOne.mockResolvedValueOnce(createRoot({ gameId: 'genshin', content: { events: [createEvent('Existing')] } }));
        await service.addRecords(documentName, 'events', [createEvent('Existing'), createEvent('New')]);
        const update = mockUpdateOne.mock.calls[0][1] as Document;
        expect(update['$set']).toHaveProperty('content.events');
        expect(update['$set']).not.toHaveProperty('events');
    });
});

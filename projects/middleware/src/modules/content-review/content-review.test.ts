import { withAchievementCategoryReviews } from './achievement-category-review';
import { achievementFixture, achievementCategoryFixture } from '@common/testing/achievement-fixture';
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { ContentReviewRepository, withSourceHealth } from "./content-review.repository";
import { contentReviewRoutes, withGearReviews, withCollectibleReviews, withManagedVideoSources, withStorySourceReviews, withVideoReviews } from "./content-review.routes";
import type { IncomingMessage, ServerResponse } from "node:http";
import type { ApiDependencies } from "../../app/app.types";

await test('GF2 Events skips numeric citations and keeps named event links in the same row', async () => {
    const url = 'https://iopwiki.com/wiki/GFL2_Events';
    const directory = await mkdtemp(join(tmpdir(), 'gg-review-'));
    try {
        await mkdir(join(directory, 'gf2'));
        await writeFile(join(directory, 'report.json'), JSON.stringify({results:[{gameId:'gf2',url,status:'captured'}]}));
        const citation = {text:'[65]',url:'https://x.com/EXILIUMJP/status/2014263013826822430'};
        const event = {text:'Dawnforger',url:'https://iopwiki.com/wiki/Dawnforger'};
        const rows = [[{text:'[65]',links:[citation]}],[{text:'Dawnforger',links:[citation,event]}]];
        const file = join(directory, 'gf2', `page-iopwiki.com-${createHash('sha256').update(url).digest('hex').slice(0,24)}.json`);
        await writeFile(file, JSON.stringify({data:{tables:[{heading:'Events',rows}]}}));
        const result = await new ContentReviewRepository(directory, resolve('docs/work-plans/reference-data/delta-indexing-sources.json')).read();
        assert.deepEqual(result.items.map(item => item.title), ['Dawnforger']);
    } finally { await rm(directory, {recursive:true,force:true}); }
});

await test('GF2 reviews Sakura only through the Doll Index when mentioned in Advance! Miss Courier!', async () => {
    const events = 'https://iopwiki.com/wiki/GFL2_Events';
    const index = 'https://iopwiki.com/wiki/GFL2_Doll_Index';
    const directory = await mkdtemp(join(tmpdir(), 'gg-review-'));
    try {
        await mkdir(join(directory, 'gf2'));
        const sakura = {text:'Sakura', url:'https://iopwiki.com/wiki/Sakura_(GFL2)'};
        for (const url of [events,index]) {
            const file = join(directory, 'gf2', `page-iopwiki.com-${createHash('sha256').update(url).digest('hex').slice(0,24)}.json`);
            const heading = url === events ? 'Advance! Miss Courier!' : 'By Ammo Type and Phase';
            await writeFile(file, JSON.stringify({data:{tables:[{heading,rows:[[{text:'Sakura', links:[sakura]}]]}]}}));
            await writeFile(join(directory, 'report.json'), JSON.stringify({results:[{gameId:'gf2',url,status:'captured'}]}));
            const result = await new ContentReviewRepository(directory, resolve('docs/work-plans/reference-data/delta-indexing-sources.json')).read();
            assert.deepEqual(result.items.map(item => item.sourceUrl), url === events ? [] : [index]);
        }
    } finally { await rm(directory, {recursive:true,force:true}); }
});

await test('Penacony ignores reviewed sections and their nested tables in existing captures', async () => {
    const url = 'https://honkai-star-rail.fandom.com/wiki/Penacony';
    const registryPath = resolve('docs/work-plans/reference-data/delta-indexing-sources.json');
    const registry = JSON.parse(await readFile(registryPath, 'utf8')) as {games:Array<{gameId:string;sources:Array<{url:string;ignoredSections?:string[]}>}>};
    assert.deepEqual(registry.games.flatMap(game=>game.sources).find(source=>source.url===url)?.ignoredSections, ['Space Anchors','Space Anchor',"A Child's Dream"]);
    const directory = await mkdtemp(join(tmpdir(), 'gg-review-'));
    try {
        await mkdir(join(directory, 'hsr'));
        await writeFile(join(directory, 'report.json'), JSON.stringify({updatedAt:'2026-12-07',results:[{gameId:'hsr',url,status:'captured',finishedAt:'2026-12-07'}]}));
        const table = (heading:string,title:string,sectionPath:string[]=[])=>({heading,sectionPath,rows:[[{text:title,links:[{text:title,url:`https://honkai-star-rail.fandom.com/wiki/${title}`}]}]]});
        const path = join(directory, 'hsr', `page-honkai-star-rail.fandom.com-${createHash('sha256').update(url).digest('hex').slice(0,24)}.json`);
        await writeFile(path, JSON.stringify({data:{tables:[table('Space Anchors[]','DirectAnchor'),table('Dreamscape[]','NestedAnchor',['Space Anchors[]','Dreamscape[]']),table('Space Anchor','SingularAnchor'),table("A Child's Dream[]",'IgnoredDreamItem'),table('Collectibles[]','IgnoredNestedDreamItem',["A Child's Dream[]",'Collectibles[]']),table('Zones','RetainedZone')]}}));
        const result = await new ContentReviewRepository(directory, registryPath).read();
        assert.deepEqual(result.items.filter(item=>item.sourceUrl===url).map(item=>item.title), ['RetainedZone']);
    } finally {
        assert.ok(resolve(directory).startsWith(resolve(tmpdir(), 'gg-review-')));
        await rm(directory,{recursive:true,force:true});
    }
});

await test('Simulated Universe excludes Abilities and nested character tables from review', async () => {
    const url = 'https://honkai-star-rail.fandom.com/wiki/Simulated_Universe';
    const registryPath = resolve('docs/work-plans/reference-data/delta-indexing-sources.json');
    const registry = JSON.parse(await readFile(registryPath, 'utf8')) as {games:Array<{sources:Array<{url:string;ignoredSections?:string[]}>}>};
    assert.deepEqual(registry.games.flatMap(game=>game.sources).find(source=>source.url===url)?.ignoredSections, ['Abilities']);
    const directory = await mkdtemp(join(tmpdir(), 'gg-review-'));
    try {
        await mkdir(join(directory, 'hsr'));
        await writeFile(join(directory, 'report.json'), JSON.stringify({updatedAt:'2026-12-08',results:[{gameId:'hsr',url,status:'captured',finishedAt:'2026-12-08'}]}));
        const table = (heading:string,title:string,sectionPath:string[]=[])=>({heading,sectionPath,rows:[[{text:title,links:[{text:title,url:`https://honkai-star-rail.fandom.com/wiki/${title}`}]}]]});
        const path = join(directory, 'hsr', `page-honkai-star-rail.fandom.com-${createHash('sha256').update(url).digest('hex').slice(0,24)}.json`);
        await writeFile(path,JSON.stringify({data:{tables:[table('Abilities[]','Topaz and Numby'),table('Techniques','Other character',['Abilities[]','Techniques']),table('Worlds','Retained world')]}}));
        const result = await new ContentReviewRepository(directory,registryPath).read();
        assert.deepEqual(result.items.filter(item=>item.sourceUrl===url).map(item=>item.title),['Retained world']);
    } finally {
        assert.ok(resolve(directory).startsWith(resolve(tmpdir(), 'gg-review-')));
        await rm(directory,{recursive:true,force:true});
    }
});

await test("source-specific ignored sections remove references while retaining other content and sources", async () => {
    const directory = await mkdtemp(join(tmpdir(), "gg-review-"));
    try {
        const url = "https://endfield.wiki.gg/wiki/Talos-II";
        const other = "https://endfield.wiki.gg/wiki/Other";
        const registry = join(directory, "registry.json");
        await writeFile(registry, JSON.stringify({ games: [{ gameId: "endfield", name: "Endfield", sources: [
            { url, system: "wiki-gg", kind: "page", ignoredSections: ["References", "Space Anchors"] },
            { url: other, system: "wiki-gg", kind: "page" },
        ] }] }));
        await writeFile(join(directory, "report.json"), JSON.stringify({ updatedAt: "2026-12-04", results: [url, other].map(url => ({ gameId: "endfield", url, status: "captured", finishedAt: "2026-12-04" })) }));
        await mkdir(join(directory, "endfield"));
        const table = (heading: string, title: string) => ({ heading, rows: [[{ text: title, links: [{ text: title, url: `https://endfield.wiki.gg/wiki/${title}` }] }]] });
        for (const pageUrl of [url, other]) {
            const path = join(directory, "endfield", `page-endfield.wiki.gg-${createHash("sha256").update(pageUrl).digest("hex").slice(0, 24)}.json`);
            await writeFile(path, JSON.stringify({ data: { tables: [table(" References ", pageUrl === url ? "Ignored" : "RetainedReference"),
                { ...table('An individual area[]', 'Anchor'), sectionPath: ['Space Anchors[]', 'Dawn[]', 'An individual area[]'] },
                table("Albums[]", "IgnoredAlbum"),
                table("Navigation[]", "IgnoredAlbum"),
                { ...table("Releases", "IgnoredRelease"), sectionPath: [" Albums [edit] "] },
                table("Mini Albums[]", "MiniAlbum"),
                table("Zones", "RetainedZone")] } }));
        }
        const result = await new ContentReviewRepository(directory, registry).read();
        assert.deepEqual(result.items.map(item => item.title), ["MiniAlbum", "RetainedZone", "RetainedReference", "Anchor"]);
        assert.equal(result.sources.length, 2);
    } finally {
        assert.ok(resolve(directory).startsWith(resolve(tmpdir(), "gg-review-")));
        await rm(directory, { recursive: true, force: true });
    }
});

await test("variety channels appear once under Various Games and retain that scope after comparison", () => {
    const data = withManagedVideoSources({ available: false, scannedAt: "", games: [], sources: [], items: [] });
    assert.equal(data.games.find(game => game.id === "global")?.name, "Various Games");
    assert.equal(data.sources.filter(source => source.url === "https://www.youtube.com/@eizenTV").length, 1);
    const result = withVideoReviews(data, [{ gameId: "global", sourceUrl: "https://www.youtube.com/@eizenTV", description: "Various Games", category: "Community videos",
        scannedAt: "2026-12-03", fullHistoryScannedAt: "2026-12-03", coverage: "full-history", contentPolicy: "videos-only", comparisonPerformed: true,
        videos: [{ videoId: "abcdefghijk", url: "https://youtube.com/watch?v=abcdefghijk", title: "Review me", firstSeenAt: "2026-12-03", matched: false }],
    }]);
    assert.equal(result.items[0].gameName, "Various Games");
    assert.equal(result.items[0].gameId, "global");
    assert.ok(!result.sources.some(source => source.url === "https://www.youtube.com/@eizenTV"));
});

await test("legacy video review excludes Shorts and live-only candidates", () => {
    const ids = ["abcdefghijk", "shorts12345", "livestream1"];
    const result = withVideoReviews({ available: false, scannedAt: "", games: [], sources: [], items: [] }, [{
        gameId: "endfield", sourceUrl: "https://www.youtube.com/@arknightsendfieldEN",
        scannedAt: "2026-12-03", coverage: "full-history", comparisonPerformed: true,
        listingVideoIds: { videos: [ids[0]], shorts: [ids[0], ids[1]], streams: [ids[0], ids[2]] },
        videos: ids.map(videoId => ({ videoId, title: videoId, url: `https://youtube.com/watch?v=${videoId}`, firstSeenAt: "2026-12-03", matched: false })),
    }]);
    assert.deepEqual(result.items.map(item => item.title), [ids[0]]);
});

await test("GachaHubs Shorts survive review projection while streams and other channel Shorts stay excluded", () => {
    const ids = ["abcdefghijk", "shorts12345", "livestream1"];
    const review = {
        gameId: "global", sourceUrl: "https://www.youtube.com/@GachaHubs",
        scannedAt: "2026-12-04", fullHistoryScannedAt: "2026-12-04", coverage: "full-history" as const,
        comparisonPerformed: true, contentPolicy: "videos-and-shorts" as const,
        listingVideoIds: { videos: [ids[0]], shorts: [ids[1]], streams: [ids[2]] },
        videos: ids.map(videoId => ({ videoId, title: videoId, url: `https://youtube.com/watch?v=${videoId}`, firstSeenAt: "2026-12-04", matched: false })),
    };
    const data = { available: false, scannedAt: "", games: [], sources: [], items: [] };
    assert.deepEqual(withVideoReviews(data, [review]).items.map(item => item.title), ids.slice(0, 2));
    assert.deepEqual(withVideoReviews(data, [{ ...review, sourceUrl: "https://www.youtube.com/@eizenTV" }]).items.map(item => item.title), ids.slice(0, 1));
});

await test("multiple channels retain independent candidate identities and categories", () => {
    const reviews = ["arknightsendfieldEN", "Adsik-Slake"].map((handle, index) => ({ gameId: "endfield", sourceUrl: `https://www.youtube.com/@${handle}`, description: handle,
        category: index ? "Lore videos" : "Official videos", scannedAt: "2026-12-03", coverage: "full-history" as const, comparisonPerformed: true, contentPolicy: "videos-only" as const, fullHistoryScannedAt: "2026-12-03",
        videos: [{ videoId: "abcdefghijk", title: "Video", url: "https://youtube.com/watch?v=abcdefghijk", firstSeenAt: "2026-12-03", matched: false }] }));
    const result = withVideoReviews({ available: false, scannedAt: "", games: [], sources: [], items: [] }, reviews);
    assert.equal(new Set(result.items.map(row => row.id)).size, 2);
    assert.deepEqual(new Set(result.items.map(row => row.category)), new Set(["Lore videos", "Official videos"]));
    assert.equal(result.sources.length, 0);
});

await test("weekly video comparisons show only unmatched uploads and do not mutate raw discovery cache", () => {
    const raw = { available: false, scannedAt: "", games: [{ id: "endfield", name: "Endfield" }], sources: [], items: [] };
    const result = withVideoReviews(raw, [{ gameId: "endfield", sourceUrl: "https://www.youtube.com/@arknightsendfieldEN", scannedAt: "2026-12-02", coverage: "full-history", fullHistoryScannedAt: "2026-12-02", comparisonPerformed: true, contentPolicy: "videos-only" as const,
        videos: [{ videoId: "abcdefghijk", title: "Missing link", url: "https://youtube.com/watch?v=abcdefghijk", firstSeenAt: "2026-12-02", matched: false }, { videoId: "ABCDEFGHIJK", title: "Already linked", url: "https://youtube.com/watch?v=ABCDEFGHIJK", firstSeenAt: "2026-12-02", matched: true }] }]);
    assert.equal(result.items.length, 1);
    assert.equal(result.items[0].title, "Missing link");
    assert.equal(result.items[0].category, "Official videos");
    assert.equal(result.sources.length, 0);
    assert.equal(raw.items.length, 0);
});

await test("review projection deduplicates candidates, retains failed/pending sources and handles missing snapshots", async () => {
    const directory = await mkdtemp(join(tmpdir(), "gg-review-"));
    try {
        const url = "https://example.com/wiki/Quests";
        const registry = join(directory, "registry.json");
        await writeFile(registry, JSON.stringify({ games: [{ gameId: "genshin", name: "Genshin", sources: [url, "https://example.com/failed", "https://example.com/pending"].map(url => ({ url, system: "wiki", kind: "page" })) }] }));
        const report = { updatedAt: "2026-12-02", results: [{ gameId: "genshin", url, status: "captured", finishedAt: "2026-12-02" }, { gameId: "genshin", url: "https://example.com/failed", status: "failed", error: "secret local path", finishedAt: "2026-12-02" }] };
        await writeFile(join(directory, "report.json"), JSON.stringify(report));
        await mkdir(join(directory, "genshin"));
        const path = join(directory, "genshin", `page-example.com-${createHash("sha256").update(url).digest("hex").slice(0, 24)}.json`);
        const cell = { text: "Quest", links: [{ text: "Quest", url: "https://example.com/wiki/Quest" }] };
        await writeFile(path, JSON.stringify({ html: "secret HTML", data: { tables: [{ heading: "Main Quests", rows: [[cell], [cell]] }] } }));
        const result = await new ContentReviewRepository(directory, registry).read();
        assert.equal(result.items.length, 1);
        assert.equal(result.items[0].status, "needs-comparison");
        assert.equal(result.items[0].sourceUrl, url);
        assert.deepEqual(result.sources.map(row => row.status), ["needs-review", "failed", "pending"]);
        assert.ok(!JSON.stringify(result).includes("secret"));
        await rm(path);
        assert.equal((await new ContentReviewRepository(directory, registry).read()).sources[0].status, "failed");
        await rm(join(directory, "report.json"));
        assert.equal((await new ContentReviewRepository(directory, registry).read()).available, false);
    } finally {
        assert.ok(resolve(directory).startsWith(resolve(tmpdir(), "gg-review-")));
        await rm(directory, { recursive: true, force: true });
    }
});

await test("review API requires editor authorization before reading scan files", async () => {
    let authorized = false;
    const dependencies = { security: { requireUser: async () => { authorized = true; throw new Error("Editor required"); } } } as unknown as ApiDependencies;
    await assert.rejects(contentReviewRoutes({ method: "GET" } as IncomingMessage, {} as ServerResponse, new URL("http://localhost/api/content-review"), dependencies), /Editor required/);
    assert.equal(authorized, true);
});

await test("review GET accepts an editor without Origin while denying non-editors", async () => {
    let editor = false;
    const dependencies = { repository: {
        list: async () => { assert.ok(editor); return [{ gameId: 'genshin', name: 'Genshin' }]; },
        parsed: async (id: string) => { assert.equal(id, 'genshin'); return { events: [{ id: 'review-event', name: 'Needs classification', classification: { type: 'activity', subType: 'temporary', availability: 'limited' }, schedule: { recurrence: 'none' } }] }; },
    }, security: {
        requireUser: async (_request: IncomingMessage, write?: boolean) => {
            assert.notEqual(write, true, "Read must not apply write-only Origin validation");
            return { id: "test", name: "Test", editor, csrf: "" };
        },
        requireEditor: async () => { throw new Error("Write authorization must not be used for this GET"); },
    } } as unknown as ApiDependencies;
    const request = { method: "GET", headers: {} } as IncomingMessage;
    const url = new URL("http://localhost/api/content-review");
    await assert.rejects(contentReviewRoutes(request, {} as ServerResponse, url, dependencies), /An editor account is required/);
    editor = true;
    let status = 0;
    let body = "";
    const response = {
        writeHead: (code: number) => { status = code; },
        end: (value: string) => { body = value; },
    } as unknown as ServerResponse;
    assert.equal(await contentReviewRoutes(request, response, url, dependencies), true);
    assert.equal(status, 200);
    const data = JSON.parse(body) as { sources: Array<unknown>; items: Array<{ id: string; category: string }> };
    assert.ok(data.sources.length > 0);
    assert.ok(data.items.some(item => item.id === 'event-classification:genshin:review-event' && item.category === 'Events / Classification'));
});


await test("managed collectibles replace raw evidence and project only unmatched URLs without mutating cache", () => {
    const row = { id: "raw", gameId: "endfield", gameName: "Endfield", title: "Audio", url: "https://endfield.wiki.gg/wiki/Audio_Records", sourceUrl: "https://endfield.wiki.gg/wiki/Audio_Records",
        system: "wiki-gg", category: "Raw", status: "needs-review" as const, capturedAt: "2026-12-02", detail: "" };
    const raw = { available: true, scannedAt: "2026-12-02", games: [{ id: "endfield", name: "Endfield" }], sources: [row], items: [row] };
    const result = withCollectibleReviews(raw, [{ sourceId: "audio", gameId: "endfield", sourceUrl: row.url, description: "Audio logs",
        patchKey: "patch", version: { title: "Patch 1", url: "", releaseDate: "2026-11-25" }, scannedAt: "2026-12-03", comparedAt: "2026-12-03",
        category: { id: "custom-category", name: "Audio Logs", url: row.url }, items: [
            { id: "new", name: "New recording", url: row.url + "/new", matched: false },
            { id: "known", name: "Known recording", url: row.url + "/known", matched: true },
        ] }]);
    assert.equal(result.sources.length, 0);
    assert.equal(result.items.length, 1);
    assert.equal(result.items[0].category, "Collectibles / Audio Logs");
    assert.equal(result.items[0].title, "New recording");
    assert.equal(raw.sources.length, 1);
    assert.equal(raw.items[0], row);
});


await test("new managed channels stay visible until a successful full history comparison exists", () => {
    const data = { available: false, scannedAt: "", games: [{ id: "genshin", name: "Genshin" }], sources: [], items: [] };
    const pending = withManagedVideoSources(data);
    const bran = pending.sources.find(row => row.url === "https://www.youtube.com/@BranOnline");
    assert.equal(bran?.status, "pending");
    assert.equal(bran?.gameId, "genshin");
    assert.equal(withManagedVideoSources(pending).sources.length, pending.sources.length);
    const done = withVideoReviews(pending, [{ gameId: "genshin", sourceUrl: bran!.url, scannedAt: "2026-12-03", coverage: "full-history",
        fullHistoryScannedAt: "2026-12-03", comparisonPerformed: true, contentPolicy: "videos-only" as const, videos: [] }]);
    assert.ok(!done.sources.some(row => row.url === bran!.url && row.gameId === "genshin"));
    assert.equal(data.sources.length, 0);
});


await test("stage comparison keeps pending sources visible and replaces raw candidates after success", () => {
    const sourceUrl = "https://endfield.wiki.gg/wiki/Echoes_of_War";
    const rawRow = { id: "raw", gameId: "endfield", gameName: "Endfield", title: "Season", url: sourceUrl, sourceUrl,
        system: "wiki-gg", category: "History", status: "needs-review" as const, capturedAt: "", detail: "" };
    const raw = { available: true, scannedAt: "", games: [{ id: "endfield", name: "Endfield" }], sources: [rawRow], items: [rawRow] };
    {
        const pending = withStorySourceReviews({ ...raw, sources: [] }, []);
        assert.equal(pending.sources[0].status, "pending");
        assert.equal(withStorySourceReviews(pending, []).sources.length, pending.sources.length);
    }
    const result = withStorySourceReviews(raw, [{ sourceId: "endfield-echoes-of-war-stages", gameId: "endfield", sourceUrl,
        description: "Stages", system: "wiki-gg", category: "End-Game Activities / Echoes of War stages", sectionHeading: "List of Stages",
        scannedAt: "2026-12-03", comparisonPerformed: true, unlinkedItems: [{ title: "Unlinked stage" }], items: [
            { id: "a", title: "Missing stage", url: sourceUrl + "/stage", matched: false },
            { id: "b", title: "Listed stage", url: sourceUrl + "/listed", matched: true },
        ] }]);
    assert.ok(!result.sources.some(row => row.url === sourceUrl));
    assert.deepEqual(result.items.map(item => item.title), ["Missing stage", "Unlinked stage"]);
    assert.match(result.items[1].detail, /without an article URL/);
    assert.equal(result.items[0].status, "needs-review");
    assert.equal(raw.items.length, 1);
});

await test("gear review exposes unmatched and incomplete equipment without changing inventory", () => {
    const raw = { available: false, scannedAt: "", games: [{ id: "genshin", name: "Genshin Impact" }], sources: [], items: [] };
    const result = withGearReviews(raw, [{ sourceId: "genshin-artifacts", gameId: "genshin", sourceUrl: "https://genshin-impact.fandom.com/wiki/Artifact",
        description: "Artifacts", version: { title: "7.2", url: "" }, patchKey: "patch", scannedAt: "2026-12-06", comparedAt: "2026-12-06",
        items: [false, true].map((matched, index) => ({ id: String(index), name: `Artifact ${index}`, url: `https://genshin-impact.fandom.com/wiki/Artifact_${index}`,
            slot: "Flower of Life", rarityMax: 5, icon: "", sourceIconUrl: "", setName: "Set", setUrl: "", setBonuses: [], missingFields: index ? [] : ["icon"], matched })),
    }]);
    assert.deepEqual(result.items.map(item => item.title), ["Artifact 0"]);
    assert.match(result.items[0].detail, /Max rarity: 5/);
    assert.match(result.items[0].detail, /Missing: icon/);
    assert.ok(!result.sources.some(source => source.url === "https://genshin-impact.fandom.com/wiki/Artifact"));
    assert.equal(raw.items.length, 0);
});

await test('achievement category review hides only unique populated catalog URL matches in the official Genshin category table', () => {
    const sourceUrl = 'https://genshin-impact.fandom.com/wiki/Achievement';
    const url = 'https://genshin-impact.fandom.com/wiki/Mortal_Travails:_Series_I';
    const row = { id:'covered', gameId:'genshin', gameName:'Genshin Impact', title:'Mortal Travails: Series I', url, sourceUrl, system:'fandom', category:'Achievement Categories[]', status:'needs-comparison' as const, capturedAt:'2026-12-02', detail:'' };
    const catalog = { ...achievementCategoryFixture(), url, achievements:[achievementFixture()] };
    const rows = [row, {...row,id:'missing',url:url+'_II'}, {...row,id:'other-game',gameId:'hsr'}, {...row,id:'other-section',category:'Related guides'}, {...row,id:'other-source',sourceUrl:sourceUrl+'_Other'}];
    const data = { available:true,scannedAt:'2026-12-02',games:[],sources:[row],items:rows };
    const result = withAchievementCategoryReviews(data,[{id:'genshin',achievements:[catalog]}]);
    assert.deepEqual(result.items.map(item=>item.id),['missing','other-game','other-section','other-source']);
    assert.equal(data.items.length,5);
    assert.equal(result.sources,data.sources);
    assert.deepEqual(withAchievementCategoryReviews(data,[]).items,rows);
    assert.deepEqual(withAchievementCategoryReviews(data,[{id:'genshin',achievements:[catalog,catalog]}]).items,rows);
    assert.deepEqual(withAchievementCategoryReviews(data,[{id:'genshin',achievements:[{...catalog,achievements:[]}]}]).items,rows);
});

for (const [gameId, gameName, domain, title, category] of [
    ['hsr', 'Honkai: Star Rail', 'honkai-star-rail.fandom.com', 'I,_Trailblazer', 'Achievement Categories[]'],
    ['zzz', 'Zenless Zone Zero', 'zenless-zone-zero.fandom.com', 'Agent_Trust', 'Achievement Groups[]'],
]) {
    await test(gameName + ' categories reconcile by URL and clear only imported sources', () => {
        const sourceUrl = 'https://' + domain + '/wiki/Achievement';
        const url = 'https://' + domain + '/wiki/' + title;
        const row = { id:'covered-hsr',gameId,gameName,title,url,sourceUrl,system:'fandom',category,status:'needs-comparison' as const,capturedAt:'2026-12-10',detail:'' };
        const catalog = {...achievementCategoryFixture(),url,achievements:[achievementFixture()]};
        const data = {available:true,scannedAt:'2026-12-10',games:[],sources:[{...row,id:'source',url:sourceUrl}],items:[row,{...row,id:'missing',url:url+'_II'},{...row,id:'other-section',category:'Other Languages'}]};
        const game = {id:gameId,achievements:[catalog]};
        const pending = withAchievementCategoryReviews(data,[game]);
        assert.deepEqual(pending.items.map(item=>item.id),['missing','other-section']);
        assert.equal(pending.sources.length,1);
        const checkpoint = {sourceUrl,patchKey:'patch-4.7',scannedAt:'2026-12-10T14:00:00Z'};
        const imported = withAchievementCategoryReviews(data,[{...game,achievementCheckpoint:checkpoint}]);
        assert.equal(imported.sources.length,0);
        assert.deepEqual(imported.items,pending.items);
        assert.equal(data.sources.length,1);
        for (const achievementCheckpoint of [{...checkpoint,sourceUrl:'https://genshin-impact.fandom.com/wiki/Achievement'},{...checkpoint,patchKey:''},{...checkpoint,scannedAt:'invalid'}]) {
            assert.equal(withAchievementCategoryReviews(data,[{...game,achievementCheckpoint}]).sources.length,1);
        }
        assert.equal(withAchievementCategoryReviews(data,[{...game,achievements:[],achievementCheckpoint:checkpoint}]).sources.length,1);
    });
}

await test('individual achievements match by game and article across discovery pages', () => {
    const url = 'https://genshin-impact.fandom.com/wiki/Eternal_Youth';
    const row = {
        id:'indexed', gameId:'genshin', gameName:'Genshin Impact', title:'Eternal Youth', url,
        sourceUrl:'https://genshin-impact.fandom.com/wiki/Book', system:'fandom',
        category:'Achievements[]', status:'needs-comparison' as const, capturedAt:'2026-12-14', detail:'',
    };
    const items = [
        row, {...row,id:'encoded',category:'Achievements',url:url.replace('_','%20')},
        {...row,id:'missing',url:url+'_II'}, {...row,id:'different-game',gameId:'hsr'},
        {...row,id:'different-section',category:'Books'}, {...row,id:'anchor',url:url+'#Tier_2'},
        {...row,id:'invalid',url:''},
    ];
    const data = {available:true,scannedAt:'2026-12-14',games:[],sources:[],items};
    const achievements = ['first','second'].map(id => ({...achievementFixture(),id,url}));
    const catalog = [{...achievementCategoryFixture(),achievements}];
    const result = withAchievementCategoryReviews(data,[{id:'genshin',achievements:catalog}]);
    assert.deepEqual(result.items,items.slice(2));
    assert.equal(data.items.length,7);
});

await test('source health updates without refreshing the archived discovery scan', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'health-'));
    try {
        const data = { scannedAt: '', available: false, games: [{ id: 'wuwa', name: 'Wuthering Waves' }], sources: [], items: [] };
        const path = join(directory, 'wuwa.json');
        await writeFile(path, JSON.stringify({issues: [{category: 'Source health'}]}));
        const result = await withSourceHealth(data, directory);
        assert.equal(result.sources[0]?.category, 'Source health');
        assert.equal(result.available, true);
        await writeFile(path, JSON.stringify({issues: []}));
        assert.deepEqual((await withSourceHealth(data, directory)).sources, []);
    } finally { await rm(directory, {recursive: true, force: true}); }
});

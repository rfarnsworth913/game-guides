// Only --live --publish writes pending editor reviews. The event catalog is unchanged.
import { mkdir, readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { basename, join } from 'node:path';
import { BrowserSource } from '../src/sync/browser-source.ts';
import { DataService } from '../src/services/data-service.ts';
import { eventTaskScope } from './event-task-scope.mjs';
import { walkthrough } from './fgo-walkthrough.mjs';
import { eligible } from './event-task-policy.mjs';
import { eventTasks, normalized } from './event-tasks.mjs';
import { buildEventTaskPreview } from '../../common/events/event-tasks.ts';

const args = process.argv.slice(2);
const live = args.includes('--live');
const root = 'tmp/event-tasks';
const {profiles, output} = eventTaskScope(args);
await mkdir(output, {recursive: true});
const catalog = [];
for (const profile of profiles) {
    const service = new DataService(profile.id);
    try {
        await service.connect();
        catalog.push({game: profile.id, events: await service.storedEvents(profile.name), dismissed:new Set(await service.dismissedObjectives())});
    } finally {await service.disconnect();}
}
const hosts = new Set(['game8.co','endfield.wiki.gg','grandorder.gamepress.gg','fategrandorder.fandom.com',
    'genshin-impact.fandom.com','iopwiki.com','honkai-star-rail.fandom.com','nte.perfectworld.com',
    'nteguide.com','wutheringwaves.wiki.gg','zenless-zone-zero.fandom.com','tooltip.gg',
    'silverpalacetracker.com','silverpalacegame.wiki','www.reddit.com']);
const cache = new Map();
for (const file of await readdir('tmp', {recursive: true})) {
    if (!/^[a-f0-9]{64}\.json$/.test(basename(file))) {continue;}
    const path = join('tmp', file);
    const time = (await stat(path)).mtimeMs;
    const key = basename(file, '.json');
    if (!cache.has(key) || cache.get(key).time < time) {cache.set(key, {time, path});}
}
const browser = new BrowserSource(false, 45000, {navigationDelay: {min: 30000, max: 60000},
    snapshotsDirectory: join(root, 'source-pages'), executablePath: process.env.PARSER_BROWSER_EXECUTABLE});
const latest = 'https://grandorder.gamepress.gg/p/gamepress-fgo-latest-walkthrough-redirect-page';
const read = async url => {
    const source = new URL(url);
    if (source.protocol !== 'https:' || source.port || source.username || source.password || !hosts.has(source.hostname)) {
        throw new Error('Unapproved event source');
    }
    if (!live) {
        const hit = cache.get(createHash('sha256').update(url).digest('hex'));
        if (!hit) {return null;}
        const snapshot = JSON.parse(await readFile(hit.path, 'utf8'));
        return snapshot.requestedUrl === url ? snapshot.page : null;
    }
    return browser.read(url);
};
const now = new Date();
const results = [];
const watchPath = join(root,'collaboration-hash.txt');
const previousHash = await readFile(watchPath,'utf8').catch(error => {
    if (error.code !== 'ENOENT') {throw error;}
    return '';
});
let guide;
try {
    if (profiles.some(profile => profile.id === 'fgo')) {
        try {
            if (live) {
                await browser.read(latest, async (page, html) => {
                    guide = walkthrough(html, page.url);
                    await writeFile(join(root, 'fgo.json'), JSON.stringify(guide, null, 2));
                });
            } else {guide = JSON.parse(await readFile(join(root, 'fgo.json'), 'utf8'));}
        } catch (error) {console.warn('GamePress unavailable', error.message);}
    }
    for (const {game, events, dismissed} of catalog) {
        for (const event of events) {
            if (!eligible(game,event,now)) {continue;}
            const result = {game, id: event.id, name: event.name, source: event.url, tasks: []};
            try {
                if (game === 'gf2' && /^Iliad\b/i.test(event.name)) {
                    result.status = 'Find another source or enter manually';
                    results.push(result);
                    continue;
                }
                if (game === 'zzz' && ['Unbelievable Heart!', 'Speak Your Mind Tea Party!'].includes(event.name)) {
                    result.source = event.url + '/Rewards';
                }
                const brainstorm = game === 'silver-palace' && event.name.startsWith('Brainstorm:');
                if (brainstorm) {result.source = 'https://tooltip.gg/silver-palace/gauntlets/#brainstorm';}
                if (game === 'wuwa' && event.name === 'Whispers Between Stars') {
                    result.source = 'https://wutheringwaves.wiki.gg/wiki/Whispers_Between_Stars/Story';
                }
                let article = guide;
                if (live && game === 'fgo' && event.name === 'Space Phantasmoon (US)' &&
                    !/^Space Phantasmoon - Walkthrough/i.test(guide?.title ?? '')) {
                    await browser.read('https://grandorder.gamepress.gg/p/space-phantasmoon-walkthrough', async (page, html) => {
                        article = walkthrough(html, page.url);
                    });
                }
                if (live && game === 'fgo' && /^https:\/\/grandorder\.gamepress\.gg\/p\/.+walkthrough/.test(event.url)) {
                    await browser.read(event.url, async (page, html) => {
                        article = walkthrough(html, page.url);
                    });
                }
                const matched = game === 'fgo' && article && normalized(article.title.split(' - Walkthrough')[0]) === normalized(event.name.replace(/\s*\(US\)$/i, ''));
                const shared = events.some(other => other.id !== event.id && other.url?.split('#')[0] === event.url?.split('#')[0]);
                if (matched) {result.source = article.source;}
                let page = matched ? {url: article.source} : result.source ? await read(result.source) : null;
                if (matched && event.name === 'Space Phantasmoon (US)') {
                    result.unlockSource = event.url;
                    page = await read(event.url) ?? page;
                }
                if (page && game === 'zzz' && event.name === 'Zenless Zone Zero x Honkai: Star Rail') {
                    const stable = page.text.replace(/(?:\d+d\s*)?\d+h\s+\d+m\s+\d+s/g,'').replace(/\s+/g,' ');
                    const hash = createHash('sha256').update(stable).digest('hex');
                    if (!previousHash) {await writeFile(watchPath,hash);}
                    result.status = previousHash && hash !== previousHash ? 'Source changed — review collaboration' : 'Monitor for source changes';
                    results.push(result);
                    continue;
                }
                if (page && game === 'zzz' && event.name === 'Operation Maximum Decibels') {
                    for (const tab of ['Story', 'Stages']) {
                        const link = page.links.find(item => item.url === page.url + '/' + tab);
                        const detail = link && await read(link.url);
                        if (!detail) {throw new Error('Missing event tab: ' + tab);}
                        page[tab.toLowerCase()] = detail;
                    }
                }
                if (page && game === 'genshin') {
                    const story = page.links?.find(link=>link.text === 'Story' && link.url === page.url + '/Story');
                    if (story) {page.story = await read(story.url);}
                }
                if (page) {
                    const extracted = eventTasks(game, event, page, shared && !brainstorm, matched ? article : undefined);
                    result.tasks = extracted.filter(row => !row.existingId && !dismissed.has(event.id+'/'+row.candidate.id));
                    if (extracted.length && !result.tasks.length) {continue;}
                    if (result.tasks.length) {result.preview = buildEventTaskPreview(event,result.tasks);}
                }
                result.status = !page ? event.url ? 'Needs scan' : 'Missing URL' :
                    brainstorm && !result.tasks.length ? 'Await matching Brainstorm rotation' :
                    game === 'silver-palace' && event.name === 'A Night in Full Bloom' ?
                        (page.sections?.some(s=>s.heading === event.name) ? 'Calendar listing only — verify estimated end and tasks' : 'Missing from calendar') :
                    !result.tasks.length ? /login|sign.in/i.test(event.classification.subType) ? 'Verify login count' : shared ? 'Check shared page' : 'No explicit tasks' :
                    'Review';
            } catch (error) {result.status = 'Failed'; result.error = error.message;}
            results.push(result);
            if (live) {console.log(game, event.name, result.status);}
        }
    }
} finally {await browser.close();}
await writeFile(join(output, 'tasks.json'), JSON.stringify(results, null, 2));
const report = ['# Event task review — ' + now.toLocaleDateString('sv-SE'), '', live ? 'Live scan' : 'Snapshot replay', '',
    '| Game | Events | With candidates | New tasks | Needs scan | Failed |',
    '|---|---:|---:|---:|---:|---:|'];
for (const {game} of catalog) {
    const events = results.filter(r => r.game === game);
    const tasks = events.flatMap(r => r.tasks);
    report.push('| ' + [game, events.length, events.filter(r => r.tasks.length).length,
        tasks.length,
        events.filter(r => r.status === 'Needs scan').length, events.filter(r => r.status === 'Failed').length].join(' | ') + ' |');
}
console.log(report.join('\n'));
const cell = value => String(value).replace(/[\r\n]+/g, ' ').replaceAll('|', '&#124;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const date = value => value instanceof Date ? value.toISOString().slice(0,10) : value?.slice(0,10);
const details = [];
report.push('', 'Select an event to open its source or a task count to see individual objectives.');
for (const {game, events} of catalog) {
    const title = profiles.find(p => p.id === game).name;
    report.push('', '## ' + title, '', '| Event | Type | Sub-Type | Dates | Tasks | Open issues |', '|---|---|---|---|---|---|');
    for (const r of results.filter(item => item.game === game)) {
        const {classification, schedule} = events.find(event => event.id === r.id);
        const start = date(schedule.startDate), end = date(schedule.endDate);
        const permanent = classification.availability === 'permanent';
        const dates = start || end ? [start || 'Unknown', end || (permanent ? 'Ongoing' : 'TBA')].join(' to ') : permanent ? 'Permanent' : 'Unknown';
        const type = classification.type.replaceAll('-', ' ').replace(/\b\w/g, c => c.toUpperCase());
        const issues = [];
        if (r.status !== 'Review') {issues.push(r.status);}
        if (!classification.subType) {issues.push('Missing sub-type');}
        if (!permanent && !end && !(game === 'endfield' && r.name === 'Umbral Monument: Searing Scars')
            && !r.status.includes('source changes')) {issues.push('Missing end date');}
        const timing = r.tasks.filter(t => t.needsTimingReview).length;
        if (timing) {issues.push('Verify timing for ' + timing + ' steps');}
        const counts = r.tasks.length + ' new';
        const anchor = 'tasks-' + game + '-' + r.id;
        let label = r.source ? '[' + cell(r.name) + '](<' + r.source.replaceAll('|','%7C') + '>)' : cell(r.name);
        if (r.unlockSource) {label += ' · [Unlocks](<' + r.unlockSource + '>)';}
        report.push('| ' + [label, type, cell(classification.subType || '—'), dates,
            r.tasks.length ? '[' + counts + '](#' + anchor + ')' : '—', issues.join('<br>') || '—'].join(' | ') + ' |');
        if (!r.tasks.length) {continue;}
        details.push('', '<a id="' + anchor + '"></a>', '', '### ' + title + ' · ' + r.name, '');
        for (const row of r.tasks) {
            details.push('- ' + (row.candidate.optional ? 'Optional · ' : '') + (row.route ? 'Alternative route · ' : '') + row.candidate.contentType +
                (row.day && row.candidate.contentType !== 'Login' ? ' · Day ' + row.day : '') + ' — ' + row.candidate.content + (row.candidate.context?.startDate ? ' (' + row.candidate.context.startDate + (row.candidate.context.endDate ? ' to ' + row.candidate.context.endDate : '') + ')' : ''));
        }
    }
}
if (details.length) {report.push('', '## Task details', ...details);}
await writeFile(join(output, 'review.md'), report.join('\n') + '\n');
console.log('Event task review:', join(output, 'review.md'));
if (live && args.includes('--publish')) {
    for (const {game} of catalog) {
        const rows = results.filter(row => row.game === game);
        if (rows.some(row => row.error || row.status === 'Needs scan')) {continue;}
        const service = new DataService(game);
        try {
            await service.connect();
            await service.publishObjectives(rows.filter(row => row.status === 'Review').map(({id,name,source,tasks}) =>
                ({id,name,source,tasks,capturedAt:now.toISOString()})));
        } finally {await service.disconnect();}
    }
}
if (results.some(r => r.error)) {process.exitCode = 1;}

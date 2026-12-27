import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';

const latest = 'https://grandorder.gamepress.gg/p/gamepress-fgo-latest-walkthrough-redirect-page';

function unlock(heading, title) {
    const offset = heading.includes('PST') ? '-08:00' : heading.includes('PDT') ? '-07:00' : null;
    const times = [...heading.matchAll(/(?:(Ep\d+):\s*)?(\d{1,2})\/(\d{1,2})\/(\d{4}) (\d\d:\d\d)/gi)];
    const match = times.find(([, episode]) => !episode || title.startsWith(episode + '-') || title === episode);
    if (!offset || !match) {return null;}
    const [, , month, day, year, clock] = match;
    return year + '-' + month.padStart(2, '0') + '-' + day.padStart(2, '0') + 'T' + clock + ':00' + offset;
}

// Review candidates only. A walkthrough also includes optional farming and time gates.
export function walkthrough(html, source) {
    const document = new JSDOM(html).window.document;
    const rows = [];
    const seen = new Set();
    let day = 0, heading = '';
    for (const node of document.querySelectorAll('h2,table')) {
        if (node.tagName === 'H2') {
            heading = node.textContent.trim();
            day = Number(heading.match(/Walkthrough\s*[-–]\s*Day\s+(\d+)/i)?.[1] ?? 0);
            continue;
        }
        if (!day || node.rows[0]?.cells[1]?.textContent.trim() !== 'Quest') {continue;}
        for (const row of node.rows) {
            const number = row.cells[0]?.textContent.trim();
            if (!/^\d+$/.test(number)) {continue;}
            const content = row.cells[1]?.textContent.replace(/\s*\(\d+\s*AP\)\s*$/i, '').trim();
            if (!content || seen.has(number)) {throw new Error('Check walkthrough step ' + number);}
            seen.add(number);
            const contentType = /^(Ep\d|Story|Main Quest)/i.test(content) ? 'Story'
                : /^(Free:|Challenge)|\b(Raid|Final Battle)\b/i.test(content) ? 'Limited' : 'Other';
            const startDate = unlock(heading, content);
            rows.push({ day, step: Number(number), heading, needsTimingReview: !startDate,
                candidate: {id: 'fgo-' + new URL(source).pathname.split('/').pop() + '-' + number,
                    content, contentType, patch: '', notes: '', ...(startDate ? {context: {startDate}} : {})} });
        }
    }
    if (!rows.length) {throw new Error('No numbered walkthrough steps. Check the redirect and page layout.');}
    return {source, title: document.title, rows};
}

async function capture() {
    const browser = await chromium.launch({headless: false});
    try {
        const page = await browser.newPage();
        await page.goto(latest, {waitUntil: 'domcontentloaded'});
        await page.locator('h2').filter({hasText: /Walkthrough.*Day 1\b/i}).first().waitFor({timeout: 60000});
        return walkthrough(await page.content(), page.url());
    } finally {await browser.close();}
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const [, , file, source] = process.argv;
    const report = file ? walkthrough(await readFile(file, 'utf8'), source) : await capture();
    await mkdir('tmp/event-tasks', {recursive: true});
    await writeFile('tmp/event-tasks/fgo.json', JSON.stringify(report, null, 2));
    console.log(report.title, report.rows.length, 'candidates in tmp/event-tasks/fgo.json');
}

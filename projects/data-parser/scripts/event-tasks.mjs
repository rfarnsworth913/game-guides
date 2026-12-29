import { specificTasks } from './event-task-policy.mjs';
import { createHash } from 'node:crypto';

const clean = value => (value ?? '').replace(/\[\d+\]/g, '').replace(/\s+/g, ' ').trim();
export const normalized = value => clean(value).normalize('NFKC').toLowerCase().replace(/[^\p{Letter}\p{Number}]/gu, '');
const action = /^(?:complete|clear|defeat|collect|obtain|participate in|visit|finish|reach|claim|log in|win|use|talk to|go to|earn|spend|play|perform|challenge)\b/i;
const objective = /^(?:(?:sub[- ]?|trial |event |daily |weekly |story |main |side |challenge |limited |quest )?(?:missions?|quests?|tasks?|objectives?|stages?|challenges?|episodes?|levels?|steps?|completion goals?|requirements?))(?: name| title| description| list)?$/i;
const story = /\b(story|episode|narrative|main quest|storyline|archon quest)\b/i;

export function eventTasks(game, event, page, shared = false, guide) {
    const name = normalized(event.name.replace(/\s*\(US\)$/i, ''));
    const anchor = new URL(event.url || page.url).hash.slice(1);
    const matches = text => !!name && (normalized(text).includes(name) ||
        (anchor && normalized(text) === normalized(decodeURIComponent(anchor))));
    const rows = new Map();
    const stages = [];
    const missions = [];
    const stageList = game === 'endfield' && event.name.startsWith('Delver of the Cryptic');
    const titleKey = title => normalized(stageList ? clean(title).replace(/\s*\(Stage \d+\)$/i, '') : title);
    const existing = event.content?.rows ?? [];
    const add = (content, type, evidence, day, context, url, options = {}) => {
        content = clean(content);
        if (game === 'endfield' && event.name.startsWith('Delver of the Cryptic')) {type = 'Permanent';}
        if (game === 'genshin' && event.name === 'A Study in Divergence' && type !== 'Story') {type = 'Limited';}
        if (/battle pass|bp exp|new eridu city fund|pioneer podcast/i.test(evidence)) {return;}
        const key = normalized(content);
        if (key.length < 3 || content.length > 300 || key === name || objective.test(content) ||
            /^(?:file:|rewards?$|total$|notes?$|day \d+$|tba$)/i.test(content)) {return;}
        // Moving an unlock or walkthrough step must not reset completion.
        const identity = JSON.stringify([game, event.id, options.route ?? '',
            type === 'Login' && day ? 'login-day-' + day : titleKey(content)]);
        if (rows.has(identity)) {return;}
        const id = 'content-row-' + createHash('sha256').update(identity).digest('hex').slice(0, 24);
        const duplicate = existing.find(row => row.id === id || titleKey(row.content) === titleKey(content));
        rows.set(identity, {evidence, day, existingId: duplicate?.id, route: options.route,
            needsTimingReview: !!day && !context?.startDate && type !== 'Login',
            candidate: {id, content, contentType: type, patch: event.version ?? '', notes: '',
                ...(type === 'Login' && day ? {loginDay:day} : {}),
                ...(options.step && day ? {walkthroughDay:day, walkthroughStep:options.step} : {}),
                ...(options.optional ? {optional:true} : {}), ...(context ? {context} : {}), ...(/^https:\/\//i.test(url) ? {contentUrl: url} : {})}});
        if (type === 'Limited') {options.section?.push(rows.get(identity));}
    };
    if (guide && game === 'fgo' && normalized(guide.title.split(' - Walkthrough')[0]) === name) {
        const releases = new Map();
        for (const [quest,period] of page.tables?.find(t=>t.heading==='Main Quest Release Dates')?.rows ?? []) {
            const time = period.text.match(/(\d{4}-\d\d-\d\d) (\d\d:\d\d).*PST/);
            if (!time) {continue;}
            const start = time[1]+'T'+time[2]+':00-08:00';
            for (const [,episode] of quest.text.matchAll(/Episode (\d+)/g)) {releases.set(episode,start);}
            if (quest.text==='Raid Battle') {releases.set('raid',start);}
        }
        for (const row of [...guide.rows].sort((a,b)=>a.step-b.step)) {
            const title = row.candidate.content;
            const episode = title.match(/^Ep(\d+)/)?.[1];
            const release = releases.get(episode ?? (title.startsWith('King Santa Raid') ? 'raid' : ''));
            const context = release ? {startDate:release} : event.name === 'Space Phantasmoon (US)' ? undefined : row.candidate.context;
            add(title, row.candidate.contentType, release ? page.url : row.heading, row.day, context, guide.source, {step:row.step});
        }
        return [...rows.values()];
    }
    const login = count => {
        if (count > 0 && count <= 90) {
            for (let i = 1; i <= count; i++) {add('Login - Day ' + i, 'Login', 'Explicit login count', i);}
        }
    };
    if (game === 'wuwa' && event.name === 'Whispers Between Stars') {
        let character = '';
        for (const section of page.sections ?? []) {
            if (section.level === 2) {character = section.heading;}
            const quest = section.text.match(/^Main article: (.+)$/m)?.[1];
            if (quest) {add(quest,'Story',character,undefined,undefined,section.links.find(l=>l.text===quest)?.url);}
        }
        return [...rows.values()];
    }
    const custom = specificTasks(game,event,shared ? {...page, text: '', tables: []} : page,add,login);
    if (custom && !shared) {return [...rows.values()].sort((a,b)=>(a.day ?? 0)-(b.day ?? 0));}
    for (const match of page.story?.text.matchAll(/^Main article:\s*(.+)$/gmi) ?? []) {
        add(match[1], 'Story', 'Story quests', undefined, undefined, page.story.url);
    }
    const category = heading => story.test(heading) ? 'Story' :
        /mission|stage|challenge|task|goal|limited|raid/i.test(heading) ? 'Limited' : 'Other';
    for (const table of page.tables ?? []) {
        const heading = [...(table.sectionPath ?? []), table.heading].join(' ');
        const headers = table.headers.map(clean);
        if (/battle pass|bp exp|new eridu city fund|pioneer podcast/i.test(heading + ' ' + headers.join(' '))) {continue;}
        const scoped = !shared || matches(heading);
        const index = headers.findIndex(h => /^(event|event name|activity)$/i.test(h));
        if (scoped && (/^login day$/i.test(headers[0]) || (/^day$/i.test(headers[0]) && /login/i.test(event.classification.subType + heading))) &&
            headers.length > 1 && headers.slice(1).every((h, i) => Number(h) === i + 1)) {login(headers.length - 1);}
        const column = headers.findIndex(h => objective.test(h) && !/^requirements?$/i.test(h));
        const target = column >= 0 ? column : /quest|mission|stage|task|objective|challenge/i.test(heading)
            ? headers.findIndex(h => /^(name|title|requirements?|description)$/i.test(h)) : -1;
        const dayIndex = headers.findIndex(h => /^(?:login |unlock )?day$/i.test(h));
        const sectionName = clean(table.heading);
        const section = /^(?:event )?stages?(?: list)?$/i.test(sectionName) ? stages :
            /^(?:(?:limited(?:-time)?|event) )?missions?(?: (?:and|&) rewards)?$/i.test(sectionName) ? missions : undefined;
        for (const row of table.rows) {
            if (!scoped && (index < 0 || normalized(row[index]?.text) !== name)) {continue;}
            const day = Number(clean(row[dayIndex]?.text).match(/^(?:Day\s*)?(\d{1,2})$/i)?.[1]) || undefined;
            if (target < 0) {
                if (day && /login/i.test(headers[dayIndex] + heading + event.classification.subType)) {
                    add('Login - Day ' + day, 'Login', heading, day);
                }
                continue;
            }
            const cell = row[target];
            if (!cell) {continue;}
            const label = heading + ' ' + headers[target];
            add(cell.text, category(label), label, day, undefined, cell.links?.[0]?.url, {section});
        }
    }
    const sections = (page.sections ?? []).filter(section => !shared || matches(section.heading));
    // Official patch notes sometimes put multiple events in a single article section.
    if (shared) {
        for (const block of (page.text ?? '').split(/^\s*[●◆■]\s*/mu).slice(1)) {
            const [heading, ...lines] = block.split('\n');
            if (normalized(heading) === name) {
                sections.push({heading, text: lines.join('\n').split(/\n\s*\n/)[0]});
            }
        }
    }
    const text = shared ? sections.map(section => section.text).join('\n') : page.text;
    const count = text?.match(/\b(?:log\s*in|sign\s*in)(?:\s+to the game)?\s+(?:for\s+)?(?:a total of\s+)?(\d{1,2})\s+(?:consecutive\s+|different\s+)?days?\b/i);
    if (count) {login(Number(count[1]));}
    for (const section of sections) {
        if (!/quest|objective|task|mission|walkthrough|challenge|stage|how to play|story|steps/i.test(section.heading) && !shared) {continue;}
        for (const line of section.text.split('\n')) {
            const task = clean(line.replace(/^\s*(?:[-•▪]|\d+[.)])\s*/, ''));
            if (action.test(task)) {add(task, category(section.heading), section.heading);}
        }
    }
    const result = [...rows.values()];
    // Only split paired tables. A standalone stage list keeps its normal scheduling policy.
    if (stages.length && missions.length) {
        for (const row of stages) {row.candidate.contentType = 'Stage';}
        for (const row of missions) {row.candidate.contentType = 'Limited Mission';}
        const paired = [...stages,...missions];
        const grouped = new Set(paired);
        let index = 0;
        for (const [i,row] of result.entries()) {
            if (grouped.has(row)) {result[i] = paired[index++];}
        }
    }
    if (game === 'endfield' && event.name === 'The Rooted Realm') {
        const last = result.findIndex(row=>/discover route 13/i.test(row.candidate.content));
        if (last >= 0) {return result.slice(0,last+1);}
    }
    return result;
}

import { isBonusDrop } from '../../common/events/bonus-drops.ts';

const skip = {
    endfield: ['Umbral Monument', 'Supply Exploration Day', 'Sanity Supply', 'Etchspace Salvage', 'Contingency Contract',
        'Echoes of War', 'Trial of Swordmancy', "Carly's Fairytale of the Valley", 'Combat Drills: Kay',
        'Umbral Monument: Contention of Deathly Silences'],
    fgo: ['Mystery House Crafters', "Da Vinci's Workshop", 'Christmas 2026 Event (US)'],
    wuwa: ['Next Stop: Rinascita', 'Tower of Adversity', 'Next Stop: Lahai-Roi', 'Windrider Project',
        'Rumbling Hollows', 'Startorch for You', 'Endstate Matrix: Doomsday Cycle', 'Lahai-Roi Pioneers',
        'Tales of the Isles', 'Solaris New Voyage Celebration', 'Banners Never Fall'],
    zzz: ['Shiyu Defense', 'Battle Trial: Tidal Wave', 'ChaPanda × Zenless Zone Zero'],
    genshin: ['Lantern Rite', 'Artifact Definition', "Across the Frozen Wilds, Honing One's Edge", 'Unreconciled Stars',
        'Trial of the Usurper', 'Raiment Collection: Valor Unbound', 'Names Forged Beneath Blazing Skies',
        'A Contest of Wits', 'Miliastra Wonderland', 'Serenitea Pot',
        "The Forge Realm's Temper: Game of Wits", 'Genius Invokation TCG'],
};

export function eligible(game, event, now = new Date()) {
    const end = event.schedule.endDate;
    const today = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
    if (end && (/^\d{4}-\d{2}-\d{2}$/.test(end) ? end < today : new Date(end) <= now)) {return false;}
    if (['daily','weekly','weekly-linked','biweekly','monthly'].includes(event.schedule.recurrence)) {return false;}
    if (skip[game]?.includes(event.name) || (game === 'genshin' && event.name.startsWith('To Temper Thyself and Journey Far'))) {return false;}
    const type = event.classification.subType ?? '';
    if (isBonusDrop(game, event.name, type)) {return false;}
    if (game === 'hsr' && type === 'Combat' && event.schedule.recurrence && event.schedule.recurrence !== 'none') {return false;}
    if (game === 'nte' && event.name.startsWith('NTE V1.6 Fan Creation Event')) {return false;}
    if (game === 'genshin' && ['Strategic Planning: Insightful Inquiry', "The Wind's Refrain, the Flower's Name"].includes(event.name)
        && String(event.schedule.startDate).slice(0,10) > today) {return false;}
    if (game === 'silver-palace' && ['Repertoire','Monologue'].includes(type)) {return false;}
    return !/\b(wish|warp|summoning|summon|gacha|convene|procurement|battle pass|banner|signal search)\b/i.test(type);
}

const rewardTables = new Set(['Speak Your Mind Tea Party!', 'Opening Act: Enter the Knight']);

export function usesRewardPage(game, name) {
    return game === 'zzz' && (rewardTables.has(name) || name === 'Unbelievable Heart!');
}

export function specificTasks(game, event, page, add, login) {
    if (game === 'genshin' && /^Stygian Onslaught(?:$|:)/i.test(event.name)) {
        const stages = new Map();
        for (const table of page.tables ?? []) {
            if (!/^Summary(?:\[\])?$/i.test(table.heading?.trim())) {continue;}
            for (const [label, opponent] of table.rows) {
                const number = /^Battlefield\s+(\d+)$/i.exec(label?.text?.trim())?.[1];
                const boss = opponent?.text?.trim().split(/\r?\n/)[0].trim();
                if (number && boss && !/^(?:dis)?advantage:|^TBA$/i.test(boss)) {
                    stages.set(Number(number), boss);
                }
            }
        }
        for (const [number, boss] of [...stages].sort(([a], [b]) => a - b)) {
            add('Battlefield ' + number + ' — ' + boss, 'Stage', 'Summary');
        }
        return true;
    }
    if (game === 'silver-palace' && event.name.startsWith('Brainstorm:')) {
        const sections = page.sections ?? [];
        const index = sections.findIndex(s => s.heading === 'Brainstorm');
        if (index < 0) {return true;}
        const until = sections[index].text.match(/until\s+(\w+ \d+)/i)?.[1];
        const end = new Date(event.schedule.endDate);
        end.setUTCDate(end.getUTCDate()+1);
        // The gauntlet page shows one rotation and labels it by the next reset.
        if (until !== end.toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})) {return true;}
        for (const section of sections.slice(index+1)) {
            if (!/^Hypothesis \d+$/.test(section.heading)) {break;}
            const bosses = [...section.text.matchAll(/^(.+)\nTeam \d+,/gm)].map(m=>m[1]);
            add([section.heading,...bosses].join(' — '),'Limited','Brainstorm ' + until);
        }
        return true;
    }
    if (game === 'zzz' && rewardTables.has(event.name)) {
        for (const table of page.tables ?? []) {
            const task = table.headers.indexOf('Task');
            if (task < 0 || !table.headers.includes('Reward')) {continue;}
            for (const row of table.rows) {
                const title = row[task]?.text.trim();
                const type = /^Permanent Rewards/i.test(table.heading) ? 'Permanent' :
                    /^Complete the commission /i.test(title) ? 'Story' : 'Limited';
                if (title) {add(title, type, table.heading);}
            }
        }
        return true;
    }
    if (game === 'zzz' && event.name === 'Unbelievable Heart!') {
        // The exchange lists sets by rarity, not in login order.
        const tiers = new Map();
        for (const table of page.tables ?? []) {
            const match = /^\[Type ([SAB]) Reward\] (\d+) Sets(?:\[\])?$/i.exec(table.heading);
            if (!match) {continue;}
            const column = table.headers.indexOf('Name');
            const names = new Set(table.rows.map(row => row[column]?.text.trim()).filter(Boolean));
            if (names.size !== Number(match[2])) {throw new Error('Incomplete exchange reward table');}
            tiers.set(match[1].toUpperCase(), names.size);
        }
        if (tiers.size !== 3) {throw new Error('Missing exchange reward tiers');}
        login([...tiers.values()].reduce((total, count) => total + count, 0));
        return true;
    }
    if (game === 'zzz' && event.name === 'Operation Maximum Decibels') {
        for (const link of page.story?.links ?? []) {
            if (/^Operation Maximum Decibels - Day \d+$/.test(link.text) && link.url.startsWith(page.url + '_-_Day_')) {
                add(link.text, 'Story', 'Commissions');
            }
        }
        for (const table of page.stages?.tables ?? []) {
            const song = table.headers.indexOf('Song Title');
            const difficulty = table.headers.indexOf('Difficulty');
            if (song < 0 || difficulty < 0) {continue;}
            for (const row of table.rows) {
                const title = row[song]?.text.trim();
                const mode = row[difficulty]?.text.match(/^\((Easy|Hard)\)$/)?.[1];
                if (title && mode) {add(title + ' (' + mode + ')', 'Stage', 'Stages');}
            }
        }
        return true;
    }
    if (game === 'zzz' && event.name === 'Annihilation Simulacrum') {
        for (const section of page.sections ?? []) {
            const title = section.heading.replace(/\[\]$/,'');
            if (/^Integrated .+ Challenge$/.test(title)) {add(title,'Limited','Stages');}
        }
        return true;
    }
    if (game === 'zzz' && event.name === 'Myriad Endgame') {
        for (const section of page.sections ?? []) {
            const title = section.heading.replace(/\[\]$/,'');
            if (!/^(Battle \d+|Ending #\d+)/.test(title)) {continue;}
            for (const [,stage,role] of section.text.matchAll(/^(\d+-\d+)\n(Required|Optional)$/gm)) {
                add(title + ' · ' + stage,'Limited',title,undefined,undefined,undefined,
                    {optional:role==='Optional', ...(title.startsWith('Ending') ? {route:title} : {})});
            }
        }
        return true;
    }
    const type = event.classification.subType ?? '';
    if (/^(Character Trial|Test Run|Agent Trial|Resonator Trial)$/i.test(type)) {
        const showcase = game === 'hsr' && /^Aptitude Showcase\b/i.test(event.name);
        const roster = showcase ? event.name.match(/^Aptitude Showcase\s*[-–—:]\s*(.+)$/i)?.[1].split(',').map(name => name.trim()) : null;
        let found = false;
        for (const table of page.tables ?? []) {
            const i = table.headers.findIndex(h => /^(character|trial unit|trial character|trial agent|trial resonator)$/i.test(h.trim()));
            if (i < 0) {continue;}
            for (const cells of table.rows) {
                const cell = cells[i];
                const name = cell?.text?.replace(/\u00ad/g,'').trim().split('\n')[0];
                if (!name) {continue;}
                // Some showcase cards display only the variant after the bullet.
                const full = showcase && cell.links?.find(link => link.title?.endsWith(' • ' + name))?.title;
                add(full || name, 'Character Trial', table.heading);
                found = true;
            }
        }
        if (!found && roster) {
            for (const name of roster) {add(name, 'Character Trial', 'Trial roster');}
        }
        if (/^Test Run - /.test(event.name)) {
            for (const name of event.name.slice(11).split(',')) {add(name,'Character Trial','Trial roster');}
        }
        return true;
    }
    if (/login|sign.in/i.test(type)) {
        if (game === 'fgo' && /^(Another Christmas Countdown Calendar|FGO Advent Calendar) 2026/.test(event.name)) {
            login(25);
            return true;
        }
        const count = page.text?.match(/\b(?:log\s*in|sign\s*in)(?:\s+to the game)?\s+(?:for\s+)?(?:a total of\s+)?(\d{1,2}|seven)\s+(?:consecutive\s+|different\s+)?days?\b/i);
        if (count) {login(count[1].toLowerCase() === 'seven' ? 7 : Number(count[1]));}
        for (const table of page.tables ?? []) {
            const headers = table.headers.map(h=>h.trim());
            if (/^(login )?day$/i.test(headers[0]) && headers.slice(1).every((h,i)=>Number(h)===i+1)) {login(headers.length-1);}
            headers.forEach((header,i)=>{
                if (!/^(login )?day$/i.test(header)) {return;}
                for (const row of table.rows) {
                    const day = Number(row[i]?.text.trim().match(/^(?:Day\s*)?(\d{1,2})$/i)?.[1]);
                    if (day) {add('Login - Day '+day,'Login',table.heading,day);}
                }
            });
        }
        return true;
    }
    if (game !== 'endfield') {return false;}
    if (event.name === 'I Dream of Honey Waffles') {
        const mission = page.text.match(/Complete the side mission \[([^\]]+)\]/i);
        if (mission) {add(mission[1], 'Limited', 'Event Details');}
    }
    if (event.name === 'Umbral Monument: Marked by Dark Shadows') {
        for (const title of ['Tri-Aggelated Targeting','Feral Carnage of Shadow','Sudden Roar of Oblivion','Arc of Shadow Flare']) {
            add(title,'Permanent','Stage guides');
        }
    }
    if (event.name === "Runners' Steeplechase") {
        for (const title of ['Pavilion Hop','Wind Step','Bastion Trek','Cloud Stroll']) {add(title,'Limited','Track');}
        return true;
    }
    if (/^Season of (Wariness|Scattering)$/.test(event.name) ||
        (event.classification?.subType === 'Echoes of War' && page.tables?.some(t=>t.headers[0]==='Cycle Name'))) {
        const cycles = page.tables.find(t=>t.headers[0]==='Cycle Name')?.rows ?? [];
        const blocks = page.text.split('This cycle is available').slice(1);
        cycles.forEach(([title,period], i)=>{
            // Americas server time is UTC-5. Include the final listed minute.
            const times = [...period.text.matchAll(/(\d{4}\/\d\d\/\d\d)\s+(\d\d:\d\d)/g)];
            const [startDate,endDate] = times.length === 2
                ? times.map(([,date,time], index) => new Date(Date.parse(date.replaceAll('/','-') + 'T' + time + ':00-05:00') + index * 60000).toISOString())
                : period.text.match(/\d{4}\/\d\d\/\d\d/g)?.map(s=>s.replaceAll('/','-')) ?? [];
            const context = {startDate,endDate};
            const fights = blocks[i]?.split('Normal Mode').slice(0,-1) ?? [];
            if (!fights.length) {add(title.text,'Limited',period.text,null,context);}
            for (const fight of fights) {
                const name = fight.trim().split('\n').at(-2);
                if (name) {add(title.text + ' — ' + name,'Limited',period.text,null,context);}
            }
        });
        return true;
    }
    return false;
}

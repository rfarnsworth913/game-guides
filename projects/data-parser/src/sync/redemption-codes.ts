import type { RedemptionCode } from '@lib/types/redemption-code.type';

export const codeSources: Record<string, string> = {
    "endfield": "https://www.prydwen.gg/arknights-endfield/codes",
    "nte": "https://www.prydwen.gg/neverness-to-everness/codes",
    "silver-palace": "https://www.prydwen.gg/silver-palace/codes",
    "gf2": "https://gfl2.help/en/redeem-codes",
    "genshin": "https://www.pockettactics.com/genshin-impact/codes",
    "hsr": "https://www.pockettactics.com/honkai-star-rail/codes",
    "wuwa": "https://www.pockettactics.com/wuthering-waves/codes",
    "zzz": "https://www.pockettactics.com/zenless-zone-zero/codes"
};
const redemptionPages: Record<string, string> = {
    genshin: 'https://genshin.hoyoverse.com/en/gift',
    hsr: 'https://hsr.hoyoverse.com/gift',
    zzz: 'https://zenless.hoyoverse.com/redemption'
};
const clean = (element?: Element | null) => element?.textContent?.replace(/\s+/g, ' ').trim() ?? '';

function parsePocket(doc: Document, add: (code: string, rewards: string, expired: boolean) => void) {
    for (const heading of doc.querySelectorAll('article p, main p, .entry-content p')) {
        const next = heading.nextElementSibling;
        if (/^expired codes:/i.test(clean(heading)) && next?.tagName === 'P') {
            for (const code of clean(next).split('|')) {add(code.trim(), '', true);}
        }
    }
    for (const list of doc.querySelectorAll('article ul, main ul, .entry-content ul')) {
        const heading = clean(list.previousElementSibling);
        const expired = /expired.*codes/i.test(heading);
        if (!expired && !/(?:new|working|active|latest).*codes/i.test(heading)) {continue;}
        for (const item of list.children) {
            const match = /^([\w-]{4,100})(?:\s+[-??:]\s*(.+))?$/.exec(clean(item));
            if (match && (expired || match[2])) {
                add(match[1], (match[2] ?? '').replace(/\s*\(new!\)/i, ''), expired);
            }
        }
    }
}

export function parseCodes(game: string, doc: Document, now = Date.now()): RedemptionCode[] {
    const sourceUrl = codeSources[game];
    if (!sourceUrl) {throw new Error('Unknown code source');}
    const rows = new Map<string, RedemptionCode>();
    function add(code: string, rewards: string, expired = false, region = 'Global', expiresAt?: string) {
        if (!/^[\w-]{4,100}$/.test(code)) {return;}
        const id = ['code', game, region, code].join('-').toLowerCase();
        const status = expired || (expiresAt && Date.parse(expiresAt) <= now) ? 'expired' : 'active';
        const redemptionUrl = redemptionPages[game] ? redemptionPages[game] + '?code=' + encodeURIComponent(code)
            : region === 'Darkwinter' ? 'https://gf2exilium.sunborngame.com/main/code' : globalThis.undefined;
        const previous = rows.get(id);
        if (previous) {
            if (previous.status !== status) {previous.status = 'unverified';}
            return;
        }
        rows.set(id, {id, game, region, code, rewards, sourceUrl, status,
            ...(redemptionUrl && {redemptionUrl}), ...(expiresAt && {expiresAt})});
    }
    if (game === 'gf2') {
        // Nuxt's serialized records cover both publisher tabs and use Unix seconds.
        const data = JSON.parse(clean(doc.querySelector('#__NUXT_DATA__')) || '[]') as unknown[];
        for (const item of data) {
            if (!item || typeof item !== 'object' || !('promo' in item && 'until' in item && 'server' in item)) {continue;}
            const region = String(data[Number(item.server)]);
            const until = Number(data[Number(item.until)]);
            if (!['all','darkwinter','haoplay'].includes(region) || !Number.isFinite(until)) {continue;}
            add(String(data[Number(item.promo)]), '', false, region === 'all' ? 'Global' : region === 'darkwinter' ? 'Darkwinter' : 'Haoplay',
                until > 0 ? new Date(until * 1000).toISOString() : globalThis.undefined);
        }
    } else if (sourceUrl.includes('prydwen.gg')) {
        for (const card of doc.querySelectorAll('.code-card')) {
            const state = clean(card.querySelector('.code-state'));
            if (!/^(active|expired)/i.test(state)) {continue;}
            add(clean(card.querySelector('h3 code')), [...card.querySelectorAll('.code-reward')].map(clean).join(', '), /^expired/i.test(state));
        }
        for (const row of doc.querySelectorAll('#expired-codes [data-archive-code]')) {
            add(clean(row.querySelector('code')), '', true);
        }
    } else {
        parsePocket(doc, add);
    }
    if (!rows.size) {throw new Error('No recognized code records. Check the source layout.');}
    return [...rows.values()];
}

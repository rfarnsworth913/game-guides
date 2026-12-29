// @vitest-environment jsdom
import {describe, expect, it} from 'vitest';
import {parseCodes} from './redemption-codes';

function parse(game: string, html: string) {
    return parseCodes(game, new DOMParser().parseFromString(html, 'text/html'), 100000);
}

describe('redemption code sources', () => {
    it('deduplicates active codes, preserves case and reads both archive layouts', () => {
        const rows = parse('genshin', `<main><p>New Genshin codes:</p>
            <ul><li><strong>FreeGift</strong> - 100 gems (new!)</li><li>FREEGIFT - 100 gems</li></ul>
            <p>Expired codes:</p><ul><li>EXPIRED</li></ul><p>Expired codes:</p><p>OLDONE | OLDTWO</p></main>`);
        expect(rows).toHaveLength(4);
        expect(rows.find(row => row.status === 'active')).toMatchObject({code:'FreeGift', rewards:'100 gems', status:'active'});
        expect(rows.filter(row => row.status === 'expired')).toHaveLength(3);
    });
    it('does not treat conflicting listings as active', () => {
        expect(parse('wuwa','<main><p>Active codes:</p><ul><li>GIFT - rewards</li></ul><p>Expired codes:</p><ul><li>GIFT</li></ul></main>')[0].status).toBe('unverified');
    });
    it('handles Prydwen cards and archived rows independently', () => {
        const rows = parse('nte', `<div class="code-card"><h3><code>HELLO</code></h3><span class="code-state">Active</span>
            <span class="code-reward">Dice x1</span></div><div id="expired-codes"><div data-archive-code><code>PAST</code></div></div>`);
        expect(rows.map(row => row.status)).toEqual(['active','expired']);
    });
    it('separates publishers and expires at the exact boundary', () => {
        const rows = parse('gf2', `<script id="__NUXT_DATA__">["GIFT",100,0,"darkwinter","haoplay",
            {"promo":0,"until":1,"server":3},{"promo":0,"until":2,"server":4}]</script>`);
        expect(rows[0].id).not.toEqual(rows[1].id);
        expect(rows.map(row => row.status)).toEqual(['expired','active']);
    });
    it('rejects failed captures', () => {
        expect(() => parse('zzz','<main>Loading...</main>')).toThrow();
    });
});

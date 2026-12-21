import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const headings = ['Added', 'Changed', 'Fixed', 'Deprecated', 'Removed', 'Security', 'Upgrade checks', 'References'];

function checkChangelog(markdown) {
    const [, first, ...history] = markdown.split(/^## /m);
    assert.equal(first?.split('\n')[0].trim(), 'Unreleased', 'Start with ## Unreleased');
    let previousDate = '';
    const releases = new Set();
    for (const section of [first, ...history]) {
        const [title, ...lines] = section.trim().split(/\r?\n/);
        assert.ok(!releases.has(title), 'Duplicate release ' + title);
        releases.add(title);
        if (title !== 'Unreleased') {
            const date = title.match(/^(\d{4}-\d{2}-\d{2})(?: \(v\d+\.\d+\.\d+\))?$/)?.[1];
            assert.ok(date && Number.isFinite(Date.parse(date)) && new Date(date).toISOString().startsWith(date),
                'Expected YYYY-MM-DD or YYYY-MM-DD (v1.2.3) for ' + title);
            assert.ok(!previousDate || date <= previousDate, 'Releases must be newest first');
            previousDate = date;
        }
        let index = -1;
        let entries = 0;
        for (const line of lines.filter(line => line.trim())) {
            if (line.startsWith('### ')) {
                assert.ok(index < 0 || entries, 'Empty section ' + headings[index]);
                const next = headings.indexOf(line.slice(4));
                assert.ok(next > index, 'Unknown, duplicate or out-of-order heading ' + line);
                index = next;
                entries = 0;
            } else {
                assert.ok(index >= 0, 'Missing category above ' + line);
                assert.match(line, /^- \*\*[^*]+\*\* — \S/, 'Use - **Area** — Description for ' + line);
                entries++;
            }
        }
        assert.ok(entries || (index < 0 && title === 'Unreleased'), 'Empty release or category in ' + title);
    }
}

test('the changelog and contributor template follow the release format', () => {
    const read = path => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
    checkChangelog(read('CHANGELOG.md'));
    checkChangelog(read('docs/operations/release-policy.md').split('```md')[1].split('```')[0]);
});

test('release history accepts an empty backlog and rejects malformed entries', () => {
    const entry = '\n### Fixed\n- **Editor** — Restored image previews.';
    const start = '## Unreleased\n## 2026-12-21 (v1.2.3)' + entry;
    checkChangelog(start);
    for (const invalid of ['## Unreleased', '## 2026-02-30', '## 2026-12-22', '### Added', '### Fixed', '- Missing area']) {
        assert.throws(() => checkChangelog(start + '\n' + invalid + entry));
    }
});

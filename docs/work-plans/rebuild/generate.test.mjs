import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { census, classifyFile, generate, readEdits, validateDefinitions } from './generate.mjs';
import { phases } from './definition.mjs';

test('rebuild order starts with Story, covers every major domain and has stable unique task IDs', () => {
    validateDefinitions(phases);
    assert.deepEqual(phases.slice(0, 3).map(phase => phase.id), ['ST0', 'STR', 'STE']);
    for (const id of ['RLS', 'GAM', 'EVT', 'PAR', 'ACH', 'INV', 'CHR', 'TEAM', 'FARM', 'DASH', 'REV', 'ACC', 'OPS', 'CUT']) {
        assert.ok(phases.some(phase => phase.id === id));
    }
    assert.throws(() => validateDefinitions([...phases, phases[0]]), /ordering/);
});

test('file owners distinguish application domains from data that must be protected', () => {
    for (const [path, phase, lifecycle] of [
        ['projects/common/quests/story-group-progress.ts', 'ST0', 'maintained'],
        ['projects/guides-app/src/app/features/games/guides/story/pages/story-guide/story.html', 'STR', 'maintained'],
        ['projects/middleware/src/modules/progress/progress.service.ts', 'STE', 'maintained'],
        ['projects/data-parser/config/genshin-impact.json', 'PAR', 'configuration-or-reference'],
        ['projects/guides-app/src/assets/genshin-impact/primogem.webp', 'OPS', 'asset'],
        ['.env', 'OPS', 'local-secret'], ['.env.example', 'OPS', 'maintained'],
        ['backups/catalog.json', 'OPS', 'recovery-or-database'], ['.git/objects/example', 'OPS', 'git-metadata'],
    ]) {
        assert.deepEqual({ phase: classifyFile({ path }).phase, lifecycle: classifyFile({ path }).lifecycle }, { phase, lifecycle });
    }
});

test('generation covers hidden and ignored files, skips nested dependencies and preserves progress and notes', () => {
    const base = mkdtempSync(join(tmpdir(), 'rebuild-plan-'));
    try {
        for (const [path, text] of [
            ['projects/common/quests/example.ts', 'export const example = true;'],
            ['projects/nested/node_modules/dependency/index.js', 'ignored dependency'],
            ['.env', 'DO_NOT_COPY_SECRET=not-a-real-secret'],
            ['tmp/source-capture.json', '{}'], ['.git/objects/example', 'protected'],
        ]) {
            mkdirSync(join(base, path, '..'), { recursive: true }); writeFileSync(join(base, path), text);
        }
        assert.equal(census(base).some(file => file.path.includes('node_modules')), false);
        const result = generate({ base, date: '2026-12-08' });
        assert.ok(result.tasks > 70);
        const path = join(base, 'docs/work-plans/05-application-rebuild.md');
        const original = readFileSync(path, 'utf8');
        assert.equal(original.includes('DO_NOT_COPY_SECRET'), false);
        const csv = readFileSync(join(base, 'docs/work-plans/rebuild/all-files.csv'), 'utf8');
        assert.ok(csv.includes('.env')); assert.ok(csv.includes('tmp/source-capture.json'));
        assert.ok(!csv.includes('dependency/index.js'));
        writeFileSync(path, original.replace('- [ ] **[RB-ST0-001]', '- [x] **[RB-ST0-001]').replace('_Add evidence or decisions here._', 'Restored the fixture backup successfully.'));
        generate({ base, date: '2026-12-08' });
        assert.equal(readEdits(readFileSync(path, 'utf8'))['RB-ST0-001'].completed, true);
        assert.equal(readEdits(readFileSync(path, 'utf8'))['RB-ST0-001'].notes, 'Restored the fixture backup successfully.');
        generate({ base, date: '2026-12-08', check: true });
        writeFileSync(join(base, 'new-file.ts'), '');
        assert.throws(() => generate({ base, date: '2026-12-08', check: true }), /stale/);
        assert.throws(() => readEdits('- [x] **[RB-BROKEN-001] Bad task**'), /markers/);
    } finally {
        // This absolute directory is created by mkdtemp for this test only.
        assert.ok(base.startsWith(join(tmpdir(), 'rebuild-plan-')));
        rmSync(base, { recursive: true, force: true });
    }
});

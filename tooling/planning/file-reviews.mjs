import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { posix, join } from 'node:path';

const digest = value => createHash('sha256').update(value).digest('hex');
const token = key => digest(key).slice(0, 20);
const back = '[Back to contents](#contents)';
const section = file => file.owner.replace(/-\d+$/, '');
const feature = path => path.match(/\/(?:features\/(?:workspace|games|administration)|modules|common)\/([^/]+)/)?.[1]
    ?? (path.startsWith('projects/') ? path.split('/')[1] : path.split('/').length > 1 ? path.split('/')[0] : 'Root');
const group = file => section(file) + ' · ' + feature(file.path);
const sourceLink = path => '../../' + path.split('/').map(encodeURIComponent).join('/').replaceAll('(', '%28').replaceAll(')', '%29');

// Store the last rendered value so untouched copies never override edits in a linked plan.
export function reviewEdits(text) {
    const edits = new Map();
    for (const [, mark, id, previous] of text.matchAll(/^- \[([ xX])\] .*<!-- review:([a-f0-9]+):([01]) -->/gm)) {
        if ((mark !== ' ') !== (previous === '1')) edits.set(id, mark !== ' ');
    }
    return edits;
}
function check(key, done, label) {
    return `- [${done ? 'x' : ' '}] ${label} <!-- review:${token(key)}:${Number(done)} -->`;
}

export function specialistPlan(path, text, edits) {
    const rows = [];
    const updated = text.replace(/^- \[([ xX])\] (.+)$/gm, (line, mark, label) => {
        const key = path + ':' + (label.match(/^\*\*\[?([\w-]+-\w+)/)?.[1] ?? label.trim());
        const done = edits.get(token(key)) ?? (mark !== ' ');
        rows.push({ done, text: check(key, done, '· ' + label.trim()) });
        return done === (mark !== ' ') ? line : line.replace(/^-.{4}/, done ? '- [x]' : '- [ ]');
    });
    return { rows, updated };
}

export function fileReviews(root, files, plans, previous, tracker, edits, date) {
    const maintained = files.filter(f => ['maintained','unclassified-review'].includes(f.kind));
    const old = new Map(Object.entries(previous?.files ?? {}));
    const history = previous?.history ?? [];
    const records = new Map();
    const removed = new Map(old);
    for (const file of maintained) {
        const list = plans[section(file)];
        if (!list.some(entry => entry.path === file.path)) {
            list.push({ path: file.path, role: 'Review with ' + file.owner, exists: true });
        }
        removed.delete(file.path);
        // Only fingerprint ordinary source files. Never inspect secrets, links or lifecycle data.
        const hash = !file.symlink && /\.(?:[cm]?[jt]s|scss|html|css|md)$/.test(file.path)
            && !/(?:^|\/)(?:\.env|secrets?|credentials?|private)(?:[./-]|$)/i.test(file.path)
            ? digest(readFileSync(join(root,file.path))) : null;
        records.set(file.path, { hash, done: false });
    }
    const moves = new Map();
    const unique = map => {
        const index = new Map();
        for (const [path, item] of map) if (item.hash) index.set(item.hash, index.has(item.hash) ? null : path);
        return index;
    };
    const from = unique(old), to = unique(records);
    const types = new Map(tracker.split('<!-- type-file:').slice(1).map(block =>
        [block.split(' -->')[0], /^- \[x\] Reviewed this file\./mi.test(block)]));
    for (const [path, item] of records) {
        const candidate = from.get(item.hash);
        const prior = !old.has(path) && removed.has(candidate) && to.get(item.hash) === path ? candidate : path;
        if (prior !== path) {
            moves.set(prior, path);
            removed.delete(prior);
            history.push({ date, action: 'Renamed', path, prior });
        } else if (previous && !old.has(path)) history.push({ date, action: 'Added', path });
        item.done = edits.get(token('file:' + prior)) ?? types.get(prior) ?? old.get(prior)?.done ?? false;
    }
    for (const [path, item] of removed) history.push({ date, action: 'Removed', path, reviewed: edits.get(token('file:' + path)) ?? item.done });
    const synced = tracker.split('<!-- type-file:').map((block,index) => {
        if (!index) return block;
        const prior = block.split(' -->')[0], path = moves.get(prior) ?? prior;
        const record = records.get(path);
        if (!record) return block;
        return block.replace(prior, path)
            .replace(/^- \[.\] Reviewed this file\./m, `- [${record.done ? 'x' : ' '}] Reviewed this file.`)
            .replace(/^\| ([☑☐]) \| ([^|]+) \|/gm, (line, mark, name) => {
                const value = edits.get(token('type:' + prior + ':' + name));
                return value === undefined ? line : line.replace(mark, value ? '☑' : '☐');
            });
    }).join('<!-- type-file:');
    const lifecycle = {};
    const groups = Map.groupBy(files.filter(f => !records.has(f.path)), f => f.kind);
    for (const [kind, rows] of groups) {
        const signature = digest(JSON.stringify(rows.map(row => row.path)));
        lifecycle[kind] = { signature, done: previous?.lifecycle[kind]?.signature === signature &&
            (edits.get(token(kind)) ?? previous.lifecycle[kind].done) };
    }
    const ledger = { files: Object.fromEntries(records), lifecycle, history };
    const score = rows => {
        const done = rows.filter(f => records.get(f.path).done).length;
        return `${done}/${rows.length} · ${Math.round(100 * done / rows.length)}%`;
    };
    const ordered = [...Map.groupBy(maintained, group)].sort(([a],[b]) =>
        Object.keys(plans).indexOf(a.split(' ')[0]) - Object.keys(plans).indexOf(b.split(' ')[0]) || a.localeCompare(b));
    const lines = [
        '## File reviews', '', back, '',
        'Check files independently after reviewing their implementation and consumers. Type file checkboxes sync both ways. Declaration checks stay independent. The task link identifies the review owner.', '',
        '| Phase and feature | Reviewed |', '| --- | ---: |',
        ...ordered.map(([name, rows]) => `| [${name}](#feature-${token(name)}) | ${score(rows)} |`), '',
        '### File changes', '', 'History starts with the first generated file ledger. Unique identical source moves retain reviews. Uncertain moves appear as removals and additions. Paths outside the source review list are tracked by lifecycle group.', '',
        ...(history.length ? [...history].reverse().map(h => `- ${h.date} · ${h.action} · ${h.prior ? h.prior + ' → ' : ''}${h.path}${h.action === 'Removed' ? (h.reviewed ? ' (reviewed)' : ' (open)') : ''}`) : ['No changes since the baseline.']), '',
        '### Lifecycle reviews', '', 'Check each group after verifying retention, ownership and handling. A membership change reopens its review. [All paths and owners](file-coverage.csv).', '',
        ...[...groups].map(([kind, rows]) => check(kind, lifecycle[kind].done, `${kind} · ${rows.length} paths · [${rows[0].owner}](#${section(rows[0]).toLowerCase()})`)), '',
        ...ordered.flatMap(([name, rows]) => [
            `<a id="feature-${token(name)}"></a>`, `### ${name}`, '', '[File index](#file-reviews) · ' + back, '',
            ...[...Map.groupBy(rows, row => posix.dirname(row.path))].flatMap(([folder, items]) => [
                '<details>', `<summary>${folder} · ${score(items)}</summary>`, '',
                ...items.map(f => check('file:' + f.path, records.get(f.path).done,
                    `[${posix.basename(f.path)}](${sourceLink(f.path)}) · [${f.owner}](#task-${f.owner.toLowerCase()})`)), '', '</details>', '',
            ]),
        ]),
    ];
    return { ledger, synced, lines, rows: [...records.values()] };
}

export function declarationChecks(file) {
    return file.declarations.map(d => check('type:' + file.path + ':' + d.name, d.done, d.name));
}

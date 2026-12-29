import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const output = new URL('../../docs/work-plans/character-unification-files.md', import.meta.url);
const prior = existsSync(output) ? readFileSync(output, 'utf8') : '';
const checked = new Set([...prior.matchAll(/^- \[x\] \[([^\]]+)\]/gmi)].map(match => match[1]));
const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z', '--', 'projects'], {
    cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024,
}).split('\0').filter(path => /\.(ts|html|scss|mjs|js)$/.test(path) && existsSync(root + path));
const groups = new Map();
for (const path of files) {
    const text = readFileSync(root + path, 'utf8');
    if (!/character/i.test(path) && !/character/i.test(text)) continue;
    const group = /\.(spec|test)\.|\/e2e\/|\/test\//.test(path) ? 'Verification and fixtures'
        : path.includes('/features/') ? 'Application / ' + path.split('/features/')[1].split('/').slice(0, 2).join('/')
        : path.split('/')[1];
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(path);
}
const paths = new Set([...groups.values()].flat());
const retired = [...checked].filter(path => !paths.has(path));
const lines = ['# Character unification file checklist', '',
    '[Return to the plan](character-unification.md)', '',
    'Review ' + paths.size + ' source and test files in the working tree. A checked path means its impact has been reviewed. Some matches may be unrelated, including character-count text. Follow indirect imports and inspect stored data separately.',
    '', 'Regenerate with `node tooling/planning/character-files.mjs`. Add decisions and exceptions to the plan execution log.', ''];
for (const group of [...groups.keys()].sort()) {
    lines.push('## ' + group, '');
    for (const path of groups.get(group).sort()) {
        lines.push('- [' + (checked.has(path) ? 'x' : ' ') + '] [' + path + '](../../' + path + ')');
    }
    lines.push('');
}
if (retired.length) {
    lines.push('## Previously reviewed paths outside the current inventory', '',
        ...retired.sort().map(path => '- [x] [' + path + ']'), '');
}
writeFileSync(output, lines.join('\n'));
console.log(paths.size + ' candidate files');

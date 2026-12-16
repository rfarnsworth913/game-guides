import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import ts from 'typescript';

const escape = value => String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');

/** Inventory declarations with the TypeScript parser, including local and ambient types. */
export function typeDeclarations(path, text) {
    const source = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true);
    const declarations = [];
    const exports = [];
    function visit(node, scope = []) {
        const kind = ts.isTypeAliasDeclaration(node) ? 'type' : ts.isInterfaceDeclaration(node) ? 'interface' : ts.isEnumDeclaration(node) ? 'enum' : null;
        if (kind) {
            const exported = node.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.ExportKeyword) ?? false;
            declarations.push({ name: [...scope, node.name.text].join('.'), kind, exported,
                line: source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1 });
        }
        if (ts.isExportDeclaration(node)) exports.push(node.getText(source).replace(/\s+/g, ' '));
        const nested = ts.isModuleDeclaration(node) || ts.isFunctionDeclaration(node) || ts.isClassDeclaration(node);
        ts.forEachChild(node, child => visit(child, nested && node.name ? [...scope, node.name.getText(source)] : scope));
    }
    visit(source);
    return { path, declarations, exports };
}

export function renderDataTypes(root, files, date, previous = '') {
    const checked = new Set([...previous.matchAll(/^- \[x\] \*\*\[([^\]]+)\]/gmi)].map(match => match[1]));
    const reviewedTypes = new Set();
    for (const section of previous.split('<!-- type-file:').slice(1)) {
        const path = section.slice(0, section.indexOf(' -->'));
        if (/^- \[x\] Reviewed this file\./mi.test(section)) checked.add(path);
        for (const row of section.matchAll(/^\| (?:☑|\[x\]) \| ([^|]+) \|/gmi)) reviewedTypes.add(`${path}:${row[1].trim()}`);
    }
    const sourceFiles = files.filter(file => file.kind === 'maintained' && /\.(?:ts|tsx)$/.test(file.path) && !file.symlink);
    const records = sourceFiles
        .map(file => typeDeclarations(file.path, readFileSync(`${root}/${file.path}`, 'utf8')))
        .filter(file => file.declarations.length || file.path.startsWith('projects/lib/types/'));
    const usages = declarationUsages(root, sourceFiles.map(file => file.path));
    const total = records.reduce((sum, file) => sum + file.declarations.length, 0);
    const lines = ['# Data types tracker', '', `Generated ${date} (America/New_York). **${records.length} files; ${total} declarations.**`, '',
        '- Covers type aliases, interfaces and enums in maintained TypeScript files throughout the repository, including tests and local declarations.',
        '- Includes shared type barrels even when they only re-export declarations. Imports and runtime classes are not counted as data-type declarations.',
        '- Excludes dependencies, generated output, caches, database files, assets and symbolic links using the planning file census.',
        '- Usages count symbol-resolved reference occurrences in maintained TypeScript, including tests. Declarations, imports and re-exports are excluded; references through barrels and aliases count.',
        '- Zero usages flag review candidates, not proof of safe deletion. Angular template-only enum access, external consumers, runtime reflection and generated code are outside this count.',
        '- Check the file review box after reviewing ownership, naming, validation and consumers. Change a declaration review cell from ☐ to ☑ when reviewed.',
        '- Regenerate with `npm run plans:generate`. File and declaration checkmarks survive regeneration; inspect changes even in previously checked files.',
        '- Follow the data-type phases in [Application Refactoring](01-application-refactoring.md). See [current implementation status](full-task-list.md#implementation-evidence).', '',
        '| File | Declarations |', '| --- | ---: |',
        ...records.map(file => `| [${file.path}](#${anchor(file.path)}) | ${file.declarations.length} |`), ''];
    for (const file of records) {
        lines.push(`<!-- type-file:${file.path} -->`, `<a id="${anchor(file.path)}"></a>`, `## [${file.path}](../../${file.path})`, '',
            `- [${checked.has(file.path) ? 'x' : ' '}] Reviewed this file.`, '',
            '| Review | Type | Kind | Scope | Usages | Source line |', '| --- | --- | --- | --- | ---: | ---: |',
            ...file.declarations.map(item => `| ${reviewedTypes.has(`${file.path}:${escape(item.name)}`) ? '☑' : '☐'} | ${escape(item.name)} | ${item.kind} | ${item.exported ? 'exported' : 'local / ambient'} | ${usages.get(`${file.path}:${item.line}:${item.name}`) ?? 0} | [${item.line}](../../${file.path}#L${item.line}) |`));
        if (!file.declarations.length) lines.push('| — | No direct declarations; export surface only | — | — | — | — |');
        if (file.exports.length) lines.push('', 'Re-exports:', '', ...file.exports.map(item => `- \`${escape(item)}\``));
        lines.push('');
    }
    return lines.join('\n');
}

function anchor(path) { return 'types-' + path.toLowerCase().replace(/[^a-z0-9]+/g, '-'); }

/** Resolve aliases with the compiler so identical names and import-only declarations do not inflate counts. */
export function declarationUsages(root, paths) {
    if (!paths.length) return new Map();
    const configPath = resolve(root, 'tsconfig.json');
    let options = { target: ts.ScriptTarget.Latest, module: ts.ModuleKind.Preserve, moduleResolution: ts.ModuleResolutionKind.Bundler, skipLibCheck: true };
    if (existsSync(configPath)) {
        const config = ts.readConfigFile(configPath, ts.sys.readFile);
        if (config.error) throw new Error(ts.flattenDiagnosticMessageText(config.error.messageText, '\n'));
        options = { ...options, ...ts.parseJsonConfigFileContent(config.config, ts.sys, root).options };
    }
    const program = ts.createProgram(paths.map(path => resolve(root, path)), options);
    const checker = program.getTypeChecker();
    const counts = new Map(), targets = new Map();
    const symbolOf = node => {
        let symbol = checker.getSymbolAtLocation(node);
        const visited = new Set();
        while (symbol && (symbol.flags & ts.SymbolFlags.Alias) && !visited.has(symbol)) {
            visited.add(symbol);
            symbol = checker.getAliasedSymbol(symbol);
        }
        return symbol;
    };
    const sources = paths.map(path => [path, program.getSourceFile(resolve(root, path))]).filter(([, source]) => source);
    for (const [path, source] of sources) {
        function visit(node, scope = []) {
            if (ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node) || ts.isEnumDeclaration(node)) {
                const line = source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;
                const key = `${path}:${line}:${[...scope, node.name.text].join('.')}`;
                counts.set(key, 0);
                const symbol = symbolOf(node.name);
                if (symbol) { if (!targets.has(symbol)) targets.set(symbol, []); targets.get(symbol).push(key); }
            }
            const nested = ts.isModuleDeclaration(node) || ts.isFunctionDeclaration(node) || ts.isClassDeclaration(node);
            ts.forEachChild(node, child => visit(child, nested && node.name ? [...scope, node.name.getText(source)] : scope));
        }
        visit(source);
    }
    for (const [, source] of sources) {
        function visit(node) {
            if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node) || ts.isImportEqualsDeclaration(node)) return;
            if (ts.isIdentifier(node) && !((ts.isTypeAliasDeclaration(node.parent) || ts.isInterfaceDeclaration(node.parent) || ts.isEnumDeclaration(node.parent)) && node.parent.name === node)) {
                for (const key of targets.get(symbolOf(node)) ?? []) counts.set(key, counts.get(key) + 1);
            }
            ts.forEachChild(node, visit);
        }
        visit(source);
    }
    return counts;
}

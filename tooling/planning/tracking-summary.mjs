import { declarationChecks } from './file-reviews.mjs';

function summary(label, rows) {
    const done = rows.filter(row => row.done).length;
    return `| ${label} | ${done} | ${rows.length - done} | ${rows.length} |`;
}

function typeReviews(markdown) {
    return markdown.split('<!-- type-file:').slice(1).map(section => {
        const path = section.split(' -->')[0];
        const anchor = section.match(/<a id="([^"]+)"/)[1];
        const declarations = [...section.matchAll(/^\| ([☑☐]) \| ([^|]+) \|/gm)]
            .map(([, mark, name]) => ({ done: mark === '☑', name }));
        return { path, anchor, declarations, done: /^- \[x\] Reviewed this file\./mi.test(section) };
    });
}

export function trackingSummary(tasks, state, documents, tracker, status, review, readPlan) {
    const work = tasks.map(task => ({ ...task, done: state.tasks[task.id].completed }));
    const types = typeReviews(tracker);
    const reviews = types.flatMap(file => file.declarations);
    const extra = [
        ['Character unification', 'character-unification.md'],
        ['Character file reviews', 'character-unification-files.md'],
        ['Story-first rebuild', '05-application-rebuild.md'],
    ].map(([title, path]) => ({
        title, path,
        rows: readPlan(path),
    })).filter(plan => plan.rows.length);
    const phases = Map.groupBy(work, task => task.section);
    const ready = work.filter(task => !task.done && task.after.every(id => state.tasks[id]?.completed));
    return [
        '## Contents', '', '[Active queue](#active-queue) | [Retired task history](#retired-task-history)', '',
        '[Overview](#progress-at-a-glance) · [Next tasks](#ready-to-start) · [Phases](#phase-progress) · [Main tasks](#main-checklist-in-dependency-order)',
        '', '[Files by feature](#file-reviews) · [File changes](#file-changes) · [Lifecycle](#lifecycle-reviews) · [Types](#type-reviews) · [Implementation](#implementation-evidence)', '',
        ...extra.map(plan => `- [${plan.title}](#${plan.path.slice(0,-3).toLowerCase()})`), '',
        'Check items here and write evidence between the task notes markers. Keep the hidden IDs intact. Save and run `npm run plans:generate` to refresh counts, linked plans and the Todoist batch. Other generated text is replaced.', '',
        '## Progress at a glance', '',
        'The first four rows divide the main checklist. Reviews and specialist plans overlap those tasks and have separate sign-offs. A reviewed type can still have open consumer or migration work.', '',
        '| Work | Done | Open | Total |', '| --- | ---: | ---: | ---: |',
        ...documents.map(doc => summary(`[${doc.title}](${doc.file})`, work.filter(t => t.document === doc.id))),
        summary('**Main checklist**', work),
        summary('[Type files](#type-reviews)', types),
        summary('[Declarations](#type-reviews)', reviews),
        ...extra.map(plan => summary(`[${plan.title}](#${plan.path.slice(0,-3).toLowerCase()})`, plan.rows)),
        summary('[Source and configuration files](#file-reviews)', review.rows),
        summary('[Lifecycle groups](#lifecycle-reviews)', Object.values(review.ledger.lifecycle)), '',
        '## Ready to start', '',
        ...ready.map(task => `- [${task.id}](#${task.section.toLowerCase()}) ${task.title}`),
        ...(ready.length ? [] : ['No open tasks have all dependencies satisfied.']), '',
        '## Phase progress', '',
        '| Phase | Done | Open | Total | First open task |', '| --- | ---: | ---: | ---: | --- |',
        ...[...phases].map(([id, rows]) => `${summary(`[${id}](#${id.toLowerCase()}) ${rows[0].phase}`, rows)} ${rows.find(t => !t.done)?.id ?? 'Complete'} |`), '',
        ...review.lines,
        '## Implementation evidence', '', '[Contents](#contents)', '',
        `Recorded implementation and verification · Source review ${status.reviewedAt}. These notes can predate recent changes.`, '',
        '### Delivered', '', ...status.completed.map(text => '- ' + text), '',
        '### Verification evidence', '', ...status.verification.map(text => '- ' + text), '',
        '### Follow-up work', '', ...status.remaining.map(text => '- ' + text), '',
        '## Type reviews', '',
        '[Contents](#contents) · [File checks](#file-reviews) · [Declaration checks](#declaration-checks). Follow a path for usage counts.', '',
        '| File | Review | Declarations reviewed | Outstanding declarations |', '| --- | --- | ---: | --- |',
        ...types.sort((a,b) => Number(b.done) - Number(a.done)).map(file => {
            const open = file.declarations.filter(d => !d.done);
            return `| [${file.path}](data-types-tracker.md#${file.anchor}) | ${file.done ? 'Reviewed' : 'Open'} | ${file.declarations.length - open.length} / ${file.declarations.length} | ${open.map(d => d.name).join(', ') || '—'} |`;
        }), '',
        '### Declaration checks', '',
        ...types.filter(file => file.declarations.length).flatMap(file => [
            '<details>', `<summary>${file.path}</summary>`, '', ...declarationChecks(file), '', '</details>', '',
        ]),
        ...extra.flatMap(plan => [
            `<a id="${plan.path.slice(0,-3).toLowerCase()}"></a>`,
            `## [${plan.title}](${plan.path})`, '',
            '<details>', `<summary>Show all ${plan.rows.length} checklist items</summary>`, '',
            ...plan.rows.map(row => row.text), '', '</details>', '', '[Contents](#contents)', '',
        ]),
        '## Main checklist in dependency order', '',
    ];
}

import type { ContentTarget } from '@lib/types/content-reference.type';
import type { Entry } from '@lib/types/workspace.type';
import { isStoryDivider, storyTemplateFor } from './story-guide';

export function contentTargetId(target: ContentTarget): string {
    if (!target.child) {return target.id;}
    return ['quest', target.id, target.child.id].map(part => encodeURIComponent(part).replaceAll('.', '%2E')).join(':');
}

function canonicalId(value: string): string | undefined {
    if (!value.startsWith('quest:')) {return value;}
    const parts = value.split(':');
    if (parts.length !== 3 || !parts[1] || !parts[2]) {return;}
    try {
        return parts.map(part => encodeURIComponent(decodeURIComponent(part)).replaceAll('.', '%2E')).join(':');
    } catch {
        return;
    }
}

/** Index once per game. A legacy ID cannot distinguish colliding kinds. */
export function contentResolver(entries: readonly Entry[], game: string) {
    const index = new Map<string, ContentTarget | null>();
    function register(target: ContentTarget) {
        const key = contentTargetId(target);
        index.set(key, index.has(key) ? null : target);
    }
    for (const entry of entries) {
        if (entry.game !== game || isStoryDivider(entry)) {continue;}
        const target = { game, kind: entry.kind, id: entry.id };
        register(target);
        const template = storyTemplateFor(entry);
        for (const row of template?.rows ?? []) {
            if (row.rowType === 'heading' || row.rowType === 'note') {continue;}
            register({ ...target, child: { kind: 'row', id: row.id } });
        }
        for (const group of template?.groups ?? []) {
            if (group.mainQuest) {
                register({ ...target, child: { kind: 'mainQuest', id: group.mainQuest.id } });
            }
        }
    }
    return (input: string | ContentTarget) => {
        const key = typeof input === 'string' ? canonicalId(input) : contentTargetId(input);
        if (!key) {return { status: 'invalid' } as const;}
        const target = index.get(key);
        if (target === null) {return { status: 'ambiguous' } as const;}
        if (!target || (typeof input !== 'string' && (input.game !== game || input.kind !== target.kind ||
            input.child?.kind !== target.child?.kind))) {return { status: 'missing' } as const;}
        return { status: 'resolved', target, key, original: input } as const;
    };
}

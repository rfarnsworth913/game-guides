import { storyLinks } from '@common/quests/story-links';
import { contentTargetId } from '@common/quests/content-reference';
import type { Entry } from '@lib/types/workspace.type';
import { isStoryDivider, storyTemplateFor } from '@common/quests/story-guide';
import {STORY_REQUIREMENT_TARGET_MAX_LENGTH} from '@lib/constants/story-requirements.constants';

export type RequirementLink = { id: string; name: string; detail: string; patch?: string; url: string };

/** References reuse existing records and anchors, never completion records. */
export function storyRequirementLinks(entries: Entry[], game: string): RequirementLink[] {
    const story = storyLinks(entries, game);
    const links: RequirementLink[] = [];
    for (const entry of entries.filter(item => item.game === game && !isStoryDivider(item))) {
        const base = `/games/${encodeURIComponent(game)}/`;
        const url = entry.kind === 'story' ? `${base}story?section=${encodeURIComponent(entry.storySection ?? '')}` : `${base}${entry.kind === 'achievement-category' ? 'achievements' : entry.kind}`;
        if (entry.name.trim()) {
            links.push({ id: entry.id, name: entry.name, patch: storyTemplateFor(entry)?.patchVersion, detail: entry.category || entry.kind, url: entry.kind === 'story' ? story.url(entry) : url });
        }
        const template = storyTemplateFor(entry);
        const rows = [
            ...(template?.rows ?? []).map(row=>({row,group:template?.groups?.find(group=>group.id===row.groupId),parent:false})),
            ...(template?.groups ?? []).flatMap(group=>group.mainQuest ? [{row:group.mainQuest,group,parent:true}] : []),
        ];
        for (const {row,group,parent} of rows) {
            const name = row.content.trim() || (parent ? group?.title.trim() : '');
            if (row.rowType === 'heading' || row.rowType === 'note' || !name) {continue;}
            const id = contentTargetId({ game, kind: entry.kind, id: entry.id, child: { kind: parent ? 'mainQuest' : 'row', id: row.id } });
            // Stay within the existing persisted requirement identifier limit.
            if (id.length > STORY_REQUIREMENT_TARGET_MAX_LENGTH) {continue;}
            const questType = parent && entry.category === 'main-story' ? 'Main story quest' : parent && entry.category === 'side-stories' ? 'Story quest' : '';
            links.push({ id, name, patch: row.patch || template?.patchVersion, detail: [entry.name, group?.title, questType].filter(Boolean).join(' / '), url: `${url}#story-row-${encodeURIComponent(entry.id)}-${encodeURIComponent(row.id)}` });
        }
    }
    return links.sort((a, b) => a.name.localeCompare(b.name) || a.detail.localeCompare(b.detail));
}

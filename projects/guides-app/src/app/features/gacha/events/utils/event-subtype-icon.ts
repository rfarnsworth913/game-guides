import { STORY_GROUP_ICONS } from '@lib/constants/story-group-icons.constants';

function preset(id: typeof STORY_GROUP_ICONS[number]['id']): string {
    return STORY_GROUP_ICONS.find(icon => icon.id === id)!.paths.join(' ');
}

const icons = new Map<string, string>([
    ['challenge', preset('trophy')],
    ['combat', preset('swords')],
    ['echoes of war', preset('aircraft')],
    ['narrative', preset('book')],
    ['guide', preset('lore')],
    ['daily', preset('clipboard')],
    ['weekly task', preset('calendar')],
    ['supply', preset('treasure-chest')],
    ['building', 'M3 21V7h10v14M13 11h8v10H2M6 11h1m2 0h1m-4 4h1m2 0h1m6 0h2M7 21v-3h2v3'],
    ['aic production', 'M3 21V3h4v10l7-5v5l7-5v13ZM7 17h1m3 0h1m3 0h1'],
    ['camera', 'M3 6h5l2-3h4l2 3h5v14H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'],
    ['fun & games', 'M8 6h8q4 0 5 6l1 6q-1 4-6-2H8q-5 6-6 2l1-6q1-6 5-6ZM6 11h4m-2-2v4m7-1h.1m2-2h.1'],
    ['login event', 'M14 3h7v18h-7M3 12h13m-5-5 5 5-5 5'],
    ['crafting', 'm3 19 10-10 2 2L5 21ZM8 5l3-3 10 10-3 3Z'],
    ['tcg', 'M8 4h12v17H8ZM5 18 2 4l4-1M14 9l3 3-3 3-3-3Z'],
    ['web', 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20'],
    ['permanent', 'M12 12C-1-6-1 30 12 12S25 30 12 12Z'],
    ['temporary', 'M5 3h14M5 21h14M7 3v4l10 10v4M17 3v4L7 17v4'],
    ['repeatable', 'M3 11a9 9 0 0 1 16-5l2 2m0-5v5h-5M21 13a9 9 0 0 1-16 5l-2-2m0 5v-5h5'],
    ['giveaway', 'M3 8h18v5H3ZM5 13v8h14v-8M12 21V8C0 8 8-3 12 8c4-11 12 0 0 0'],
]);

const tag = 'M3 3h9l10 10-9 9L3 12ZM8 8h.1';
export function eventSubtypeIcon(subtype: string): string {
    return icons.get(subtype.trim().toLowerCase()) ?? tag;
}

export function eventTypeIcon(type: string): string {
    if (['daily', 'weekly', 'weekly-linked', 'biweekly', 'monthly'].includes(type)) {return 'M4 5h16v16H4ZM8 2v6m8-6v6M4 11h16m-12 4h2m4 0h2';}
    if (type === 'temporary' || type === 'permanent' || type === 'web' || type === 'tcg' || type === 'crafting') {return eventSubtypeIcon(type);}
    if (type === 'combat') {return eventSubtypeIcon('combat');}
    if (type === 'shop') {return eventSubtypeIcon('supply');}
    if (type === 'battle-pass') {return eventSubtypeIcon('challenge');}
    if (type === 'end-game') {return 'm4 3 7 7-3 3-7-7Zm16 0-7 7 3 3 7-7ZM8 16l-5 5m13-5 5 5M3 16l5 5m8 0 5-5';}
    if (type === 'story') {return 'M12 5C8 2 4 3 2 4v16c4-2 7-1 10 1 3-2 6-3 10-1V4c-4-2-7-1-10 1Zm0 0v16';}
    if (type === 'banner') {return 'm12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z';}
    return 'm12 3 9 5v8l-9 5-9-5V8Zm0 0v18M3 8l9 5 9-5';
}

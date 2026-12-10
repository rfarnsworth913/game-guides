/** Stable preset keys stored in StoryGroup.icon; legacy URLs and symbols remain supported. */
export const STORY_GROUP_ICONS = [
    { id: 'trophy', label: 'Achievements', paths: ['M8 3h8v6a4 4 0 0 1-8 0ZM8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 13v6m-5 3v-3h10v3Z'] },
    { id: 'map-pin', label: 'Area Exploration', paths: ['M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z', 'M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0'] },
    { id: 'character-information', label: 'Character Information', paths: ['M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0', 'M4 22v-3a8 8 0 0 1 16 0v3Z'] },
    { id: 'clipboard', label: 'Collection Checklist', paths: ['M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3', 'M9 3h6v4H9ZM8 12h8M8 16h8'] },
    { id: 'swords', label: 'End-Game Activities', paths: ['m4 3 17 17m-1-17L3 20M3 3l1 6 5-5Zm18 0-1 6-5-5ZM2 18l4 4m12-20 4 4M2 6l4-4m12 20 4-4'] },
    { id: 'calendar', label: 'Event Schedule', paths: ['M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z', 'M7 2v6m10-6v6M3 11h18M7 15h3m4 0h3'] },
    { id: 'star', label: 'Events', paths: ['m12 2 2.7 6.9L22 12l-7.3 3.1L12 22l-2.7-6.9L2 12l7.3-3.1Z'] },
    { id: 'lore', label: 'Lore', paths: ['M6 3h14a3 3 0 0 0 0 6h-2v9a3 3 0 0 1-3 3H4a3 3 0 0 0 2-3V3Zm0 0a3 3 0 0 0-3 3v2h3m-2 13a3 3 0 0 1 0-6h11m-5-8h4m-4 4h4'] },
    { id: 'book', label: 'Main Story', paths: ['M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1Zm0 0v15'] },
    { id: 'aircraft', label: 'Missions', paths: ['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0', 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 1v4m0 14v4M1 12h4m14 0h4'] },
    { id: 'music', label: 'Music & EPs', paths: ['M9 18V5l11-2v13M9 8l11-2', 'M9 18a3 2 0 1 1-6 0 3 2 0 0 1 6 0m11-2a3 2 0 1 1-6 0 3 2 0 0 1 6 0'] },
    { id: 'flag', label: 'Objectives', paths: ['M4 22V3m0 0c6-5 10 5 16 0v12c-6 5-10-5-16 0'] },
    { id: 'document', label: 'Patch Notes', paths: ['M14 2H5v20h14V7Z', 'M14 2v5h5M8 11h8M8 15h8M8 18h5'] },
    { id: 'layers', label: 'Patch Overview', paths: ['m12 2 10 5-10 5L2 7Z', 'm2 12 10 5 10-5M2 17l10 5 10-5'] },
    { id: 'route', label: 'Quest Chain', paths: ['M6 6v12m0-6c0-6 12 0 12-6', 'M8 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0m0 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0m12-16a2 2 0 1 1-4 0 2 2 0 0 1 4 0'] },
    { id: 'side-stories', label: 'Story / Character Quests', paths: ['M5 3h14v18H5Zm4 0v8l3-2 3 2V3M9 15h6'] },
    { id: 'play', label: 'Trailers & Videos', paths: ['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0', 'm10 8 6 4-6 4Z'] },
    { id: 'treasure-chest', label: 'Treasure Chest', paths: ['M3 10V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v3M3 10h18v11H3ZM3 14h7m4 0h7M10 11h4v6h-4Z'] },
    { id: 'world-quests', label: 'World Quests', paths: ['m12 2 10 10-10 10L2 12Zm0 6 4 4-4 4-4-4Z'] },
] as const;

export const storyGroupIconPreset = (value: string) => STORY_GROUP_ICONS.find(icon => value === 'preset:' + icon.id);

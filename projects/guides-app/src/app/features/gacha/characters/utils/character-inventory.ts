import { CharacterGoalStatus, CharacterOwnershipStatus } from '../enums/characters.enum';
import type { Entry } from '@lib/types/workspace.type';
import type { CharacterRules } from '@lib/types/character-editor.type';
import type { CharacterCardViewModel } from '@guides-app/features/gacha/characters/types/character-display.type';
import { characterProfileTracks, characterTrackValue, characterTrackProgress } from '@common/characters/character-progression';
import { trackMaximum, trackMinimum, characterHeadshotUrl } from '@common/characters/character-extension';
import {hasEquipmentGoal} from '@common/characters/character-equipment';

export function characterCard(entry: Entry, rules?: CharacterRules, inventory: Entry[] = [], owned = entry.characterCollection?.owned ?? false): CharacterCardViewModel {
    const definition = entry.characterDefinition, collection = entry.characterCollection;
    // Older stored characters still need this fallback; an explicit canonical value takes precedence.
    const damageType = definition?.damageType ?? entry.characterInformation?.damageType ?? '';
    const weaponType = definition?.weaponType ?? '';
    const roles = definition?.roles ?? [];
    const level = rules ? characterProfileTracks(rules, definition).find(track => track.type === 'level' || track.storage?.field === 'level') : null;
    const maximumLevel = level ? trackMaximum(level) : rules?.levelCap;
    const currentLevel = collection ? level ? characterTrackValue(collection, level) : collection.level : globalThis.undefined;
    const targetLevel = collection?.target ? level ? characterTrackValue({ ...collection, ...collection.target, trackValues: { ...collection.trackValues, ...collection.target.trackValues } }, level) : collection.target.level : globalThis.undefined;
    const minimum = level ? trackMinimum(level) : 1;
    const target = collection?.target;
    const equipmentGoal = hasEquipmentGoal(entry,inventory);
    const unfinished = equipmentGoal || !!collection && !!target && (target.level > collection.level || (target.ascensionRank ?? 0) > (collection.ascensionRank ?? 0) ||
        Object.entries(target.skillLevels ?? {}).some(([key, value]) => value > (collection.skillLevels?.[key] ?? 1)) ||
        Object.entries(target.progression).some(([key, value]) => value > (collection.progression[key] ?? 0)) ||
        Object.entries(target.gear).some(([key, value]) => JSON.stringify(value) !== JSON.stringify(collection.gear[key] ?? [])) ||
        (!!rules && characterTrackProgress(collection, rules, definition).some(track => !track.reached)));
    let progressionPercent: number | undefined;
    if (owned && currentLevel !== globalThis.undefined && targetLevel !== globalThis.undefined && maximumLevel !== globalThis.undefined && targetLevel >= minimum && targetLevel <= maximumLevel) {
        progressionPercent = targetLevel <= minimum ? currentLevel >= targetLevel ? 100 : 0 : Math.max(0, Math.min(100, (currentLevel - minimum) / (targetLevel - minimum) * 100));
    }
    // Older story migrations sometimes placed full artwork in icon; never use it as a headshot fallback.
    const icon = entry.icon && entry.icon !== entry.characterInformation?.imageUrl && !/(?:splash|full[-_ ]?(?:art|body))/i.test(entry.icon) ? entry.icon : null;
    const image = definition?.headshot || icon;
    return { id: entry.id, name: entry.name, rarity: entry.rarity, rarityLabel: rules?.rarityLabels?.[String(entry.rarity)] ?? (entry.rarity ? `${entry.rarity} ★` : 'Rarity not set'),
        art: {
            headshot: image && characterHeadshotUrl(image) ? image : '',
            splashArt: entry.characterInformation?.imageUrl ?? '',
            banner: definition?.banner,
        },
        damageType, weaponType, roles,
        searchText: [entry.name, ...(definition?.alternateNames ?? []), damageType, weaponType, ...roles].join(' ').toLocaleLowerCase(),
        ownershipStatus: owned ? CharacterOwnershipStatus.Owned : target ? CharacterOwnershipStatus.Planned : CharacterOwnershipStatus.NotOwned,
        favorite: collection?.favorite ?? false,
        goalStatus: unfinished ? CharacterGoalStatus.InProgress : target ? CharacterGoalStatus.Completed : CharacterGoalStatus.None,
        level: currentLevel === globalThis.undefined || currentLevel < 0 ? globalThis.undefined : {
            current: currentLevel,
            target: targetLevel !== globalThis.undefined && targetLevel >= 0 ? targetLevel : globalThis.undefined,
            maximum: maximumLevel !== globalThis.undefined && maximumLevel >= 0 ? maximumLevel : globalThis.undefined,
            percentage: progressionPercent,
        },
    };
}

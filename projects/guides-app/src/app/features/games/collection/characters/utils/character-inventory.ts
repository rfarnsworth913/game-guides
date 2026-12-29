import { CharacterGoalStatus, CharacterOwnershipStatus } from '../enums/characters.enum';
import type {
    Entry,
    WorkspaceCharacterRules as CharacterRules
} from '@lib/types/workspace.type';
import type { CharacterCardViewModel } from '@guides-app/features/games/collection/characters/types/character-display.type';
import { hasCharacterGoal } from '@common/farming/farming';
import { characterHeadshotUrl } from '@common/characters/character-extension';
import {hasEquipmentGoal} from '@common/characters/character-equipment';

export function characterCard(entry: Entry, rules?: CharacterRules, inventory: Entry[] = [], owned = entry.characterCollection?.owned ?? false): CharacterCardViewModel {
    const definition = entry.characterDefinition, collection = entry.characterCollection;
    // Older stored characters still need this fallback; an explicit canonical value takes precedence.
    const damageType = definition?.damageType ?? entry.characterInformation?.damageType ?? '';
    const weaponType = definition?.weaponType ?? '';
    const roles = definition?.roles ?? [];
    const maximumLevel = rules?.levelCap;
    const currentLevel = collection?.current.level;
    const target = collection?.target;
    const targetLevel = target?.level;
    const minimum = 1;
    const unfinished = hasEquipmentGoal(entry,inventory) || hasCharacterGoal(collection,rules);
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

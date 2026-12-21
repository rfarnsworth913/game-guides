import type { Character, CharacterRules, Skill } from '@lib/types';
import type {
    WorkspaceCharacterRules,
    WorkspaceCharacterDefinition as CharacterDefinition,
    WorkspaceCharacterSkill as CharacterSkill,
    CharacterCatalogEntry
} from '@lib/types/workspace.type';

export type StoredRules = CharacterRules & {
    settings: Partial<WorkspaceCharacterRules>;
    enhancementId?: string;
    enhancementLimit?: number;
    configured: boolean;
};
// Read older catalog records until a typed skill and complete level data are available.
type StoredSkill = Skill & { passive?: boolean; maxLevel?: number };
export type StoredCharacter = Omit<Character,'skills'> & {
    skills: StoredSkill[];
    characterInformation?: CharacterCatalogEntry['characterInformation'];
    reviewRequestedAt?: string;
    details?: Partial<CharacterDefinition>;
    order: number;
    icon?: string;
};
const classification = (name: string) => ({id:name, name, icon:''});
export function enhancementTrack(tracks:WorkspaceCharacterRules['progressionTracks']) {
    return tracks.find(t=>/^(constellation|potential|enhancement|eidolon|mindscape cinema|resonance chain)$/i.test(t.label));
}
const rankKey = (index:number) => 'rank-' + index;

export function storeRules(game:string, rules: WorkspaceCharacterRules | undefined, entries: CharacterCatalogEntry[], prior?: StoredRules): StoredRules {
    const {teamSize,levelCap,ascensionRanks,rarities,roles,weaponTypes,damageTypes,equipmentSlots,progressionTracks,...settings} = rules ?? {};
    const tracks = progressionTracks ?? [];
    const enhancement = enhancementTrack(tracks) ?? tracks.find(t=>t.id===prior?.enhancementId);
    const slots = equipmentSlots ?? [];
    const categories = [...new Set(slots.flatMap(slot=>slot.category ? [slot.category] : []))];
    const names = (values:string[] | undefined, fallback:string[]) => [...new Set(values ?? fallback.filter(Boolean))];
    const damage = names(damageTypes,entries.map(x=>x.characterInformation?.damageType ?? ''));
    const stars = rarities ?? [...new Set(entries.map(x=>x.rarity).filter(x=>x>0))];
    return {
        exp:prior?.exp ?? {character:[],weapon:[]},
        ...(prior?.alias ? {alias:prior.alias}:{}),
        id:game, configured:!!rules, teamSize:teamSize ?? -1, levelCap:levelCap ?? -1,
        settings:{...settings,...(tracks.length ? {progressionTracks:tracks}: {})},
        ...(enhancement ? {alias:{...prior?.alias, enhancement:enhancement.label}, enhancementId:enhancement.id,enhancementLimit:enhancement.max}:{}),
        ascensionRanks:(ascensionRanks ?? []).map((rank,i,list)=>({
            id:prior?.ascensionRanks[i]?.id ?? rankKey(i),name:prior?.ascensionRanks[i]?.name ?? '',levelRequirement:prior?.ascensionRanks[i]?.levelRequirement ?? (i ? list[i-1].levelCap : 1),
            maxLevel:rank.levelCap,maxSkillLevel:rank.skillLevelCap
        })),
        rarities:stars.map(value=>prior?.rarities.find(r=>r.stars===value) ?? {id:String(value),stars:value,color:'',name:rules?.rarityLabels?.[String(value)] ?? ''}),
        roles:(roles ?? []).map(name=>prior?.roles.find(r=>r.id===name) ?? {id:name,name}),
        weaponTypes:(weaponTypes ?? []).map(name=>prior?.weaponTypes.find(r=>r.id===name) ?? classification(name)),
        damageTypes:damage.map(name=>prior?.damageTypes.find(r=>r.id===name) ?? classification(name)),
        skillTypes:(prior?.skillTypes ?? []).map(type=>({...type,passive:type.passive ?? false})),
        equipmentCategories:[...prior?.equipmentCategories ?? [],...categories.filter(name=>!prior?.equipmentCategories.some(r=>r.id===name)).map(classification)],
        equipmentSlots:slots.map(({id,label,limit,category,allowedTypes,...extra})=>({
            id,name:label,icon:prior?.equipmentSlots.find(s=>s.id===id)?.icon ?? '',perSlot:limit,
            allowedCategoryIds:category ? [category,...prior?.equipmentSlots.find(s=>s.id===id)?.allowedCategoryIds.slice(1).filter(c=>c!==category) ?? []] : [],
            allowedTypeIds:allowedTypes ?? [],...extra
        }))
    };
}

export function toWorkspaceRules(r:StoredRules):WorkspaceCharacterRules | undefined {
    if (!r.configured) {return globalThis.undefined;}
    return {
        ...r.settings,levelCap:r.levelCap,...(r.teamSize>0 ? {teamSize:r.teamSize}:{}),
        ...(r.ascensionRanks.length ? {ascensionRanks:r.ascensionRanks.map(a=>({id:a.id,levelCap:a.maxLevel,skillLevelCap:a.maxSkillLevel}))}:{}),
        rarities:r.rarities.map(x=>x.stars),roles:r.roles.map(x=>x.id),
        damageTypes:r.damageTypes.map(x=>x.id),weaponTypes:r.weaponTypes.map(x=>x.id),
        equipmentSlots:r.equipmentSlots.map(({id,name,icon,perSlot,allowedCategoryIds,allowedTypeIds,...extra})=>({
            id,label:name,limit:perSlot,...(allowedTypeIds?.length ? {allowedTypes:allowedTypeIds}:{}),...(allowedCategoryIds.length ? {category:allowedCategoryIds[0]}:{}),...extra
        })),
        progressionTracks:[...(r.enhancementId && !r.settings.progressionTracks?.some(t=>t.id===r.enhancementId) ? [{id:r.enhancementId,label:r.alias?.enhancement ?? '',max:r.enhancementLimit ?? 0}]:[]),...r.settings.progressionTracks ?? []]
    };
}

export function storeCharacter(x:CharacterCatalogEntry, prior?:StoredCharacter,rules?:CharacterRules):StoredCharacter {
    const info=x.characterInformation;
    // Incomplete catalog imports are intentionally omitted from the workspace definition.
    // Keep their source metadata when an unrelated edit saves the entire game.
    const partial = !x.characterDefinition && x.rarity === 0 ? prior : globalThis.undefined;
    const {weaponType,damageType,roles,skills,passiveSkills,guides,alternateNames,headshot,banner,...details}=x.characterDefinition ?? {};
    const skill=(passive:boolean)=>(value:CharacterSkill,index:number):StoredSkill=>{
        const id=value.id ?? (passive?'passive-':'skill-')+index;
        const existing=prior?.skills.find(s=>s.id===id);
        const type = rules?.skillTypes.find(t=>t.id===existing?.typeId);
        const result:StoredSkill={typeId:'',skillLevels:[],...existing,...value,id};
        if (result.maxLevel===Math.max(0,...result.skillLevels.map(step=>step.level))) {delete result.maxLevel;}
        if (type?.passive === passive) {delete result.passive;}
        else {
            const fallback=rules?.skillTypes.filter(t=>t.passive===passive);
            if (fallback?.length===1) {
                result.typeId=fallback[0].id;
                delete result.passive;
            } else {
                if (type) {result.typeId='';}
                result.passive=passive;
            }
        }
        return result;
    };
    const profile=info?.rows?.find(row=>row.content==='Character Profile')?.contentUrl;
    return {
        ...(prior?.reviewRequestedAt ? {reviewRequestedAt:prior.reviewRequestedAt}:{}),...(prior?.tagline ? {tagline:prior.tagline}:{}),id:x.id,name:x.name,order:x.order,overview:x.notes,altNames:alternateNames ?? partial?.altNames ?? [],
        version:info?.patchVersion || prior?.version || '',url:profile || prior?.url || '',
        affiliations:info?.faction ? [info.faction,...prior?.affiliations.slice(1).filter(a=>a!==info.faction) ?? []] : prior?.affiliations ?? [],
        guides:guides ?? partial?.guides ?? [],roleIds:roles ?? partial?.roleIds ?? [],rarityId:x.rarity>0 ? rules?.rarities.find(r=>r.stars===x.rarity)?.id ?? String(x.rarity) : (prior?.rarityId && !rules?.rarities.some(r=>r.id===prior.rarityId) && !Number(prior.rarityId) ? prior.rarityId : ''),
        weaponTypeId:weaponType ?? partial?.weaponTypeId ?? '',damageTypeId:damageType || info?.damageType || partial?.damageTypeId || '',
        art:{headshot:headshot || partial?.art.headshot || x.icon || '',splashArt:info?.imageUrl ?? prior?.art.splashArt ?? '',...(banner ? {banner}: partial?.art.banner ? {banner:partial.art.banner} : {})},
        ...(x.icon ? {icon:x.icon}:{}),...(info ? {characterInformation:info}:{}),...(x.characterDefinition ? {details}:partial?.details ? {details:partial.details}:{}),
        skills:partial?.skills ?? [...(skills ?? []).map(skill(false)),...(passiveSkills ?? []).map(skill(true))],
        enhancements:prior?.enhancements ?? [],ascensions:prior?.ascensions ?? []
    };
}

export function toWorkspaceCharacter(x:StoredCharacter,game:string,rules?:CharacterRules):CharacterCatalogEntry {
    const rarity = rules?.rarities.find(r=>r.id===x.rarityId)?.stars ?? (Number(x.rarityId) || 0);
    const hasDefinition = rarity > 0 && (x.details || x.skills.length || x.guides.length ||
        x.roleIds.length || x.weaponTypeId || x.damageTypeId || x.altNames?.length ||
        x.art.banner || (x.art.headshot && x.art.headshot!==x.icon));
    const passive=(s:StoredSkill)=>rules?.skillTypes.find(t=>t.id===s.typeId)?.passive ?? s.passive ?? false;
    const skill=(s:StoredSkill)=>{
        const maxLevel=s.maxLevel ?? Math.max(0,...(s.skillLevels ?? []).map(step=>step.level));
        return {id:s.id,name:s.name,description:s.description ?? '',...(maxLevel ? {maxLevel}:{})};
    };
    return {
        id:x.id,game,kind:'characters',name:x.name,notes:x.overview ?? '',order:x.order,category:'',members:[],requirements:[],day:'',
        rarity,...(x.icon ? {icon:x.icon}:{}),
        ...(x.characterInformation ? {characterInformation:x.characterInformation}:{}),
        ...(hasDefinition ? {characterDefinition:{
            ...x.details,weaponType:x.weaponTypeId,damageType:x.damageTypeId,roles:x.roleIds,guides:x.guides,
            ...(x.altNames?.length ? {alternateNames:x.altNames}:{}),
            ...(x.art.headshot && x.art.headshot!==x.icon ? {headshot:x.art.headshot}:{}),
            ...(x.art.banner ? {banner:x.art.banner}:{}),
            skills:x.skills.filter(s=>!passive(s)).map(skill),passiveSkills:x.skills.filter(passive).map(skill)
        }}:{})
    };
}

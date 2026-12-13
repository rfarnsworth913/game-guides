import type { Character, CharacterRules, Skill } from '@lib/types';
import type { CharacterRules as EditorRules, CharacterDefinition, CharacterSkill } from '@lib/types/character-editor.type';
import type { CharacterCatalogEntry } from '@lib/types/workspace.type';

export type StoredRules = CharacterRules & {
    settings: Partial<EditorRules>;
    enhancementId?: string;
    enhancementLimit?: number;
    configured: boolean;
};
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
const rankKey = (index:number) => 'rank-' + index;

export function storeRules(game:string, rules: EditorRules | undefined, entries: CharacterCatalogEntry[], prior?: StoredRules): StoredRules {
    const {teamSize,levelCap,ascensionRanks,rarities,roles,weaponTypes,damageTypes,equipmentSlots,progressionTracks,...settings} = rules ?? {};
    const [enhancement,...tracks] = progressionTracks ?? [];
    const slots = equipmentSlots ?? [];
    const categories = [...new Set(slots.flatMap(slot=>slot.category ? [slot.category] : []))];
    const names = (values:string[] | undefined, fallback:string[]) => [...new Set(values ?? fallback.filter(Boolean))];
    const damage = names(damageTypes,entries.map(x=>x.characterInformation?.damageType ?? ''));
    const stars = rarities ?? [...new Set(entries.map(x=>x.rarity).filter(x=>x>0))];
    return {
        id:game, configured:!!rules, teamSize:teamSize ?? -1, levelCap:levelCap ?? -1,
        settings:{...settings,...(tracks.length ? {progressionTracks:tracks}: {})},
        ...(enhancement ? {alias:{...prior?.alias, enhancement:enhancement.label}, enhancementId:enhancement.id,enhancementLimit:enhancement.max}:{}),
        ascensionRanks:(ascensionRanks ?? []).map((rank,i,list)=>({
            id:rankKey(i),name:prior?.ascensionRanks[i]?.name ?? '',levelRequirement:i ? list[i-1].levelCap : 1,
            maxLevel:rank.levelCap,maxSkillLevel:rank.skillLevelCap
        })),
        rarities:stars.map(value=>prior?.rarities.find(r=>r.stars===value) ?? {id:String(value),stars:value,color:'',name:rules?.rarityLabels?.[String(value)] ?? ''}),
        roles:(roles ?? []).map(name=>prior?.roles.find(r=>r.id===name) ?? {id:name,name}),
        weaponTypes:(weaponTypes ?? []).map(name=>prior?.weaponTypes.find(r=>r.id===name) ?? classification(name)),
        damageTypes:damage.map(name=>prior?.damageTypes.find(r=>r.id===name) ?? classification(name)),
        skillTypes:prior?.skillTypes ?? [],
        equipmentCategories:categories.map(name=>prior?.equipmentCategories.find(r=>r.id===name) ?? classification(name)),
        equipmentSlots:slots.map(({id,label,limit,category,...extra})=>({
            id,name:label,icon:prior?.equipmentSlots.find(s=>s.id===id)?.icon ?? '',perSlot:limit,
            allowedCategoryIds:category ? [category] : [],...extra
        }))
    };
}

export function editorRules(r:StoredRules):EditorRules | undefined {
    if (!r.configured) {return globalThis.undefined;}
    return {
        ...r.settings,levelCap:r.levelCap,...(r.teamSize>0 ? {teamSize:r.teamSize}:{}),
        ...(r.ascensionRanks.length ? {ascensionRanks:r.ascensionRanks.map(a=>({levelCap:a.maxLevel,skillLevelCap:a.maxSkillLevel}))}:{}),
        rarities:r.rarities.map(x=>x.stars),roles:r.roles.map(x=>x.id),
        damageTypes:r.damageTypes.map(x=>x.id),weaponTypes:r.weaponTypes.map(x=>x.id),
        equipmentSlots:r.equipmentSlots.map(({id,name,icon,perSlot,allowedCategoryIds,...extra})=>({
            id,label:name,limit:perSlot,...(allowedCategoryIds.length ? {category:allowedCategoryIds[0]}:{}),...extra
        })),
        progressionTracks:[...(r.enhancementId ? [{id:r.enhancementId,label:r.alias?.enhancement ?? '',max:r.enhancementLimit ?? 0}]:[]),...r.settings.progressionTracks ?? []]
    };
}

export function storeCharacter(x:CharacterCatalogEntry, prior?:StoredCharacter):StoredCharacter {
    const info=x.characterInformation;
    const {weaponType,damageType,roles,skills,passiveSkills,guides,alternateNames,headshot,banner,...details}=x.characterDefinition ?? {};
    const skill=(passive:boolean)=>(value:CharacterSkill,index:number):StoredSkill=>{
        const id=value.id ?? (passive?'passive-':'skill-')+index;
        const existing=prior?.skills.find(s=>s.id===id);
        return {typeId:'',skillLevels:[],...existing,...value,id,passive};
    };
    const profile=info?.rows?.find(row=>row.content==='Character Profile')?.contentUrl;
    return {
        ...(prior?.reviewRequestedAt ? {reviewRequestedAt:prior.reviewRequestedAt}:{}),...(prior?.tagline ? {tagline:prior.tagline}:{}),id:x.id,name:x.name,order:x.order,overview:x.notes,altNames:alternateNames ?? [],
        version:info?.patchVersion || prior?.version || '',url:profile || prior?.url || '',
        affiliations:info?.faction ? [info.faction] : prior?.affiliations ?? [],
        guides:guides ?? [],roleIds:roles ?? [],rarityId:x.rarity>0 ? String(x.rarity) : '',
        weaponTypeId:weaponType ?? '',damageTypeId:damageType || info?.damageType || '',
        art:{headshot:headshot || x.icon || '',splashArt:info?.imageUrl ?? '',...(banner ? {banner}: {})},
        ...(x.icon ? {icon:x.icon}:{}),...(info ? {characterInformation:info}:{}),...(x.characterDefinition ? {details}:{}),
        skills:[...(skills ?? []).map(skill(false)),...(passiveSkills ?? []).map(skill(true))],
        enhancements:prior?.enhancements ?? [],ascensions:prior?.ascensions ?? []
    };
}

export function editorCharacter(x:StoredCharacter,game:string):CharacterCatalogEntry {
    const skill=(s:StoredSkill)=>({id:s.id,name:s.name,description:s.description ?? '',...(s.maxLevel ? {maxLevel:s.maxLevel}:{})});
    return {
        id:x.id,game,kind:'characters',name:x.name,notes:x.overview ?? '',order:x.order,category:'',members:[],requirements:[],day:'',
        rarity:Number(x.rarityId),...(x.icon ? {icon:x.icon}:{}),
        ...(x.characterInformation ? {characterInformation:x.characterInformation}:{}),
        ...(x.details ? {characterDefinition:{
            ...x.details,weaponType:x.weaponTypeId,damageType:x.damageTypeId,roles:x.roleIds,guides:x.guides,
            ...(x.altNames?.length ? {alternateNames:x.altNames}:{}),
            ...(x.art.headshot && x.art.headshot!==x.icon ? {headshot:x.art.headshot}:{}),
            ...(x.art.banner ? {banner:x.art.banner}:{}),
            skills:x.skills.filter(s=>!s.passive).map(skill),passiveSkills:x.skills.filter(s=>s.passive).map(skill)
        }}:{})
    };
}

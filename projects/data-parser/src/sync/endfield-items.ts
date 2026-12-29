import {EntityType} from "@common/workspace/entity-id";
import {sourceId} from "@common/workspace/source-id";
import {MaterialSourceType as Source, MaterialUsage as Usage} from "@lib/enums/materials.enum";
import type {InventoryCategory, Material, MaterialSource} from "@lib/types/inventory.type";

export const endfieldItems = {
    gameId: "endfield", url: "https://endfield.wiki.gg/wiki/Item", updatePolicy: "released-patch", matchBy: "url"
} as const;
const clean = (node?: Element | null) => node?.textContent?.replace(/\s+/g," ").trim() ?? "";
const wiki = (path:string) => new URL(path,endfieldItems.url);
const palette = ["#9a9a9a","#adc847","#5ac4fa","#9451f8","#ffba03","#ff7000"];
export const rarities = palette.map((color,i)=>({id:String(i+1),name:String(i+1)+" stars",stars:i+1,color}));

export function itemDirectory(document: Document) {
    const categories = new Map<string,InventoryCategory>();
    const items = new Map<string,{material:Material; image:string; groups:string[]}>();
    const overview = Array.from(document.querySelectorAll(".mw-parser-output table:first-of-type td"),clean).filter(Boolean);
    for (const img of document.querySelectorAll<HTMLImageElement>(".ranger-list img")) {
        const link = img.closest("a");
        if (!link?.title || !link.getAttribute("href")) {throw new Error("Missing directory link");}
        const url = wiki(link.getAttribute("href")!);
        if (url.origin!==wiki("/").origin || !url.pathname.startsWith("/wiki/")) {throw new Error("Unexpected item URL");}
        const groups:string[] = [];
        let parentCategoryId:string|undefined;
        const rows:Element[] = [];
        for (let row=img.closest(".ranger-row");row;row=row.parentElement?.closest(".ranger-row") ?? null) {rows.unshift(row);}
        for (const row of rows) {
            const group = row.querySelector(":scope > .ranger-group")?.cloneNode(true) as Element|undefined;
            group?.querySelectorAll("br").forEach(br=>br.replaceWith(" "));
            const label = clean(group);
            if (!label) {throw new Error("Missing category for "+link.title);}
            groups.push(label);
            const id=sourceId(EntityType.InventoryCategory,"endfield/"+groups.join("/"));
            categories.set(id,{id,label,enabled:true,...(parentCategoryId ? {parentCategoryId}:{})});
            parentCategoryId=id;
        }
        if (!parentCategoryId) {throw new Error("Missing group for "+link.title);}
        const color=img.closest(".ranger-list > div")?.lastElementChild?.getAttribute("style")?.match(/background-color:\s*(#[0-9a-f]{6})/i)?.[1].toLowerCase();
        const image=wiki(img.getAttribute("data-src") || img.getAttribute("src") || "");
        image.pathname=image.pathname.replace(/^\/images\/thumb\/(.+)\/\d+px-.+$/, "/images/$1");
        const material:Material={id:sourceId(EntityType.Material,url.href),name:link.title,url:url.href,
            icon:"",version:"",rarityId:rarities.find(r=>r.color===color)?.id ?? "",categoryId:parentCategoryId,usages:[]};
        items.set(url.href,{material,image:image.href,groups});
    }
    if (!items.size) {throw new Error("Empty Endfield item directory");}
    const missingGroups=overview.filter(label=>![...categories.values()].some(c=>c.label===label));
    return {categories:[...categories.values()],items:[...items.values()],missingGroups};
}

function section(document:Document,heading:string) {
    const result:Element[]=[];
    const h=[...document.querySelectorAll(".mw-parser-output > h2")].find(node=>node.querySelector("[id]")?.id===heading || clean(node)===heading);
    for (let el=h?.nextElementSibling;el && el.tagName!=="H2";el=el.nextElementSibling) {result.push(el);}
    return result;
}

function sourceType(name:string) {
    if (/protocol space/i.test(name)) {return Source.Domain;}
    if (/production|factory|unit\b|^farm:|^ranch:|eco-farm|reactor crucible|mining rigs|AIC facilit(?:y|ies)/i.test(name)) {return Source.Production;}
    if (/exchange|^stock redistribution$/i.test(name)) {return Source.Exchange;}
    if (/trading|shop|acquisition center|purchas/i.test(name)) {return Source.Shop;}
    if (/gather|harvest|mining (spots|sites)|area found/i.test(name)) {return Source.Gathering;}
    if (/crafting/i.test(name)) {return Source.Crafting;}
    if (/enemy drop|drop: enemy/i.test(name)) {return Source.EnemyDrop;}
    if (/^event:/i.test(name)) {return Source.EventReward;}
    if (/boss drop/i.test(name)) {return Source.BossDrop;}
    if (/mission reward|quest reward|reward: (?:main )?mission/i.test(name)) {return Source.QuestReward;}
    return globalThis.undefined;
}

function describe(material:Material,groups:string[],fields:Record<string,string>,usage:string,acquisition:string[],issues:string[]) {
    const uses=new Set<Usage>();
    const exp=usage.match(/(?:gives?|provides?|grants?)\s+([\d,.]+)\s+(?:operator |weapon )?EXP/i);
    if (exp) {
        const levels=usage.match(/Lv\.?\s*(\d+)\s*[-–]\s*(\d+)/i);
        material.experience={amount:Number(exp[1].replace(/[.,]/g,"")),...(levels?{minimumLevel:Number(levels[1]),maximumLevel:Number(levels[2])}:{})};
    }
    if (/\bEXP\b/i.test(usage)) {
        if (/operator/i.test(usage)) {uses.add(Usage.CharacterExperience);}
        if (/weapon/i.test(usage)) {uses.add(Usage.WeaponExperience);}
        if (!material.experience) {issues.push("Verify EXP amount");}
    }
    const context=[...groups,usage].join(" ");
    if (groups.includes("Currencies")) {uses.add(Usage.Currency);}
    if (/operator promotion|promot(?:es?|ing) operators/i.test(context)) {uses.add(Usage.CharacterAscension);}
    if (/skill (?:advancement|upgrade|mastery)|upgrades operator skills/i.test(context)) {uses.add(Usage.CharacterSkill);}
    if (/raise the potential of any weapon/i.test(usage)) {uses.add(Usage.Other);}
    if (/weapon tuning|tunes weapons/i.test(context)) {uses.add(Usage.WeaponAscension);}
    if (/crafting|used to (?:craft|make|produce|cook)|processed (?:in|with) the AIC|shred it to make/i.test(usage)) {uses.add(Usage.Crafting);}
    if (/currency issued/i.test(usage)) {uses.add(Usage.Currency);}
    if (/essence skills|pre-engrave the stats of weapon essences/i.test(usage)) {uses.add(Usage.EquipmentEnhancement);}
    if (!uses.size && usage && ["Usable Items","Personal Device","Operator Gifts","Crates","Display","Display Items","Elastic Goods","Package Items"].includes(groups[0])) {
        uses.add(Usage.Other);
    }
    if (!uses.size && usage) {
        uses.add(Usage.Other);
        issues.push("Review usage outside standard progression");
    }
    material.usages=[...uses];
    const sources:MaterialSource[]=[];
    const unmapped:string[]=[];
    for (const title of new Set(acquisition)) {
            if (!title) {continue;}
            const type=groups.includes("Enemy Drop") && /^chance drop:/i.test(title) ? Source.EnemyDrop : sourceType(title);
            if (!type || title.length>160) {unmapped.push(title);continue;}
            sources.push({id:sourceId(EntityType.FarmingSource,"endfield/"+title),name:title,type});
    }
    material.sources=sources;
    const version=fields["Version"]?.match(/\b\d+\.\d+\b/)?.[0];
    if (version) {material.version=version;}
    if (!material.version) {issues.push("Missing introduction version");}
    if (!material.description) {issues.push("Missing description");}
    if (!material.usages.length) {issues.push("Review usage");}
    if (!sources.length || unmapped.length) {issues.push("Review acquisition");}
    return {material,fields,usage,acquisition,unmapped,issues};
}

type Directory = ReturnType<typeof itemDirectory>;
type Item = Directory["items"][number];
const matchKey=(url:string)=>decodeURIComponent(url).normalize("NFKC").replace(/_Seeds?$/,"_Seed");

/** Read the embedded item data even when the wiki has no individual article. */
export function collectItems(index:Directory) {
    const items=new Map(index.items.map(item=>[matchKey(item.material.url),item]));
    const evidence=new Map<string,ReturnType<typeof describe>>();
    const categories=new Map(index.categories.map(c=>[c.id,c]));
    function readGroup(document:Document,group:string) {
        for (const node of document.querySelectorAll<HTMLElement>(".mw-parser-output .item-tooltip[data-name]")) {
            const {name,tier,desc,use,obtain}=node.dataset;
            const href=node.querySelector("a[href]")?.getAttribute("href");
            const src=node.querySelector("img")?.getAttribute("src");
            if (!href || !name || !src || !tier) {throw new Error("Incomplete item tooltip in "+group);}
            const url=wiki(href);
            if (url.origin!==wiki("/").origin || !url.pathname.startsWith("/wiki/")) {throw new Error("Unexpected item link");}
            const key=matchKey(url.href);
            if (evidence.has(key) && node.closest(".ranger-navbox")) {continue;}
            let item=items.get(key);
            if (!item) {
                const heading=clean(node.closest(".ranger-row")?.firstElementChild);
                const label=heading==="Display" ? "Display Items" : heading==="Elastic Goods" ? "Package Items" : heading || group;
                const id=sourceId(EntityType.InventoryCategory,"endfield/"+label);
                categories.set(id,{id,label,enabled:true});
                const image=wiki(src);
                image.pathname=image.pathname.replace(/^\/images\/thumb\/(.+)\/\d+px-.+$/, "/images/$1");
                item={groups:[label],image:image.href,material:{id:sourceId(EntityType.Material,url.href),name,url:url.href,
                    categoryId:id,icon:"",version:"",usages:[],rarityId:tier}};
                items.set(key,item);
            }
            const issues:string[]=[];
            if (tier!==item.material.rarityId) {issues.push("Review conflicting rarity");}
            if (item.material.url!==url.href) {issues.push("Verify alternate URL "+url.href);}
            const material={...item.material,description:desc ?? "",rarityId:tier};
            evidence.set(key,describe(material,item.groups,{Type:item.groups[0],Rarity:tier},use ?? "",(obtain ?? "").split(/,\s*/g).filter(Boolean),issues));
        }
    }
    function review(item:Item) {
        return evidence.get(matchKey(item.material.url)) ?? describe(item.material,item.groups,{},"",[],["Detail required"]);
    }
    return {items,categories,readGroup,review};
}

export function itemDetails(document:Document,item:ReturnType<typeof itemDirectory>["items"][number]) {
    const material=structuredClone(item.material);
    const box=document.querySelector(".druid-container-item");
    if (!box || !clean(box.querySelector(".druid-title"))) {throw new Error("Item infobox unavailable");}
    const fields = Object.fromEntries([...box.querySelectorAll(".druid-row")].map(row=>[clean(row.querySelector(".druid-label")),clean(row.querySelector(".druid-label")?.nextElementSibling)] as const).filter(([key])=>key));
    const name=clean(box.querySelector(".druid-title"));
    const issues:string[]=[];
    if (name!==material.name) {issues.push("Confirm page title: "+name);}
    const rarity=box.className.match(/\brarity-(\d+)\b/)?.[1] ?? fields["Rarity"];
    if (rarity && material.rarityId!==rarity) {issues.push("Directory rarity differs from infobox");}
    if (rarity) {material.rarityId=rarity;}
    material.description=clean(document.querySelector(".quote.desc > :last-child"));
    const usage=section(document,"Usage").map(clean).join("\n");
    const acquisition=section(document,"Acquisition");
    const links=new Map<string,string>();
    const names=acquisition.flatMap(el=>{
        if (el.matches("table") && clean(el.querySelector("th"))==="Facility") {
            return [...el.querySelectorAll("tr > td:first-child [data-name]")].map(facility=>{
                const title="Production: "+facility.getAttribute("data-name");
                const href=facility.querySelector("a[href]")?.getAttribute("href");
                if (href && wiki(href).origin===wiki("/").origin) {links.set(title,wiki(href).href);}
                return title;
            });
        }
        const cells=[...el.querySelectorAll("li")];
        return (cells.length ? cells : [el]).map(clean);
    });
    const result=describe(material,item.groups,fields,usage,names,issues);
    for (const source of result.material.sources ?? []) {
        const url=links.get(source.name);
        if (url) {source.url=url;}
    }
    return result;
}

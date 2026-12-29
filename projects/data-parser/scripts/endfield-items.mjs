// Dry run only. No database clients, published assets or production checkpoints.
import {mkdir,readFile,writeFile,rename,access,readdir} from "node:fs/promises";
import {join,relative} from "node:path";
import {JSDOM} from "jsdom";
import {BrowserSource} from "../src/sync/browser-source.ts";
import {extractVersion} from "../src/sync/extract.ts";
import {itemDirectory,collectItems,itemDetails,endfieldItems,rarities} from "../src/sync/endfield-items.ts";
import {downloadMaterialIcon} from "../src/sync/gear-icons.ts";
import {validInventory} from "../../common/inventory/inventory-config.ts";

const replay=process.argv.includes("--replay");
const metadataOnly=process.argv.includes("--metadata-only");
const root="tmp/endfield-items";
const browser=new BrowserSource(false,45000,{navigationDelay:{min:30000,max:60000},executablePath:process.env.PARSER_BROWSER_EXECUTABLE});
const parse=html=>new JSDOM(html,{url:endfieldItems.url}).window.document;
async function save(path,data) {
    await writeFile(path+".part",JSON.stringify(data,null,2));
    await rename(path+".part",path);
}
async function exists(file) {try {await access(file);return true;} catch {return false;}}
async function run() {
    await mkdir(root,{recursive:true});
    const versionUrl=new URL("/wiki/Version",endfieldItems.url).href;
    const versionPage=replay ? JSON.parse(await readFile(join(root,"Version.json"),"utf8")) : await browser.read(versionUrl);
    const version=extractVersion(versionPage,new Date());
    if (!version.releaseDate || !version.title) {throw new Error("No confirmed patch");}
    const patch=new Date(version.releaseDate).toISOString().slice(0,10);
    const patchDir=join(root,patch);
    const dir=patchDir;
    await mkdir(dir,{recursive:true});
    const output=metadataOnly ? join(dir,"metadata") : dir;
    await mkdir(output,{recursive:true});
    const report=join(output,"review.json");
    if (!replay) {await save(join(root,"Version.json"),versionPage);}
    async function capture(url) {
        const key=new URL(url).pathname.split("/").pop();
        if (!/^[A-Za-z0-9_()-]+$/.test(key) || new URL(url).origin!==new URL(endfieldItems.url).origin) {throw new Error("Invalid capture URL");}
        const file=join(dir,key+".html");
        if (!(await exists(file))) {
            if (replay) {throw new Error("Missing "+file);}
            console.log("Reading",url);
            await browser.read(url,async (_page,html)=>{await writeFile(file+".part",html);await rename(file+".part",file);});
        }
        return parse(await readFile(file,"utf8"));
    }
    const page=await capture(endfieldItems.url);
    const index=itemDirectory(page);
    const source=collectItems(index);
    const groups=[];
    for (const a of page.querySelectorAll(".mw-parser-output table.navtable a[href^='/wiki/Item/']")) {
        const url=a.href;
        const label=a.textContent.trim();
        if (groups.some(g=>g.url===url)) {continue;}
        const doc=await capture(url);
        source.readGroup(doc,label);
        groups.push({label,url});
        doc.defaultView.close();
    }
    if (!groups.length) {throw new Error("No group pages found");}
    const reviews=[];
    for (const item of source.items.values()) {
        let review=source.review(item);
        const slug=new URL(item.material.url).pathname.split("/").pop();
        const cached=await exists(join(dir,slug+".html"));
        const needsDetail=!review.acquisition.length || review.issues.some(issue=>["Verify EXP amount","Detail required","Review conflicting rarity","Missing description"].includes(issue));
        if (cached || (!replay && needsDetail)) {
            try {
                const doc=await capture(item.material.url);
                try {
                    const detail=itemDetails(doc,item);
                    if (review.issues.includes("Review conflicting rarity")) {
                        detail.fields.directoryRarity=item.material.rarityId;
                        detail.fields.tooltipRarity=review.material.rarityId;
                    }
                    if (!detail.material.description) {detail.material.description=review.material.description;}
                    if (!detail.usage) {detail.material.usages=review.material.usages;detail.usage=review.usage;}
                    if (!detail.acquisition.length) {
                        detail.material.sources=review.material.sources;
                        detail.acquisition=review.acquisition;
                        detail.unmapped=review.unmapped;
                    }
                    review=detail;
                } finally {doc.defaultView.close();}
            } catch(error) {
                if (!/HTTP 404|Item infobox unavailable/.test(String(error))) {throw error;}
                review.issues.push(String(error));
            }
        }
        reviews.push({...review,image:item.image,groups:item.groups});
    }
    await browser.close();
    const icons=await readdir(join(root,"arknights-endfield/icons")).catch(error=>{
        if (error.code==="ENOENT") {return [];}
        throw error;
    });
    const cachedIcons=new Map(icons.filter(file=>file.endsWith(".webp")).map(file=>[file.slice(file.lastIndexOf("material-"),-5),file]));
    for (const {material} of reviews) {
        const file=cachedIcons.get(material.id);
        if (file) {material.icon="arknights-endfield/icons/"+file;}
    }
    const inventory={categories:[...source.categories.values()],families:[],rarities,materials:reviews.map(r=>r.material),recipes:[]};
    const result={source:endfieldItems,version,groups,unlinkedGroups:index.missingGroups.filter(label=>!groups.some(g=>g.label===label)),reviews};
    async function checkpoint() {
        const summary={items:reviews.length,icons:reviews.filter(r=>r.material.icon).length,
            descriptions:reviews.filter(r=>r.material.description).length,versions:reviews.filter(r=>r.material.version).length,
            sources:reviews.filter(r=>r.material.sources?.length).length,usages:reviews.filter(r=>r.material.usages.length).length,
            experience:reviews.filter(r=>r.material.experience).length,valid:validInventory(inventory)};
        await save(report,{summary,...result});
        await save(join(output,"inventory.json"),inventory);
        const lines=[
            "# Endfield item review", "",
            "Dry run for "+version.title+" ("+patch+"). No database changes.", "",
            "The release identifies this scan only. Empty introduction versions require independent confirmation.",
            "Families and recipes are outside this directory scan. Unmapped source text is preserved in review.json.", "",
            "## Coverage", "",
            ...Object.entries(summary).map(([key,value])=>"- "+key+" — "+value),
            "- Unlinked groups — "+result.unlinkedGroups.join(", "), "",
            "## Items", "",
            "| Icon | Item | Category | Stars | Usage | EXP | Sources | Review flags excluding missing versions |",
            "|---|---|---|---|---|---|---|---|",
            ...reviews.map(({material:m,issues,groups})=>[
                m.icon ? '<img width="38" src="'+relative(output,join(root,m.icon)).replaceAll("\\","/")+'">' : "Pending",
                "["+m.name+"]("+m.url+")",groups.join(" / "),m.rarityId,m.usages.join(", "),m.experience?.amount ?? "",
                m.sources?.map(s=>s.name).join(", ") ?? "",issues.filter(i=>i!=="Missing introduction version").join(", ")
            ].map(v=>String(v).replaceAll("|","&#124;")).join(" | "))
        ];
        await writeFile(join(output,"review.md"),lines.join("\n")+"\n");
        console.log(new Date().toISOString(),summary);
    }
    await checkpoint();
    if (metadataOnly) {return;}
    let downloaded=0;
    for (const row of reviews) {
        try {
            row.material.icon=await downloadMaterialIcon(row.image,row.material,root);
            if (++downloaded%25===0) {await checkpoint();}
        } catch(error) {
            row.issues.push(String(error));
            console.warn(row.material.name,String(error));
            if (/429|rate limited|fetch failed|403/.test(String(error))) {await checkpoint();throw error;}
        }
    }
    await checkpoint();
    if (!validInventory(inventory) || downloaded!==reviews.length) {process.exitCode=1;}
}
try {await run();} finally {await browser.close();}


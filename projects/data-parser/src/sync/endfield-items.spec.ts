// @vitest-environment jsdom
import {expect,it} from "vitest";
import {collectItems,itemDetails,itemDirectory} from "./endfield-items";
import {MaterialUsage} from "@lib/enums/materials.enum";

function page(html:string) {
    return new DOMParser().parseFromString('<div class="mw-parser-output">'+html+'</div>',"text/html");
}
const directory=()=>itemDirectory(page(`
<table><tr><td>Progression Materials</td><td>Mission Items</td></tr></table>
<div class="ranger-row"><div class="ranger-group">Progression<br>Materials</div>
<div class="ranger-row"><div class="ranger-group">Operator</div>
<div class="ranger-list"><div><a title="Manual" href="/wiki/Manual"><img src="/images/thumb/Manual.png/72px-Manual.png?abc"></a>
<div style="background-color: #5AC4FA;"></div></div></div></div></div>`));

it("reads nested categories, original images and omitted groups",()=>{
    const index=directory();
    expect(index.missingGroups).toEqual(["Mission Items"]);
    expect(index.categories[1].parentCategoryId).toBe(index.categories[0].id);
    expect(index.items[0].image).toBe("https://endfield.wiki.gg/images/Manual.png?abc");
    expect(index.items[0].material.rarityId).toBe("3");
    expect(()=>itemDirectory(page(""))).toThrow(/Empty/);
});

it("uses the detail EXP and limits without assigning the current patch as introduction",()=>{
    const item=directory().items[0];
    const detail=itemDetails(page(`<div class="druid-container-item rarity-3"><div class="druid-title">Manual</div></div>
        <div class="quote desc"><div>Item description</div><div>Training manual</div></div>
        <h2>Usage</h2><p>Leveling up Lv.1-60 operators. Gives 10.000 EXP</p>
        <h2>Acquisition</h2><ul><li>Protocol Space: Operator EXP</li><li>Unknown method</li></ul>
        <h2>Navigation</h2><p>Shop</p>`),item);
    expect(detail.material.experience).toEqual({amount:10000,minimumLevel:1,maximumLevel:60});
    expect(detail.material.usages).toEqual([MaterialUsage.CharacterExperience]);
    expect(detail.material.sources?.map(s=>s.type)).toEqual(["domain"]);
    expect(detail.unmapped).toEqual(["Unknown method"]);
    expect(detail.material.version).toBe("");
});

it("deduplicates repeated wiki links and preserves conflicting rarity evidence",()=>{
    const source=collectItems(directory());
    const group=page(`<div class="item-tooltip" data-tier="4" data-name="Manual" data-desc="A manual" data-use="A material that upgrades operator skills." data-obtain="Acquisition Center: AIC Trading">
        <a href="/wiki/Manual"><img src="/images/Manual.png"></a></div>`);
    source.readGroup(group,"Progression Materials");
    source.readGroup(group,"Progression Materials");
    expect(source.items.size).toBe(1);
    const result=source.review([...source.items.values()][0]);
    expect(result.issues).toContain("Review conflicting rarity");
    expect(result.material.usages).toEqual([MaterialUsage.CharacterSkill]);
    expect(result.material.description).toBe("A manual");
});

it("extracts facility links without treating recipe rates as sources",()=>{
    const detail=itemDetails(page(`<div class="druid-container-item rarity-3"><div class="druid-title">Manual</div></div>
        <h2>Acquisition</h2><table><tr><th>Facility</th><th>Cost</th></tr>
        <tr><td><div data-name="Packaging Unit"><a href="/wiki/Packaging_Unit"></a></div></td>
        <td>120/min</td></tr></table>`),directory().items[0]);
    expect(detail.material.sources).toMatchObject([{name:"Production: Packaging Unit",type:"production",
        url:"https://endfield.wiki.gg/wiki/Packaging_Unit"}]);
});

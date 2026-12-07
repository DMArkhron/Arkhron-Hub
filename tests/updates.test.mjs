import {test} from "node:test";
import assert from "node:assert/strict";
import {INTEGRATIONS} from "../scripts/registry.mjs";
import {UPDATE_CATALOG,linkedPackages,checkPackages,shouldCheck} from "../scripts/updates.mjs";
test("all registered modules have explicit update sources, deduplicated",()=>{
 const map=new Map([["arkhron-map-pins",{version:"0.2.3",active:false}]]);
 const rows=linkedPackages(INTEGRATIONS,map);
 assert.equal(rows.length,5);
 assert.ok(rows.every(r=>UPDATE_CATALOG[r.id]));
 assert.equal(rows[0].status,"pending");
 assert.equal(rows[1].status,"missing");
});
test("check installed inactive modules, report update, ignore absent",async()=>{
 const map=new Map([["arkhron-map-pins",{version:"0.2.3",active:false}],["arkhron-qol",{version:"0.1.1",active:true}]]);
 const rows=await checkPackages(linkedPackages(INTEGRATIONS,map),{fetchManifest:async url=>url.includes("Map-Pins")?{id:"arkhron-map-pins",version:"0.2.4"}:{id:"arkhron-qol",version:"0.1.1"},isNewer:(a,b)=>a>b});
 assert.deepEqual(rows.map(r=>r.status),["update","missing","current","missing","missing"]);
});
test("wrong manifest or network failure reports error",async()=>{
 const map=new Map([["arkhron-map-pins",{version:"0.2.3"}],["arkhron-qol",{version:"0.1.1"}]]);
 const rows=await checkPackages(linkedPackages(INTEGRATIONS,map),{fetchManifest:async url=>{if(url.includes("Map-Pins"))return {id:"wrong",version:"9.0.0"};throw Error("offline");},isNewer:()=>true});
 assert.deepEqual(rows.map(r=>r.status),["error","missing","error","missing","missing"]);
});
test("recheck on new hub version",()=>{
 assert.equal(shouldCheck("0.3.0","0.4.0"),true);
 assert.equal(shouldCheck("0.4.0","0.4.0"),false);
});

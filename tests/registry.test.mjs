import {test} from "node:test";
import assert from "node:assert/strict";
import {availableIntegrations,buildControl,launchIntegration,INTEGRATIONS} from "../scripts/registry.mjs";

const both=()=>new Map([
  ["arkhron-map-pins",{active:true,api:{openAtlas:()=>{}}}],
  ["arkhron-party-inspector",{active:true,api:{openBoard:()=>{},openQuick:()=>{},openSettings:()=>{}}}],
  ["arkhron-other",{active:true}]
]);
const gm={isGM:true,systemId:"dnd5e"};
test("only explicitly linked active modules appear",()=>{
  assert.deepEqual(availableIntegrations(both(),gm).map(x=>x.id),["arkhron-map-pins","arkhron-party-inspector","arkhron-party-inspector","arkhron-party-inspector"]);
});
test("party inspector remains GM-only and D&D5e-only",()=>{
  assert.deepEqual(availableIntegrations(both(),{isGM:false,systemId:"dnd5e"}).map(x=>x.id),["arkhron-map-pins"]);
  assert.deepEqual(availableIntegrations(both(),{isGM:true,systemId:"projectfu"}).map(x=>x.id),["arkhron-map-pins"]);
});
test("inactive modules are omitted; empty hub is hidden",()=>{
  const modules=both();modules.get("arkhron-map-pins").active=false;modules.get("arkhron-party-inspector").active=false;
  assert.equal(buildControl(modules,gm,()=>{},8),null);
});
test("native buttons launch the registered public API",async()=>{
  const modules=both(),calls=[];
  modules.get("arkhron-map-pins").api.openAtlas=()=>calls.push("atlas");
  modules.get("arkhron-party-inspector").api.openBoard=()=>calls.push("board");
  modules.get("arkhron-party-inspector").api.openQuick=()=>calls.push("quick");
  modules.get("arkhron-party-inspector").api.openSettings=()=>calls.push("settings");
  const group=buildControl(modules,gm,entry=>launchIntegration(entry,modules,gm),9);
  assert.equal(group.order,9);
  for(const tool of Object.values(group.tools)){assert.equal(tool.button,true);await tool.onChange();}
  assert.deepEqual(calls,["atlas","board","quick","settings"]);
});
test("API missing or authorization changed fails safely",async()=>{
  const modules=both();delete modules.get("arkhron-map-pins").api;
  assert.deepEqual(await launchIntegration(INTEGRATIONS[0],modules,gm),{ok:false,reason:"not-ready"});
  assert.deepEqual(await launchIntegration(INTEGRATIONS[1],modules,{isGM:false,systemId:"dnd5e"}),{ok:false,reason:"unavailable"});
});
test("QoL clocks are universal and available to players when active",async()=>{
  const modules=new Map([["arkhron-qol",{active:true,api:{openClocks:()=>{}}}]]);
  const context={isGM:false,systemId:"old-dragon"};
  const entries=availableIntegrations(modules,context);
  assert.equal(entries.length,1);
  assert.equal(entries[0].method,"openClocks");
  assert.deepEqual(await launchIntegration(entries[0],modules,context),{ok:true});
});

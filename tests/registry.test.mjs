import {test} from "node:test";
import assert from "node:assert/strict";
import {availableIntegrations,availableActions,buildControl,launchIntegration,INTEGRATIONS} from "../scripts/registry.mjs";
import {LANGUAGES,translate} from "../scripts/i18n.mjs";
test("toolbar labels are short in all seven languages",()=>{
 assert.deepEqual(INTEGRATIONS.map(e=>e.title),["Map Pins","Party Inspector","QoL Essentials","Survival & Rest","Bastion Manager"]);
 for(const lang of Object.keys(LANGUAGES))for(const e of INTEGRATIONS)for(const a of e.actions??[])assert.ok(!/^(Arkhron|QoL —|Party Inspector —)/.test(translate(a.title,lang)));
});
test("Bastion Manager is available to GMs and players in D&D5e only",async()=>{
 const modules=new Map([["arkhron-bastion-manager",{active:true,version:"0.1.0",api:{openBastions:()=>{}}}]]);
 for(const isGM of [false,true]){const context={isGM,systemId:"dnd5e"};const entries=availableIntegrations(modules,context);assert.equal(entries.length,1);assert.deepEqual(await launchIntegration(entries[0],modules,context),{ok:true});}
 assert.equal(availableIntegrations(modules,{isGM:true,systemId:"ose"}).length,0);
});

const both=()=>new Map([
  ["arkhron-map-pins",{active:true,api:{openAtlas:()=>{}}}],
  ["arkhron-party-inspector",{active:true,api:{openBoard:()=>{},openQuick:()=>{},openSettings:()=>{}}}],
  ["arkhron-other",{active:true}]
]);
const gm={isGM:true,systemId:"dnd5e"};
test("only explicitly linked active modules appear",()=>{
  assert.deepEqual(availableIntegrations(both(),gm).map(x=>x.id),["arkhron-map-pins","arkhron-party-inspector"]);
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
  const group=buildControl(modules,gm,async entry=>{
    if(entry.actions){for(const action of entry.actions)await launchIntegration(entry,modules,gm,action.method);}
    else await launchIntegration(entry,modules,gm);
  },9);
  assert.equal(group.order,9);
  assert.equal(Object.keys(group.tools).length,2);
  for(const tool of Object.values(group.tools)){assert.equal(tool.button,true);await tool.onChange();}
  assert.deepEqual(calls,["atlas","board","quick","settings"]);
});
test("one Party Inspector tool offers three authorized actions",async()=>{
  const entry=INTEGRATIONS.find(x=>x.id==="arkhron-party-inspector");
  assert.deepEqual(entry.actions.map(a=>a.method),["openBoard","openQuick","openSettings"]);
  assert.deepEqual(await launchIntegration(entry,both(),gm,"unknown"),{ok:false,reason:"unavailable"});
  assert.deepEqual(await launchIntegration(entry,both(),{isGM:false,systemId:"dnd5e"},"openBoard"),{ok:false,reason:"unavailable"});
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
test("new QoL tools stay in the Hub, with GM-only enhanced ping",()=>{
 const modules=new Map([["arkhron-qol",{active:true,version:"0.3.1",api:{isToolEnabled:method=>method!=="requestPause"}}]]);
 const playerEntries=availableIntegrations(modules,{isGM:false});assert.equal(playerEntries.length,1);
 assert.deepEqual(availableActions(playerEntries[0],modules,{isGM:false}).map(x=>x.method),["openClocks","togglePencil","toggleHand"]);
 const gmEntries=availableIntegrations(modules,{isGM:true});assert.equal(gmEntries.length,1);
 assert.deepEqual(availableActions(gmEntries[0],modules,{isGM:true}).map(x=>x.method),["openClocks","masterPing","togglePencil","toggleHand","openHands"]);
 assert.equal(gmEntries[0].actions.find(x=>x.method==="openHands").gmOnly,true);
});
test("Survival is available to players and GMs only in D&D5e",async()=>{
  const modules=new Map([["arkhron-survival",{active:true,api:{openRest:()=>{}}}]]);
  const ctx={isGM:false,systemId:"dnd5e"};
  const entries=availableIntegrations(modules,ctx);
  assert.equal(entries.length,1);
  assert.equal(entries[0].method,"openRest");
  assert.deepEqual(await launchIntegration(entries[0],modules,ctx),{ok:true});
  assert.equal(availableIntegrations(modules,{isGM:true,systemId:"old-dragon"}).length,0);
});

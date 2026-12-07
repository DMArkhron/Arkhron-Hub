// Only explicitly authorized integrations are listed here.
// Enabling a module alone does not enroll it in the Hub.
export const INTEGRATIONS=Object.freeze([
  Object.freeze({
    id:"arkhron-map-pins",
    name:"arkhron-hub-map-pins",
    title:"Arkhron — Map Pins",
    icon:"fa-solid fa-map-location-dot",
    method:"openAtlas",
    gmOnly:false
  }),
  Object.freeze({
    id:"arkhron-party-inspector",
    name:"arkhron-hub-party-inspector",
    title:"Party Inspector",
    icon:"fa-solid fa-people-group",
    actions:Object.freeze([
      Object.freeze({method:"openBoard",title:"Party Inspector — Grupo",icon:"fa-solid fa-people-group"}),
      Object.freeze({method:"openQuick",title:"Party Inspector — Token",icon:"fa-solid fa-address-card"}),
      Object.freeze({method:"openSettings",title:"Party Inspector — Configurar campos",icon:"fa-solid fa-sliders"})
    ]),
    gmOnly:true,
    system:"dnd5e"
  }),
  Object.freeze({
    id:"arkhron-qol",
    name:"arkhron-hub-qol-clocks",
    title:"QoL Essentials — Relógios",
    icon:"fa-solid fa-hourglass-half",
    method:"openClocks",
    gmOnly:false
  }),
  Object.freeze({id:"arkhron-qol",name:"arkhron-hub-qol-pencil",title:"QoL Essentials — Lápis temporário",icon:"fa-solid fa-pencil",method:"togglePencil",gmOnly:false,minimumVersion:"0.3.0"}),
  Object.freeze({id:"arkhron-qol",name:"arkhron-hub-qol-ping",title:"QoL Essentials — Ping do mestre",icon:"fa-solid fa-location-crosshairs",method:"masterPing",gmOnly:true,minimumVersion:"0.3.0"}),
  Object.freeze({id:"arkhron-qol",name:"arkhron-hub-qol-safety",title:"QoL Essentials — Pausa de segurança",icon:"fa-solid fa-hand",method:"requestPause",gmOnly:false,minimumVersion:"0.3.0"}),
  Object.freeze({id:"arkhron-qol",name:"arkhron-hub-qol-hand",title:"QoL Essentials — Levantar mão / fila de fala",icon:"fa-solid fa-hand-point-up",method:"toggleHand",gmOnly:false,minimumVersion:"0.3.0"}),
  Object.freeze({
    id:"arkhron-survival",
    name:"arkhron-hub-survival",
    title:"Survival & Rest — Sobrevivência",
    icon:"fa-solid fa-campground",
    method:"openRest",
    gmOnly:false,
    system:"dnd5e"
  })
]);

function meetsVersion(version,minimum){if(!minimum)return true;if(!version)return false;const a=String(version).split(".").map(Number),b=minimum.split(".").map(Number);for(let i=0;i<Math.max(a.length,b.length);i++){const diff=(a[i]||0)-(b[i]||0);if(diff)return diff>0;}return true;}
export function availableIntegrations(modules,{isGM=false,systemId=""}={}){
  return INTEGRATIONS.filter(entry=>
    modules.get(entry.id)?.active===true&&(!entry.gmOnly||isGM)&&(!entry.system||entry.system===systemId)&&meetsVersion(modules.get(entry.id)?.version,entry.minimumVersion)&&modules.get(entry.id)?.api?.isToolEnabled?.(entry.method)!==false
  );
}

export async function launchIntegration(entry,modules,context,method=entry.method){
  if(!availableIntegrations(modules,context).includes(entry))return {ok:false,reason:"unavailable"};
  if(entry.actions&&!entry.actions.some(action=>action.method===method))return {ok:false,reason:"unavailable"};
  if(!entry.actions&&method!==entry.method)return {ok:false,reason:"unavailable"};
  const api=modules.get(entry.id)?.api;
  if(typeof api?.[method]!=="function")return {ok:false,reason:"not-ready"};
  await api[method]();
  return {ok:true};
}

export function buildControl(modules,context,onLaunch,order){
  const entries=availableIntegrations(modules,context);
  if(!entries.length)return null;
  return {
    name:"arkhron-hub",
    title:"Arkhron — Hub",
    icon:"fa-solid fa-dragon",
    order,
    visible:true,
    tools:Object.fromEntries(entries.map((entry,i)=>[entry.name,{
      name:entry.name,title:entry.title,icon:entry.icon,order:i,
      button:true,visible:true,onChange:()=>onLaunch(entry)
    }]))
  };
}

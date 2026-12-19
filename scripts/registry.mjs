// Only explicitly authorized integrations are listed here.
// Enabling a module alone does not enroll it in the Hub.
export const INTEGRATIONS=Object.freeze([
  Object.freeze({
    id:"arkhron-harvest",
    name:"arkhron-hub-harvest",
    title:"Harvesting & Herbs",
    icon:"fa-solid fa-drumstick-bite",
    method:"open",
    gmOnly:true,
    system:"dnd5e",
    minimumVersion:"0.8.2"
  }),
  Object.freeze({
    id:"arkhron-map-pins",
    name:"arkhron-hub-map-pins",
    title:"Map Pins",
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
      Object.freeze({method:"openBoard",title:"Grupo",icon:"fa-solid fa-people-group"}),
      Object.freeze({method:"openQuick",title:"Token",icon:"fa-solid fa-address-card"}),
      Object.freeze({method:"openSettings",title:"Configurar campos",icon:"fa-solid fa-sliders"})
    ]),
    gmOnly:true,
    system:"dnd5e"
  }),
  Object.freeze({
    id:"arkhron-qol",
    name:"arkhron-hub-qol",
    title:"QoL Essentials",
    icon:"fa-solid fa-toolbox",
    method:"openClocks",
    actions:Object.freeze([
      Object.freeze({method:"openClocks",title:"Relógios",description:"Gerencie cronômetros, temporizadores e contadores.",icon:"fa-solid fa-hourglass-half"}),
      Object.freeze({method:"masterPing",title:"Ping do mestre",description:"Destaque um local e centralize a visão dos jogadores.",icon:"fa-solid fa-location-crosshairs",gmOnly:true,minimumVersion:"0.3.0"}),
      Object.freeze({method:"togglePencil",title:"Lápis temporário",icon:"fa-solid fa-pencil",minimumVersion:"0.3.0"}),
      Object.freeze({method:"requestPause",title:"Pausa de segurança",icon:"fa-solid fa-hand",minimumVersion:"0.3.0"}),
      Object.freeze({method:"toggleHand",title:"Levantar / baixar a mão",icon:"fa-solid fa-hand-point-up",minimumVersion:"0.3.1"}),
      Object.freeze({method:"openHands",title:"Fila de fala",icon:"fa-solid fa-list-ol",gmOnly:true,minimumVersion:"0.3.1"})
    ]),
    gmOnly:false
  }),
  Object.freeze({
    id:"arkhron-survival",
    name:"arkhron-hub-survival",
    title:"Survival & Rest",
    icon:"fa-solid fa-campground",
    method:"openRest",
    gmOnly:false,
    system:"dnd5e"
  }),
  Object.freeze({
    id:"arkhron-bastion-manager",
    name:"arkhron-hub-bastions",
    title:"Bastion Manager",
    icon:"fa-solid fa-chess-rook",
    method:"openBastions",
    gmOnly:false,
    system:"dnd5e",
    minimumVersion:"0.1.0"
  })
]);

function meetsVersion(version,minimum){if(!minimum)return true;if(!version)return false;const a=String(version).split(".").map(Number),b=minimum.split(".").map(Number);for(let i=0;i<Math.max(a.length,b.length);i++){const diff=(a[i]||0)-(b[i]||0);if(diff)return diff>0;}return true;}
export function availableActions(entry,modules,{isGM=false}={}){
 const mod=modules.get(entry.id);
 return (entry.actions??[]).filter(action=>(!action.gmOnly||isGM)&&meetsVersion(mod?.version,action.minimumVersion)&&mod?.api?.isToolEnabled?.(action.method)!==false);
}
export function availableIntegrations(modules,{isGM=false,systemId=""}={}){
  return INTEGRATIONS.filter(entry=>
    modules.get(entry.id)?.active===true&&(!entry.gmOnly||isGM)&&(!entry.playerOnly||!isGM)&&(!entry.system||entry.system===systemId)&&meetsVersion(modules.get(entry.id)?.version,entry.minimumVersion)&&modules.get(entry.id)?.api?.isToolEnabled?.(entry.method)!==false
  );
}

export async function launchIntegration(entry,modules,context,method=entry.method){
  if(!availableIntegrations(modules,context).includes(entry))return {ok:false,reason:"unavailable"};
  if(entry.actions&&!availableActions(entry,modules,context).some(action=>action.method===method))return {ok:false,reason:"unavailable"};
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
      button:true,visible:true,onChange:event=>onLaunch(entry,event)
    }]))
  };
}

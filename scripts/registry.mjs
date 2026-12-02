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
    title:"Arkhron — Party Inspector",
    icon:"fa-solid fa-people-group",
    method:"openBoard",
    gmOnly:true,
    system:"dnd5e"
  })
]);

export function availableIntegrations(modules,{isGM=false,systemId=""}={}){
  return INTEGRATIONS.filter(entry=>
    modules.get(entry.id)?.active===true&&(!entry.gmOnly||isGM)&&(!entry.system||entry.system===systemId)
  );
}

export async function launchIntegration(entry,modules,context){
  if(!availableIntegrations(modules,context).includes(entry))return {ok:false,reason:"unavailable"};
  const api=modules.get(entry.id)?.api;
  if(typeof api?.[entry.method]!=="function")return {ok:false,reason:"not-ready"};
  await api[entry.method]();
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

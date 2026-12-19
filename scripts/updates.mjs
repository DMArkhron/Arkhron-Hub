// The client-side world can inspect manifests, not install server packages.
// Keep the allowlist of update sources next to the Hub integration registry.
export const UPDATE_CATALOG=Object.freeze({
  "arkhron-harvest":Object.freeze({title:"Arkhron [D&D5e] — Harvesting & Herbs",repository:"Arkhron-DnD5e-Harvesting-and-Herbs",manifest:"https://github.com/DMArkhron/Arkhron-DnD5e-Harvesting-and-Herbs/releases/latest/download/module.json"}),
  "arkhron-map-pins":Object.freeze({title:"Arkhron — Map Pins",repository:"Arkhron-Map-Pins"}),
  "arkhron-party-inspector":Object.freeze({title:"Arkhron [D&D5e] — Party Inspector",repository:"Arkhron-DnD5e-Party-Inspector"}),
  "arkhron-qol":Object.freeze({title:"Arkhron — QoL Essentials",repository:"Arkhron-QoL-Essentials"}),
  "arkhron-survival":Object.freeze({title:"Arkhron [D&D5e] — Survival & Rest",repository:"Arkhron-DnD5e-Survival-Rest"}),
  "arkhron-bastion-manager":Object.freeze({title:"Arkhron [D&D5e] — Bastion Manager",repository:"Arkhron-Bastion-Manager"})
});
export function manifestUrl(entry){
  return entry.manifest??("https://raw.githubusercontent.com/DMArkhron/"+entry.repository+"/main/module.json");
}
export function linkedPackages(integrations,modules){
  return [...new Set(integrations.map(e=>e.id))].map(id=>{
    const record=UPDATE_CATALOG[id];
    if(!record)return {id,title:id,status:"unconfigured"};
    const local=modules.get(id);
    return {id,title:record.title,manifest:manifestUrl(record),installed:local?.version??null,active:!!local?.active,status:local?"pending":"missing"};
  });
}
export async function checkPackages(items,{fetchManifest,isNewer}){
  return Promise.all(items.map(async item=>{
    if(item.status!=="pending")return item;
    try{
      const remote=await fetchManifest(item.manifest);
      if(remote?.id!==item.id||typeof remote.version!=="string"||!/^\d+\.\d+\.\d+(?:[-+][\w.-]+)?$/.test(remote.version))throw Error("Manifest inválido");
      const current=typeof item.installed==="string"&&!!item.installed;
      if(!current)throw Error("Versão instalada indisponível");
      return {...item,latest:remote.version,status:isNewer(remote.version,item.installed)?"update":"current",compatibility:remote.compatibility??{}};
    }catch(error){return {...item,status:"error",detail:String(error.message??error)};}
  }));
}
export function shouldCheck(last,version){return last!==version;}

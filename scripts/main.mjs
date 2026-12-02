import {buildControl,launchIntegration} from "./registry.mjs";

const ID="arkhron-hub";
const context=()=>({isGM:!!game.user?.isGM,systemId:game.system?.id??""});

async function launch(entry){
  try{
    const result=await launchIntegration(entry,game.modules,context());
    if(!result.ok){
      const message=result.reason==="not-ready"
        ? `${entry.title}: API indisponível. Verifique se o módulo está atualizado e recarregue o mundo.`
        : `${entry.title}: módulo indisponível neste mundo.`;
      ui.notifications.warn(message);
    }
  }catch(error){
    console.error(ID,"Falha ao abrir integração",entry.id,error);
    ui.notifications.error(`Não foi possível abrir ${entry.title}.`);
  }
}

// Native V14 Scene Controls group: no new canvas layer or data storage.
Hooks.on("getSceneControlButtons",controls=>{
  const orders=Object.values(controls).map(c=>Number(c.order)).filter(Number.isFinite);
  const group=buildControl(game.modules,context(),launch,Math.max(-1,...orders)+1);
  if(group)controls[ID]=group;
});

import {INTEGRATIONS,buildControl,launchIntegration} from "./registry.mjs";
import {linkedPackages,checkPackages,shouldCheck} from "./updates.mjs";

const ID="arkhron-hub";
const context=()=>({isGM:!!game.user?.isGM,systemId:game.system?.id??""});
let checking=null;
const escape=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const checkKey=()=>game.user.id;
async function fetchManifest(url){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
  try{
    const response=await fetch(url,{cache:"no-store",credentials:"omit",signal:controller.signal});
    if(!response.ok)throw Error("HTTP "+response.status);
    return await response.json();
  }finally{clearTimeout(timer);}
}
const STATUS={update:"Atualização disponível",current:"Atualizado",missing:"Não instalado",error:"Não foi possível verificar",unconfigured:"Manifest não cadastrado"};
async function showReport(rows){
  const body=rows.map(r=>'<tr><td>'+escape(r.title)+'</td><td>'+escape(r.installed??"—")+'</td><td>'+escape(r.latest??"—")+'</td><td>'+escape(STATUS[r.status]??r.status)+'</td></tr>').join("");
  const count=rows.filter(r=>r.status==="update").length;
  const errors=rows.some(r=>["error","unconfigured"].includes(r.status));
  const help=count?"<p><strong>Há "+count+" atualização(ões) disponível(is).</strong> Retorne à tela de configuração do Foundry, abra Módulos Adicionais e atualize os pacotes indicados. Confira a compatibilidade apresentada pelo instalador nativo.</p>":errors?"<p>A verificação não foi concluída para todos os módulos. Tente novamente mais tarde.</p>":"<p>Nenhuma atualização disponível entre os módulos verificados.</p>";
  await foundry.applications.api.DialogV2.prompt({window:{title:"Arkhron Hub — Atualizações"},position:{width:690},content:help+'<table><thead><tr><th>Módulo</th><th>Instalado</th><th>Disponível</th><th>Status</th></tr></thead><tbody>'+body+'</tbody></table><p><small>Pacotes não instalados permanecem opcionais. A instalação é feita pela tela oficial, fora do mundo ativo.</small></p>',ok:{label:"Fechar"},rejectClose:false});
}
async function checkUpdates({manual=false}={}){
  if(!context().isGM)return;
  if(checking)return checking;
  checking=(async()=>{
    const version=game.modules.get(ID).version;
    const last=game.settings.get(ID,"lastCheckVersion");
    if(!manual&&!shouldCheck(last[checkKey()],version))return;
    const items=linkedPackages(INTEGRATIONS,game.modules);
    const rows=await checkPackages(items,{fetchManifest,isNewer:foundry.utils.isNewerVersion});
    const pending=rows.some(r=>["update","error","unconfigured"].includes(r.status));
    if(!pending){await game.settings.set(ID,"lastCheckVersion",{...last,[checkKey()]:version});}
    if(manual||pending)await showReport(rows);
    else ui.notifications.info("Arkhron Hub: módulos vinculados verificados.");
  })().catch(error=>{console.error(ID,error);ui.notifications.warn("Arkhron Hub: não foi possível verificar as atualizações.");}).finally(()=>checking=null);
  return checking;
}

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
  const order=Math.max(-1,...orders)+1;
  const gm=context().isGM;
  const group=buildControl(game.modules,context(),launch,order)??(gm?{name:ID,title:"Arkhron — Hub",icon:"fa-solid fa-dragon",order,visible:true,tools:{}}:null);
  if(group&&gm)group.tools["arkhron-hub-updates"]={name:"arkhron-hub-updates",title:"Verificar atualizações Arkhron",icon:"fa-solid fa-arrows-rotate",order:Object.keys(group.tools).length,button:true,visible:true,onChange:()=>checkUpdates({manual:true})};
  if(group)controls[ID]=group;
});
Hooks.once("init",()=>game.settings.register(ID,"lastCheckVersion",{scope:"client",config:false,type:Object,default:{}}));
Hooks.once("ready",()=>{if(context().isGM)void checkUpdates();});

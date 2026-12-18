import {INTEGRATIONS,buildControl,launchIntegration,availableActions} from "./registry.mjs";
import {flyoutPosition} from "./flyout.mjs";
import {linkedPackages,checkPackages,shouldCheck} from "./updates.mjs";

import {LANGUAGES,translate} from "./i18n.mjs";
const ID="arkhron-hub";
const tr=key=>translate(key,game.settings.get(ID,"language"));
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
  const body=rows.map(r=>'<tr><td>'+escape(r.title)+'</td><td>'+escape(r.installed??"—")+'</td><td>'+escape(r.latest??"—")+'</td><td>'+escape(tr(STATUS[r.status]??r.status))+'</td></tr>').join("");
  const count=rows.filter(r=>r.status==="update").length;
  const errors=rows.some(r=>["error","unconfigured"].includes(r.status));
  const help=count?"<p><strong>"+escape(tr("Há {count} atualização(ões) disponível(is).").replace("{count}",count))+"</strong> "+escape(tr("Retorne à tela de configuração do Foundry, abra Módulos Adicionais e atualize os pacotes indicados. Confira a compatibilidade apresentada pelo instalador nativo."))+"</p>":errors?"<p>"+escape(tr("A verificação não foi concluída para todos os módulos. Tente novamente mais tarde."))+"</p>":"<p>"+escape(tr("Nenhuma atualização disponível entre os módulos verificados."))+"</p>";
  await foundry.applications.api.DialogV2.prompt({window:{title:tr("Arkhron Hub — Atualizações")},position:{width:690},content:help+'<table><thead><tr><th>'+escape(tr("Módulo"))+'</th><th>'+escape(tr("Instalado"))+'</th><th>'+escape(tr("Disponível"))+'</th><th>'+escape(tr("Status"))+'</th></tr></thead><tbody>'+body+'</tbody></table><p><small>'+escape(tr("Pacotes não instalados permanecem opcionais. A instalação é feita pela tela oficial, fora do mundo ativo."))+'</small></p>',ok:{label:tr("Fechar")},rejectClose:false});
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
    else ui.notifications.info(tr("Arkhron Hub: módulos vinculados verificados."));
  })().catch(error=>{console.error(ID,error);ui.notifications.warn(tr("Arkhron Hub: não foi possível verificar as atualizações."));}).finally(()=>checking=null);
  return checking;
}

let flyout=null,flyoutAnchor=null,flyoutEntry=null;
function closeFlyout(){flyoutAnchor?.removeAttribute("aria-expanded");flyoutAnchor?.classList.remove("ah-submenu-open");flyout?.remove();flyout=null;flyoutAnchor=null;flyoutEntry=null;}
function toolAnchor(entry,event){
  const target=event?.target?.closest?.("button,[data-tool]");
  if(target&&target.isConnected)return target;
  const name=CSS.escape(entry.name);
  return document.querySelector('#scene-controls [data-tool="'+name+'"], #scene-controls [data-action="'+name+'"], #scene-controls [data-control="'+name+'"]');
}
function positionFlyout(){
  if(!flyout)return;
  if(!flyoutAnchor?.isConnected){closeFlyout();return;}
  const r=flyoutAnchor.getBoundingClientRect(),p=flyoutPosition(r,{width:innerWidth,height:innerHeight},flyout.children.length);
  flyout.style.left=p.x+"px";flyout.style.top=p.y+"px";flyout.style.setProperty("--ah-tool-size",p.size+"px");
}
function showFlyout(entry,event){
  if(flyoutEntry===entry){closeFlyout();return;}
  closeFlyout();
  const anchor=toolAnchor(entry,event);if(!anchor)return;
  const actions=availableActions(entry,game.modules,context());if(!actions.length)return;
  flyout=document.createElement("nav");flyout.className="ah-tool-flyout";flyout.setAttribute("aria-label",tr(entry.title));
  flyoutEntry=entry;flyoutAnchor=anchor;anchor.setAttribute("aria-expanded","true");anchor.classList.add("ah-submenu-open");
  for(const action of actions){
    const button=document.createElement("button");button.type="button";button.className="ah-flyout-button";button.title=tr(action.title);button.dataset.tooltip=tr(action.title);button.dataset.tooltipDirection="RIGHT";button.setAttribute("aria-label",tr(action.title));
    const icon=document.createElement("i");icon.className=action.icon;icon.setAttribute("aria-hidden","true");button.append(icon);
    button.addEventListener("click",e=>{e.stopPropagation();closeFlyout();void launch(entry,action.method);});
    flyout.append(button);
  }
  document.body.append(flyout);positionFlyout();
}
async function launch(entry,chosen){
  try{
    const method=typeof chosen==="string"?chosen:entry.method;
    if(entry.actions&&typeof chosen!=="string"){showFlyout(entry,chosen);return;}
    closeFlyout();
    const result=await launchIntegration(entry,game.modules,context(),method);
    if(!result.ok){
      const message=result.reason==="not-ready"
        ? tr(entry.title)+": "+tr("API indisponível. Verifique se o módulo está atualizado e recarregue o mundo.")
        : tr(entry.title)+": "+tr("módulo indisponível neste mundo.");
      ui.notifications.warn(message);
    }
  }catch(error){
    console.error(ID,"Falha ao abrir integração",entry.id,error);
    ui.notifications.error(tr("Não foi possível abrir {title}.").replace("{title}",tr(entry.title)));
  }
}

// Native V14 Scene Controls group: no new canvas layer or data storage.
Hooks.on("getSceneControlButtons",controls=>{
  const orders=Object.values(controls).map(c=>Number(c.order)).filter(Number.isFinite);
  const order=Math.max(-1,...orders)+1;
  const gm=context().isGM;
  const group=buildControl(game.modules,context(),launch,order)??(gm?{name:ID,title:"Arkhron — Hub",icon:"fa-solid fa-dragon",order,visible:true,tools:{}}:null);
  if(group&&gm)group.tools["arkhron-hub-updates"]={name:"arkhron-hub-updates",title:tr("Verificar atualizações"),icon:"fa-solid fa-arrows-rotate",order:Object.keys(group.tools).length,button:true,visible:true,onChange:()=>checkUpdates({manual:true})};
  if(group){
    const menu="arkhron-hub-menu";
    group.tools[menu]={name:menu,title:"Arkhron - Hub",icon:"fa-solid fa-dragon",order:-1,visible:true};
    group.activeTool=menu;
    for(const tool of Object.values(group.tools))tool.title=tr(tool.title);controls[ID]=group;}
});
Hooks.once("init",()=>{game.settings.register(ID,"language",{name:"Arkhron Hub — Language / Idioma / Язык",hint:"Português (Brasil) • English • Español • Русский • Deutsch • Français • Italiano",scope:"client",config:true,type:String,choices:LANGUAGES,default:"en",requiresReload:true});game.settings.register(ID,"lastCheckVersion",{scope:"client",config:false,type:Object,default:{}});});
Hooks.once("ready",()=>{
 document.addEventListener("pointerdown",e=>{if(flyout&&!flyout.contains(e.target)&&!flyoutAnchor?.contains(e.target))closeFlyout();},true);
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&flyout)closeFlyout();},true);
 window.addEventListener("resize",positionFlyout);
 Hooks.on("canvasTearDown",closeFlyout);
 Hooks.on("renderSceneControls",()=>{if(!flyout)return;if(!flyoutAnchor?.isConnected){const next=toolAnchor(flyoutEntry);if(!next){closeFlyout();return;}flyoutAnchor=next;next.setAttribute("aria-expanded","true");next.classList.add("ah-submenu-open");}positionFlyout();});
 if(context().isGM)void checkUpdates();
});

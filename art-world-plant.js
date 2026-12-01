/* Shared illustrated theme and interaction controller. No lesson data is changed here. */
(()=> {
const themes={
foundations:{name:"了解 CLAASP",label:"THE FIRST LIGHT",caption:"循着一束光，读懂框架的起点。",ink:"#354f65",accent:"#a4743c",wash:"#f5f0df",soft:"#d5e2e7",motif:"rays"},
building:{name:"建模与执行",label:"THE WEAVER'S ATELIER",caption:"把每一条连接，织成可验证的结构。",ink:"#534d42",accent:"#a75f43",wash:"#f6efe3",soft:"#ddd9c4",motif:"weave"},
analysis:{name:"经典分析与统计",label:"THE PRISM GARDEN",caption:"沿着传播的轨迹，辨认结构与证据。",ink:"#414c70",accent:"#8d6787",wash:"#f0eef6",soft:"#d8d8eb",motif:"prism"},
neural:{name:"神经密码分析",label:"THE LIVING CANOPY",caption:"从样本与关联，走向可以检验的判断。",ink:"#365d50",accent:"#678b5e",wash:"#eff4e9",soft:"#d1e4d2",motif:"canopy"},
implementation:{name:"能力核查与开发",label:"THE MAKER'S OBSERVATORY",caption:"检查每一道接缝，明确能力的边界。",ink:"#41576c",accent:"#a57952",wash:"#eef1ee",soft:"#d0dbe0",motif:"rings"},
research:{name:"科研与案例",label:"BEYOND THE HORIZON",caption:"带着问题出发，用实验判断前路。",ink:"#63475c",accent:"#a2616d",wash:"#f5ecea",soft:"#e5d3db",motif:"paths"},
index:{name:"知识地图与索引",label:"THE CELESTIAL ATLAS",caption:"在知识的星图中，找到下一段旅程。",ink:"#384969",accent:"#9b824c",wash:"#f1f0e8",soft:"#d5dfeb",motif:"stars"}
};
window.CLAASP_ART_THEMES=themes;
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
const stage=document.createElement("div");stage.id="art-world";stage.setAttribute("aria-hidden","true");
stage.innerHTML='<div class="world-image world-a"></div><div class="world-image world-b"></div><div class="world-veil"></div><svg class="world-lines" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice"><g class="world-orbit" transform="translate(1130 350)"><circle r="245"/><circle r="225"/><ellipse rx="150" ry="245" transform="rotate(32)"/><path d="M0-268V268M-268 0H268"/><g class="orbit-petals"><path d="M0-225Q-90-120 0 0Q90-120 0-225ZM225 0Q120-90 0 0Q120 90 225 0ZM0 225Q90 120 0 0Q-90 120 0 225ZM-225 0Q-120 90 0 0Q-120-90-225 0Z"/></g></g><g class="world-vines"><path class="vine-trace" d="M-20 1000C150 870 25 725 110 590S240 380 100 170S130 20 270-60M1460 1040C1270 860 1430 720 1320 610S1190 420 1400 260"/><path d="M20 890Q180 850 105 690Q-10 770 20 890ZM100 610Q240 550 167 450Q60 500 100 610ZM85 330Q-30 230 70 150Q160 220 85 330ZM1350 830Q1200 790 1285 675Q1380 740 1350 830ZM1335 590Q1460 510 1380 410Q1280 500 1335 590Z"/></g><g class="world-rays"><path d="M1130 350L0 0M1130 350L40 350M1130 350L200 1000M1130 350L740 1000M1130 350L1440 900"/></g></svg><div class="world-transition"></div>';
document.body.prepend(stage);
const painted=window.createSceneStory?.(stage,reduced);
const botanical=window.createBotanicalScenes?.(stage,reduced);
const owner=id=>botanical?.scenes[id]?botanical:painted;
const story={scenes:{...painted?.scenes,...botanical?.scenes},preload:id=>owner(id).preload(id),show:id=>{painted?.hide();botanical?.hide();owner(id).show(id);},hide:()=>{painted?.hide();botanical?.hide();},cancel:()=>{painted?.cancel();botanical?.cancel();},gust:()=>painted?.gust()};
const a=stage.querySelector(".world-a"),b=stage.querySelector(".world-b");
let current="",view="",route="",front=a,back=b,pulseTimer,hoverTimer,sceneVersion=0;
const imageCache=new Map();
function prepare(id){if(!imageCache.has(id))imageCache.set(id,new Promise(resolve=>{const image=new Image();image.onload=()=>resolve(true);image.onerror=()=>resolve(false);image.src=sceneUrl(id);}));return imageCache.get(id);}
function sceneUrl(id){return "./world-"+id+".png";}
function animate(el,keyframes,options){if(!reduced.matches)return el.animate(keyframes,options);}

let displayed="",directorHome=false,transitionController,selection=0;
function runTimeline(duration,paint,signal){
 return new Promise(resolve=>{
  let handle=0,last=-1000,done=false;const begin=performance.now();
  const finish=ok=>{if(done)return;done=true;cancelAnimationFrame(handle);signal.removeEventListener("abort",abort);resolve(ok);};
  const abort=()=>finish(false);signal.addEventListener("abort",abort,{once:true});
  if(signal.aborted)return finish(false);
  if(reduced.matches||document.body.classList.contains("art-quiet")){paint(1,begin);return finish(true);}
  paint(0,begin);
  const tick=now=>{if(signal.aborted)return finish(false);const p=document.hidden||reduced.matches||document.body.classList.contains("art-quiet")?1:Math.min(1,(now-begin)/duration);
   if(now-last>=32||p===1){last=now;paint(p,now);}if(p===1)finish(true);else handle=requestAnimationFrame(tick);
  };handle=requestAnimationFrame(tick);
 });
}
function still(id){story?.hide();a.hidden=false;b.hidden=true;a.style.backgroundImage='url("'+sceneUrl(id)+'")';a.style.opacity="1";a.style.transform="none";a.style.zIndex="1";a.style.transition="none";}
const sceneRegistry=Object.fromEntries(Object.keys(themes).map(id=>[id,{
 preload:async()=>{if(window.CLAASP_PLANT_UNFOLD?.ready[id]&&!await window.CLAASP_PLANT_UNFOLD.ready[id])return false;if(id==="neural"){const values=await Promise.all([prepare(id),story.preload(id)]);return values.every(Boolean);}const loaded=await prepare(id);return loaded&&(!story?.scenes[id]||await story.preload(id));},
 show:()=>{if(story?.scenes[id])story.show(id);else still(id);},
 hide:()=>{if(story?.scenes[id])story.hide();else a.hidden=true;},
 enter:(signal,run=runTimeline)=>story?.scenes[id]?story.scenes[id].enter(signal,run):runTimeline(850,p=>{a.style.opacity=String(p);a.style.transform="translateY("+(12*(1-p))+"px) scale("+(1.015-.015*p)+")";},signal),
 exit:(signal,run=runTimeline)=>story?.scenes[id]?story.scenes[id].exit(signal,run):runTimeline(650,p=>{a.style.opacity=String(1-p);a.style.transform="translateY("+(-8*p)+"px) scale("+(1+.008*p)+")";},signal)
}]));
async function directScene(id,nextView){
 const selectedAt=performance.now(),deadline=selectedAt+2700;
 const request=++selection;transitionController?.abort();story?.cancel();
 const controller=new AbortController();transitionController=controller;const signal=controller.signal;
 if(!await sceneRegistry[id].preload()||request!==selection)return;
 if(nextView!=="home"){
  story?.hide();still(id);displayed=id;directorHome=false;stage.dataset.scenePhase="settled";stage.dataset.sceneCurrent=id;return;
 }
 const previous=displayed,hasExit=directorHome&&previous&&previous!==id;
 if(hasExit){
  stage.dataset.scenePhase="exit";stage.dataset.sceneCurrent=previous;
  if(!await sceneRegistry[previous].exit(signal,(duration,paint,signal)=>runTimeline(Math.min(duration,180),paint,signal))||request!==selection)return;
  sceneRegistry[previous].hide();
 }
 if(request!==selection)return;
 sceneRegistry[id].show();displayed=id;directorHome=true;stage.dataset.sceneCurrent=id;
 if(previous&&previous!==id){
  stage.dataset.scenePhase="enter";
  if(!await sceneRegistry[id].enter(signal,(duration,paint,signal)=>runTimeline(Math.max(0,Math.min(duration,deadline-performance.now())),paint,signal))||request!==selection)return;
 }
 stage.dataset.scenePhase="settled";stage.dataset.selectionToSettledMs=(performance.now()-selectedAt).toFixed(1);
}
window.CLAASP_SCENE_DIRECTOR={scenes:sceneRegistry};
// Prepare the tree before selection; the public selection measurement still includes any outstanding readiness.
void sceneRegistry.neural.preload();
// Warm all remaining original artworks while the visitor reads; actual click timing remains measured.
setTimeout(()=>{for(const id of Object.keys(sceneRegistry)){if(id!=="neural")void sceneRegistry[id].preload();}},500);

function set(id,nextView="home"){
 if(!themes[id])id="index";const theme=themes[id],changed=current!==id,nextRoute=location.hash.split("/").slice(0,3).join("/"),routeChanged=view!==nextView||route!==nextRoute;
 route=nextRoute;

 document.body.dataset.artTheme=id;document.body.dataset.artView=nextView;document.body.dataset.artMotif=theme.motif;
 for(const [key,value] of Object.entries({ink:theme.ink,accent:theme.accent,wash:theme.wash,soft:theme.soft}))document.documentElement.style.setProperty("--art-"+key,value);
 if(changed||view!==nextView){current=id;void directScene(id,nextView);}
 if(routeChanged&&nextView!=="home")animate(stage.querySelector(".world-orbit"),[{opacity:.8,transform:"translate(730px,350px) scale(.4)"},{opacity:.35,transform:"translate(1130px,350px) scale(1)"}],{duration:550,easing:"cubic-bezier(.2,.8,.2,1)"});
 if(routeChanged){const main=document.querySelector("#main");main.getAnimations().forEach(x=>x.cancel());animate(main,[{opacity:.3,transform:"translateY(9px)"},{opacity:1,transform:"translateY(0)"}],{duration:340,easing:"cubic-bezier(.2,.8,.2,1)"});}
 view=nextView;
 document.querySelectorAll("[data-art-title]").forEach(e=>e.textContent=theme.name);
 document.querySelectorAll("[data-art-label]").forEach(e=>e.textContent=theme.label);
 document.querySelectorAll("[data-art-caption]").forEach(e=>e.textContent=theme.caption);
 document.querySelectorAll("[data-art-start]").forEach(e=>{const chapter=window.CLAASP_DATA.chapters.find(c=>c.group===id);e.href="#/chapter/"+chapter.id;});
}
function pulse(kind="bloom"){
 clearTimeout(pulseTimer);stage.dataset.response="";void stage.offsetWidth;stage.dataset.response=kind;
 pulseTimer=setTimeout(()=>delete stage.dataset.response,700);
}
document.addEventListener("pointerover",event=>{
 const control=event.target.closest("button,a,summary,select");if(!control||control.contains(event.relatedTarget))return;
 if(control.dataset.directoryFilter){void prepare(control.dataset.directoryFilter);void story?.preload(control.dataset.directoryFilter);if(control.dataset.directoryFilter==="foundations")story?.gust();}
 clearTimeout(hoverTimer);stage.dataset.hover="true";
});
document.addEventListener("pointerout",event=>{if(event.target.closest("button,a,summary,select"))hoverTimer=setTimeout(()=>delete stage.dataset.hover,80);});
document.addEventListener("focusin",e=>{if(e.target.dataset.directoryFilter==="foundations")story?.gust();if(e.target.matches("button,a,summary,select,input"))stage.dataset.hover="true";});
document.addEventListener("focusout",()=>delete stage.dataset.hover);
document.addEventListener("click",event=>{
 if(event.target.closest("[data-term]"))pulse("bloom");
 else if(event.target.closest("[data-directory-filter]"))pulse("weave");
 else if(event.target.closest("a,button,summary"))pulse("orbit");
});
document.addEventListener("change",event=>{if(event.target.closest(".toy-exercise,.spectrum-demo,select"))pulse("weave");});
const quiet=document.createElement("button");quiet.className="quiet-art-button";quiet.type="button";quiet.setAttribute("aria-pressed","false");quiet.textContent="收敛背景";
quiet.addEventListener("click",()=>{const active=document.body.classList.toggle("art-quiet");quiet.setAttribute("aria-pressed",String(active));quiet.textContent=active?"恢复画境":"收敛背景";});
document.querySelector(".toplinks").prepend(quiet);
window.CLAASP_ART={set,pulse,themes};
})();

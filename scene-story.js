/* Two painted scenes, composited as scenery, figures, cloth and botanical layers.
 * Independent enter and exit lifecycles, composed by the scene director. */
(()=>{
const NS="http://www.w3.org/2000/svg",DURATION=5600;
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const span=(t,start,end)=>ease((t-start)/(end-start));
window.createSceneStory=function(stage,reduced){
 const root=document.createElementNS(NS,"svg");
 root.setAttribute("viewBox","0 0 1536 1024");root.setAttribute("preserveAspectRatio","xMidYMid slice");
 root.classList.add("scene-story");root.setAttribute("aria-hidden","true");root.style.display="none";
 stage.insertBefore(root,stage.querySelector(".world-veil"));
 const shapes=[
 {id:"northwest",d:"M-40-40H385V230Q260 275 180 405H-40Z",x:0,y:0,rot:-24,fall:300},
 {id:"west",d:"M-30 300Q95 280 125 420Q75 490 150 620Q150 730 40 795H-30Z",x:0,y:760,rot:28,fall:360},
 {id:"southwest",d:"M-30 670Q120 650 230 775Q355 760 500 1000L505 1060H-30Z",x:0,y:1024,rot:-32,fall:260},
 {id:"south",d:"M480 1060Q570 905 700 825Q770 760 880 770Q950 870 1020 1060Z",x:800,y:1024,rot:22,fall:320},
 {id:"southeast",d:"M1050 1060Q1110 880 1260 880Q1300 775 1450 800Q1505 640 1570 600V1060Z",x:1536,y:1024,rot:30,fall:270},
 {id:"east",d:"M1570 420Q1470 400 1410 500Q1435 585 1500 605Q1460 680 1380 720Q1430 840 1570 835Z",x:1536,y:760,rot:-27,fall:340},
 {id:"northeast",d:"M1000-40Q1035 85 1200 110Q1370 70 1450 180L1570 235V-40Z",x:1536,y:0,rot:23,fall:270}
 ];
 const weaver="M1232 338Q1280 320 1314 348L1335 410L1360 363L1360 326L1393 293L1406 306L1389 346L1385 395L1382 500L1370 640L1361 823L1310 925L1160 975L1030 960L870 965L730 930L850 880L995 834L1020 798L1002 744Q1000 700 1055 670L1135 620L1158 605L1135 528L1113 504L1113 478L1141 471L1188 493L1210 444L1221 399Z";
 const scholar="M1243 333Q1280 316 1312 340L1325 393L1358 374L1376 342L1385 315L1410 300L1424 308L1407 329L1406 371L1386 414L1372 500L1373 675L1364 804L1307 856L1230 928L1116 980L830 980L836 905L923 868L930 778Q955 714 1050 694L1125 625L1135 570L1090 342L1140 300L1195 350L1185 450L1168 588L1160 508L1143 488L1150 471L1175 470L1208 447L1233 411Z";
 const ribbon="M1287 456Q1250 538 1170 610Q1115 650 1055 690Q1015 740 1025 783L991 822Q1002 750 1040 706Q1095 650 1160 605Q1236 536 1276 453Z";
 let defs='<defs><filter id="story-soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.2"/></filter>';
 const mask=(id,d,extra="")=>'<mask id="'+id+'" maskUnits="userSpaceOnUse" x="-80" y="-80" width="1696" height="1184"><path d="'+d+'" fill="white"/>'+extra+'</mask>';
 defs+=mask("story-weaver",weaver)+mask("story-scholar",scholar);
 defs+=mask("story-ribbon",ribbon);
 defs+=mask("story-loom","M1170 30H1575V850H1350L1350 555L1130 555V260Z",'<path d="'+weaver+'" fill="black"/>');
 defs+=mask("story-sun","M1165 84Q1390-35 1570 98V475Q1460 550 1310 456Q1170 370 1165 84Z",'<path d="'+scholar+'" fill="black"/>');
 for(const s of shapes)defs+=mask("story-flora-"+s.id,s.d);
 defs+='<radialGradient id="story-light"><stop stop-color="#fff7ca" stop-opacity=".85"/><stop offset=".4" stop-color="#ffde91" stop-opacity=".25"/><stop offset="1" stop-color="#fff6d5" stop-opacity="0"/></radialGradient></defs>';
 const image=(id,kind,maskId="")=>'<image class="'+kind+'" href="./'+id+'.png" width="1536" height="1024"'+(maskId?' mask="url(#'+maskId+')"':'')+'/>';
 const flowerGroups=(id,prefix)=>shapes.map(s=>'<g data-flower="'+prefix+'" data-flower-id="'+s.id+'">'+image("story-"+id+"-foreground","painted-flower","story-flora-"+s.id)+'</g>').join("");
 const branchPaths=["M-15 1060C15 830 140 730 75 480S-15 160 235-20","M-15 0Q100 90 300 105","M1536 1050Q1390 930 1430 715T1536 425","M640 1040Q720 845 940 815","M1560 0Q1330 35 1110 20"];
 root.innerHTML=defs+'<rect width="1536" height="1024" fill="#f9ecd4"/>'+image("story-building-plate","story-old-city")+image("story-foundations-plate","story-new-city")+
 '<g class="story-old-loom">'+image("story-building-foreground","painted-loom","story-loom")+'</g>'+
 '<g class="story-threads" fill="none" stroke="#bf8d3e" stroke-width="1.6">'+Array.from({length:4},(_,i)=>'<path data-thread="'+i+'"/>').join("")+'</g>'+
 '<g class="story-old-person">'+image("story-building-foreground","painted-person","story-weaver")+'</g>'+
 '<g class="story-cloth">'+image("story-building-foreground","painted-cloth","story-ribbon")+'</g>'+
 '<g class="story-old-flowers">'+flowerGroups("building","old")+'</g>'+
 '<g class="story-new-branches" fill="none" stroke="#a38450" stroke-width="2.5" stroke-linecap="round">'+branchPaths.map(d=>'<path d="'+d+'" pathLength="1" stroke-dasharray="1"/>').join("")+'</g>'+
 '<g class="story-new-flowers">'+flowerGroups("foundations","new")+'</g>'+
 '<g class="story-sun"><circle cx="1400" cy="305" r="420" fill="url(#story-light)"/>'+image("story-sun","painted-sun")+'</g>'+
 '<g class="story-new-person">'+image("story-foundations-foreground","painted-person","story-scholar")+'</g>'+
 '<g class="story-petals">'+Array.from({length:30},(_,i)=>'<g data-petal="'+i+'"><path d="M0 0C-20-8-19-27-6-29C5-31 14-16 0 0Z" fill="'+(i%3===0?'#c78b5e':'#f5d6b6')+'" stroke="#bb8659" stroke-width=".65"/><path d="M0 0Q-10-14-6-25" fill="none" stroke="#b88d68" stroke-width=".45"/></g>').join("")+'</g>';
 const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
 const oldCity=$(".story-old-city"),newCity=$(".story-new-city"),oldPerson=$(".story-old-person"),newPerson=$(".story-new-person"),loom=$(".story-old-loom"),cloth=$(".story-cloth"),sun=$(".story-sun"),threadGroup=$(".story-threads"),threads=all("[data-thread]"),oldFlowers=all('[data-flower="old"]'),newFlowers=all('[data-flower="new"]'),branches=all(".story-new-branches path"),petals=all("[data-petal]");
 const plantGrowth={building:window.createPlantGrowth(root,'building',oldFlowers),foundations:window.createPlantGrowth(root,'foundations',newFlowers)};
 // Building is deliberately one intact original painting: no wheel cutouts or rig.
 const buildingStill=document.createElementNS(NS,'image');buildingStill.classList.add('story-building-still');buildingStill.setAttribute('href','./world-building.png');buildingStill.setAttribute('width','1536');buildingStill.setAttribute('height','1024');root.append(buildingStill);
 const foundation=window.createFoundationsPainting(root,scholar);
 let lastFrame=-1000;
 let active=false,shown="",requested="",epoch=0,raf=0,start=0,playing=false,gustAt=-1e6,assetsReady=false,loading;
 const opacity=(el,n)=>el.setAttribute("opacity",clamp(n).toFixed(3));
 function preload(){
  if(!loading)loading=Promise.all(["world-foundations","foundations-growth-timing","world-building","story-building-plate","story-foundations-plate","story-building-foreground","story-foundations-foreground","story-sun","growth-building","growth-foundations"].map(name=>new Promise(resolve=>{const im=new Image();im.onload=()=>resolve(true);im.onerror=()=>resolve(false);im.src="./"+name+".png";}))).then(results=>assetsReady=results.every(Boolean));
  return loading;
 }
 function transforms(el,x,y,angle,sx,sy=sx,dx=0,dy=0){el.setAttribute("transform","translate("+(x+dx).toFixed(2)+" "+(y+dy).toFixed(2)+") rotate("+angle.toFixed(2)+") scale("+sx.toFixed(3)+" "+sy.toFixed(3)+") translate("+(-x)+" "+(-y)+")");}
 function wind(now,amplitude){
  const phase=now/1100;
  threads.forEach((el,i)=>{const q=Math.sin(phase+i*.65)*amplitude;
   el.setAttribute("d","M1130 489C"+(1040+q)+" "+(690-q*2)+" "+(750-q)+" "+(1030+q)+" "+(430+i*13)+" "+(895+i*15)+"S"+(160+q)+" "+(920-q)+" -40 "+(850+i*12));});
  cloth.setAttribute("transform","translate("+(-amplitude*.18*Math.sin(phase)).toFixed(2)+" "+(amplitude*.12*Math.sin(phase+1)).toFixed(2)+")");
 }
 function flowers(t){
  oldFlowers.forEach((el,i)=>{
   const s=shapes[i],dry=span(t,150+i*55,900+i*55),fall=span(t,700+i*75,2050+i*65);
   opacity(el,1-span(t,900+i*55,1970+i*55));
   transforms(el,s.x,s.y,s.rot*(dry*.35+fall),1-dry*.09,1-dry*.22,fall*(i%2?80:-65),fall*s.fall);
   
  });
  newFlowers.forEach((el,i)=>{
   const s=shapes[i],growth=span(t,1780+i*75,3400+i*95);
   opacity(el,span(t,1780+i*75,2250+i*95));
   transforms(el,s.x,s.y,-s.rot*.3*(1-growth),.1+.9*growth,.08+.92*growth);
  });
  branches.forEach((el,i)=>{const growth=span(t,1350+i*70,2850+i*80);el.style.strokeDashoffset=1-growth;opacity(el,growth*(1-span(t,3450,4200)));});
 }
 function petalWind(t,isHover=false,mode="exit"){
  petals.forEach((el,i)=>{
   const delay=isHover?i*50:380+i*78,duration=isHover?1700:3200;
   const p=(t-delay)/duration;
   if(p<0||p>1||(isHover&&i>7)){opacity(el,0);return;}
   const falling=!isHover&&mode==="exit"&&i<8;
   const anchors=[[120,150],[260,90],[70,550],[180,850],[1380,80],[1500,530],[1420,825],[810,835]];
   const x=falling?anchors[i][0]+Math.sin(p*5+i)*90+p*160:-100+p*1890+(i%4)*20;
   const y=falling?anchors[i][1]+p*p*650:100+(i%6)*145+Math.sin(p*6+i)*70+(mode==="enter"?-p*100:p*p*140);
   el.dataset.motion=falling?"fall":mode==="enter"?"rise":"drift";
   el.querySelector("path").setAttribute("fill",mode==="enter"?"#f9e5d0":i%3===0?"#c78b5e":"#f5d6b6");
   const envelope=Math.sin(Math.PI*p);
   opacity(el,envelope*(isHover?.48:.85));
   el.setAttribute("transform","translate("+x.toFixed(1)+" "+y.toFixed(1)+") rotate("+(p*380+i*47).toFixed(1)+") scale("+((.45+(i%5)*.13)*(isHover?.7:1)).toFixed(2)+")");
  });
 }
 function frame(t,now){
  root.dataset.progress=(t/DURATION).toFixed(3);
  root.dataset.phase=t<1650?"withering":t<3000?"spring-wind":t<4250?"sunrise":t<DURATION?"arrival":"settled";
  const city=span(t,1000,3350);
  opacity(oldCity,1-city);
  opacity(newCity,city);newCity.setAttribute("transform","translate(0 "+(12*(1-city)).toFixed(2)+")");
  const leave=1-span(t,650,2350);
  opacity(oldPerson,leave);opacity(cloth,0);opacity(loom,1-span(t,500,2050));
  opacity(threadGroup,1-span(t,1250,2600));wind(now,8+38*Math.sin(Math.PI*clamp(t/2600)));
  flowers(t);petalWind(t);
  const sunrise=span(t,2150,3850);opacity(sun,sunrise);transforms(sun,1410,305,0,.86+.14*sunrise);
  const arrival=span(t,3150,4900);opacity(newPerson,arrival);newPerson.setAttribute("transform","translate(0 "+(24*(1-arrival)).toFixed(2)+")");
 }
 function rest(id,now=0){
  for(const child of root.children)if(child.tagName.toLowerCase()!=='defs')child.style.display=child===(id==='building'?buildingStill:foundation.group)?'':'none';
  if(id==='building'){Object.values(plantGrowth).forEach(g=>g.clear());root.dataset.scene=id;root.dataset.phase='settled';root.dataset.progress='1';return;}
  if(id==='foundations'){Object.values(plantGrowth).forEach(g=>g.clear());foundation.paint(1);root.dataset.scene=id;root.dataset.phase='settled';root.dataset.progress='1';return;}
  Object.entries(plantGrowth).forEach(([key,g])=>key===id?g.settle():g.clear());
  if(id==="foundations")frame(DURATION,now);
  else{
   frame(0,now);root.dataset.phase="settled";root.dataset.progress="0";
   oldFlowers.forEach(el=>el.style.filter="none");
  }
  root.dataset.scene=id;
 }

 // Each painted scene owns its lifecycle; it never receives a destination scene.
 function cancel(){cancelAnimationFrame(raf);raf=0;playing=false;stage.removeAttribute("data-story-playing");stage.removeAttribute("data-story-phase");resetFlowerStates();}
 function hide(){cancel();active=false;root.style.display="none";stage.removeAttribute("data-story-active");}
 function resetFlowerStates(){Object.values(plantGrowth).forEach(g=>g.clear());[...oldFlowers,...newFlowers].forEach(el=>{el.dataset.flowerState="live";el.style.filter="none";});}
 function enterFlowers(flora,p,id){flora.forEach(el=>{el.dataset.flowerState="entering";el.style.filter="none";});plantGrowth[id].paint(p);}
 function exitFlowers(flora,p){flora.forEach((el,i)=>{const s=shapes[i],q=span(p,i*.035,.7+i*.035);el.dataset.flowerState="leaving";el.style.removeProperty("filter");opacity(el,1-span(p,.18+i*.03,.72+i*.03));transforms(el,s.x,s.y,s.rot*q,1-q*.15,1-q*.4,q*(i%2?80:-65),q*s.fall);});}
 function show(id){cancel();active=true;shown=id;requested=id;root.style.display="";stage.dataset.storyActive="true";rest(id);root.dataset.phase="settled";wake();}
 // The building scene stays static, including on hover.
 function wake(){}
 function drawLifecycle(id,phase,p,now){
  if(id==='foundations'){if(phase==='enter')foundation.paint(reduced.matches?1:p);else foundation.exit(p);root.dataset.scene=id;root.dataset.phase=phase;root.dataset.progress=p.toFixed(4);return;}
  rest(id,id==="building"?0:now);root.dataset.phase=phase;root.dataset.scene=id;root.dataset.progress=p.toFixed(3);
  if(id==="building")return;
  const entry=phase==="enter",city=id==="building"?oldCity:newCity,person=id==="building"?oldPerson:newPerson,flora=id==="building"?oldFlowers:newFlowers;
  opacity(city,entry?span(p,0,.62):1-span(p,.35,1));
  opacity(person,entry?span(p,.6,.98):1-span(p,.12,.7));
  if(id==="building"){
   opacity(loom,entry?span(p,.35,.8):1-span(p,.1,.75));
   opacity(threadGroup,entry?span(p,.15,.65):1-span(p,.35,.95));wind(now,entry?12*(1-p):8+28*Math.sin(Math.PI*p));
  }else{
   const light=entry?span(p,.36,.73):1-span(p,.2,.8);opacity(sun,light);transforms(sun,1410,305,0,.86+.14*light);
  }
  if(entry)enterFlowers(flora,p,id);else{plantGrowth[id].clear();exitFlowers(flora,p);}
  branches.forEach(el=>opacity(el,0));
  petalWind(p*(entry?5000:3900),false,entry?"enter":"exit");
 }
 function lifecycle(id,phase,signal,run){
  if(id==='building'){if(signal.aborted)return Promise.resolve(false);show('building');return Promise.resolve(true);}
  cancel();active=true;shown=id;root.style.display="";stage.dataset.storyActive="true";stage.dataset.storyPlaying="true";stage.dataset.storyPhase=phase;playing=true;
  const duration=window.CLAASP_FOUNDATIONS[phase==="exit"?"exit":"entry"],startedAt=performance.now();
  return run(duration,(p,now)=>drawLifecycle(id,phase,p,now),signal).then(ok=>{
   if(!ok)return false;
   cancel();if(phase==="enter"){rest(id);root.dataset.phase="settled";root.dataset.foundationPlaybackMs=(performance.now()-startedAt).toFixed(1);wake();}return true;
  });
 }
 function gust(){}
 document.addEventListener("visibilitychange",()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else wake();});
 return {preload,show,hide,cancel,gust,previewFoundation:p=>{show('foundations');foundation.paint(reduced.matches?1:p);root.dataset.phase=p===1?'settled':'enter';root.dataset.progress=p.toFixed(4);},scenes:{
  building:{enter:(signal,run)=>lifecycle("building","enter",signal,run),exit:(signal,run)=>lifecycle("building","exit",signal,run)},
  foundations:{enter:(signal,run)=>lifecycle("foundations","enter",signal,run),exit:(signal,run)=>lifecycle("foundations","exit",signal,run)}
 }};
};
})();

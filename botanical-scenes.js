/* Each additional world owns three painted layers and independent enter/exit hooks. */
(()=>{
const NS="http://www.w3.org/2000/svg",clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x);},span=(p,a,b)=>ease((p-a)/(b-a));
const configs={
 analysis:{stem:"#77718d",petal:"#c6b6d7",entry:3100,exit:2200},
 neural:{stem:"#72845b",petal:"#e7edce",entry:3500,exit:2300,canopy:true},
 implementation:{stem:"#8b8761",petal:"#d5bfc9",entry:3200,exit:2200},
 research:{stem:"#a17267",petal:"#eec8b8",entry:3200,exit:2200},
 index:{stem:"#7a8c98",petal:"#ece7cb",entry:3300,exit:2200}
};
// Curved botanical partitions meet through sparse stems, not across flower heads.
// The outer canvas edges stay pinned to their own corner during growth.
const regular=[
 {id:"northwest",d:"M0 0H600V600H300Q130 540 80 520L0 535Z",x:0,y:0,angle:-20,path:"M0 0Q70 220 15 510"},
 {id:"southwest",d:"M0 535L80 520Q130 540 300 600H600V1024H0Z",x:0,y:1024,angle:-26,path:"M0 1024Q100 800 25 550"},
 {id:"northeast",d:"M600 0H1536V520Q1435 480 1360 510L1100 530H600Z",x:1536,y:0,angle:20,path:"M1536 0Q1400 200 1515 490"},
 {id:"south",d:"M600 530H1100V1024H600Z",x:900,y:1024,angle:15,path:"M900 1024Q800 860 900 720"},
 {id:"southeast",d:"M1100 530L1360 510Q1435 480 1536 520V1024H1100Z",x:1536,y:1024,angle:26,path:"M1536 1024Q1390 880 1510 550"}
];
const canopy=[...regular.slice(0,2),{id:"tree",d:"M600 0H1536V1024H600Z",x:1536,y:1024,angle:0,path:"M1536 1024C1400 760 1570 420 1410 160Q1100 40 740 220",tree:true}];
// Hand-registered calyx positions on the existing paintings. Blossoms are children
// of their branch, so growing a branch cannot leave its flowers floating behind.
// These are local cutouts, never a reveal mask over the complete foreground.
const blossoms={
 analysis:[
  [0,91,150,"M0 83Q25 61 56 76Q48 24 109 22Q155 13 175 76Q180 108 164 126Q202 142 211 183Q220 223 193 221Q171 203 158 170Q138 137 104 149Q76 181 24 163Q-7 143 0 83Z"],
  [2,99,707,"M0 646Q27 623 54 641Q48 594 104 588Q149 584 174 633Q182 658 170 672Q216 687 219 723Q216 769 192 752Q168 736 150 709Q112 688 80 728Q42 747 8 720Z"],
  [2,251,900,"M144 850Q174 830 191 841Q190 793 243 787Q292 788 316 827Q322 853 300 870Q339 891 339 943Q334 975 310 961Q278 948 276 916Q261 887 237 902Q207 926 163 915Z"],
  [3,1383,85,"M1255 0H1438Q1469 38 1424 67Q1450 95 1418 120Q1381 119 1366 85Q1338 104 1294 90Q1256 72 1255 0Z"],
  [6,1418,934,"M1307 862Q1330 838 1360 850Q1349 810 1393 805Q1452 799 1472 851Q1480 873 1457 889Q1498 908 1500 953Q1491 992 1468 974Q1440 956 1442 930Q1410 906 1389 942Q1356 968 1327 946Z"]
 ],
 neural:[
  [2,78,861,"M4 811Q17 784 53 805Q44 762 72 763Q113 773 121 810Q155 790 164 816Q156 845 115 856Q139 879 131 908Q108 921 92 880Q69 888 44 932Q27 937 36 896Q10 885 8 861Z"],
  [3,1300,925,"M1214 899Q1230 865 1262 890Q1252 850 1282 850Q1322 852 1330 894Q1374 862 1385 887Q1380 922 1334 935Q1354 956 1343 984Q1318 992 1301 949Q1274 967 1241 980Q1218 971 1248 942Q1216 939 1214 899Z"],
  [3,1470,726,"M1413 701Q1434 679 1461 694Q1456 666 1477 669Q1505 672 1509 699Q1535 677 1536 702V743Q1507 744 1494 730Q1494 758 1477 765Q1462 757 1467 735Q1440 747 1419 733Z"],
  [1,80,579,"M58 558Q64 534 82 536Q100 543 99 570Q115 588 100 601Q77 610 62 591Z"],
  [1,158,514,"M137 498Q145 478 158 483Q175 484 176 506Q189 518 175 528Q152 539 139 523Z"]
 ],
 implementation:[
  [0,112,142,"M56 72L70 34L85 43L100 9L115 28L131 8L143 33L164 11L165 40L190 30L187 58L208 58L203 84L215 94L196 112L177 120Q166 159 117 166Q79 159 78 124Z"],
  [0,39,152,"M9 111L16 94L27 100L34 86L44 102L57 99L58 119L68 128Q62 151 45 165Q20 161 14 139Z"],
  [2,93,783,"M36 718L45 689L60 697L70 674L87 690L100 665L115 683L130 670L138 692L157 683L163 702L179 708L172 736Q143 740 136 776Q108 807 73 791Q53 773 56 749Z"],
  [2,154,847,"M121 819L135 799L145 810L160 796L164 811L178 812L183 828Q178 848 157 859Q132 858 124 840Z"],
  [2,214,973,"M188 956L206 949L219 933L233 947L252 952L249 970L234 982Q213 995 195 979Z"]
 ],
 research:[
  [2,156,856,"M76 820Q77 795 115 801Q119 769 147 775Q167 769 183 797Q217 785 232 808Q241 833 212 851Q229 877 206 891Q181 901 164 878Q138 905 115 883Q87 888 91 861Q66 848 76 820Z"],
  [6,1450,901,"M1385 875Q1390 850 1417 857Q1422 833 1448 841Q1469 829 1484 852Q1510 839 1521 866Q1525 888 1496 902Q1507 927 1483 940Q1458 943 1448 924Q1420 945 1404 927Q1382 929 1393 904Q1373 892 1385 875Z"],
  [6,1350,855,"M1293 837Q1295 816 1324 822Q1326 796 1346 800Q1369 791 1380 814Q1405 808 1411 829Q1416 850 1389 858Q1398 877 1376 888Q1352 884 1347 865Q1323 883 1307 867Z"],
  [1,85,510,"M30 475Q50 445 84 452Q107 440 135 458Q158 461 182 485L186 526Q158 529 142 510Q105 500 81 519Q55 502 30 493Z"],
  [1,167,615,"M111 580Q128 559 158 567Q183 560 201 584Q230 593 246 622L240 644Q210 638 197 617Q162 606 130 609Z"]
 ],
 index:[
  [0,110,94,"M24 20Q24-2 53 0H143Q147 25 144 43Q179 38 194 60Q220 55 229 85Q215 109 174 105Q219 114 230 146Q240 180 214 184Q195 150 159 137Q127 154 91 150Q72 133 78 109Q45 132 27 105Q12 81 49 62Q19 50 24 20Z"],
  [2,178,864,"M104 826Q114 796 146 809Q156 785 179 788Q196 779 209 811Q238 800 262 825Q290 838 280 869Q264 880 236 860Q260 899 239 917Q219 922 201 881Q172 905 151 890Q130 888 133 863Q100 854 104 826Z"],
  [2,68,675,"M0 616Q22 590 43 601Q56 576 84 584Q119 578 119 604Q103 623 98 640Q138 634 155 657Q183 681 173 706Q153 725 135 693Q105 669 87 693Q57 721 27 704Q1 702 0 681Z"],
  [6,1434,904,"M1369 851Q1378 817 1412 815Q1448 793 1480 815Q1519 823 1531 857Q1536 890 1508 915Q1486 943 1449 938Q1409 939 1389 914Q1358 890 1369 851Z"],
  [6,1354,931,"M1305 908Q1323 875 1350 880Q1384 875 1397 902Q1408 932 1381 950Q1352 973 1326 954Q1303 941 1305 908Z"]
 ]
};
function rootedTransform(el,x,y,angle,scaleX,scaleY=scaleX,dx=0,dy=0){
 el.setAttribute("transform","translate("+(x+dx).toFixed(2)+" "+(y+dy).toFixed(2)+") rotate("+angle.toFixed(2)+") scale("+scaleX.toFixed(3)+" "+scaleY.toFixed(3)+") translate("+(-x)+" "+(-y)+")");
}
window.createBotanicalScenes=function(stage,reduced){
 const worlds=new Map(),pending=new Map();let active=null;
 const opacity=(el,p)=>el.setAttribute("opacity",clamp(p).toFixed(3));
 function make(id){
  if(worlds.has(id))return worlds.get(id);
  if(id==="neural"){const w=window.createLivingTreeWorld(stage);worlds.set(id,w);return w;}
  if(id==="analysis"){const w=window.createAnalysisWorld(stage);worlds.set(id,w);return w;}
  if(id==="implementation"){const w=window.createImplementationWorld(stage);worlds.set(id,w);return w;}
  if(id==="research"){const w=window.createResearchWorld(stage);worlds.set(id,w);return w;}
  if(id==="index"){const w=window.createIndexWorld(stage);worlds.set(id,w);return w;}
  const cfg=configs[id],regions=cfg.canopy?canopy:regular;
  const root=document.createElementNS(NS,"svg");root.setAttribute("viewBox","0 0 1536 1024");root.setAttribute("preserveAspectRatio","xMidYMid slice");root.setAttribute("aria-hidden","true");root.classList.add("scene-story","botanical-scene");root.dataset.scene=id;root.style.display="none";
  const image=role=>'<image href="./story-'+id+'-'+role+'.webp" width="1536" height="1024"/>';
  root.innerHTML='<defs>'+regions.map(r=>'<clipPath id="botanical-'+id+'-'+r.id+'"><path d="'+r.d+'"/></clipPath>').join("")+'</defs><rect width="1536" height="1024" fill="#f6eedf"/><g class="botanical-scenery">'+image("plate")+'</g><g class="botanical-stems" fill="none" stroke="'+cfg.stem+'" stroke-width="1.7" stroke-linecap="round">'+regions.map(r=>'<path d="'+r.path+'" pathLength="1" stroke-dasharray="1"/>').join("")+'</g><g class="botanical-flora">'+regions.map(r=>'<g data-flower="'+id+'" data-flower-id="'+r.id+'"><g clip-path="url(#botanical-'+id+'-'+r.id+')">'+image("flora")+'</g></g>').join("")+'</g><g class="botanical-subject">'+image("subject")+'</g><g class="botanical-petals">'+Array.from({length:18},(_,i)=>'<g data-petal="'+i+'"><path d="M0 0C-12-7-15-22-5-24C6-26 12-12 0 0Z" fill="'+cfg.petal+'" stroke="'+cfg.stem+'" stroke-width=".5"/></g>').join("")+'</g>';
  
  const definitions=root.querySelector("defs"),buds=blossoms[id].map(b=>[b[1]<600?(b[2]<535?0:1):(cfg.canopy?2:b[2]<510?2:b[1]<1100?3:4),...b.slice(1)]);
  const woodyMask=document.createElementNS(NS,"mask");woodyMask.id="botanical-wood-"+id;woodyMask.setAttribute("maskUnits","userSpaceOnUse");woodyMask.setAttribute("x","0");woodyMask.setAttribute("y","0");woodyMask.setAttribute("width","1536");woodyMask.setAttribute("height","1024");
  woodyMask.innerHTML='<rect width="1536" height="1024" fill="white"/>'+buds.map(b=>'<path d="'+b[3]+'" fill="black"/>').join("");definitions.append(woodyMask);
  buds.forEach((b,i)=>{const clip=document.createElementNS(NS,"clipPath");clip.id="botanical-bud-"+id+"-"+i;clip.innerHTML='<path d="'+b[3]+'"/>';definitions.append(clip);});
  root.querySelectorAll("[data-flower]").forEach((branch,i)=>{
   const wood=branch.firstElementChild;wood.classList.add("botanical-wood");wood.setAttribute("mask","url(#botanical-wood-"+id+")");
   buds.forEach((b,j)=>{if(b[0]!==i)return;const bud=document.createElementNS(NS,"g");bud.dataset.bloom=j;bud.dataset.calyx=b[1]+","+b[2];bud.innerHTML='<g clip-path="url(#botanical-bud-'+id+'-'+j+')">'+image("flora")+'</g>';branch.append(bud);});
  });
  stage.insertBefore(root,stage.querySelector(".world-veil"));
  const world={id,cfg,regions,root,buds,blooms:[...root.querySelectorAll("[data-bloom]")],city:root.querySelector(".botanical-scenery"),subject:root.querySelector(".botanical-subject"),flora:[...root.querySelectorAll("[data-flower]")],stems:[...root.querySelectorAll(".botanical-stems path")],petals:[...root.querySelectorAll("[data-petal]")]};world.growth=window.createPlantGrowth(root,id,world.flora);worlds.set(id,world);return world;
 }
 function preload(id){
  if(id==="neural"||id==="analysis"||id==="implementation"||id==="research"||id==="index")return make(id).ready;
  const sources=id==="neural"?["plate","subject"].map(role=>"./story-neural-"+role+".webp"):["./growth-"+id+".png",...["plate","flora","subject"].map(role=>"./story-"+id+"-"+role+".webp")];
  if(!pending.has(id))pending.set(id,Promise.all(sources.map(src=>new Promise(resolve=>{const im=new Image();im.onload=()=>resolve(true);im.onerror=()=>resolve(false);im.src=src;}))).then(values=>values.every(Boolean)));
  return pending.get(id);
 }
 function reset(w){
  if(w.settle){w.settle();return;}
  w.growth.settle();
  w.root.dataset.phase="settled";w.root.dataset.progress="1";opacity(w.city,1);opacity(w.subject,1);w.subject.removeAttribute("transform");
  w.flora.forEach(el=>{el.dataset.flowerState="live";el.style.filter="none";opacity(el,1);el.removeAttribute("transform");});
  w.blooms.forEach(el=>{opacity(el,1);el.removeAttribute("transform");el.dataset.bloomState="open";});
  w.stems.forEach(el=>opacity(el,0));w.petals.forEach(el=>opacity(el,0));
 }
 function cancel(){if(active)active.flora.forEach(el=>{el.dataset.flowerState="live";el.style.filter="none";});}
 function hide(){cancel();for(const w of worlds.values())w.root.style.display="none";if(active){stage.removeAttribute("data-story-active");stage.removeAttribute("data-story-phase");stage.removeAttribute("data-story-playing");}active=null;}
 function show(id){hide();const w=make(id);active=w;w.root.style.display="";stage.dataset.storyActive="true";reset(w);}
 function paint(w,phase,p){
  if(w.paint){w.paint(phase,p);return;}
  const entry=phase==="enter";w.root.dataset.phase=phase;w.root.dataset.progress=p.toFixed(3);
  if(!entry)w.growth.clear();
  opacity(w.city,entry?span(p,0,.55):1-span(p,.3,1));
  opacity(w.subject,entry?span(p,.58,.98):1-span(p,.08,.65));w.subject.setAttribute("transform","translate(0 "+(entry?18*(1-span(p,.58,.98)):-8*span(p,.08,.65)).toFixed(2)+")");
  w.flora.forEach((el,i)=>{
   // Entry uses rooted travel-time geometry below; these transforms are exit only.
   const r=w.regions[i],delay=i*.035,q=span(p,delay,.7+delay);
   el.dataset.flowerState=entry?"entering":"leaving";el.style.filter=entry?"none":"saturate(.3) sepia(.25)";
   opacity(el,entry?q:1-span(p,.18+i*.03,.72+i*.03));
   if(!entry)rootedTransform(el,r.x,r.y,r.angle*q,1-.15*q,1-.4*q,(i%2?80:-65)*q,230*q);
   opacity(w.stems[i],0);
  });
  w.blooms.forEach(el=>{
   el.dataset.bloomState=entry?"growing":"leaving";
   opacity(el,1);el.removeAttribute('transform');
  });
  if(entry)w.growth.paint(p);
  w.petals.forEach((el,i)=>{
   const t=(p*1.35-i*.035)/.85;if(t<0||t>1){opacity(el,0);return;}
   el.dataset.motion=entry?"rise":"fall";const r=w.regions[i%w.regions.length],x=entry?-80+t*1800:r.x+Math.sin(t*5+i)*70+t*100,y=entry?150+(i%5)*155-t*100+Math.sin(t*6+i)*45:Math.min(r.y,700)+t*t*490;
   opacity(el,Math.sin(t*Math.PI)*.62);el.setAttribute("transform","translate("+x.toFixed(1)+" "+y.toFixed(1)+") rotate("+(t*260+i*37).toFixed(1)+") scale(.65)");
  });
 }
 function lifecycle(id,phase,signal,run){
  const w=make(id);if(active!==w)show(id);
  stage.dataset.storyPhase=phase;stage.dataset.storyPlaying="true";
  return run(w.cfg[phase==="enter"?"entry":"exit"],p=>paint(w,phase,p),signal).then(ok=>{
   if(!ok)return false;stage.removeAttribute("data-story-phase");stage.removeAttribute("data-story-playing");if(phase==="enter")reset(w);return true;
  });
 }
 function previewAnalysis(p){show("analysis");const w=make("analysis");w.paint("enter",reduced.matches?1:p);if(reduced.matches||p===1)w.settle();}
 function previewImplementation(p){show("implementation");const w=make("implementation");w.paint("enter",reduced.matches?1:p);if(reduced.matches||p===1)w.settle();}
 function previewResearch(p){show("research");const w=make("research");w.paint("enter",reduced.matches?1:p);if(reduced.matches||p===1)w.settle();}
 function previewIndex(p){show("index");const w=make("index");w.paint("enter",reduced.matches?1:p);if(reduced.matches||p===1)w.settle();}
 const scenes=Object.fromEntries(Object.keys(configs).map(id=>[id,{enter:(signal,run)=>lifecycle(id,"enter",signal,run),exit:(signal,run)=>lifecycle(id,"exit",signal,run)}]));
 return {scenes,preload,show,hide,cancel,previewAnalysis,previewImplementation,previewResearch,previewIndex};
};
})();

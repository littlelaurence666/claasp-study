/* 04 only. Source coordinates are measured on world-neural.png (1536 x 1024).
 * Restored pigment is sampled from that painting, never from a generated sprite.
 * All clocks are functions of scene progress: no separate timer or glow loop. */
(()=>{
 const W=1536,H=1024,clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>{t=clamp(t);return t*t*(3-2*t);};
 const span=(p,a,b)=>ease((p-a)/(b-a));
 const lights=[
  ['S01','顶部日轮',768,32,29,29,'sky'],
  ['S02','日轮左圆珠',710,23,11,11,'sky'],['S03','日轮右圆珠',824,22,10,10,'sky'],
  ['S04','左弧圆珠',451,50,7,7,'sky'],['S05','右弧圆珠',1079,51,8,9,'sky'],['S06','左下弧圆珠',208,166,9,9,'sky'],
  ['H01','左冠悬光',138,117,11,11,'canopy'],['H02','冠中悬光',715,130,14,15,'canopy'],
  ['H03','中低悬光',894,264,10,12,'canopy'],['H04','中右悬光',964,225,13,16,'canopy'],
  ['H05','人物左上悬光',1194,325,14,16,'canopy'],['H06','人物手上悬光',1366,279,14,16,'canopy'],
  ['H07','右上小悬光',1206,104,5,6,'canopy'],['H08','右缘小悬光',1514,152,4,5,'canopy'],
  ['H09','中低藤珠',905,299,4,4,'canopy'],['H10','中右藤珠',1003,310,4,6,'canopy'],
  ['G01','地面金线左节点',384,892,7,8,'ground'],['G02','地面金线中节点',714,849,10,8,'ground'],
  ['G03','底部果点',193,1003,7,7,'ground'],['G04','底部果点上',190,989,6,6,'ground']
 ].map(([id,name,x,y,rx,ry,group])=>({id,name,x,y,rx,ry,group}));
 // Exact painted flowering stems, split at their junctions. Children cannot
 // emerge until their supporting segment has reached the attachment point.
 const stems=[];const flowers=[];
 function stem(id,points,start,end,width=5){const s={id,points,start,end,width};stems.push(s);return s;}
 function flower(id,x,y,rx,ry,attach,stemId,start,end,kind='bell'){
  flowers.push({id,x,y,rx,ry,attach,stemId,start,end,kind});
  if(kind==='berry')lights.push({id:'L-'+id,name:'原画果点 '+id,x,y,rx,ry,group:'fruit',start,end});
 }
 stem('left-main',[[27,810],[31,718],[34,632],[45,563],[66,515],[98,482],[134,468],[160,468],[183,479],[190,485]],.25,.59,7);
 const leftBells=[
  [65,629,14,22,[40,617],[47,608],[60,610]],
  [83,589,15,24,[45,580],[58,550],[77,567]],
  [103,560,17,25,[51,546],[79,512],[97,537]],
  [129,528,17,25,[69,511],[102,481],[122,504]],
  [160,507,16,24,[100,481],[142,468],[154,485]],
  [191,496,13,18,[160,468],[185,474],[189,480]]
 ];
 leftBells.forEach(([x,y,rx,ry,a,b,c],i)=>{const start=.42+i*.022,end=start+.07,id='left-bell-'+i;stem(id,[a,b,c],start,end,4);flower(id,x,y,rx,ry,c,id,end,end+.15);});
 stem('left-fruit-main',[[94,817],[106,772],[128,735],[151,708],[180,688],[205,678],[223,685]],.36,.67,5);
 const leftFruit=[[120,735,7,10,[111,761]],[137,711,8,10,[127,736]],[148,757,11,12,[128,735]],[170,731,9,11,[143,717]],[181,680,8,9,[164,698]],[186,713,8,9,[166,700]],[206,700,9,11,[191,684]],[216,676,8,8,[204,678]],[233,694,8,8,[218,683]]];
 leftFruit.forEach(([x,y,rx,ry,a],i)=>{const start=.53+i*.013,end=start+.055,id='left-fruit-'+i;stem(id,[a,[(a[0]+x)/2,y-12],[x,y]],start,end,3.5);flower(id,x,y,rx,ry,[x,y+ry],id,end,end+.12,'berry');});
 stem('right-bell-main',[[1484,1008],[1479,951],[1472,892],[1468,848],[1451,812],[1426,783],[1397,771],[1374,774]],.38,.67,7);
 const rightBells=[
  [1387,798,13,16,[1403,773],[1389,775],[1387,784]],
  [1415,802,13,17,[1422,781],[1417,782],[1415,787]],
  [1444,811,12,17,[1442,801],[1444,794],[1444,797]],
  [1422,835,11,14,[1451,815],[1424,810],[1422,822]],
  [1448,855,14,19,[1465,837],[1451,827],[1448,838]],
  [1462,884,10,15,[1471,865],[1465,865],[1462,872]]
 ];
 rightBells.forEach(([x,y,rx,ry,a,b,c],i)=>{const start=.59+i*.014,end=start+.055,id='right-bell-'+i;stem(id,[a,b,c],start,end,4);flower(id,x,y,rx,ry,c,id,end,end+.14);});
 stem('right-fruit-main',[[1260,937],[1250,914],[1243,897],[1232,881]],.43,.66,4);
 [[1229,873,7,9,[1240,894]],[1250,873,7,9,[1244,902]],[1221,892,8,8,[1245,908]],[1237,909,8,9,[1251,919]]].forEach(([x,y,rx,ry,a],i)=>{const start=.60+i*.015,end=start+.045,id='right-fruit-'+i;stem(id,[a,[(x+a[0])/2,y-8],[x,y]],start,end,3);flower(id,x,y,rx,ry,[x,y+ry],id,end,end+.12,'berry');});
 // The small upper-left seed spray is part of the foreground, not distant scenery.
 stem('left-upper-main',[[1,490],[6,422],[18,369],[36,337],[61,318]],.20,.50,5);
 [[28,340,6,9,[17,372]],[43,325,5,7,[30,347]],[67,315,8,8,[54,322]],[40,367,8,7,[18,377]],[30,395,8,7,[11,410]]].forEach(([x,y,rx,ry,a],i)=>{const start=.40+i*.014,end=start+.06,id='left-upper-'+i;stem(id,[a,[x-2,y+8],[x,y]],start,end,3.5);flower(id,x,y,rx,ry,[x,y+ry],id,end,end+.13,'seed');});
 // Enforce parent arrival from arc length, rather than merely staggering IDs.
 // A flower's first tissue row and its stalk share exactly the same endpoint.
 for(const f of flowers){const child=stems.find(s=>s.id===f.stemId),parent=stems.find(s=>s.id===(f.id.startsWith('left-bell')?'left-main':f.id.startsWith('left-fruit')?'left-fruit-main':f.id.startsWith('right-bell')?'right-bell-main':f.id.startsWith('right-fruit')?'right-fruit-main':'left-upper-main'));
  child.points[child.points.length-1]=[f.x,f.kind==='bell'?f.y-f.ry*.68:f.y+f.ry*1.03];
  let total=0,nearest=Infinity,at=0;for(let i=1;i<parent.points.length;i++){const a=parent.points[i-1],b=parent.points[i],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),root=child.points[0],t=clamp(((root[0]-a[0])*dx+(root[1]-a[1])*dy)/(len*len)),d=Math.hypot(a[0]+dx*t-root[0],a[1]+dy*t-root[1]);if(d<nearest){nearest=d;at=total+t*len;child.points[0]=root;}total+=len;}
  let lo=0,hi=1;for(let i=0;i<24;i++){const m=(lo+hi)/2;if(ease(m)<at/total)lo=m;else hi=m;}
  const required=parent.start+(parent.end-parent.start)*hi+.004,shift=Math.max(0,required-child.start);child.start+=shift;child.end+=shift;f.start+=shift;f.end+=shift;
  const light=lights.find(l=>l.id==='L-'+f.id);if(light){light.start=f.start;light.end=f.end;}
 }
 const regions=[
  ['左上、左缘','左侧主干、顶枝、橡叶、上段种子花序','connected wood + attached leaf meshes + left-upper'],
  ['顶部中段','横向主枝、前后两层叶冠、悬挂果光','connected wood + 44 individually attached leaves'],
  ['右上、右缘','主干分叉、外缘枝梢、两层橡叶、悬光','connected wood + attached leaf meshes'],
  ['左下、底边左','7 株草蕨、长叶、百合、6 朵铃兰、9 枚金果','ground meshes 0–6 + lily + left-main + left-fruit'],
  ['右下、底边右','8 株草蕨、长叶、2 朵百合、6 朵铃兰、4 枚金果','ground meshes 7–14 + lilies + right-bell + right-fruit'],
  ['底边中央','原画是地面与金线，近景植被延伸自两侧；不增造植物','existing rooted ferns reaching centre; thread nodes G01–G04']
 ];
 window.CLAASP_TREE_RESTORATION={source:'./world-neural.png',lights,stems,flowers,regions};
 window.createTreeRestoration=function(source,wood){
  const canvas=(w=W,h=H)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
  const atlas=canvas(),ctx=atlas.getContext('2d'),vertices=[],indices=[],uv=[];
  // Painted flower contours. Only original pixels inside the silhouettes are used.
  function contour(f){const p=new Path2D(),{x,y,rx:r,ry:h}=f;if(f.kind!=='bell'){p.ellipse(x,y,r+.7,h+.7,0,0,Math.PI*2);return p;}
   p.moveTo(x,y-h);p.bezierCurveTo(x-r*.85,y-h,x-r*.90,y-h*.36,x-r*.80,y+h*.48);p.bezierCurveTo(x-r*1.10,y+h*.65,x-r*.78,y+h*1.04,x-r*.41,y+h*.79);p.bezierCurveTo(x-r*.11,y+h*1.08,x+r*.13,y+h*1.04,x+r*.29,y+h*.78);p.bezierCurveTo(x+r*.77,y+h*1.07,x+r*1.12,y+h*.65,x+r*.84,y+h*.47);p.bezierCurveTo(x+r*.91,y-h*.2,x+r*.70,y-h,x,y-h);p.closePath();return p;}
  flowers.forEach(f=>{ctx.save();ctx.clip(contour(f));ctx.drawImage(source,0,0);ctx.restore();const off=vertices.length,cols=10,rows=14;
   for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){const x=f.x-f.rx*1.15+f.rx*2.30*i/cols,y=f.y-f.ry*1.05+f.ry*2.15*j/rows,u=f.kind==='bell'?j/rows:1-j/rows;vertices.push({x,y,f,u,side:x-f.x});uv.push(x/W,y/H);}
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=off+j*(cols+1)+i,b=a+1,c=a+cols+1,d=c+1;indices.push(a,c,b,b,c,d);}
  });
  const positions=new Float32Array(indices.length*6),texcoords=new Float32Array(indices.length*4);let count=0;
  function emit(v,p,e){const age=clamp((p-v.f.start)/(v.f.end-v.f.start)),width=.16+.84*span(age,.06+.42*v.u,.48+.48*v.u),k=count++;positions[k*3]=v.f.x+v.side*width;positions[k*3+1]=v.y;positions[k*3+2]=1-e;texcoords[k*2]=v.x/W;texcoords[k*2+1]=v.y/H;}
  function frame(p,e=0){count=0;if(e<1)for(let n=0;n<indices.length;n+=3){const tri=indices.slice(n,n+3).map(i=>vertices[i]),f=tri[0].f,age=clamp((p-f.start)/(f.end-f.start)),front=clamp(age/.65);if(!age)continue;const poly=[];for(let j=0;j<3;j++){const a=tri[j],b=tri[(j+1)%3],aa=a.u<front,bb=b.u<front;if(aa)poly.push(a);if(aa!==bb){const t=(front-a.u)/(b.u-a.u);poly.push({f,u:front,x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,side:a.side+(b.side-a.side)*t});}}for(let j=1;j<poly.length-1;j++){emit(poly[0],p,e);emit(poly[j],p,e);emit(poly[j+1],p,e);}}
   return {positions:positions.subarray(0,count*3),uv:texcoords.subarray(0,count*2),count};}
  const traces=stems.map(s=>{const points=[];for(let n=0;n<s.points.length-1;n++){const a=s.points[n],b=s.points[n+1],before=s.points[Math.max(0,n-1)],after=s.points[Math.min(s.points.length-1,n+2)],steps=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.5));for(let i=0;i<steps;i++){const t=i/steps,t2=t*t,t3=t2*t;points.push([0,1].map(k=>.5*((2*a[k])+(-before[k]+b[k])*t+(2*before[k]-5*a[k]+4*b[k]-after[k])*t2+(-before[k]+3*a[k]-3*b[k]+after[k])*t3)));}}points.push(s.points.at(-1));return {...s,points};});
  // Short source-coloured filaments connect each restored bulb to real bark.
  const hanging=lights.filter(l=>l.group==='canopy').map(l=>{let best=Infinity,root=[l.x,l.y];for(let y=Math.max(0,l.y-55);y<Math.min(H,l.y+56);y++)for(let x=Math.max(0,l.x-55);x<Math.min(W,l.x+56);x++){if(wood.rgba[(y*W+x)*4+3]<220)continue;const d=(x-l.x)**2+(y-l.y)**2;if(d<best){best=d;root=[x+.5,y+.5];}}const start=wood.arrival(...root);l.start=Math.min(.74,start+.06);l.end=Math.min(.97,l.start+.18);return {l,root,start};});
  lights.forEach(l=>{if(l.start===undefined){l.start=l.group==='sky'?.48:.68;l.end=l.group==='sky'?.90:.96;}});
  const sourcePattern=ctx.createPattern(source,'no-repeat');
  const ornament=canvas(),orn=ornament.getContext('2d');
  // The gold orbit belongs to the original upper ornament. Keep it behind the
  // living canopy; wide source sampling retains the double hand-painted edge.
  orn.strokeStyle=sourcePattern;orn.lineWidth=12;orn.lineCap='round';
  orn.beginPath();orn.moveTo(183,191);orn.bezierCurveTo(274,82,469,16,710,23);orn.bezierCurveTo(735,24,750,29,768,32);orn.bezierCurveTo(810,33,945,-23,1079,51);orn.bezierCurveTo(1115,72,1131,101,1143,128);orn.stroke();
  orn.beginPath();orn.moveTo(292,0);orn.bezierCurveTo(456,-20,572,20,710,23);orn.moveTo(824,23);orn.bezierCurveTo(909,9,959,-3,1010,0);orn.stroke();
  // Discard leaf pigment caught at an orbit/leaf crossing. The current leaf
  // meshes supply that occlusion, so source-leaf shards must not float above it.
  const orbitPixels=orn.getImageData(0,0,W,200),od=orbitPixels.data,green=new Uint8Array(W*200);
  for(let i=0;i<green.length;i++){const k=i*4;if(od[k+3]&&od[k]-od[k+1]<18&&od[k+1]-od[k+2]>10&&od[k]<232)green[i]=1;}
  for(let y=0;y<200;y++)for(let x=0;x<W;x++){const k=(y*W+x)*4;if(!od[k+3])continue;let hit=false;for(let dy=-3;dy<=3&&!hit;dy++)for(let dx=-3;dx<=3;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&xx<W&&yy>=0&&yy<200&&green[yy*W+xx]){hit=true;break;}}if(hit||od[k]-od[k+1]<30||od[k]-od[k+2]<65)od[k+3]=0;}orn.putImageData(orbitPixels,0,0);
  function drawStems(c,p,e){c.clearRect(0,0,W,H);c.globalAlpha=1-e;c.lineCap='round';c.lineJoin='round';
   for(const s of traces){const q=span(p,s.start,s.end);if(!q)continue;const n=(s.points.length-1)*q,i=Math.floor(n);c.beginPath();c.moveTo(...s.points[0]);for(let j=1;j<=i;j++)c.lineTo(...s.points[j]);if(i<s.points.length-1){const a=s.points[i],b=s.points[i+1];c.lineTo(a[0]+(b[0]-a[0])*(n-i),a[1]+(b[1]-a[1])*(n-i));}c.strokeStyle='#a49b60';c.lineWidth=s.width*.64;c.stroke();c.strokeStyle='#d6c38c';c.lineWidth=s.width*.27;c.stroke();c.strokeStyle=sourcePattern;c.lineWidth=s.width*.20;c.stroke();}
   for(const {l,root,start} of hanging){const q=span(p,start,l.start);if(!q)continue;const end=[l.x,l.y+l.ry*.6],x=root[0]+(end[0]-root[0])*q,y=root[1]+(end[1]-root[1])*q;c.beginPath();c.moveTo(...root);c.quadraticCurveTo(root[0]+(x-root[0])*.2,root[1]+(y-root[1])*.8,x,y);c.lineWidth=1.7;c.strokeStyle='#bd9857';c.stroke();c.lineWidth=.65;c.strokeStyle='#f5d99d';c.stroke();}c.globalAlpha=1;
  }
  // Reconstruct only the short gold arc portions formerly hidden by source
  // leaves. The current canopy has different leaf silhouettes, so copying the
  // old occlusion literally would expose breaks in the gold line.
  const oldOrbit=canvas();oldOrbit.getContext('2d').drawImage(ornament,0,0);orn.clearRect(0,0,W,H);
  const arcs=[[[184,191],[208,166],[260,131],[320,100],[385,72],[451,50],[530,33],[610,22],[710,23],[768,32],[824,22],[900,18],[980,23],[1079,51],[1143,128]],[[292,0],[456,0],[570,16],[710,23]],[[824,22],[909,9],[1010,0]]];
  for(const points of arcs){orn.beginPath();orn.moveTo(...points[0]);for(let n=0;n<points.length-1;n++){const a=points[Math.max(0,n-1)],b=points[n],c=points[n+1],d=points[Math.min(points.length-1,n+2)];orn.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,...c);}orn.strokeStyle='#bf9550';orn.lineWidth=2.5;orn.stroke();orn.strokeStyle='#f4d69d';orn.lineWidth=1;orn.stroke();orn.save();orn.strokeStyle=orn.createPattern(oldOrbit,'no-repeat');orn.lineWidth=5;orn.stroke();orn.restore();}
  const lightCore=canvas(),core=lightCore.getContext('2d');for(const l of lights){core.save();core.beginPath();core.ellipse(l.x,l.y,l.rx+.65,l.ry+.65,0,0,Math.PI*2);core.clip();core.drawImage(source,0,0);core.restore();}
  function drawLights(c,p,e,group){c.clearRect(0,0,W,H);if(group==='sky'){c.globalAlpha=span(p,.40,.74)*(1-e);c.drawImage(ornament,0,0);}for(const l of lights){if(group==='sky'?l.group!=='sky':(group==='canopy'||group==='canopy-core')?l.group!=='canopy':l.group==='sky'||l.group==='canopy')continue;const q=span(p,l.start,l.end);if(!q)continue;const r=Math.max(l.rx,l.ry),halo=c.createRadialGradient(l.x,l.y,r*.65,l.x,l.y,r*3.4);halo.addColorStop(0,'rgba(255,218,135,.48)');halo.addColorStop(.38,'rgba(255,210,121,.20)');halo.addColorStop(1,'rgba(255,209,126,0)');c.globalAlpha=q*(1-e);if(group!=='canopy-core'){c.fillStyle=halo;c.beginPath();c.arc(l.x,l.y,r*3.4,0,Math.PI*2);c.fill();}
    // Original outlined core is drawn after the halo, preserving its pattern.
    if(l.group!=='fruit'&&group!=='canopy'){const pad=2;c.drawImage(lightCore,l.x-l.rx-pad,l.y-l.ry-pad,2*(l.rx+pad),2*(l.ry+pad),l.x-l.rx-pad,l.y-l.ry-pad,2*(l.rx+pad),2*(l.ry+pad));}
   }c.globalAlpha=1;}
  return {mesh:{atlas,vertices,uv:new Float32Array(uv),indices,frame},drawStems,drawLights,lights,flowers,stems};
 };
})();

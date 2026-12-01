/* Bud emergence, petiole extension, then blade growth on one painted surface.
 * UVs, pigment and vein topology never change during growth. */
(()=>{
 const W=1536,H=1024,ROWS=36,COLS=12,clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},span=(p,a,b)=>ease((p-a)/(b-a));
 const bez=(a,b,c,t)=>[(1-t)**2*a[0]+2*(1-t)*t*b[0]+t*t*c[0],(1-t)**2*a[1]+2*(1-t)*t*b[1]+t*t*c[1]];
 // Leaf positions and directions come from the original painting, not a fan
 // template. Single blades, opposed pairs and loose groups share the boughs.
 const shapes=[0,5,4,6,7,11,5,4,8,1,6,9,7,0,10,2,11,3,9,10,1,8,4,6,2,9,0,11,5,3,8,9,1,4,10,11];
 const scales=[1.35,1.02,1.12,1.04,1,1.05,1.12,1,1.1,1.26,1.05,1.1,1.13,1.15,1.06,1.4,1,1.32,1.02,1.28,1.3,1.16,1.12,1.08,1.25,1.1,1.3,1.1,1.15,1.22,1.35,1.12,1.38,1.1,1.2,1.04];
 const behind=new Set([2,4,7,9,11,14,16,18,24,27,29,31,34]);
 const accents=[
  ['arch',[587,61],[549,39],7],['arch',[690,83],[663,53],11],
  ['arch',[853,98],[885,83],6],['arch',[992,91],[1021,65],11],
  ['lower',[1156,160],[1196,183],5],['crown',[1325,31],[1312,-8],9],
  ['left-top',[156,54],[134,93],11],['east',[1493,274],[1533,283],7]
 ];
 window.createTreeCanopy=function(image,wood){
  const atlas=window.CLAASP_CONTINUOUS_ATLAS,leaves=[],shoots=[];
  const meshes={rear:{atlas:image,vertices:[],uv:[],indices:[]},front:{atlas:image,vertices:[],uv:[],indices:[]}};
  function bark([ax,ay]){let best=Infinity,point=[ax,ay];for(let y=Math.max(0,Math.floor(ay-110));y<Math.min(H,ay+111);y++)for(let x=Math.max(0,Math.floor(ax-110));x<Math.min(W,ax+111);x++){if(wood.rgba[(y*W+x)*4+3]<220)continue;const d=(x-ax)**2+(y-ay)**2;if(d<best){best=d;point=[x+.5,y+.5]}}return point;}
  const placements=window.CLAASP_PAINTING_RIG.leaves.slice(0,36).map((l,i)=>({...l,shape:shapes[i],scale:scales[i],depth:behind.has(i)?'rear':'front'}));
  accents.forEach(([branch,anchor,tip,shape],i)=>placements.push({branch,anchor,tip,shape,scale:1,depth:i%3===0?'rear':'front'}));
  placements.forEach((l,i)=>{
   const joint=[...l.anchor],root=bark(joint),dx=joint[0]-root[0],dy=joint[1]-root[1],start=wood.arrival(...root)+.008;
   const shoot={root,end:joint,control:[root[0]+dx*.55-dy*.12,root[1]+dy*.55+dx*.12],start,branch:l.branch};shoots.push(shoot);
   const begin=start+.004,leaf={id:i,joint,angle:Math.atan2(l.tip[1]-joint[1],l.tip[0]-joint[0]),length:Math.hypot(l.tip[0]-joint[0],l.tip[1]-joint[1])*l.scale,variant:l.shape,depth:l.depth,branch:l.branch,start:begin,end:Math.min(.985,begin+.30+(i%4)*.014),mirror:i%5===1?-1:1};
   leaves.push(leaf);
   const cell=atlas.cells[leaf.variant],mesh=meshes[leaf.depth],[sx,sy,sw,sh]=cell.box,sourceLength=cell.anchor[1]-sy,offset=mesh.vertices.length;
   leaf.vertexOffset=offset;
   // Include the exact petiole root row; all rows have a permanent material UV.
   for(let row=0;row<=ROWS;row++)for(let col=0;col<=COLS;col++){
    const ty=cell.anchor[1]-sourceLength*row/ROWS,tx=sx+sw*col/COLS;
    mesh.vertices.push({leaf,row,u:row/ROWS,side:(tx-cell.anchor[0])/sourceLength,index:mesh.vertices.length,mesh});mesh.uv.push(tx/atlas.width,ty/atlas.height);
   }
   for(let row=0;row<ROWS;row++)for(let col=0;col<COLS;col++){const a=offset+row*(COLS+1)+col,b=a+1,c=a+COLS+1,d=c+1;mesh.indices.push(a,c,b,b,c,d);}
  });
  function state(l,p){const age=clamp((p-l.start)/(l.end-l.start));return {age,bud:span(age,0,.16),petiole:span(age,.18,.56),blade:span(age,.52,1),visible:span(age,0,.035)};}
  function shootTip(l,p){const s=state(l,p),sh=shoots[l.id],t=.08*s.bud+.92*s.petiole;return {point:bez(sh.root,sh.control,sh.end,t),t};}
  let lastP=-1,lastE=-1,poses=[];
  function prepare(p,e){
   if(p===lastP&&e===lastE)return;lastP=p;lastE=e;
   poses=leaves.map(l=>{
    const {age,visible,petiole}=state(l,p),rows=[],c=Math.cos(l.angle),s=Math.sin(l.angle),origin=shootTip(l,p).point;let x=0,z=0,materialLength=0;
    for(let row=0;row<=ROWS;row++){
     const u=row/ROWS;
     // The bud is genuinely small, not a full-sized leaf held edge-on. It
     // rides the live shoot tip while the petiole extends. Blade tissue only
     // begins expanding afterwards, with the distal rows opening last.
     const blade=span(u,.09,.19),local=span(age,.48+.06*u,.87+.13*u);
     // Material is added at the live tip; existing midrib rows never shorten.
     const axial=1;
     const lateral=span(age,.24+.48*u,.49+.49*u);
     const width=(.35+.65*petiole)*(1-blade)+(.07+.93*lateral)*blade;
     const pitch=0;
     if(row){const du=l.length/ROWS;x+=du;materialLength+=du;}
     const fold=.20*(1-lateral)*blade;
     rows.push({x,z,fold,width,left:width*Math.cos(fold),right:width*Math.cos(fold*.965),shade:.84+.16*local});
    }
    return {rows,c,s,origin,materialLength,front:.065*span(age,0,.18)+.935*span(age,.28,.88),alpha:visible*(1-e)};
   });
  }
  function rowAt(pose,u){const f=u*ROWS,i=Math.floor(f),a=pose.rows[i],b=pose.rows[Math.min(ROWS,i+1)],t=f-i;return {x:a.x+(b.x-a.x)*t,left:a.left+(b.left-a.left)*t,right:a.right+(b.right-a.right)*t};}
  function transport(v,p,e){
   prepare(p,e);const l=v.leaf,pose=poses[l.id],r=rowAt(pose,v.u),front=pose.front;
   const tip=front>=1?1:ease((front-v.u)/.065),side=v.side*l.length*l.mirror*(v.side<0?r.left:r.right)*tip;

   return [pose.origin[0]+r.x*pose.c-side*pose.s,pose.origin[1]+r.x*pose.s+side*pose.c,pose.alpha];
  }
  for(const mesh of Object.values(meshes)){
   mesh.uv=new Float32Array(mesh.uv);mesh.transport=transport;
   const positions=new Float32Array(mesh.indices.length*3),uv=new Float32Array(mesh.indices.length*2),posed=new Float32Array(mesh.vertices.length*3);let count=0;
   function emit(v,p,e){const k=count++,d=transport(v,p,e);positions.set(d,k*3);const cell=atlas.cells[v.leaf.variant],box=cell.box;uv[k*2]=(cell.anchor[0]+v.side*(cell.anchor[1]-box[1]))/atlas.width;uv[k*2+1]=(cell.anchor[1]-(cell.anchor[1]-box[1])*v.u)/atlas.height;}
   function copy(j){const k=count++;positions[k*3]=posed[j*3];positions[k*3+1]=posed[j*3+1];positions[k*3+2]=posed[j*3+2];uv[k*2]=mesh.uv[j*2];uv[k*2+1]=mesh.uv[j*2+1];}
   mesh.frame=(p,e=0)=>{
    prepare(p,e);count=0;
    for(const l of leaves.filter(l=>l.depth===(mesh===meshes.rear?'rear':'front'))){
     const age=state(l,p).age;if(age<=0||e>=1)continue;
     const front=poses[l.id].front;
     const off=l.vertexOffset,last=Math.min(ROWS,Math.ceil(front*ROWS));
     for(let j=off;j<=off+Math.floor(front*ROWS)*(COLS+1)+COLS;j++)posed.set(transport(mesh.vertices[j],p,e),j*3);
     for(let row=0;row<last;row++)for(let col=0;col<COLS;col++){
      const ia=off+row*(COLS+1)+col,ib=ia+1,ic=ia+COLS+1,id=ic+1;
      if((row+1)/ROWS<=front){copy(ia);copy(ic);copy(ib);copy(ib);copy(ic);copy(id);}
      else {const a=mesh.vertices[ia],b=mesh.vertices[ib],c={...a,u:front},d={...b,u:front};copy(ia);emit(c,p,e);copy(ib);copy(ib);emit(c,p,e);emit(d,p,e);}
     }
    }
    return {positions:positions.subarray(0,count*3),uv:uv.subarray(0,count*2),count};
   };
  }
  function drawTwigs(ctx,p,e){
   ctx.clearRect(0,0,W,H);ctx.lineCap='round';ctx.lineJoin='round';ctx.globalAlpha=1-e;
   for(let i=0;i<shoots.length;i++){const sh=shoots[i],{t,point:end}=shootTip(leaves[i],p);if(!t)continue;const ctrl=[sh.root[0]+(sh.control[0]-sh.root[0])*t,sh.root[1]+(sh.control[1]-sh.root[1])*t];
    ctx.beginPath();ctx.moveTo(...sh.root);ctx.quadraticCurveTo(...ctrl,...end);ctx.lineWidth=2;ctx.strokeStyle='#99804e';ctx.stroke();ctx.lineWidth=.8;ctx.strokeStyle='#d7b66c';ctx.stroke();
   }ctx.globalAlpha=1;
  }
  const clusters=[...new Set(leaves.map(l=>l.branch))].map(branch=>({branch,leaves:leaves.filter(l=>l.branch===branch).map(l=>l.id)}));
  return {meshes,leaves,shoots,clusters,state,shootTip,transport,drawTwigs,pose:(l,p)=>{prepare(p,0);return poses[l.id]},rows:ROWS};
 };
})();

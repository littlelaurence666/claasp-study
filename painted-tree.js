/* Apical tree growth: new bark geometry at live tips, followed by local thickening.
 * The braided trunk shares one growth axis. Original paint and mature layout remain. */
(()=>{
 const W=1536,H=1024;
 const load=src=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error('Tree painting failed to load: '+src));im.src=src;});
 const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
 function fillPolygon(owners,poly,id){
  const lo=Math.max(0,Math.floor(Math.min(...poly.map(v=>v[1])))),hi=Math.min(H-1,Math.ceil(Math.max(...poly.map(v=>v[1]))));
  for(let y=lo;y<=hi;y++){const cross=[];for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[j],b=poly[i];if((a[1]>y+.5)!==(b[1]>y+.5))cross.push(a[0]+(y+.5-a[1])*(b[0]-a[0])/(b[1]-a[1]));}cross.sort((a,b)=>a-b);for(let i=0;i<cross.length;i+=2){const a=Math.max(0,Math.ceil(cross[i]-.5)),b=Math.min(W,Math.ceil(cross[i+1]-.5));owners.fill(id,y*W+a,y*W+b);}}
 }
 function preparePainting(image,model){
  const source=canvas(W,H),ctx=source.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);const rgba=ctx.getImageData(0,0,W,H).data;
  const owners=new Int16Array(W*H);owners.fill(-1);
  // Only original flowers are extracted here. Ground plants use complete
  // rooted silhouettes, never polygon-clipped leaflets.
  model.flowers.forEach(({definition:f,petals,core})=>{
   const region=new Int16Array(W*H);region.fill(-1);const cx=f.anchor[0],cy=f.anchor[1];const xs=f.polygon.map(v=>v[0]),ys=f.polygon.map(v=>v[1]),x0=Math.max(0,Math.min(...xs)-35),x1=Math.min(W,Math.max(...xs)+35),y0=Math.max(0,Math.min(...ys)-35),y1=Math.min(H,Math.max(...ys)+35);fillPolygon(region,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],0);
   const bloom=new Uint8Array(W*H);for(let i=0;i<region.length;i++)if(region[i]===0&&rgba[i*4+3]&&rgba[i*4]>215&&rgba[i*4]>rgba[i*4+1]*1.04&&rgba[i*4+1]>rgba[i*4+2]*1.04)bloom[i]=1;
   for(let pass=0;pass<2;pass++){const prev=bloom.slice();for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(region[i]===0&&rgba[i*4+3]&&(prev[i]||prev[i-1]||prev[i+1]||prev[i-W]||prev[i+W]))bloom[i]=1;}}
   const seen=new Uint8Array(W*H),groups=[];for(let i=0;i<bloom.length;i++)if(bloom[i]&&!seen[i]){const group=[i];seen[i]=1;for(let k=0;k<group.length;k++){const at=group[k];for(const off of [-W-1,-W,-W+1,-1,1,W-1,W,W+1]){const n=at+off;if(n<0||n>=bloom.length||Math.abs(n%W-at%W)>1||seen[n]||!bloom[n])continue;seen[n]=1;group.push(n);}}groups.push(group);}const distance=group=>group.reduce((best,i)=>Math.min(best,(i%W-cx)**2+(Math.floor(i/W)-cy)**2),Infinity);groups.sort((a,b)=>distance(a)-distance(b)||b.length-a.length);for(const group of groups.slice(1))for(const i of group)bloom[i]=0;
   // Retain dark veins and gold stamens enclosed by the cream petal contour.
   // A colour key alone punches these painted details out as transparent holes.
   const outside=new Uint8Array(W*H),queue=[];
   for(let y=Math.floor(y0);y<Math.ceil(y1);y++)for(let x=Math.floor(x0);x<Math.ceil(x1);x++)if(x===Math.floor(x0)||x===Math.ceil(x1)-1||y===Math.floor(y0)||y===Math.ceil(y1)-1){const i=y*W+x;if(!bloom[i]&&!outside[i]){outside[i]=1;queue.push(i);}}
   for(let k=0;k<queue.length;k++){const i=queue[k];for(const n of [i-1,i+1,i-W,i+W]){const x=n%W,y=Math.floor(n/W);if(x<x0||x>=x1||y<y0||y>=y1||bloom[n]||outside[n])continue;outside[n]=1;queue.push(n);}}
   for(let y=Math.floor(y0);y<Math.ceil(y1);y++)for(let x=Math.floor(x0);x<Math.ceil(x1);x++){const i=y*W+x;if(!outside[i]&&rgba[i*4+3])bloom[i]=1;}
   const angles=petals.map(p=>Math.atan2(p.tip[1]-f.anchor[1],p.tip[0]-f.anchor[0]));
   for(let i=0;i<region.length;i++)if(region[i]===0&&bloom[i]){if(!rgba[i*4+3])continue;const x=i%W-f.anchor[0],y=Math.floor(i/W)-f.anchor[1],a=Math.atan2(y,x);let best=Infinity,id=0;angles.forEach((b,j)=>{const d=Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));if(d<best){best=d;id=j;}});owners[i]=core.id;}
  });
  const boxes=model.parts.map(()=>({x:W,y:H,r:0,b:0,count:0}));let paintedPixels=0;
  for(let i=0;i<owners.length;i++){if(rgba[i*4+3]===0)continue;const x=i%W,y=Math.floor(i/W);if(owners[i]<0)continue;const b=boxes[owners[i]];b.x=Math.min(b.x,x);b.y=Math.min(b.y,y);b.r=Math.max(b.r,x+1);b.b=Math.max(b.b,y+1);b.count++;paintedPixels++;}
  // Atlas copies unchanged source pixels. Every painted source pixel is owned.
  let ax=2,ay=2,row=0;const aw=2048;
  const pieces=model.parts.map((part,id)=>{const b=boxes[id];if(!b.count)return null;const width=b.r-b.x,height=b.b-b.y;if(ax+width+4>aw){ax=2;ay+=row+4;row=0;}const piece={part,...b,width,height,ax,ay};ax+=width+4;row=Math.max(row,height);return piece;}).filter(Boolean);
  const ah=ay+row+2,atlas=canvas(aw,ah),ac=atlas.getContext('2d'),pixels=ac.createImageData(aw,ah),byId=Object.fromEntries(pieces.map(p=>[p.part.id,p]));
  for(let i=0;i<owners.length;i++){if(!rgba[i*4+3]||owners[i]<0)continue;const piece=byId[owners[i]],x=i%W,y=Math.floor(i/W),dst=((piece.ay+y-piece.y)*aw+piece.ax+x-piece.x)*4;pixels.data.set(rgba.subarray(i*4,i*4+4),dst);}ac.putImageData(pixels,0,0);
  const vertices=[],uv=[],indices=[],batches=[];let ownedPixels=0;
  for(const piece of pieces){
   const {part,x,y,width,height}=piece,nx=Math.max(2,Math.ceil(width/3)),ny=Math.max(2,Math.ceil(height/3)),dx=width/nx,dy=height/ny,offset=vertices.length,start=indices.length;
   for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const sx=x+i*dx,sy=y+j*dy;vertices.push({part,bound:model.bind(part,sx,sy)});uv.push((piece.ax+i*dx)/aw,(piece.ay+j*dy)/ah);}
   for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
    let visible=false;const xa=Math.floor(x+i*dx),xb=Math.min(W,Math.ceil(x+(i+1)*dx)),ya=Math.floor(y+j*dy),yb=Math.min(H,Math.ceil(y+(j+1)*dy));
    for(let py=ya;py<yb&&!visible;py++)for(let px=xa;px<xb;px++){const pos=py*W+px;if(owners[pos]===part.id&&rgba[pos*4+3]){visible=true;break;}}
    if(visible){const a=offset+j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;indices.push(a,c,b,b,c,d);}
   }batches.push({part,start,count:indices.length-start,piece});ownedPixels+=piece.count;
  }
  return {atlas,vertices,uv:new Float32Array(uv),indices,batches,source,paintedPixels,ownedPixels};
 }

 // A lily is one continuous pigment surface. Independent sector grids used
 // to pull apart at their seams. Shared radial tissue now stays joined while
 // its growing tips unfold locally; completed petal material never moves.
 function flowerAccretion(mesh){
  const radii=new Map();for(const v of mesh.vertices){v.x=v.bound.x;v.y=v.bound.y;v.r=Math.hypot(v.x-v.part.anchor[0],v.y-v.part.anchor[1]);radii.set(v.part.id,Math.max(radii.get(v.part.id)||1,v.r));}
  for(const v of mesh.vertices)v.birth=v.r/radii.get(v.part.id)*.72;
  const positions=new Float32Array(mesh.indices.length*6),uv=new Float32Array(mesh.indices.length*4);let count=0;
  function emit(v,q,e){const age=q-v.birth,k=count++,cap=1-Math.min(1,Math.max(0,age/.12)),r=v.r||1,shrink=Math.min(5,r*.30)*cap;positions[k*3]=v.x-(v.x-v.part.anchor[0])/r*shrink;positions[k*3+1]=v.y-(v.y-v.part.anchor[1])/r*shrink;positions[k*3+2]=1-e;uv[k*2]=v.u;uv[k*2+1]=v.v;}
  mesh.vertices.forEach((v,i)=>{v.u=mesh.uv[i*2];v.v=mesh.uv[i*2+1];});
  mesh.frame=(p,e=0)=>{count=0;if(e<1)for(let n=0;n<mesh.indices.length;n+=3){const t=mesh.indices.slice(n,n+3).map(i=>mesh.vertices[i]),part=t[0].part,q=Math.max(0,Math.min(1,(p-part.start)/(part.end-part.start)));if(!q)continue;const poly=[];for(let i=0;i<3;i++){const a=t[i],b=t[(i+1)%3],aa=a.birth<q,bb=b.birth<q;if(aa)poly.push(a);if(aa!==bb){const f=(q-a.birth)/(b.birth-a.birth),v={part,birth:q};for(const key of ['x','y','r','u','v'])v[key]=a[key]+(b[key]-a[key])*f;poly.push(v);}}for(let i=1;i<poly.length-1;i++){emit(poly[0],q,e);emit(poly[i],q,e);emit(poly[i+1],q,e);}}return {positions:positions.subarray(0,count*3),uv:uv.subarray(0,count*2),count};};return mesh;
 }

 // Infer connected branches from painted wood; authored main axes distinguish
 // trunk structure from braided bark ornament. New geometry is added at tips.
 // Established sections thicken locally, then remain permanently stationary.
 function prepareWood(image){
  const source=canvas(W,H),ctx=source.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);const rgba=ctx.getImageData(0,0,W,H).data,step=6,nx=W/step,ny=Math.ceil(H/step),N=nx*ny,inside=new Uint8Array(N);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(rgba[(y*W+x)*4+3]>32)inside[Math.floor(y/step)*nx+Math.floor(x/step)]=1;

  // Offline binding avoids spending seconds skeletonizing the painting on click.
  const cached=window.CLAASP_TREE_WOOD;
  if(cached){
   const vertices=cached.vertices.map(v=>v?{x:v[0],y:v[1],cx:v[2],cy:v[3],birth:v[4],fork:v[5]}:null);
   const arrival=(x,y)=>{let best=Infinity,out=.595;const gx=Math.round(x/6),gy=Math.round(y/6);for(let j=gy-3;j<=gy+3;j++)for(let i=gx-3;i<=gx+3;i++){if(i<0||i>256||j<0||j>171)continue;const v=vertices[j*257+i];if(!v)continue;const d=(x-v.x)**2+(y-v.y)**2;if(d<best){best=d;out=v.birth+.045;}}return out;};
   return woodMesh(source,rgba,vertices,cached.uv,cached.indices,arrival,cached.growth);
  }
  // Derive the painted tree's medial branches. Thick bark cross-sections bind
  // to this connected centreline so a new tip tapers to a point, never a stump.
  const skeleton=inside.slice();let changed=true;
  while(changed){changed=false;for(let pass=0;pass<2;pass++){const remove=[];for(let y=1;y<ny-1;y++)for(let x=1;x<nx-1;x++){const i=y*nx+x;if(!skeleton[i])continue;const n=[skeleton[i-nx],skeleton[i-nx+1],skeleton[i+1],skeleton[i+nx+1],skeleton[i+nx],skeleton[i+nx-1],skeleton[i-1],skeleton[i-nx-1]],count=n.reduce((a,b)=>a+b,0);if(count<2||count>6)continue;let transitions=0;for(let k=0;k<8;k++)if(!n[k]&&n[(k+1)%8])transitions++;if(transitions!==1)continue;if(pass===0?(n[0]*n[2]*n[4]||n[2]*n[4]*n[6]):(n[0]*n[2]*n[6]||n[0]*n[4]*n[6]))continue;remove.push(i);}for(const i of remove)skeleton[i]=0;if(remove.length)changed=true;}}
  const owner=new Int32Array(N);owner.fill(-1);const spread=[];for(let i=0;i<N;i++)if(skeleton[i]){owner[i]=i;spread.push(i);}for(let k=0;k<spread.length;k++){const at=spread[k];for(const off of [-nx,-1,1,nx]){const n=at+off;if(n<0||n>=N||Math.abs(n%nx-at%nx)>1||!inside[n]||owner[n]>=0)continue;owner[n]=owner[at];spread.push(n);}}
  const seen=new Uint8Array(N),components=[],offsets=[-nx-1,-nx,-nx+1,-1,1,nx-1,nx,nx+1];
  for(let i=0;i<N;i++)if(skeleton[i]&&!seen[i]){const group=[i];seen[i]=1;for(let k=0;k<group.length;k++){const at=group[k];for(const off of offsets){const n=at+off;if(n<0||n>=N||Math.abs(n%nx-at%nx)>1||!skeleton[n]||seen[n])continue;seen[n]=1;group.push(n);}}components.push(group);}
  const distance=new Float64Array(N);distance.fill(Infinity);const parent=new Int32Array(N);parent.fill(-1);const heap=[];
  function push(id,d){let i=heap.length;heap.push([id,d]);while(i){const p=(i-1)>>1;if(heap[p][1]<=d)break;heap[i]=heap[p];i=p;}heap[i]=[id,d];}
  function pop(){const out=heap[0],last=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let j=i*2+1;if(j+1<heap.length&&heap[j+1][1]<heap[j][1])j++;if(heap[j][1]>=last[1])break;heap[i]=heap[j];i=j;}heap[i]=last;}return out;}
  for(const group of components){let root=group[0],best=Infinity;const right=group.some(i=>i%nx>nx*.6);for(const i of group){const x=(i%nx+.5)*step,y=(Math.floor(i/nx)+.5)*step,d=(x-(right?1495:35))**2+(y-1030)**2;if(d<best){best=d;root=i;}}distance[root]=right?0:150;parent[root]=root;push(root,distance[root]);}
  while(heap.length){const [at,d]=pop();if(d!==distance[at])continue;for(const off of offsets){const n=at+off;if(n<0||n>=N||Math.abs(n%nx-at%nx)>1||!skeleton[n])continue;const cost=(off===-1||off===1||off===nx||off===-nx)?step:step*Math.SQRT2;if(d+cost<distance[n]){distance[n]=d+cost;parent[n]=at;push(n,d+cost);}}}
  function closest(x,y){const cx=Math.max(0,Math.min(nx-1,Math.floor(x/step))),cy=Math.max(0,Math.min(ny-1,Math.floor(y/step)));let best=Infinity,out=-1;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const xx=cx+dx,yy=cy+dy,i=yy*nx+xx;if(xx<0||xx>=nx||yy<0||yy>=ny||!inside[i])continue;const d=(xx+.5-x/step)**2+(yy+.5-y/step)**2;if(d<best&&owner[i]>=0){best=d;out=owner[i];}}return out;}
  // Apical growth creates only the material behind each live tip. Future
  // triangles do not exist in the frame; they are never piled onto that tip.
  // A branch first extends as a slender shoot, then lays down thicker bark.
  const ordered=Array.from({length:N},(_,i)=>i).filter(i=>skeleton[i]).sort((a,b)=>distance[a]-distance[b]);
  const children=Array.from({length:N},()=>[]),reach=distance.slice(),clock=new Float64Array(N);
  for(const i of ordered)if(parent[i]!==i)children[parent[i]].push(i);
  for(let j=ordered.length-1;j>=0;j--){const i=ordered[j];if(parent[i]!==i)reach[parent[i]]=Math.max(reach[parent[i]],reach[i]);}
  for(const i of ordered){const kids=children[i],leader=kids.reduce((a,b)=>reach[a]>reach[b]?a:b,kids[0]);
   for(const c of kids){const side=c!==leader&&reach[c]-distance[c]>48;clock[c]=clock[i]+distance[c]-distance[i]+(side?46:0);}
  }
  let lastBirth=0;for(const i of ordered)lastBirth=Math.max(lastBirth,clock[i]);
  // Smooth the cross-section field THROUGH connected bark. Neighbouring
  // triangles share positions at forks instead of pulling in two directions.
  let fieldX=new Float64Array(N),fieldY=new Float64Array(N),fieldT=new Float64Array(N);
  for(let i=0;i<N;i++)if(owner[i]>=0){const o=owner[i];fieldX[i]=(o%nx+.5)*step;fieldY[i]=(Math.floor(o/nx)+.5)*step;fieldT[i]=clock[o]/lastBirth*.55;}
  for(let pass=0;pass<18;pass++){const xx=fieldX.slice(),yy=fieldY.slice(),tt=fieldT.slice();for(let i=0;i<N;i++)if(inside[i]){
   let x=fieldX[i]*2,y=fieldY[i]*2,t=fieldT[i]*2,n=2;for(const off of [-nx,-1,1,nx]){const j=i+off;if(j<0||j>=N||Math.abs(j%nx-i%nx)>1||!inside[j])continue;x+=fieldX[j];y+=fieldY[j];t+=fieldT[j];n++;}xx[i]=x/n;yy[i]=y/n;tt[i]=t/n;
  }fieldX=xx;fieldY=yy;fieldT=tt;}
  const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  // The braided pigment bands are bark, not separate trunks. Give the heavy
  // trunk ONE cambial axis so its growing apex is a shoot, not a cut log.
  const trunkAxis=[[260,1500],[340,1470],[425,1408],[505,1398],[585,1460],[665,1420],[760,1434],[875,1480],[1000,1492]];
  function trunkX(y){let i=0;while(i<trunkAxis.length-2&&y>trunkAxis[i+1][0])i++;const a=trunkAxis[i],b=trunkAxis[i+1],t=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0]))),p0=trunkAxis[Math.max(0,i-1)][1],p1=a[1],p2=b[1],p3=trunkAxis[Math.min(trunkAxis.length-1,i+2)][1];return .5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t*t*t);}
  for(let i=0;i<N;i++)if(inside[i]){const x=(i%nx+.5)*step,y=(Math.floor(i/nx)+.5)*step,w=smooth((x-1220)/120)*smooth((y-260)/90);fieldX[i]+= (trunkX(y)-fieldX[i])*w;fieldY[i]+=(y-fieldY[i])*w;fieldT[i]+=(Math.max(0,(1000-y)/740)*.23-fieldT[i])*w;}
  // The sweeping lower bough is born AT the trunk fork, not as an unrelated
  // mature wedge near the ground. Its clock runs outward from that junction.
  const rootAxis=[[890,920],[1040,875],[1180,800],[1310,715],[1420,665]];
  const forkY=665,forkBirth=(1000-forkY)/740*.23;
  function boughY(x){let j=0;while(j<rootAxis.length-2&&x>rootAxis[j+1][0])j++;const a=rootAxis[j],b=rootAxis[j+1],t=Math.max(0,Math.min(1,(x-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*t;}
  // Route material along the parent axis to the shared node, then outward.
  // A spatial average of the two axes would recreate the triangular membrane.
  function bindFork(x,y){if(x<800||x>=1420||y<580)return null;
   const w=Math.max(0,Math.min(1,(1420-x)/100));let cx,cy,birth;
   if(w<=.5){cy=y+(forkY-y)*w*2;cx=trunkX(cy);birth=Math.max(0,(1000-cy)/740)*.23;}
   else{const q=(w-.5)*2;cx=1420-(1420-x)*q;cy=boughY(cx);birth=forkBirth+.02*smooth((1420-cx)/25)+(1420-cx)/530*.16;}
   return {x,y,cx,cy,birth,fork:true};
  }
  function bind(x,y){const gx=x/step-.5,gy=y/step-.5;let cx=0,cy=0,birth=0,sum=0;
   for(let j=Math.floor(gy);j<=Math.floor(gy)+1;j++)for(let i=Math.floor(gx);i<=Math.floor(gx)+1;i++){const k=j*nx+i;if(i<0||i>=nx||j<0||j>=ny||!inside[k])continue;const w=(1-Math.abs(gx-i))*(1-Math.abs(gy-j));cx+=fieldX[k]*w;cy+=fieldY[k]*w;birth+=fieldT[k]*w;sum+=w;}
   if(!sum){const n=closest(x,y);if(n<0)return null;return {x,y,cx:(n%nx+.5)*step,cy:(Math.floor(n/nx)+.5)*step,birth:clock[n]/lastBirth*.55};}
   const base={x,y,cx:cx/sum,cy:cy/sum,birth:birth/sum},local=bindFork(x,y);if(!local)return base;
   const w=smooth((y-580)/60);return {x,y,cx:base.cx+(local.cx-base.cx)*w,cy:base.cy+(local.cy-base.cy)*w,birth:base.birth+(local.birth-base.birth)*w,fork:w>0};
  }
  const vertices=[],uv=[],indices=[];
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=Math.min(W,i*step),y=Math.min(H,j*step);vertices.push(bind(x,y));uv.push(x/W,y/H);}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)if(inside[j*nx+i]){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;if([a,b,c,d].every(v=>vertices[v]))indices.push(a,c,b,b,c,d);}
  return woodMesh(source,rgba,vertices,uv,indices,(x,y)=>{const v=bind(x,y);return v?v.birth+.045:.595;},{type:'tip-local-accretion',branchCount:ordered.filter(i=>children[i].length>1).length,lastTip:.55,lastBark:.595});
 }
 function woodMesh(source,rgba,vertices,uv,indices,arrival,growth){
  const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  const bindingVertices=vertices;
  // Axial extension precedes radial accretion. No existing pigment vertex is
  // compressed onto a centreline or stretched away from it. New triangles are
  // deposited into their final material coordinates behind the advancing tip.
  if(growth.type!=='connected-material-accretion')vertices=vertices.map(v=>v?{...v,birth:v.birth+Math.min(180,Math.hypot(v.x-v.cx,v.y-v.cy))*.00038}:null);
  function transport(v,p,e){
   // Only the new apical tissue has a tapered cap (at most 48 image pixels).
   // Behind this short frontier every pigment vertex is permanently fixed.
   const age=p-v.birth,cap=1-smooth(age/.032),dx=v.cx-v.x,dy=v.cy-v.y,k=cap*Math.min(1,48/(Math.hypot(dx,dy)||1));
   return [v.x+dx*k,v.y+dy*k,age<=0?0:1-e];
  }
  const positions=new Float32Array(indices.length*6),texcoords=new Float32Array(indices.length*4);
  let count=0;const forkFaces=[];let forkCorrection=0;const posed=new Float32Array(vertices.length*3);
  function emit(v,p,e){const d=transport(v,p,e),k=count++;positions[k*3]=d[0];positions[k*3+1]=d[1];positions[k*3+2]=1-e;texcoords[k*2]=v.x/W;texcoords[k*2+1]=v.y/H;}
  function edge(a,b,p){const t=(p-a.birth)/(b.birth-a.birth);return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,cx:a.cx+(b.cx-a.cx)*t,cy:a.cy+(b.cy-a.cy)*t,birth:p,fork:a.fork&&b.fork};}
  function validTriangle(k){const a=positions;return (a[k+3]-a[k])*(a[k+7]-a[k+1])-(a[k+4]-a[k+1])*(a[k+6]-a[k])<0;}
  function emitPosed(j){const k=count++,v=vertices[j];positions[k*3]=posed[j*3];positions[k*3+1]=posed[j*3+1];positions[k*3+2]=posed[j*3+2];texcoords[k*2]=v.x/W;texcoords[k*2+1]=v.y/H;}
  function frame(p,e=0){count=0;forkFaces.length=0;forkCorrection=0;if(p>0&&e<1){
   // Compute each shared vertex ONCE. Only triangles intersecting the live
   // apex need new edge intersections; established wood retains its topology.
   for(let j=0;j<vertices.length;j++){const v=vertices[j];if(!v||v.birth>=p)continue;const a=transport(v,p,e);posed[j*3]=a[0];posed[j*3+1]=a[1];posed[j*3+2]=a[2];}
   for(let i=0;i<indices.length;i+=3){const ia=indices[i],ib=indices[i+1],ic=indices[i+2],a=vertices[ia],b=vertices[ib],c=vertices[ic],ina=a.birth<p,inb=b.birth<p,inc=c.birth<p;
    if(!ina&&!inb&&!inc)continue;
    if(ina&&inb&&inc){emitPosed(ia);emitPosed(ib);emitPosed(ic);continue;}
    const tri=[a,b,c],poly=[];for(let j=0;j<3;j++){const a=tri[j],b=tri[(j+1)%3],ina=a.birth<p,inb=b.birth<p;if(ina)poly.push(a);if(ina!==inb)poly.push(edge(a,b,p));}
    for(let j=1;j<poly.length-1;j++){emit(poly[0],p,e);emit(poly[j],p,e);emit(poly[j+1],p,e);}
   }
  }
  // A shared cap may approach a tight fork. Bound its displacement instead
  // of deleting any born face or leaving holes. UV-identical points stay joined.
  let capPasses=0;
  while(capPasses<16){let folded=false;for(let k=0;k<count*3;k+=9){const a=positions;if((a[k+3]-a[k])*(a[k+7]-a[k+1])-(a[k+4]-a[k+1])*(a[k+6]-a[k])>.0001){folded=true;break;}}if(!folded)break;for(let k=0;k<count;k++){positions[k*3]=(positions[k*3]+texcoords[k*2]*W)*.5;positions[k*3+1]=(positions[k*3+1]+texcoords[k*2+1]*H)*.5;}capPasses++;}
  return {positions:positions.subarray(0,count*3),uv:texcoords.subarray(0,count*2),count,forkCorrection,capPasses};}
  // Retain every born face at this fork. Shared material coordinates receive
  // the same small correction when a concave bark fold would reverse a face.
  // This repairs the connection instead of culling triangles and leaving gaps.
  // Only inspect the early fork; skip immediately when its faces are sound.
  // Pin the patch boundary, keeping neighbouring trunk material stationary.
  function relaxFork(){
   let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
   for(const start of forkFaces){const k=start*3,a=positions,area=(a[k+3]-a[k])*(a[k+7]-a[k+1])-(a[k+4]-a[k+1])*(a[k+6]-a[k]);if(area<=1e-4)continue;for(let j=start;j<start+3;j++){const x=texcoords[j*2]*W,y=texcoords[j*2+1]*H;left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}}
   if(!Number.isFinite(left))return;left-=24;right+=24;top-=24;bottom+=24;
   const points=[],byUV=new Map(),faces=[];
   const key=k=>Math.round(texcoords[k*2]*W*1e6)+':'+Math.round(texcoords[k*2+1]*H*1e6);
   for(const start of forkFaces){const sx=texcoords[start*2]*W,sy=texcoords[start*2+1]*H;if(sx<left||sx>right||sy<top||sy>bottom)continue;const face=[];for(let k=start;k<start+3;k++){const id=key(k);let j=byUV.get(id);if(j===undefined){j=points.length;byUV.set(id,j);points.push({x:positions[k*3],y:positions[k*3+1],ox:positions[k*3],oy:positions[k*3+1],mass:texcoords[k*2]*W>=Math.min(1422,right-12)||texcoords[k*2]*W<=left+12||texcoords[k*2+1]*H<=Math.max(576,top+12)||texcoords[k*2+1]*H>=bottom-12?0:1});}face.push(j);}faces.push(face);}
   for(let pass=0;pass<480;pass++){let worst=0;for(const ids of faces){const a=points[ids[0]],b=points[ids[1]],c=points[ids[2]],area=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);if(area<=-1e-4)continue;worst=Math.max(worst,area);const g=[[b.y-c.y,c.x-b.x],[c.y-a.y,a.x-c.x],[a.y-b.y,b.x-a.x]],den=g.reduce((v,d,j)=>v+(d[0]*d[0]+d[1]*d[1])*points[ids[j]].mass,0);if(den<1e-12)continue;const q=1.5*(area+1e-4)/den;for(let j=0;j<3;j++){points[ids[j]].x-=q*g[j][0]*points[ids[j]].mass;points[ids[j]].y-=q*g[j][1]*points[ids[j]].mass;}}if(worst<1e-5)break;}
   for(const v of points)forkCorrection=Math.max(forkCorrection,Math.hypot(v.x-v.ox,v.y-v.oy));
   for(let k=0;k<count;k++){const j=byUV.get(key(k));if(j===undefined)continue;positions[k*3]=points[j].x;positions[k*3+1]=points[j].y;}
  }
  return {atlas:source,source,vertices,bindingVertices,uv:new Float32Array(uv),indices,transport,frame,arrival:(x,y)=>arrival(x,y)+.03,rgba,growth};
 }
 function gpuRenderer(target,mesh){
  const gl=target.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true});if(!gl)return null;
  function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
  const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,'attribute vec3 a_position;attribute vec2 a_uv;attribute float a_shade;varying vec2 v_uv;varying float v_alpha;varying float v_shade;void main(){gl_Position=vec4(a_position.x/768.0-1.0,1.0-a_position.y/512.0,0.0,1.0);v_uv=a_uv;v_alpha=a_position.z;v_shade=a_shade;}'));
  gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 v_uv;varying float v_alpha;varying float v_shade;uniform sampler2D u_paint;void main(){vec4 paint=texture2D(u_paint,v_uv);paint.rgb*=v_shade;gl_FragColor=paint*clamp(v_alpha,0.0,1.0);}'));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
  const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mesh.atlas);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const uvBuffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,uvBuffer);gl.bufferData(gl.ARRAY_BUFFER,mesh.uv,gl.STATIC_DRAW);const uvLoc=gl.getAttribLocation(prog,'a_uv');gl.enableVertexAttribArray(uvLoc);gl.vertexAttribPointer(uvLoc,2,gl.FLOAT,false,0,0);
  const posBuffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,posBuffer);gl.bufferData(gl.ARRAY_BUFFER,mesh.vertices.length*12,gl.DYNAMIC_DRAW);const posLoc=gl.getAttribLocation(prog,'a_position');gl.enableVertexAttribArray(posLoc);gl.vertexAttribPointer(posLoc,3,gl.FLOAT,false,0,0);
  const shadeLoc=gl.getAttribLocation(prog,'a_shade'),shadeBuffer=mesh.shade?gl.createBuffer():null;
  if(shadeBuffer){gl.bindBuffer(gl.ARRAY_BUFFER,shadeBuffer);gl.bufferData(gl.ARRAY_BUFFER,mesh.shade,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(shadeLoc);gl.vertexAttribPointer(shadeLoc,1,gl.FLOAT,false,0,0);}else{gl.disableVertexAttribArray(shadeLoc);gl.vertexAttrib1f(shadeLoc,1);}
  const large=mesh.vertices.length>65535;if(large&&!gl.getExtension('OES_element_index_uint'))throw Error('Tree mesh index extension unavailable');const indices=large?new Uint32Array(mesh.indices):new Uint16Array(mesh.indices),indexBuffer=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indexBuffer);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.viewport(0,0,W,H);
  return value=>{const positions=mesh.frame?value.positions:value;if(mesh.frame){gl.bindBuffer(gl.ARRAY_BUFFER,uvBuffer);gl.bufferData(gl.ARRAY_BUFFER,value.uv,gl.DYNAMIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,posBuffer);gl.bufferData(gl.ARRAY_BUFFER,positions,gl.DYNAMIC_DRAW);}gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindBuffer(gl.ARRAY_BUFFER,posBuffer);gl.bufferSubData(gl.ARRAY_BUFFER,0,positions);if(shadeBuffer){gl.bindBuffer(gl.ARRAY_BUFFER,shadeBuffer);gl.bufferSubData(gl.ARRAY_BUFFER,0,mesh.shade);}if(mesh.frame)gl.drawArrays(gl.TRIANGLES,0,value.count);else gl.drawElements(gl.TRIANGLES,indices.length,large?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,0);};
 }
 function compactMesh(mesh){const remap=new Int32Array(mesh.vertices.length);remap.fill(-1);const vertices=[],uv=[];mesh.indices=mesh.indices.map(i=>{if(remap[i]<0){remap[i]=vertices.length;vertices.push(mesh.vertices[i]);uv.push(mesh.uv[i*2],mesh.uv[i*2+1]);}return remap[i];});mesh.vertices=vertices;mesh.uv=new Float32Array(uv);return mesh;}
 function cpuRenderer(target,mesh){
  const ctx=target.getContext('2d');if(!ctx)return null;
  return value=>{const positions=mesh.frame?value.positions:value,indices=mesh.frame?Array.from({length:value.count},(_,i)=>i):mesh.indices,uv=mesh.frame?value.uv:mesh.uv;ctx.clearRect(0,0,W,H);for(let i=0;i<indices.length;i+=3){const ids=indices.slice(i,i+3),d=ids.map(j=>[positions[j*3],positions[j*3+1]]),s=ids.map(j=>[uv[j*2]*mesh.atlas.width,uv[j*2+1]*mesh.atlas.height]);const alpha=ids.reduce((sum,j)=>sum+positions[j*3+2],0)/3;if(alpha<=.002)continue;
   const [a,b,c]=s,den=a[0]*(b[1]-c[1])+b[0]*(c[1]-a[1])+c[0]*(a[1]-b[1]);if(Math.abs(den)<.0001)continue;
   const coeff=axis=>[(d[0][axis]*(b[1]-c[1])+d[1][axis]*(c[1]-a[1])+d[2][axis]*(a[1]-b[1]))/den,(d[0][axis]*(c[0]-b[0])+d[1][axis]*(a[0]-c[0])+d[2][axis]*(b[0]-a[0]))/den,(d[0][axis]*(b[0]*c[1]-c[0]*b[1])+d[1][axis]*(c[0]*a[1]-a[0]*c[1])+d[2][axis]*(a[0]*b[1]-b[0]*a[1]))/den];
   const x=coeff(0),y=coeff(1);ctx.save();ctx.beginPath();ctx.moveTo(...d[0]);ctx.lineTo(...d[1]);ctx.lineTo(...d[2]);ctx.closePath();ctx.clip();ctx.globalAlpha=alpha;if(mesh.shade)ctx.filter="brightness("+(ids.reduce((sum,j)=>sum+mesh.shade[j],0)/3)+")";ctx.setTransform(x[0],y[0],x[1],y[1],x[2],y[2]);ctx.drawImage(mesh.atlas,0,0);ctx.restore();}
  };
 }

 window.createLivingTreeWorld=function(stage){
  const rig=window.CLAASP_PAINTING_RIG,model=createPaintedTreeModel(rig),root=document.createElement('div');root.className='scene-story botanical-scene living-tree-scene';root.dataset.scene='neural';root.setAttribute('aria-hidden','true');root.style.cssText='display:none;background:#f6eedf';
  const image=role=>{const im=document.createElement('img');im.src='./story-neural-'+role+'.webp';im.alt='';im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';root.append(im);return im;};
  const city=image('plate');const layer=()=>{const c=canvas(W,H);c.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';root.append(c);return c;};
  const skyTarget=layer(),rearGardenTarget=layer(),rearCanopyTarget=layer(),woodTarget=layer(),twigs=layer(),connector=layer(),canopyLightTarget=layer(),canopyTarget=layer(),canopyCoreTarget=layer(),restoredStems=layer(),frontGardenTarget=layer(),groundTarget=layer(),restoredFlowers=layer(),lightTarget=layer(),subject=image('subject');stage.insertBefore(root,stage.querySelector('.world-veil'));
  let canopy=null,restoration=null,meshes=[],lastP=1,lastE=0,drawnP=-1,drawnE=-1,grown=1,exitGrowth=1,exiting=false;
  function draw(p,e){lastP=p;lastE=e;if(!meshes.length||p===drawnP&&e===drawnE)return;drawnP=p;drawnE=e;model.prepare(p,e);
   for(const item of meshes){if(item.mesh.frame){item.render(item.mesh.frame(p,model.span(e,.4,1)));continue;}let k=0;for(const v of item.mesh.vertices){const d=item.mesh.transport?item.mesh.transport(v,p,model.span(e,.4,1)):model.deform(v.part,v.bound);item.positions[k++]=d[0];item.positions[k++]=d[1];item.positions[k++]=d[2];}item.render(item.positions);}
   if(canopy)canopy.drawTwigs(twigs.getContext('2d'),p,model.span(e,.4,1));
   // Original lilies keep their painted petals and connected supporting stalks.
   // Complete ground plants have their own fixed roots and continuous stems.
   const ctx=connector.getContext('2d');ctx.clearRect(0,0,W,H);
   for(const part of model.parts.filter(p=>p.kind==='core')){
    const base=part.stalkBase||model.at(part.b,part.attach.s),q=model.span(p,part.stalkStart??part.start-.09,part.start),a=part.anchor;if(!q)continue;ctx.globalAlpha=(1-model.span(e,.25,1));
    ctx.beginPath();ctx.moveTo(...base);ctx.quadraticCurveTo(base[0]+(a[0]-base[0])*.4,base[1]+(a[1]-base[1])*.8,base[0]+(a[0]-base[0])*q,base[1]+(a[1]-base[1])*q);ctx.lineWidth=2.6;ctx.strokeStyle='#9d8755';ctx.stroke();ctx.lineWidth=1;ctx.strokeStyle='#d7bf81';ctx.stroke();
   }if(restoration){const fade=model.span(e,.4,1);restoration.drawStems(restoredStems.getContext('2d'),p,fade);restoration.drawLights(skyTarget.getContext('2d'),p,fade,'sky');restoration.drawLights(canopyLightTarget.getContext('2d'),p,fade,'canopy');restoration.drawLights(canopyCoreTarget.getContext('2d'),p,fade,'canopy-core');restoration.drawLights(lightTarget.getContext('2d'),p,fade,'ground');}root.dataset.meshProgress=p.toFixed(3);
  }
  const ready=Promise.all([load(rig.source),load('./story-neural-underpainting.webp'),load('./tree-continuous-leaves.webp'),load('./tree-ground-plants.webp'),load('./world-neural.png')]).then(([im,wood,leaf,plants,original])=>{
   const began=performance.now(),woody=prepareWood(wood),ground=flowerAccretion(compactMesh(preparePainting(im,model)));
   canopy=window.createTreeCanopy(leaf,woody);const garden=window.createGroundPlants(plants);restoration=window.createTreeRestoration(original,woody);
   for(const part of model.parts.filter(p=>p.kind==='petal'||p.kind==='core')){
    const [ax,ay]=part.anchor;let best=Infinity,point=[ax,ay];
    for(let y=Math.max(0,Math.floor(ay-220));y<Math.min(H,ay+221);y++)for(let x=Math.max(0,Math.floor(ax-220));x<Math.min(W,ax+221);x++){if(woody.rgba[(y*W+x)*4+3]<220)continue;const d=(x-ax)**2+(y-ay)**2;if(d<best){best=d;point=[x+.5,y+.5];}}
    part.stalkBase=point;part.stalkStart=woody.arrival(...point)+.015;part.start=Math.max(part.start,part.stalkStart+.07);part.end=Math.min(.98,part.start+.18);part.groundAttached=true;
   }
   for(const [target,mesh] of [[rearGardenTarget,garden.meshes.rear],[rearCanopyTarget,canopy.meshes.rear],[woodTarget,woody],[canopyTarget,canopy.meshes.front],[frontGardenTarget,garden.meshes.front],[groundTarget,ground],[restoredFlowers,restoration.mesh]])meshes.push({mesh,positions:new Float32Array(mesh.vertices.length*3),render:gpuRenderer(target,mesh)||cpuRenderer(target,mesh)});
   root.dataset.restoredLights=restoration.lights.length;root.dataset.restoredFlowers=restoration.flowers.length;root.dataset.renderer='tip-local-accretion';root.dataset.paintSource='continuous painted leaves + original branch composition + permanent wood';root.dataset.meshVertices=meshes.reduce((n,m)=>n+m.mesh.vertices.length,0);root.dataset.leafClusters=canopy.clusters.length;root.dataset.leafCount=canopy.leaves.length;root.dataset.groundPlants=garden.plants.length;root.dataset.ready='true';root.dataset.prepareMs=Math.round(performance.now()-began);draw(lastP,lastE);return true;
  }).catch(error=>{root.dataset.ready='error';console.error(error);return false;});
  function paint(phase,p){root.dataset.phase=phase;root.dataset.progress=p.toFixed(3);const entering=phase==='enter',e=entering?0:model.span(p,0,1);if(entering){grown=p;exiting=false;}else if(!exiting){exitGrowth=grown;exiting=true;}draw(entering?p:exitGrowth,e);city.style.opacity=entering?1:1-e;subject.style.opacity=entering?1:1-e;}
  function settle(){paint('enter',1);root.dataset.phase='settled';}
  function capture(ctx){ctx.save();ctx.fillStyle='#f6eedf';ctx.fillRect(0,0,W,H);for(const layer of root.children){if(layer.tagName==='IMG'&&!layer.complete)continue;ctx.globalAlpha=Number(layer.style.opacity||1);ctx.drawImage(layer,0,0,W,H);}ctx.restore();}
  return {id:'neural',cfg:{entry:2000,exit:300},root,city,subject,flora:[],blooms:[],stems:[],petals:[],paint,settle,ready,capture};
 };
})();

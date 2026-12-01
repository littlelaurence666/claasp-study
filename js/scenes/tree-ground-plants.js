/* Rooted stem-first growth on the original hand-painted silhouettes.
 * Every blade follows its own curved midrib; lateral tissue opens after the stem.
 * Full silhouettes and mature placement remain unchanged. */
(()=>{
 const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
 const layout=[
  [1,72,1048,430,-.16,'rear',.22], [2,80,1046,330,.20,'rear',.28],
  [3,34,1045,290,-.24,'rear',.31], [6,180,1050,215,.48,'rear',.33],
  [5,10,1060,585,.12,'front',.28], [4,40,1060,380,.22,'front',.32],
  [7,100,1055,255,.30,'front',.37],
  [1,1110,1045,480,-.12,'rear',.30], [0,1205,1050,390,-.28,'rear',.32],
  [2,1190,1045,345,.24,'rear',.35], [3,1020,1050,310,-.24,'rear',.38],
  [6,1125,1050,265,-.65,'rear',.37],
  [5,1475,1055,455,-.12,'front',.37], [4,1360,1060,285,-.38,'front',.39],
  [7,1030,1055,225,-.75,'front',.42]
 ];

 // Individual painted midribs replace the former common horizontal squeeze.
 // Data derives from the connected alpha silhouettes, including every branch.
 const clamp=t=>Math.max(0,Math.min(1,t));
 function development(q,birth,stem){const age=q-birth;if(age<=0)return {visible:false,width:0,blade:0};const blade=smooth((age-.12)/.32),width=stem*smooth(age/.035)+(1-stem)*blade;return {visible:true,width,blade};}
 window.createGroundPlants=function(image){
  const plants=layout.map(([variant,x,y,height,angle,depth,start],id)=>{const box=window.CLAASP_GROUND_ATLAS[variant],rig=window.CLAASP_GROUND_RIG[variant];return {id,variant,x,y,height,angle,c:Math.cos(angle),s:Math.sin(angle),depth,start,end:start+.42,box,rig,scale:height/(box.b-box.y),posed:new Float32Array(rig.vertices.length*3)};});
  function point(plant,v,q){const d=development(q,v[4],v[5]),sx=d.width===1?v[0]:v[2]+(v[0]-v[2])*d.width,sy=d.width===1?v[1]:v[3]+(v[1]-v[3])*d.width,lx=(sx-plant.box.anchor)*plant.scale,ly=(sy-plant.box.b)*plant.scale;return [plant.x+lx*plant.c-ly*plant.s,plant.y+lx*plant.s+ly*plant.c,d.visible?1:0];}
  function meshFor(depth){const list=plants.filter(p=>p.depth===depth),max=list.reduce((n,p)=>n+p.rig.indices.length*2,0),positions=new Float32Array(max*3),uv=new Float32Array(max*2);let count=0;
   function emit(plant,v,q,e){const p=point(plant,v,q),k=count++;positions[k*3]=p[0];positions[k*3+1]=p[1];positions[k*3+2]=1-e;uv[k*2]=v[0]/image.width;uv[k*2+1]=v[1]/image.height;}
   function emitPosed(plant,j,e){const k=count++,v=plant.rig.vertices[j],a=plant.posed;positions[k*3]=a[j*3];positions[k*3+1]=a[j*3+1];positions[k*3+2]=1-e;uv[k*2]=v[0]/image.width;uv[k*2+1]=v[1]/image.height;}
   function edge(a,b,q){const t=(q-a[4])/(b[4]-a[4]),v=a.map((n,i)=>n+(b[i]-n)*t);v[4]=q;return v;}
   function valid(k){const a=positions;return (a[k+3]-a[k])*(a[k+7]-a[k+1])-(a[k+4]-a[k+1])*(a[k+6]-a[k])<0;}
   function frame(p,e=0){count=0;if(e<1)for(const plant of list){const q=clamp((p-plant.start)/(plant.end-plant.start));if(q<=0)continue;const {vertices,indices}=plant.rig;
    for(let j=0;j<vertices.length;j++){const v=vertices[j];if(v[4]>=q)continue;const a=point(plant,v,q);plant.posed.set(a,j*3);}
    for(let i=0;i<indices.length;i+=3){const ia=indices[i],ib=indices[i+1],ic=indices[i+2],a=vertices[ia],b=vertices[ib],c=vertices[ic],aa=a[4]<q,bb=b[4]<q,cc=c[4]<q;if(!aa&&!bb&&!cc)continue;
    if(aa&&bb&&cc){const k=count;emitPosed(plant,ia,e);emitPosed(plant,ib,e);emitPosed(plant,ic,e);if(!valid(k*3))count=k;continue;}
    const tri=[a,b,c],poly=[];for(let j=0;j<3;j++){const a=tri[j],b=tri[(j+1)%3],aa=a[4]<q,bb=b[4]<q;if(aa)poly.push(a);if(aa!==bb)poly.push(edge(a,b,q));}
    for(let j=1;j<poly.length-1;j++){const k=count;emit(plant,poly[0],q,e);emit(plant,poly[j],q,e);emit(plant,poly[j+1],q,e);if(!valid(k*3))count=k;}
    }
   }return {positions:positions.subarray(0,count*3),uv:uv.subarray(0,count*2),count};}
   return {atlas:image,vertices:[],uv:new Float32Array(0),indices:[],frame};
  }
  return {plants,point,development,meshes:{rear:meshFor('rear'),front:meshFor('front')}};
 };
})();

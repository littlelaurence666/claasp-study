/* Pure deformation model. Mature vertices return exactly to the original painting. */
(()=>{
 const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x);},span=(x,a,b)=>smooth((x-a)/(b-a));
 const mix=(a,b,t)=>a+(b-a)*t,rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
 function inverse(x){let a=0,b=1;for(let i=0;i<18;i++){const m=(a+b)/2;if(smooth(m)<x)a=m;else b=m;}return (a+b)/2;}
 function curve(points){const samples=[],lengths=[0];let total=0;
  for(let i=0;i<points.length-1;i++)for(let k=0;k<16;k++){
   const t=k/16,a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)];
   const v=[0,1].map(j=>.5*((2*b[j])+(-a[j]+c[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(-a[j]+3*b[j]-3*c[j]+d[j])*t*t*t));
   if(samples.length){total+=Math.hypot(v[0]-samples.at(-1)[0],v[1]-samples.at(-1)[1]);lengths.push(total);}samples.push(v);
  }const end=points.at(-1);total+=Math.hypot(end[0]-samples.at(-1)[0],end[1]-samples.at(-1)[1]);samples.push(end);lengths.push(total);
  return {samples,lengths:lengths.map(v=>v/total),total};
 }
 function nearest(b,x,y){let best=Infinity,out;const pts=b.curve.samples,ts=b.curve.lengths;
  for(let i=0;i<pts.length-1;i++){const a=pts[i],c=pts[i+1],dx=c[0]-a[0],dy=c[1]-a[1],t=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)),px=a[0]+dx*t,py=a[1]+dy*t,dist=(px-x)**2+(py-y)**2;if(dist<best){best=dist;out={s:mix(ts[i],ts[i+1],t),x:px,y:py,ox:x-px,oy:y-py,angle:Math.atan2(dy,dx),dist};}}
  return out;
 }
 function at(b,s){s=clamp(s);const ts=b.curve.lengths,ps=b.curve.samples;let i=1;while(i<ts.length-1&&ts[i]<s)i++;const t=(s-ts[i-1])/(ts[i]-ts[i-1]);return [mix(ps[i-1][0],ps[i][0],t),mix(ps[i-1][1],ps[i][1],t)];}

 window.createPaintedTreeModel=function(rig){
  const branches=rig.branches.map(([id,parent,start,end,points])=>({id,parent,start,end,points,curve:curve(points),q:0})),map=Object.fromEntries(branches.map(b=>[b.id,b]));
  // Growth is accretive: completed wood never moves again. Only the live tip
  // extends along its centreline and thickens locally behind that tip.
  branches.forEach(b=>{if(b.parent){b.parent=map[b.parent];b.attach=nearest(b.parent,...b.points[0]);b.start=Math.max(b.start,b.parent.start+(b.parent.end-b.parent.start)*inverse(Math.min(1,b.attach.s+.1)));b.end=Math.max(b.end,b.start+.15);}});
  const latest=Math.max(...branches.map(b=>b.end));for(const b of branches){b.start*=.72/latest;b.end*=.72/latest;}
  const parts=branches.map((b,i)=>({kind:'branch',b,id:i,start:b.start,end:b.end}));
  function schedule(part,delay=0){const b=part.b;part.attach=nearest(b,...part.anchor);part.start=b.start+(b.end-b.start)*inverse(Math.min(1,part.attach.s+.095))+.015+Math.max(0,delay);part.end=Math.min(.96,part.start+.18+(part.id%5)*.009);part.angle=Math.atan2(part.tip[1]-part.anchor[1],part.tip[0]-part.anchor[0]);part.length=Math.hypot(part.tip[0]-part.anchor[0],part.tip[1]-part.anchor[1]);}
  rig.leaves.forEach((l,i)=>{const part={...l,anchor:[...l.anchor],tip:[...l.tip],id:parts.length,kind:'leaf',b:map[l.branch],curveSign:i%3===0?-1:1,variation:Math.sin(i*2.71)};schedule(part,l.delay);parts.push(part);});
  const flowers=[];rig.flowers.forEach((f,j)=>{const group=[];f.tips.forEach((tip,i)=>{const part={...f,id:parts.length,kind:'petal',b:map[f.branch],tip,curveSign:i%2?1:-1,variation:Math.sin(j*7+i),flower:j,petal:i};schedule(part);part.start=Math.max(part.start,.58+i*.014);part.end=Math.min(.96,part.start+.22);parts.push(part);group.push(part);});const core={...f,id:parts.length,kind:'core',b:map[f.branch],tip:[f.anchor[0],f.anchor[1]-20],curveSign:1,variation:0,flower:j};schedule(core);core.start=.62;core.end=.9;parts.push(core);flowers.push({definition:f,petals:group,core});});
  let progress=0,exit=0;
  function branchPoint(b,v){
   if(!b.q)return [b.points[0][0],b.points[0][1],0];
   const q=b.q,s=v.s,tip=.085,taper=span(q,s-tip,s+tip),front=Math.min(s,q),c=at(b,front);
   // No whole-tree scale, sway, shifting roots, or last-frame override.
   return [c[0]+v.ox*taper,c[1]+v.oy*taper+exit*s*s*14,s<=q?1:0];
  }
  function prepare(p,e=0){progress=clamp(p);exit=e;for(const b of branches)b.q=span(progress,b.start,b.end)*(1+.085);for(const part of parts){part.q=span(progress,part.start,part.end);if(part.kind!=='branch'){part.ax=part.anchor[0];part.ay=part.anchor[1];part.ready=(part.woodAttached||part.groundAttached)?1:span(part.b.q,part.attach.s,part.attach.s+.085);}}}
  function bind(part,x,y){if(part.kind==='branch')return {x,y,v:nearest(part.b,x,y)};const d=rot(x-part.anchor[0],y-part.anchor[1],-part.angle);return {x,y,lx:d[0],ly:d[1]};}
  function deform(part,v){
   if(part.kind==='branch'){const d=branchPoint(part.b,v.v);d[2]*=1-span(exit,.45,1);return d;}
   if(!part.q)return [part.ax,part.ay,0];
   const q=part.q,open=smooth(q),stem=part.length*(part.kind==='leaf'?.27:0),blade=Math.max(1,part.length-stem),along=Math.max(0,v.lx-stem),u=along/blade;
   const curl=(1-open)**(part.curlPower||1.35)*(part.kind==='petal'?.3:(part.curlStrength||2.15))*part.curveSign,theta=curl*u;
   const cx=v.lx<=stem?v.lx:stem+(Math.abs(curl)<1e-5?along:blade*Math.sin(theta)/curl),cy=v.lx<=stem?0:(Math.abs(curl)<1e-5?0:blade*(1-Math.cos(theta))/curl);
   const localOpen=part.woodAttached?span(q,(part.unfoldDelay||.1)*Math.max(0,u),1):open;
   const width=v.lx<stem?1:(part.kind==='petal'?(.78+.22*open):(.18+.82*localOpen)),side=v.ly*width,d=rot(cx-Math.sin(theta)*side,cy+Math.cos(theta)*side,part.angle);
   // The petiole attachment is invariant throughout opening; no hinge rotation
   // of the complete leaf and no detached paint fragments.
   return [part.ax+d[0],part.ay+d[1]+exit*exit*Math.max(0,v.lx/part.length)*18,span(q,0,.045)*part.ready*(1-span(exit,.25,1))];
  }
  function reanchor(part,point){const dx=point[0]-part.anchor[0],dy=point[1]-part.anchor[1];part.anchor=[...point];part.tip=[part.tip[0]+dx,part.tip[1]+dy];schedule(part);}
  return {branches,parts,flowers,nearest,prepare,bind,deform,at,span,reanchor};
 };
})();

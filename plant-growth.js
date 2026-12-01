/* Root-to-tip travel time follows the actual connected painted silhouettes.
 * No plant image is translated, scaled, stretched or tiled during entry. */
(()=>{
 const NS='http://www.w3.org/2000/svg';let serial=0;
 window.createPlantGrowth=function(root,id,elements){
  const key='plant-growth-'+id+'-'+(++serial),defs=root.querySelector('defs');
  const filter=document.createElementNS(NS,'filter');filter.id=key+'-threshold';filter.setAttribute('color-interpolation-filters','sRGB');filter.setAttribute('x','0');filter.setAttribute('y','0');filter.setAttribute('width','100%');filter.setAttribute('height','100%');
  filter.innerHTML='<feComponentTransfer>'+['R','G','B'].map(c=>'<feFunc'+c+' type="linear" slope="-64" intercept="0"/>').join('')+'</feComponentTransfer>';defs.append(filter);
  const mask=document.createElementNS(NS,'mask');mask.id=key;mask.setAttribute('maskUnits','userSpaceOnUse');mask.setAttribute('x','0');mask.setAttribute('y','0');mask.setAttribute('width','1536');mask.setAttribute('height','1024');mask.style.maskType='luminance';
  mask.innerHTML='<image href="./growth-'+id+'.png" width="1536" height="1024" preserveAspectRatio="none" filter="url(#'+key+'-threshold)"/>';defs.append(mask);
  const channels=[...filter.querySelectorAll('feFuncR,feFuncG,feFuncB')];
  const links=document.createElementNS(NS,'g');links.setAttribute('fill','none');links.setAttribute('stroke',id==='analysis'?'#77718d':id==='neural'?'#72845b':'#927554');links.setAttribute('stroke-width','1.8');links.setAttribute('stroke-linecap','round');links.setAttribute('opacity','0');links.innerHTML=(window.CLAASP_GROWTH_ATTACHMENTS?.[id]||[]).map(a=>'<path d="'+a.d+'" pathLength="1" stroke-dasharray="1"/>').join('');root.append(links);
  const clear=()=>{links.setAttribute('opacity','0');elements.forEach(el=>{el.removeAttribute('mask');delete el.dataset.growth;});};
  return {paint(p){links.setAttribute('opacity','0.65');links.querySelectorAll('path').forEach(el=>el.style.strokeDashoffset=1-Math.min(1,p/.12));channels.forEach(c=>c.setAttribute('intercept',(p*64).toFixed(4)));elements.forEach(el=>{el.setAttribute('mask','url(#'+key+')');el.removeAttribute('transform');el.setAttribute('opacity','1');el.dataset.growth='root-to-tip';});},clear,settle(){clear();links.setAttribute('opacity','.65');links.querySelectorAll('path').forEach(el=>el.style.strokeDashoffset=0);}};
 };
})();

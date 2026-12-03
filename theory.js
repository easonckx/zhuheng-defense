const theoryDeck=(()=>{
 const $=s=>document.querySelector(s), svg=$('#theory-graph'), stats=$('.field-stats'), root=$('#theory'), reduce=matchMedia('(prefers-reduced-motion:reduce)'), portrait=matchMedia('(orientation:portrait)');
 const ns='http://www.w3.org/2000/svg';
 function el(parent,type,attrs={},text=''){const v=document.createElementNS(ns,type);Object.entries(attrs).forEach(([k,x])=>v.setAttribute(k,x));if(text)v.textContent=text;parent.append(v);return v}
 function txt(g,x,y,t,size=28,anchor='middle',cls=''){return el(g,'text',{x,y,'font-size':size,'text-anchor':anchor,class:cls},t)}
 function line(g,x,y,X,Y,arrow=false,dashed=false){return el(g,'path',{d:'M'+x+' '+y+'L'+X+' '+Y,fill:'none',stroke:'#6d8d91','stroke-width':2,'marker-end':arrow?'url(#th-arrow)':'none','stroke-dasharray':dashed?'6 6':'none'})}
 const dim=[
 ['创新链','技术成果如何转化为企业的生产能力？','研发与验证','#194778','M-13 0a13 13 0 1 1 22 9l-4 6h-10l-4-6z M-5 20h10'],
 ['生产链','订单或设备有变，企业怎样调整排产、按期交付？','工艺与生产组织','#246653','M-18 15V-2l12-8v9l11-8v9h6v-17h6v32z M-11 7h4m6 0h4'],
 ['价值链','生产改善如何让客户受益，并带来经营回报？','客户需求与经营回报','#835525','M-17 16h34 M-13 10V2m11 8V-4m11 14V-11 M-16-4l10-8 9 2 13-11'],
 ['区域协同','外部资源如何转化为本地企业的能力？','资源合作与适配','#496782','M-16-8h25l-6-6m6 6-6 6 M16 9H-9l6-6m-6 6 6 6'],
 ['开放协同','海外市场的需求和规则，如何影响企业决策与发展？','海外市场与规则','#306d76','M-18 0a18 18 0 1 0 36 0a18 18 0 1 0-36 0 M-17 0h34 M0-18c-13 10-13 26 0 36 13-10 13-26 0-36']
 ];
 const decisions=['转型条件如何判断？','产业链影响如何预判？','国际化路径如何选择？'];
 const triSubs=['资金、工艺、人员与订单','上下游变化与交付、回款','出口、渠道合作与本地经营'];
 const defs=el(svg,'defs'),mark=el(defs,'marker',{id:'th-arrow',markerWidth:8,markerHeight:8,refX:6,refY:4,orient:'auto'});el(mark,'path',{d:'M1 1L7 4 1 7',fill:'none',stroke:'#6d8d91'});
 const layer=el(svg,'g'),edges=el(svg,'g'),inside=el(svg,'g'),marks=el(svg,'g'),question=el(svg,'g');
 const paths=dim.map(()=>el(edges,'line',{stroke:'#87a1a7','stroke-width':3,'stroke-linecap':'round'}));
 const faces=dim.map(d=>{const g=el(marks,'g');el(g,'circle',{r:36,fill:d[3],stroke:'#fff','stroke-width':3});el(g,'path',{d:d[4],stroke:'white',fill:'none','stroke-width':2.6,'stroke-linecap':'round','stroke-linejoin':'round'});const title=txt(g,0,75,d[0],35,'middle','node-name'),sub=txt(g,0,105,d[2],22);return {g,title,sub}});
 let step=0,active=false,frame=0,countFrame=0,state=null,small=false;
 const groupOpacity=(g,x)=>{g.setAttribute('opacity',x);g.style.pointerEvents='none'};
 function geometry(){
  small=portrait.matches;svg.setAttribute('viewBox',small?'0 0 670 850':'0 0 1600 650');
  return small?{c:[335,342],p:[[335,78],[521,283],[477,586],[194,586],[145,283]],l:[[143,355],[335,355],[526,355],[121,658],[121,90]],t:[[335,118],[162,525],[503,525]]}
              :{c:[800,276],p:[[800,60],[1190,228],[1050,502],[550,502],[410,228]],l:[[510,271],[845,271],[1185,271],[385,504],[385,77]],t:[[800,70],[396,430],[1204,430]]};
 }
 function layerArt(L){
  layer.replaceChildren();const w=small?660:1540,left=small?5:30;
  const bands=small?[[14,182,'#e6edef'],[228,324,'#e6eee8'],[577,210,'#e6ebf1']]:[[9,155,'#e6edef'],[187,238,'#e6eee8'],[451,178,'#e6ebf1']];
  bands.forEach(([y,h,fill],i)=>{el(layer,'rect',{x:left,y,width:w,height:h,rx:8,fill});txt(layer,left+(small?20:35),y+(small?33:57),['外部作用','内部转化','空间连接'][i],small?23:33,'start','node-name');if(!small)txt(layer,left+35,y+100,['全球价值链','链环创新与价值创造','区域创新与吸收能力'][i],22,'start')});
  if(small){
   txt(layer,425,98,'技术来源 · 供应网络与标准',25);txt(layer,425,141,'国际市场与合作方式',25);
   line(layer,200,351,277,351,true);line(layer,392,351,465,351,true);
   txt(layer,335,302,'工程转化　　　　 产品与服务',22);txt(layer,335,505,'← 需求与使用反馈',25);
   txt(layer,420,671,'北京创新资源 ⇄ 哈尔滨制造场景',22);txt(layer,420,717,'识别、消化、转化、利用',22);
   line(layer,335,197,335,225,true);line(layer,335,577,335,555,true);
  }else{
   ['技术与知识来源','供应网络与标准','国际市场与合作方式'].forEach((v,i)=>txt(layer,672+i*325,99,v,31));
   line(layer,575,269,778,269,true);line(layer,910,269,1118,269,true);txt(layer,675,245,'工程转化',24);txt(layer,1015,245,'产品与服务',24);
   el(layer,'path',{d:'M1185 383v15H510v-13',fill:'none',stroke:'#5a8680','stroke-width':2,'stroke-dasharray':'6 5','marker-end':'url(#th-arrow)'});txt(layer,845,392,'需求与使用反馈',20);
   txt(layer,678,536,'北京创新资源',30);txt(layer,1250,536,'哈尔滨制造场景',30);line(layer,786,524,1110,524,true);line(layer,1110,544,786,544,true,true);
   txt(layer,950,505,'资源合作与适配',23);txt(layer,950,588,'吸收能力 · 识别、消化、转化、利用',24);
   [510,845,1185].forEach(x=>line(layer,x,164,x,185,true));[510,1185].forEach(x=>line(layer,x,450,x,427,true));
  }
 }
 function pose(n,G){
  const layered=n===10,tri=n>=11,seen=Math.floor((n+1)/2),focus=n<10&&n%2===0?n/2:-1;
  const pts=dim.map((_,i)=>{
   let xy,scale=1,a=1;
   if(layered){xy=G.l[i];scale=small?.84:.90}
   else if(tri){xy=G.t[[0,1,2,1,2][i]];a=i<3?1:0;scale=small?.86:1.08}
   else if(i===focus){xy=G.c;scale=small?1.35:1.78}
   else {xy=G.p[i];a=i<seen?1:0;scale=small?.83:.94;if(!a)xy=G.c}
   return [...xy,scale,a]
  });
  const links=dim.map((_,i)=>{if(layered)return 0;if(tri)return i===0||i===1||i===4?1:0;return i+1<seen||seen===5?1:0});
  return {pts,links,layer:+layered,core:+(tri||n===9),q:+(focus>=0)};
 }
 function blend(a,b,t){const mix=(u,v)=>u+(v-u)*t;return {pts:a.pts.map((p,i)=>p.map((x,j)=>mix(x,b.pts[i][j]))),links:a.links.map((x,i)=>mix(x,b.links[i])),layer:mix(a.layer,b.layer),core:mix(a.core,b.core),q:mix(a.q,b.q)}}
 function draw(s){state=s;faces.forEach(({g},i)=>{const [x,y,z,a]=s.pts[i];g.setAttribute('transform','translate('+x+' '+y+') scale('+z+')');groupOpacity(g,a);
  const line=paths[i],other=s.pts[(i+1)%5];Object.entries({x1:x,y1:y,x2:other[0],y2:other[1],opacity:s.links[i]}).forEach(([k,v])=>line.setAttribute(k,v))});
  groupOpacity(layer,s.layer);groupOpacity(inside,s.core);groupOpacity(question,s.q)
 }
 function textAt(n,G){
  let f=n<10&&n%2===0?n/2:-1;faces.forEach(({title,sub},i)=>{
   title.textContent=n===11&&i<3?decisions[i]:dim[i][0];title.setAttribute('font-size',n===11?(small?30:36):35);
   sub.textContent=n===11&&i<3?triSubs[i]:dim[i][2];
   sub.setAttribute('font-size',small?21:22);sub.setAttribute('opacity',f===i?'0':'1')
  });
  inside.replaceChildren();const x=G.c[0],y=(small?370:286);txt(inside,x,y,n===11?'企业转型决策':'三链循环',small?43:49,'middle','core-name');
  txt(inside,x,y+43,n===11?'比较可行的经营方案':'区域协同 · 开放协同',small?23:27);
  if(f>=0){question.replaceChildren();const val=dim[f][1], split=small&&val.length>17?(val.includes('，')?val.indexOf('，')+1:Math.ceil(val.length/2)):0;
   const lines=split?[val.slice(0,split),val.slice(split)]:[val];lines.forEach((v,j)=>txt(question,G.c[0],G.c[1]+(small?160:183)+j*43,v,small?30:43))
  }
  $('#theory-eyebrow').textContent=n<10?'理论框架　/　三链与两协同':n===10?'理论框架　/　作用机制':n===11?'企业场景　/　转型决策':'实践调研　/　北京 · 哈尔滨';
  $('#theory-title').textContent=n<10?'理解企业转型，要从哪五个维度看？':n===10?'以三链循环为主干，研究开放与区域条件':n===11?'企业转型，需要回答三个相互关联的问题':'带着这些问题，我们走进北京和哈尔滨';
  $('#graph-description').textContent=f>=0?dim[f][0]+'。'+dim[f][1]:n===10?'外部作用、内部转化、空间连接。':n===11?decisions.join(' '):'创新链、生产链、价值链、区域协同、开放协同。';
 }
 function counts(animated){cancelAnimationFrame(countFrame);const start=performance.now(),els=[...stats.querySelectorAll('[data-count]')];
  const run=now=>{const p=animated?Math.min(1,(now-start)/950):1;els.forEach(e=>e.textContent=Math.round(+e.dataset.count*(1-(1-p)**3)));if(p<1)countFrame=requestAnimationFrame(run)};run(start)}
 function paint(n,animate=true){
  cancelAnimationFrame(frame);cancelAnimationFrame(countFrame);const before=state;step=n;root.dataset.step=n;
  const G=geometry();layerArt(G);textAt(n,G);stats.hidden=n!==12;svg.style.display=n===12?'none':'block';
  if(n===12){counts(animate&&!reduce.matches);return}
  const target=pose(n,G);
  if(!animate||!before||reduce.matches){draw(target);return}
  const start=performance.now(),duration=n>=9?760:600;
  function run(now){const t=Math.min(1,(now-start)/duration);draw(blend(before,target,t*t*(3-2*t)));if(t<1)frame=requestAnimationFrame(run)}
  run(start)
 }
 function enter(){active=true;paint(0,false)}
 function close(){active=false;cancelAnimationFrame(frame);cancelAnimationFrame(countFrame)}
 function move(dir){if(!active||step+dir<0||step+dir>12)return false;paint(step+dir);return true}
 portrait.addEventListener('change',()=>{if(active)paint(step,false)});
 let saved=0;addEventListener('beforeprint',()=>{saved=step;paint(10,false)});addEventListener('afterprint',()=>{if(active)paint(saved,false)});
 return {enter,close,move};
})();

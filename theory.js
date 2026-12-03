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
 const defs=el(svg,'defs');
 const gradient=el(defs,'linearGradient',{id:'th-wash',x2:'100%',y2:'100%'});el(gradient,'stop',{offset:'0%','stop-color':'#e1eded'});el(gradient,'stop',{offset:'100%','stop-color':'#f0e9da'});
 dim.forEach((d,i)=>{const g=el(defs,'linearGradient',{id:'th-node-'+i,x2:'100%',y2:'65%'});el(g,'stop',{offset:'0%','stop-color':['#dce7f2','#d9eae1','#f3e7d4','#e0e8ed','#dcecef'][i]});el(g,'stop',{offset:'85%','stop-color':'#fffdf8'})});
 const layer=el(svg,'g',{'data-layer':'framework'}), skin=el(svg,'polygon',{fill:'url(#th-wash)'}),edges=el(svg,'g',{'data-layer':'edges'}),inside=el(svg,'g'),marks=el(svg,'g',{'data-layer':'nodes'}),question=el(svg,'g');
 const pairs=[[0,1],[1,2],[2,3],[3,4],[4,0],[2,0],[3,0]];
 const routes=pairs.map(()=>{const g=el(edges,'g'),path=el(g,'path',{fill:'none',stroke:'#718d96','stroke-width':2.5,'stroke-linecap':'round'}),dots=[0,1].map(()=>el(g,'circle',{r:3.5,fill:'#708b93'}));return {g,path,dots}});
 const plateRadius=16;
 const faces=dim.map((d,i)=>{const g=el(marks,'g'),plate=el(g,'rect',{rx:plateRadius,fill:'url(#th-node-'+i+')',stroke:d[3],'stroke-opacity':.47,'stroke-width':1.7});
  const badge=el(g,'g');el(badge,'circle',{r:23,fill:d[3]});el(badge,'path',{d:d[4],stroke:'white',fill:'none','stroke-width':3.1,'stroke-linecap':'round','stroke-linejoin':'round',transform:'scale(.69)'});
  const label=el(g,'g'),a=txt(label,0,-4,d[0],30,'start','node-name'),b=txt(label,0,23,d[2],17,'start');b.style.fill='#476172';
  const decision=el(g,'g');txt(decision,0,-4,decisions[i]||'',27,'start','node-name');txt(decision,0,23,triSubs[i]||'',18,'start');return {g,plate,badge,label,decision};
 });
 let step=0,active=false,frame=0,countFrame=0,state=null,small=false,layoutMode=null;
 const groupOpacity=(g,x)=>{g.setAttribute('opacity',x);g.style.pointerEvents='none'};
 function geometry(){
  small=portrait.matches;svg.setAttribute('viewBox',small?'0 0 670 850':'0 0 1600 650');
  return small?{c:[335,344],p:[[335,99],[548,292],[477,590],[192,590],[122,292]],l:[[112,365],[335,365],[558,365],[112,686],[112,112]],t:[[335,107],[159,578],[511,578]]}
              :{c:[800,274],p:[[800,70],[1245,232],[1090,524],[510,524],[355,232]],l:[[492,287],[896,287],[1299,287],[492,521],[492,94]],t:[[800,69],[372,493],[1228,493]]};
 }
 function layerArt(G){
  layer.replaceChildren();
  const rows=small?[[14,192],[237,300],[563,218]]:[[11,159],[190,232],[448,175]];
  rows.forEach(([y,h],i)=>{const x=small?5:16,w=small?660:1568;
   el(layer,'rect',{x,y,width:w,height:h,rx:small?12:14,fill:['#e5edee','#203d49','#eee8db'][i]});
   const side=el(layer,'g');const cx=small?32:61,cy=y+(small?31:49);
   el(side,'circle',{cx,cy,r:small?14:18,fill:['#456476','#245950','#785f3e'][i]});const num=txt(side,cx,cy+(small?6:7),'0'+(i+1),small?16:19);num.style.fill='white';
   if(i===1)side.classList.add('th-inverse');txt(side,cx+(small?24:32),cy+(small?8:13),['外部作用','内部转化','空间连接'][i],small?24:34,'start','node-name');
   if(!small){txt(side,45,cy+62,['全球价值链','创新、生产与价值创造','区域创新与吸收能力'][i],21,'start');line(side,281,y+24,281,y+h-24)}
  });
  if(small){
   txt(layer,445,108,'技术来源 · 供应网络与标准',23);txt(layer,445,146,'国际市场与合作方式',23);
   txt(layer,222,312,'工程转化',18).classList.add('th-inverse');txt(layer,448,312,'产品与服务',18).classList.add('th-inverse');
   txt(layer,335,469,'需求与使用反馈',22).classList.add('th-inverse');
   txt(layer,461,677,'北京创新资源 ⇄ 哈尔滨制造场景',22);txt(layer,461,722,'资源合作与适配',22);
  }else{
   ['技术与知识来源','供应网络与标准','国际市场与合作方式'].forEach((v,i)=>{const x=685+i*292;el(layer,'circle',{cx:x,cy:94,r:4,fill:'#547781'});txt(layer,x+16,104,v,27,'start')});
   txt(layer,695,261,'工程转化',22).classList.add('th-inverse');txt(layer,1097,261,'产品与服务',22).classList.add('th-inverse');txt(layer,900,375,'需求与使用反馈',22).classList.add('th-inverse');
   txt(layer,717,521,'北京创新资源',29);txt(layer,1330,521,'哈尔滨制造场景',29);
   line(layer,824,505,1195,505).setAttribute('marker-end','url(#th-flow)');line(layer,1195,529,824,529,false,true).setAttribute('marker-end','url(#th-flow)');txt(layer,1006,489,'资源合作与适配',22);txt(layer,1006,583,'识别、消化、转化、利用',23);
  }
 }
 const feedback=el(edges,'path',{fill:'none',stroke:'#b4d6ce','stroke-width':2,'stroke-dasharray':'5 6'});
 const arrow=el(defs,'marker',{id:'th-flow',markerWidth:7,markerHeight:7,refX:6,refY:3.5,orient:'auto'});el(arrow,'path',{d:'M1 1L6 3.5 1 6',fill:'none',stroke:'#86a79e','stroke-width':1.2});feedback.setAttribute('marker-end','url(#th-flow)');
 function pose(n,G){
  const layered=n===10,tri=n>=11,seen=Math.floor((n+1)/2),focus=n<10&&n%2===0?n/2:-1;
  const pts=dim.map((_,i)=>{let xy,s=small?.82:1,a=1;
   if(layered){xy=G.l[i];s=small?.79:1}
   else if(tri){xy=G.t[[0,1,2,1,2][i]];a=i<3?1:0;s=small?.9:1.09}
   else if(i===focus){xy=G.c;s=small?1.20:1.62}
   else {xy=i<seen?G.p[i]:G.c;a=i<seen?1:0}
   return [...xy,s,a,tri&&i<3?1:0];
  });
  const links=pairs.map(([i,j],k)=>layered?+([0,1,4,6].includes(k)):tri?+([0,1,5].includes(k)):+(k<5&&i<seen&&j<seen));
  return {pts,links,layer:+layered,core:+(tri||n===9),q:+(focus>=0),area:+(n===9||tri)};
 }
 const clip=t=>Math.min(1,Math.max(0,t)),mix=(a,b,t)=>a+(b-a)*t;
 function blend(a,b,t){
  const travel=d3.easeCubicInOut(t), enter=d3.easeCubicOut(clip((t-.27)/.73)),exit=d3.easeCubicOut(clip(t/.52));
  const fade=(x,y)=>mix(x,y,y>x?enter:exit);
  return {pts:a.pts.map((p,i)=>{const q=b.pts[i],dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy)||1,arc=Math.min(42,len*.07)*Math.sin(Math.PI*travel)*(i%2?-1:1);
   return [mix(p[0],q[0],travel)-dy/len*arc,mix(p[1],q[1],travel)+dx/len*arc,mix(p[2],q[2],travel),fade(p[3],q[3]),mix(p[4],q[4],travel)]}),
   links:a.links.map((v,i)=>fade(v,b.links[i])),layer:fade(a.layer,b.layer),core:fade(a.core,b.core),q:fade(a.q,b.q),area:fade(a.area,b.area)};
 }
 function box(p){return [mix(118,small?166:184,p[4]),mix(38,43,p[4])]}
 // Intersect a ray with the actual rounded plate, in its current transformed coordinates.
 function port(p,dx,dy){const len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len,[hw,hh]=box(p),r=plateRadius;
  let lo=0,hi=Math.hypot(hw,hh);
  for(let j=0;j<14;j++){const m=(lo+hi)/2,x=Math.abs(ux*m)-hw+r,y=Math.abs(uy*m)-hh+r;
   if(Math.hypot(Math.max(x,0),Math.max(y,0))+Math.min(Math.max(x,y),0)>r)hi=m;else lo=m}
  return [p[0]+ux*lo*p[2],p[1]+uy*lo*p[2]]}
 function draw(s){state=s;
  faces.forEach(({g,plate,badge,label,decision},i)=>{const p=s.pts[i],[x,y,z,a,mode]=p,[w,h]=box(p);
   g.setAttribute('transform','translate('+x+' '+y+') scale('+z+')');groupOpacity(g,a);
   Object.entries({x:-w,y:-h,width:2*w,height:2*h}).forEach(([k,v])=>plate.setAttribute(k,v));
   badge.setAttribute('transform','translate('+(-w+30)+' 0)');for(const g of [label,decision])g.setAttribute('transform','translate('+(-w+61)+' 0)');
   groupOpacity(label,clip(1-mode*2.6));groupOpacity(decision,clip((mode-.53)/.47));
  });
  routes.forEach(({g,path,dots},k)=>{const [i,j]=pairs[k],a=s.pts[i],b=s.pts[j],dx=b[0]-a[0],dy=b[1]-a[1],u=port(a,dx,dy),v=port(b,-dx,-dy);
   const separated=(v[0]-u[0])*dx+(v[1]-u[1])*dy>0;
   groupOpacity(g,separated?s.links[k]*Math.min(a[3],b[3]):0);
   path.setAttribute('d','M'+u+' L'+v);[u,v].forEach(([x,y],j)=>{dots[j].setAttribute('cx',x);dots[j].setAttribute('cy',y)});
   const inner=s.layer>.6&&k<2;path.setAttribute('stroke',inner?'#bdcec8':'#839ca0');path.setAttribute('marker-end',s.layer>.85?'url(#th-flow)':'none');
  });
  const a=port(s.pts[2],0,1),b=port(s.pts[0],.65,1),y=Math.max(a[1],b[1])+(small?91:72),r=13;
  feedback.setAttribute('d','M'+a+' V'+(y-r)+' Q'+a[0]+' '+y+' '+(a[0]-r)+' '+y+' H'+(b[0]+r)+' Q'+b[0]+' '+y+' '+b[0]+' '+(y-r)+' V'+b[1]);groupOpacity(feedback,clip((s.layer-.68)/.32));
  skin.setAttribute('points',s.pts.map(v=>v[0]+','+v[1]).join(' '));groupOpacity(skin,s.area*.68);
  groupOpacity(layer,s.layer);groupOpacity(inside,s.core);groupOpacity(question,s.q)
 }

 function textAt(n,G){
  const f=n<10&&n%2===0?n/2:-1;
  if(n===9||n===11){inside.replaceChildren();const y=small?(n===11?438:355):300;
   el(inside,'rect',{x:G.c[0]-(small?105:153),y:y-52,width:small?210:306,height:114,rx:18,fill:'#162f43'});
   const a=txt(inside,G.c[0],y-2,n===11?'企业转型决策':'三链循环',small?30:41,'middle','core-name');a.style.fill='#fff';
   const b=txt(inside,G.c[0],y+36,n===11?'比较可行的经营方案':'区域协同 · 开放协同',small?21:25);b.style.fill='#c2d9dd';
  }
  if(f>=0){question.replaceChildren();const val=dim[f][1], split=small&&val.length>17?(val.includes('，')?val.indexOf('，')+1:Math.ceil(val.length/2)):0;
   const lines=split?[val.slice(0,split),val.slice(split)]:[val];lines.forEach((v,j)=>txt(question,G.c[0],G.c[1]+(small?138:145)+j*43,v,small?30:42))
  }
  $('#theory-eyebrow').textContent=n<10?'理论框架　/　三链与两协同':n===10?'理论框架　/　作用机制':n===11?'企业场景　/　转型决策':'实践调研　/　北京 · 哈尔滨';
  $('#theory-title').textContent=n<10?'理解企业转型，要从哪五个维度看？':n===10?'以三链循环为主干，研究开放与区域条件':n===11?'企业转型，需要回答三个相互关联的问题':'带着这些问题，我们走进北京和哈尔滨';
  $('#graph-description').textContent=f>=0?dim[f][0]+'。'+dim[f][1]:n===10?'外部作用、内部转化、空间连接。':n===11?decisions.join(' '):'创新链、生产链、价值链、区域协同、开放协同。';
 }
 function counts(animated){cancelAnimationFrame(countFrame);const start=performance.now(),els=[...stats.querySelectorAll('[data-count]')];
  const run=now=>{const p=animated?Math.min(1,(now-start)/950):1;els.forEach(e=>e.textContent=Math.round(+e.dataset.count*(1-(1-p)**3)));if(p<1)countFrame=requestAnimationFrame(run)};run(start)}
 function paint(n,animate=true){
  cancelAnimationFrame(frame);cancelAnimationFrame(countFrame);const before=state, wasField=step>=12;step=n;root.dataset.step=n;
  const G=geometry();if(layoutMode!==small){layerArt(G);layoutMode=small}textAt(n,G);stats.hidden=n<12;svg.style.display=n>=12?'none':'block';
  if(n>=12){if(!wasField||!animate)counts(animate&&!reduce.matches);else if(wasField)counts(false);fieldRoute.show(n-12);return}
  const target=pose(n,G);
  if(!animate||!before||reduce.matches){draw(target);return}
  const start=performance.now(),duration=(n>=9||before.layer>.02)?850:610;
  function run(now){const t=Math.min(1,(now-start)/duration);draw(t===1?target:blend(before,target,t));if(t<1)frame=requestAnimationFrame(run)}
  run(start)
 }
 function enter(atFieldEnd=false){active=true;paint(atFieldEnd?16:new URLSearchParams(location.search).get('scene')==='field'?12:0,false)}
 function close(){active=false;cancelAnimationFrame(frame);cancelAnimationFrame(countFrame)}
 function move(dir){if(!active||step+dir<0||step+dir>16)return false;paint(step+dir);return true}
 portrait.addEventListener('change',()=>{if(active)paint(step,false)});
 let saved=0;addEventListener('beforeprint',()=>{saved=step;paint(10,false)});addEventListener('afterprint',()=>{if(active)paint(saved,false)});
 return {enter,close,move};
})();

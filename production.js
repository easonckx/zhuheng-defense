const productionDeck = (() => {
  const root = document.querySelector('#production'), $ = s => root.querySelector(s);
  const gallery = document.querySelector('#prod-gallery'), g = s => gallery.querySelector(s);
  const sites = productionSites, routes = productionRoutes;
  const src = key => 'assets/production/'+key+'.webp';
  let view = 0, site = 0, lane = 0, frame = 0;
  const rows = (arr) => arr.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('');
  const pad = n => String(n+1).padStart(2,'0');
  const mk = (label,fn) => {const b=document.createElement('button');b.type='button';b.innerHTML=label;b.onclick=fn;return b};
  sites.forEach((s,i) => {
    const b = mk(`<img alt="" loading="lazy" src="${src(s.p[0][0])}"><span><small>${pad(i)}　${s.tag}</small><strong>${s.n}</strong></span>`,()=>selectSite(i));$('.prod-index').append(b);
  });
  function selectSite(i) {
    site=i;const s=sites[i];lane=s.lane;
    const im=$('.prod-hero img');im.src=src(s.p[0][0]);im.alt=s.p[0][1];
    $('.prod-caption').textContent=s.p[0][1]+'　·　共 '+s.p.length+' 张';
    $('.prod-hero').setAttribute('aria-label','查看'+s.n+'的 '+s.p.length+' 张现场照片');
    $('.prod-meta').textContent=s.date+'　/　'+s.city+'　/　'+s.tag;
    $('.prod-record h3').textContent=s.n;$('.prod-question').textContent=s.q;
    $('.prod-record dl').innerHTML=rows([['走访记录',s.work],['现场发现',s.finding],['改造建议',s.choice]]);
    $('.prod-record dl').title='材料依据：'+s.source+'、《实践调研报告》第五章';
    $('.prod-index').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  }
  const junction = flip => `<svg class="prod-junction ${flip?'exit':''}" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M0 150 H12 C50 150 47 50 79 50 H100"/><path d="M0 150 H100"/><path d="M0 150 H12 C50 150 47 250 79 250 H100"/></g><circle cx="12" cy="150" r="5" fill="currentColor"/></svg>`;
  $('.prod-diagram').innerHTML='<div class="prod-terminal"><small>起点</small><b>定位瓶颈</b><span>哪道工序<br>影响全线？</span></div>'+junction(false)+'<div class="prod-tracks"></div>'+junction(true)+'<div class="prod-terminal end"><small>验证</small><b>局部试点</b><span>记录基线<br>对照复查</span></div>';
  routes.forEach((r,i)=>$('.prod-tracks').append(mk(`<i>${pad(i)}</i><span>${r.signal}</span><em aria-hidden="true">→</em><strong>${r.action}</strong>`,()=>chooseLane(i))));
  function chooseLane(i){
    lane=i; const r=routes[i];$('.prod-proof-title h3').textContent=r.a;
    $('.prod-tracks').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    $('.prod-proof dl').innerHTML=rows([['先试什么',r.test],['怎么验收',r.measure],['谁来复核',r.owner]]);
    const related=$('.prod-related');related.replaceChildren();sites.forEach((s,j)=>{if(s.lane===i)related.append(mk(s.n+' ↗',()=>{selectSite(j);show(0);$('.prod-to-route').focus({preventScroll:true})}))});
  }
  function show(v){
    view=v;$('.prod-field').hidden=!!v;$('.prod-model').hidden=!v;
    root.querySelectorAll('[data-view]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===v)));
    if(v)chooseLane(lane);
    root.scrollTop=0;
  }
  root.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>show(+b.dataset.view));
  $('.prod-to-route').onclick=()=>{show(1);$('.prod-tracks button[aria-pressed=true]').focus({preventScroll:true})};
  function photo(n){
    const s=sites[site];frame=n;const [key,caption]=s.p[n];g('img').src=src(key);g('img').alt=caption;
    g('h2').textContent=s.n;g('figcaption').textContent=caption+'　·　'+s.source;g('footer span').textContent=(n+1)+' / '+s.p.length;
    g('[data-back]').disabled=n===0;g('[data-forward]').disabled=n===s.p.length-1;
  }
  $('.prod-hero').onclick=()=>{photo(0);gallery.showModal()};
  g('[data-dismiss]').onclick=()=>gallery.close();
  g('[data-back]').onclick=()=>photo(frame-1);g('[data-forward]').onclick=()=>photo(frame+1);
  gallery.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const n=frame+(e.key==='ArrowRight'?1:-1);if(n>=0&&n<sites[site].p.length)photo(n)}});
  return {enter(){selectSite(0);show(new URLSearchParams(location.search).get('scene')==='production-model'?1:0)},close(){if(gallery.open)gallery.close()},move(dir){const next=view+dir;if(next<0||next>1)return false;show(next);return true}};
})();

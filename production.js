const productionDeck = (() => {
  const root=document.querySelector('#production'), $=s=>root.querySelector(s);
  const gallery=document.querySelector('#prod-gallery'), g=s=>gallery.querySelector(s);
  const sites=productionSites, src=key=>'assets/production/'+key+'.webp';
  let view=0,site=0,frame=0;
  function photo(n){
    const s=sites[site];frame=n;const [key,caption]=s.p[n];g('img').src=src(key);g('img').alt=caption;
    g('h2').textContent=s.n;g('figcaption').textContent=caption+'　·　'+s.source;
    g('[data-back]').disabled=n===0;g('[data-forward]').disabled=n===s.p.length-1;
  }
  sites.forEach((s,i)=>{
    const group=document.createElement('section');group.className='prod-stop';group.setAttribute('aria-label',s.n);
    const photos=document.createElement('div');photos.className='prod-prints';
    s.p.slice(0,i===0?3:2).forEach(([key,caption],k)=>{const im=document.createElement('img');im.src=src(key);im.alt=caption;im.loading='lazy';const btn=document.createElement('button');btn.type='button';btn.className='prod-print';btn.setAttribute('aria-label',s.n+'，'+caption);btn.onclick=()=>{site=i;photo(k);gallery.showModal()};btn.append(im);photos.append(btn)});
    const caption=document.createElement('div');caption.className='prod-stop-name';
    caption.innerHTML=`<div><small>${s.city}　·　${s.date}</small><h3>${s.n}</h3></div>`;
    group.append(photos,caption);$('.prod-field').append(group);
  });
  const quadrants=[{"title":"实际排多少","x":"可用库存","xl":"少","xh":"多","y":"订单量","yl":"少","yh":"多","tag":"按交期核对缺口","cells":["按交期加排","先发库存，再补缺口","按单小批生产","减排，优先去库存"]},{"title":"产线怎么调","x":"单品批量","xl":"小","xh":"大","y":"产品品种","yl":"少","yh":"多","tag":"看换型与工位利用","cells":["共用工位，快速换型","按产品族分线","共线间歇生产","专线连续生产"]},{"title":"设备要不要添","x":"需求持续时间","xl":"短","xh":"长","y":"设备总成本","yl":"低","yh":"高","tag":"以节省的人工费核算回收期","cells":["调班或外协调峰","先测回收期，再投资","优先用现有设备","按订单分批添设备"]},{"title":"改造何时做","x":"可用停线窗口","xl":"短","xh":"长","y":"交付压力","yl":"低","yh":"高","tag":"停线与复产一起算","cells":["先保交付，推迟切换","留出产能，分段改造","分批调整工位","集中改造，预留试产"]}];
  const pairs=arr=>arr.map(([condition,action])=>`<div class="pm-pair"><span>${condition}</span><i aria-hidden="true">→</i><b>${action}</b></div>`).join('');
  const input=(title,arr)=>`<section><h3>${title}</h3>${pairs(arr)}</section>`;
  $('.prod-mobile-model').innerHTML='<div class="pm-input">'+input('技术决定供给能力',[['工艺与装备','能做哪些产品'],['工位节拍','工位速度'],['瓶颈与良率','整线产能']])+input('市场提出交付要求',[['订单与交期','数量和时间'],['产品组合','品种和批量'],['需求持续时间','短时或长期']])+'</div><h3 class="pm-center">供需匹配 · 生产决策</h3><div class="pm-actions">'+quadrants.map(n=>`<section class="pm-matrix"><h3>${n.title}</h3><small>${n.tag}</small><table><caption>${n.y} ↑　/　${n.x} →</caption><thead><tr><td></td><th scope="col">${n.x}${n.xl}</th><th scope="col">${n.x}${n.xh}</th></tr></thead><tbody><tr><th scope="row">${n.y}${n.yh}</th><td>${n.cells[0]}</td><td>${n.cells[1]}</td></tr><tr><th scope="row">${n.y}${n.yl}</th><td>${n.cells[2]}</td><td>${n.cells[3]}</td></tr></tbody></table></section>`).join('')+'</div><p class="pm-return"><b>试产反馈</b>　核对节拍、良品率、交期 → 找出等待或返工 → 修正排产与改造范围</p>';
  const reel=$('.prod-reel'),reelImage=$('.reel-open img'),reelPlay=$('[data-rplay]');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  // Alternate sites so the first five frames visit all five places.
  const sequence=Array.from({length:Math.max(...sites.map(s=>s.p.length))},(_,k)=>sites.flatMap((s,i)=>s.p[k]?[[i,k]]:[])).flat();
  let active=false,rIndex=0,timer=0,paused=motion.matches;
  function schedule(){
    clearTimeout(timer);
    reelPlay.setAttribute('aria-label',paused?'播放轮播':'暂停轮播');reelPlay.dataset.paused=String(paused);
    if(active && view===1 && !paused && !document.hidden && !gallery.open && !reel.querySelector('.reel-open').matches(':hover,:focus-visible'))
      timer=setTimeout(()=>reelFrame(rIndex+1),4000);
  }
  function reelFrame(n){
    rIndex=(n+sequence.length)%sequence.length;const [i,k]=sequence[rIndex],s=sites[i], [key,caption]=s.p[k];
    reelImage.src=src(key);reelImage.alt=caption;
    $('.reel-open').setAttribute('aria-label','放大'+s.n+'现场照片');
    $('.reel-note small').textContent=s.city+'　·　'+s.date;$('.reel-note h4').textContent=s.n;$('.reel-note p').textContent=caption;
    $('.reel-stops').querySelectorAll('button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
    if(active && view===1 && !motion.matches)reelImage.animate([{opacity:.55},{opacity:1}],{duration:320});
    schedule();
  }
  sites.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','切换到'+s.n);b.title=s.n;b.innerHTML='<img loading="lazy" alt="" src="'+src(s.p[0][0])+'">';b.onclick=()=>reelFrame(i);$('.reel-stops').append(b)});
  $('[data-rprev]').onclick=()=>reelFrame(rIndex-1);$('[data-rnext]').onclick=()=>reelFrame(rIndex+1);
  reelPlay.onclick=()=>{paused=!paused;schedule()};
  $('.reel-open').onclick=()=>{const [i,k]=sequence[rIndex];site=i;photo(k);gallery.showModal();schedule()};
  for(const event of ['pointerenter','pointerleave','focus','blur']) $('.reel-open').addEventListener(event,()=>queueMicrotask(schedule));
  gallery.addEventListener('close',schedule);document.addEventListener('visibilitychange',schedule);
  motion.addEventListener('change',()=>{paused=motion.matches;schedule()});
  function show(v){
    view=v;$('.prod-field').hidden=!!v;$('.prod-model').hidden=!v;$('.prod-finding').hidden=!v;
    $('#prod-title').textContent=v?'技术与需求怎样共同影响生产决策？':'走进北京与哈尔滨的五处生产现场';
    if(v)reelFrame(0);else schedule();
    root.scrollTop=0;
  }
  g('[data-dismiss]').onclick=()=>gallery.close();g('[data-back]').onclick=()=>photo(frame-1);g('[data-forward]').onclick=()=>photo(frame+1);
  gallery.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const n=frame+(e.key==='ArrowRight'?1:-1);if(n>=0&&n<sites[site].p.length)photo(n)}});
  return {enter(){active=true;show(0)},close(){active=false;clearTimeout(timer);if(gallery.open)gallery.close()},move(dir){const next=view+dir;if(next<0||next>1)return false;show(next);return true}};
})();

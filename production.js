const productionDeck = (() => {
  const root=document.querySelector('#production'), $=s=>root.querySelector(s);
  const gallery=document.querySelector('#prod-gallery'), g=s=>gallery.querySelector(s);
  const sites=productionSites, src=key=>'assets/production/'+key+'.webp';
  let view=0,site=0,frame=0;
  function photo(n){
    const s=sites[site];frame=n;const [key,caption]=s.p[n];g('img').src=src(key);g('img').alt=caption;
    g('h2').textContent=s.n;g('figcaption').textContent=caption+'　·　'+s.source;
    g('footer span').textContent=(n+1)+' / '+s.p.length;g('[data-back]').disabled=n===0;g('[data-forward]').disabled=n===s.p.length-1;
  }
  sites.forEach((s,i)=>{
    const group=document.createElement('section');group.className='prod-stop';group.setAttribute('aria-label',s.n);
    const photos=document.createElement('div');photos.className='prod-prints';
    s.p.slice(0,i===0?3:2).forEach(([key,caption])=>{const im=document.createElement('img');im.src=src(key);im.alt=caption;im.loading='lazy';photos.append(im)});
    const caption=document.createElement('div');caption.className='prod-stop-name';
    caption.innerHTML=`<div><small>${s.city}　·　${s.date}</small><h3>${s.n}</h3></div><button type="button" aria-label="放大查看${s.n}的${s.p.length}张照片">${s.p.length} 张 ↗</button>`;
    caption.querySelector('button').onclick=()=>{site=i;photo(0);gallery.showModal()};
    group.append(photos,caption);$('.prod-field').append(group);
  });
  const branches=[{"title":"实际排多少","keys":"订单 × 可用库存","rows":[["库存够交付","优先用库存"],["仍有订单缺口","按整线产能排产"],["需求回落","减产，避免积压"]]},{"title":"产线怎么调","keys":"产品品种 × 批量","rows":[["同款持续放量","优化专线节拍"],["多品种、小批量","共用工位，缩短换型"]]},{"title":"设备要不要添","keys":"持续时间 × 使用成本","rows":[["短时订单高峰","先比较调班、分批"],["长期稳定放量","核算购置、用电、维护"],["省下的人工费能抵成本","再考虑添设备"]]},{"title":"改造何时做","keys":"停线窗口 × 交期","rows":[["在手订单交期紧","分段改，保留交付能力"],["有足够停线窗口","集中改，预留复产时间"]]}];
  const pairs=arr=>arr.map(([condition,action])=>`<div class="pm-pair"><span>${condition}</span><i aria-hidden="true">→</i><b>${action}</b></div>`).join('');
  const input=(title,arr)=>`<section><h3>${title}</h3>${pairs(arr)}</section>`;
  $('.prod-mobile-model').innerHTML='<div class="pm-input">'+input('技术决定供给能力',[['工艺与装备','能做哪些产品'],['工位节拍','工位速度'],['瓶颈与良率','整线产能']])+input('市场提出交付要求',[['订单与交期','数量和时间'],['产品组合','品种和批量'],['需求持续时间','短时或长期']])+'</div><h3 class="pm-center">供需匹配 · 生产决策</h3><div class="pm-actions">'+branches.map(n=>`<section><h3>${n.title}</h3><small>${n.keys}</small>${pairs(n.rows)}</section>`).join('')+'</div><p class="pm-return"><b>试产反馈</b>　核对节拍、良品率、交期 → 找出等待或返工 → 修正排产与改造范围</p>';
  const reel=$('.prod-reel'),reelImage=$('.reel-open img'),reelPlay=$('[data-rplay]');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  // Alternate sites so the first five frames visit all five places.
  const sequence=Array.from({length:Math.max(...sites.map(s=>s.p.length))},(_,k)=>sites.flatMap((s,i)=>s.p[k]?[[i,k]]:[])).flat();
  let active=false,rIndex=0,timer=0,paused=motion.matches;
  function schedule(){
    clearTimeout(timer);
    reelPlay.textContent=paused?'播放轮播':'暂停轮播';
    if(active && view===1 && !paused && !document.hidden && !gallery.open && !reel.querySelector('.reel-open').matches(':hover,:focus-visible'))
      timer=setTimeout(()=>reelFrame(rIndex+1),4000);
  }
  function reelFrame(n){
    rIndex=(n+sequence.length)%sequence.length;const [i,k]=sequence[rIndex],s=sites[i], [key,caption]=s.p[k];
    reelImage.src=src(key);reelImage.alt=caption;
    $('.reel-open').setAttribute('aria-label','放大'+s.n+'现场照片');
    $('.reel-note small').textContent=s.city+'　·　'+s.date;$('.reel-note h4').textContent=s.n;$('.reel-note p').textContent=caption;
    $('.reel-count').textContent=String(rIndex+1).padStart(2,'0')+' / '+sequence.length;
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

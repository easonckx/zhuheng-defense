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
  const chart=$('.arc-chart'),tabs=$('.arc-tabs'),run=$('.arc-run');
  const portrait=matchMedia('(orientation: portrait)');
  const arcPeriod=5000;
  let arcIndex=0,arcTimer,arcPaused=true;
  quadrants.forEach((q,i)=>{
    const btn=document.createElement('button');btn.type='button';btn.textContent=['排产量','调产线','添设备','定时机'][i];
    btn.setAttribute('aria-label',q.title);btn.onclick=()=>{arcPaused=motion.matches;drawArc(i,true)};tabs.append(btn);
  });
  function arcClock(){
    clearTimeout(arcTimer);
    run.setAttribute('aria-label',arcPaused?'继续象限轮播':'暂停象限轮播');
    run.innerHTML=arcPaused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 4 12 8-12 8z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>';
    if(active && view===1 && !arcPaused && !document.hidden && !gallery.open)
      arcTimer=setTimeout(()=>drawArc((arcIndex+1)%quadrants.length,true),arcPeriod);
  }
  function drawArc(index,animate){
    const previous=arcIndex;arcIndex=index;const q=quadrants[index],small=portrait.matches;
    $('.arc-heading h3').textContent=q.title+'？';$('.arc-heading p').textContent=q.tag;
    const W=small?470:Math.max(1040,Math.min(1800,Math.round(chart.clientWidth*452/Math.max(1,chart.clientHeight)))),H=small?416:452,cx=W/2,cy=H/2,rx=small?214:W*.44,ry=small?146:164;
    const text=(x,y,label,size,style='')=>`<text x="${x}" y="${y}" font-size="${size}" ${style}>${label}</text>`;
    const fills=['#c4dbd0','#d1e2e6','#e5ebe0','#d6e1df'];
    const tones=['#376d65','#476b86','#946435','#4b6c77'];
    const centers=[[ -1,-1],[1,-1],[-1,1],[1,1]];
    const conditions=[
      ['订单多 · 库存少','订单多 · 库存多','订单少 · 库存少','订单少 · 库存多'],
      ['多品种 · 小批量','多品种 · 大批量','少品种 · 小批量','少品种 · 大批量'],
      ['高成本 · 短期需求','高成本 · 长期需求','低成本 · 短期需求','低成本 · 长期需求'],
      ['交期紧 · 窗口短','交期紧 · 窗口长','压力低 · 窗口短','压力低 · 窗口长']
    ][index];
    const cond=centers.map(([dx,dy])=>q.y+(dy<0?q.yh:q.yl)+' · '+q.x+(dx<0?q.xl:q.xh));
    chart.setAttribute('viewBox',`0 0 ${W} ${H}`);
    const sectors=['M0 0H-1A1 1 0 0 1 0 -1Z','M0 0V-1A1 1 0 0 1 1 0Z','M0 0H-1A1 1 0 0 0 0 1Z','M0 0V1A1 1 0 0 0 1 0Z'];
    let body=`<title id="arc-title">${q.title}</title><desc id="arc-desc">横轴${q.x}从${q.xl}到${q.xh}，纵轴${q.y}从${q.yl}到${q.yh}。${q.cells.map((v,j)=>cond[j]+'，'+v).join('。')}</desc><g transform="translate(${cx} ${cy}) scale(${rx} ${ry})"><g class="arc-sweep">${sectors.map((d,i)=>`<path d="${d}" fill="${fills[i]}" stroke="#f5f4ef" stroke-width="4" vector-effect="non-scaling-stroke"/>`).join('')}</g></g>`;
    body+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx+6}" ry="${ry+6}" fill="none" stroke="#99aca6" stroke-width="1" stroke-dasharray="3 6"/><g fill="none" stroke="#708982" stroke-width="2"><path d="M${cx-rx-14} ${cy}H${cx+rx+14}l-8 -5m8 5-8 5"/><path d="M${cx} ${cy+ry+12}V${cy-ry-12}l-5 8m5-8 5 8"/></g><circle cx="${cx}" cy="${cy}" r="5" fill="${tones[index]}"/>`;
    body+='<g text-anchor="middle" class="arc-ink">';
    centers.forEach(([dx,dy],j)=>{
      const x=cx+dx*rx*.435,y=cy+dy*ry*.435;
      const lines=q.cells[j].split('，');if(small && lines.length===1 && lines[0].length>7){const v=lines.pop(),cut={'按订单分批添设备':3,'调班或外协调峰':3}[v]||4;lines.push(v.slice(0,cut),v.slice(cut))}
      const condText=conditions[j];
      body+=text(x,y-(small?17:18),condText,small?19:23,'fill="#496660"');
      lines.forEach((line,k)=>{body+=text(x,y+(small?10:18)+k*(small?26:36),line,small?23:36,'fill="#183d45" font-weight="650"')});
    });
    body+=text(cx,small?30:24,q.y+' ↑',small?22:25,'font-weight="650"')+
      text(cx,H-(small?9:10),q.x+'　'+q.xl+' → '+q.xh,small?21:23,'font-weight="650"')+'</g>';
    // The y scale stays labelled at both ends even when the action line wraps.
    body+=text(cx+10,cy-ry+22,q.yh,small?18:21,'fill="#486761"')+text(cx+10,cy+ry-7,q.yl,small?18:21,'fill="#486761"');
    chart.innerHTML=body;
    tabs.querySelectorAll('button').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)));
    if(animate && !motion.matches && previous!==index){
      chart.querySelector('.arc-sweep').animate([{transform:'rotate(-35deg)',opacity:.55},{transform:'rotate(0deg)',opacity:1}],{duration:580,easing:'cubic-bezier(.2,.65,.25,1)'});
      chart.querySelector('.arc-ink').animate([{opacity:0},{opacity:1}],{duration:440});
    }
    arcClock();
  }
  run.onclick=()=>{arcPaused=!arcPaused;arcClock()};
  root.addEventListener('click',e=>{
    if(!active || view!==1 || gallery.open || e.defaultPrevented || e.composedPath().some(el=>el instanceof Element && el.matches('button,a,input,select,textarea,summary,.prod-reel')) || getSelection()?.toString())return;
    // Handle the plot and the surrounding slide once, without also advancing the deck.
    e.stopPropagation();
    arcPaused=motion.matches;
    drawArc((arcIndex+1)%quadrants.length,true);
  });
  new ResizeObserver(()=>{if(active && view===1)drawArc(arcIndex,false)}).observe(chart);
  document.addEventListener('visibilitychange',arcClock);gallery.addEventListener('close',arcClock);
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
  $('.reel-open').onclick=()=>{const [i,k]=sequence[rIndex];site=i;photo(k);gallery.showModal();schedule();arcClock()};
  for(const event of ['pointerenter','pointerleave','focus','blur']) $('.reel-open').addEventListener(event,()=>queueMicrotask(schedule));
  gallery.addEventListener('close',schedule);document.addEventListener('visibilitychange',schedule);
  motion.addEventListener('change',()=>{paused=motion.matches;arcPaused=motion.matches;schedule();arcClock()});
  function show(v){
    view=v;$('.prod-field').hidden=!!v;$('.prod-model').hidden=!v;$('.prod-finding').hidden=!v;
    $('#prod-title').textContent=v?'技术与需求怎样共同影响生产决策？':'走进北京与哈尔滨的五处生产现场';
    if(v){arcPaused=motion.matches;drawArc(0,false);reelFrame(0)}else{schedule();arcClock()}
    root.scrollTop=0;
  }
  g('[data-dismiss]').onclick=()=>gallery.close();g('[data-back]').onclick=()=>photo(frame-1);g('[data-forward]').onclick=()=>photo(frame+1);
  gallery.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const n=frame+(e.key==='ArrowRight'?1:-1);if(n>=0&&n<sites[site].p.length)photo(n)}});
  return {enter(last=false){active=true;show(last?1:0)},close(){active=false;clearTimeout(timer);clearTimeout(arcTimer);if(gallery.open)gallery.close()},move(dir){const next=view+dir;if(next<0||next>1)return false;show(next);return true}};
})();

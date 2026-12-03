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
  const model={"nodes":[["实际排多少","订单 · 库存","按交期扣除可用库存，","在整线产能内排产。","订单减少时，避免满产积压。"],["产线怎么调","品种 · 业务量","同款持续放量，可优化专线；","多品种小批量，优先缩短换型时间。","看产品组合，也看批量。"],["设备要不要添","需求持续时间 · 成本","短时高峰先比较调班与分批生产；","长期放量再核算购置、用电和维护。","节省的人工能否覆盖设备总成本？"],["改造何时做","停线时间 · 在手订单","把停线和复产爬坡算入工期，","比较分段改造与集中切换。","给已承诺的交期留出余量。"]],"tech":[["设备与工艺","能生产哪些产品"],["自动化与节拍","单个工位能做多快"],["瓶颈与良品率","整线能稳定交付多少"]],"demand":[["订单量与交期","要交多少、什么时候交"],["产品组合","同款放量还是多品种小批量"],["需求持续时间","短时高峰还是长期增长"]]};
  const input=(title,rows)=>`<section><h3>${title}</h3>${rows.map(([k,v])=>`<p><b>${k}</b>　${v}</p>`).join('')}</section>`;
  $('.prod-mobile-model').innerHTML='<div class="pm-input">'+input('技术改变供给能力',model.tech)+input('市场需求反馈到生产',model.demand)+'</div><h3 class="pm-center">可用产能与交付任务，共同决定怎样生产</h3><div class="pm-actions">'+model.nodes.map(([title,axis,a,b,tail])=>`<section><small>${axis}</small><h3>${title}</h3><p>${a}${b}</p><p>${tail}</p></section>`).join('')+'</div><p class="pm-return"><b>试产反馈</b>　核对实际节拍、良品率与交期，找出等待或返工的工序，再调整排产或改造范围。</p>';
  function show(v){
    view=v;$('.prod-field').hidden=!!v;$('.prod-model').hidden=!v;$('.prod-finding').hidden=!v;
    $('#prod-title').textContent=v?'技术与需求怎样共同影响生产决策？':'走进北京与哈尔滨的五处生产现场';
    root.scrollTop=0;
  }
  g('[data-dismiss]').onclick=()=>gallery.close();g('[data-back]').onclick=()=>photo(frame-1);g('[data-forward]').onclick=()=>photo(frame+1);
  gallery.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const n=frame+(e.key==='ArrowRight'?1:-1);if(n>=0&&n<sites[site].p.length)photo(n)}});
  return {enter(){show(new URLSearchParams(location.search).get('scene')==='production-model'?1:0)},close(){if(gallery.open)gallery.close()},move(dir){const next=view+dir;if(next<0||next>1)return false;show(next);return true}};
})();

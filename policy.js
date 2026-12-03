const policyDeck = (() => {
  const groups = [
    {title:'国家方向', docs:[
      ['创新驱动','“十五五”规划建议','中共中央 · 2025 年','推动科技创新和产业创新深度融合。','doc-central','https://www.gov.cn/gongbao/2025/issue_12386/material/gwygb202531.pdf','中共中央关于制定国民经济和社会发展第十五个五年规划的建议'],
      ['产业升级','“十五五”规划纲要','全国人大批准 · 2026 年','建设以先进制造业为骨干的现代化产业体系。','doc-plan','https://www.ndrc.gov.cn/fggz/fzzlgh/gjfzgh/202603/U020260317369114704096.pdf','中华人民共和国国民经济和社会发展第十五个五年规划纲要'],
      ['开放合作','政府工作报告','国务院 · 2026 年全国两会','扩大高水平对外开放，推动贸易创新发展。','doc-report','https://www.moe.gov.cn/jyb_xwfb/xw_zt/moe_357/2026/2026_zt03/baogao/202603/t20260314_1430876.html','2026 年政府工作报告']
    ]},
    {title:'部委措施',docs:[
      ['智能制造','“人工智能+制造”专项行动','工业和信息化部等八部门','推动人工智能融入研发设计、生产制造和经营管理。','ai-manufacturing-page','https://www.miit.gov.cn/zwgk/zcwj/wjfb/tz/art/2026/art_01010414608a4226b30687773bb21bdf.html','“人工智能+制造”专项行动实施意见'],
      ['供需协同','数智供应链专项行动','商务部等八部门 · 2025 年','推动需求预测、采购、仓储和物流协同。','doc-supply','https://app.www.gov.cn/govdata/gov/202505/26/529839/article.html','加快数智供应链发展专项行动计划'],
      ['跨境履约','跨境电商与海外仓','商务部等九部门 · 2024 年','支持跨境电商出口，推进海外仓建设。','doc-trade','https://app.www.gov.cn/govdata/gov/202406/13/516037/article.html','关于拓展跨境电商出口推进海外仓建设的意见']
    ]},
    {title:'两地落实',docs:[
      ['京企智改','北京 · 制造业数字化转型','北京市经济和信息化局 · 实践队摄于北汽极狐园','分行业推进数字化改造，推动智能工厂建设。','beijing-field','https://www.beijing.gov.cn/zhengce/zhengcefagui/202403/t20240304_3579955.html','北京市制造业数字化转型实施方案（2024—2026年）'],
      ['改造验收','哈尔滨 · 中小企业试点','哈尔滨市工业和信息化局 · 2024 年首批试点通知','组织数字化改造项目验收，按实际改造情况申报补助资金。','doc-harbin','https://www.hljtma.com/u/20241115/6736e72667a19.pdf','关于开展中小企业数字化转型城市试点首批企业数字化改造项目验收和补助资金申报的通知']
    ]}
  ];
  const $=s=>document.querySelector(s), story=$('.story'), panel=$('.spotlight'), dialog=$('#evidence-dialog');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)'), docs=groups.flatMap(g=>g.docs), cells=[], rows=[];
  const pauseButton=$('#story-pause'), overview=$('#story-overview'), label=$('.stage-label');
  let active=false, playing=false, progress=0, frame=0, last=0, lastPaper=-2, geometry=null;
  const slider=$('#story-position'), direction=$('.direction'), hall=$('.hall'), credit=$('.hall-credit'), macro=$('.macro'), body=$('.policy-body');
  const img=$('#paper-img'), fly=new Image();fly.alt='';fly.className='flying-paper';story.append(fly);
  const clamp=x=>Math.min(1,Math.max(0,x)), ease=x=>{x=clamp(x);return x*x*(3-2*x)};
  const OPEN=.16, SLOT=.1, END=OPEN+8*SLOT, DURATION=37000;
  function stop(){playing=false;cancelAnimationFrame(frame);last=0}

  function detail(doc){
    dialog.querySelector('img').src='assets/'+doc[4]+'.webp';dialog.querySelector('img').alt=doc[4]==='beijing-field'?'实践队在北汽极狐园调研':doc[6];
    dialog.querySelector('p').textContent=doc[6]+' · '+doc[2];dialog.querySelector('a').href=doc[5];
    stop();render();dialog.showModal();
  }
  $('#close-evidence').onclick=()=>dialog.close();
  groups.forEach((g,gi)=>{
    const row=document.createElement('section');row.className='policy-row';row.innerHTML='<h3><small>0'+(gi+1)+'</small>'+g.title+'</h3>';
    const parent=gi===2?document.createElement('div'):row;
    if(gi===2){parent.className='cities';row.append(parent)}
    for(const doc of g.docs){
      const button=document.createElement('button');button.className='cell';button.disabled=true;
      const b=document.createElement('b'),s=document.createElement('span'),im=new Image();b.textContent=doc[0];s.textContent=doc[1];im.src='assets/'+doc[4]+'.webp';im.alt='';
      button.append(b,s,im);button.onclick=()=>detail(doc);parent.append(button);cells.push(button);
    }
    $('#policy-levels').append(row);rows.push(row);
  });
  function paper(image,title,meta,body,photo){
    panel.classList.toggle('photo',photo);$('#paper-img').src='assets/'+image+'.webp';$('#paper-img').alt=photo?meta:title+'原文图';
    $('#paper-meta').textContent=meta;$('#paper-title').textContent=title;$('#paper-detail').textContent=body;
  }
  function bounds(){
    const base=story.getBoundingClientRect(), k=base.width/story.offsetWidth;
    const box=el=>{const r=el.getBoundingClientRect();return [(r.left-base.left)/k,(r.top-base.top)/k,r.width/k,r.height/k]};
    geometry={from:box($('.paper-view')),to:cells.map(c=>box(c.querySelector('img')))};
  }
  function fade(el,v){el.style.opacity=v;el.style.visibility=v>0?'visible':'hidden'}
  function render(){
    const t=progress, calm=reduced.matches;
    const dock=ease(t/.125), q=ease((t-.073)/.065), framework=ease((t-.115)/.045);
    const d=calm?Number(dock>=.5):dock;
    direction.style.transform='translate('+26*(1-d)+'px,'+190*(1-d)+'px) scale('+(1.02-.605*d)+')';
    direction.style.color='rgb('+[24,56,84].map(v=>Math.round(255+(v-255)*dock)).join(',')+')';
    fade(hall,1-dock);fade(credit,1-ease(t/.04));fade(macro,q);fade(body,framework);
    macro.style.transform='translateY('+(calm?0:15*(1-q))+'px)';
    const n=t>=END?8:t<OPEN?-1:Math.min(7,Math.floor((t-OPEN)/SLOT));
    const phase=n<0?0:clamp((t-OPEN-n*SLOT)/SLOT), g=n<3?0:n<6?1:2;
    if(n!==lastPaper){
      lastPaper=n;
      if(n===8)paper('walk','资金有限，制造企业该先改哪个环节？','企业决策 · 智启新程实践队走访','改造会怎样影响订单交付、现金周转和市场回报？',true);
      else if(n>=0){const v=docs[n];paper(v[4],v[6],v[2],v[3],v[4]==='beijing-field');fly.src=img.src}
    }
    label.textContent=n===8?'企业决策':n<0?'研究问题':groups[g].title+'　/　'+docs[n][0];
    fade(label,q);
    const arrival=ease(phase/.15),travel=ease((phase-.59)/.38),departure=ease((phase-.81)/.19);
    const finalFade=ease((t-END)/(1-END));
    fade(panel,n===8?finalFade:n<0?0:arrival*(1-departure));
    img.style.opacity=n===8?1:1-ease((phase-.59)/.07);
    img.style.transform=calm||n===8?'none':'scale('+(.955+.045*ease(phase/.59))+')';
    rows.forEach((r,i)=>fade(r,ease((t-OPEN-[0,3,6][i]*SLOT)/.016)));
    cells.forEach((c,i)=>{
      const seen=i<n||i===n&&travel>=.98, reading=i===n&&!seen;
      c.classList.toggle('reviewing',reading);c.classList.toggle('seen',seen);
      c.disabled=!seen;fade(c,i<n?1:i===n?arrival:0);
      c.querySelector('img').style.opacity=i<n?1:i===n?ease((travel-.86)/.14):0;
    });
    fly.style.display='none';
    if(!calm && n>=0 && n<8 && phase>.59 && phase<.98){
      if(!geometry)bounds();
      const a=geometry.from,b=geometry.to[n],x=travel, mix=i=>a[i]+(b[i]-a[i])*x;
      Object.assign(fly.style,{display:'block',width:a[2]+'px',height:a[3]+'px',transform:'translate('+mix(0)+'px,'+mix(1)+'px) scale('+mix(2)/a[2]+','+mix(3)/a[3]+')',opacity:1-ease((phase-.95)/.03)});
    }
    slider.value=Math.round(t*10000);slider.setAttribute('aria-valuetext',Math.round(t*100)+'%');
    story.classList.toggle('on-photo',dock<.68);pauseButton.textContent=playing?'暂停':t===1?'重播':'播放';
    pauseButton.setAttribute('aria-pressed',String(playing));overview.disabled=t===1;
  }
  function seek(v){stop();progress=clamp(v);render()}
  function tick(time){
    if(!active||!playing)return;
    if(last)progress=clamp(progress+(time-last)/DURATION);last=time;
    if(progress>=1)stop();render();if(playing)frame=requestAnimationFrame(tick);
  }
  function toggle(){
    if(!active||dialog.open)return;
    if(playing)stop();else{if(progress===1)progress=0;last=0;playing=true;frame=requestAnimationFrame(tick)}
    render();
  }
  function enter(){active=true;geometry=null;seek(reduced.matches?1:0)}
  function close(){active=false;stop();if(dialog.open)dialog.close()}
  pauseButton.onclick=toggle;overview.onclick=()=>seek(1);slider.oninput=()=>seek(Number(slider.value)/10000);
  // Normalize browser wheel units while preserving distance and direction.
  function scrollDelta(e){return e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)}
  window.addEventListener('wheel',e=>{
    if(!active||dialog.open||e.ctrlKey||e.metaKey||Math.abs(e.deltaY)<Math.abs(e.deltaX)||!e.deltaY)return;
    e.preventDefault();seek(progress+scrollDelta(e)/5200);
  },{passive:false});
  let touch=null;
  story.addEventListener('touchstart',e=>{
    touch=e.touches.length===1&&!e.target.closest('input,button,a')?e.touches[0].clientY:null;
  },{passive:true});
  story.addEventListener('touchmove',e=>{
    if(!active||dialog.open||e.touches.length!==1){touch=null;return}
    if(touch===null)return;
    const y=e.touches[0].clientY;e.preventDefault();seek(progress+(touch-y)/(Math.max(350,innerHeight)*4));touch=y;
  },{passive:false});
  for(const type of ['touchend','touchcancel'])story.addEventListener(type,()=>{touch=null});
  document.addEventListener('keydown',e=>{
    if(!active||dialog.open||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,button,a'))return;
    if(e.code==='Space'){e.preventDefault();if(!e.repeat)toggle()}
    else if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();seek(e.key==='End'?1:e.key==='Home'?0:progress+(e.key==='ArrowDown'?.017:-.017))}
  });
  addEventListener('resize',()=>{geometry=null;if(active)render()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&active){stop();render()}});
  reduced.addEventListener('change',()=>{if(active)seek(reduced.matches?1:progress)});
  let printAt=0;addEventListener('beforeprint',()=>{printAt=progress;seek(1)});addEventListener('afterprint',()=>seek(printAt));
  return {enter,close};
})();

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
  let started=false, active=false, paused=true, finished=false, timer=0, remaining=0, due=0, cursor=0, fly=null, dialogHold=false;
  function detail(doc){
    dialog.querySelector('img').src='assets/'+doc[4]+'.webp';dialog.querySelector('img').alt=doc[4]==='beijing-field'?'实践队在北汽极狐园调研':doc[6];
    dialog.querySelector('p').textContent=doc[6]+' · '+doc[2];dialog.querySelector('a').href=doc[5];
    dialogHold=true;hold();dialog.showModal();
  }
  $('#close-evidence').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{dialogHold=false;resume()});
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
  const events=[];
  function at(time,fn){events.push([time,fn])}
  function paper(image,title,meta,body,photo){
    panel.classList.toggle('long-title',title.length>35);panel.classList.toggle('photo',photo);$('#paper-img').src='assets/'+image+'.webp';$('#paper-img').alt=photo?meta:title+'原文图';
    $('#paper-meta').textContent=meta;$('#paper-title').textContent=title;$('#paper-detail').textContent=body;
  }
  function showDoc(i){
    let g=i<3?0:i<6?1:2;rows[g].classList.add('shown');story.classList.add('has-file');
    cells[i].classList.add('reviewing');
    const d=docs[i];paper(d[4],d[6],d[2],d[3],d[4]==='beijing-field');
    label.textContent=groups[g].title+'　/　'+d[0];
    if(!reduced.matches)panel.animate([{opacity:.2,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:350});
  }
  function clearFly(){if(fly){fly.anim.cancel();fly.el.remove();fly=null}}
  function file(i){
    clearFly();const c=cells[i];c.classList.remove('reviewing');c.disabled=false;c.classList.add('seen');
    if(reduced.matches)return;
    const src=$('#paper-img'),target=c.querySelector('img'),s=story.getBoundingClientRect(),a=src.getBoundingClientRect(),b=target.getBoundingClientRect(),scale=s.width/story.offsetWidth;
    const el=src.cloneNode();el.removeAttribute('id');el.alt='';el.style.cssText='position:absolute;z-index:3;pointer-events:none;transform-origin:0 0;background:#fff;object-fit:contain;border:1px solid #bccbd7;left:'+((a.left-s.left)/scale)+'px;top:'+((a.top-s.top)/scale)+'px;width:'+a.width/scale+'px;height:'+a.height/scale+'px';
    story.append(el);const anim=el.animate([{transform:'none',opacity:1},{transform:'translate('+((b.left-a.left)/scale)+'px,'+((b.top-a.top)/scale)+'px) scale('+b.width/a.width+','+b.height/a.height+')',opacity:.8}],{duration:560,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
    fly={el,anim};anim.onfinish=()=>{if(fly?.el===el)clearFly()};
  }
  function final(){
    clearTimeout(timer);timer=0;clearFly();finished=true;story.classList.add('docked','framed','has-file');
    rows.forEach(r=>r.classList.add('shown'));cells.forEach(c=>{c.classList.remove('reviewing');c.classList.add('seen');c.disabled=false});
    paper('walk','资金有限，制造企业该先改哪个环节？','企业决策 · 智启新程实践队走访','改造会怎样影响订单交付、现金周转和市场回报？',true);
    label.textContent='企业决策';sync();
  }
  at(5100,()=>{story.classList.add('docked');label.textContent='国家方向'});
  at(6900,()=>{story.classList.add('framed')});
  docs.forEach((_,i)=>{at(7400+i*3650,()=>showDoc(i));at(7400+i*3650+3000,()=>file(i))});
  at(37000,final);
  function sync(){
    const ready=!started&&!finished;
    story.classList.toggle('ready',ready);
    pauseButton.disabled=overview.disabled=finished;
    $('#story-replay').disabled=ready;
    pauseButton.textContent=ready?'▶ 点击播放':paused?'继续':'暂停';
  }
  function hold(){
    if(timer){clearTimeout(timer);timer=0;remaining=Math.max(0,due-performance.now())}
    fly?.anim.pause();
  }
  function resume(){
    if(!active||paused||finished||document.hidden||dialogHold||timer)return;
    fly?.anim.play();due=performance.now()+remaining;timer=setTimeout(()=>{
      timer=0;const [time,fn]=events[cursor++];fn();
      if(!finished&&cursor<events.length){remaining=events[cursor][0]-time;resume()}
    },remaining);
  }
  function enter(){
    hold();clearFly();active=true;finished=started=false;paused=true;cursor=0;remaining=events[0][0];
    story.className='story';label.textContent='';cells.forEach(c=>{c.classList.remove('seen','reviewing');c.disabled=true});rows.forEach(r=>r.classList.remove('shown'));sync();

  }
  function close(){active=false;hold();clearFly();if(dialog.open)dialog.close()}
  function toggle(){if(!active||finished)return;started=true;paused=!paused;if(paused)hold();else resume();sync()}
  pauseButton.onclick=toggle;overview.onclick=final;$('#story-replay').onclick=()=>{enter();toggle()};
  story.addEventListener('click',e=>{
    if(active&&!started&&!finished&&!e.target.closest('a,button,input')&&!getSelection()?.toString())toggle();
  });
  document.addEventListener('visibilitychange',()=>document.hidden?hold():resume());
  document.addEventListener('keydown',e=>{if(active&&!dialog.open&&e.code==='Space'&&!e.repeat&&!e.target.closest('button,a,input')){e.preventDefault();toggle()}});

  addEventListener('beforeprint',final);
  return {enter,close};
})();

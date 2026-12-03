const policyDeck = (() => {
  const groups = [
    {title:'国家方向', docs:[
      ['创新驱动','“十五五”规划建议','中共中央 · 2025 年','提出科技创新与产业创新深度融合。创新链要回答的是，新技术怎样从研发走进工厂。','doc-central','https://www.gov.cn/gongbao/2025/issue_12386/material/gwygb202531.pdf','中共中央关于制定国民经济和社会发展第十五个五年规划的建议'],
      ['产业升级','“十五五”规划纲要','全国人大批准 · 2026 年','把先进制造业放在现代化产业体系建设的重要位置。回到生产链，要看设备、工艺和供应商能否协同。','doc-plan','https://www.ndrc.gov.cn/fggz/fzzlgh/gjfzgh/202603/U020260317369114704096.pdf','中华人民共和国国民经济和社会发展第十五个五年规划纲要'],
      ['开放合作','政府工作报告','国务院 · 2026 年全国两会','扩大高水平对外开放，推动贸易创新发展。企业的技术优势还要经受国内外市场检验，才能实现价值。','doc-report','https://www.moe.gov.cn/jyb_xwfb/xw_zt/moe_357/2026/2026_zt03/baogao/202603/t20260314_1430876.html','2026 年政府工作报告']
    ]},
    {title:'部委措施',docs:[
      ['智能制造','“人工智能+制造”专项行动','工业和信息化部等八部门','把人工智能用于研发、生产和经营。企业先要判断，哪道工序有可用的数据和明确的改造收益。','ai-manufacturing-page','https://www.miit.gov.cn/zwgk/zcwj/wjfb/tz/art/2026/art_01010414608a4226b30687773bb21bdf.html','“人工智能+制造”专项行动实施意见'],
      ['供需协同','数智供应链专项行动','商务部等八部门 · 2025 年','用数智技术协同需求预测、采购和物流。排产一旦改变，交期、库存和现金占用也随之变化。','doc-supply','https://app.www.gov.cn/govdata/gov/202505/26/529839/article.html','加快数智供应链发展专项行动计划'],
      ['跨境履约','跨境电商与海外仓','商务部等九部门 · 2024 年','通过跨境渠道和海外仓连接国际市场。提前备货能缩短交付时间，也会占用周转资金。','doc-trade','https://app.www.gov.cn/govdata/gov/202406/13/516037/article.html','关于拓展跨境电商出口推进海外仓建设的意见']
    ]},
    {title:'两地落实',docs:[
      ['京企智改','北京 · 制造业数字化转型','北京市经济和信息化局 · 实践队摄于北汽极狐园','北京提出推动制造企业数字化转型。我们走进北汽极狐园和小米汽车超级工厂，观察技术怎样进入产线。','beijing-field','https://www.beijing.gov.cn/zhengce/zhengcefagui/202403/t20240304_3579955.html','北京市制造业数字化转型实施方案（2024—2026年）'],
      ['改造验收','哈尔滨 · 中小企业试点','哈尔滨市工业和信息化局 · 2024 年首批试点通知','哈尔滨将改造结果落实到现场验收和资金审核。对企业而言，投入了多少钱、现场改善了什么，都要能说明。','doc-harbin','https://www.hljtma.com/u/20241115/6736e72667a19.pdf','关于开展中小企业数字化转型城市试点首批企业数字化改造项目验收和补助资金申报的通知']
    ]}
  ];
  const speech = ['考察现场','上海“模速空间”','新华社记者 王晔 摄 · 2025 年 4 月 29 日','在上海“模速空间”，习近平察看大模型产品展示，听取技术研发和企业生产经营介绍。','shanghai-ai','https://www.news.cn/politics/leaders/20250429/949546834e914282861f9c7b0648aed0/c.html','习近平在上海“模速空间”考察'];
  const field = ['企业选择','回到制造现场','智启新程实践队 · 车间走访','创新链看技术能否落地，生产链看上下游能否协同，价值链看成本和市场回报。开放合作让企业还要比较不同市场的履约条件。','walk',null,'从技术投入到经营成效'];
  const q = selector => document.querySelector(selector);
  const levels = q('#policy-levels'), dialog = q('#evidence-dialog');
  let step = 0, current, gallery = [], timer;
  const player = q('#image-play');
  function stopPlayback() {
    clearInterval(timer); timer = undefined;
    player.textContent='播放图片'; player.setAttribute('aria-pressed','false');
  }
  player.onclick=()=>{
    if(timer){stopPlayback();return}
    if(gallery.length<2)return;
    if(current===gallery.at(-1))display(gallery[0],gallery);
    player.textContent='暂停播放'; player.setAttribute('aria-pressed','true');
    timer=setInterval(()=>{
      const next=gallery[gallery.indexOf(current)+1];
      if(next)display(next,gallery);
      if(current===gallery.at(-1))stopPlayback();
    },3000);
  };
  const rows = groups.map((g, i) => {
    const row = document.createElement('section');
    row.className = 'build-row';
    const heading = document.createElement('h3'); heading.textContent = g.title;
    const cards = document.createElement('div'); cards.className = 'policy-blocks';
    g.docs.forEach((doc, j) => {
      const button = document.createElement('button');
      button.style.setProperty('--delay', j * 70 + 'ms');
      const tag = document.createElement('b'), name = document.createElement('span');
      tag.textContent = doc[0]; name.textContent = doc[1];
      const thumb=document.createElement('img');thumb.src='assets/'+doc[4]+'.webp';thumb.alt='';
      button.append(tag, name, thumb); cards.append(button);
      button.onclick = () => {stopPlayback();display(doc, g.docs)};
    });
    row.append(heading, cards); levels.append(row); return row;
  });
  rows.push(q('.enterprise'));
  function display(doc, choices) {
    current = doc; gallery = choices; player.hidden = choices.length<2;
    const img = q('#evidence-image'), panel = q('.policy-evidence');
    img.src = 'assets/' + doc[4] + '.webp';
    const isPhoto = ['shanghai-ai','walk','beijing-field'].includes(doc[4]);
    img.alt = isPhoto ? (doc[4]==='beijing-field' ? '实践队在北京北汽极狐园走访' : doc[1]) : doc[6]+'原文图';
    panel.classList.toggle('photographic', isPhoto);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      img.getAnimations().forEach(a => a.cancel());
      img.animate([{opacity:.15,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
    }
    q('#evidence-source').textContent=doc[2]; q('#evidence-title').textContent=doc[6]; q('#evidence-text').textContent=doc[3];
    const link=q('#evidence-link');link.hidden=doc===field;link.href=doc===field?'#policy':doc[5];
    const strip=q('#evidence-choices');strip.replaceChildren();
    choices.forEach(option=>{
      const b=document.createElement('button'); b.textContent=option[0];b.setAttribute('aria-pressed',String(doc===option));
      b.onclick=()=>{stopPlayback();display(option,choices);strip.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};strip.append(b);
    });
  }
  function render() {
    stopPlayback();
    rows.forEach((row,i)=>{
      row.classList.toggle('built',i<=step);row.classList.toggle('current-layer',i===step);
      const content=row.lastElementChild;content.inert=i>step;
    });
    q('#build-position').textContent=(step+1)+' / 4';
    q('#policy-back').disabled=step===0;q('#policy-next').disabled=step===3;
    q('#policy-next').textContent=step<3?'下一层 ↓':'已展开';
    if(step===0)display(speech,[speech,...groups[0].docs]);
    if(step===1)display(groups[1].docs[0],groups[1].docs);
    if(step===2)display(groups[2].docs[1],groups[2].docs);
    if(step===3)display(field,[field]);
  }
  function move(delta) {
    const next=step+delta;
    if(next<0 || next>3)return false;
    step=next;render();return true;
  }
  q('#policy-back').onclick=()=>move(-1);q('#policy-next').onclick=()=>move(1);
  q('.media-open').onclick=()=>{
    stopPlayback();
    dialog.querySelector('img').src=q('#evidence-image').src;dialog.querySelector('img').alt=q('#evidence-image').alt;
    dialog.querySelector('p').textContent=current[2]+' · '+q('#evidence-image').alt;dialog.showModal();
  };
  q('#close-evidence').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  render();
  return {move,reset(){step=0;render()},close(){stopPlayback();if(dialog.open)dialog.close()}};
})();


const productDeck=(()=>{
  const root=document.querySelector('#product'),canvas=root.querySelector('.pd-canvas'),title=root.querySelector('h2');
  const dialog=document.querySelector('#pd-figure'), figureTitle=dialog.querySelector('strong'),figureImage=dialog.querySelector('img');
  const modules=[
    {key:'knowledge',name:'知识库AI',intro:'从政策、行业研究和企业资料中检索相关段落，把经营问题和原文依据连起来。',traits:['资料有来源','判断有依据','引用可追溯'],figure:'知识库四层结构与混合检索',source:'商业计划书 · 核心技术',alt:'企业与行业资料经过切分、去重和索引，关键词与向量检索结果经排序后返回原文引用。'},
    {key:'cases',name:'企业案例库AI',intro:'先比较行业、规模和资源条件，找到画像相近的企业，再比较市场环境和经营事件，判断哪些做法可以借鉴、哪些条件仍有差异。',traits:['比企业画像','比经营情景','辨适用条件'],figure:'企业画像与经营情景匹配',source:'原答辩 PPT · 知识与案例',alt:'企业特征和外部情境共同进入案例匹配，输出相似之处、关键差异和可借鉴的行动。'},
    {key:'experts',name:'多专家智能体',intro:'总控智能体把同一项转型任务分给生产、财务、市场等角色，汇总各方依据和分歧，在同一预算与交付要求下比较方案。',traits:['多专业会商','意见可对照','方案可比较'],figure:'专业智能体任务编排',source:'商业计划书 · 核心技术',alt:'总控智能体分解任务，领域专家调用知识与工具，交换意见并交叉复核，保留人工确认环节。'},
    {key:'sandbox',name:'多智能体模拟沙盘',intro:'将方案放进由供应商、工厂和客户组成的模拟市场，逐步观察一次采购调整怎样改变供货、排产、交付和现金。',traits:['多主体交互','逐日结算','追踪影响路径'],figure:'市场主体与产业链传导',source:'原答辩 PPT · 模拟沙盘',alt:'目标企业与供应商通过采购与供应相连，与客户通过订单与交付相连，融资、物流和竞争也会影响经营。'},
    {key:'lab',name:'动态决策实验室',intro:'保留一条基准路径，在另一条路径上改变价格、需求或账期，比较同一时点的现金、库存与交付，找出原方案在什么条件下需要调整。',traits:['同起点分支','单条件干预','同期看差异'],figure:'基准路径与干预路径',source:'原答辩 PPT · 动态实验室',alt:'从共同初始条件分出基准路径与调整路径，继续推演到同一时点比较，并可重新调整条件。'},
    {key:'report',name:'经营测算与报告',intro:'根据沙盘里的交易、收付款和库存变化计算经营指标，把模拟假设和计算记录一起存入报告，方便复核。',traits:['指标可核对','假设可回查','报告可导出'],figure:'从经营数据到决策档案',source:'商业计划书 · 核心技术',alt:'规则、模型和仿真产生的数值与证据、参数、日志共同写入决策档案，供管理者确认和复核。'}
  ];
  const decisions=[
    ['必要性','现在要不要转？','维持现状，会继续损失什么？'],
    ['可行性','现有条件能不能转？','资金、技术和交付窗口够不够？'],
    ['优先级','先转哪个环节？','哪些改动值得先试，哪些可以等？']
  ];
  const intro=`<div class="pd-over"><div class="pd-intro"><h3>铸衡智策</h3><p class="pd-full">数智赋能制造业转型的<br>专家综合决策与多智能体推演系统</p><p class="pd-definition">面向正在考虑转型的制造企业，结合企业数据、行业知识和可比案例，组织专家比较方案，再把方案放进模拟市场，观察它对交付、现金和经营回报的影响。</p></div><div class="pd-choices"><h3>管理者要做的三个判断</h3><ol>${decisions.map(([label,q,detail],i)=>`<li style="--i:${i}"><div class="pd-number" aria-hidden="true">0${i+1}</div><div><small>${label}</small><h4>${q}</h4><p>${detail}</p></div></li>`).join('')}</ol></div></div>`;
  const groups=[['知识依据',[0,1]],['方案分析',[2]],['市场推演',[3,4]],['经营评价',[5]]];
  const join='<svg class="pd-join" viewBox="0 0 60 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100H50m-9-7 10 7-10 7"/></svg>';
  const arch='<div class="pd-stack">'+groups.map(([label,indices],i)=>`<div class="pd-group"><div class="pd-layer">${label}</div><div class="pd-nodes">${indices.map(j=>`<button type="button" data-go="${j+1}">${modules[j].name}</button>`).join('')}</div></div>${i<3?join:''}`).join('')+'</div>';
  let pos=0;
  function closeFigure(){if(dialog.open)dialog.close()}
  function show(n){closeFigure();canvas.querySelector('video')?.pause();pos=n;root.scrollTop=0;
    const item=modules[n-1];title.textContent=n===0?'产品定义与功能架构':item.name;
    if(n===0){canvas.innerHTML='<div class="pd-overview">'+intro+'<div class="pd-architecture"><h3>功能架构</h3>'+arch+'</div></div>';return}
    const {key,name,intro:copy,traits,figure,alt}=item;
    canvas.innerHTML=`<div class="pd-demo"><div class="pd-film"><video controls playsinline muted preload="metadata" aria-label="${name}界面实录" poster="assets/product/${key}.jpg" src="assets/product/${key}.mp4"></video></div><div class="pd-detail"><p class="pd-copy">${copy}</p><div class="pd-traits">${traits.map(t=>'<strong>'+t+'</strong>').join('')}</div><figure class="pd-technical"><figcaption>${figure}</figcaption><button type="button" data-figure aria-label="查看${figure}原图"><img src="assets/product/figures/${key}.webp" alt="${alt}"></button></figure></div></div>`;
    canvas.querySelector('video').play().catch(()=>{});
  }
  dialog.querySelector('button').onclick=closeFigure;
  dialog.addEventListener('click',e=>{if(e.target===dialog)closeFigure()});
  root.addEventListener('click',e=>{
    const b=e.target.closest('[data-go]');if(b){show(+b.dataset.go);if(e.detail===0)title.focus({preventScroll:true});return}
    if(e.target.closest('[data-figure]')){const m=modules[pos-1];figureTitle.textContent=m.figure+'　·　'+m.source;figureImage.src='assets/product/figures/'+m.key+'.webp';figureImage.alt=m.alt;dialog.showModal()}
  });
  return {enter(last=false){show(last?modules.length:0)},close(){closeFigure();canvas.querySelector('video')?.pause()},move(dir){const n=pos+dir;if(n<0||n>=modules.length+1)return false;show(n);return true}};
})();
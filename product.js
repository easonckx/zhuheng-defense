const productDeck=(()=>{
  const root=document.querySelector('#product'), canvas=root.querySelector('.pd-canvas'), title=root.querySelector('h2'), kicker=root.querySelector('.pd-kicker'), nav=root.querySelector('.pd-nav');
  const items=[
    ['data','企业数据底座','先把企业当前的情况记清楚','企业快照｜数据核对','把企业资料里的背景、决策和结果核对清楚。这里导入一份合成工厂记录，缺失字段保留为待补充。','导入企业文件|核对背景与决策|确认并保存记录','本次录制 · 合成企业资料','04-center'],
    ['knowledge','知识库 AI','这个判断，有什么依据？','原文检索｜引用溯源','以库存和现金的关系为例，从一个经营问题查回原文。','提出经营问题|检索相关段落|打开原文核对','答辩演示版 · 本地原文检索','06'],
    ['cases','企业案例库 AI','别人的做法，哪些能用在我这里？','案例匹配｜条件对照','比较两家示例企业，先看相似之处，再看经验适用的条件。','选择相似企业|并排比较条件|辨别可借鉴的做法','答辩演示版 · 合成案例匹配','08'],
    ['experts','多专家智能体','原料涨价，怎样兼顾交付和现金？','专家分工｜约束校验｜方案比较','围绕同一项任务，把采购、生产和财务的建议放到一起比较。','确认目标与约束|汇总各角色意见|比较候选方案','答辩演示版 · 预设协作回放','11'],
    ['sandbox','多智能体商业沙盘','一项采购决策，会影响谁？','多主体交互｜事件驱动｜逐日结算','在合成市场里看供方、工厂与客户如何响应，沿事件记录追踪订单与资金。','设定市场与规则|推进主体交易|回看消息与结算','本次录制 · 合成市场规则推演','13'],
    ['lab','动态决策实验室','只改供货价格，结果差在哪里？','条件干预｜分支推演｜同期比较','从第 3 天分出两条路径，一条维持原价，一条把供货单价调到 13 元，再比较第 4 天的结果。','保留同一起点|仅调整供货单价|对照双方现金与毛利','答辩演示版 · 分支实验','16-result'],
    ['report','经营测算与报告','怎样复核这次判断？','经营指标｜报告导出｜记录复核','保存并重新打开本次测算，让管理者能找到结论所用的条件和记录。','汇总模拟记录|计算经营指标|保存并重开报告','本次录制 · 合成项目','17']
  ];
  const intro=`<div class="pd-over"><div class="pd-intro"><div class="pd-mark">制造业转型决策支持</div><h3>铸衡智策</h3><p class="pd-full">数智赋能制造业转型的<br>专家综合决策与多智能体推演系统</p><p class="pd-definition">面向正在考虑转型的制造企业，结合企业数据、行业知识和可比案例，组织专家比较方案，再把方案放进模拟市场，观察它对交付、现金和经营回报的影响。</p></div><div class="pd-choices"><div class="pd-caption">管理者要做的三个判断</div><div><small>必要性</small><h4>现在要不要转？</h4><p>维持现状，会继续损失什么？</p></div><div><small>可行性</small><h4>现有条件能不能转？</h4><p>资金、技术和交付窗口够不够？</p></div><div><small>优先级</small><h4>先转哪个环节？</h4><p>哪些改动值得先试，哪些可以等？</p></div></div></div>`;
  const btn=(n,sub)=>`<button type="button" data-go="${n+2}"><strong>${items[n][1]}</strong><span>${sub}</span></button>`;
  const arch=`<div class="pd-arch"><div class="pd-method"><b>决策起点</b><em>企业事实</em></div><div class="pd-method"><b>知识依据</b><em>两库并行</em></div><div class="pd-method"><b>方案比较</b><em>多方会商</em></div><div class="pd-method"><b>经营推演</b><em>模拟与干预</em></div><div class="pd-method"><b>比较结果</b><em>管理者复核</em></div>
  <div class="pd-tier">${btn(0,'订单 · 产能 · 现金')}<i>企业快照 →</i></div><div class="pd-tier">${btn(1,'政策、研究与原文引用')}${btn(2,'相似做法与适用条件')}<i>依据与案例 →</i></div><div class="pd-tier">${btn(3,'目标、预算与交付约束')}<i>候选方案 →</i></div><div class="pd-tier pd-iterate">${btn(4,'模拟供应商、工厂与客户')}<b>↓ 市场响应　↑ 调整条件</b>${btn(5,'从同一起点比较两条路径')}<i>经营记录 →</i></div><div class="pd-tier">${btn(6,'现金、交付与收益差异')}<i>保留判断依据</i></div><div class="pd-loop">↶　订单、价格或账期变了，回到原来的条件，重新比较方案</div></div>`;
  let pos=0;
  const labels=['产品定义','功能架构',...items.map(i=>i[1])];
  function show(n){canvas.querySelector('video')?.pause();pos=n;root.scrollTop=0;const item=items[n-2];kicker.textContent=item?'产品实演　／　'+item[1]:'实践成果　／　'+labels[n];title.textContent=n===0?'企业转型前，需要判断什么？':n===1?'一项转型决策，怎样从依据走到结果？':item[2];if(n<2)canvas.innerHTML=n?arch:intro;else {
    const [key,name,question,tags,note,flow,boundary]=item;
    canvas.innerHTML=`<div class="pd-demo"><div class="pd-film"><video controls playsinline muted preload="metadata" aria-label="${name}真实界面演示" poster="assets/product/${key}.jpg" src="assets/product/${key}.mp4"></video><div><b>产品界面实录</b><span>${boundary}</span></div></div><div class="pd-aside"><div class="pd-caption">这一页看什么</div><p>${note}</p><div class="pd-tags">${tags.split('｜').map(t=>'<span>'+t+'</span>').join('')}</div><div class="pd-caption">运行过程</div><ol>${flow.split('|').map((t,i)=>'<li><small>0'+(i+1)+'</small>'+t+'</li>').join('')}</ol>${key==='lab'?'<div class="pd-out"><b>第 4 天 · 相对基准</b>工厂现金 −120 元，供方现金 +120 元。此时毛利差额为 0。</div>':key==='report'?'<div class="pd-out"><b>同一份调研的三类成果</b>报告记录发现，产品用于比较方案，《智行记》和云展厅向公众展示调研过程。</div>':''}</div></div>`;
    canvas.querySelector('video').play().catch(()=>{});
  }nav.innerHTML=labels.map((l,i)=>`<button type="button" data-go="${i}" ${i===n?'aria-current="step"':''}>${l}</button>`).join('');}
  root.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){const keyboard=e.detail===0;show(+b.dataset.go);if(keyboard)nav.querySelector('[aria-current]')?.focus({preventScroll:true})}});
  return {enter(){show(0)},close(){canvas.querySelector('video')?.pause()},move(dir){const n=pos+dir;if(n<0||n>=labels.length)return false;show(n);return true}};
})();
const innovationDeck = (() => {
  const base = 'assets/innovation/';
  const cases = [
    {
      name:'陈新松研究员', role:'中国航空制造技术研究院研究员', link:'工程验证', gate:2, observation:'新工艺须经过结构验证、地面试验与可靠性检验。', date:'7 月 20 日', place:'北京', method:'专家访谈', issue:'一道新工艺要过哪些验证关？',
      work:'我们访谈中国航空制造技术研究院研究员陈新松，请他以航空增材制造和结构件修复为例，解释从工艺试验到装机测试的过程。',
      finding:'加工前仿真能提前暴露偏差。新工艺能否用于高价值零件，还要经过结构验证、地面试验和可靠性检验。', source:'《智行记》第一期、陈新松访谈转写',
      photos:[['01_07','队员与陈新松研究员面对面访谈'],['01_08','陈新松研究员介绍航空先进制造的工程验证']]
    },{
      name:'中关村软件园', role:'园区负责人座谈', link:'资源对接', gate:2, observation:'企业从验证产品到扩大规模，需要不同的合作方与服务。', date:'7 月 22 日', place:'北京', method:'园区座谈', issue:'初创团队如何找到验证产品的资源？',
      work:'在中关村软件园，我们与园区负责人座谈，追问企业从组建团队、验证产品到拓展市场，各阶段需要哪些服务。',
      finding:'早期团队需要场地与人才，验证产品需要合作方，扩大规模又涉及融资和客户。园区把这些分散的资源接到企业的具体需求上。', source:'《智行记》第二期、中关村软件园座谈转写',
      photos:[['02_03','团队与园区负责人围桌座谈'],['02_06','园区代表介绍企业服务'],['02_08','队员在座谈中交流'],['02_01','中关村软件园调研合影']]
    },{
      name:'中关村展示中心', role:'科技成果展陈参访', link:'需求识别', gate:0, observation:'展品呈现技术性能，产业应用还要找到使用者和试验场景。', date:'7 月 24 日', place:'北京', method:'展陈参访', issue:'展台上的样品距离产业应用还有多远？',
      work:'在中关村国家自主创新示范区展示中心，我们沿展线观察人工智能、新能源汽车等领域的成果，听取讲解，梳理样品背后的研发、验证与应用环节。',
      finding:'展品呈现了技术能做什么。要判断它离生产还有多远，还要追问谁来验证、谁提供配套、在哪个真实场景试用。', source:'《智行记》第四期、实践创新报告 7 月 24 日记录',
      photos:[['04_03','队员在展区听取科技成果讲解'],['04_04','近距离观察展品'],['04_06','讲解员结合展项介绍技术应用'],['04_07','队员沿展线交流']]
    },{
      name:'易智唯思', role:'姚驰 · 创始人兼首席执行官（CEO）', link:'组织吸收', gate:2, observation:'工程师解释数据含义、明确工艺规则，工业智能体才有判断依据。', date:'7 月 27 日', place:'北京', method:'企业访谈', issue:'工业智能体怎样用上工程师的经验？',
      work:'我们与创始人兼首席执行官姚驰交流工业智能体的实际用法，围绕知识检索、流程分析和辅助决策追问，讨论数据语义与工艺规则如何约束模型。',
      finding:'同一个质量问题，在不同工序里可能有不同含义。工程师需要把岗位经验和判断规则讲清楚，软件才有依据给出可复核的建议。', source:'《智行记》第七期、易智唯思访谈转写',
      photos:[['07_07','团队围绕工业智能体开展访谈'],['07_08','姚驰介绍工业 AI 的应用场景'],['07_09','队员就制造场景提问'],['07_14','易智唯思访谈合影']]
    },{
      name:'思哲睿智能医疗', role:'手术机器人产品与部件参访', link:'系统集成', gate:2, observation:'单个部件的精度要在整机上检验，才能判断操作反馈是否稳定。', date:'7 月 28 日', place:'哈尔滨', method:'企业参访', issue:'一台手术机器人如何从样机走向可用？',
      work:'在哈尔滨思哲睿，我们听取手术机器人研发历程的介绍，对照整机、精密加工设备和部件展品，了解机械、控制与算法如何配合。',
      finding:'机械臂的精度、操作反馈的稳定性和整机可靠性都关系到实际使用。单个部件的突破，需要放回整套设备中验证。', source:'《智行记》第八期、实践创新报告 7 月 28 日记录',
      photos:[['08_08','团队在展台旁观察设备部件'],['08_02','现场展示的手术机器人系统'],['08_03','精密加工现场'],['08_05','展台上的加工部件']]
    },{
      name:'海安集团', role:'巨型工程轮胎专题 · 线上访谈', link:'场景反馈', gate:1, observation:'矿山运行记录让企业看到耐磨、散热等表现，为产品改进提供依据。', date:'7 月 29 日', place:'线上', method:'企业访谈', issue:'矿山的使用反馈如何回到下一轮研发？',
      work:'我们线上访谈海安集团负责人，围绕全钢巨型工程机械子午线轮胎的材料配方、专用装备和矿山服务，了解企业攻关的过程。',
      finding:'矿用车辆对承载、耐磨和散热都有具体要求。轮胎运行监测把使用情况带回企业，为产品改进和维护服务提供依据。', source:'《智行记》第九期、海安集团线上访谈记录',
      photos:[['09_02','队员通过视频会议访谈海安集团'],['09_01','海安集团与实践队线上交流']]
    }
  ];
  const root = document.querySelector('#innovation');
  const tabs = Array.from(root.querySelectorAll('[data-phase]'));
  const panels = Array.from(root.querySelectorAll('.innovation-panel'));
  const dialog = document.querySelector('#innovation-dialog');
  const album = dialog.querySelector('.album-content');
  const viewer = dialog.querySelector('.album-viewer');
  let phase = 0, currentCase = 0, photoIndex = 0;
  const photo = key => base + key + '.webp';
  const board = root.querySelector('.innovation-wall');
  cases.forEach((item,i) => {
    const card = document.createElement('button');
    card.className = 'case-card';
    card.innerHTML = `<img loading="lazy" src="${photo(item.photos[0][0])}" alt=""><span class="case-overlay"><small>${item.date} · ${item.place} · ${i===0 || i===3 ? item.role : item.method}</small><strong>${item.name}</strong><span>${item.issue}</span></span><span class="case-count">${item.photos.length} 张 ↗</span>`;
    card.onclick = () => openCase(i);
    board.append(card);
  });
  const evidence = root.querySelector('.decision-evidence');
  const windowEl = evidence.querySelector('.evidence-window');
  const play = evidence.querySelector('[data-play]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pairSize = 2, groupCount = Math.ceil(cases.length / pairSize);
  let active = false, paused = motion.matches, current = 0, timer;
  function schedule() {
    clearTimeout(timer);
    play.textContent = paused ? '播放轮播' : '暂停轮播';
    if (active && phase===1 && !paused && !document.hidden && !dialog.open &&
        !windowEl.matches(':hover, :focus-within')) {
      timer = setTimeout(() => selectEvidence(current+1,1), 4000);
    }
  }
  function selectEvidence(index,direction=0) {
    current = (index + groupCount) % groupCount;
    const first = current * pairSize, items = cases.slice(first, first + pairSize);
    root.querySelectorAll('.decision-steps article').forEach((gate,i) => {
      gate.classList.toggle('current-evidence',items.some(item => item.gate===i));
    });
    const old = windowEl.lastElementChild;
    const group = document.createElement('div');
    group.className = 'evidence-pair';
    items.forEach((item,j) => {
      const card = document.createElement('button');
      card.className = 'evidence-card'; card.type = 'button';
      card.setAttribute('aria-label', '打开'+item.name+'调研相册，共'+item.photos.length+'张');
      card.innerHTML = `<span class="evidence-cover"><img src="${photo(item.photos[0][0])}" alt="${item.photos[0][1]}"><span class="case-count">${item.photos.length} 张 ↗</span></span><span class="evidence-copy"><small>${item.date} · ${item.place}</small><strong>${item.name}</strong><b>${item.role}</b><em>${item.link}</em><span>${item.observation}</span></span>`;
      card.onclick = () => openCase(first+j);
      group.append(card);
    });
    windowEl.replaceChildren(group);
    evidence.querySelector('.evidence-count').textContent = '第 '+(current+1)+' / '+groupCount+' 组';
    if (old && direction && !motion.matches) {
      old.inert = true; old.setAttribute('aria-hidden','true'); windowEl.prepend(old);
      const opts = {duration:480,easing:'cubic-bezier(.25,.7,.25,1)'};
      old.animate([{transform:'translateY(0)'},{transform:`translateY(${-direction*100}%)`}],opts).onfinish=()=>old.remove();
      group.animate([{transform:`translateY(${direction*100}%)`},{transform:'translateY(0)'}],opts);
    }
    schedule();
  }
  evidence.querySelector('[data-previous]').onclick=()=>selectEvidence(current-1,-1);
  evidence.querySelector('[data-next-case]').onclick=()=>selectEvidence(current+1,1);
  play.onclick=()=>{paused=!paused;schedule();};
  for(const event of ['pointerenter','pointerleave','focusin','focusout']) windowEl.addEventListener(event,()=>queueMicrotask(schedule));
  document.addEventListener('visibilitychange',schedule);
  dialog.addEventListener('close',schedule);
  motion.addEventListener('change',()=>{paused=motion.matches;schedule();});
  function openCase(i) {
    currentCase = i;
    const item = cases[i];
    dialog.querySelector('.album-meta').textContent = [item.date,item.place,item.role].join(' · ');
    dialog.querySelector('#album-title').textContent = item.name;
    album.innerHTML = `<h3>${item.issue}</h3><p>${item.work}</p><div class="album-grid"></div><h3>现场发现</h3><p>${item.finding}</p><small>材料依据　${item.source}</small>`;
    item.photos.forEach(([key,caption],index) => {
      const btn = document.createElement('button');
      btn.innerHTML = `<img src="${photo(key)}" alt=""><span>${caption} ↗</span>`;
      btn.onclick = () => openPhoto(index);
      album.querySelector('.album-grid').append(btn);
    });
    album.hidden = false;
    viewer.hidden = true;
    dialog.showModal();
    schedule();
    dialog.scrollTop = 0;
  }
  function openPhoto(index) {
    photoIndex = index;
    const list = cases[currentCase].photos;
    const [key,caption] = list[index];
    const img = viewer.querySelector('img');
    img.src = photo(key);
    img.alt = caption;
    viewer.querySelector('p').textContent = `${index+1} / ${list.length}　${caption}`;
    viewer.querySelector('[data-prev]').disabled = index === 0;
    viewer.querySelector('[data-next]').disabled = index === list.length-1;
    viewer.hidden = false;
    album.hidden = true;
    viewer.querySelector('[data-album]').focus();
    dialog.scrollTop = 0;
  }
  viewer.querySelector('[data-prev]').onclick = () => openPhoto(photoIndex-1);
  viewer.querySelector('[data-next]').onclick = () => openPhoto(photoIndex+1);
  function backToAlbum() {
    viewer.hidden = true;
    album.hidden = false;
    album.querySelectorAll('.album-grid button')[photoIndex].focus();
  }
  viewer.querySelector('[data-album]').onclick = backToAlbum;
  dialog.querySelector('[data-close]').onclick = () => dialog.close();
  dialog.addEventListener('cancel',e => {
    if (!viewer.hidden) { e.preventDefault(); backToAlbum(); }
  });
  dialog.addEventListener('keydown',e => {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (viewer.hidden) dialog.close(); else backToAlbum();
      return;
    }
    if (viewer.hidden) return;
    const next = photoIndex + (e.key==='ArrowLeft' ? -1 : e.key==='ArrowRight' ? 1 : 0);
    if (next !== photoIndex) {
      e.preventDefault();
      if (next>=0 && next<cases[currentCase].photos.length) openPhoto(next);
    }
  });
  const titles = ['创新链：企业转型，先转什么？','创新受阻的环节不同，优先投入的方向也不同'];
  function show(n) {
    phase = n;
    root.querySelector('#innovation-title').textContent = titles[n];
    tabs.forEach((t,i) => t.setAttribute('aria-pressed',String(i===n)));
    panels.forEach((panel,i) => panel.hidden = i!==n);
    root.scrollTop = 0;
    if (n===1) selectEvidence(0); else schedule();
  }
  tabs.forEach((tab,i) => tab.onclick = () => show(i));
  return {
    enter(last=false){ active=true; show(last || new URLSearchParams(location.search).get('scene') === 'findings' ? 1 : 0); },
    close(){ active=false;clearTimeout(timer); if (dialog.open) dialog.close(); },
    move(dir){ const n = phase+dir; if(n<0 || n>=panels.length) return false; show(n); return true; }
  };
})();

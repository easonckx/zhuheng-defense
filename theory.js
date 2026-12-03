const theoryDeck = (() => {
  const root = document.querySelector('#theory');
  const graph = root.querySelector('#theory-graph');
  const summary = root.querySelector('.framework-summary');
  const grid = summary.querySelector('.framework-grid');
  const stats = root.querySelector('.field-stats');
  const portrait = matchMedia('(orientation: portrait)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const dimensions = [
    {name:'创新链', ink:'#275978', detail:'转型方向', question:'是否需要创新、需要创新什么？成果转入生产还缺哪些条件？', branches:['是否需要创新','需要创新什么','如何转入生产'], node:[800,153], tips:[[470,48],[800,48],[1130,48]]},
    {name:'生产链', ink:'#28675b', detail:'实施路径', question:'方向选定后，怎样安排改造，才能兼顾生产与交付？', branches:['工序衔接','排产协同','质量与交付'], node:[1080,252], tips:[[1380,154],[1420,234],[1380,314]]},
    {name:'价值链', ink:'#85623a', detail:'经营回报', question:'生产改善如何让企业受益，并带来经营回报？', branches:['客户需求','使用与服务','成本与回款'], node:[1000,439], tips:[[1360,413],[1310,494],[1220,576]]},
    {name:'区域协同', ink:'#506484', detail:'空间连接', question:'外部资源如何转化为本地企业的能力？', branches:['本地配套','人才与平台','异地适配'], node:[600,439], tips:[[240,413],[290,494],[380,576]]},
    {name:'开放协同', ink:'#4b747b', detail:'外部条件', question:'海外市场的需求和规则，如何影响企业决策与发展？', branches:['海外需求','市场规则','渠道与服务'], node:[520,252], tips:[[220,154],[180,234],[220,314]]}
  ];

  function svg(parent, tag, attrs, content) {
    const el = document.createElementNS('http://www.w3.org/2000/svg',tag);
    Object.entries(attrs).forEach(([k,v]) => el.setAttribute(k,v));
    if (content) el.textContent = content;
    parent.append(el);
    return el;
  }
  graph.setAttribute('viewBox','0 0 1600 620');
  const cx = 800, cy = 320;
  const spokes = svg(graph,'g',{class:'framework-spokes'});
  const leaves = svg(graph,'g',{class:'framework-leaves'});
  const nodes = svg(graph,'g',{class:'framework-nodes'});
  dimensions.forEach(d => {
    const [x,y] = d.node;
    svg(spokes,'line',{x1:cx,y1:cy,x2:x,y2:y,stroke:d.ink,'stroke-width':2});
    d.tips.forEach(([tx,ty],i) => {
      svg(leaves,'path',{d:`M ${x} ${y} Q ${(x+tx)/2} ${y} ${tx} ${ty}`,fill:'none',stroke:d.ink,'stroke-opacity':.42,'stroke-width':2});
      svg(leaves,'rect',{x:tx-97,y:ty-24,width:194,height:48,rx:24,fill:'#f5f4ef',stroke:d.ink,'stroke-opacity':.5});
      svg(leaves,'text',{x:tx,y:ty+9,'text-anchor':'middle','font-size':24},d.branches[i]);
    });
    svg(nodes,'rect',{x:x-99,y:y-43,width:198,height:86,rx:8,fill:'#fffdf8',stroke:d.ink,'stroke-width':2});
    svg(nodes,'text',{x,y:y-1,'text-anchor':'middle',class:'node-name','font-size':33},d.name);
    svg(nodes,'text',{x,y:y+27,'text-anchor':'middle','font-size':19},d.detail);
  });
  svg(nodes,'rect',{x:cx-110,y:cy-39,width:220,height:78,rx:39,fill:'#153d51'});
  svg(nodes,'text',{x:cx,y:cy+11,'text-anchor':'middle','font-size':32,class:'core-name'},'企业转型决策').style.fill='white';

  const result = {name:'企业转型决策',ink:'#173f54',detail:'综合判断',branches:['转什么','怎么转','值不值得转'],question:'结合企业条件，比较转型的必要性、投入方向和实施路径。'};
  [...dimensions,result].forEach(d => {
    const cell = document.createElement('article');
    cell.style.setProperty('--frame-ink',d.ink);
    cell.innerHTML = `<h3>${d.name}</h3><div class="frame-branches">${d.branches.map(s=>'<span>'+s+'</span>').join('')}</div><p>${d.question}</p>`;
    grid.append(cell);
  });

  let step=0, active=false, countFrame=0;
  const firstField=3, lastStep=firstField+4;
  function counts(animated) {
    const start=performance.now(), els=stats.querySelectorAll('[data-count]');
    function tick(now) {
      const t=animated ? Math.min(1,(now-start)/950) : 1;
      els.forEach(el=>el.textContent=Math.round(Number(el.dataset.count)*(1-(1-t)**3)));
      if(t<1) countFrame=requestAnimationFrame(tick);
    }
    tick(start);
  }
  function paint(n,animate=true) {
    cancelAnimationFrame(countFrame);
    const wasField=step>=firstField, field=n>=firstField;
    step=n;
    root.dataset.step=n;
    root.querySelector('#theory-eyebrow').textContent=field?'实践调研　/　北京 · 哈尔滨':'理论框架';
    root.querySelector('#theory-title').textContent=field?'带着这些问题，我们走进北京和哈尔滨':'三链两协同研究框架';
    // The same dimension records provide the mobile reading order and the final overview.
    const useGrid=!field && (n===2 || portrait.matches);
    graph.style.display=field || useGrid?'none':'block';
    summary.hidden=!useGrid;
    leaves.classList.toggle('expanded',n===1);
    root.querySelector('#graph-description').textContent=n===1
      ? dimensions.map(d=>d.name+'：'+d.branches.join('、')).join('。')
      :'围绕企业转型决策，观察创新链、生产链、价值链、区域协同和开放协同。';
    stats.hidden=!field;
    if(field) {
      counts(!wasField && animate && !reduced.matches);
      fieldRoute.show(n-firstField);
    }
    if(animate) root.scrollTop=0;
  }
  portrait.addEventListener('change',()=>{if(active)paint(step,false);});
  let printStep=0;
  addEventListener('beforeprint',()=>{printStep=step;paint(2,false);});
  addEventListener('afterprint',()=>{if(active)paint(printStep,false);});
  return {
    enter(atFieldEnd=false){
      active=true;
      const scene=new URLSearchParams(location.search).get('scene');
      paint(atFieldEnd?lastStep:scene==='field'?firstField:scene==='framework'?2:0,false);
    },
    close(){active=false;cancelAnimationFrame(countFrame);},
    move(dir){const next=step+dir;if(!active || next<0 || next>lastStep)return false;paint(next);return true;}
  };
})();

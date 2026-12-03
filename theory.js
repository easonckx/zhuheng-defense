const theoryDeck = (() => {
  const root = document.querySelector('#theory');
  const summary = root.querySelector('.framework-summary');
  const note = root.querySelector('.framework-note');
  const stats = root.querySelector('.field-stats');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let step=0, active=false, countFrame=0;
  const firstField=1, lastStep=firstField+4;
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
    summary.hidden=field;
    note.hidden=field;
    stats.hidden=!field;
    if(field) {
      counts(!wasField && animate && !reduced.matches);
      fieldRoute.show(n-firstField);
    }
    if(animate) root.scrollTop=0;
  }
  let printStep=0;
  addEventListener('beforeprint',()=>{printStep=step;paint(0,false);});
  addEventListener('afterprint',()=>{if(active)paint(printStep,false);});
  return {
    enter(atFieldEnd=false){
      active=true;
      const scene=new URLSearchParams(location.search).get('scene');
      paint(atFieldEnd?lastStep:scene==='field'?firstField:0,false);
    },
    close(){active=false;cancelAnimationFrame(countFrame);},
    move(dir){const next=step+dir;if(!active || next<0 || next>lastStep)return false;paint(next);return true;}
  };
})();

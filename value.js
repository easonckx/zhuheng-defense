const valueDeck=(()=>{
  const root=document.querySelector('#value'), $=s=>root.querySelector(s);
  const gallery=document.querySelector('#val-gallery'),g=s=>gallery.querySelector(s);
  // 《实践调研报告》第六章；照片按《智行记》第二、六、九期的活动顺序与图注核对。
  const sites=[
    {name:'极狐中心北京通州店',meta:'7 月 22 日 · 终端访谈',topic:'购车与售后',photos:[['02_16','与门店工作人员交流销售与售后服务'],['02_15','队员在展车旁了解用户需求'],['02_17','实践队在极狐中心合影']]},
    {name:'施坦威之家北京',meta:'7 月 26 日 · 实地参访',topic:'从工艺到体验',photos:[['06_05','队员聆听钢琴演奏，体验音色'],['06_04','围绕钢琴工艺与演奏体验交流'],['06_03','队员在展厅听取介绍']]},
    {name:'首钢园',meta:'7 月 26 日 · 实地参访',topic:'工业空间再利用',photos:[['06_07','走访首钢园保留的工业设施'],['06_10','实践队在首钢国际会展中心前合影']]},
    {name:'海安集团',meta:'7 月 29 日 · 线上访谈',topic:'轮胎使用与维护',photos:[['09_02','队员线上访谈海安集团，了解矿用轮胎的使用与维护'],['09_01','海安集团线上交流现场']]}
  ];
  const src=k=>'assets/'+(k.startsWith('09_')?'innovation/':'value/')+k+'.webp';
  let phase=0,site=0,frame=0;
  function photo(n){
    frame=n;const s=sites[site],[key,caption]=s.photos[n];
    g('img').src=src(key);g('img').alt=caption;g('figcaption').textContent=caption;g('#vg-title').textContent=s.name;
    g('[data-back]').disabled=n===0;g('[data-forward]').disabled=n===s.photos.length-1;
  }
  sites.forEach((s,i)=>{
    const group=document.createElement('section');group.className='val-stop';group.setAttribute('aria-label',s.name);
    const prints=document.createElement('div');prints.className='val-prints';
    s.photos.slice(0,i===3?1:2).forEach(([k,caption],n)=>{
      const btn=document.createElement('button');btn.type='button';btn.setAttribute('aria-label',s.name+'，'+caption);
      const img=document.createElement('img');img.loading='lazy';img.src=src(k);img.alt=caption;btn.append(img);
      btn.onclick=()=>{site=i;photo(n);gallery.showModal()};prints.append(btn);
    });
    const label=document.createElement('div');label.className='val-label';
    label.innerHTML=`<div><small>${s.meta}</small><h3>${s.name}</h3></div><span>${s.topic}</span>`;
    group.append(prints,label);$('.val-wall').append(group);
  });
  g('[data-dismiss]').onclick=()=>gallery.close();g('[data-back]').onclick=()=>photo(frame-1);g('[data-forward]').onclick=()=>photo(frame+1);
  gallery.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const n=frame+(e.key==='ArrowLeft'?-1:1);if(n>=0&&n<sites[site].photos.length)photo(n)}
  });
  function show(n){
    phase=n;$('.val-wall').hidden=!!n;$('.val-model').hidden=!n;
    $('#value-title').textContent=n?'这次转型，值不值得投？':'从销售现场到使用现场，客户看重什么？';
    root.scrollTop=0;
  }
  return {enter(last=false){show(last?1:0)},close(){if(gallery.open)gallery.close()},move(dir){const n=phase+dir;if(n<0||n>1)return false;show(n);return true}};
})();

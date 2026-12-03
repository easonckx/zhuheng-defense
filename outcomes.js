const outcomeMedia=(()=>{
const base='assets/outcomes/',pic=k=>base+k+'.webp';
const wall=document.querySelector('.nw-rows');
const marks=[[['zpark','中关村软件园'],['exhibition','中关村展示中心'],['baic','北汽集团'],['shougang','首钢园'],['engiverse','易智唯思']],[['silk','丝路规划研究中心'],['mi','小米汽车'],['steinway-sons','施坦威 · Steinway & Sons'],['cof','中粮可口可乐'],['szr','思哲睿智能医疗']]];
function logo([key,name]){
 if(key==='cof')return '<svg class="nw-cof" viewBox="410 120 480 108" role="img" aria-label="中粮可口可乐"><image width="1350" height="900" href="assets/field-route/19.webp" clip-path="url(#wall-crop)" filter="url(#wall-matte)"/></svg>';
 return `<img src="${pic(key)}" alt="${name}">`;
}
wall.innerHTML=marks.map((row,i)=>{const tiles=row.map(m=>`<span class="nw-tile nw-${m[0]}" title="${m[1]}">${logo(m)}</span>`).join('');return `<div class="nw-lane"><div class="nw-track"><div class="nw-set">${tiles}</div><div class="nw-set" aria-hidden="true">${tiles}</div></div></div>`}).join('');
const dlg=document.querySelector('#outcome-proof'),im=dlg.querySelector('img'),v=dlg.querySelector('video'),head=dlg.querySelector('strong');
const inline=[...document.querySelectorAll('.mx-filmcard video')],original=dlg.querySelector('.mx-original');let sourcePlayer=null,active=false,dialogSuspended=false;
const wanted=new Set();
function sync(){
 const allowed=active && !document.hidden && !dialogSuspended;
 inline.forEach(p=>{
   if(!allowed || !wanted.has(p)){if(!p.paused)p.pause();return}
   if(p.paused && !p.ended)p.play().catch(()=>{});
 });
}
function setActive(next){
 if(active===next)return;
 active=next;wanted.clear();
 if(next)inline.forEach(p=>{p.muted=true;if(p.ended)p.currentTime=0;wanted.add(p)});
 else dismiss();
 sync();
}
inline.forEach(player=>{
 const button=player.parentElement.querySelector('.mx-start'),expand=player.closest('.mx-filmcard').querySelector('a');
 button.onclick=()=>player.play().catch(()=>expand.click());
 player.onplay=()=>{button.hidden=true;if(active&&!dialogSuspended)wanted.add(player)};
 player.addEventListener('volumechange',()=>{if(!player.muted)inline.forEach(other=>{if(other!==player)other.muted=true})});
 player.onpause=player.onended=()=>{button.hidden=false;if(active&&!document.hidden&&!dialogSuspended&&player.paused)wanted.delete(player)};
});
document.querySelectorAll('[data-proof],[data-clip]').forEach(b=>b.addEventListener('click',e=>{
 e.preventDefault();head.textContent=b.dataset.title;const clip=!!b.dataset.clip;im.hidden=clip;v.hidden=!clip;original.hidden=!clip;
 sourcePlayer=clip?b.closest('.mx-filmcard').querySelector('video'):null;dialogSuspended=true;sync();
 if(clip){v.src=b.href;v.poster=sourcePlayer.poster;original.href=b.href;const t=sourcePlayer.currentTime;v.currentTime=t;dlg.showModal();v.play().catch(()=>{})}
 else{im.src=pic(b.dataset.proof);im.alt=b.dataset.title;dlg.showModal()}
}));
function dismiss(){if(dlg.open)dlg.close()}
dlg.querySelector('button').onclick=dismiss;dlg.addEventListener('click',e=>{if(e.target===dlg)dismiss()});
dlg.addEventListener('close',()=>{if(sourcePlayer && v.readyState>0 && Math.abs(sourcePlayer.currentTime-v.currentTime)>.25)sourcePlayer.currentTime=v.currentTime;sourcePlayer=null;v.pause();v.removeAttribute('src');v.load();original.removeAttribute('href');dialogSuspended=false;sync()});
addEventListener('hashchange',dismiss);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)v.pause();sync()});
 return {setActive};
})();
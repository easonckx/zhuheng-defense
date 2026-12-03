(()=>{
const base='assets/outcomes/',img=(k)=>base+k+'.webp',field=n=>'assets/field-route/'+String(n).padStart(2,'0')+'.webp';
const visits=[
 ['中国职工之家',1],['中关村软件园',4,'zpark'],['中关村科学城规划展览馆',5],['极狐中心北京通州店',6,'arc'],['清华园车站',7],['北汽极狐园',8,'arc'],['中关村展示中心',10],['北京经开区区史馆',11],['小米汽车超级工厂',12,'mi'],['首钢园',13],['施坦威之家北京',14,'stein'],['丝路规划研究中心',16],['易智唯思',17,'engiverse'],['思哲睿智能医疗',18,'szr'],['中粮可口可乐（黑龙江）',19,'cofco'],['云枫汽车',20]
];
const lists=[visits.map(([name,n,k])=>[name,k?img(k):field(n),k||'photo']),[['衡律天瑞（北京）咨询有限公司',img('legal'),'legal']],[
 ['中国航空制造技术研究院 · 陈新松'],['中国科学院地理科学与资源研究所 · 韩梦瑶'],['中国社会科学院台湾研究所 · 徐晓全'],['华烁集团 · 周雨'],['海安集团 · 线上访谈'],['易智唯思 · 姚驰',img('engiverse'),'engiverse'],['中关村软件园 · 园区座谈',img('zpark'),'zpark'],['丝路规划研究中心 · 座谈',field(16),'photo']]];
const root=document.querySelector('#progress'),grid=root.querySelector('.op-network'),buttons=[...root.querySelectorAll('[data-net]')];
function setTab(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));grid.innerHTML=lists[i].map(([name,src,k])=>`<div class="op-stop"><span class="op-seal ${k||'initial'}">${src?`<img src="${src}" alt="">`:name.slice(0,2)}</span><span>${name}</span></div>`).join('');}
buttons.forEach((b,i)=>b.onclick=()=>setTab(i));setTab(0);
const dialog=document.querySelector('#outcome-proof'),pic=dialog.querySelector('img'),label=dialog.querySelector('strong');
document.querySelectorAll('[data-proof]').forEach(b=>b.addEventListener('click',()=>{pic.src=img(b.dataset.proof);pic.alt=b.dataset.title;label.textContent=b.dataset.title;dialog.showModal()}));
dialog.querySelector('button').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
})();
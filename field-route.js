const fieldRoute = (() => {
  const ns = 'http://www.w3.org/2000/svg';
  const visits = [
    [1,'中国职工之家','形势分析会'],[4,'中关村软件园','园区服务座谈'],[5,'中关村科学城规划展览馆','规划展陈参访'],[6,'极狐中心北京通州店','销售与服务交流'],
    [7,'清华园车站','工业遗产走访'],[8,'北汽极狐园','新能源汽车调研'],[10,'中关村展示中心','科技成果参访'],[11,'北京经开区区史馆','产业新城走访'],[12,'小米汽车超级工厂','智能座舱体验'],
    [13,'首钢园','工业空间更新'],[14,'施坦威之家北京','钢琴工艺讲解'],[16,'丝路规划研究中心','国际产业合作交流'],[17,'易智唯思','工业智能体访谈'],
    [18,'思哲睿智能医疗','手术机器人设备观摩'],[19,'中粮可口可乐（黑龙江）','团队参访合影'],[20,'云枫汽车','汽车零部件车间走访']
  ];
  const periods = ['北京与哈尔滨','7 月 18—22 日 · 北京','7 月 23—25 日 · 北京','7 月 26—27 日 · 北京','7 月 28—29 日 · 哈尔滨'];
  const limits = [0,4,9,13,16];
  const defaults = [-1,1,8,10,13];
  const interviews = ['7 月 18 日北京启程，7 月 29 日结束哈尔滨集中调研。','同期访谈　陈新松（北京）、韩梦瑶（线上）','同期访谈　中国社会科学院台湾研究所徐晓全','同期访谈　华烁集团董事长周雨（线上）',''];
  const colorPalettes = [['#c8dbd7','#b2cfca','#d5e2d8','#bad2cd'],['#d1dfec','#bacfe0','#c6dae4','#d9e3e8']];
  const markers = [], entries = [];
  let shown = 0, currentPhase = -1;
  function svgElement(parent, tag, attrs) {
    const el = document.createElementNS(ns, tag);
    for (const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
    parent.append(el);
    return el;
  }
  function selectPhoto(index) {
    const image = document.querySelector('#visit-photo');
    const stop = visits[index];
    const file = stop ? stop[0] : 0;
    image.src = 'assets/field-route/' + String(file).padStart(2,'0') + '.webp';
    const title = stop ? stop[1]+' · '+stop[2] : '北京 · 中关村软件园座谈合影';
    image.alt = title;
    document.querySelector('#visit-caption').textContent = title;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)image.animate([{opacity:.65},{opacity:1}],{duration:230});
    entries.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
    markers.forEach((el,i)=>el.classList.toggle('selected',i===index));
  }
  function buildBoard(city,cityIndex) {
    const card=document.createElement('section');card.className='route-board';card.dataset.city=city.key;
    const heading=document.createElement('h4');heading.textContent=cityIndex?'哈尔滨':'北京';card.append(heading);
    const svg=svgElement(card,'svg',{viewBox: cityIndex?'622 18 372 334':'25 18 604 334',role:'img','aria-label':heading.textContent+'城区实践分布'});
    const palette=colorPalettes[cityIndex];
    for(let depth=13;depth>=1;depth-=3)svgElement(svg,'path',{d:city.outline,fill:cityIndex?'#76929f':'#6b918a',transform:'translate(0 '+depth+')'});
    city.parts.forEach((part,i)=>svgElement(svg,'path',{d:part.d,fill:palette[i%palette.length],stroke:'#f6f8f2','stroke-width':1.3,'stroke-linejoin':'round'}));
    const districts=city.labels;
    districts.forEach(([x,y,name])=>svgElement(svg,'text',{x,y,class:'route-district','text-anchor':'middle'}).textContent=name);
    // The foot of each pin stays at its projected position. Displace only the number to keep nearby visits legible.
    const offsets=[[0,-20],[-7,-25],[-23,-18],[0,-18],[-5,-15],[5,-32],[0,-46],[-14,8],[23,-8],[-13,-25],[12,-32],[-10,15],[10,-22],[-38,-24],[1,27],[32,-36]];
    const occupied = [];
    fieldGeography.points.forEach(([x,y],i)=>{
      if((i>=13)!==Boolean(cityIndex))return;
      const [idealX,idealY]=offsets[i];
      const candidates=[[idealX,idealY]];
      for(const length of [24,36,48,60]){
        for(let angle=0;angle<Math.PI*2;angle+=Math.PI/6)candidates.push([length*Math.cos(angle),length*Math.sin(angle)]);
      }
      const [dx,dy]=candidates.find(([a,b])=>occupied.every(([u,v])=>Math.hypot(x+a-u,y+b-v)>25)) || offsets[i];
      occupied.push([x+dx,y+dy]);
      const g=svgElement(svg,'g',{class:'map-visit',transform:'translate('+x+' '+y+')','aria-hidden':'true'});
      const pin=svgElement(g,'g',{class:'map-pin'});
      svgElement(pin,'circle',{r:3.2,class:'pin-foot'});
      svgElement(pin,'path',{d:'M0 0l'+dx+' '+dy,class:'pin-line'});
      svgElement(pin,'circle',{cx:dx,cy:dy,r:10.5,class:'pin-head'});
      svgElement(pin,'text',{x:dx,y:dy+4.5,'text-anchor':'middle',class:'pin-number'}).textContent=i+1;
      markers[i]=g;
    });
    document.querySelector('.route-boards').append(card);
  }
  fieldGeography.cities.forEach(buildBoard);
  visits.forEach(([,name],i)=>{
    const button=document.createElement('button');button.type='button';button.hidden=true;
    const number=document.createElement('span');number.textContent=String(i+1).padStart(2,'0');
    button.append(number,document.createTextNode(name));button.onclick=()=>selectPhoto(i);
    document.querySelector('.visit-index').append(button);entries.push(button);
  });
  function show(phase) {
    const count=limits[phase];
    markers.forEach((g,i)=>{
      g.style.setProperty('--lag',(i>=shown?Math.max(0,i-shown)*95:0)+'ms');
      g.classList.toggle('visible',i<count);
      entries[i].hidden=i>=count;
    });
    document.querySelector('#route-period').textContent=periods[phase];
    document.querySelector('.visit-related').textContent=interviews[phase];
    if(phase!==currentPhase)selectPhoto(defaults[phase]);
    currentPhase=phase;shown=count;
  }
  return {show};
})();

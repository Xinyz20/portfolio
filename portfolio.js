const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const icon = '<svg class="out"><use href="#arrow"/></svg>';
const photo = (id, alt='') => `<img src="assets/${id}.webp" loading="lazy" alt="${alt}">`;
const projects = [
  {
    name:'朝の青', type:1, page:9, caption:'景德镇影青瓷 · 日本市场传播', role:'模拟提案 / 独立策划 · 视觉指导 · 日语文案',
    cover:`${photo('11-1')}<span class="kanji">朝の青</span>`,
    intro:'将清晨的一抹青，捧于掌心。', text:'如何让日本消费者想象一只影青瓷碗在自己家里的样子？我把故事放在冬日清晨，用一双手串起制坯和用餐。匠人在瓷坯上刻下的纹路，最后落在使用者的指尖。',
    groups:[
      ['从工坊到餐桌','30 秒短片分为五幕。冷青色的窗光先照亮釉面，最后一幕用木桌和橘子的暖色收尾。',['11-0','12-1','12-2','11-1','12-4']],
      ['朝の青を、手のひらに。','我用这句日语文案连接主视觉和短片，计划通过 Instagram 引出晨间场景，再用图文补充工艺与养护信息。主视觉、分镜及短片使用 AI 辅助制作，受众假设尚未经过当地调研。',['9-0'],['13-3','13-0'],['13-1','13-2']]
    ], link:['观看品牌短片 · 百度网盘（提取码 c55x）','https://pan.baidu.com/s/15dVbXPGCEvwe5FnONtGW7Q?pwd=c55x']
  },
  {
    name:'流动的光', type:2, page:18, caption:'流动的光与日常切片 · 原创摄影', role:'个人创作 / 摄影',
    cover:photo('18-2'),
    intro:'在日常里，等光经过。', text:'花枝间的蓝天、穿过水雾的日光、落叶旁晃动的倒影。光线在变，快门留下其中一瞬。',
    groups:[
      ['流动的光','',['18-2'],['18-3','18-4']],
      ['日常切片','街巷、晾晒的衣物、摊位上的果子。换一个角度，停在街边的车顶也能装下一整片天空。',['19-2','19-3'],['19-5','19-6'],['19-4']]
    ]
  },
  {
    name:'Cycladic Shop', type:1, page:3, caption:'希腊博物馆陶瓷文创 · 德国市场传播', role:'模拟提案 / 市场研究 · 策略 · 本地化创意',
    cover:photo('3-0')+photo('7-0'),
    intro:'为家，添一件艺术。', text:'一件博物馆文创到了德国消费者的家里，会摆在哪里？我选了基克拉迪艺术博物馆商店的人像陶碗和手工陶瓷盘，为它们设计两种进入家居空间的方式。',
    groups:[
      ['从博物馆到日常生活','人像陶碗的广告把古代雕像与当代器形并置。Kaleidoscope 陶瓷盘的商品页则放大手绘细节，解释每只盘子的独特之处。',['3-0','7-0']],
      ['八周市场试点','计划先在 Instagram 测试不同受众和创意，再通过官方商城观察购买行为。受众和预算均为研究假设，实际投放前还需核实配送、利润率和素材授权。']
    ]
  },
  {
    name:'早C晚A', type:2, page:14, caption:'咖啡馆昼夜主题 · 系列海报', role:'自主概念设计 / Photoshop 视觉合成',
    cover:photo('15-0')+photo('14-0')+photo('15-1'),
    intro:'一间店，两种生活。', text:'早上是咖啡，晚上是鸡尾酒。我借用「早 C 晚 A」这句熟悉的话，让同一家店在不同时间拥有两种面貌。',
    groups:[
      ['从清晨到入夜','C 和 A 穿插在杯身前后，表盘刻度连接两个时段。日间海报用咖啡豆填满字母，夜间海报则把字母放在暖光照亮的吧台前。',['15-0','14-0','15-1']]
    ]
  },
  {
    name:'TAMBURINS', type:3, page:20, caption:'香氛品牌的艺术化表达 · 案例分析', role:'真实商业案例 / 独立研究与观片分析',
    cover:photo('21-2'),
    intro:'闻不到的香气，如何被看见？', text:'我最先注意到的是包装。于是我从容器出发，追踪蛋壳、金属和链条这些视觉线索，看看品牌如何在屏幕上唤起触觉和嗅觉联想。',
    groups:[
      ['从容器开始','蛋形香水让人好奇壳里藏着什么，贝壳护手霜的表面让人想伸手触摸，金属链条则让护理用品看起来像随身配饰。',['21-2','21-3','21-4']],
      ['两场梦境','《The Day of Sorceress》借破壳讲自我蜕变。《Sunshine》用暖光、念白和盔甲的金属声表现精致感。产品图和广告画面均为案例研究素材，版权归原权利人。',['22-7','22-8','22-9'],['22-4','22-5','22-6']],
      ['从屏幕到线下','主题装置把影片中的视觉语言延伸到试香空间。它能吸引目光，但在缺乏公开销售和成本数据的情况下，仍很难判断有多少关注最终转化为购买。',['23-8']]
    ]
  },
  {
    name:'色彩与光影', type:2, page:16, caption:'从影视到艺术 · 个人社媒图文', role:'独立图文创作 / 选题 · 文案 · 编辑排版',
    cover:photo('16-2')+photo('16-3'),
    intro:'同一支口红，在不同光线下是什么颜色？', text:'我把影视片段里的调色过程、环境光和反射画面并排放在一起，让读者顺着画面里的线索，回看人物和场景的关系。',
    groups:[
      ['影视中的色彩','点击图片可放大阅读原文。',['16-2','16-3','16-4']],
      ['从影视到艺术与社会议题','以下为个人编辑作品，剧照、艺术作品及引用图片版权归原权利人。',['17-2','17-3'],['17-4','17-5']]
    ]
  },
  {
    name:'CeraVe', type:3, page:24, caption:'Michael CeraVe · 参与式传播分析', role:'真实商业案例 / 独立分析 · 原案 Ogilvy PR（2024）',
    cover:'<span>Michael Cera<br><b>= CeraVe?</b></span>',
    intro:'把一支广告变成一场解谜游戏。', text:'演员 Michael Cera 与 CeraVe 到底是什么关系？这场超级碗营销借两者名字的巧合，让观众在广告播出前三周就开始寻找答案。',
    groups:[
      ['先把问题交给观众','明星街拍和签名产品制造猜想，达人、播客和媒体接力释放线索。随后品牌和皮肤科医生出面反驳，讨论由此升温。'],
      ['再把答案交还品牌','超级碗广告揭开谜底，重申产品由品牌与皮肤科医生共同研发。我认为，这个故事最巧妙的地方是让观众主动参与求证。它也留下一个风险，有人可能只看到了传闻，却错过了澄清。']
    ], link:['查看 The One Show 案例','https://www.oneclub.org/awards/theoneshow/-award/52320/michael-cerave/']
  }
];

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
}, {rootMargin:'0px 0px -3%'});
const filters = $$('.filters button');
function showWorks(category) {
  $$('.card').forEach(card=>observer.unobserve(card));
  filters.forEach((button,i) => button.setAttribute('aria-pressed',i===category));
  $('#works sup').textContent=String(projects.filter(p=>!category || p.type===category).length).padStart(2,'0');
  $('.gallery').innerHTML = projects.map((p,i) => category && p.type!==category ? '' :
    `<button class="card reveal work${i}" data-id="${i}">
       <span class="visual" aria-hidden="true">${p.cover}</span>
       <span class="card-name">${p.name}${icon}</span>
       <span class="caption">${p.caption}</span>
    </button>`).join('');
  $$('.card').forEach(card => {
    observer.observe(card);
    card.onclick = () => openProject(+card.dataset.id);
  });
}
$$('.reveal').forEach(el=>observer.observe(el));
filters.forEach((btn,i)=>btn.onclick=()=>showWorks(i));
showWorks(0);

const modal = $('#project');
const zoom = $('#zoom');
function openProject(id) {
  const p=projects[id];
  const next=(id+1)%projects.length;
  $('article').innerHTML = `
    <div class="kicker">${filters[p.type].textContent}</div>
    <h2 id="title">${p.name}</h2><p class="role">${p.role}</p>
    <h3>${p.intro}</h3><p>${p.text}</p>
    ${p.groups.map(([title,copy,...rows])=>`<h3>${title}</h3><p>${copy}</p>
      ${rows.map(row=>`<div class="images columns${row.length}">${row.map((src,i)=>
          `<button aria-label="放大图片">${photo(src,title+' '+(i+1))}</button>`).join('')}</div>`).join('')}`).join('')}
    <div class="links">
    ${p.link ? `<a href="${p.link[1]}" target="_blank" rel="noopener noreferrer">${p.link[0]}${icon}</a>`:''}
    <a href="assets/portfolio.pdf#page=${p.page}" target="_blank" rel="noopener">查看原稿 · 第 ${p.page} 页${icon}</a></div>
    <button class="pill">下一个作品 · ${projects[next].name}<svg><use href="#arrow"/></svg></button>`;
  $('article .pill').onclick=()=>openProject(next);
  $$('.images button').forEach(btn=>btn.onclick=()=>{
    $('#zoom img').src=btn.firstChild.src;
    $('#zoom img').alt=btn.firstChild.alt;
    zoom.showModal();
    zoom.scrollTop=0;
  });
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  $('#project .close').focus({preventScroll:true});
}
for (const dialog of [modal,zoom]) {
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    if(e.target===dialog || (dialog===zoom && e.target.tagName==='IMG')) dialog.close();
  });
}


// The first sleeve is already in the HTML so it can paint before the gallery.
const sleeve=$('.sleeve');
const covers=[
  [1,'#5486bc',sleeve.innerHTML],
  [0,'#6d988e','<span class="art ceramic">'+photo('11-1')+'<span class="kanji">朝の青</span></span>'],
  [3,'#bb7041','<span class="art cafe">'+photo('14-0')+'</span>'],
  [4,'#b2a99c','<span class="art scent">'+photo('21-2')+'<span>TAMBURINS</span></span>'],
  [2,'#325b4e','<span class="art cycladic">'+photo('3-0')+'</span>']
];
let slide=0;
function changeCover(dir) {
  slide=(slide+dir+covers.length)%covers.length;
  const [id,color,markup]=covers[slide];
  const old=sleeve.lastElementChild;
  sleeve.replaceChildren(old);
  sleeve.insertAdjacentHTML('beforeend',markup);
  const current=sleeve.lastElementChild;
  sleeve.setAttribute('aria-label','查看'+projects[id].name);
  $('#index').textContent='0'+(slide+1);
  $('.line').style.setProperty('--progress',(slide+1)/covers.length);
  $('.label').style.setProperty('--label',color);
  if(reduce.matches){ old.remove();return; }
  const config={duration:690,easing:'cubic-bezier(.22,.75,.24,1)'};
  old.animate([{transform:'none'},{transform:`translateX(${-dir*42}%)`}],config).onfinish=()=>old.remove();
  current.animate([{transform:`translateX(${dir*100}%)`},{transform:'none'}],config);
  $('.record').animate([{translate:'0'},{translate:'-26% 0',offset:.35},{translate:'0'}],{duration:850,easing:'ease-in-out'});
}
$('#prev').onclick=()=>changeCover(-1);
$('#next').onclick=()=>changeCover(1);
sleeve.onclick=()=>openProject(covers[slide][0]);
$('.record').onclick=()=>changeCover(1);
const exhibit=$('.exhibit');
let start;
exhibit.addEventListener('pointerdown',e=>{start=e.clientX;});
exhibit.addEventListener('pointercancel',()=>{start=null;});
exhibit.addEventListener('click',e=>{
  if(start!=null && e.detail && Math.abs(e.clientX-start)>40) {
    changeCover(Math.sign(start-e.clientX));
    e.stopPropagation();
  }
  start=null;
},true);
exhibit.addEventListener('pointermove',e=>{
  if(reduce.matches || e.pointerType!=='mouse')return;
  const rect=exhibit.getBoundingClientRect();
  exhibit.style.setProperty('--pitch',(0.5-(e.clientY-rect.top)/rect.height)*14+'deg');
  exhibit.style.setProperty('--yaw',((e.clientX-rect.left)/rect.width-0.5)*15+'deg');
});
exhibit.onpointerleave=()=>{
  exhibit.style.removeProperty('--pitch');
  exhibit.style.removeProperty('--yaw');
};
const header=$('header');
const menu=$('#menu');
function toggleMenu(open) {
  header.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open?'收起导航':'展开导航');
}
menu.onclick=()=>toggleMenu(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggleMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') toggleMenu(false);
  if(modal.open || scrollY>innerHeight*.65 || e.metaKey || e.altKey)return;
  if(e.key==='ArrowLeft')changeCover(-1);
  if(e.key==='ArrowRight')changeCover(1);
});
const anchors=$$('nav a');
const sections=$$('main>section');
let active=-1;
function updateScroll(){
  const y=window.scrollY;
  header.classList.toggle('scrolled', y>40);
  const bottom=y+innerHeight>=document.documentElement.scrollHeight-3;
  const index=bottom || y+innerHeight*.45>=sections[2].offsetTop?2:y+innerHeight*.45>=sections[1].offsetTop?1:0;
  if(active!==index){
    active=index;
    anchors.forEach((a,i)=>i===index?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  }
  if(!reduce.matches && y<sections[1].offsetTop) exhibit.style.setProperty('--shift',Math.round(y*.13)+'px');
}
addEventListener('scroll',updateScroll,{passive:true});
addEventListener('resize',updateScroll);
updateScroll();

// A quiet repeating score. Audio is created only on an explicit play action.
let context,master,timer;
const sound=$('#audio');
function beginMusic(){
  context ??= new AudioContext();
  context.resume();
  master=context.createGain();
  master.gain.value=.22;
  master.connect(context.destination);
  const chords=[[50,57,61,64,66],[45,52,59,61,64],[47,54,57,62,66],[43,50,57,59,62]];
  const melody=[73,76,69,71, 76,73,69,64, 66,69,74,73, 71,69,66,62];
  let bar=0;
  function note(key,time,duration,level){
    const voice=context.createOscillator();
    const amp=context.createGain();
    voice.frequency.value=440*2**((key-69)/12);
    amp.gain.setValueAtTime(0,time);
    amp.gain.linearRampToValueAtTime(level,time+.085);
    amp.gain.exponentialRampToValueAtTime(.0001,time+duration);
    voice.connect(amp).connect(master);
    voice.start(time);
    voice.stop(time+duration);
  }
  function playBar(){
    const t=context.currentTime+.02;
    chords[bar].forEach((n,i)=>note(n,t+i*.17,7,.14));
    [0,.9,2.4,3.6].forEach((offset,i)=>note(melody[bar*4+i],t+offset,3.2,.095));
    bar=(bar+1)%4;
  }
  playBar();
  timer=setInterval(playBar,4800);
}
sound.onclick=()=>{
  const play=!document.body.classList.contains('playing');
  if(play)beginMusic();
  else{
    clearInterval(timer);
    const old=master;
    old.gain.setTargetAtTime(0,context.currentTime,.065);
    setTimeout(()=>old.disconnect(),500);
  }
  document.body.classList.toggle('playing',play);
  sound.setAttribute('aria-pressed',play);
  sound.setAttribute('aria-label',play?'关闭背景音乐':'播放背景音乐');
  $('#sound-label').textContent=play?'声音开':'声音关';
};


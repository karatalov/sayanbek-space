'use strict';

/* ===== Данные экзопланет ===== */
const planets = [
  {id:'gj1214b', name:'GJ 1214 b', tag:'Планета-океан', cats:['water'], color:'#2de0d0',
   temp:'≈ 230 °C', dist:'≈ 48 световых лет',
   short:'Мир, покрытый глубоким горячим океаном под густой паровой атмосферой.',
   text:'Тёплая «мини-Нептун»: плотность планеты указывает на огромное количество воды. Атмосферу скрывает плотная дымка, поэтому поверхность не увидеть.',
   feel:'Вы бы оказались в липком кипящем тумане: давление огромное, суши нет, а океан уходит на десятки километров вглубь.'},
  {id:'c55cnce', name:'55 Cancri e', tag:'Алмазная суперземля', cats:['hell','crystal'], color:'#8fdcff',
   temp:'до ≈ 2200 °C (дневная сторона)', dist:'≈ 41 световой год',
   short:'Суперземля, чьи недра, по одной из гипотез, состоят из графита и алмазов.',
   text:'Планета в два раза шире Земли обращается вокруг звезды за 18 часов. Версия об алмазной мантии основана на высоком содержании углерода в звезде и остаётся гипотезой.',
   feel:'Раскалённая каменная пустыня с лавой. Год длится меньше суток, а светило на небе кажется в десятки раз больше нашего Солнца.'},
  {id:'hd189733b', name:'HD 189733 b', tag:'Планета стеклянных дождей', cats:['crystal','hell'], color:'#5c9bff',
   temp:'≈ 900–1000 °C', dist:'≈ 64 световых года',
   short:'Ярко-синий газовый гигант с ураганами из расплавленного стекла.',
   text:'Синий цвет создают силикатные частицы в атмосфере. Ветры там достигают около 8000 км/ч, и частицы летят почти горизонтально.',
   feel:'Вас не ждёт ни дождя, ни земли — только раскалённый ветер со скоростью, в разы превышающей скорость звука, и стеклянная пыль.'},
  {id:'kepler16b', name:'Kepler-16b', tag:'Татуин: планета у двух звёзд', cats:['weird'], color:'#ffb347',
   temp:'≈ −100 °C', dist:'≈ 245 световых лет',
   short:'Планета, вращающаяся сразу вокруг двух звёзд — два заката на небе.',
   text:'Первая подтверждённая циркумбинарная планета, открытая телескопом Kepler в 2011 году. По массе она близка к Сатурну.',
   feel:'Два светила разной яркости поднимаются и садятся в разное время, а тени от них пересекаются. Но под ногами нет твёрдой почвы, холод и газ.'},
  {id:'corot7b', name:'CoRoT-7b', tag:'Лавовый ад', cats:['hell'], color:'#ff6a2a',
   temp:'≈ +2300 °C днём, ≈ −200 °C ночью', dist:'≈ 490 световых лет',
   short:'Каменистая планета с океаном лавы на дневной стороне и каменными дождями на ночной.',
   text:'Планета повёрнута к звезде одной стороной. Дневное полушарие плавится, а испарившиеся породы, по расчётам, конденсируются в виде каменной «мороси» на ночной.',
   feel:'Ослепительное небо, лавовое море и пар из камня. На границе дня и ночи — перепад температур почти в 2500 градусов.'},
  {id:'j1407b', name:'J1407b', tag:'Супер-Сатурн', cats:['weird'], color:'#d6a064',
   temp:'точно не измерена', dist:'≈ 430 световых лет',
   short:'Планета с гигантской системой колец — в 200 раз больше колец Сатурна.',
   text:'Радиус колец оценивают примерно в 90 миллионов километров. Кольца состоят минимум из 30 слоёв и, возможно, уже формируют спутники.',
   feel:'Небо перечёркнуто плоскими светящимися дисками шириной в полнеба, а вокруг парят ледяные глыбы размером с горы.'},
  {id:'wasp76b', name:'WASP-76b', tag:'Планета железных дождей', cats:['hell'], color:'#ff7a2a',
   temp:'≈ 2400 °C (дневная сторона)', dist:'≈ 640 световых лет',
   short:'Днём железо там испаряется, а на границе ночи — конденсируется и идёт дождём.',
   text:'Планета всегда повёрнута к звезде одной стороной. Спектры показали пары железа на раскалённой стороне и признаки их конденсации ближе к ночи.',
   feel:'Над головой раскалённое небо, ветры уносят пары металла на тёмную сторону, где идут железные капли. Снаружи вы испарились бы за секунды.'},
  {id:'wasp12b', name:'WASP-12b', tag:'Яйцевидная планета', cats:['hell','weird'], color:'#ff9a3a',
   temp:'≈ 2250 °C', dist:'≈ 870 световых лет',
   short:'Звезда вытягивает её в форму яйца и медленно «съедает».',
   text:'Приливное притяжение деформирует планету, а её год длится около 26 часов. По оценкам, через несколько миллионов лет она будет разрушена.',
   feel:'Небо заполняет огромная звезда, а приливы растягивают сам мир; атмосфера утекает в космос светящимся шлейфом.'},
  {id:'tres2b', name:'TrES-2b', tag:'Самая тёмная планета', cats:['weird'], color:'#ff4a3a',
   temp:'≈ 1000 °C', dist:'≈ 750 световых лет',
   short:'Отражает менее 1% света — чернее угля.',
   text:'Измерения телескопа Kepler показали, что планета почти не отражает свет. Причины неясны: возможно, виноваты поглощающие свет газы в атмосфере.',
   feel:'Вокруг почти полная чернота и лишь тусклое красное свечение раскалённых газов — как внутри печи с погасшим светом.'},
  {id:'k218b', name:'K2-18 b', tag:'Гикеановый мир', cats:['water'], color:'#6fd0d8',
   temp:'≈ −20…+20 °C (оценка)', dist:'≈ 124 световых года',
   short:'Возможный океанский мир под водородной атмосферой.',
   text:'Планета в 2,6 раза шире Земли. Телескоп Webb нашёл в её атмосфере метан и углекислый газ; гипотеза глобального океана остаётся предметом споров.',
   feel:'Бескрайнее тёплое море, туман над водой и красноватое небо от красного карлика. Твёрдой суши, возможно, нет вовсе.'},
  {id:'gj436b', name:'GJ 436 b', tag:'Горящий лёд', cats:['water'], color:'#8fd0ff',
   temp:'≈ 430 °C', dist:'≈ 31 световой год',
   short:'По одной из гипотез, вода там сохраняется как раскалённый лёд под огромным давлением.',
   text:'Нептуноподобная планета, от которой звезда уносит гигантский хвост водорода. Состав недр — предмет моделей и гипотез.',
   feel:'Жара как в печи, но под ногами не вода и не пар, а плотный лёд. В небе тянется светящийся хвост газа.'},
  {id:'psr1257b', name:'PSR B1257+12 b', tag:'Планета пульсара', cats:['weird'], color:'#9ec8ff',
   temp:'не определена', dist:'≈ 2300 световых лет',
   short:'Первые экзопланеты, открытые в 1992 году, — у мёртвой звезды-пульсара.',
   text:'Вокруг пульсара нашли минимум три планеты. Сама нейтронная звезда делает оборот за 6 миллисекунд и посылает лучи излучения.',
   feel:'На небе нет привычного Солнца: лишь вспышки пульсара и жёсткая радиация, пронизывающая поверхность.'}
];

/* ===== Данные таймлайна Земли ===== */
const eras = [
  {y:'1946', mission:'Ракета V-2', hud:'V-2 · 105 КМ',
   text:'Первый в истории снимок Земли из космоса: кинокамера на борту ракеты запечатлела кривизну горизонта.',
   facts:['Дата: 24 октября 1946 года','Высота съёмки: около 105 км','Чёрно-белая плёнка, сильное зерно и шум']},
  {y:'1959', mission:'Explorer 6', hud:'EXPLORER 6',
   text:'Первый снимок Земли со спутника: зернистая картинка с облаками над Тихим океаном была собрана построчно из радиосигнала.',
   facts:['Дата: 14 августа 1959 года','Высота: около 27 000 км','Изображение складывалось из строк сканера, поэтому оно почти неразличимо']},
  {y:'1968', mission:'Аполлон-8: «Восход Земли»', hud:'APOLLO 8',
   text:'Первый цветной снимок Земли, сделанный человеком с окололунной орбиты: голубой шар над серым лунным горизонтом.',
   facts:['Дата: 24 декабря 1968 года','Экипаж: Борман, Ловелл, Андерс','Снимок сделал Билл Андерс на камеру Hasselblad']},
  {y:'1972', mission:'Аполлон-17: «Blue Marble»', hud:'APOLLO 17',
   text:'Легендарный снимок полностью освещённой Земли, сделанный экипажем по пути к Луне. Один из самых растиражированных кадров в истории.',
   facts:['Дата: 7 декабря 1972 года','Расстояние: порядка 29 000 км','Хорошо видны Африка и Антарктида']},
  {y:'1990', mission:'Вояджер-1: «Pale Blue Dot»', hud:'VOYAGER 1',
   text:'Зонд обернулся на прощание и снял Землю с расстояния около 6 миллиардов километров. Планета заняла меньше одного пикселя.',
   facts:['Дата: 14 февраля 1990 года','Расстояние: около 40 а.е.','Карл Саган назвал этот кадр «бледно-голубой точкой»']},
  {y:'2015–н.в.', mission:'DSCOVR EPIC и МКС', hud:'DSCOVR · ISS', key:'2015',
   text:'Современные снимки: спутник DSCOVR наблюдает освещённый диск Земли целиком, а с борта МКС ведётся съёмка и видео в 4K.',
   facts:['DSCOVR находится в точке Лагранжа L1, ≈ 1,5 млн км от Земли','Камера EPIC снимает полный диск каждые 1–2 часа','МКС летает на высоте около 400 км']}
];

/* ===== Утилиты ===== */
const $ = (id) => document.getElementById(id);
const planetEl = (p) => `<div class="planet ${p.id}" data-id="${p.id}" style="--accent:${p.color}"></div>`;
const visual = (p) => `<div class="vis ${p.id}-v">${planetEl(p)}</div>`;

/* ===== Текстуры: SVG-шум (feTurbulence) -> data-URI, бесшовно по горизонтали ===== */
const pal = (hs) => ({
  r: hs.map(h => parseInt(h.slice(1, 3), 16) / 255),
  g: hs.map(h => parseInt(h.slice(3, 5), 16) / 255),
  b: hs.map(h => parseInt(h.slice(5, 7), 16) / 255)
});
function tex(w, h, o){
  const tv = (v) => v.join(' '), ft = o.d ? 'discrete' : 'table';
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'><filter id='f' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'>`
    + `<feTurbulence type='${o.t || 'fractalNoise'}' baseFrequency='${o.f}' numOctaves='${o.o || 4}' seed='${o.s || 1}' stitchTiles='stitch'/>`
    + `<feColorMatrix values='1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 ${o.m || '0 0 0 0 1'}'/>`
    + `<feComponentTransfer><feFuncR type='${ft}' tableValues='${tv(o.r)}'/><feFuncG type='${ft}' tableValues='${tv(o.g)}'/><feFuncB type='${ft}' tableValues='${tv(o.b)}'/>`
    + (o.a ? `<feFuncA type='discrete' tableValues='${tv(o.a)}'/>` : '') + `</feComponentTransfer></filter><rect width='100%' height='100%' filter='url(%23f)'/></svg>`;
  return `url("data:image/svg+xml;utf8,${svg.replace(/#/g, '%23')}")`;
}
const skins = {
  gj1214b:  {f:'.006 .02', o:5, s:2, sp:'50s', c:['#063a52','#0e8aa0','#2de0d0','#bff7f0','#1fb8c4']},
  c55cnce:  {f:'.02 .02', o:2, s:5, t:'turbulence', d:1, sp:'30s', c:['#101a3a','#3b6cb0','#a9e6ff','#ffffff','#7fd8ff','#1c2a4a']},
  hd189733b:{f:'.004 .05', o:4, s:4, sp:'18s', c:['#07206e','#1a4fd0','#3f7dff','#8fb8ff','#1237a8']},
  kepler16b:{f:'.004 .035', o:4, s:6, sp:'45s', c:['#8a6234','#c79a62','#f3dcae','#e8c995','#b98a52']},
  corot7b:  {f:'.015 .02', o:5, s:3, t:'turbulence', sp:'70s', c:['#ffe27a','#ff6a10','#5a1505','#1c0603','#0a0201']},
  j1407b:   {f:'.004 .04', o:4, s:8, sp:'40s', c:['#4b2f1a','#8a6038','#c79a62','#e5c590','#7a5230']},
  wasp76b:  {f:'.012 .02', o:5, s:9, t:'turbulence', sp:'60s', c:['#ffb347','#d04a10','#3a1a14','#1b0f10','#0d0808']},
  wasp12b:  {f:'.01 .03', o:4, s:2, sp:'25s', c:['#1a0a08','#4a1a10','#a8400f','#ff8a2a','#2a0e08']},
  tres2b:   {f:'.02 .03', o:5, s:5, sp:'80s', c:['#020202','#0a0a0c','#151518','#2a1210','#050505']},
  k218b:    {f:'.008 .02', o:5, s:4, sp:'60s', c:['#0b4f7a','#1c8fb8','#6fd0d8','#e8f8f8','#2a9ab8']},
  gj436b:   {f:'.01 .03', o:4, s:7, sp:'50s', c:['#e8f4ff','#a9d8ff','#5aa9e8','#f2c27a','#ffffff']},
  psr1257b: {f:'.03 .03', o:5, s:1, sp:'60s', c:['#2a2a2e','#55555c','#8a8a92','#b5b0a8','#3a3a40']}
};
const texCache = {};
function applyTex(root){
  root.querySelectorAll('.planet').forEach((el) => {
    const id = el.dataset.id, k = skins[id]; if(!k) return;
    texCache[id] ||= tex(300, 150, {f:k.f, o:k.o, s:k.s, t:k.t, d:k.d, ...pal(k.c)});
    el.style.setProperty('--tex', texCache[id]);
    el.style.setProperty('--sp', k.sp || '40s');
  });
}
/* Земля и Луна: суша, облака и лунная поверхность */
const rs = document.documentElement.style;
rs.setProperty('--land', tex(400, 200, {f:'.012 .018', o:5, s:7, m:'1 0 0 0 0', a:[0,0,0,0,0,0,0,1,1,1,1,1], r:[0,.1,.22,.5,.85], g:[0,.3,.5,.55,.85], b:[0,.1,.2,.3,.8]}));
rs.setProperty('--cloud', tex(400, 200, {f:'.01 .022', o:5, s:3, m:'3.2 0 0 0 -1.25', r:[1,1], g:[1,1], b:[1,1]}));
rs.setProperty('--moon', tex(420, 420, {f:'.035', o:5, s:4, ...pal(['#1c1c1c','#505050','#8a8a8a','#b8b8b8','#6a6a6a'])}));

/* ===== Звёздный фон ===== */
const cv = $('stars'), cx = cv.getContext('2d');
let W, H, stars = [];
function resize(){
  W = cv.width = innerWidth; H = cv.height = innerHeight;
  stars = Array.from({length: Math.round(W * H / 5500)}, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 1.4 + .2, v: Math.random() * .25 + .03, t: Math.random() * 6
  }));
}
function frame(t){
  cx.clearRect(0, 0, W, H);
  cx.fillStyle = '#fff';
  for(const s of stars){
    s.y += s.v; if(s.y > H) s.y = 0;
    cx.globalAlpha = .5 + .5 * Math.sin(t / 900 + s.t);
    cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 6.3); cx.fill();
  }
  requestAnimationFrame(frame);
}
addEventListener('resize', resize);
resize(); requestAnimationFrame(frame);

/* ===== Каталог ===== */
$('grid').innerHTML = planets.map((p, i) => `
  <article class="card glass" style="--accent:${p.color}" data-cats="${p.cats.join(' ')}">
    ${visual(p)}
    <h3>${p.name}</h3>
    <p class="tag">${p.tag}</p>
    <p>${p.short}</p>
    <button class="btn" data-i="${i}">Подробнее</button>
  </article>`).join('');
applyTex($('grid'));

/* Фильтры */
$('filters').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if(!b) return;
  document.querySelectorAll('#filters .btn').forEach(x => x.classList.toggle('on', x === b));
  const f = b.dataset.f;
  document.querySelectorAll('.card').forEach(c =>
    c.classList.toggle('out', f !== 'all' && !c.dataset.cats.split(' ').includes(f)));
});

/* Модальное окно */
const modal = $('modal');
let lastBtn = null;
function openModal(i){
  const p = planets[i];
  modal.querySelector('.box').style.setProperty('--accent', p.color);
  $('mVis').innerHTML = planetEl(p);
  $('mVis').className = `vis ${p.id}-v`;
  applyTex($('mVis'));
  $('mName').textContent = p.name;
  $('mTag').textContent = p.tag;
  $('mTemp').textContent = p.temp;
  $('mDist').textContent = p.dist;
  $('mText').textContent = p.text;
  $('mFeel').textContent = p.feel;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  $('close').focus();
}
function closeModal(){
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  if(lastBtn) lastBtn.focus();
}
$('grid').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-i]'); if(!b) return;
  lastBtn = b; openModal(+b.dataset.i);
});
modal.addEventListener('click', (e) => { if(e.target === modal) closeModal(); });
$('close').addEventListener('click', closeModal);
addEventListener('keydown', (e) => { if(e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

/* ===== Таймлайн Земли ===== */
const screen = $('screen'), info = document.querySelector('.info');
$('years').innerHTML = eras.map((e, i) => `<button class="btn" data-i="${i}">${e.y}</button>`).join('');

function setEra(i){
  const e = eras[i];
  screen.dataset.era = e.key || e.y;
  $('hudMission').textContent = e.hud;
  $('hudYear').textContent = e.y;
  $('mission').textContent = e.mission;
  $('text').textContent = e.text;
  $('facts').innerHTML = e.facts.map(f => `<li>${f}</li>`).join('');
  document.querySelectorAll('#years .btn').forEach((b, k) => b.classList.toggle('on', k === i));
  info.classList.add('swap'); void info.offsetWidth; info.classList.remove('swap');
}
$('years').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if(b) setEra(+b.dataset.i);
});
setEra(0);

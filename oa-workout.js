/* OA workout tab: day cover cards -> day banner -> the app's own summary, muscle map and exercise cards. */
(function(){
if (typeof window.renderWorkout !== 'function' || window.__oaw) return;
window.__oaw = 1;
var LOGO_URL = 'https://omaratlam.github.io/oa-coaching/oa-logo.png';
var VIEW = 'grid';
var old = window.renderWorkout;

/* trained muscles are marked red on the figure, the strip and the list */
if (window.OA_MC) Object.keys(window.OA_MC).forEach(function(k){ window.OA_MC[k] = '#e11d1d'; });

function L(ar, en){ return LANG === 'en' ? en : ar; }
function title(d){ return LANG === 'en' ? (d.titleEn || d.title) : d.title; }
function kind(day){
  var t = [day.title, day.titleEn, day.subtitle].join(' ').toLowerCase();
  if (/push|دفع|بوش/.test(t)) return 'push';
  if (/pull|بول/.test(t)) return 'pull';
  if (/leg|lower|رجل|سفلي/.test(t)) return 'legs';
  if (/upper|full|core|cardio|علوي/.test(t)) return 'general';
  var g = { push:0, pull:0, legs:0 }, total = 0;
  (day.exercises || []).forEach(function(ex){
    var k = typeof oaMKey === 'function' ? oaMKey(ex.muscle) : '', s = Number(ex.sets) || 0;
    total += s;
    if (/^(Chest|Anterior Delt|Middle Delt|Triceps)$/.test(k)) g.push += s;
    else if (/^(Latiss|Biceps|Posterior Delt|Trapezius|Forearm)$/.test(k)) g.pull += s;
    else if (/^(Quadriceps|Hamstring|Gluteus|Calf|Adductors|Tibialis)$/.test(k)) g.legs += s;
  });
  if (total) for (var x in g) if (g[x] / total >= 0.6) return x;
  return 'general';
}
/* cover = his logo with the day's name under it, so any day in any program gets one */
var NAMES = [['anterior|انتيريور|أنتيريور','Anterior'],['posterior|بوستيريور','Posterior'],['push|بوش|دفع','Push'],['pull|بول(?![ي])|سحب','Pull'],
  ['upper|أبر|ابر|علوي','Upper'],['lower|لوور|سفلي','Lower'],['full ?body|فل ?بودي','Full Body'],['leg|ليج|رجل','Leg'],['chest|صدر','Chest'],
  ['back|ضهر|ظهر','Back'],['shoulder|كتف','Shoulders'],['arm|دراع|ذراع','Arms'],['core|abs|بطن','Core'],['cardio|كارديو','Cardio']];
var KIND = { push:'Push Day', pull:'Pull Day', legs:'Leg Day' };
function label(day){
  var texts = [day.titleEn, day.title, day.subtitle];
  for (var i = 0; i < texts.length; i++) {
    var t = String(texts[i] || '').toLowerCase(), hit = [];
    NAMES.forEach(function(n){ var m = t.match(new RegExp(n[0])); if (m) hit.push([m.index, n[1]]); });
    if (hit.length) return hit.sort(function(a, b){ return a[0] - b[0]; }).slice(0, 2).map(function(h){ return h[1]; }).join(' & ') + ' Day';
  }
  return KIND[kind(day)] || title(day);
}
/* his own cartoon artwork */
var M = 'https://media.beprime.site/t/coach-omar-atlam_6a6a62f853056e964d1a4b5b/site/01a23678-';
var PIC = { push:'4106-7ff0-9d41-3182abdae804', pull:'4106-7d6f-b136-89a5396ef6b3', legs:'4106-7c13-b0ba-11d4a729fb4e', anterior:'4106-7a41-8b6f-4d8f97d2cf95',
  posterior:'4106-77e6-849a-7b02f3e847af', upper:'4106-79e3-a196-46913535217a', limb:'4106-7cbf-a0c6-021f30613d1e', arm:'4106-7bb2-86ba-48aed767a326',
  full:'4106-791d-9287-0acadbb416d0', chest:'4106-7d56-acbc-18af8be8401e', back:'4106-7c61-b943-cc1633535547', shoulder:'4106-7de6-8d76-6b5804cb5c76',
  chestbi:'4106-7c92-bf11-f3e8a27972c0', chesttri:'4106-7806-a811-a196dfce877e', chestback:'4106-7463-bd8a-a6817f69f0ec', backtri:'4106-72e0-8895-4da633e2243d',
  backbi:'4106-7d31-a26e-197f857b0be7', bitri:'4106-718c-a5e4-4c9f940e5380', legcore:'4106-7aa8-b3b6-2e9cae7c4dbd', corecardio:'4106-7908-8c0e-a81d37e3169a',
  shouldercore:'4106-713b-93fe-315b7f61ccbf', plan:'4106-7f2f-b738-a05d6f90834c', diet:'4106-71f6-b6ed-129dd311bce3', high:'4106-7e69-90c8-2757fb676452',
  mod:'4106-78f7-b48b-498a2969c834', low:'4106-7fe5-812c-ceccf5dba9ba', focus:'4106-7c1e-8599-5f5155000e3a', stronger:'4106-7842-9579-5628398a494c' };
/* pictures already redone with the beard live in this repo */
var NEW = { mod:'mod-carb', low:'low-carb', focus:'focus', stronger:'stronger' };
function src(k){ return NEW[k] ? 'https://omaratlam.github.io/oa-coaching/files/art/' + NEW[k] + '.jpg' : M + PIC[k] + '.webp'; }
function pic(k){ return '<img class="oaw-pic" src="' + src(k) + '" alt="" referrerpolicy="no-referrer">'; }
/* which picture fits a day: its own words first, then the muscles it trains */
function picKey(day){
  var t = [day.titleEn, day.title, day.subtitle].join(' ').toLowerCase();
  function has(r){ return new RegExp(r).test(t); }
  if (has('anterior|انتيريور|أنتيريور')) return 'anterior';
  if (has('posterior|بوستيريور')) return 'posterior';
  if (has('upper ?limb')) return 'limb';
  if (has('full ?body|فل ?بودي')) return 'full';
  if (has('full ?arm')) return 'arm';
  if (has('push|بوش|دفع')) return 'push';
  if (has('pull|بول(?![ي])|سحب')) return 'pull';
  if (has('upper|أبر|ابر|علوي')) return 'upper';
  var c = has('chest|صدر'), b = has('\\bback\\b|ضهر|ظهر'), bi = has('\\bbi(ceps?)?\\b|باي(?![ة])'), tri = has('\\btri(ceps?)?\\b|تراي'),
      sh = has('shoulder|كتف'), core = has('core|abs|بطن'), leg = has('leg|lower|رجل|سفلي'), cardio = has('cardio|كارديو');
  if (c && b) return 'chestback'; if (c && bi) return 'chestbi'; if (c && tri) return 'chesttri';
  if (b && bi) return 'backbi'; if (b && tri) return 'backtri'; if (bi && tri) return 'bitri';
  if (leg && core) return 'legcore'; if (sh && core) return 'shouldercore';
  if (c) return 'chest'; if (b) return 'back'; if (sh) return 'shoulder'; if (leg) return 'legs';
  if (bi || tri || has('arm|دراع|ذراع')) return 'arm'; if (core || cardio) return 'corecardio';
  var k = kind(day); return PIC[k] ? k : 'plan';
}
/* if a picture cannot load, the logo card takes its place */
function art(day){ return '<span class="oaw-ph">' + cover(label(day)) + '<img class="oaw-pic" src="' + src(picKey(day)) + '" alt="' + esc(label(day)) + '" referrerpolicy="no-referrer" onerror="this.remove()"></span>'; }

/* banners on the client's home and food tabs */
function banner(){
  var nav = document.querySelector('.bnav .nbtn.act'), main = document.querySelector('#app .wrap');
  if (!nav || !main || main.querySelector('.oaw-ban')) return;
  var n = nav.textContent, keys = [];
  if (/الرئيسية|Home/i.test(n)) keys = ['stronger','focus'];
  else if (/الأكل|Food|Diet|Nutrition/i.test(n)) {
    var on = [].map.call(main.querySelectorAll('.on,.act,.active'), function(e){ return e.textContent; }).join(' ');
    keys = [/high ?carb|هاي ?كارب/i.test(on) ? 'high' : /low ?carb|لو ?كارب/i.test(on) ? 'low' : /mod[a-z]* ?carb|مود/i.test(on) ? 'mod' : 'diet'];
  }
  if (!keys.length) return;
  var box = document.createElement('div'); box.className = 'oaw-ban' + (keys.length > 1 ? ' two' : '');
  box.innerHTML = keys.map(pic).join('');
  [].forEach.call(box.querySelectorAll('img'), function(i){ i.onerror = function(){ i.remove(); }; });
  main.insertBefore(box, main.firstChild);
}
var oldRender = window.render;
if (typeof oldRender === 'function') window.render = function(){ var r = oldRender.apply(this, arguments); try { banner(); } catch (e) {} return r; };
setTimeout(banner, 800);

function cover(text){ return '<i class="oaw-art"><img src="' + LOGO_URL + '" alt="OA"><b dir="auto">' + esc(text) + '</b></i>'; }

function grid(days){
  return '<div class="oaw-sq">' + pic('plan') + '</div>' +
    '<div class="oaw-grid">' + days.map(function(d, i){
      return '<button type="button" class="oaw-tile" onclick="oawDay(' + i + ')">' + art(d) + '<small><bdi>' + esc(title(d)) + '</bdi> | ' + (d.exercises || []).length + ' ' + L('تمارين','exercises') + '</small></button>';
    }).join('') + '</div>';
}
function dayView(days){
  if (DAY_IDX >= days.length) DAY_IDX = 0;
  var day = days[DAY_IDX], box = document.createElement('template');
  box.innerHTML = old();
  var strip = box.content.querySelector('.day-strip'); if (strip) strip.remove();
  var head = box.content.querySelector('.bpd'), acts = head && head.querySelector('.bpb');
  if (acts) { acts.style.margin = '0 0 10px'; head.replaceWith(acts); }
  return '<button type="button" class="oaw-back" onclick="oawGrid()">' + L('→ كل الأيام','← All days') + '</button>' +
    '<div class="oaw-sq">' + art(day) + '</div>' + box.innerHTML;
}
window.renderWorkout = function(){
  var days = (DATA.training && DATA.training.days) ? DATA.training.days : [];
  if (!days.length) return old();
  try { return VIEW === 'grid' ? grid(days) : dayView(days); }
  catch (e) { return old(); }
};
function top(){ try { window.scrollTo(0, 0); } catch (e) {} }
window.oawDay = function(i){ DAY_IDX = i; VIEW = 'day'; window.OA_BPOPEN = false; render(); top(); };
window.oawGrid = function(){ VIEW = 'grid'; render(); top(); };
/* a tap on the bottom bar always starts from the day cards */
document.addEventListener('click', function(e){ if (e.target && e.target.closest && e.target.closest('.bnav')) VIEW = 'grid'; }, true);

var g = 'background:repeating-radial-gradient(circle at 50% 36%,transparent 0 27px,rgba(255,255,255,.045) 27px 28px),radial-gradient(90% 75% at 50% 30%,#4a0d10 0,#1a0a0c 55%,#09090a 100%)';
var st = document.createElement('style');
st.textContent =
'.oaw-sq{border-radius:24px;overflow:hidden;margin:0 0 14px;background:#0b0b0d}' +
'.oaw-pic{width:100%;height:auto;aspect-ratio:1;object-fit:cover;display:block}' +
'.oaw-ph{position:relative;display:block;width:100%;aspect-ratio:1;' + g + '}' +
'.oaw-ph .oaw-pic{position:absolute;inset:0;height:100%}' +
'.oaw-grid{display:grid;grid-template-columns:1fr 1fr;gap:11px}' +
'.oaw-tile{display:block;min-width:0;border:1px solid rgba(255,180,0,.28);padding:0;border-radius:20px;overflow:hidden;background:#111319;color:#fff;font-family:inherit;cursor:pointer;transition:transform .15s}' +
'.oaw-tile:active{transform:scale(.96)}' +
'.oaw-ban{margin:0 0 12px;border-radius:22px;overflow:hidden}' +
'.oaw-ban.two{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;border-radius:0}' +
'.oaw-ban.two img{flex:0 0 86%;width:86%;border-radius:22px;scroll-snap-align:center}' +
'.oaw-art{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-style:normal;color:#fff;height:100%;padding:14px 4px 8px;box-sizing:border-box}' +
'.oaw-art img{width:64px;height:auto;display:block}' +
'.oaw-art b{font-size:18px;font-weight:900;line-height:1.2;text-align:center}' +
'.oaw-tile small{display:block;font-size:12px;font-weight:700;opacity:.8;text-align:center;line-height:1.4;padding:8px 6px}' +
'.oaw-back{background:none;border:0;color:inherit;font:inherit;font-weight:800;padding:4px 0 10px;cursor:pointer}' +
'.bpv .pl{background:#e11d1d;color:#fff;box-shadow:0 4px 20px rgba(225,29,29,.45)}';
document.head.appendChild(st);
})();

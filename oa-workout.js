/* OA workout tab: day cover cards -> day banner -> the app's own summary, muscle map and exercise cards. */
(function(){
if (typeof window.renderWorkout !== 'function' || window.__oaw) return;
window.__oaw = 1;
var LOGO_URL = 'https://omaratlam.github.io/oa-coaching/oa-logo.png';
var VIEW = 'grid';
var old = window.renderWorkout;

/* the app carries an older muscle figure inline; swap in the detailed one (body.js) */
(function(){
  var s = document.createElement('script');
  s.src = 'https://omaratlam.github.io/oa-coaching/body.js?v=15';
  s.onload = function(){
    var el = document.getElementById('oaBpB');
    if (el && el.getAttribute('data-m') && typeof window.oaBpMount === 'function') { el.removeAttribute('data-m'); window.oaBpMount(); }
  };
  document.head.appendChild(s);
})();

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
/* his own artwork, all hosted in this repo */
var PIC = { mod:'mod-carb', low:'low-carb', focus:'focus', stronger:'stronger', shoulder:'shoulder', chestbi:'chest-bi', chesttri:'chest-tri', chestback:'chest-back', backtri:'back-tri', backbi:'back-bi', bitri:'bi-tri', push:'push', plan:'workout-plan', pull:'pull', legcore:'leg-core', corecardio:'core-cardio', shouldercore:'shoulder-core', diet:'diet-plan', arm:'full-arm', full:'full-body', chest:'chest', back:'back', legs:'leg-day', anterior:'anterior', posterior:'posterior', upper:'upper-body', limb:'upper-limb', high:'high-carb' };
function src(k){ return 'https://omaratlam.github.io/oa-coaching/files/art/' + PIC[k] + '.jpg'; }
function pic(k){ return '<img class="oaw-pic" src="' + src(k) + '" alt="">'; }
/* a picture the coach chose in the admin panel wins over the automatic one */
function chosen(key){
  var v = DATA && DATA.art && DATA.art[key];
  if (!v) return '';
  if (/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(v)) return v;
  return /^[a-z0-9-]+$/.test(v) ? 'https://omaratlam.github.io/oa-coaching/files/art/' + v + '.jpg' : '';
}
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
function art(day){ return '<span class="oaw-ph">' + cover(label(day)) + '<img class="oaw-pic" src="' + (chosen('d' + day.dayNum) || src(picKey(day))) + '" alt="' + esc(label(day)) + '" onerror="this.parentNode.classList.add(\'nopic\');this.remove()"></span>'; }

/* banners on the client's home and food tabs */
function banner(){
  var nav = document.querySelector('.bnav .nbtn.act'), main = document.querySelector('#app .wrap');
  if (!nav || !main || main.querySelector('.oaw-ban')) return;
  var n = nav.textContent, keys = [], mine = '';
  if (/الرئيسية|Home/i.test(n)) keys = ['stronger','focus'];
  else if (/الأكل|Food|Diet|Nutrition/i.test(n)) {
    var view = typeof DIET_VIEW === 'string' ? DIET_VIEW : '';
    var one = !!(DATA && DATA.onePlan);
    keys = [view === 'training' ? (one ? 'diet' : 'high') : view === 'mod' ? 'mod' : view === 'rest' ? 'low' : 'diet'];
    mine = chosen(view === 'training' ? (one ? 'one' : 'high') : view === 'mod' ? 'mod' : view === 'rest' ? 'low' : '');
  }
  if (!keys.length) return;
  var box = document.createElement('div'); box.className = 'oaw-ban' + (keys.length > 1 ? ' two' : '');
  box.innerHTML = mine ? '<img class="oaw-pic" src="' + mine + '" alt="">' : keys.map(pic).join('');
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
'.oaw-ban.two{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;border-radius:0;scrollbar-width:none;-webkit-overflow-scrolling:touch}' +
'.oaw-ban.two::-webkit-scrollbar{display:none}' +
'.oaw-ban.two img{flex:0 0 86%;width:86%;border-radius:22px;scroll-snap-align:center}' +
'.oaw-art{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-style:normal;color:#fff;height:100%;padding:14px 4px 8px;box-sizing:border-box}' +
'.oaw-art img{width:64px;height:auto;display:block}' +
'.oaw-art b{font-size:18px;font-weight:900;line-height:1.2;text-align:center}' +
'.oaw-tile small{display:block;font-size:12px;font-weight:700;opacity:.8;text-align:center;line-height:1.4;padding:8px 6px}' +
'.oaw-back{background:none;border:0;color:inherit;font:inherit;font-weight:800;padding:4px 0 10px;cursor:pointer}' +
'.bpv .pl{background:#e11d1d;color:#fff;box-shadow:0 4px 20px rgba(225,29,29,.45)}';
document.head.appendChild(st);
})();

/* Diet plan by carbs: High Carb (the old training-day diet), Mod Carb (new), Low Carb (the old rest-day diet). */
(function(){
var need = ['getEffectiveDiet','renderDiet','openDietView','renderDietMealsHtml','dietSuffix','dayKey','T','render5BoxMacros'];
if (window.__oad || need.some(function(n){ return typeof window[n] !== 'function'; })) return;
window.__oad = 1;
var PLANS = [
  { mode:'training', name:'High Carb', img:'high-carb', color:'#e11d1d' },
  { mode:'mod', name:'Mod Carb', img:'mod-carb', color:'#f59e0b' },
  { mode:'rest', name:'Low Carb', img:'low-carb', color:'#38bdf8' }
];
function L(ar, en){ return LANG === 'en' ? en : ar; }
function raw(m){ return DATA && (m === 'mod' ? DATA.modDiet : m === 'rest' ? DATA.restDiet : DATA.diet); }
function one(){ return !!(DATA && DATA.onePlan); }
function nameOf(p){ return one() && p.mode === 'training' ? 'Diet Plan' : p.name; }
function filled(m){ var d = raw(m); return !!(d && d.meals && d.meals.length); }
var EMPTY = { meals:[], totals:{ kcal:0, p:0, c:0, f:0 }, micros:{}, microDefs:[] };

/* run one of the app's own functions on the Mod plan, with its own saved ticks and swaps */
function asMod(fn){
  var diet = DATA.diet, key = window.dayKey;
  DATA.diet = DATA.modDiet || EMPTY;
  window.dayKey = function(s){ return key(s === 'swaps' || s === 'meals' ? s + '_mod' : s); };
  try { return fn(); } finally { DATA.diet = diet; window.dayKey = key; }
}

var eff = window.getEffectiveDiet;
window.getEffectiveDiet = function(o){
  var m = o || DIET_MODE;
  if (m !== 'mod') return eff(m);
  return asMod(function(){ return eff('training'); });
};
window.dietSuffix = function(base){ return DIET_MODE === 'rest' ? base + '_rest' : DIET_MODE === 'mod' ? base + '_mod' : base; };

var open = window.openDietView;
window.openDietView = function(m){ if (m === 'mod') DIET_MODE = 'mod'; return open(m); };

var meals = window.renderDietMealsHtml;
window.renderDietMealsHtml = function(diet, m){
  if (m !== 'mod') return meals(diet, m);
  var key = window.dayKey;
  window.dayKey = function(s){ return key(s === 'meals' ? 'meals_mod' : s); };
  try { return meals(diet, m); } finally { window.dayKey = key; }
};

/* the alternatives window looks up the original food in DATA.diet */
var swapModal = window.renderSmartSwapModal;
if (typeof swapModal === 'function') window.renderSmartSwapModal = function(){
  if (DIET_MODE !== 'mod') return swapModal.apply(this, arguments);
  var diet = DATA.diet; DATA.diet = DATA.modDiet || EMPTY;
  try { return swapModal.apply(this, arguments); } finally { DATA.diet = diet; }
};

/* meals ticked on the Mod plan count in the daily totals */
var summary = window.getDayNutritionSummary;
if (typeof summary === 'function') window.getDayNutritionSummary = function(date){
  var r = summary(date);
  if (!filled('mod')) return r;
  var done = lsGet(dayKeyFor(date || TODAY_KEY, 'meals_mod'), {});
  (window.getEffectiveDiet('mod').meals || []).forEach(function(m, i){
    if (!done[i]) return;
    r.kcal = Math.round(r.kcal + m.totals.kcal);
    ['p','c','f'].forEach(function(k){ r[k] = Math.round((r[k] + m.totals[k]) * 10) / 10; });
    r.count++;
  });
  return r;
};

var text = window.T;
window.T = function(k){
  if (k === 'trainDayDiet') return one() ? 'Diet Plan' : 'High Carb';
  if (k === 'restDayDiet') return 'Low Carb';
  if (k === 'noRestDiet') return L('لسه مفيش خطة Low Carb', 'No Low Carb plan yet');
  return text.apply(this, arguments);
};

function pic(p){
  var single = one() && p.mode === 'training', v = DATA && DATA.art && DATA.art[single ? 'one' : p.mode === 'training' ? 'high' : p.mode === 'mod' ? 'mod' : 'low'];
  var base = 'https://omaratlam.github.io/oa-coaching/files/art/';
  var url = /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(v || '') ? v : base + (/^[a-z0-9-]+$/.test(v || '') ? v : single ? 'diet-plan' : p.img) + '.jpg';
  return '<img src="' + url + '" alt="" onerror="this.remove()">';
}
function card(p){
  var d = window.getEffectiveDiet(p.mode), t = d.totals || EMPTY.totals;
  return '<button type="button" class="oad-card" style="--c:' + p.color + '" onclick="openDietView(\'' + p.mode + '\')">' +
    '<span class="oad-img">' + pic(p) + '</span>' +
    '<span class="oad-txt"><b dir="ltr">' + nameOf(p) + '</b>' +
    '<small>' + d.meals.length + ' ' + L('وجبات','meals') + ' | ' + Math.round(t.kcal) + ' ' + L('سعر','kcal') + '</small>' +
    '<small dir="ltr">P ' + Math.round(t.p) + ' · C ' + Math.round(t.c) + ' · F ' + Math.round(t.f) + '</small></span></button>';
}
function detail(p){
  DIET_MODE = p.mode;
  var d = window.getEffectiveDiet(p.mode);
  return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">' +
      '<button type="button" class="btn btn-dark btn-sm" onclick="openDietView(\'hub\')">' + L('→ رجوع','← Back') + '</button>' +
      '<span class="pill pill-gold" style="font-size:12px;padding:5px 12px">' + nameOf(p) + '</span>' +
      '<button type="button" class="ibtn" onclick="downloadPdf()">📄 ' + T('pdf') + '</button></div>' +
    '<div class="card oa-day"><div class="card-h"><h3 class="card-t">' + nameOf(p) + '</h3></div>' + render5BoxMacros(d.totals, 'openFullNutrition()') + '</div>' +
    '<div class="mtabs">' + d.meals.map(function(m, i){
      return '<button type="button" onclick="var e=document.getElementById(\'oaMeal' + i + '\');if(e)e.scrollIntoView({behavior:\'smooth\',block:\'start\'})">' + esc(LANG === 'ar' ? m.title : (m.titleEn || m.title)) + '</button>';
    }).join('') + '</div>' + window.renderDietMealsHtml(d, p.mode);
}
window.renderDiet = function(){
  var now = PLANS.filter(function(p){ return p.mode === DIET_VIEW; })[0];
  if (now) return detail(now);
  var list = PLANS.filter(function(p, i){ return i === 0 || (!one() && filled(p.mode)); });
  return '<div style="font-size:12px;font-weight:900;color:var(--gold);margin:2px 4px 10px">🥗 ' + L('خطة التغذية — اختار الخطة','Nutrition plan — choose a plan') + '</div>' + list.map(card).join('');
};

var st = document.createElement('style');
st.textContent =
'.oad-card{display:flex;align-items:center;gap:13px;width:100%;margin:0 0 12px;padding:10px;border-radius:20px;border:1.5px solid var(--c);background:var(--card);color:inherit;font-family:inherit;text-align:start;cursor:pointer;box-shadow:var(--shadow);transition:transform .15s}' +
'.oad-card:active{transform:scale(.98)}' +
'.oad-img{flex:0 0 104px;height:104px;border-radius:14px;overflow:hidden;background:#111}' +
'.oad-img img{width:100%;height:100%;object-fit:cover;display:block}' +
'.oad-txt{display:flex;flex-direction:column;gap:5px;min-width:0}' +
'.oad-txt b{font-size:19px;font-weight:900;color:var(--c);text-align:start}' +
'.oad-txt small{font-size:12px;font-weight:700;opacity:.85}';
document.head.appendChild(st);
})();

/* Exercise cards: coach-set muscles, logging style and notes (from the My Exercises sheet), shown on every card. */
(function(){
if (window.__oax) return;
window.__oax = 1;
var INFO = null, FETCHING = false, TMR = 0;
function isEn(){ try { return LANG === 'en'; } catch (e) { return false; } }
function L(ar, en){ return isEn() ? en : ar; }
function key(s){ return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
var TYPES = {
  weight:     { ar: 'وزن × عدّات', en: 'Weight × reps', ic: '🏋️' },
  bodyweight: { ar: 'وزن الجسم', en: 'Bodyweight', ic: '🤸' },
  time:       { ar: 'وقت (ثواني)', en: 'Time (sec)', ic: '⏱' },
  reps:       { ar: 'عدّات بس', en: 'Reps only', ic: '🔁' },
  distance:   { ar: 'مسافة', en: 'Distance', ic: '📏' }
};
function load(){
  if (INFO || FETCHING) return;
  var code = ''; try { code = CODE; } catch (e) {}
  if (!code || !window.google || !google.script || !google.script.run) return;
  FETCHING = true;
  google.script.run.withSuccessHandler(function(r){
    FETCHING = false;
    if (r && r.ok && r.info) { INFO = r.info; sched(); }
  }).withFailureHandler(function(){ FETCHING = false; }).getExInfo(code);
}
function chips(list, cls){
  return list.map(function(m){ return '<span class="oax-c ' + cls + '">' + esc(m) + '</span>'; }).join('');
}
function decorate(){
  load();
  if (!INFO) return;
  var cards = document.querySelectorAll('.card.ex, .bpc');
  for (var i = 0; i < cards.length; i++) {
    var c = cards[i], nm = c.querySelector('.ex-name, .bpch b');
    if (!nm) continue;
    var k = key(nm.textContent), sig = k;
    var f = INFO[k];
    if (!f) continue;
    var t = TYPES[f.t] ? f.t : '';
    var want = sig + '|' + (f.m || '') + '|' + (f.s || '') + '|' + (f.n || '') + '|' + t + '|' + (isEn() ? 'e' : 'a');
    if (c.getAttribute('data-oax') !== want) {
      c.setAttribute('data-oax', want);
      var old = c.querySelector('.oax'); if (old) old.remove();
      var sec = String(f.s || '').split(/[|,،]/).map(function(x){ return x.trim(); }).filter(Boolean);
      var h = '';
      if (f.m) h += '<div class="oax-r"><i>' + L('الأساسية', 'Primary') + '</i>' + chips([f.m], 'p') + '</div>';
      if (sec.length) h += '<div class="oax-r"><i>' + L('الثانوية', 'Secondary') + '</i>' + chips(sec, 's') + '</div>';
      if (t) h += '<div class="oax-r"><i>' + L('التسجيل', 'Logging') + '</i><span class="oax-c t">' + TYPES[t].ic + ' ' + esc(isEn() ? TYPES[t].en : TYPES[t].ar) + '</span></div>';
      if (f.n) h += '<div class="oax-n"><b>📝 ' + L('ملاحظة الكوتش', 'Coach note') + '</b><span>' + esc(f.n) + '</span></div>';
      if (h) {
        var box = document.createElement('div'); box.className = 'oax'; box.innerHTML = h;
        var bsr = c.querySelector('.bpsr');
        var stats = c.querySelector('.stats');
        if (bsr && bsr.parentNode === c) bsr.after(box);
        else if (stats && stats.parentNode === c) c.insertBefore(box, stats); else { var hd = c.querySelector('.head'); if (hd && hd.parentNode === c) hd.after(box); else c.appendChild(box); }
      }
      var cls = c.className.replace(/\boax-t-\w+\b/g, '').trim();
      c.className = t ? cls + ' oax-t-' + t : cls;
      var tag = c.querySelector('.head .tag'); if (tag && f.m) { tag.style.display = 'none'; }
      var st = c.querySelectorAll('.stats .stat');
      if (st[1]) { var lb = st[1].querySelector('span'); if (lb && !lb.hasAttribute('data-o')) lb.setAttribute('data-o', lb.textContent); if (lb) lb.textContent = t === 'time' ? L('ثواني', 'Sec') : t === 'distance' ? L('مسافة', 'Dist') : lb.getAttribute('data-o'); }
    }
    var bl = c.querySelector('.bpl[id^="oaBpL"]');
    if (bl && t && t !== 'weight') {
      var ths = bl.querySelectorAll('table th');
      if (ths[2]) {
        var lab2 = t === 'time' ? L('الثواني', 'Seconds') : t === 'distance' ? L('المسافة', 'Distance') : L('العدات', 'Reps');
        if (ths[2].textContent !== lab2) ths[2].textContent = lab2;
      }
      if (typeof window.oaBpState === 'function') {
        try { window.oaBpState(bl.id.slice(6)).rows.forEach(function(r){ r.w = ''; }); } catch (e) {}
      }
    }
    var hd2 = c.querySelector('.lg .lrow.hd');
    if (hd2 && t && t !== 'weight') {
      var s3 = hd2.children[2];
      if (s3) {
        var lab = t === 'time' ? L('الثواني', 'Seconds') : t === 'distance' ? L('المسافة', 'Distance') : L('العدات', 'Reps');
        if (s3.textContent !== lab) s3.textContent = lab;
      }
      var lg = c.querySelector('.lg'); if (lg) lg.classList.add('oax-lg');
    }
  }
}
function sched(){ clearTimeout(TMR); TMR = setTimeout(function(){ try { decorate(); } catch (e) {} }, 60); }
var mo = new MutationObserver(sched);
function start(){
  var root = document.getElementById('app') || document.body;
  mo.observe(root, { childList: true, subtree: true });
  sched();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

var st = document.createElement('style');
st.textContent =
'.oax{margin:2px 0 12px;padding:11px 12px;border-radius:16px;background:linear-gradient(180deg,rgba(255,180,0,.09),rgba(255,180,0,.03));border:1px solid rgba(255,180,0,.22);display:flex;flex-direction:column;gap:8px}' +
'.oax-r{display:flex;align-items:center;flex-wrap:wrap;gap:6px}' +
'.oax-r i{font-style:normal;font-size:11px;font-weight:800;opacity:.65;min-width:52px}' +
'.oax-c{display:inline-block;font-size:12px;font-weight:800;line-height:1;padding:6px 10px;border-radius:999px;border:1px solid transparent}' +
'.oax-c.p{background:#e11d1d;color:#fff;box-shadow:0 2px 10px rgba(225,29,29,.35)}' +
'.oax-c.s{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:inherit}' +
'.oax-c.t{background:rgba(255,180,0,.16);border-color:rgba(255,180,0,.45);color:var(--gold,#ffb400)}' +
'.oax-n{display:flex;flex-direction:column;gap:4px;padding:9px 11px;border-radius:12px;background:rgba(0,0,0,.18);border-inline-start:3px solid var(--gold,#ffb400);font-size:13px;line-height:1.55}' +
'.oax-n b{font-size:12px;color:var(--gold,#ffb400)}' +
'.oax-n span{white-space:pre-wrap;word-break:break-word}' +
'.oax-t-reps .bpl .bpu,.oax-t-time .bpl .bpu,.oax-t-bodyweight .bpl .bpu,.oax-t-distance .bpl .bpu,.oax-t-reps .bpl tr>*:nth-child(2),.oax-t-time .bpl tr>*:nth-child(2),.oax-t-bodyweight .bpl tr>*:nth-child(2),.oax-t-distance .bpl tr>*:nth-child(2){display:none!important}' +
'.oax-t-reps .lg .lrow>*:nth-child(2),.oax-t-time .lg .lrow>*:nth-child(2),.oax-t-bodyweight .lg .lrow>*:nth-child(2),.oax-t-distance .lg .lrow>*:nth-child(2){display:none!important}' +
'.oax-t-reps .lg .lrow,.oax-t-time .lg .lrow,.oax-t-bodyweight .lg .lrow,.oax-t-distance .lg .lrow{grid-template-columns:1fr 1fr!important}';
document.head.appendChild(st);
})();
;(function(){try{if(document.getElementById('oa-vid-fit'))return;var s=document.createElement('style');s.id='oa-vid-fit';s.textContent='.bpv{aspect-ratio:4/5!important;max-height:70vh}.bpv img.fg{object-fit:cover!important;object-position:center!important}';document.head.appendChild(s);}catch(e){}})();
;(function(){try{
function up(){document.querySelectorAll('.bpv img').forEach(function(im){if(im.getAttribute('data-hq'))return;var m=(im.getAttribute('src')||'').match(/\/vi\/([\w-]{11})\//);if(!m)return;im.setAttribute('data-hq','1');var id=m[1],list=['maxresdefault','sddefault','hqdefault'],i=0;im.onerror=function(){i++;if(i<list.length)im.src='https://i.ytimg.com/vi/'+id+'/'+list[i]+'.jpg';};im.onload=function(){if(im.naturalWidth&&im.naturalWidth<200&&i<list.length-1){im.onerror();}};im.src='https://i.ytimg.com/vi/'+id+'/'+list[0]+'.jpg';});}
new MutationObserver(function(){clearTimeout(up._t);up._t=setTimeout(up,80);}).observe(document.documentElement,{childList:true,subtree:true});up();
}catch(e){}})();
;(function(){try{
var orig=window.openVideo;
function yid(u){var m=String(u||'').match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);return m?m[1]:'';}
if(!document.getElementById('oa-vm-css')){var s=document.createElement('style');s.id='oa-vm-css';s.textContent='#oaVM{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);opacity:0;transition:opacity .25s}#oaVM.on{opacity:1}#oaVM .vb{position:relative;width:min(92vw,calc(78vh*9/16));aspect-ratio:9/16;max-height:82vh;border-radius:20px;overflow:hidden;background:#000;box-shadow:0 20px 70px rgba(0,0,0,.7);transform:scale(.6);transition:transform .3s cubic-bezier(.2,.9,.3,1.2)}#oaVM.on .vb{transform:scale(1)}#oaVM iframe{width:100%;height:100%;border:0;display:block}#oaVM .vx{position:absolute;top:8px;inset-inline-end:8px;z-index:2;width:34px;height:34px;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;font-size:18px;font-weight:900}';document.head.appendChild(s);}
window.openVideo=function(name,url){
 var id=yid(url);if(!id){return orig&&orig.apply(this,arguments);}
 var old=document.getElementById('oaVM');if(old)old.remove();
 var d=document.createElement('div');d.id='oaVM';
 d.innerHTML='<div class="vb"><button class="vx" type="button">✕</button><iframe allow="autoplay; encrypted-media; fullscreen" allowfullscreen src="https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0&playsinline=1&modestbranding=1"></iframe></div>';
 function close(){d.classList.remove('on');setTimeout(function(){d.remove();},250);}
 d.addEventListener('click',function(e){if(e.target===d||e.target.className==='vx')close();});
 document.body.appendChild(d);requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('on');});});
};
}catch(e){}})();
;(function(){try{
if(!document.getElementById('oa-ov-css')){var s=document.createElement('style');s.id='oa-ov-css';
s.textContent='@keyframes oaFade{from{opacity:0}to{opacity:1}}@keyframes oaZoom{from{opacity:0;transform:scale(.82) translateY(14px)}to{opacity:1;transform:none}}.oa-ov{-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);background-color:rgba(0,0,0,.5)!important;animation:oaFade .22s ease-out}.oa-ov>*{animation:oaZoom .32s cubic-bezier(.2,.9,.3,1.15);transform-origin:center;border-radius:22px}';
document.head.appendChild(s);}
function chk(el){if(!el||el.nodeType!==1||el.id==='oaVM'||el.classList.contains('oa-ov'))return;
 var cs=getComputedStyle(el);if(cs.position!=='fixed')return;
 var r=el.getBoundingClientRect();if(r.width<innerWidth*.9||r.height<innerHeight*.9)return;
 if(el.classList.contains('top')||el.tagName==='HEADER'||el.tagName==='NAV')return;
 if(!el.firstElementChild||el.querySelector('input[type=file]')&&false)return;
 el.classList.add('oa-ov');}
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){chk(n);if(n.nodeType===1&&n.parentNode&&n.parentNode!==document.body)chk(n);});});}).observe(document.documentElement,{childList:true,subtree:true});
}catch(e){}})();
;(function(){try{
if(!document.getElementById('oa-diet-css')){var s=document.createElement('style');s.id='oa-diet-css';
s.textContent='.oa-day{position:relative;border:1.5px solid rgba(250,204,21,.65)!important;background:linear-gradient(160deg,rgba(250,204,21,.16),rgba(225,29,29,.10) 55%,rgba(13,13,16,.95))!important;box-shadow:0 0 0 1px rgba(250,204,21,.12),0 14px 40px rgba(250,204,21,.14);padding-top:34px!important}.oa-day::before{content:"إجمالي اليوم كله";position:absolute;top:-1px;inset-inline-start:18px;background:#facc15;color:#111;font-weight:900;font-size:12px;padding:5px 14px;border-radius:0 0 12px 12px}.oa-day .oa-row{zoom:1.1}.oa-day .oa-row>*{box-shadow:0 6px 18px rgba(0,0,0,.35)}.oa-meal .oa-row{zoom:.88}.oa-meal .oa-row>*{filter:saturate(.78) brightness(.95)}';
document.head.appendChild(s);}
function run(){
 if(!document.body||document.body.textContent.indexOf('kcal')<0)return;
 var it=document.evaluate("//*[normalize-space(text())='kcal']",document,null,XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,null);
 var seen=[],cards=[];
 for(var i=0;i<it.snapshotLength;i++){
  var n=it.snapshotItem(i),row=null,e=n.parentElement;
  for(var k=0;k<5&&e;k++,e=e.parentElement){if(e.children.length===4&&/بروتين/.test(e.textContent)&&/كارب/.test(e.textContent)&&/دهون/.test(e.textContent)){row=e;break;}}
  if(!row||seen.indexOf(row)>=0)continue;seen.push(row);
  var card=(row.closest&&row.closest('.card'))||row.parentElement;if(!card||card===document.body)continue;
  var t=card.textContent;
  
  row.classList.add('oa-row');cards.push(card);
 }
 cards.forEach(function(c,i){if(c.getAttribute('data-oad'))return;var meal=/الوجبة|تم تناولها|قبل التمرين|بعد التمرين/.test(c.textContent.slice(0,140));c.setAttribute('data-oad','1');c.classList.add(meal||i>0?'oa-meal':'oa-day');});
}
var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,120);}).observe(document.documentElement,{childList:true,subtree:true});run();
}catch(e){}})();
;(function(){try{
var s=document.createElement('style');s.id='oa-smooth-css';
s.textContent='@keyframes oaRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}html{scroll-behavior:smooth}.card,.bpc,.bpsum,.bpd,.oaacc{animation:oaRise .35s ease-out both}button,.btn,.chip,.tab,[onclick]{transition:transform .15s ease,filter .15s ease,background-color .2s ease,opacity .2s ease}button:active,.btn:active,[onclick]:active{transform:scale(.97)}img{transition:opacity .25s ease}.oa-nologo{display:none!important}';
document.head.appendChild(s);
function run(){
 var L=window.LOGO;if(!L||!document.querySelector('.bpd,.bpc,.card.ex'))return;
 document.querySelectorAll('.bpd img,.bpc img,.card.ex img,.bpv img,.bpsum img').forEach(function(im){if(im.src===L||im.getAttribute('src')===L)im.classList.add('oa-nologo');});
 document.querySelectorAll('.bpv').forEach(function(v){if(!v.getAttribute('data-nl')){v.setAttribute('data-nl','1');v.style.background='#0b0d12';v.style.backgroundImage='none';}});
}
var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,60);}).observe(document.documentElement,{childList:true,subtree:true});run();
}catch(e){}})();

;(function(){try{var s=document.createElement('style');s.id='oa-v3';s.textContent='.oaw-ph:not(.nopic) .oaw-art{visibility:hidden}.oa-day{border:2px solid #facc15!important;background:linear-gradient(160deg,rgba(250,204,21,.22),rgba(225,29,29,.14) 60%,#0d0d10)!important;box-shadow:0 16px 44px rgba(250,204,21,.22)!important;padding:40px 14px 18px!important;border-radius:26px!important;position:relative!important}.oa-day::before{content:"إجمالي اليوم كله";position:absolute;top:0;inset-inline-start:20px;background:#facc15;color:#111;font-weight:900;font-size:13px;padding:6px 16px;border-radius:0 0 14px 14px}.oa-day .card-t{font-size:26px!important;font-weight:900!important;color:#facc15!important}.oa-day .oa-row{zoom:1.12!important}.oa-meal{border-color:rgba(255,255,255,.08)!important;background:rgba(255,255,255,.025)!important}';document.head.appendChild(s);}catch(e){}})();
;(function(){try{var s=document.createElement('style');s.id='oa-nomac';s.textContent='.seg-tabs:has([onclick*="mode=\'mac\'"]){display:none!important}';document.head.appendChild(s);
function fix(){try{if(window.SWAP_CTX&&window.SWAP_CTX.mode==='mac')window.SWAP_CTX.mode='cal';}catch(e){}}
var f=window.renderSmartSwapModal;if(typeof f==='function'){window.renderSmartSwapModal=function(){fix();return f.apply(this,arguments);};}
}catch(e){}})();

;(function(){try{
var s=document.createElement('style');s.id='oa-tools-split';
s.textContent='.oa-trk,.oa-alt{position:relative!important;border-radius:28px!important;padding-top:46px!important;overflow:hidden}'
+'.oa-trk{border:2px solid #facc15!important;background:linear-gradient(165deg,rgba(250,204,21,.20),rgba(225,29,29,.10) 55%,#0d0d10)!important;box-shadow:0 14px 40px rgba(250,204,21,.18)!important;margin-bottom:34px!important}'
+'.oa-trk::before{content:"🍽️ تغذيتي اليوم";position:absolute;top:0;right:0;left:0;text-align:center;background:linear-gradient(90deg,#facc15,#f59e0b);color:#111;font-weight:900;font-size:15px;padding:9px 0}'
+'.oa-alt{border:2px solid #38bdf8!important;background:linear-gradient(165deg,rgba(56,189,248,.20),rgba(99,102,241,.12) 55%,#0b0d14)!important;box-shadow:0 14px 40px rgba(56,189,248,.18)!important}'
+'.oa-alt::before{content:"🔄 أداة بدائل الأكل";position:absolute;top:0;right:0;left:0;text-align:center;background:linear-gradient(90deg,#38bdf8,#6366f1);color:#fff;font-weight:900;font-size:15px;padding:9px 0}'
+'.oa-alt .card-t,.oa-alt>h2:first-child,.oa-alt>h3:first-child{display:none!important}';
document.head.appendChild(s);
function mark(){
 var cs=document.querySelectorAll('.card:not([data-oats])');
 for(var i=0;i<cs.length;i++){var c=cs[i],t=c.textContent||'';
  if(c.querySelector('.card .card'))continue;
  if(t.indexOf('أداة بدائل الأكل')>-1&&t.indexOf('بتاكل إيه')>-1){c.classList.add('oa-alt');c.setAttribute('data-oats','1');}
  else if(t.indexOf('أكلات اليوم المسجلة')>-1&&t.indexOf('أداة بدائل الأكل')<0){c.classList.add('oa-trk');c.setAttribute('data-oats','1');}
 }}
var tm;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(mark,100);}).observe(document.documentElement,{childList:true,subtree:true});mark();
}catch(e){}})();

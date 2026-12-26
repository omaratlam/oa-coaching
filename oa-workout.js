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
function cover(text){ return '<i class="oaw-art"><img src="' + LOGO_URL + '" alt="OA"><b dir="auto">' + esc(text) + '</b></i>'; }

function grid(days){
  return '<div class="oaw-hero">' + cover('Workout Days') + '</div>' +
    '<div class="oaw-grid">' + days.map(function(d, i){
      return '<button type="button" class="oaw-tile" onclick="oawDay(' + i + ')">' + cover(label(d)) + '<small><bdi>' + esc(title(d)) + '</bdi> | ' + (d.exercises || []).length + ' ' + L('تمارين','exercises') + '</small></button>';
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
    '<div class="oaw-hero" style="border-radius:24px">' + cover(label(day)) + '</div>' + box.innerHTML;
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
'.oaw-hero{border-radius:0 0 30px 30px;overflow:hidden;margin:0 0 14px;height:190px;' + g + '}' +
'.oaw-grid{display:grid;grid-template-columns:1fr 1fr;gap:11px}' +
'.oaw-tile{display:flex;flex-direction:column;min-width:0;border:1px solid rgba(225,29,29,.35);padding:0 8px 10px;border-radius:24px;overflow:hidden;min-height:168px;color:#fff;font-family:inherit;' + g + ';cursor:pointer;transition:transform .15s}' +
'.oaw-tile:active{transform:scale(.96)}' +
'.oaw-art{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-style:normal;color:#fff;height:100%;padding:14px 4px 8px;box-sizing:border-box}' +
'.oaw-art img{width:64px;height:auto;display:block}' +
'.oaw-art b{font-size:18px;font-weight:900;line-height:1.2;text-align:center}' +
'.oaw-hero .oaw-art img{width:108px}.oaw-hero .oaw-art b{font-size:28px}' +
'.oaw-tile small{display:block;font-size:11px;font-weight:600;opacity:.65;text-align:center;line-height:1.4}' +
'.oaw-back{background:none;border:0;color:inherit;font:inherit;font-weight:800;padding:4px 0 10px;cursor:pointer}' +
'.bpv .pl{background:#e11d1d;color:#fff;box-shadow:0 4px 20px rgba(225,29,29,.45)}';
document.head.appendChild(st);
})();

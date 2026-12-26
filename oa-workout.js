/* OA workout tab: day cover cards -> day banner -> the app's own summary, muscle map and exercise cards. */
(function(){
if (typeof window.renderWorkout !== 'function' || window.__oaw) return;
window.__oaw = 1;
var BASE = 'https://omaratlam.github.io/oa-coaching/files/workout/';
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
/* until a cover picture is in place the card shows the brand gradient behind it */
function img(k){ return '<img src="' + BASE + k + '.jpg" alt="" onerror="this.style.visibility=\'hidden\'">'; }

function grid(days){
  return '<div class="oaw-hero">' + img('general') + '<h2>' + L('برنامج التمرين','Workout Program') + '</h2></div>' +
    '<div class="oaw-grid">' + days.map(function(d, i){
      return '<button type="button" class="oaw-tile" onclick="oawDay(' + i + ')">' + img(kind(d)) + '<span>' + esc(title(d)) +
        '<small>' + (d.subtitle ? esc(d.subtitle) + ' | ' : '') + (d.exercises || []).length + ' ' + L('تمارين','exercises') + '</small></span></button>';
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
    '<div class="oaw-hero" style="border-radius:24px">' + img(kind(day)) + '<h2>' + esc(title(day)) + '</h2></div>' + box.innerHTML;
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

var g = 'background:radial-gradient(120% 90% at 50% 15%,#ff7a1a 0,#c4161c 38%,#141416 75%)';
var st = document.createElement('style');
st.textContent =
'.oaw-hero{position:relative;border-radius:0 0 30px 30px;overflow:hidden;margin:0 0 14px;' + g + ';aspect-ratio:16/10}' +
'.oaw-hero img{width:100%;height:100%;object-fit:cover;object-position:50% 20%;display:block}' +
'.oaw-hero:after,.oaw-tile:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 45%,rgba(0,0,0,.88))}' +
'.oaw-hero h2{position:absolute;z-index:1;inset-inline:18px;bottom:14px;margin:0;color:#fff;font-size:28px;font-weight:900}' +
'.oaw-grid{display:grid;grid-template-columns:1fr 1fr;gap:11px}' +
'.oaw-tile{position:relative;border:0;padding:0;border-radius:24px;overflow:hidden;aspect-ratio:1;' + g + ';cursor:pointer;transition:transform .15s}' +
'.oaw-tile:active{transform:scale(.96)}' +
'.oaw-tile img{width:100%;height:100%;object-fit:cover;display:block}' +
'.oaw-tile span{position:absolute;z-index:1;inset-inline:13px;bottom:11px;color:#fff;font-weight:900;font-size:17px;text-align:start;line-height:1.25}' +
'.oaw-tile small{display:block;font-size:11px;font-weight:600;opacity:.75}' +
'.oaw-back{background:none;border:0;color:inherit;font:inherit;font-weight:800;padding:4px 0 10px;cursor:pointer}' +
'.bpv .pl{background:#e11d1d;color:#fff;box-shadow:0 4px 20px rgba(225,29,29,.45)}';
document.head.appendChild(st);
})();

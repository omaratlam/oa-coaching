/* OA workout screen: day cards -> day summary with muscle map -> exercise cards.
   Loaded by the client app. Reuses the app's own logging, timer, video and focus-mode functions. */
(function(){
if (typeof window.renderWorkout !== 'function' || window.__oaw) return;
window.__oaw = 1;
var BASE = 'https://omaratlam.github.io/oa-coaching/files/workout/';
var VIEW = 'grid', OPEN = false;

var NAMES = {
  chest:['الصدر','Chest'], fdelt:['الكتف الأمامي','Front delts'], sdelt:['الكتف الجانبي','Side delts'],
  rdelt:['الكتف الخلفي','Rear delts'], tri:['ترايسبس','Triceps'], bi:['بايسبس','Biceps'], fore:['الساعد','Forearms'],
  back:['الظهر','Back'], traps:['الترابيس','Traps'], lback:['أسفل الظهر','Lower back'], abs:['البطن','Abs'],
  glutes:['المؤخرة','Glutes'], quads:['الفخذ الأمامي','Quads'], hams:['الفخذ الخلفي','Hamstrings'],
  calves:['السمانة','Calves'], add:['الضامة','Adductors'], cardio:['كارديو ولياقة','Cardio'], other:['أخرى','Other']
};
/* first match wins */
var RULES = [
  [/leg ?curl|nordic|hamstring|romanian|\brdl\b|stiff|good ?morning|خلفي.*(رجل|فخذ)/,'hams'],
  [/calf|calves|سمان/,'calves'],
  [/adduct|ضام/,'add'],
  [/hip ?thrust|glute|kick ?back.*glute|glute.*kick|abduct|bridge/,'glutes'],
  [/squat|leg ?press|leg ?ext|lunge|split|step ?up|hack|سكوات/,'quads'],
  [/back ?ext|hyper ?ext|superman/,'lback'],
  [/deadlift/,'hams'],
  [/rear ?delt|reverse.*(fly|flye|pec)|face ?pull/,'rdelt'],
  [/lateral ?raise|side ?raise|upright ?row|رفرفة جانب/,'sdelt'],
  [/shrug/,'traps'],
  [/shoulder ?press|overhead ?press|military|arnold|pike|front ?raise|handstand/,'fdelt'],
  [/tricep|push ?down|skull|french|overhead.*(ext|rope)|rope.*overhead|close.?grip|kick ?back|تراي/,'tri'],
  [/wrist|forearm|farmer|reverse ?curl/,'fore'],
  [/curl|bicep|preacher|hammer|باي/,'bi'],
  [/pull ?up|chin ?up|pull ?down|\brow|lat |lats|pullover|ظهر|سحب/,'back'],
  [/crunch|plank|sit ?up|leg ?raise|knee ?raise|\babs?\b|russian|woodchop|hollow|dead ?bug|core|بطن/,'abs'],
  [/fly|flye|pec|chest|bench|push ?up|\bdips?\b|incline|decline|صدر|ضغط/,'chest'],
  [/run|bike|treadmill|burpee|jump|rope|sprint|cardio|row(ing)? ?machine|elliptical|ladder|sled|battle|كارديو|مشي|جري/,'cardio']
];
function muscleOf(name){
  var n = String(name || '').toLowerCase();
  if (/leg ?raise|knee ?raise/.test(n)) return 'abs';
  for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(n)) return RULES[i][1];
  return 'other';
}
function num(v, d){ var m = String(v == null ? '' : v).match(/\d+(\.\d+)?/g); if (!m) return d; var s = 0; m.forEach(function(x){ s += +x; }); return s / m.length; }
function stats(day){
  var by = {}, sets = 0, reps = 0;
  (day.exercises || []).forEach(function(ex){
    var s = num(ex.sets, 3), r = Math.round(num(ex.reps, 0)), k = muscleOf(ex.name);
    sets += s; reps += s * r;
    (by[k] = by[k] || { k:k, sets:0, list:[] }).sets += s;
    by[k].list.push(ex);
  });
  var list = Object.keys(by).map(function(k){ return by[k]; }).sort(function(a, b){ return b.sets - a.sets; });
  return { list:list, sets:sets, reps:reps, min:Math.max(15, Math.round(sets * 3)) };
}
function kind(day){
  var t = [day.title, day.titleEn, day.subtitle].join(' ').toLowerCase();
  if (/push|دفع|بوش/.test(t)) return 'push';
  if (/pull|بول/.test(t)) return 'pull';
  if (/leg|lower|رجل|سفلي/.test(t)) return 'legs';
  if (/upper|full|core|cardio|علوي/.test(t)) return 'general';
  var g = { push:0, pull:0, legs:0, rest:0 }, total = 0;
  stats(day).list.forEach(function(m){
    var k = /chest|fdelt|sdelt|tri/.test(m.k) ? 'push' : /back|bi|rdelt|traps|fore/.test(m.k) ? 'pull' : /quads|hams|glutes|calves|add/.test(m.k) ? 'legs' : 'rest';
    g[k] += m.sets; total += m.sets;
  });
  if (total) for (var k in g) if (k !== 'rest' && g[k] / total >= 0.6) return k;
  return 'general';
}
function title(d){ return LANG === 'ar' ? d.title : (d.titleEn || d.title); }
function L(ar, en){ return LANG === 'ar' ? ar : en; }
function q(s){ return esc(String(s || '')).replace(/'/g, "\\'"); }

/* ---- muscle map: own drawing, half body mirrored ---- */
function half(on, list){
  return list.map(function(p){ return '<path d="' + p[1] + '" fill="' + (on[p[0]] ? '#e11d1d' : '#4a4a50') + '"/>'; }).join('');
}
var FRONT = [
  ['traps','M54 33 L59 33 L59 42 L45 42 Z'],
  ['sdelt','M33 46 Q23 49 23 63 L29 66 Q31 54 37 49 Z'],
  ['fdelt','M38 44 Q46 43 45 50 Q38 55 30 65 Q29 49 38 44 Z'],
  ['chest','M59 45 L47 45 Q45 55 34 63 Q38 76 59 72 Z'],
  ['bi','M24 68 Q31 66 32 72 Q30 88 22 96 Q18 82 24 68 Z'],
  ['tri','M33 68 Q36 76 30 90 L27 91 Q33 78 31 70 Z'],
  ['fore','M20 99 Q28 98 27 104 L17 134 L11 132 Q12 112 20 99 Z'],
  ['abs','M59 75 L49 77 L49 87 L59 86 Z M59 89 L49 90 L49 100 L59 99 Z M59 102 L49 103 Q50 118 59 126 Z'],
  ['abs','M46 76 L37 72 Q36 96 41 112 L47 118 Z'],
  ['quads','M40 116 Q33 140 38 172 L45 172 Q46 140 47 124 Z M48 126 Q56 150 53 170 L47 172 Q49 150 45 124 Z'],
  ['add','M50 124 L59 132 Q58 150 54 162 Q55 142 50 124 Z'],
  ['calves','M39 182 Q34 200 41 232 L45 232 Q43 205 45 182 Z M47 183 Q55 195 50 220 L47 228 Q46 200 47 183 Z']
];
var BACK = [
  ['traps','M59 32 L54 33 Q52 42 41 45 Q52 52 59 74 Z'],
  ['rdelt','M39 46 Q25 47 23 63 L30 66 Q33 55 43 50 Z'],
  ['back','M44 52 Q34 56 33 66 Q38 86 52 96 L58 92 L57 76 Q52 62 44 52 Z'],
  ['tri','M24 68 Q33 66 33 74 Q31 88 23 96 Q18 82 24 68 Z'],
  ['fore','M20 99 Q28 98 27 104 L17 134 L11 132 Q12 112 20 99 Z'],
  ['lback','M59 94 L52 99 L48 112 L59 116 Z'],
  ['glutes','M59 119 Q44 110 39 124 Q37 142 50 145 Q59 144 59 134 Z'],
  ['hams','M39 147 Q35 162 39 180 L45 180 Q44 164 47 149 Z M49 149 Q58 148 57 156 L51 180 L47 180 Q50 164 49 149 Z'],
  ['calves','M40 186 Q33 200 40 214 Q45 210 45 188 Z M47 188 Q56 200 50 215 Q46 210 47 188 Z M42 218 L45 215 L45 234 L42 234 Z']
];
function body(on, parts){
  var h = half(on, parts);
  return '<svg viewBox="0 0 120 250" width="100%" style="max-width:130px" aria-hidden="true">' +
    '<circle cx="60" cy="18" r="11" fill="#8b8b92"/><path d="M55 27h10v8H55z" fill="#8b8b92"/>' +
    '<g>' + h + '</g><g transform="matrix(-1 0 0 1 120 0)">' + h + '</g>' +
    '<circle cx="12" cy="139" r="5" fill="#6a6a70"/><circle cx="108" cy="139" r="5" fill="#6a6a70"/>' +
    '<path d="M39 236h7l1 7H36zM74 236h7l3 7H73z" fill="#6a6a70"/></svg>';
}

var CSS = '' +
'.oaw-hero{position:relative;border-radius:0 0 30px 30px;overflow:hidden;margin:0 0 16px;background:radial-gradient(120% 90% at 50% 15%,#ff7a1a 0,#c4161c 38%,#141416 75%);aspect-ratio:16/10}' +
'.oaw-hero img{width:100%;height:100%;object-fit:cover;object-position:50% 20%;display:block}' +
'.oaw-hero:after,.oaw-tile:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 45%,rgba(0,0,0,.88))}' +
'.oaw-hero h2{position:absolute;z-index:1;inset-inline:18px;bottom:14px;margin:0;color:#fff;font-size:28px;font-weight:900}' +
'.oaw-grid{display:grid;grid-template-columns:1fr 1fr;gap:11px}' +
'.oaw-tile{position:relative;border:0;padding:0;border-radius:24px;overflow:hidden;aspect-ratio:1;background:radial-gradient(120% 90% at 50% 15%,#ff7a1a 0,#c4161c 38%,#141416 75%);cursor:pointer;transition:transform .15s}' +
'.oaw-tile:active{transform:scale(.96)}' +
'.oaw-tile img{width:100%;height:100%;object-fit:cover;display:block}' +
'.oaw-tile span{position:absolute;z-index:1;inset-inline:13px;bottom:11px;color:#fff;font-weight:900;font-size:17px;text-align:start;line-height:1.25}' +
'.oaw-tile small{display:block;font-size:11px;font-weight:600;opacity:.75}' +
'.oaw-back{background:none;border:0;color:inherit;font:inherit;font-weight:800;padding:4px 0 10px;cursor:pointer}' +
'.oaw-sum{width:100%;background:none;border:0;color:inherit;font:inherit;display:flex;align-items:center;gap:4px;padding:0;cursor:pointer}' +
'.oaw-sum div{flex:1;text-align:center}.oaw-sum b{display:block;font-size:20px}.oaw-sum small{opacity:.65;font-size:11px}' +
'.oaw-sum i{font-style:normal;transition:transform .2s;opacity:.6}.oaw-sum.on i{transform:rotate(180deg)}' +
'.oaw-strip{display:flex;gap:3px;margin-top:10px}.oaw-strip span{height:4px;border-radius:4px}' +
'.oaw-bodies{display:grid;grid-template-columns:1fr 1fr;justify-items:center;margin:16px 0 8px;text-align:center}' +
'.oaw-bodies small{display:block}.oaw-m{margin-top:16px}.oaw-mh{display:flex;justify-content:space-between;align-items:center;font-weight:800}' +
'.oaw-mh small{opacity:.65;font-weight:600}.oaw-bar{height:5px;border-radius:5px;background:rgba(128,128,128,.22);margin:7px 0}' +
'.oaw-bar span{display:block;height:100%;border-radius:5px}' +
'.oaw-row{display:flex;justify-content:space-between;gap:10px;padding:10px 12px;background:rgba(128,128,128,.10);margin-top:1px;font-size:13px}' +
'.oaw-row:first-of-type{border-radius:12px 12px 0 0}.oaw-row:last-child{border-radius:0 0 12px 12px}' +
'.oaw-vid{position:relative;display:block;width:100%;aspect-ratio:16/10;border:0;padding:0;margin:10px 0;border-radius:18px;overflow:hidden;background:#111;cursor:pointer}' +
'.oaw-vid img{width:100%;height:100%;object-fit:cover;display:block}' +
'.oaw-vid i{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px;border-radius:50%;background:rgba(225,29,29,.9);color:#fff;font-style:normal;font-size:22px;display:flex;align-items:center;justify-content:center}';

var SHADES = ['#e11d1d','#ff5a47','#a81212','#ff8a75','#7d0c0c'];
function cover(d){ return BASE + kind(d) + '.jpg'; }
function img(src, alt){ return '<img src="' + src + '" alt="' + alt + '" loading="lazy" onerror="this.style.visibility=\'hidden\'">'; }
function ytId(u){ var m = String(u || '').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : ''; }

function grid(days){
  return '<div class="oaw-hero">' + img(BASE + 'general.jpg', '') + '<h2>' + L('برنامج التمرين','Workout Program') + '</h2></div>' +
    '<div class="oaw-grid">' + days.map(function(d, i){
      return '<button type="button" class="oaw-tile" onclick="oawDay(' + i + ')">' + img(cover(d), '') + '<span>' + esc(title(d)) +
        '<small>' + (d.subtitle ? esc(d.subtitle) + ' | ' : '') + (d.exercises || []).length + ' ' + T('exercises') + '</small></span></button>';
    }).join('') + '</div>';
}

function muscles(s){
  var on = {}; s.list.forEach(function(m){ on[m.k] = 1; });
  return '<div class="oaw-bodies"><div>' + body(on, FRONT) + '<small class="mut">' + L('أمام','Front') + '</small></div>' +
    '<div>' + body(on, BACK) + '<small class="mut">' + L('خلف','Back') + '</small></div></div>' +
    s.list.map(function(m, i){
      var pct = s.sets ? Math.round(m.sets / s.sets * 100) : 0, c = SHADES[i % SHADES.length];
      return '<div class="oaw-m"><div class="oaw-mh"><span><b style="color:' + c + '">●</b> ' + NAMES[m.k][LANG === 'ar' ? 0 : 1] + '</span>' +
        '<small>' + Math.round(m.sets) + ' ' + T('sets') + ' | <bdi dir="ltr">' + pct + '%</bdi></small></div>' +
        '<div class="oaw-bar"><span style="width:' + pct + '%;background:' + c + '"></span></div>' +
        m.list.map(function(ex){ return '<div class="oaw-row"><bdi>' + esc(ex.name) + '</bdi><b><bdi dir="ltr">' + esc(ex.sets || '—') + ' × ' + esc(ex.reps || '—') + '</bdi></b></div>'; }).join('') + '</div>';
    }).join('');
}

function card(day, ex, ei, tracked){
  var done = !!tracked[DAY_IDX + '_' + ei], logId = 'log_' + DAY_IDX + '_' + ei, id = ytId(ex.video);
  var play = ex.video ? 'openVideo(\'' + q(ex.name) + '\',\'' + q(ex.video) + '\')' : '';
  return '<div class="ex-card ' + (done ? 'done' : '') + '"' + (setInfo(day.exercises, ei).count > 1 ? ' style="border-inline-start:4px solid var(--gold)"' : '') + '>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
    '<div style="display:flex;align-items:center;gap:9px"><span class="mnum">' + (ei + 1) + '</span><div style="font-weight:900;font-size:15px"><bdi>' + esc(ex.name) + '</bdi></div></div>' +
    '<button class="btn btn-sm ' + (done ? 'btn-ok-solid' : 'btn-dark') + '" onclick="toggleEx(' + ei + ')">' + (done ? T('doneBtn') : '○') + '</button></div>' +
    setTypeHtml(day.exercises, ei) +
    '<div class="ex-stats">' + [['sets'],['reps'],['rir'],['rest']].map(function(k){
      return '<div class="estat"><b>' + esc(ex[k[0]] || '—') + '</b><span>' + T(k[0]) + '</span></div>'; }).join('') + '</div>' +
    (id ? '<button type="button" class="oaw-vid" onclick="' + play + '" aria-label="' + T('video') + '">' + img('https://i.ytimg.com/vi/' + id + '/hqdefault.jpg', '') + '<i>▶</i></button>' : '') +
    '<div class="ex-acts">' +
    (id ? '' : ex.video ? '<button class="btn btn-sm btn-red" style="width:100%" onclick="' + play + '">' + T('video') + '</button>' : '') +
    '<button class="btn btn-sm btn-dark" style="width:100%" onclick="startRest(\'' + q(ex.rest) + '\')">' + T('timerBtn') + '</button>' +
    '<button class="btn btn-sm btn-dark" style="width:100%" onclick="toggleLogBox(\'' + logId + '\',' + ei + ')">' + T('logBtn') + '</button></div>' +
    '<div id="' + logId + '" class="logbox" style="display:none"></div></div>';
}

function dayView(days){
  if (DAY_IDX >= days.length) DAY_IDX = 0;
  var day = days[DAY_IDX]; if (!day.exercises) return old();
  var s = stats(day), tracked = getTrackedEx();
  var done = day.exercises.filter(function(e, i){ return tracked[DAY_IDX + '_' + i]; }).length;
  var cell = function(v, t){ return '<div><b class="num">' + v + '</b><small>' + t + '</small></div>'; };
  return '<button type="button" class="oaw-back" onclick="oawGrid()">' + L('→ كل الأيام','← All days') + '</button>' +
    '<div class="oaw-hero" style="border-radius:24px">' + img(cover(day), '') + '<h2>' + esc(title(day)) + '</h2></div>' +
    '<div class="card"><button type="button" class="oaw-sum' + (OPEN ? ' on' : '') + '" onclick="oawSum()" aria-expanded="' + OPEN + '">' +
    cell(day.exercises.length, T('exercises')) + cell(Math.round(s.sets), T('sets')) + cell(s.reps || '—', T('reps')) + cell('<bdi dir="ltr">~' + s.min + '</bdi>', T('mins')) + '<i>⌄</i></button>' +
    '<div class="oaw-strip">' + s.list.map(function(m, i){ return '<span style="flex:' + m.sets + ';background:' + SHADES[i % SHADES.length] + '"></span>'; }).join('') + '</div>' +
    (OPEN ? muscles(s) : '<div class="mut" style="text-align:center;margin-top:8px;font-size:12px">' + L('اضغط تشوف العضلات اللي هتتمرن النهارده','Tap to see today\'s muscles') + '</div>') + '</div>' +
    '<div class="card"><div class="mut num" style="margin-bottom:6px">' + done + '/' + day.exercises.length + '</div>' +
    '<div class="pbar" style="margin-bottom:12px"><div class="pfill" style="width:' + (day.exercises.length ? Math.round(done / day.exercises.length * 100) : 0) + '%;background:var(--ok)"></div></div>' +
    '<button class="btn btn-gold" onclick="openFocusMode(0)">' + T('focusMode') + '</button></div>' +
    day.exercises.map(function(ex, i){ return card(day, ex, i, tracked); }).join('');
}

var old = window.renderWorkout;
window.renderWorkout = function(){
  var days = (DATA.training && DATA.training.days) ? DATA.training.days : [];
  if (!days.length) return old();
  try { return VIEW === 'grid' ? grid(days) : dayView(days); }
  catch (e) { return old(); }
};
function top(){ try { window.scrollTo(0, 0); var a = document.getElementById('app'); if (a) a.scrollTop = 0; } catch (e) {} }
window.oawDay = function(i){ DAY_IDX = i; VIEW = 'day'; OPEN = false; render(); top(); };
window.oawGrid = function(){ VIEW = 'grid'; render(); top(); };
window.oawSum = function(){ OPEN = !OPEN; render(); };
/* a tap on the bottom bar always starts from the day cards */
document.addEventListener('click', function(e){ if (e.target && e.target.closest && e.target.closest('.bnav')) VIEW = 'grid'; }, true);
var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
})();

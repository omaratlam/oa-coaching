/* OA body map: front/back figure, tap a muscle to shade it. window.OABody */
(function(){
var AR={'Chest':'صدر','Abs':'بطن','Quadriceps':'رجل أمامي','Biceps':'باي','Triceps':'تراي','Trapezius':'ترابيس','Anterior Delt':'كتف أمامي','Middle Delt':'كتف جانبي','Posterior Delt':'كتف خلفي','Latiss':'ضهر','Gluteus':'مؤخرة','Forearm':'ساعد','Erector Spinae':'أسفل الضهر','Hamstring':'رجل خلفي','Calf':'سمانة','Tibialis':'قصبة','Adductors':'فخذ داخلي','Cardio':'كارديو'};
var SIL='M96,40 L90,46 Q70,54 56,62 Q40,66 36,86 Q32,120 30,150 Q26,176 22,200 Q20,212 28,214 Q38,214 40,202 Q46,172 50,150 Q54,128 56,112 Q58,140 62,170 Q60,196 60,214 Q56,250 58,282 Q58,306 62,322 Q62,350 64,372 Q66,396 64,412 Q62,420 70,420 L86,420 Q90,410 86,396 Q88,360 88,332 Q92,310 90,282 Q92,256 98,226 L100,226 L100,40 Z';
var F=[
['Trapezius','path','M99,46 L88,50 L66,61 L78,66 L99,60 Z'],
['Middle Delt','path','M48,66 Q35,72 35,92 Q37,105 46,105 Q45,84 52,70 Z'],
['Anterior Delt','path','M52,69 Q63,63 69,74 Q69,93 60,105 Q52,107 46,105 Q45,84 52,69 Z'],
['Chest','path','M99,71 L99,88 Q84,86 71,92 Q66,82 72,75 Q86,69 99,71 Z'],
['Chest','path','M99,90 L99,114 Q84,123 70,112 Q65,101 71,94 Q85,88 99,90 Z'],
['Abs','path','M64,114 L69,112 Q71,122 68,128 L63,124 Z'],
['Abs','path','M62,128 L68,130 Q70,140 67,146 L62,141 Z'],
['Abs','path','M61,144 L67,147 Q68,156 65,161 L61,156 Z'],
['Abs','rects','x="87" width="11" height="12" rx="4" y="116|130|144|158"'],
['Abs','path','M83,116 Q72,126 72,152 Q73,172 80,186 L85,184 Q82,150 85,120 Z'],
['Abs','path','M88,172 L98,172 L98,190 Q92,196 88,190 Z'],
['Biceps','ellipse','cx="44" cy="122" rx="6" ry="20" transform="rotate(5 44 122)"'],
['Biceps','ellipse','cx="52" cy="124" rx="4" ry="17" transform="rotate(5 52 124)"'],
['Forearm','ellipse','cx="33" cy="178" rx="6" ry="22" transform="rotate(10 33 178)"'],
['Forearm','ellipse','cx="42" cy="174" rx="4.5" ry="20" transform="rotate(10 42 174)"'],
['Quadriceps','path','M60,238 Q55,278 65,309 L75,311 Q70,272 70,238 Z'],
['Quadriceps','path','M72,232 L84,234 Q86,274 80,309 Q73,274 72,232 Z'],
['Quadriceps','path','M86,268 Q96,278 91,306 L81,311 Q89,292 86,268 Z'],
['Adductors','path','M86,238 L98,228 Q100,262 94,292 Q90,264 86,238 Z'],
['Tibialis','path','M66,322 Q62,360 70,398 L78,398 Q83,360 80,322 Z'],
['Calf','path','M82,326 Q89,352 84,384 L81,380 Q83,352 80,328 Z']];
var B=[
['Trapezius','path','M99,45 L88,49 L66,61 L80,69 L99,72 Z'],
['Trapezius','path','M99,75 L83,75 Q74,82 70,88 Q86,102 99,150 Z'],
['Posterior Delt','path','M52,67 Q38,74 38,94 Q40,105 50,105 Q60,98 66,84 Q62,72 52,67 Z'],
['Posterior Delt','path','M67,86 L83,92 Q81,102 70,104 Q64,98 67,86 Z'],
['Triceps','ellipse','cx="44" cy="124" rx="6.5" ry="21" transform="rotate(5 44 124)"'],
['Triceps','ellipse','cx="52" cy="120" rx="5" ry="18" transform="rotate(5 52 120)"'],
['Forearm','ellipse','cx="33" cy="178" rx="6" ry="22" transform="rotate(10 33 178)"'],
['Forearm','ellipse','cx="42" cy="174" rx="4.5" ry="20" transform="rotate(10 42 174)"'],
['Latiss','path','M68,102 Q58,132 66,166 Q80,186 98,190 L98,152 Q78,138 76,108 Q72,101 68,102 Z'],
['Erector Spinae','path','M92,152 L99,152 L99,206 L90,208 Q88,178 92,152 Z'],
['Gluteus','path','M99,212 Q76,206 64,220 Q60,242 78,256 Q94,256 99,242 Z'],
['Gluteus','path','M61,201 Q76,192 92,200 Q76,206 64,216 Z'],
['Hamstring','path','M62,262 Q56,292 65,321 L76,321 Q76,292 74,264 Z'],
['Hamstring','path','M78,264 Q80,294 78,321 L90,321 Q97,292 95,262 Q86,268 78,264 Z'],
['Calf','path','M64,332 Q60,362 69,386 L78,386 Q81,358 78,332 Z'],
['Calf','path','M82,332 Q78,360 83,388 L92,388 Q97,358 91,332 Z']];
function shape(m,mir){
 var n=m[0],t=m[1],a=m[2],o='';
 var at='class="om" data-m="'+n+'"';
 if(t==='path')o='<path '+at+' d="'+a+'"/>';
 else if(t==='ellipse')o='<ellipse '+at+' '+a+'/>';
 else{var y=a.match(/y="([^"]+)"/)[1].split('|'),b=a.replace(/ y="[^"]+"/,'');o=y.map(function(v){return '<rect '+at+' '+b+' y="'+v+'"/>';}).join('');}
 return mir?'<g transform="translate(200,0) scale(-1,1)">'+o+'</g>':o;
}
function fig(list,id){
 var s='<g id="'+id+'"><path d="'+SIL+'" fill="#171b25" stroke="#2e3446" stroke-width="1.2"/><g transform="translate(200,0) scale(-1,1)"><path d="'+SIL+'" fill="#171b25" stroke="#2e3446" stroke-width="1.2"/></g><circle cx="100" cy="26" r="17" fill="#171b25" stroke="#2e3446" stroke-width="1.2"/>';
 list.forEach(function(m){s+=shape(m,0)+shape(m,1);});
 return s+'</g>';
}
var CSS='<style>.om{fill:#5a6072;stroke:#12151d;stroke-width:1.1;cursor:pointer;transition:fill .15s}.om:hover{fill:#7a8196}.om.hv{fill:#8a4a58}.om.hv2{fill:#b03a4c}.om.hv3{fill:#d42a3e}.om.cl.on{stroke:#fff;stroke-width:2.2}.om.on:not(.cl){fill:#e11d1d;stroke:#ff6b6b;filter:drop-shadow(0 0 5px #e11d1d)}</style>';
function mount(el,cb,opt){
 opt=opt||{};var cur='';
 el.innerHTML='<div class="obw" style="display:flex;justify-content:center;gap:4px;direction:ltr"><svg viewBox="0 0 400 436" style="width:100%;max-width:420px;height:auto;touch-action:manipulation">'+CSS+
 '<g>'+fig(F,'fF')+'</g><g transform="translate(200,0)">'+fig(B,'fB')+'</g>'+
 '<text x="100" y="434" text-anchor="middle" fill="#94a3b8" font-size="12" font-family="inherit">أمام</text><text x="300" y="434" text-anchor="middle" fill="#94a3b8" font-size="12" font-family="inherit">خلف</text></svg></div>'+
 '<div class="obl" style="text-align:center;min-height:22px;margin:4px 0 6px;font-weight:800;font-size:14px;color:#fff"></div>';
 var lb=el.querySelector('.obl'),vol=opt.vol||{};
 el.querySelectorAll('.om').forEach(function(p){var n=vol[p.getAttribute('data-m')]||0;if(n>0){if(opt.colors&&opt.colors[p.getAttribute('data-m')]){p.classList.add('cl');p.style.fill=opt.colors[p.getAttribute('data-m')];p.style.stroke='rgba(255,255,255,.35)';}else p.classList.add(n>=14?'hv3':n>=8?'hv2':'hv');}});
 function paint(){el.querySelectorAll('.om').forEach(function(p){p.classList.toggle('on',p.getAttribute('data-m')===cur);});lb.textContent=cur?(AR[cur]||cur)+' · '+cur:'';}
 function pick(n,silent){cur=(n===cur&&!silent)?'':n;paint();if(cb)cb(cur);}
 el.querySelector('svg').addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('.om');if(t)pick(t.getAttribute('data-m'));});
 return{set:function(n){cur=n||'';paint();},get:function(){return cur;}};
}
window.OABody={mount:mount,AR:AR};
})();

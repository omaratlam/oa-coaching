/* OA body map: front/back figure, tap a muscle to shade it. window.OABody */
(function(){
var AR={'Chest':'صدر','Abs':'بطن','Quadriceps':'رجل أمامي','Biceps':'باي','Triceps':'تراي','Trapezius':'ترابيس','Anterior Delt':'كتف أمامي','Middle Delt':'كتف جانبي','Posterior Delt':'كتف خلفي','Latiss':'ضهر','Gluteus':'مؤخرة','Forearm':'ساعد','Erector Spinae':'أسفل الضهر','Hamstring':'رجل خلفي','Calf':'سمانة','Tibialis':'قصبة','Adductors':'فخذ داخلي','Cardio':'كارديو'};
var SIL='M92,46 L64,64 Q44,74 40,92 L24,198 Q22,208 32,208 Q44,206 46,192 L52,140 Q58,120 62,114 Q64,160 68,204 Q60,220 62,250 Q58,300 66,326 Q66,370 68,404 Q64,418 66,420 L86,420 Q92,410 90,396 Q94,350 94,326 Q100,290 98,250 L100,236 L100,46 Z';
var F=[
['Trapezius','path','M93,48 L64,65 L76,72 L93,62 Z'],
['Middle Delt','ellipse','cx="49" cy="84" rx="8" ry="13" transform="rotate(-14 49 84)"'],
['Anterior Delt','ellipse','cx="62" cy="88" rx="8" ry="12" transform="rotate(-8 62 88)"'],
['Chest','path','M98,76 L98,112 Q82,121 68,110 Q62,94 72,81 Q86,73 98,76 Z'],
['Abs','rects','x="83" width="15" height="17" rx="5" y="118|139|160"'],
['Biceps','ellipse','cx="47" cy="124" rx="7.5" ry="21" transform="rotate(6 47 124)"'],
['Forearm','ellipse','cx="35" cy="176" rx="7" ry="23" transform="rotate(13 35 176)"'],
['Quadriceps','path','M66,232 Q60,272 68,312 L88,312 Q92,274 88,238 Z'],
['Adductors','path','M89,238 Q93,274 89,312 L98,300 Q101,270 99,240 Z'],
['Tibialis','path','M68,320 Q64,362 72,400 L82,400 Q86,362 84,320 Z']];
var B=[
['Trapezius','path','M100,48 L64,65 L74,76 Q90,100 100,128 Z'],
['Posterior Delt','ellipse','cx="55" cy="86" rx="10" ry="13" transform="rotate(-10 55 86)"'],
['Triceps','ellipse','cx="47" cy="124" rx="7.5" ry="21" transform="rotate(6 47 124)"'],
['Forearm','ellipse','cx="35" cy="176" rx="7" ry="23" transform="rotate(13 35 176)"'],
['Latiss','path','M97,126 Q76,106 68,102 Q62,132 72,170 Q84,184 97,188 Z'],
['Erector Spinae','path','M91,150 L100,150 L100,204 L91,206 Q88,176 91,150 Z'],
['Gluteus','path','M99,208 Q78,200 66,214 Q62,236 80,250 Q94,250 99,238 Z'],
['Hamstring','path','M68,256 Q62,288 70,318 L92,318 Q98,288 96,254 Q82,260 68,256 Z'],
['Calf','path','M68,326 Q62,356 72,388 L88,388 Q94,356 88,326 Z']];
function shape(m,mir){
 var n=m[0],t=m[1],a=m[2],o='';
 var at='class="om" data-m="'+n+'"';
 if(t==='path')o='<path '+at+' d="'+a+'"/>';
 else if(t==='ellipse')o='<ellipse '+at+' '+a+'/>';
 else{var y=a.match(/y="([^"]+)"/)[1].split('|'),b=a.replace(/ y="[^"]+"/,'');o=y.map(function(v){return '<rect '+at+' '+b+' y="'+v+'"/>';}).join('');}
 return mir?'<g transform="translate(200,0) scale(-1,1)">'+o+'</g>':o;
}
function fig(list,id){
 var s='<g id="'+id+'"><path d="'+SIL+'" fill="#0f1218" stroke="#262b3a" stroke-width="1.2"/><g transform="translate(200,0) scale(-1,1)"><path d="'+SIL+'" fill="#0f1218" stroke="#262b3a" stroke-width="1.2"/></g><circle cx="100" cy="26" r="17" fill="#0f1218" stroke="#262b3a" stroke-width="1.2"/>';
 list.forEach(function(m){s+=shape(m,0)+shape(m,1);});
 return s+'</g>';
}
var CSS='<style>.om{fill:#1b2030;stroke:#3b4258;stroke-width:1;cursor:pointer;transition:fill .15s}.om:hover{fill:#2d3550}.om.hv{fill:#3a1c28}.om.hv2{fill:#5e1f2c}.om.hv3{fill:#85202e}.om.on{fill:#e11d1d;stroke:#ff6b6b;filter:drop-shadow(0 0 5px #e11d1d)}</style>';
function mount(el,cb,opt){
 opt=opt||{};var cur='',multi=!!opt.multi,sel=[];
 function en(){try{return localStorage.getItem('oa_lang')==='en';}catch(e){return false;}}
 el.innerHTML='<div class="obw" style="display:flex;justify-content:center;gap:4px;direction:ltr"><svg viewBox="0 0 400 436" style="width:100%;max-width:420px;height:auto;touch-action:manipulation">'+CSS+
 '<g>'+fig(F,'fF')+'</g><g transform="translate(200,0)">'+fig(B,'fB')+'</g>'+
 '<text x="100" y="434" text-anchor="middle" fill="#94a3b8" font-size="12" font-family="inherit">أمام</text><text x="300" y="434" text-anchor="middle" fill="#94a3b8" font-size="12" font-family="inherit">خلف</text></svg></div>'+
 '<div class="obl" style="text-align:center;min-height:22px;margin:4px 0 6px;font-weight:800;font-size:14px;color:#fff"></div>';
 var lb=el.querySelector('.obl'),vol=opt.vol||{};
 el.querySelectorAll('.om').forEach(function(p){var n=vol[p.getAttribute('data-m')]||0;if(n>0)p.classList.add(n>=14?'hv3':n>=8?'hv2':'hv');});
 var colr=opt.colors||{};function paint(){el.querySelectorAll('.om').forEach(function(p){var n=p.getAttribute('data-m'),on=multi?sel.indexOf(n)>=0:n===cur;p.classList.toggle('on',on);if(colr[n]&&!on){p.style.fill=colr[n];p.style.fillOpacity='.8';p.style.stroke=colr[n];}else{p.style.fill='';p.style.fillOpacity='';p.style.stroke='';}});lb.textContent=multi?(sel.length?sel.map(function(n){return en()?n:(AR[n]||n);}).join(' + '):(en()?'Tap one or more muscles':'دوس على العضلة، وتقدر تختار أكتر من واحدة')):cur?(AR[cur]||cur)+' · '+cur:'';}
 function pick(n,silent){if(multi){var i=sel.indexOf(n);if(i<0)sel.push(n);else sel.splice(i,1);paint();if(cb)cb(sel.slice());return;}cur=(n===cur&&!silent)?'':n;paint();if(cb)cb(cur);}
 el.querySelector('svg').addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('.om');if(t)pick(t.getAttribute('data-m'));});
 paint();return{set:function(n){if(multi)sel=[].concat(n||[]);else cur=n||'';paint();},get:function(){return multi?sel.slice():cur;}};
}
window.OABody={mount:mount,AR:AR};
})();

/* OA body map: front/back figure, tap a muscle to shade it. window.OABody */
(function(){
var AR={'Chest':'صدر','Abs':'بطن','Quadriceps':'رجل أمامي','Biceps':'باي','Triceps':'تراي','Trapezius':'ترابيس','Anterior Delt':'كتف أمامي','Middle Delt':'كتف جانبي','Posterior Delt':'كتف خلفي','Latiss':'ضهر','Gluteus':'مؤخرة','Forearm':'ساعد','Erector Spinae':'أسفل الضهر','Hamstring':'رجل خلفي','Calf':'سمانة','Tibialis':'قصبة','Adductors':'فخذ داخلي','Cardio':'كارديو'};
/* left half of each figure (x<=100), mirrored for the right side. null name = not selectable */
function P(n,d){return [n,d];}
var HANDS=P(null,'M27,207 C21,211 18,216 14,224 Q13,229 18,228 L23,220 L20,235 Q21,239 24,236 L28,224 L27,240 Q29,243 31,240 L32,224 L33,238 Q36,240 36,236 L37,221 Q39,213 36,208 Z');
var ARM=[P('Forearm','M42,150 C35,156 31,170 30,182 C29,192 28,198 27,204 L31,205 C34,192 41,178 45,166 C47,160 47,154 46,150 Z'),
P('Forearm','M50,153 C54,160 49,174 44,184 C41,192 38,200 36,206 L33,206 C35,196 39,188 42,180 C46,171 47,162 47,154 Z')];
var F=[
P(null,'M89,42 C91,52 95,58 99,64 L96,65 C91,60 88,54 87,45 Z'),
P('Trapezius','M86,49 C84,58 76,62 66,66 C73,69 82,69 89,67 C90,61 89,55 86,49 Z'),
P('Middle Delt','M63,68 C53,70 47,79 47,91 C47,98 49,103 51,107 C52,93 55,80 65,70 Z'),
P('Anterior Delt','M69,69 C60,76 55,88 54,105 C62,101 68,92 70,83 C72,77 75,73 78,71 C75,68 72,68 69,69 Z'),
P('Chest','M99,71 C92,68 82,69 77,74 C74,78 72,82 71,87 C80,83 91,84 99,88 Z'),
P('Chest','M99,90.5 C91,86 80,85 70,90 C68,96 65,101 61,105 C66,115 78,119 89,115 C95,113 99,109 99,104 Z'),
P('Abs','M67,114 L78,119 Q80,123 76,125 L68,121 Z'),
P('Abs','M68,125 L79,130 Q81,134 77,136 L69,132 Z'),
P('Abs','M69,137 C74,139 78,141 80,143 C80,160 81,180 87,198 C81,194 76,190 74,186 C71,174 74,160 71,150 Z'),
P('Abs','M87,117 Q93,115 99,117 L99,130 Q92,132 84,131 Q83,121 87,117 Z'),
P('Abs','M84,133.5 Q92,135 99,133 L99,147 Q92,149 84,147.5 Z'),
P('Abs','M84,150 Q92,152 99,150 L99,164 Q92,166 84,164 Z'),
P('Abs','M84,166.5 Q92,169 99,167 L99,207 C93,202 88,190 85,180 Z'),
P('Triceps','M48,107 C45,118 43,132 43,145 C46,137 47,125 50,113 Z'),
P('Biceps','M55,108 C63,105 66,113 63,124 C60,136 55,144 48,149 C45,141 46,129 49,119 C50,113 52,110 55,108 Z'),
P('Triceps','M66,110 C68,122 64,134 56,146 C58,138 63,128 64,118 Z'),
ARM[0],ARM[1],HANDS,
P(null,'M74,192 C80,200 89,208 97,212 L96,216 C87,214 77,206 72,197 Z'),
P('Quadriceps','M70,203 C65,228 63,262 70,296 Q72,306 77,308 C72,282 69,244 73,210 Z'),
P('Quadriceps','M75,207 C85,214 89,240 87,262 C86,280 83,294 80,304 C75,284 72,250 73,224 Q73,212 75,207 Z'),
P('Quadriceps','M88,268 C95,282 95,300 90,312 Q85,316 83,309 C82,298 85,282 88,268 Z'),
P('Adductors','M83,216 L98,218 C100,238 97,262 91,278 C91,252 89,232 83,216 Z'),
P(null,'M77,312 Q84,308 87,315 Q89,325 84,333 Q79,336 76,328 Q73,318 77,312 Z'),
P('Calf','M73,329 C66,342 67,366 76,390 C75,372 72,350 76,336 Z'),
P('Tibialis','M77,336 C83,344 86,364 83,400 L80,400 C79,378 74,356 77,336 Z'),
P('Calf','M89,329 C97,343 95,366 86,388 C88,368 88,348 85,336 Z'),
P(null,'M79,403 L87,403 C86,412 91,420 86,427 L73,428 Q70,425 74,421 C78,416 79,410 79,403 Z')];
var B=[
P('Trapezius','M99,45 L94,45 C93,58 83,63 68,69 C79,73 87,82 91,93 C95,108 98,122 99,136 Z'),
P('Middle Delt','M51,79 C46,87 46,99 50,109 C51,101 52,96 55,93 C52,90 51,85 51,79 Z'),
P('Posterior Delt','M66,71 C57,72 52,80 52,89 C53,92 55,93 57,93 C64,90 70,84 76,77 C73,73 70,71 66,71 Z'),
P('Latiss','M78,79 C84,85 89,95 91,106 C82,108 71,103 62,98 C65,92 71,85 78,79 Z'),
P('Latiss','M63,102 C72,107 83,110 91,110 C86,118 72,118 64,110 Z'),
P('Latiss','M64,115 C74,122 87,121 94,114 C96,128 97,140 97,146 C93,158 88,172 82,182 C80,164 68,142 64,115 Z'),
P('Erector Spinae','M99,141 C96,154 91,170 84,184 C87,192 93,199 99,203 Z'),
P('Abs','M72,155 C77,165 80,175 81,187 L73,191 C71,180 74,168 72,155 Z'),
P('Gluteus','M73,194 C81,190 90,197 96,204 C86,204 76,207 68,214 C68,205 70,198 73,194 Z'),
P('Gluteus','M99,207 C88,204 72,210 68,222 C65,238 71,251 82,253 C92,254 99,247 99,239 Z'),
P('Triceps','M56,101 C65,108 65,124 57,141 C54,130 53,113 56,101 Z'),
P('Triceps','M52,109 C46,117 43,132 45,145 C50,137 54,126 54,113 Z'),
P('Triceps','M53,131 C55,138 52,146 48,148 C47,143 49,137 53,131 Z'),
P(null,'M44,149 Q48,147 50,151 Q48,157 45,154 Z'),
ARM[0],ARM[1],HANDS,
P('Hamstring','M69,256 C65,272 67,296 73,316 L79,316 C77,296 80,276 82,257 Q76,259 69,256 Z'),
P('Hamstring','M85,257 C92,258 97,256 98,262 C96,282 93,302 89,318 L83,316 C81,298 83,274 85,257 Z'),
P(null,'M80,296 L82,296 L83,318 L79,318 Z'),
P('Calf','M75,324 C67,334 66,356 75,370 C81,360 83,342 80,324 Z'),
P('Calf','M84,324 C93,334 96,358 87,374 C82,362 81,342 84,324 Z'),
P('Calf','M71,364 C73,372 76,374 79,375 L80,396 C75,386 72,376 71,364 Z'),
P('Calf','M91,366 C90,378 87,388 83,396 L83,377 C86,376 89,372 91,366 Z'),
P(null,'M80,398 L83,398 L86,412 L78,412 Z'),
P(null,'M78,414 L86,414 Q90,422 86,427 L75,428 Q73,424 78,414 Z')];
function shape(m,mir){
 var o=m[0]?'<path class="om" data-m="'+m[0]+'" d="'+m[1]+'"/>':'<path class="od" d="'+m[1]+'"/>';
 return mir?'<g transform="translate(200,0) scale(-1,1)">'+o+'</g>':o;
}
function fig(list,id){
 var back=id==='fB',s='<g id="'+id+'">';
 s+='<path class="od" d="M91,34 L109,34 L110,52 Q100,58 90,52 Z" opacity=".55"/>';
 s+='<path class="os" d="M86,25 C86,11 92,7 100,7 C108,7 114,11 114,25 C114,37 107,45 100,45 C93,45 86,37 86,25 Z"/>';
 s+=back?'<path class="oh" d="M86,28 C83,9 92,5 100,5 C108,5 117,9 114,28 C112,36 108,38 100,39 C92,38 88,36 86,28 Z"/>':'<path class="oh" d="M86,24 C83,9 92,5 101,5 C110,5 117,10 114,24 C112,18 111,15 108,14 C101,17 93,17 89,15 C87,18 87,21 86,24 Z"/>';
 list.forEach(function(m){s+=shape(m,0)+shape(m,1);});
 return s+'</g>';
}
var CSS='<style>.om{fill:#4b546b;stroke:transparent;stroke-width:3;cursor:pointer;transition:fill .15s}.om:hover{fill:#6a7593}.om.hv{fill:#7d4a56}.om.hv2{fill:#a03a47}.om.hv3{fill:#c22c39}.om.on{fill:#ef2b2b;filter:drop-shadow(0 0 4px #e11d1d)}.od{fill:#343b4d}.os{fill:#8c95a8}.oh{fill:#2b3142}</style>';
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

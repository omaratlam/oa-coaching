'use strict';
const API='https://script.google.com/macros/s/AKfycbzuW-jfe9iZ5iQi_JOGVKDVkkTA0n_JBNSWZN3HGq_SOd0MA6CmUXzGO-e_si34ZOen/exec';
const STARTS=['11','20','29','38','47','56'];
const TITLES=['Meal 1','Meal 2\nBreakfast','Meal 3\nLunch','Meal 4\nDinner','Meal 5\nDinner 2','Meal 6\nSnack'];
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let S={key:'',clients:{},foods:[],cur:'',dirty:{},last:0};
try{S=Object.assign(S,JSON.parse(localStorage.getItem('oadiet')||'{}'))}catch(e){}
const persist=()=>{try{localStorage.setItem('oadiet',JSON.stringify(S))}catch(e){alert('مساحة الموبايل مش كفاية للحفظ')}};
const blank=()=>({profile:{C6:'Male',C7:'',C8:'',C9:'',C10:'',F7:'',F8:1.5,F10:'',F11:'Loss Weight',I8:1.6,I9:0.6},meals:Object.fromEntries(STARTS.map((s,i)=>[s,{name:TITLES[i],rows:[]}]))});
const data=()=>S.clients[S.cur]&&S.clients[S.cur].data;
const num=v=>Number(v)||0;
const UN={g:'جم',ml:'مل',scoop:'سكوب',large:'حباية كبيرة',piece:'قطعة',slice:'شريحة'};
const altOf=n=>ALT.find(f=>f.name.trim()===String(n).trim());
const food=n=>S.foods.find(f=>f.name===n)||(a=>a&&{...a,unit:UN[a.u]||a.u})(altOf(n));
const moreDays=d=>(d&&d.days&&d.days.more)||[];
const dayNames=d=>[(d.days&&d.days.main)||'اليوم الأساسي',...moreDays(d).map(x=>x.name)];
const curDay=d=>Math.min(S.day||0,moreDays(d).length);
const day=()=>{const d=data();if(!d)return d;const i=curDay(d);return{profile:d.profile,meals:i?d.days.more[i-1].meals:d.meals}};
const dayTabs=d=>`<div class="days">${dayNames(d).map((n,i)=>`<button class="${i===curDay(d)?'':'alt'}" data-day="${i}">${esc(n)}</button>`).join('')}${S.role==='client'?'':'<button class="alt" id="addDay">➕ يوم</button>'}</div>`;
function bindDays(m){
  m.querySelectorAll('[data-day]').forEach(el=>el.onclick=()=>{S.day=Number(el.dataset.day);persist();render()});
  const d=data(),edit=fn=>{d.days=d.days||{main:'',more:[]};fn(d.days);touch();render()};
  if($('#addDay'))$('#addDay').onclick=()=>{const n=(prompt('اسم اليوم (مثلاً: يوم تمرين، يوم راحة، هاي كارب)')||'').trim();if(!n)return;
    const from=day().meals,copy=confirm('تنسخ أكل اليوم المفتوح؟\nOK = انسخ • Cancel = يوم فاضي');
    edit(x=>{x.more.push({name:n,meals:copy?JSON.parse(JSON.stringify(from)):blank().meals});S.day=x.more.length})};
  if($('#renDay'))$('#renDay').onclick=()=>{const i=curDay(d),n=(prompt('اسم اليوم',dayNames(d)[i])||'').trim();if(!n)return;edit(x=>{if(i)x.more[i-1].name=n;else x.main=n})};
  if($('#delDay'))$('#delDay').onclick=()=>{const i=curDay(d);if(!i||!confirm('تمسح «'+dayNames(d)[i]+'» بكل أكله؟'))return;edit(x=>{x.more.splice(i-1,1);S.day=0})}}
/* the plan as shown */
const view=()=>day();
const img=(f,w)=>f&&f.img?`https://lh3.googleusercontent.com/d/${f.img}=w${w||160}`:'';
const pic=f=>f&&f.img?`<img crossorigin="anonymous" src="${img(f)}" onerror="this.outerHTML='<span class=ph></span>'">`:'<span class="ph"></span>';
function macros(name,amt){const f=food(name);if(!f||!num(f.qty))return{k:0,p:0,c:0,f:0};const r=num(amt)/num(f.qty);return{k:f.k*r,p:f.p*r,c:f.c*r,f:f.f*r}}
const add=(a,b)=>({k:a.k+b.k,p:a.p+b.p,c:a.c+b.c,f:a.f+b.f});
const zero=()=>({k:0,p:0,c:0,f:0});
const mealSum=m=>(m.rows||[]).reduce((t,r)=>add(t,macros(r[0],r[1])),zero());
const daySum=d=>STARTS.reduce((t,s)=>add(t,mealSum(d.meals[s]||{})),zero());
function calc(p){const w=num(p.C8),h=num(p.C9),a=num(p.C7);
  const bmr=p.C6==='Female'?10*w+6.25*h-5*a-161:10*w+6.25*h-5*a+5;
  const tdee=num(p.F7)*num(p.F8),g=String(p.F11).trim().toUpperCase();
  const target=g==='GAIN WEIGHT'?tdee+num(p.F10):g==='LOSS WEIGHT'?tdee-num(p.F10):tdee;
  const prot=num(p.I8)*w,fat=num(p.I9)*w;
  return{bmr,tdee,target,prot,fat,carb:(target-prot*4-fat*9)/4,bmi:h?w/((h/100)**2):0}}
const r0=v=>Math.round(v),r1=v=>Math.round(v*10)/10;
const boxes=t=>`<div class="tot"><div><b>${r0(t.k)}</b>سعرات</div><div><b>${r0(t.p)}</b>بروتين</div><div><b>${r0(t.c)}</b>كارب</div><div><b>${r0(t.f)}</b>دهون</div></div>`;

function status(){const b=$('#status');b.hidden=!S.key;b.textContent=syncing?'بيحدّث…':'تحديث'}
let timer;
function touch(){const c=S.clients[S.cur];c.ts=Date.now();S.dirty[S.cur]=c.ts;persist();status();clearTimeout(timer);timer=setTimeout(sync,5000)}
let syncing=false,again=false;
async function sync(manual){
  if(!S.key)return;
  if(syncing){again=true;return}
  const key=S.key;
  if(!navigator.onLine){status();if(manual===true)alert('تعديلاتك محفوظة على الموبايل وهتترفع بعدين');return}
  syncing=true;status('بيتزامن…');
  const sent=Object.assign({},S.dirty),codes=S.pending;
  try{
    const res=await fetch(API,{method:'POST',body:JSON.stringify({key:S.key,...codes,changes:Object.keys(sent).map(n=>({name:n,ts:S.clients[n].ts,data:S.clients[n].data}))})});
    const j=await res.json();
    if(key!==S.key){syncing=false;return}
    if(!j.ok){
      if(j.error==='code'&&codes){if(S.pending===codes)delete S.pending;persist();syncing=false;alert(j.message);return sync()}
      /* the new coach code was saved but the reply got lost */
      if(j.error==='key'&&S.pending&&S.pending.ownerCode&&S.key!==S.pending.ownerCode){S.key=S.pending.ownerCode;delete S.pending.ownerCode;persist();syncing=false;return sync()}
      if(j.error==='key'){reset();alert('الكود غلط');render()}throw new Error(j.error)}
    S.role=j.role||'';S.book=j.book||'';S.ownerCode=j.ownerCode||'';
    if(S.role==='client'){S.clients={};S.dirty={};S.cur=j.shown}
    for(const n in sent)if(S.dirty[n]===sent[n])delete S.dirty[n];
    for(const n in j.clients){if(S.dirty[n]){S.clients[n].code=j.clients[n].code;continue}
      const mine=S.role!=='client'&&S.clients[n]&&S.clients[n].data.days;S.clients[n]=j.clients[n];
      if(mine&&!j.clients[n].data.days){S.clients[n].data.days=mine;S.clients[n].ts=S.dirty[n]=Date.now();S.oldScript=true}else if(mine)S.oldScript=false}
    S.foods=j.foods;S.last=Date.now();
    if(codes&&S.pending===codes){if(codes.ownerCode){S.key=codes.ownerCode;S.ownerCode=codes.ownerCode}delete S.pending}
    if(S.pending)for(const n in S.pending.codes)if(S.clients[n])S.clients[n].code=S.pending.codes[n];
    if(!S.clients[S.cur])S.cur=j.shown||Object.keys(S.clients)[0]||'';
    persist();syncing=false;status();
    const a=document.activeElement;if(!a||!/INPUT|SELECT/.test(a.tagName))render();
    cacheImages();
    if(again){again=false;sync()}
  }catch(e){syncing=false;status('المزامنة ما نجحتش');if(manual===true&&e.message!=='key')alert('التحديث ما نجحش، جرب تاني')}
}
async function cacheImages(){if(!('caches'in window))return;const c=await caches.open('oa-diet-img');
  for(const f of S.foods){if(!f.img)continue;const u=img(f);if(await c.match(u))continue;try{const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r)}catch(e){}}}

function reset(){S={key:'',role:'',clients:{},foods:[],cur:'',dirty:{},swaps:{},last:0};persist()}
function logout(){if((Object.keys(S.dirty).length||S.pending)&&!confirm('في تعديلات لسه ما اتزامنتش وهتتمسح. تخرج؟'))return;reset();render();status()}
const bookBtn=()=>S.book?`<a class="card book" href="${esc(S.book)}" target="_blank" rel="noopener">📗 كتاب وصفات الأكل الصحية</a>`:'';
function renderClient(m){const d=view();
  if(!d){m.innerHTML='<div class="card">بيحمّل نظامك…</div>';return}
  const full=data();
  let h=`<div class="card hello">أهلاً بيك 👋 <span>${esc(S.cur)}</span></div><div class="big">${boxes(daySum(d))}</div>${bookBtn()}${moreDays(full).length?dayTabs(full):''}`;
  STARTS.forEach(s=>{const meal=d.meals[s];if(!meal.rows.some(r=>r[0]))return;const x=mealSum(meal);
    h+=`<div class="card"><div class="mt">${esc(String(meal.name).replace(/\n/g,' '))}</div>`;
    meal.rows.forEach((r,k)=>{if(!r[0])return;const f=food(r[0]);
      h+=`<div class="item">${pic(f)}<div class="n">${esc(r[0])}<small>${esc(r[1])} ${f?esc(f.unit):''}</small></div><button class="alt sw" data-sw="${s}-${k}">🔄 بدّل</button></div>`});
    h+=`<div class="ms">${r0(x.k)} سعرة • بروتين ${r1(x.p)} • كارب ${r1(x.c)} • دهون ${r1(x.f)}</div></div>`});
  m.innerHTML=h+'<button class="alt" id="out">خروج</button>';$('#out').onclick=logout;bindDays(m);
  m.querySelectorAll('[data-sw]').forEach(el=>el.onclick=()=>swapper(el.dataset.sw))}
/* alternatives for one food: its own category first (the coach's advice), then the others. Read only. */
const CATS=['بروتين حيواني','بروتين نباتي','ألبان','نشويات وحبوب','خضار','فاكهة','دهون ومكسرات'];
function catOf(name){const a=altOf(name);if(a)return a.cat;const f=food(name);if(!f)return'نشويات وحبوب';
  const p=num(f.p)*4,c=num(f.c)*4,x=num(f.f)*9;return p>=c&&p>=x?'بروتين حيواني':x>=c?'دهون ومكسرات':'نشويات وحبوب'}
function swapper(key){
  const[s,k]=key.split('-'),o=day().meals[s].rows[k],f=food(o[0])||{},own=catOf(o[0]);
  /* a food with no amount typed is compared by its usual portion */
  const qty=o[1]===''||!num(o[1])?num(f.qty):num(o[1]),kcal=macros(o[0],qty).k;
  const amount=a=>{const x=kcal/(a.k/a.qty);return a.u==='g'||a.u==='ml'?Math.round(x):Math.round(x*2)/2};
  const ok=a=>a&&a.k>0&&a.name.trim()!==String(o[0]).trim()&&amount(a)>0;
  const base=altOf(o[0]),sugg=base?base.s.map(altOf).filter(a=>ok(a)&&a.cat===own):[];
  const md=$('#modal');md.classList.remove('hide');
  md.innerHTML=`<div class="row"><b style="flex:1">بدائل ${esc(qty||'')} ${esc(f.unit||'')} ${esc(o[0])}</b><button class="alt" id="close" style="width:80px">إغلاق</button></div>`+
    (kcal<10?'<div class="card" style="margin-top:12px">ده تقريباً من غير سعرات، مش محتاج تحسب له بديل 👌</div>':
    `<div class="cats">${[own,...CATS.filter(c=>c!==own)].map((c,i)=>`<button class="${i?'':'on'}" data-g="${c}">${i?'':'⭐ '}${c}</button>`).join('')}</div><div id="tip" class="tip">👈 كوتش عمر بيقولك: الأفضل تختار من هنا</div><input id="q" placeholder="دور على أكلة"><div id="list"></div>`);
  $('#close').onclick=()=>md.classList.add('hide');
  if(kcal<10)return;
  let g=own;
  const opt=a=>`<div class="opt">${pic(food(a.name))}<div>${esc(a.name)}<small class="amt">${amount(a)} ${esc(UN[a.u]||a.u)}</small></div></div>`;
  const list=()=>{const q=$('#q').value.trim().toLowerCase(),top=!q&&g===own?sugg:[];
    const rest=ALT.filter(a=>ok(a)&&(q?(a.name+' '+a.en).toLowerCase().includes(q):a.cat===g&&!top.includes(a)));
    $('#tip').style.display=!q&&g===own?'':'none';
    $('#list').innerHTML=(top.length?'<label style="margin-top:10px">ترشيح الكوتش</label>'+top.map(opt).join(''):'')+
      '<label style="margin-top:10px">'+(q?'نتايج البحث':g+' بنفس السعرات')+'</label>'+(rest.map(opt).join('')||(top.length?'':'<p>مفيش بدائل هنا</p>'))};
  md.querySelectorAll('[data-g]').forEach(el=>el.onclick=()=>{g=el.dataset.g;$('#q').value='';md.querySelectorAll('[data-g]').forEach(b=>b.className=b===el?'on':'');list()});
  $('#q').oninput=list;list()}
function settings(){
  const md=$('#modal');md.classList.remove('hide');
  const ready=!!S.ownerCode,names=Object.keys(S.clients);
  const field=(id,l,v)=>`<div class="card"><label>${esc(l)}</label><input ${id} value="${esc(v||'')}" dir="ltr" autocapitalize="off" autocorrect="off" ${ready?'':'disabled'}></div>`;
  md.innerHTML=`<div class="row"><b style="flex:1">⚙️ الأكواد</b><button class="alt" id="close" style="width:80px">إغلاق</button></div>`+
    (ready?'':'<div class="card">تعديل الأكواد هيشتغل بعد تحديث سكريبت الشيت.</div>')+field('id="mine"','الكود بتاعي (أنا)',(S.pending&&S.pending.ownerCode)||S.ownerCode)+
    names.map(n=>field(`data-c="${esc(n)}"`,n,S.clients[n].code)).join('')+(ready?'<button id="save">حفظ الأكواد</button>':'');
  $('#close').onclick=()=>md.classList.add('hide');
  /* checked and kept on the phone at once, uploaded in the background */
  if(ready)$('#save').onclick=()=>{
    const codes={},mine=$('#mine').value.trim().toLowerCase(),seen=new Set(),ok=c=>/^[a-z0-9]{6,20}$/.test(c);
    if(!ok(mine))return alert('كودك لازم 6 حروف أو أرقام إنجليزي على الأقل');seen.add(mine);
    for(const el of md.querySelectorAll('[data-c]')){const n=el.dataset.c,c=el.value.trim().toLowerCase();
      if(!ok(c))return alert('كود '+n+' لازم 6 حروف أو أرقام إنجليزي على الأقل');
      if(seen.has(c))return alert('كود '+n+' متكرر');seen.add(c);codes[n]=c}
    for(const n in codes)S.clients[n].code=codes[n];
    S.pending={codes,ownerCode:mine===S.ownerCode?'':mine};
    persist();md.classList.add('hide');render();status();sync()}}
function render(){
  const m=$('#main');
  if(!S.key){$('#nav').classList.add('hide');m.innerHTML=`<div class="hero"><img src="logo.png" alt="OA"><h1>نظامك الغذائي<span>في مكان واحد</span></h1><p style="color:#fff;font-weight:900;font-size:19px;white-space:nowrap">أكلك • سعراتك • بدائلك • وصفاتك</p></div><div class="card"><label>اكتب الكود اللي كوتش عمر بعتهولك</label><input id="key" autocapitalize="off" autocorrect="off" dir="ltr"><br><br><button id="ok">دخول</button></div>`;
    $('#ok').onclick=()=>{const k=$('#key').value.trim().toLowerCase();if(!k)return;reset();S.key=k;persist();render();sync(true)};return}
  /* the floating PDF button is the client's; the coach sends from the card next to the code */
  $('#nav').classList.toggle('hide',S.role!=='client');
  if(S.role==='client')return renderClient(m);
  const names=Object.keys(S.clients);
  if(!S.clients[S.cur])S.cur=names[0]||'';
  let h=`<div class="card row"><div style="flex:1"><label>العميل</label><select id="client">${names.map(n=>`<option ${n===S.cur?'selected':''}>${esc(n)}</option>`).join('')}</select></div><button id="new" style="width:56px">+</button></div>`;
  const d=day(),full=data();
  h+=`<button class="alt" id="set" style="margin-bottom:10px">⚙️ الإعدادات: أكواد العملاء</button>`;
  const d0=data(),code=d&&S.clients[S.cur].code;
  if(d0)h+=`<div class="card">${code?`<label>كود العميل</label><b dir="ltr">${esc(code)}</b>`:''}<div class="row" style="margin-top:8px;align-items:stretch"><button class="alt" id="sendPdf">📄 ابعته PDF</button>${code?'<button class="alt" id="send">📱 ابعت التطبيق</button>':''}</div></div>`;
  h+=bookBtn();
  if(S.oldScript)h+='<div class="card" style="border-color:#facc15">⚠️ الأيام الزيادة متسجلة على موبايلك بس، والعميل مش هيشوفها غير بعد تحديث سكريبت الشيت.</div>';
  if(d){const p=d.profile,c=calc(p);
    const inp=(k,l,type)=>`<div><label>${l}</label><input data-p="${k}" type="${type||'number'}" inputmode="${type?'text':'decimal'}" step="any" value="${esc(p[k])}"></div>`;
    const sel=(k,l,o)=>`<div><label>${l}</label><select data-p="${k}">${o.map(([v,t])=>`<option value="${v}" ${p[k]===v?'selected':''}>${t}</option>`).join('')}</select></div>`;
    h+=`<details class="card" ${p.C8?'':'open'}><summary><b>بيانات العميل</b></summary><div class="grid">${sel('C6','النوع',[['','—'],['Male','ذكر'],['Female','أنثى']])}${inp('C7','السن')}${inp('C8','الوزن (كجم)')}${inp('C9','الطول (سم)')}${inp('C10','قيود الأكل','text')}${inp('F7','Adjusted BMR')}${inp('F8','معامل النشاط')}${inp('F10','الزيادة / العجز')}${sel('F11','الهدف',[['','—'],['Loss Weight','تنشيف'],['Gain Weight','زيادة'],['Maintain','ثبات']])}${inp('I8','بروتين جم/كجم')}${inp('I9','دهون جم/كجم')}</div></details>
    <div class="card" id="sum"></div>`;
    h+=dayTabs(full)+(moreDays(full).length?`<div class="row" style="margin-bottom:12px"><button class="alt" id="renDay">✎ غيّر اسم اليوم</button>${curDay(full)?'<button class="alt" id="delDay">🗑 امسح اليوم</button>':''}</div>`:'');
    STARTS.forEach((s,i)=>{const meal=d.meals[s]||(d.meals[s]={name:TITLES[i],rows:[]});
      h+=`<div class="card"><input class="mt" data-title="${s}" value="${esc(String(meal.name).replace(/\n/g,' '))}">`;
      meal.rows.forEach((r,k)=>{if(!r[0])return;const f=food(r[0]);
        h+=`<div class="item">${pic(f)}<div class="n">${esc(r[0])}<small data-m="${s}-${k}"></small></div><input type="number" inputmode="decimal" step="any" data-a="${s}-${k}" value="${esc(r[1])}" placeholder="${f?esc(f.unit):''}"><button class="alt x" data-del="${s}-${k}">✕</button></div>`});
      h+=`<div class="ms" data-ms="${s}"></div><button class="alt" data-add="${s}" style="margin-top:8px">+ أكل</button></div>`});
  }
  m.innerHTML=h+'<button class="alt" id="out">خروج</button>';numbers();
  $('#out').onclick=logout;$('#set').onclick=settings;bindDays(m);
  if($('#sendPdf'))$('#sendPdf').onclick=pdf;
  if(code)$('#send').onclick=()=>{if(S.pending)return alert('الأكواد لسه بتترفع، استنى ثواني واضغط تحديث');const t=`نظامك الغذائي:\n${location.origin+location.pathname}\nالكود بتاعك: ${code}`;if(navigator.share)navigator.share({text:t}).catch(()=>{});else navigator.clipboard.writeText(t).then(()=>alert('اتنسخ'))};
  $('#client').onchange=e=>{S.cur=e.target.value;S.day=0;persist();render()};
  $('#new').onclick=()=>{const n=(prompt('اسم العميل الجديد')||'').trim();if(!n)return;S.day=0;if(!S.clients[n]){S.clients[n]={ts:0,data:blank()};S.cur=n;touch()}else{S.cur=n;persist()}render()};
  m.querySelectorAll('[data-p]').forEach(el=>el.oninput=()=>{const k=el.dataset.p;d.profile[k]=el.type==='number'&&el.value!==''?Number(el.value):el.value;touch();numbers()});
  m.querySelectorAll('[data-title]').forEach(el=>el.oninput=()=>{d.meals[el.dataset.title].name=el.value;touch()});
  m.querySelectorAll('[data-a]').forEach(el=>el.oninput=()=>{const[s,k]=el.dataset.a.split('-');d.meals[s].rows[k][1]=el.value===''?'':Number(el.value);touch();numbers()});
  m.querySelectorAll('[data-del]').forEach(el=>el.onclick=()=>{const[s,k]=el.dataset.del.split('-');d.meals[s].rows.splice(k,1);touch();render()});
  m.querySelectorAll('[data-add]').forEach(el=>el.onclick=()=>picker(el.dataset.add));
}
function numbers(){const d=day();if(!d)return;const c=calc(d.profile),t=daySum(d);
  $('#sum').innerHTML=`<label>المطلوب (BMR محسوب ${r0(c.bmr)} • BMI ${r1(c.bmi)})</label>${boxes({k:c.target,p:c.prot,c:c.carb,f:c.fat})}<label style="margin-top:8px">المحسوب من الأكل</label>${boxes(t)}<div class="ms">الفرق: ${r0(c.target-t.k)} سعرة</div>`;
  STARTS.forEach(s=>{const m=d.meals[s],x=mealSum(m);$(`[data-ms="${s}"]`).textContent=`${r0(x.k)} سعرة • بروتين ${r1(x.p)} • كارب ${r1(x.c)} • دهون ${r1(x.f)}`;
    m.rows.forEach((r,k)=>{const el=$(`[data-m="${s}-${k}"]`);if(el){const f=food(r[0]);el.textContent=`${f?f.unit:''} • ${r0(macros(r[0],r[1]).k)} سعرة`}})})}
function picker(s){
  const meal=day().meals[s];const used=meal.rows.filter(r=>r[0]).length;
  if(used>=7)return alert('الوجبة آخرها 7 أصناف زي الشيت');
  const md=$('#modal');md.classList.remove('hide');
  md.innerHTML=`<div class="row"><input id="q" placeholder="دور على الأكل"><button class="alt" id="close" style="width:80px">إغلاق</button></div><div id="list"></div>`;
  const list=()=>{const q=$('#q').value.trim().toLowerCase();
    $('#list').innerHTML=S.foods.map((f,i)=>[f,i]).filter(([f])=>!q||(f.name+' '+f.en).toLowerCase().includes(q)).slice(0,60).map(([f,i])=>`<div class="opt" data-i="${i}">${pic(f)}<div>${esc(f.name)}<small>${f.qty} ${esc(f.unit)} • ${r0(f.k)} سعرة</small></div></div>`).join('');
    $('#list').querySelectorAll('.opt').forEach(o=>o.onclick=()=>{const f=S.foods[o.dataset.i];const rows=meal.rows.filter(r=>r[0]);rows.push([f.name,num(f.qty)]);meal.rows=rows;md.classList.add('hide');touch();render()})};
  $('#q').oninput=list;$('#close').onclick=()=>md.classList.add('hide');list();
}

/* PDF: draw one A4 page on a canvas, wrap the JPEG in a minimal PDF (works offline) */
const load=u=>new Promise(res=>{if(!u)return res(null);const i=new Image();i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=()=>res(null);setTimeout(()=>res(null),6000);i.src=u});
/* the 5 closest alternatives from the food's own category, at the same calories: the coach's picks first, then by nearest macros */
function top5(name,q){
  const f=food(name)||{},cat=catOf(name),qty=q===''||!num(q)?num(f.qty):num(q),m=macros(name,qty);
  if(!(m.k>=10))return null;
  const amount=a=>{const x=m.k/(a.k/a.qty);return a.u==='g'||a.u==='ml'?Math.round(x):Math.round(x*2)/2};
  /* the same food under another wording is not an alternative */
  const same=n=>String(n).replace(/الطبخ/g,'الطهي').trim();
  const base=altOf(name),picks=base?base.s:[];
  const dist=a=>{const k=m.k/a.k;return Math.abs(a.p*k-m.p)+Math.abs(a.c*k-m.c)+2*Math.abs(a.f*k-m.f)};
  const list=ALT.filter(a=>a.cat===cat&&a.k>0&&same(a.name)!==same(name)&&amount(a)>0)
    .map(a=>({a,v:dist(a)-(picks.some(x=>altOf(x)===a)?1e6:0)})).sort((x,y)=>x.v-y.v).slice(0,5);
  return list.length?{title:`${qty} ${f.unit||''} ${name}`,cat,rows:list.map(({a})=>[a.name,`${amount(a)} ${UN[a.u]||a.u}`])}:null;
}
/* pages after the diet itself: one box per food */
function altPages(){
  const d=view(),seen=new Set(),blocks=[];
  STARTS.forEach(s=>{const m=d.meals[s];if(m)m.rows.forEach(r=>{if(!r[0]||seen.has(r[0]+'|'+r[1]))return;seen.add(r[0]+'|'+r[1]);const b=top5(r[0],r[1]);if(b)blocks.push(b)})});
  const W=1240,H=1754,M=48,gap=18,cw=(W-2*M-gap)/2,top=170,bottom=H-76,pages=[];
  let g,col=2,y=0;
  const text=(t,x,y,size,color,weight,align,max)=>{g.font=`${weight||700} ${size}px Cairo,-apple-system,Arial`;g.fillStyle=color;g.textAlign=align||'right';g.direction='rtl';g.fillText(t,x,y,max)};
  const grad=(x,w)=>{const q=g.createLinearGradient(x,0,x+w,0);q.addColorStop(0,'#e11d0f');q.addColorStop(1,'#ff8a00');return q};
  const glow=(x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
  const page=()=>{const cv=document.createElement('canvas');cv.width=W;cv.height=H;g=cv.getContext('2d');pages.push(cv);
    g.fillStyle='#050506';g.fillRect(0,0,W,H);glow(W,0,720,'rgba(225,29,15,.34)');glow(0,H,760,'rgba(255,176,0,.22)');
    g.fillStyle=grad(0,W);g.fillRect(0,0,W,12);
    text('البدائل',W-M,92,50,'#facc15',900,'right',300);
    text('نفس الفئة ونفس السعرات • اختار واحد بس بدل الأكلة',W-M,138,26,'#94a3b8',700,'right',800);
    text('Coach Omar Atlam',M,92,32,'#ffb000',900,'left',420);
    g.fillStyle=grad(W/2-90,180);g.fillRect(W/2-90,H-58,180,4);text('omaratlam.com',W/2,H-20,24,'#94a3b8',700,'center',300)};
  blocks.forEach(b=>{const h=108+b.rows.length*40;
    if(col>1||y+h>bottom){col++;y=top;if(col>1){page();col=0}}
    const x=col?M:W-M-cw,x2=x+cw;
    g.beginPath();g.moveTo(x+24,y);g.arcTo(x2,y,x2,y+h,24);g.arcTo(x2,y+h,x,y+h,24);g.arcTo(x,y+h,x,y,24);g.arcTo(x,y,x2,y,24);g.closePath();
    g.fillStyle='#111319';g.fill();g.strokeStyle='#262a38';g.lineWidth=2;g.stroke();
    g.fillStyle='#e11d0f';g.fillRect(x2-22,y+20,7,32);
    text(b.title,x2-40,y+46,28,'#f8fafc',900,'right',cw-64);
    text('بدائل '+b.cat,x2-40,y+82,21,'#ffb000',700,'right',cw-64);
    b.rows.forEach(([n,a],i)=>{const yy=y+100+i*40;g.fillStyle='#222634';g.fillRect(x+20,yy,cw-40,2);
      text(n,x2-24,yy+30,23,'#e2e8f0',700,'right',cw-200);text(a,x+22,yy+30,23,'#ffb000',900,'left',140)});
    y+=h+gap});
  return pages;
}
async function drawPage(){
  const d=view(),W=1240,H=1754,M=48;
  const meals=STARTS.map(s=>d.meals[s]).filter(m=>m&&m.rows.some(r=>r[0]));
  const logo=await load('logo.png');
  if(document.fonts)await Promise.all(['400','700','900'].flatMap(w=>['سعرات','OA 123'].map(t=>document.fonts.load(w+' 30px Cairo',t)))).catch(()=>{});
  const pics={};await Promise.all(meals.flatMap(m=>m.rows).filter(r=>r[0]).map(async r=>{pics[r[0]]=await load(img(food(r[0])))}));
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  const text=(t,x,y,size,color,weight,align,max)=>{g.font=`${weight||700} ${size}px Cairo,-apple-system,Arial`;g.fillStyle=color||'#f8fafc';g.textAlign=align||'right';g.direction='rtl';g.fillText(t,x,y,max||W-2*M)};
  const box=(x,y,w,h,r,fill,line,shadow)=>{g.save();g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();
    if(shadow){g.shadowColor=shadow;g.shadowBlur=36}g.fillStyle=fill;g.fill();g.shadowBlur=0;if(line){g.strokeStyle=line;g.lineWidth=2;g.stroke()}g.restore()};
  const grad=(x,w)=>{const x2=g.createLinearGradient(x,0,x+w,0);x2.addColorStop(0,'#e11d0f');x2.addColorStop(1,'#ff8a00');return x2};
  const glow=(x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
  /* background with the app's soft lights */
  g.fillStyle='#050506';g.fillRect(0,0,W,H);
  glow(W,0,720,'rgba(225,29,15,.34)');glow(0,H,760,'rgba(255,176,0,.22)');glow(W/2,110,330,'rgba(250,204,21,.16)');
  g.fillStyle=grad(0,W);g.fillRect(0,0,W,12);
  if(logo){const w=190;g.drawImage(logo,W/2-w/2,38,w,logo.height*w/logo.width)}
  text('Coach Omar Atlam',W/2,218,40,'#ffb000',900,'center');
  /* client name and day */
  text('نظامك الغذائي',W-M,278,28,'#94a3b8',700);
  text(S.cur,W-M,332,50,'#f8fafc',900,'right',700);
  const dayName=moreDays(data()).length?dayNames(data())[curDay(data())]:'';
  if(dayName){g.font='900 30px Cairo,-apple-system,Arial';const w=Math.min(420,g.measureText(dayName).width+70);box(M,282,w,62,31,grad(M,w),null,'rgba(225,29,15,.55)');text(dayName,M+w/2,324,30,'#fff',900,'center',w-30)}
  /* the four totals of the day */
  const t=daySum(d),bw=(W-2*M-3*18)/4;
  [['سعرات',r0(t.k)],['بروتين',r0(t.p)],['كارب',r0(t.c)],['دهون',r0(t.f)]].forEach(([l,v],i)=>{const x=W-M-bw-i*(bw+18);
    box(x,372,bw,128,28,i?'#111319':grad(x,bw),i?'#262a38':null,i?null:'rgba(225,29,15,.55)');
    text(String(v),x+bw/2,436,52,i?'#ffb000':'#fff',900,'center',bw-20);text(l,x+bw/2,478,26,i?'#94a3b8':'#fff',700,'center')});
  /* meals: one column, or two when the day is long; rows grow or shrink to fill the page */
  const top=532,bottom=H-76,gap=18;
  const rows=m=>m.rows.filter(r=>r[0]);
  const height=(m,rh)=>64+rows(m).length*rh+52;
  const split=n=>{const cols=Array.from({length:n},()=>[]);if(n===1){cols[0]=meals;return cols}
    let cut=1,best=1e9;for(let i=1;i<meals.length;i++){const h=a=>a.reduce((s,m)=>s+height(m,70)+gap,0),v=Math.max(h(meals.slice(0,i)),h(meals.slice(i)));if(v<best){best=v;cut=i}}
    return[meals.slice(0,cut),meals.slice(cut)]};
  const fit=cols=>Math.min(...cols.filter(c=>c.length).map(c=>(bottom-top-c.length*(116+gap))/c.reduce((n,m)=>n+rows(m).length,0)));
  let cols=split(1),rh=fit(cols);
  if(rh<66&&meals.length>1){cols=split(2);rh=fit(cols)}
  rh=Math.min(108,rh);
  const k=Math.min(1,rh/52);
  const cw=cols.length===1?W-2*M:(W-2*M-gap)/2;
  cols.forEach((col,ci)=>{const x=cols.length===1?M:W-M-cw-ci*(cw+gap);let y=top;
    col.forEach(m=>{const h=(64+52)*k+rows(m).length*rh,x2=x+cw;
      box(x,y,cw,h,28,'rgba(17,19,25,.92)','#262a38');
      box(x2-24,y+16*k,8,34*k,4,'#e11d0f');
      text(String(m.name).replace(/\n/g,' '),x2-44,y+44*k,31*k,'#facc15',900,'right',cw-70);
      let yy=y+64*k;
      rows(m).forEach(r=>{const f=food(r[0]),s=Math.min(rh-12,84),px=x2-22-s,py=yy+(rh-s)/2,p=pics[r[0]];
        g.fillStyle='#222634';g.fillRect(x+22,yy,cw-44,2);
        box(px,py,s,s,16,p?'#fff':'#171a24');
        if(p){const c=Math.min(p.width,p.height);g.save();g.beginPath();g.rect(px+4,py+4,s-8,s-8);g.clip();g.drawImage(p,(p.width-c)/2,(p.height-c)/2,c,c,px,py,s,s);g.restore()}
        const size=Math.min(cols.length===1?34:27,Math.max(15,rh*.4)),amt=r[1]===''?'':`${r[1]} ${f?f.unit:''}`;
        const aw=amt?(cols.length===1?220:150):0;
        text(r[0],px-18,yy+rh/2+size*.36,size,'#f8fafc',700,'right',cw-s-aw-80);
        if(amt)text(amt,x+26,yy+rh/2+size*.36,size,'#ffb000',900,'left',aw);
        yy+=rh});
      const s=mealSum(m);g.fillStyle='#222634';g.fillRect(x+22,yy,cw-44,2);
      text(`${r0(s.k)} سعرة  •  بروتين ${r1(s.p)}  •  كارب ${r1(s.c)}  •  دهون ${r1(s.f)}`,x+cw/2,yy+35*k,(cols.length===1?25:20)*k,'#94a3b8',700,'center',cw-40);
      y+=h+gap})});
  g.fillStyle=grad(W/2-90,180);g.fillRect(W/2-90,H-58,180,4);
  text('omaratlam.com',W/2,H-20,24,'#94a3b8',700,'center');
  return cv;
}
function toPdf(pages){
  const content='q 595 0 0 842 0 0 cm /I Do Q';
  const objs=['<</Type/Catalog/Pages 2 0 R>>',`<</Type/Pages/Kids[${pages.map((_,i)=>`${3+i*3} 0 R`).join(' ')}]/Count ${pages.length}>>`];
  pages.forEach((cv,i)=>{const n=3+i*3,jpg=atob(cv.toDataURL('image/jpeg',.92).split(',')[1]);
    objs.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ${n+1} 0 R>>>>/Contents ${n+2} 0 R>>`,
      `<</Type/XObject/Subtype/Image/Width ${cv.width}/Height ${cv.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>\nstream\n${jpg}\nendstream`,
      `<</Length ${content.length}>>\nstream\n${content}\nendstream`)});
  let s='%PDF-1.4\n';const off=[];objs.forEach((o,i)=>{off.push(s.length);s+=`${i+1} 0 obj\n${o}\nendobj\n`});
  const x=s.length;s+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+off.map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${objs.length+1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
  return new Blob([Uint8Array.from(s,c=>c.charCodeAt(0))],{type:'application/pdf'});
}
async function pdf(){
  if(!data())return;
  const md=$('#modal');md.classList.remove('hide');md.innerHTML='<p>بيجهز الملف…</p>';
  try{
    const pages=[await drawPage(),...altPages()],blob=toPdf(pages),name=`Diet ${S.cur}${moreDays(data()).length?' - '+dayNames(data())[curDay(data())]:''}.pdf`,file=new File([blob],name,{type:'application/pdf'}),url=URL.createObjectURL(blob);
    md.innerHTML=`<div class="row"><button id="share">حفظ / إرسال الملف</button><button class="alt" id="close" style="width:80px">إغلاق</button></div>`+pages.map(cv=>`<img style="width:100%;margin-top:10px;border:1px solid #ddd" src="${cv.toDataURL('image/jpeg',.8)}">`).join('');
    $('#close').onclick=()=>md.classList.add('hide');
    $('#share').onclick=()=>{if(navigator.canShare&&navigator.canShare({files:[file]}))navigator.share({files:[file]}).catch(()=>{});else{const a=document.createElement('a');a.href=url;a.download=name;a.click()}};
  }catch(e){md.innerHTML='<p>الملف ما اتجهزش: '+esc(e.message)+'</p><button id="close">إغلاق</button>';$('#close').onclick=()=>md.classList.add('hide')}
}
$('#bPdf').onclick=pdf;$('#status').onclick=async()=>{const before=S.last;await sync(true);if(S.last!==before){$('#status').textContent='اتحدّث ✓';setTimeout(status,1500)}};
addEventListener('online',()=>sync());addEventListener('offline',()=>status());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
render();status();sync();

/* motion: cards and foods appear as they scroll into view; day totals count up */
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)));
  let last='';
  const fx=()=>{io.disconnect();
    const key=[S.key,S.role,S.cur,S.day].join('|'),same=key===last;last=key;
    const els=[...$('#main').querySelectorAll(':scope>*,.item')];
    /* a background refresh of the same screen must not flash what is already showing */
    const seen=same?els.map(el=>{const r=el.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}):[];
    els.forEach((el,i)=>{el.classList.add('rv');if(seen[i])el.classList.add('in');else el.style.transitionDelay=same?'':Math.min(i*45,360)+'ms';io.observe(el)});
    if(!same)$('#main').querySelectorAll('.big b').forEach(b=>{const to=Number(b.textContent),t0=performance.now();
      const step=t=>{const p=Math.min(1,(t-t0)/800);b.textContent=Math.round(to*(1-(1-p)**3));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)})};
  new MutationObserver(fx).observe($('#main'),{childList:true});fx()}

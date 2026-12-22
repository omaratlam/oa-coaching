/* OA body: one rotatable anatomical figure (front/side/back), tap a muscle. window.OABody */
(function(){
var AR={'Chest':'صدر','Abs':'بطن','Quadriceps':'رجل أمامي','Biceps':'باي','Triceps':'تراي','Trapezius':'ترابيس','Anterior Delt':'كتف أمامي','Middle Delt':'كتف جانبي','Posterior Delt':'كتف خلفي','Latiss':'ضهر','Gluteus':'مؤخرة','Forearm':'ساعد','Erector Spinae':'أسفل الضهر','Hamstring':'رجل خلفي','Calf':'سمانة','Tibialis':'قصبة','Adductors':'فخذ داخلي','Cardio':'كارديو'};
var BASE='https://omaratlam.github.io/oa-coaching/body/',IV='?v=3';
var NAMES=["Trapezius", "Middle Delt", "Anterior Delt", "Posterior Delt", "Chest", "Abs", "Biceps", "Triceps", "Forearm", "Quadriceps", "Adductors", "Calf", "Tibialis", "Latiss", "Erector Spinae", "Gluteus", "Hamstring"];
var W=280,H=637;
var VIEWS=[{i:'front',m:0},{i:'side',m:0},{i:'back',m:0},{i:'side',m:1}];
var LAB={};
function loadLab(k,done){var im=new Image();im.crossOrigin='anonymous';im.onload=function(){try{var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');x.drawImage(im,0,0);var d=x.getImageData(0,0,W,H).data,a=new Uint8Array(W*H),cnt={};for(var i=0;i<W*H;i++){a[i]=d[i*4];if(a[i])cnt[a[i]]=(cnt[a[i]]||0)+1;}LAB[k]={a:a,cnt:cnt};}catch(e){}done();};im.onerror=done;im.src=BASE+k+'_lab.png'+IV;}
var labState=0,labCbs=[];
function whenLab(cb){if(labState===2)return cb();labCbs.push(cb);if(labState===0){labState=1;var n=0;['front','side','back'].forEach(function(k){loadLab(k,function(){if(++n===3){labState=2;labCbs.forEach(function(f){f();});labCbs=[];}});});}}
function hex(h){h=String(h||'#ef4444').replace('#','');if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];return [parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)];}
var CSS='<style>.obw canvas{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:multiply;filter:blur(.7px)}.obw img{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;will-change:opacity,transform}.obd i{display:inline-block;width:7px;height:7px;border-radius:50%;background:#3a4055;margin:0 3px;transition:background .2s}.obd i.on{background:#e11d1d}</style>';
function mount(el,cb,opt){
 opt=opt||{};var cur='',a=0,anim=0,vol=opt.vol||{},col=opt.colors||null,ready=false;
 var imgs='',cvs='';
 VIEWS.forEach(function(v,i){imgs+='<img src="'+BASE+v.i+'.webp'+IV+'" alt="" draggable="false" data-v="'+i+'">';cvs+='<canvas width="'+W+'" height="'+H+'" data-c="'+i+'"></canvas>';});
 el.innerHTML=CSS+'<div class="obw" style="position:relative;width:min(100%,230px);margin:0 auto;aspect-ratio:280/637;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:grab;direction:ltr">'+imgs+cvs+'</div><div class="obl" style="text-align:center;min-height:22px;margin:6px 0 2px;font-weight:800;font-size:14px;color:#fff"></div><div class="obd" style="text-align:center;margin:2px 0;direction:ltr"><i></i><i></i><i></i><i></i></div><div style="text-align:center;font-size:11px;color:#8b93a7;margin-bottom:4px">⟷ اسحب يمين وشمال عشان تلف الجسم · دوس على أي عضلة</div>';
 var box=el.querySelector('.obw'),lb=el.querySelector('.obl'),im=el.querySelectorAll('img'),cv=el.querySelectorAll('canvas'),dots=el.querySelectorAll('.obd i');
 function paintCanvas(){
  ['front','side','back'].forEach(function(k){var L=LAB[k];if(!L)return;var idx=k==='front'?0:k==='side'?1:2;var c=cv[idx],x=c.getContext('2d'),d=x.createImageData(W,H),p=d.data,ar=L.a;
   var tint={};NAMES.forEach(function(n,j){var id=j+1;if(n===cur)tint[id]=[205,30,30,125];else if(col&&col[n]){var r=hex(col[n]);tint[id]=[r[0],r[1],r[2],120];}else if(vol[n]>0){tint[id]=[200,40,40,vol[n]>=14?170:vol[n]>=8?130:90];}});
   for(var i=0;i<ar.length;i++){var t=tint[ar[i]];if(t){var o=i*4;p[o]=t[0];p[o+1]=t[1];p[o+2]=t[2];p[o+3]=t[3];}}
   x.putImageData(d,0,0);
   if(k==='side'){var c2=cv[3].getContext('2d');c2.clearRect(0,0,W,H);c2.drawImage(c,0,0);}
  });
 }
 function dom(){return ((Math.round(a)%4)+4)%4;}
 function draw(){
  var d0=dom();
  im.forEach(function(g,i){var d=Math.abs(((a-i)%4+4)%4);d=Math.min(d,4-d);var o=Math.max(0,1-d);var sx=(VIEWS[i].m?-1:1)*(0.82+0.18*o);g.style.opacity=o;g.style.transform='scaleX('+sx+')';cv[i].style.opacity=o;cv[i].style.transform='scaleX('+sx+')';});
  dots.forEach(function(d,i){d.className=(i===d0)?'on':'';});
 }
 function paint(){lb.textContent=cur?(AR[cur]||cur)+' · '+cur:'';if(ready)paintCanvas();}
 function go(t,done){cancelAnimationFrame(anim);var from=a;var diff=((t-from)%4+4)%4;if(diff>2)diff-=4;var to=from+diff,t0=Date.now(),dur=Math.min(500,120+Math.abs(diff)*160);
  (function step(){var k=Math.min(1,(Date.now()-t0)/dur);k=1-Math.pow(1-k,3);a=from+(to-from)*k;draw();if(k<1)anim=requestAnimationFrame(step);else{a=((to%4)+4)%4;draw();if(done)done();}})();}
 function viewFor(n){var d=dom();var id=NAMES.indexOf(n)+1;var key=['front','side','back','side'];var has=function(i){var L=LAB[key[i]];return L&&(L.cnt[id]||0)>40;};if(has(d))return d;var o=[0,2,1,3];for(var k=0;k<4;k++)if(has(o[k]))return o[k];return d;}
 function hit(cx,cy){var r=box.getBoundingClientRect();var x=Math.round((cx-r.left)/r.width*W),y=Math.round((cy-r.top)/r.height*H);var d=dom();if(VIEWS[d].m)x=W-1-x;var L=LAB[['front','side','back','side'][d]];if(!L)return '';
  for(var rad=0;rad<=7;rad+=1){for(var dy=-rad;dy<=rad;dy++)for(var dx=-rad;dx<=rad;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==rad)continue;var xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;var v=L.a[yy*W+xx];if(v)return NAMES[v-1];}}return '';}
 function pick(n){cur=(n===cur)?'':n;paint();if(cur){var t=viewFor(cur);if(t!==dom())go(t);}if(cb)cb(cur);}
 var down=null;
 box.addEventListener('pointerdown',function(e){cancelAnimationFrame(anim);down={x:e.clientX,y:e.clientY,a:a,moved:false};box.style.cursor='grabbing';try{box.setPointerCapture(e.pointerId);}catch(x){}});
 box.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-down.x;if(Math.abs(dx)>6||Math.abs(e.clientY-down.y)>6)down.moved=true;if(down.moved){a=down.a-dx/(box.clientWidth*0.55);a=((a%4)+4)%4;draw();}});
 function up(e){if(!down)return;var d=down;down=null;box.style.cursor='grab';if(!d.moved){var n=hit(e.clientX,e.clientY);if(n)pick(n);}else go(Math.round(a));}
 box.addEventListener('pointerup',up);box.addEventListener('pointercancel',function(){if(down){down=null;go(Math.round(a));}});
 draw();paint();
 whenLab(function(){ready=true;paintCanvas();if(cur){var t=viewFor(cur);if(t!==dom())go(t);}});
 return{set:function(n){cur=n||'';paint();if(cur&&ready){var t=viewFor(cur);if(t!==dom())go(t);}},get:function(){return cur;}};
}
window.OABody={mount:mount,AR:AR};
})();

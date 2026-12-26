/* Injected into omaratlam.com and /vsl by the omar-landing plugin: replaces the old results carousel with story cards */
(function () {
  if (window.__oaRes) return; window.__oaRes = 1;
  
  var fl=document.createElement("link");fl.rel="stylesheet";fl.href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap";document.head.appendChild(fl);
  var fs=document.createElement("style");fs.textContent="html,body,body *:not(svg):not(svg *):not(i.fa):not([class*=icon]){font-family:'Cairo',system-ui,sans-serif!important}";document.head.appendChild(fs);
  var BASE = ((document.currentScript && document.currentScript.src) || "").replace(/[^\/]*$/, "") || "https://omaratlam.github.io/oa-coaching/";
  var DATA = null, tries = 0, obs = null;
  var CSS = "#oaRes{direction:rtl;max-width:560px;margin:8px auto 4px}#oaRes,#oaRes *{box-sizing:border-box}" +
    "#oaRes .tr{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding:6px 7% 14px;scrollbar-width:none}#oaRes .tr::-webkit-scrollbar{display:none}" +
    "#oaRes .rc{flex:0 0 86%;min-width:0;box-sizing:border-box;scroll-snap-align:center;display:flex;flex-direction:column;background:linear-gradient(160deg,#171a24,#0e1017);border:1px solid #262a38;border-top:3px solid #dc1010;border-radius:20px;overflow:hidden;box-shadow:0 0 14px rgba(220,16,16,.18),0 12px 30px rgba(0,0,0,.5);color:#fff}" +
    "#oaRes .rc img{display:block;width:100%;aspect-ratio:1/1;object-fit:contain;background:#fff;border:0;border-radius:0;margin:0;max-width:none}" +
    "#oaRes .ph{position:relative;cursor:pointer}#oaRes .ph em{position:absolute;left:8px;bottom:8px;font-style:normal;font-size:11px;font-weight:800;background:#dc1010;color:#fff;border-radius:99px;padding:4px 10px}" +
    "#oaRes .rb{padding:12px 14px 16px;text-align:right;overflow-wrap:anywhere;min-width:0}#oaRes .nm{font-size:16px;font-weight:900;color:#fff;margin:0 0 1px;line-height:1.5}#oaRes .sb{color:#94a3b8;font-size:11.5px;margin:0 0 9px;line-height:1.5}" +
    "#oaRes .wt{display:flex;align-items:center;justify-content:center;gap:10px;background:#0b0d12;border:1px solid #222634;border-radius:12px;padding:8px;margin:0 0 9px;direction:ltr}#oaRes .wt div{text-align:center}#oaRes .wt b{display:block;font-size:20px;font-weight:900;color:#fff;line-height:1.1}#oaRes .wt span{font-size:10px;color:#94a3b8}#oaRes .wt .ar{color:#facc15;font-size:18px}#oaRes .wt .nw b{color:#22c55e}" +
    "#oaRes .ch{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 10px}#oaRes .ch i{font-style:normal;flex:0 0 auto;max-width:100%;white-space:nowrap;background:rgba(250,204,21,.12);color:#facc15;border:1px solid rgba(250,204,21,.3);border-radius:99px;padding:3px 9px;font-size:11px;font-weight:800}#oaRes .ch i.rd{background:rgba(220,16,16,.14);color:#ff6b6b;border-color:rgba(220,16,16,.4)}#oaRes .ch i.gn{background:rgba(34,197,94,.14);color:#4ade80;border-color:rgba(34,197,94,.45)}" +
    "#oaRes p.tx{margin:0;color:#cbd5e1;font-size:12.5px;line-height:1.8}" +
    "#oaRes .dots{display:flex;justify-content:center;gap:6px;margin-top:2px;flex-wrap:wrap}#oaRes .dots i{width:7px;height:7px;border-radius:9px;background:#3a3f50;transition:all .2s}#oaRes .dots i.on{width:22px;background:#dc1010}";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function card(x, i) {
    /* Chips come from results-data.js so all three pages match */
    var chips = x.nm ? '<i class="gn">' + esc(x.ch[0]) + "</i>" + (x.ch[2] ? '<i class="gn">' + esc(x.ch[2]) + "</i>" : "") : '<i class="rd">' + esc(x.ch[0]) + "</i>" + (x.ch[2] ? '<i class="gn">' + esc(x.ch[2]) + "</i>" : "");
    chips += "<i>" + esc(x.ch[1]) + "</i>";
    var wt = x.a && x.b ? '<div class="wt"><div><b>' + esc(x.a) + "</b><span>البداية (كجم)</span></div><div class=\"ar\">→</div><div class=\"nw\"><b>" + esc(x.b) + "</b><span>دلوقتي (كجم)</span></div></div>" : "";
    var two = x.img2 ? ' data-alt="' + BASE + esc(x.img2) + '"' : "";
    return '<div class="rc"><div class="ph"><img loading="lazy" alt="نتيجة عميل ' + (i + 1) + '" src="' + BASE + esc(x.img) + '"' + two + '>' + (x.img2 ? '<em>↻ صورة تانية</em>' : "") + '</div><div class="rb"><h3 class="nm">' + esc(x.n) + '</h3><p class="sb">' + esc(x.sb) + "</p>" + wt + '<div class="ch">' + chips + '</div><p class="tx">' + esc(x.t) + "</p></div></div>";
  }
  function build() {
    var box = document.createElement("div"); box.id = "oaRes";
    box.innerHTML = "<style>" + CSS + '</style><div class="tr">' + DATA.map(card).join("") + '</div><div class="dots">' + DATA.map(function (_, i) { return "<i" + (i ? "" : ' class="on"') + "></i>"; }).join("") + "</div>";
    box.addEventListener("click", function (e) { var ph = e.target.closest(".ph"); if (!ph) return; var im = ph.querySelector("img"), alt = im.getAttribute("data-alt"); if (!alt) return; im.setAttribute("data-alt", im.getAttribute("src")); im.src = alt; });
    var tr = box.querySelector(".tr"), dots = box.querySelectorAll(".dots i");
    tr.addEventListener("scroll", function () {
      var mid = tr.getBoundingClientRect().left + tr.clientWidth / 2, best = 0, bd = 1e9;
      [].forEach.call(tr.children, function (c, i) { var r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
      [].forEach.call(dots, function (d, i) { d.className = i === best ? "on" : ""; });
    }, { passive: true });
    return box;
  }
  /* the client app's "about me" box: same text, results and certificates as the two public pages */
  function intro() {
    var c = window.OA_INTRO, L = window.OA_LUX;
    c.style.cssText = "background:#0a0a0b;border-radius:16px;padding:4px 6px 14px";
    var head = function (t) { var h = document.createElement("h2"); h.textContent = t; h.style.cssText = "color:#fff;font-size:24px;font-weight:900;text-align:center;margin:30px 0 12px"; return h; };
    var me = document.createElement("div"); me.innerHTML = window.OA_aboutHTML(true); me.style.cssText = "text-align:center"; c.appendChild(me);
    if (L) { var st = L.stats(); c.appendChild(st); L.watch(st); }
    c.appendChild(window.OA_certBox());
    if (DATA.length) { c.appendChild(head("بعض نتائج عملائي")); c.appendChild(build()); }
  }
  function hideOld() {
    var h = [].find.call(document.querySelectorAll("h2"), function (e) { return /نتا[يئ]ج عملا/.test(e.textContent); });
    if (!h) return;
    [].forEach.call(document.querySelectorAll('img[alt^="نتيجة عميل قبل وبعد"]'), function (im) {
      var b = im; while (b.parentElement && !b.parentElement.contains(h)) b = b.parentElement;
      if (b && b !== h && b.id !== "oaRes") b.style.setProperty("display", "none", "important");
    });
    [].forEach.call(document.querySelectorAll("p"), function (p) { if (/اسحب عشان تشوف/.test(p.textContent) && !p.closest("#oaRes")) p.style.setProperty("display", "none", "important"); });
  }
  function mount() {
    if (!DATA || document.getElementById("oaRes")) return true;
    var h = [].find.call(document.querySelectorAll("h2"), function (e) { return /نتا[يئ]ج عملا/.test(e.textContent); });
    var im = document.querySelector('img[alt^="نتيجة عميل قبل وبعد"]');
    if (!h || !im) return false;
    var blk = im; while (blk.parentElement && !blk.parentElement.contains(h)) blk = blk.parentElement;
    if (!blk.parentElement || blk === h) return false;
    blk.style.setProperty("display", "none", "important");
    blk.parentElement.insertBefore(build(), blk);
    hideOld();
    return true;
  }
  function start() {
    var t = setInterval(function () { tries++; if (mount() || tries > 60) clearInterval(t); }, 250);
    if (window.MutationObserver) { var busy = 0; obs = new MutationObserver(function () { if (busy) return; busy = 1; setTimeout(function () { busy = 0; if (document.getElementById("oaRes")) hideOld(); else mount(); }, 150); }); obs.observe(document.body, { childList: true, subtree: true }); }
  }
  var s = document.createElement("script"); s.src = BASE + "results-data.js?v=" + Date.now(); s.onload = function () { DATA = []; (window.OA_RESULTS || []).forEach(function (x) { var p = DATA.filter(function (y) { return y.n === x.n; })[0]; if (p) p.img2 = x.img; else DATA.push(Object.assign({}, x)); }); if (window.OA_INTRO) intro(); else if (DATA && DATA.length) start(); }; document.head.appendChild(s);
})();
/* Text fixes, packages on the home page, no discount wording */
(function () {
  var vsl = /\/vsl/.test(location.pathname);
  var hide = document.createElement("style");
  hide.textContent = 'img[alt^="نتيجة عميل قبل وبعد"]{visibility:hidden}';
  document.head.appendChild(hide);
  var FIX = {
    "ابدأ رحلتك الأن": "ابدأ رحلتك الآن", "سنوات الخبره": "سنوات الخبرة", "خطوه البدايه": "خطوة البداية", "+5": "+6", "نتايج عملاء": "بعض نتائج عملائي",
    "التدريب الاونلاين + الخطه الغذائيه": vsl ? "التدريب الأونلاين + الخطة الغذائية" : "التدريب + الخطة الغذائية", "شوف العرض ←": "شوف الباقات ←", "العروض": "الباقات"
  };
  var PART = [["بساعدك على تحقيق أهدافك البدنية من خلال برامج تدريب شخصية مصممة ليك بتوجيه احترافي ودعم مستمر طوال رحلتك نحو النتائج.", "بساعدك على تحقيق أهدافك البدنية من خلال برامج تدريب وتغذية مصممة ليك بناءً على تفاصيل يومك بالظبط، ودعم مستمر طوال رحلتك نحو النتائج."], ["أكتر من 6 سنين", "أكتر من 6 سنوات"], ["هتاخد إيه؟", vsl ? "هتاخد إيه لما تشترك معايا؟" : "هتاخد إيه؟"], ["في أقل من 12 أسبوع", vsl ? "بخطة تناسب يومك" : "في أقل من 12 أسبوع"], ["أكثر من 5 سنوات", "أكثر من 6 سنوات"], ["أكتر من 5 سنين", "أكتر من 6 سنوات"], ["عالميه", "عالمية"], ["تدريب اونلاين", "تدريب أونلاين"], ["مصوره بفيديوهات", "مصورة بفيديوهات"],
    ["دي مجرب نتايج بعض العملاء اللي قررو يلتزمو و يبدأو معايا رحلتهم في انهم يحسنو من صحتهم و شكل جسمهم في اقل من 12 أسبوع !", "دي نتائج بعض العملاء اللي قرروا يلتزموا ويبدأوا معايا رحلتهم في تحسين صحتهم وشكل جسمهم!"],
    ["و الموضوع كله بدأ من قرار هما خدوه وانا ساعدتهم فيه", "والموضوع كله بدأ من قرار هما خدوه وأنا ساعدتهم فيه"],
    ["ف لو عايز انت القصه اللي جايه وتبدأ في تغيير شكل جسمك و تحسين صحتك اتواصل معايا ⬇️", "فلو عايز تكون القصة اللي جاية وتبدأ تغيّر شكل جسمك وتحسّن صحتك، اتواصل معايا ⬇️"], ["نتايج", "نتائج"]];
  function fixText() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (n.parentElement && n.parentElement.closest("script,style")) continue;
      var v = n.nodeValue, t = v.trim(); if (!t) continue;
      var nv = FIX.hasOwnProperty(t) ? v.replace(t, FIX[t]) : v;
      PART.forEach(function (p) { if (nv.indexOf(p[0]) > -1) nv = nv.replace(p[0], p[1]); });
      if (/^(خصم\s*50%|وفّر\s*39\$|50% off)$/.test(t) && n.parentElement) n.parentElement.style.setProperty("display", "none", "important");
      if (nv !== v) n.nodeValue = nv;
    }
  }
  var WA = "https://wa.me/201055750900?text=";
  function plan(name, price, per, msg, best) {
    return '<div style="background:#111319;border:1px solid ' + (best ? "#facc15" : "#262a38") + ';border-radius:18px;padding:18px;margin-bottom:12px">' +
      (best ? '<div style="color:#facc15;font-weight:800;font-size:13px">⭐ أفضل قيمة</div>' : "") +
      '<div style="color:#fff;font-weight:900;font-size:18px">' + name + '</div><div dir="ltr" style="color:#ff8a00;font-weight:900;font-size:34px">$' + price + "</div>" +
      (per ? '<div style="color:#94a3b8;font-size:13px">' + per + "</div>" : "") +
      '<a target="_blank" rel="noopener" href="' + WA + encodeURIComponent(msg) + '" style="display:block;margin-top:12px;background:#e11414;color:#fff;border-radius:12px;padding:12px;font-weight:900;text-decoration:none">احجز الباقة</a></div>';
  }
/* WhatsApp messages must not say "I watched the video" while there is no video yet; bare links get a starter message */
  function waLinks() {
    var noVideo = vsl && [].some.call(document.querySelectorAll("div,span"), function (e) { return !e.children.length && e.textContent.trim() === "الفيديو هيتحط هنا"; });
    [].forEach.call(document.querySelectorAll('a[href*="wa.me/201055750900"]'), function (a) {
      var href = a.getAttribute("href"), nx = href;
      if (noVideo) nx = nx.replace(encodeURIComponent("اتفرجت على الفيديو و"), "");
      if (nx.indexOf("?") < 0) nx += "?text=" + encodeURIComponent(vsl ? "أهلاً كوتش عمر، عايز أعرف تفاصيل التدريب الأونلاين" : "أهلاً كوتش عمر، عايز أعرف تفاصيل التدريب");
      if (nx !== href) a.setAttribute("href", nx);
    });
  }
  /* Home first screen: say what is sold and from how much, and send the main button to the packages */
  function hero() {
    if (vsl) return;
    var h1 = document.querySelector("h1"); if (!h1) return;
    var btn = h1.parentElement.querySelector('a[href="#contact"],a[data-oa-plans]'); if (!btn) return;
    btn.setAttribute("data-oa-plans", "1");
    if (btn.getAttribute("href") !== "/coaching") btn.setAttribute("href", "/coaching");
    btn.parentElement.style.setProperty("display", "none", "important");
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (!a || vsl || !(a.hasAttribute("data-oa-plans") || /^(ابدأ دلوقتي|Get Started)$/.test(a.textContent.trim()))) return;
    e.preventDefault(); e.stopPropagation(); location.assign("/coaching");
  }, true);
  /* FAQ: after the packages on both pages */
  function faq() {
    if (!vsl) return;
    if (document.getElementById("oaFaq")) return;
    var at = document.getElementById("oaPlans");
    if (vsl) {
      var h = [].find.call(document.querySelectorAll("h2"), function (e) { return e.textContent.trim() === "الباقات"; });
      at = h && h.parentElement;
    }
    if (!at) return;
    var T = ["قبل ما", "إيه اللي هيحصل بعد الحجز؟", "1. هعملك حساب خاص بيك باسم مستخدم وكلمة سر.", "2. هتملى استمارة أسئلة بسيطة عشان أتعرف عليك أكتر.", "3. هنحدد مع بعض معاد مكالمة ونراجع فيها كل التفاصيل.", "4. خلال 48 لـ 72 ساعة بحد أقصى من المكالمة، هيكون برنامج التدريب والخطة الغذائية جاهزين على حسابك.", "المتابعة هتكون إزاي؟", "تقدر تتواصل معايا يوميًا على الواتساب، عشان نتأكد من فعالية النظام والتزامك.", "طرق الدفع", "من داخل مصر: إنستاباي أو محفظة فودافون كاش.", "من خارج مصر: تحويل بنكي.", "تبدأ", "وبنحدد معاد مكالمة كل أسبوع أو أسبوعين، على حسب وقتك والتزامك بالبرنامج."];
    function card(q, lines) {
      return '<div style="background:#111319;border:1px solid #262a38;border-radius:16px;padding:14px 16px;margin-bottom:10px"><h3 style="color:#facc15;font-size:16px;font-weight:900;margin:0 0 6px">' + T[q] + "</h3>" +
        lines.map(function (i) { return '<p style="color:#cbd5e1;font-size:14px;line-height:1.9;margin:0">' + T[i] + "</p>"; }).join("") + "</div>";
    }
    var box = document.createElement("div"); box.id = "oaFaq"; box.dir = "auto";
    box.style.cssText = "max-width:480px;margin:28px auto 8px;text-align:start";
    box.innerHTML = '<h2 style="color:#fff;font-size:26px;font-weight:900;text-align:center;margin:0 0 14px">' + T[0] + '<span style="color:#ff8a00;margin-inline-start:.25em">' + T[11] + "</span></h2>" + card(1, [2, 3, 4, 5]) + card(6, [7, 12]) + card(8, [9, 10]);
    at.parentNode.insertBefore(box, at.nextSibling);
  }
  /* /vsl section order (Omar's choice): about, certificates, results, what you get, packages, FAQ, closing */
  function order() {
    if (!vsl) return;
    var hs = [].slice.call(document.querySelectorAll("h2"));
    function find(re) { return hs.filter(function (h) { return re.test(h.textContent); })[0]; }
    var end = find(/الخطوة اللي هتاخدها/), about = find(/مين عمر/);
    if (!end || !about) return;
    var root = end.parentElement;
    while (root && !root.contains(about)) root = root.parentElement;
    if (!root) return;
    function top(el) { while (el && el.parentElement !== root) el = el.parentElement; return el; }
    var res = find(/نتا[يئ]ج عملا/), get = find(/هتاخد إيه/), pk = find(/^\s*الباقات\s*$/);
    var list = [top(about), top(document.getElementById("oaCert")), top(res), top(get), top(pk), top(document.getElementById("oaFaq")), top(end)];
    list = list.filter(function (el, i) { return el && list.indexOf(el) === i; });
    for (var i = list.length - 2; i >= 0; i--) {
      if (list[i].nextElementSibling !== list[i + 1]) root.insertBefore(list[i], list[i + 1]);
    }
    if (res && /^\s*نتا[يئ]ج\s*عملاء\s*$/.test(res.textContent)) { /* vsl; home is renamed by the text fixes */
      var w = document.createTreeWalker(res, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace(/(نتا[يئ]ج)/, "بعض $1").replace("عملاء", "عملائي");
    }
  }
  function homeOnly() {
    if (vsl) return;
    if (!document.getElementById("oaHide")) {
      var st = document.createElement("style"); st.id = "oaHide";
      st.textContent = '#services,#offers,a[href="#services"],a[href="#offers"]{display:none!important}';
      document.head.appendChild(st);
    }
    [].forEach.call(document.querySelectorAll("h2"), function (h) {
      var t = h.textContent.trim();
      if (/^(خدمات التدريب|Training Services|العروض|الباقات|Offers|Packages)$/.test(t)) {
        var box = h.closest("section") || h.parentElement;
        box.style.setProperty("display", "none", "important");
      }
      if (/^(خطوة البداية|خطوه البدايه|The First Step)$/.test(t) && !document.getElementById("oaEnd")) {
        var a = document.createElement("a"); a.id = "oaEnd"; a.href = "/coaching";
        a.innerHTML = '<span>ابدأ رحلتك الآن وجرّب مجانًا</span>';
        if (!document.getElementById("oaBtnCss")) {
          var c = document.createElement("style"); c.id = "oaBtnCss";
          c.textContent = '#oaEnd{display:block;box-sizing:border-box;position:relative;overflow:hidden;width:100%;max-width:360px;margin:22px auto 0;padding:19px 16px;border-radius:16px;background:linear-gradient(100deg,#e11d1d,#f4661a 55%,#ffb400);color:#fff;font-weight:900;font-size:18px;text-align:center;text-decoration:none;text-shadow:0 1px 3px rgba(0,0,0,.4)}'
            + '#oaEnd.wait{opacity:0;transform:translateY(46px) scale(.7)}'
            + '#oaEnd.in{animation:oaPop .9s cubic-bezier(.2,1.5,.4,1) both,oaGlow 2.4s ease-in-out 1s infinite}'
            + '#oaEnd::after{content:"";position:absolute;top:0;bottom:0;width:45%;left:-60%;background:linear-gradient(105deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-18deg);pointer-events:none}'
            + '#oaEnd.in::after{animation:oaShine 2.4s ease-in-out .7s infinite}'
            + '@keyframes oaPop{from{opacity:0;transform:translateY(46px) scale(.7)}to{opacity:1;transform:none}}'
            + '@keyframes oaGlow{0%,100%{box-shadow:0 6px 18px rgba(225,29,29,.35);scale:1}50%{box-shadow:0 8px 38px rgba(255,150,0,.75);scale:1.035}}'
            + '@keyframes oaShine{0%{left:-60%}55%,100%{left:130%}}'
            + '@media (prefers-reduced-motion:reduce){#oaEnd.wait{opacity:1;transform:none}#oaEnd.in,#oaEnd.in::after{animation:none}}';
          document.head.appendChild(c);
        }
        if (window.IntersectionObserver) {
          a.className = "wait";
          var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { en[0].target.className = "in"; io.disconnect(); } }, { threshold: 0.6 });
          io.observe(a);
        }
        h.parentElement.appendChild(a);
      }
    });
  }
  window.OA_aboutHTML = function (title) {
      var T = ["أنا عمر عتلم، مدرب لياقة بدنية معتمد بخبرة أكتر من 6 سنوات. حاصل على شهادات تدريب وتغذية معتمدة عالمياً زي:", "اشتغلت مع ناس كتير، وساعدتهم يغيّروا شكل جسمهم ويحسّنوا صحتهم ببرامج تدريب وتغذية عملية، قابلة للتنفيذ، ونتائجها حقيقية.", "تركيزي دايمًا إنك تلتزم، وتفهم اللي بتعمله، وتمشي بخطة واضحة توصّلك لهدفك."];
      var html = !title ? "" : '<h2 style="color:#fff;font-size:26px;font-weight:900;margin:0 0 14px">مين عمر عتلم؟</h2>';
      var P = function (t) { return '<p style="color:#cbd5e1;font-size:15px;line-height:1.9;margin:0 0 10px;text-wrap:balance">' + t + "</p>"; };
      /* each academy on its own: short name, then the full name on one line */
      var ORG = function (a, b) { return '<div dir="ltr" style="margin:0 0 10px;text-align:center;white-space:nowrap;line-height:1.6"><strong style="display:block;color:#fff;font-size:17px">' + a + '</strong><span style="display:block;color:#cbd5e1;font-size:min(13px,3.3vw)">' + b + "</span></div>"; };
      return html + P(T[0]) + ORG("NASM", "National Academy of Sports Medicine") + ORG("AACME", "American Association of Continuing Medical Education") + P("وشغلي كله قائم على أسس علمية وخطط متصممة حسب احتياج كل شخص.") + T.slice(1).map(P).join("");
  };
  function about() {
    var h = [].find.call(document.querySelectorAll("h2"), function (e) { return !e.closest("#oaAbout") && (vsl ? /مين عمر/ : /مدربك|YOUR COACH/).test(e.textContent); });
    if (h && !document.getElementById("oaAbout")) {
      var sec = h.parentElement, box = document.createElement("div"); box.id = "oaAbout"; box.dir = "auto";
      box.style.cssText = "max-width:560px;margin:0 auto;text-align:center";
      box.innerHTML = window.OA_aboutHTML(!vsl);
      [].forEach.call(sec.querySelectorAll("p"), function (p) {
        var out = !vsl && /^(\+6)$/.test(p.textContent.trim()) ? p.parentElement : p;
        out.style.setProperty("display", "none", "important");
      });
      if (vsl) sec.appendChild(box); else { sec.insertBefore(box, h); h.style.setProperty("display", "none", "important"); }
    }
    if (!vsl) [].forEach.call(document.querySelectorAll("p"), function (p) { if (/^(دي نتا[يئ]ج بعض العملاء|These are results from some clients)/.test(p.textContent.trim())) p.style.setProperty("display", "none", "important"); });
  }
  function socials() {
    if (vsl) return;
    [].forEach.call(document.querySelectorAll("p"), function (p) { if (/^(تدريب شخصي وكوتشينج|Personal Training & Coaching)$/.test(p.textContent.trim())) p.style.setProperty("display", "none", "important"); });
    var NET = [["tiktok", "https://www.tiktok.com/@omaratlam.coaching", "TikTok", "تيك توك", "M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9a7.3 7.3 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5z"],
      ["youtube", "https://www.youtube.com/@omaratlam", "YouTube", "يوتيوب", "M23 12s0-3.3-.4-4.8a2.5 2.5 0 0 0-1.8-1.8C19.200 5 12 5 12 5s-7.2 0-8.8.4a2.5 2.5 0 0 0-1.8 1.8C1 8.700 1 12 1 12s0 3.3.4 4.800a2.5 2.5 0 0 0 1.8 1.800C4.800 19 12 19 12 19s7.200 0 8.800-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.5.4-4.8.4-4.8zM9.800 15V9l5.2 3z"]];
    [].forEach.call(document.querySelectorAll('a[href*="facebook.com"]:not([data-oa-fb])'), function (fb) {
      fb.setAttribute("data-oa-fb", "1");
      var last = fb;
      NET.forEach(function (n) {
        var a = fb.cloneNode(true); a.removeAttribute("data-oa-fb"); a.href = n[1]; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("data-oa-net", n[0]); a.setAttribute("aria-label", n[2]);
        var svg = a.querySelector("svg");
        if (svg) { svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("fill", "currentColor"); svg.setAttribute("stroke", "none"); svg.innerHTML = '<path d="' + n[4] + '"/>'; }
        var t = [].find.call(a.querySelectorAll("span"), function (e) { return /فيسبوك|Facebook/.test(e.textContent); });
        if (t) { t.textContent = /[a-z]/i.test(t.textContent) ? n[2] : n[3]; t.setAttribute("data-oa-label", "1"); }
        last.insertAdjacentElement("afterend", a); last = a;
      });
      fb.parentElement.style.flexWrap = "wrap"; fb.parentElement.style.justifyContent = "center";
    });
  }
  function tighten() {
    if (vsl) return;
    function set(e, o) { Object.keys(o).forEach(function (k) { e.style.setProperty(k, o[k], "important"); }); }
    var h1 = document.querySelector("h1"), hero = h1 && h1.closest("section");
    if (hero) {
      set(hero, { "min-height": "0", "height": "auto", "padding-bottom": "16px" });
      [].forEach.call(hero.querySelectorAll('[class*="bottom-"]'), function (e) { if (!e.textContent.trim() && getComputedStyle(e).position === "absolute" && e.offsetWidth < 80) set(e, { "display": "none" }); });
    }
    var img = document.querySelector('img[alt="Omar Atlam - Fitness Coach"]'), about = img && img.closest("section");
    if (about) set(about, { "padding-top": "20px" });
  }
  function smooth() {
    if (vsl || document.getElementById("oaSmooth")) return;
    var st = document.createElement("style"); st.id = "oaSmooth";
    st.textContent = `h1 .text-gradient{box-shadow:none!important;line-height:1.6!important;padding:0 0 .12em!important;animation:oaLetters 2.6s ease-in-out infinite!important}
h1{position:relative;isolation:isolate}
h1::before{content:"";position:absolute;left:-10%;right:-10%;bottom:-38%;height:128%;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(255,170,10,.26),rgba(236,45,19,.13) 45%,rgba(236,19,19,0));animation:oaHalo 2.6s ease-in-out infinite}
@keyframes oaHalo{0%,100%{opacity:.25;transform:scale(.92)}50%{opacity:.85;transform:scale(1.04)}}
@keyframes oaLetters{0%,100%{filter:drop-shadow(0 0 4px rgba(236,60,19,.15))}50%{filter:drop-shadow(0 0 9px rgba(255,170,10,.35))}}
main nav a[href="#"] span{white-space:nowrap!important;line-height:1.3!important;font-size:min(24px,5.8vw)!important}
main section{min-height:0!important;border:0!important}
main section:first-of-type{padding-bottom:0!important}
main section:first-of-type>.relative.z-10{padding-bottom:12px!important}
#about>.relative.z-10{padding-top:8px!important;padding-bottom:40px!important}
#about::before,#about::after{content:"";position:absolute;left:0;right:0;height:240px;z-index:5;pointer-events:none}
#about::before{top:0;background:linear-gradient(#0a0a0a 8%,rgba(10,10,10,.75) 40%,rgba(10,10,10,0))}
#about::after{bottom:0;background:linear-gradient(rgba(10,10,10,0),rgba(10,10,10,.75) 60%,#0a0a0a 95%)}
main [class*="bg-secondary"]{background-color:#0a0a0a!important}
#results{padding-bottom:16px!important}
#contact{padding-top:16px!important}`;
    document.head.appendChild(st);
  }
  function run() { if (!document.body) return; fixText(); about(); homeOnly(); socials(); tighten(); smooth(); waLinks(); hero(); faq(); order(); }
  if (window.OA_INTRO) return;
  var busy = 0;
  new MutationObserver(function () { if (busy) return; busy = 1; setTimeout(function () { busy = 0; run(); }, 60); }).observe(document.documentElement, { childList: true, subtree: true });
  run(); setTimeout(run, 1500);
})();
/* Language toggle: Arabic default, English optional (home page only) */
(function () {
  if (/\/vsl/.test(location.pathname) || window.OA_INTRO) return;
  var EN2AR = {
    "About": "عن عمر", "Services": "الخدمات", "Contact": "تواصل معايا", "Get Started": "ابدأ دلوقتي",
    "Personal Training & Coaching": "تدريب شخصي وكوتشينج", "Transform Your": "حسّن صحتك", "Body & Mind": "وغيّر جسمك",
    "About Me": "عني", "Omar Atlam,": "عمر عتلم،", "YOUR COACH": "مدربك", "Phone": "الموبايل", "WhatsApp": "واتساب",
    "Omar Atlam": "عمر عتلم", "Instagram": "إنستجرام", "Facebook": "فيسبوك",
    "© 2026 Omar Atlam. All rights reserved.": "© 2026 عمر عتلم. جميع الحقوق محفوظة.",
    "I help you reach your fitness goals through personal training programs designed for you, with professional guidance and continuous support throughout your journey to results.": "بساعدك على تحقيق أهدافك البدنية من خلال برامج تدريب وتغذية مصممة ليك بناءً على تفاصيل يومك بالظبط، ودعم مستمر طوال رحلتك نحو النتائج.",
    "Start your journey now": "ابدأ رحلتك الآن", "View services": "عرض الخدمات", "Years of experience": "سنوات الخبرة",
    "Client Results": "بعض نتائج عملائي", "Training Services": "خدمات التدريب", "Offers": "العروض", "The First Step": "خطوة البداية",
    "Online Training + Nutrition Plan": "التدريب الأونلاين + الخطة الغذائية", "See the packages ←": "شوف الباقات ←", "Packages": "الباقات", "1 month": "شهر", "2 months": "شهرين", "3 months": "3 شهور", "Best value": "⭐ أفضل قيمة", "Book this package": "احجز الباقة", "$74 per month": "يعني 74$ في الشهر", "$66 per month": "يعني 66$ في الشهر", "All packages include online training and the nutrition plan": "كل الباقات فيها التدريب الأونلاين + الخطة الغذائية", "See full details": "شوف كل التفاصيل",
    "Book the offer on WhatsApp": "احجز العرض على الواتساب", "Follow me on social media": "تابعني على السوشيال ميديا",
    "Offer details are coming here soon. Contact me on WhatsApp to get the details.": "تفاصيل العروض هتنزل هنا قريب. تواصل معايا على الواتساب عشان تعرف تفاصيل العرض.",
    "The step you take now is the start of the result you're waiting for. Contact me and start right from day one.": "الخطوة اللي هتاخدها دلوقتي هي بداية النتيجة اللي مستنيها. تواصل معايا وابدأ صح من أول يوم.",
    "I'm Omar Atlam, a certified fitness coach with more than 6 years of experience training in the gym and online. I hold internationally recognized personal training certificates such as NASM, plus internationally recognized nutrition certificates, and I rely on clear scientific principles and plans designed for each person.": "أنا عمر عتلم، مدرب لياقة بدنية معتمد بخبرة تمتد لأكثر من 6 سنوات في التدريب داخل الجيم والتدريب الأونلاين. حاصل على شهادات تدريب شخصي عالمية معتمدة مثل NASM، بالإضافة إلى شهادات تغذية عالمية معتمدة، وبعتمد في شغلي على أسس علمية واضحة وخطط مصممة حسب احتياج كل شخص.",
    "I've worked with many clients and helped lots of people change their body, improve their health and reach their goals through practical, doable training and nutrition programs with real results.": "اشتغلت مع عدد كبير من العملاء، وساعدت ناس كتير يغيّروا شكل جسمهم، يحسّنوا صحتهم، ويوصلوا لأهدافهم من خلال برامج تدريب وتغذية عملية، قابلة للتنفيذ، ونتائجها حقيقية.",
    "My focus is always that the client commits, understands what they're doing, and follows a clear plan that gets them to their goal in the best possible way.": "تركيزي دايمًا إن العميل يلتزم، يفهم اللي بيعمله، ويمشي بخطة واضحة توصلُه لهدفه بأفضل طريقة ممكنة.",
    "A complete personal online training program. All exercises come with detailed video explanations, weights and progress are logged through an app made for each client, with continuous follow-up to keep you committed and get the best results.": "برنامج تدريب أونلاين شخصي متكامل. جميع التمارين مصورة بفيديوهات شرح تفصيلية، يتم تسجيل الأوزان ومستوى التقدم من خلال تطبيق مخصص لكل عميل، مع متابعة دورية مستمرة لضمان الالتزام وتحقيق أفضل النتائج.",
    "A nutrition plan designed for your goal and lifestyle, with a complete healthy recipes file and smart alternatives for every meal, so you stick to it easily and get the best result without deprivation.": "خطة تغذية مصممة خصيصًا حسب هدفك ونمط حياتك، مع ملف وصفات أكل صحية متكامل وبدايل ذكية لكل وجبة، علشان تلتزم بسهولة وتحقق أفضل نتيجة بدون حرمان.",
    "These are results from some clients who decided to commit and start their journey with me to improve their health and body!": "دي نتائج بعض العملاء اللي قرروا يلتزموا ويبدأوا معايا رحلتهم في تحسين صحتهم وشكل جسمهم!",
    "And it all started from a decision they made and I helped them with it": "والموضوع كله بدأ من قرار هما خدوه وأنا ساعدتهم فيه",
    "So if you want to be the next story and start changing your body and improving your health, contact me ⬇️": "فلو عايز تكون القصة اللي جاية وتبدأ تغيّر شكل جسمك وتحسّن صحتك، اتواصل معايا ⬇️",
    "Online training + nutrition plan, packages from $79": "تدريب أونلاين + خطة غذائية، الباقات من 79$", "Before you": "قبل ما", "What happens after you book?": "إيه اللي هيحصل بعد الحجز؟", "1. I create your own account with a username and password.": "1. هعملك حساب خاص بيك باسم مستخدم وكلمة سر.", "2. You fill in a form so I can get to know you.": "2. هتملى استمارة أسئلة بسيطة عشان أتعرف عليك أكتر.", "3. We set a call and go over every detail together.": "3. هنحدد مع بعض معاد مكالمة ونراجع فيها كل التفاصيل.", "4. Within 48 to 72 hours at most after the call, your training and nutrition plan is ready in your account.": "4. خلال 48 لـ 72 ساعة بحد أقصى من المكالمة، هيكون برنامج التدريب والخطة الغذائية جاهزين على حسابك.", "How does follow-up work?": "المتابعة هتكون إزاي؟", "You can reach me daily on WhatsApp so we can check the plan is working and you are sticking to it.": "تقدر تتواصل معايا يوميًا على الواتساب، عشان نتأكد من فعالية النظام والتزامك.", "Payment methods": "طرق الدفع", "Inside Egypt: InstaPay or Vodafone Cash wallet.": "من داخل مصر: إنستاباي أو محفظة فودافون كاش.", "Outside Egypt: bank transfer.": "من خارج مصر: تحويل بنكي.", "start": "تبدأ", "We also set a call every week or two, depending on your time and commitment.": "وبنحدد معاد مكالمة كل أسبوع أو أسبوعين، على حسب وقتك والتزامك بالبرنامج.", "Direct call": "للاتصال المباشر", "Contact via WhatsApp": "للتواصل عبر الواتساب"
  };
  /* Home page only (Omar's choice): the word online appears on /vsl alone */
  function clean(t) {
    return t.replace(/داخل الجيم والتدريب ال[أا]ونلاين/g, "").replace(/ +(ال)?[أا]ون ?لاين/g, "")
      .replace(/ in the gym and online/gi, "").replace(/\bonline +training\b/gi, function (m) { return m.charAt(0) === "O" ? "Training" : "training"; }).replace(/ *\bonline\b/gi, "")
      .replace(/في التدريب \./g, "في التدريب.");
  }
  EN2AR["Try for free"] = "جرّب مجانًا"; EN2AR["And try for free"] = "وجرّب مجانًا"; EN2AR["TikTok"] = "تيك توك"; EN2AR["YouTube"] = "يوتيوب";
  var EXTRA = {"I'm Omar Atlam, a certified fitness coach with more than 6 years of experience. I hold internationally recognized personal training and nutrition certificates such as NASM, and all my work is built on scientific principles and plans designed for each person's needs.": "أنا عمر عتلم، مدرب لياقة بدنية معتمد بخبرة أكتر من 6 سنوات. حاصل على شهادات تدريب وتغذية عالمية معتمدة زي NASM (National Academy of Sports Medicine) وAACME (American Association of Continuing Medical Education)، وشغلي كله قائم على أسس علمية وخطط متصممة حسب احتياج كل شخص.", "I've worked with many people and helped them change their body and improve their health with practical, doable training and nutrition programs with real results.": "اشتغلت مع ناس كتير، وساعدتهم يغيّروا شكل جسمهم ويحسّنوا صحتهم ببرامج تدريب وتغذية عملية، قابلة للتنفيذ، ونتائجها حقيقية.", "My focus is always that you commit, understand what you're doing, and follow a clear plan that gets you to your goal.": "تركيزي دايمًا إنك تلتزم، وتفهم اللي بتعمله، وتمشي بخطة واضحة توصّلك لهدفك.", "Who is Omar Atlam?": "مين عمر عتلم؟"}; Object.keys(EXTRA).forEach(function (k) { EN2AR[k] = EXTRA[k]; });
  var AR2EN = {};
  Object.keys(EN2AR).forEach(function (k) { var en = clean(k), ar = clean(EN2AR[k]); EN2AR[k] = ar; EN2AR[en] = ar; AR2EN[ar] = en; });
  var lang = "ar", EN = false; try { EN = localStorage.getItem("oa_lang") === "en"; } catch (e) {}
  function norm(t) { return t.replace(/\s+/g, " ").trim(); }
  function run() {
    if (!document.body) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (n.parentElement && n.parentElement.closest("#oaLang,script,style")) continue;
      var t = norm(n.nodeValue); if (!t) continue;
      var to = null;
      if (!EN && EN2AR.hasOwnProperty(t)) to = EN2AR[t];
      else if (lang === "en" && AR2EN.hasOwnProperty(t)) to = AR2EN[t];
      if (to === null) { var c = clean(n.nodeValue); if (c !== n.nodeValue) n.nodeValue = c; }
      if (to !== null) {
        n.nodeValue = to;
        var p = n.parentElement; if (p) { p.style.letterSpacing = lang === "ar" ? "0" : ""; p.style.textTransform = lang === "ar" ? "none" : ""; }
      }
    }
    var imgs = document.querySelectorAll('img[alt="Omar Atlam"],img[alt="Omar Atlam Logo"],img[alt="عمر عتلم"]');
    for (var i = 0; i < imgs.length; i++) imgs[i].alt = !EN && lang === "ar" ? "عمر عتلم" : "Omar Atlam";
    [].forEach.call(document.querySelectorAll('a[href*="wa.me/"]'), function (a) {
      try { var h = a.getAttribute("href"), i = h.indexOf("?text="); if (i < 0) return;
        var m = decodeURIComponent(h.slice(i + 6)), c = clean(m); if (c !== m) a.setAttribute("href", h.slice(0, i + 6) + encodeURIComponent(c)); } catch (e) {}
    });
    if (EN) return;
    if (clean(document.title) !== document.title) document.title = clean(document.title);
    document.documentElement.setAttribute("lang", lang);
      }
  function addBtn() {} /* the language button now lives in i18n.js */
  var tm; function sched() { clearTimeout(tm); tm = setTimeout(function () { addBtn(); run(); }, 120); }
  addBtn(); run(); setInterval(function () { addBtn(); run(); }, 1000);
  if (window.MutationObserver) new MutationObserver(sched).observe(document.documentElement, { childList: true, subtree: true });
})();
/* /vsl: hide the empty video box and its badge until the video is recorded */
(function () {
  if (!/\/vsl/.test(location.pathname)) return;
  function run() {
    var h1 = document.querySelector("h1"); if (!h1) return false;
    var head = h1.parentElement, root = head.parentElement;
    var el = [].filter.call(document.querySelectorAll("div,span"), function (e) { return !e.children.length && e.textContent.trim() === "الفيديو هيتحط هنا"; })[0];
    if (!el) return false;
    while (el && el.parentElement !== root) el = el.parentElement;
    if (!el) return false;
    el.style.display = "none";
    var badge = head.firstElementChild; if (badge && badge !== h1 && /الفيديو/.test(badge.textContent)) badge.style.display = "none";
    return true;
  }
  if (run()) return;
  var o = new MutationObserver(function () { if (run()) o.disconnect(); });
  o.observe(document.documentElement, { childList: true, subtree: true });
})();
/* Certificates section (both pages), after the results section */
(function () {
  var BASE = ((document.currentScript && document.currentScript.src) || "").replace(/[^\/]*$/, "") || "https://omaratlam.github.io/oa-coaching/";
  var ORDER = [1, 2, 3, 7, 8, 9, 6, 4, 5], N = ORDER.length, tries = 0; /* display order (Omar's choice): NASM, 3x AACME, mobility, syndicate, Mansoura, CFT, nutrition */
  var CSS = "#oaCert{direction:rtl;max-width:560px;margin:28px auto 8px;padding:0 4px;text-align:center}#oaCert h2{font-size:26px;font-weight:900;color:#fff;margin:0 0 14px}#oaCert h2 span{color:#facc15}" +
    "#oaCert .tr{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding:6px 7% 14px;scrollbar-width:none}#oaCert .tr::-webkit-scrollbar{display:none}" +
    "#oaCert .cc{flex:0 0 86%;scroll-snap-align:center;background:#fff;border:1px solid #262a38;border-top:3px solid #dc1010;border-radius:16px;overflow:hidden;display:flex;align-items:center;justify-content:center;aspect-ratio:4/3;box-shadow:0 0 14px rgba(220,16,16,.18),0 12px 30px rgba(0,0,0,.5)}#oaCert .cc img{display:block;width:100%;height:100%;object-fit:contain;margin:0;max-width:none;border:0;border-radius:0}" +
    "#oaCert .dots{display:flex;justify-content:center;gap:6px;flex-wrap:wrap}#oaCert .dots i{width:7px;height:7px;border-radius:9px;background:#3a3f50;transition:all .2s}#oaCert .dots i.on{width:22px;background:#dc1010}";
  function certBox() {
    var box = document.createElement("div"); box.id = "oaCert";
    var cards = "", dots = "";
    for (var i = 1; i <= N; i++) { cards += '<div class="cc"><img loading="lazy" alt="شهادة ' + i + '" src="' + BASE + 'files/cert-' + ORDER[i - 1] + '.jpg"></div>'; dots += "<i" + (i === 1 ? ' class="on"' : "") + "></i>"; }
    box.innerHTML = "<style>" + CSS + '</style><h2>شهاداتي <span>المعتمدة</span></h2><div class="tr">' + cards + '</div><div class="dots">' + dots + "</div>";
    var tr = box.querySelector(".tr"), ds = box.querySelectorAll(".dots i");
    tr.addEventListener("scroll", function () { var mid = tr.getBoundingClientRect().left + tr.clientWidth / 2, best = 0, bd = 1e9; [].forEach.call(tr.children, function (c, i) { var b = c.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - mid); if (d < bd) { bd = d; best = i; } }); [].forEach.call(ds, function (d, i) { d.className = i === best ? "on" : ""; }); }, { passive: true });
    return box;
  }
  window.OA_certBox = certBox;
  function mount() {
    if (document.getElementById("oaCert")) return true;
    var r = document.getElementById("oaRes"); if (!r) return false;
    var h = [].find.call(document.querySelectorAll("h2"), function (e) { return /نتا[يئ]ج عملا/.test(e.textContent); }); if (!h) return false;
    var sec = h.parentElement; while (sec && !sec.contains(r)) sec = sec.parentElement; if (!sec || !sec.parentElement || sec === document.body) return false;
    var box = certBox();
    sec.parentElement.insertBefore(box, sec.nextSibling); return true;
  }
  if (window.OA_INTRO) return;
  var t = setInterval(function () { tries++; if (mount() || tries > 120) clearInterval(t); }, 300);
})();
/* Carousels (results + certificates): zoom the centred card, soften its neighbours, flip two-photo results */
(function () {
  var st = document.createElement("style");
  st.textContent = "#oaRes .tr.fx,#oaCert .tr.fx{padding-top:16px;padding-bottom:24px}" +
    "#oaRes .tr.fx>*,#oaCert .tr.fx>*{transform:scale(.9);filter:blur(2.5px) brightness(.65);transition:transform .35s ease,filter .35s ease}" +
    "#oaRes .tr.fx>.on,#oaCert .tr.fx>.on{transform:scale(1.04);filter:none}";
  document.head.appendChild(st);
  function focus(tr) {
    var mid = tr.getBoundingClientRect().left + tr.clientWidth / 2, best = null, bd = 1e9;
    [].forEach.call(tr.children, function (c) { var r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = c; } });
    [].forEach.call(tr.children, function (c) { c.classList.toggle("on", c === best); });
    var im = best && best.querySelector("img[data-alt]"); if (im) new Image().src = im.getAttribute("data-alt");
  }
  var n = 0, t = setInterval(function () {
    [].forEach.call(document.querySelectorAll("#oaRes .tr,#oaCert .tr"), function (tr) {
      if (tr.classList.contains("fx") || !tr.clientWidth) return;
      tr.classList.add("fx"); focus(tr);
      tr.addEventListener("scroll", function () { focus(tr); }, { passive: true });
    });
    if (++n > 120) clearInterval(t);
  }, 300);
  document.addEventListener("click", function (e) {
    var ph = e.target.closest && e.target.closest("#oaRes .ph"); if (!ph) return;
    var im = ph.querySelector("img"), alt = im.getAttribute("data-alt"); if (!alt || im.oaBusy) return;
    e.stopPropagation(); im.oaBusy = true;
    function swap() { im.setAttribute("data-alt", im.getAttribute("src")); im.src = alt; }
    if (!im.animate) { swap(); im.oaBusy = false; return; }
    var P = "perspective(900px) rotateY(";
    var out = im.animate([{ transform: P + "0deg)" }, { transform: P + "90deg)" }], { duration: 230, easing: "ease-in", fill: "forwards" });
    out.onfinish = function () {
      swap();
      var go = function () {
        out.cancel();
        im.animate([{ transform: P + "-90deg)" }, { transform: P + "0deg)" }], { duration: 260, easing: "ease-out" }).onfinish = function () { im.oaBusy = false; };
      };
      if (im.decode) im.decode().then(go, go); else go();
    };
  }, true);
})();
/* /vsl floating button (Omar's choice): free trial on the coaching site, not WhatsApp booking */
(function () {
  if (!/\/vsl/.test(location.pathname)) return;
  var n = 0, t = setInterval(function () {
    var a = document.querySelector("#sticky a");
    if (a && a.getAttribute("href") !== "/coaching") {
      a.setAttribute("href", "/coaching"); a.removeAttribute("target"); a.textContent = "جرّب مجانًا";
    }
    if (++n > 40) clearInterval(t);
  }, 250);
})();
/* home menu (Omar's four links), with the page blurred behind the open menu */
(function () {
  if (/\/vsl/.test(location.pathname) || /coaching/.test(location.pathname)) return;
  var ITEMS = [["about", "عن كوتش عمر", "About Coach Omar"], ["results", "نتائج العملاء", "Client results"],
    ["oaCert", "الشهادات", "Certificates"], ["contact", "تجربة مجانية", "Free trial"]];
  var st = document.createElement("style");
  st.textContent = "nav a[href='#about']:not([data-oa-to]),nav a[href='#services'],nav a[href='#contact']:not([data-oa-to]){display:none!important}" +
    "nav .oaM{display:flex;gap:28px;align-items:center}nav .oaM a{color:#fff;font-weight:700;text-decoration:none}" +
    "nav .oaM a.oaTry{background:linear-gradient(90deg,#ec2d13,#ffb30f);border-radius:10px;padding:8px 16px;text-align:center}" +
    "nav .oaMob .oaM{flex-direction:column;align-items:stretch;gap:6px;direction:rtl}" +
    "nav .oaMob .oaM a{font-size:19px;padding:12px 8px;border-bottom:1px solid rgba(255,255,255,.1)}" +
    "nav .oaMob .oaM a.oaTry{border:0;margin-top:12px;padding:14px}" +
    /* soft blur only behind the menu, fading out below it */
    "nav.oaOpen{height:100vh;height:100dvh;background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-color:transparent!important;box-shadow:none!important}" +
    "#oaScrim{display:none;position:fixed;left:0;right:0;top:0;height:540px;z-index:45;pointer-events:none;background:linear-gradient(to bottom,rgba(10,10,10,.95) 0,rgba(10,10,10,.86) 64%,rgba(10,10,10,0) 100%);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);-webkit-mask-image:linear-gradient(to bottom,#000 72%,transparent);mask-image:linear-gradient(to bottom,#000 72%,transparent)}#oaScrim.on{display:block}";
  document.head.appendChild(st);
  function toggle() { return document.querySelector("nav button.md\\:hidden"); }
  function menu() {
    var m = document.createElement("div"); m.className = "oaM";
    var en = document.documentElement.lang === "en";
    ITEMS.forEach(function (it) {
      var a = document.createElement("a");
      a.href = "#" + it[0]; a.textContent = en ? it[2] : it[1];
      a.setAttribute("data-oa-to", it[0]); if (it[0] === "contact") a.className = "oaTry";
      m.appendChild(a);
    });
    return m;
  }
  function sync() {
    var nav = document.querySelector("nav"); if (!nav) return;
    var desk = nav.querySelector("div.hidden.md\\:flex");
    if (desk && !desk.querySelector(".oaM")) desk.appendChild(menu());
    var mob = nav.querySelector("div.md\\:hidden.border-t");
    if (mob && !mob.querySelector(".oaM")) { mob.classList.add("oaMob"); mob.appendChild(menu()); }
    if (nav.classList.contains("oaOpen") !== !!mob) nav.classList.toggle("oaOpen", !!mob);
    var scrim = document.getElementById("oaScrim");
    if (!scrim && document.body) { scrim = document.createElement("div"); scrim.id = "oaScrim"; document.body.appendChild(scrim); }
    if (scrim && scrim.classList.contains("on") !== !!mob) scrim.classList.toggle("on", !!mob);
  }
  new MutationObserver(sync).observe(document.documentElement, { childList: true, subtree: true });
  sync();
  /* own scroll animation: native smooth scrolling was dropped when the menu re-rendered */
  function glide(id) {
    var el = document.getElementById(id); if (!el) return;
    var from = window.pageYOffset, t0 = Date.now(), stop = false, root = document.documentElement;
    function y() { return el.getBoundingClientRect().top + window.pageYOffset - 90; }
    function quit() { stop = true; }
    window.addEventListener("touchstart", quit, { once: true, passive: true });
    window.addEventListener("wheel", quit, { once: true, passive: true });
    root.style.scrollBehavior = "auto";
    var timer = setInterval(function () {
      var p = Math.min(1, (Date.now() - t0) / 600), k = 1 - Math.pow(1 - p, 3);
      if (!stop) window.scrollTo(0, from + (y() - from) * k);
      if (p < 1 && !stop) return;
      clearInterval(timer);
      /* lazy images can shift the section after we arrive */
      setTimeout(function () { if (!stop) window.scrollTo(0, y()); root.style.scrollBehavior = ""; }, 450);
    }, 16);
  }
  document.addEventListener("click", function (e) {
    var nav = document.querySelector("nav"); if (!nav) return;
    var a = e.target.closest && e.target.closest("a[data-oa-to]");
    var open = nav.classList.contains("oaOpen");
    if (open && (e.target === nav || a) && toggle()) toggle().click();
    if (!a) return;
    var to = a.getAttribute("data-oa-to");
    e.preventDefault();
    setTimeout(function () { glide(to); }, 120);
  }, true);
})();
/* polish layer for home and /vsl: typography, buttons, floating controls (no copy changes) */
(function () {
  var vsl = /\/vsl/.test(location.pathname);
  if (/coaching/.test(location.pathname)) return;
  var css = "html{color-scheme:dark}::selection{background:#ec2d13;color:#fff}" +
    "a,button{-webkit-tap-highlight-color:transparent}a:focus-visible,button:focus-visible{outline:2px solid #ffb30f;outline-offset:3px}" +
    "h1,h2,h3{text-wrap:balance}p,li{text-wrap:pretty}" +
    "a[class*='bg-primary'],a.btn,.rc a,#oaEnd{transition:transform .15s ease,filter .2s ease}a[class*='bg-primary']:active,a.btn:active,#oaEnd:active{transform:scale(.97)}";
  if (vsl) css += "a.btn{background:linear-gradient(90deg,#e11d0f,#f2600c)!important;border-color:transparent!important;text-shadow:0 1px 2px rgba(0,0,0,.25)}" +
    "#sticky{transition:transform .3s ease,opacity .3s ease}#sticky.oaAway{transform:translateY(130%);opacity:0;pointer-events:none}";
  else css += "@media (max-width:767px){#oaLang{top:19px!important;bottom:auto!important;left:auto!important;right:72px!important;padding:5px 12px!important;font-size:12px!important;border-color:rgba(255,255,255,.22)!important;background:rgba(255,255,255,.06)!important;box-shadow:none!important}}";
  var st = document.createElement("style"); st.id = "oaPolish"; st.textContent = css; document.head.appendChild(st);
  if (!vsl) { setInterval(function () { var t = "عمر عتلم | مدرب لياقة بدنية"; if (document.documentElement.lang !== "en" && document.title !== t) document.title = t; }, 800); return; }
  /* the floating button only shows when no other button is on screen */
  function place() {
    var s = document.getElementById("sticky"); if (!s) return;
    var seen = [].some.call(document.querySelectorAll("a.btn"), function (a) {
      if (s.contains(a)) return false;
      var r = a.getBoundingClientRect(); return r.height && r.bottom > 0 && r.top < window.innerHeight;
    });
    s.classList.toggle("oaAway", seen);
  }
  window.addEventListener("scroll", place, { passive: true }); setInterval(place, 600);
})();
/* /vsl photo: same frame as the home page photo */
(function () {
  if (!/\/vsl/.test(location.pathname)) return;
  var st = document.createElement("style");
  st.textContent = ".oaFrame{position:relative;isolation:isolate;margin:16px 6px 34px}" +
    ".oaFrame .oaPh{position:relative;z-index:1;aspect-ratio:4/5;border-radius:16px;overflow:hidden;box-shadow:0 25px 50px -12px rgba(236,19,19,.2)}" +
    ".oaFrame .oaPh img{display:block;width:100%!important;height:100%!important;max-width:none!important;margin:0!important;border:0!important;border-radius:0!important;object-fit:cover}" +
    ".oaFrame .oaPh::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(10,10,10,.6),transparent 50%)}" +
    ".oaFrame>i{position:absolute;z-index:0;pointer-events:none}" +
    ".oaFrame .f1{left:24px;top:24px;width:100%;height:100%;box-sizing:border-box;border:2px solid rgba(236,19,19,.5);border-radius:16px}" +
    ".oaFrame .f2{left:-16px;top:-16px;width:96px;height:96px;box-sizing:border-box;border:2px solid #ec1313;border-radius:50%;opacity:.5}" +
    ".oaFrame .f3{left:-32px;bottom:40px;width:64px;height:64px;border-radius:50%;background:rgba(236,19,19,.2);filter:blur(24px);z-index:2}";
  document.head.appendChild(st);
  function frame() {
    var img = document.querySelector('.about img[src*="omar-hero"]');
    if (!img || img.closest(".oaFrame")) return;
    var box = document.createElement("div"); box.className = "oaFrame";
    var ph = document.createElement("div"); ph.className = "oaPh";
    img.parentNode.insertBefore(box, img); ph.appendChild(img); box.appendChild(ph);
    ["f1", "f2", "f3"].forEach(function (c) { var i = document.createElement("i"); i.className = c; box.appendChild(i); });
  }
  frame(); var n = 0, t = setInterval(function () { frame(); if (++n > 20) clearInterval(t); }, 500);
})();
/* brand finish and the extra blocks */
(function () {
  if (/coaching/.test(location.pathname)) return;
  var s = document.createElement("script"); s.src = "https://omaratlam.github.io/oa-coaching/lux.js"; s.async = true; document.head.appendChild(s);
})();
/* shared motion layer */
(function () {
  if (/coaching/.test(location.pathname)) return;
  var s = document.createElement("script"); s.src = "https://omaratlam.github.io/oa-coaching/fx.js"; s.async = true; document.head.appendChild(s);
})();
/* full English mode */
(function () {
  if (/coaching/.test(location.pathname)) return;
  var s = document.createElement("script"); s.src = "https://omaratlam.github.io/oa-coaching/i18n.js"; document.head.appendChild(s);
})();
/* home: the social links already show under "follow me", so hide the second icon row in the footer */
(function () {
  if (/\/(vsl|coaching)/.test(location.pathname)) return;
  var s = document.createElement("style");
  s.textContent = "#contact .mt-20.border-t>.flex.justify-center{display:none!important}";
  document.head.appendChild(s);
})();

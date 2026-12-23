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
    "#oaRes .rb{padding:12px 14px 16px;text-align:right;overflow-wrap:anywhere;min-width:0}#oaRes .nm{font-size:16px;font-weight:900;color:#fff;margin:0 0 1px;line-height:1.5}#oaRes .sb{color:#94a3b8;font-size:11.5px;margin:0 0 9px;line-height:1.5}" +
    "#oaRes .wt{display:flex;align-items:center;justify-content:center;gap:10px;background:#0b0d12;border:1px solid #222634;border-radius:12px;padding:8px;margin:0 0 9px;direction:ltr}#oaRes .wt div{text-align:center}#oaRes .wt b{display:block;font-size:20px;font-weight:900;color:#fff;line-height:1.1}#oaRes .wt span{font-size:10px;color:#94a3b8}#oaRes .wt .ar{color:#facc15;font-size:18px}#oaRes .wt .nw b{color:#22c55e}" +
    "#oaRes .ch{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 10px}#oaRes .ch i{font-style:normal;flex:0 0 auto;max-width:100%;white-space:nowrap;background:rgba(250,204,21,.12);color:#facc15;border:1px solid rgba(250,204,21,.3);border-radius:99px;padding:3px 9px;font-size:11px;font-weight:800}#oaRes .ch i.rd{background:rgba(220,16,16,.14);color:#ff6b6b;border-color:rgba(220,16,16,.4)}#oaRes .ch i.gn{background:rgba(34,197,94,.14);color:#4ade80;border-color:rgba(34,197,94,.45)}" +
    "#oaRes p.tx{margin:0;color:#cbd5e1;font-size:12.5px;line-height:1.8}" +
    "#oaRes .dots{display:flex;justify-content:center;gap:6px;margin-top:2px;flex-wrap:wrap}#oaRes .dots i{width:7px;height:7px;border-radius:9px;background:#3a3f50;transition:all .2s}#oaRes .dots i.on{width:22px;background:#dc1010}";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function card(x, i) {
    var chips = x.nm ? '<i class="gn">' + esc(x.ch[0]) + "</i>" : '<i class="rd">' + esc(x.ch[0]) + '</i><i class="gn">' + esc(x.ch[2] || "مع بناء كتلة عضلية") + "</i>";
    chips += "<i>" + esc(x.ch[1]) + "</i>";
    var wt = x.a && x.b ? '<div class="wt"><div><b>' + esc(x.a) + "</b><span>البداية (كجم)</span></div><div class=\"ar\">→</div><div class=\"nw\"><b>" + esc(x.b) + "</b><span>دلوقتي (كجم)</span></div></div>" : "";
    return '<div class="rc"><img loading="lazy" alt="نتيجة عميل ' + (i + 1) + '" src="' + BASE + esc(x.img) + '"><div class="rb"><h3 class="nm">' + esc(x.n) + '</h3><p class="sb">' + esc(x.sb) + "</p>" + wt + '<div class="ch">' + chips + '</div><p class="tx">' + esc(x.t) + "</p></div></div>";
  }
  function build() {
    var box = document.createElement("div"); box.id = "oaRes";
    box.innerHTML = "<style>" + CSS + '</style><div class="tr">' + DATA.map(card).join("") + '</div><div class="dots">' + DATA.map(function (_, i) { return "<i" + (i ? "" : ' class="on"') + "></i>"; }).join("") + "</div>";
    var tr = box.querySelector(".tr"), dots = box.querySelectorAll(".dots i");
    tr.addEventListener("scroll", function () {
      var mid = tr.getBoundingClientRect().left + tr.clientWidth / 2, best = 0, bd = 1e9;
      [].forEach.call(tr.children, function (c, i) { var r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
      [].forEach.call(dots, function (d, i) { d.className = i === best ? "on" : ""; });
    }, { passive: true });
    return box;
  }
  function hideOld() {
    var h = [].find.call(document.querySelectorAll("h2"), function (e) { return /نتايج عملاء/.test(e.textContent); });
    if (!h) return;
    [].forEach.call(document.querySelectorAll('img[alt^="نتيجة عميل قبل وبعد"]'), function (im) {
      var b = im; while (b.parentElement && !b.parentElement.contains(h)) b = b.parentElement;
      if (b && b !== h && b.id !== "oaRes") b.style.setProperty("display", "none", "important");
    });
    [].forEach.call(document.querySelectorAll("p"), function (p) { if (/اسحب عشان تشوف/.test(p.textContent) && !p.closest("#oaRes")) p.style.setProperty("display", "none", "important"); });
  }
  function mount() {
    if (!DATA || document.getElementById("oaRes")) return true;
    var h = [].find.call(document.querySelectorAll("h2"), function (e) { return /نتايج عملاء/.test(e.textContent); });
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
  var s = document.createElement("script"); s.src = BASE + "results-data.js?v=" + Date.now(); s.onload = function () { DATA = window.OA_RESULTS;  if (DATA && DATA.length) start(); }; document.head.appendChild(s);
})();
/* Language toggle: Arabic default, English optional (home page only) */
(function () {
  if (/\/vsl/.test(location.pathname)) return;
  var EN2AR = {
    "About": "عن عمر", "Services": "الخدمات", "Contact": "تواصل معايا", "Get Started": "ابدأ دلوقتي",
    "Personal Training & Coaching": "تدريب شخصي وكوتشينج", "Transform Your": "غيّر جسمك", "Body & Mind": "وعقلك",
    "About Me": "عني", "Omar Atlam,": "عمر عتلم،", "YOUR COACH": "مدربك", "Phone": "الموبايل", "WhatsApp": "واتساب",
    "Omar Atlam": "عمر عتلم", "Instagram": "إنستجرام", "Facebook": "فيسبوك",
    "© 2026 Omar Atlam. All rights reserved.": "© 2026 عمر عتلم. جميع الحقوق محفوظة.",
    "I help you reach your fitness goals through personal training programs designed for you, with professional guidance and continuous support throughout your journey to results.": "بساعدك على تحقيق أهدافك البدنية من خلال برامج تدريب شخصية مصممة ليك بتوجيه احترافي ودعم مستمر طوال رحلتك نحو النتائج.",
    "Start your journey now": "ابدأ رحلتك الأن", "View services": "عرض الخدمات", "Years of experience": "سنوات الخبره",
    "Client Results": "نتايج عملاء", "Training Services": "خدمات التدريب", "Offers": "العروض", "The First Step": "خطوه البدايه",
    "50% off": "خصم 50%", "Online Training + Nutrition Plan": "التدريب الاونلاين + الخطه الغذائيه", "See the offer ←": "شوف العرض ←",
    "Book the offer on WhatsApp": "احجز العرض على الواتساب", "Follow me on social media": "تابعني على السوشيال ميديا",
    "Offer details are coming here soon. Contact me on WhatsApp to get the details.": "تفاصيل العروض هتنزل هنا قريب. تواصل معايا على الواتساب عشان تعرف تفاصيل العرض.",
    "The step you take now is the start of the result you're waiting for. Contact me and start right from day one.": "الخطوة اللي هتاخدها دلوقتي هي بداية النتيجة اللي مستنيها. تواصل معايا وابدأ صح من أول يوم.",
    "I'm Omar Atlam, a certified fitness coach with more than 5 years of experience training in the gym and online. I hold internationally recognized personal training certificates such as NASM, plus internationally recognized nutrition certificates, and I rely on clear scientific principles and plans designed for each person.": "أنا عمر عتلم، مدرب لياقة بدنية معتمد بخبرة تمتد لأكثر من 5 سنوات في التدريب داخل الجيم والتدريب الأونلاين. حاصل على شهادات تدريب شخصي عالمية معتمدة مثل NASM، بالإضافة إلى شهادات تغذية عالميه معتمدة، وبعتمد في شغلي على أسس علمية واضحة وخطط مصممة حسب احتياج كل شخص.",
    "I've worked with many clients and helped lots of people change their body, improve their health and reach their goals through practical, doable training and nutrition programs with real results.": "اشتغلت مع عدد كبير من العملاء، وساعدت ناس كتير يغيّروا شكل جسمهم، يحسّنوا صحتهم، ويوصلوا لأهدافهم من خلال برامج تدريب وتغذية عملية، قابلة للتنفيذ، ونتايجها حقيقية.",
    "My focus is always that the client commits, understands what they're doing, and follows a clear plan that gets them to their goal in the best possible way.": "تركيزي دايمًا إن العميل يلتزم، يفهم اللي بيعمله، ويمشي بخطة واضحة توصلُه لهدفه بأفضل طريقة ممكنة.",
    "A complete personal online training program. All exercises come with detailed video explanations, weights and progress are logged through an app made for each client, with continuous follow-up to keep you committed and get the best results.": "برنامج تدريب اونلاين شخصي متكامل. جميع التمارين مصوره بفيديوهات شرح تفصيلية، يتم تسجيل الأوزان ومستوى التقدم من خلال تطبيق مخصص لكل عميل، مع متابعة دورية مستمرة لضمان الالتزام وتحقيق أفضل النتائج.",
    "A nutrition plan designed for your goal and lifestyle, with a complete healthy recipes file and smart alternatives for every meal, so you stick to it easily and get the best result without deprivation.": "خطة تغذية مصممة خصيصًا حسب هدفك ونمط حياتك، مع ملف وصفات أكل صحية متكامل وبدايل ذكية لكل وجبة، علشان تلتزم بسهولة وتحقق أفضل نتيجة بدون حرمان.",
    "These are results from some clients who decided to commit and start their journey with me to improve their health and body in under 12 weeks!": "دي مجرب نتايج بعض العملاء اللي قررو يلتزمو و يبدأو معايا رحلتهم في انهم يحسنو من صحتهم و شكل جسمهم في اقل من 12 أسبوع !",
    "And it all started from a decision they made and I helped them with it": "و الموضوع كله بدأ من قرار هما خدوه وانا ساعدتهم فيه",
    "So if you want to be the next story and start changing your body and improving your health, contact me ⬇️": "ف لو عايز انت القصه اللي جايه وتبدأ في تغيير شكل جسمك و تحسين صحتك اتواصل معايا ⬇️",
    "Direct call": "للاتصال المباشر", "Contact via WhatsApp": "للتواصل عبر الواتساب"
  };
  var AR2EN = {}, ENS = {}; for (var k in EN2AR) { AR2EN[EN2AR[k]] = k; }
  var lang = "ar"; try { lang = localStorage.getItem("oa_lang") || "ar"; } catch (e) {}
  function norm(t) { return t.replace(/\s+/g, " ").trim(); }
  function run() {
    if (!document.body) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (n.parentElement && n.parentElement.closest("#oaLang,script,style")) continue;
      var t = norm(n.nodeValue); if (!t) continue;
      var to = null;
      if (lang === "ar" && EN2AR.hasOwnProperty(t)) to = EN2AR[t];
      else if (lang === "en" && AR2EN.hasOwnProperty(t)) to = AR2EN[t];
      if (to !== null) {
        n.nodeValue = to;
        var p = n.parentElement; if (p) { p.style.letterSpacing = lang === "ar" ? "0" : ""; p.style.textTransform = lang === "ar" ? "none" : ""; }
      }
    }
    var imgs = document.querySelectorAll('img[alt="Omar Atlam"],img[alt="Omar Atlam Logo"],img[alt="عمر عتلم"]');
    for (var i = 0; i < imgs.length; i++) imgs[i].alt = lang === "ar" ? "عمر عتلم" : "Omar Atlam";
    document.documentElement.setAttribute("lang", lang);
    var b = document.getElementById("oaLang"); if (b) b.textContent = lang === "ar" ? "EN" : "عربي";
  }
  function addBtn() {
    if (document.getElementById("oaLang") || !document.body) return;
    var b = document.createElement("button"); b.id = "oaLang"; b.type = "button";
    b.style.cssText = "position:fixed;left:14px;bottom:18px;z-index:2147483000;background:#111;color:#fff;border:1px solid #e11;border-radius:999px;padding:8px 16px;font:700 14px Cairo,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.5);letter-spacing:0;text-transform:none";
    b.onclick = function () { lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("oa_lang", lang); } catch (e) {} run(); };
    document.body.appendChild(b); run();
  }
  var tm; function sched() { clearTimeout(tm); tm = setTimeout(function () { addBtn(); run(); }, 120); }
  addBtn(); run(); setInterval(function () { addBtn(); run(); }, 1000);
  if (window.MutationObserver) new MutationObserver(sched).observe(document.documentElement, { childList: true, subtree: true });
})();
/* /vsl: hide video block (temporary), show a short intro instead */
(function () {
  if (!/\/vsl/.test(location.pathname)) return;
  function find(sel, txt) { var a = [].filter.call(document.querySelectorAll(sel), function (e) { return (e.textContent || "").indexOf(txt) > -1; }); for (var i = 0; i < a.length; i++) { var deeper = false; for (var j = 0; j < a.length; j++) if (j !== i && a[i].contains(a[j])) deeper = true; if (!deeper) return a[i]; } return null; }
  function top(el, root) { while (el && el.parentElement !== root) el = el.parentElement; return el; }
  function run() {
    if (document.getElementById("oaIntro")) return true;
    var h1 = document.querySelector("h1"); if (!h1) return false;
    var head = h1.parentElement, root = head.parentElement;
    var vid = find("div,span", "الفيديو هيتحط هنا"); var vtop = vid && top(vid, root);
    var cta = find("a", "احجز مكانك دلوقتي"); var ctop = cta && top(cta, root);
    var p = head.querySelector("p"), badge = head.firstElementChild;
    if (!vtop || !ctop || !p || !badge) return false;
    var btn = cta.cloneNode(true);
    btn.removeAttribute("target"); btn.href = "#oaServices"; btn.textContent = "شوف الخدمة ↓";
    btn.addEventListener("click", function (e) { e.preventDefault(); var t = find("h2", "هتاخد إيه") || document.body; t.scrollIntoView({ behavior: "smooth", block: "start" }); });
    var h = h1.cloneNode(false); h.textContent = "عايز تغيّر شكل جسمك وتحسّن صحتك؟";
    var q = p.cloneNode(false); q.textContent = "أنا عمر عتلم، مدرب لياقة بدنية. هقدملك تدريب أونلاين وخطة غذائية معمولين مخصوص ليك، ومتابعة مستمرة لحد ما توصل لهدفك. شوف الخدمة بتاعتي تحت وشوف نتايج عملائي.";
    var box = document.createElement("div"); box.id = "oaIntro"; box.style.cssText = "text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px";
    box.appendChild(h); box.appendChild(q); box.appendChild(btn);
    head.style.display = "none"; vtop.style.display = "none"; ctop.style.display = "none";
    root.insertBefore(box, head); return true;
  }
  var tries = 0, t = setInterval(function () { tries++; if (run() || tries > 60) clearInterval(t); }, 250);
})();
/* Certificates section (both pages), after the results section */
(function () {
  var BASE = ((document.currentScript && document.currentScript.src) || "").replace(/[^\/]*$/, "") || "https://omaratlam.github.io/oa-coaching/";
  var N = 8, tries = 0;
  var CSS = "#oaCert{direction:rtl;max-width:560px;margin:28px auto 8px;padding:0 4px;text-align:center}#oaCert h2{font-size:26px;font-weight:900;color:#fff;margin:0 0 14px}#oaCert h2 span{color:#facc15}" +
    "#oaCert .tr{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding:6px 7% 14px;scrollbar-width:none}#oaCert .tr::-webkit-scrollbar{display:none}" +
    "#oaCert .cc{flex:0 0 86%;scroll-snap-align:center;background:#fff;border:1px solid #262a38;border-top:3px solid #dc1010;border-radius:16px;overflow:hidden;display:flex;align-items:center;justify-content:center;aspect-ratio:4/3;box-shadow:0 0 14px rgba(220,16,16,.18),0 12px 30px rgba(0,0,0,.5)}#oaCert .cc img{display:block;width:100%;height:100%;object-fit:contain;margin:0;max-width:none;border:0;border-radius:0}" +
    "#oaCert .dots{display:flex;justify-content:center;gap:6px;flex-wrap:wrap}#oaCert .dots i{width:7px;height:7px;border-radius:9px;background:#3a3f50;transition:all .2s}#oaCert .dots i.on{width:22px;background:#dc1010}";
  function mount() {
    if (document.getElementById("oaCert")) return true;
    var r = document.getElementById("oaRes"); if (!r) return false;
    var h = [].find.call(document.querySelectorAll("h2"), function (e) { return /نتايج عملاء/.test(e.textContent); }); if (!h) return false;
    var sec = h.parentElement; if (!sec || !sec.parentElement || !sec.contains(r)) return false;
    var box = document.createElement("div"); box.id = "oaCert";
    var cards = "", dots = "";
    for (var i = 1; i <= N; i++) { cards += '<div class="cc"><img loading="lazy" alt="شهادة ' + i + '" src="' + BASE + 'files/cert-' + i + '.jpg"></div>'; dots += "<i" + (i === 1 ? ' class="on"' : "") + "></i>"; }
    box.innerHTML = "<style>" + CSS + '</style><h2>شهاداتي <span>المعتمدة</span></h2><div class="tr">' + cards + '</div><div class="dots">' + dots + "</div>";
    var tr = box.querySelector(".tr"), ds = box.querySelectorAll(".dots i");
    tr.addEventListener("scroll", function () { var mid = tr.getBoundingClientRect().left + tr.clientWidth / 2, best = 0, bd = 1e9; [].forEach.call(tr.children, function (c, i) { var b = c.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - mid); if (d < bd) { bd = d; best = i; } }); [].forEach.call(ds, function (d, i) { d.className = i === best ? "on" : ""; }); }, { passive: true });
    sec.parentElement.insertBefore(box, sec.nextSibling); return true;
  }
  var t = setInterval(function () { tries++; if (mount() || tries > 120) clearInterval(t); }, 300);
})();

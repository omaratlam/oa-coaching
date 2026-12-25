/* brand finish for the three public pages: logo-coloured light, glass cards, and a few short blocks. Text here must also be in i18n.js. */
(function () {
  if (window.__oaLux || window !== window.top) return; window.__oaLux = 1;
  var path = location.pathname, coaching = /coaching/.test(path), vsl = /\/vsl/.test(path), home = !coaching && !vsl;
  var RED = "#e0140f", ORANGE = "#ff6a00", AMBER = "#ffb000";
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var glass = "border:1px solid transparent!important;background:linear-gradient(168deg,#17161a,#0e0e11 70%) padding-box,linear-gradient(155deg,rgba(224,20,15,.75),rgba(255,176,0,.3) 34%,rgba(255,255,255,.07) 62%,rgba(255,106,0,.35)) border-box!important";
  var css =
    /* light behind the photo and the logo, in the two logo colours */
    ".lx-bare{border:0!important;box-shadow:none!important;outline:0!important;background:none!important}" +
    ".lx-off,.lx-bare::before,.lx-bare::after{display:none!important}" +
    /* his photo: only the outer rim dissolves, into a soft blur of its own colours */
    ".lx-melt{border:0!important;box-shadow:none!important;border-radius:0!important;-webkit-mask-image:linear-gradient(90deg,transparent,rgba(0,0,0,.55) 6%,#000 15%,#000 85%,rgba(0,0,0,.55) 94%,transparent),linear-gradient(180deg,transparent,rgba(0,0,0,.55) 5%,#000 17%,#000 76%,rgba(0,0,0,.5) 90%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent,rgba(0,0,0,.55) 6%,#000 15%,#000 85%,rgba(0,0,0,.55) 94%,transparent),linear-gradient(180deg,transparent,rgba(0,0,0,.55) 5%,#000 17%,#000 76%,rgba(0,0,0,.5) 90%,transparent);mask-composite:intersect}" +
    ".lx-photo{overflow:visible!important}" +
    "#about::before,#about::after{content:none!important}" +
    ".lx-halo{position:absolute;z-index:-1;pointer-events:none}" +
    ".lx-logo{filter:none!important;box-shadow:none!important}.lx-top{position:relative;isolation:isolate}.lx-top::before{content:'';position:absolute;z-index:-1;left:50%;top:-20px;width:320px;height:240px;margin-left:-160px;pointer-events:none;background:radial-gradient(closest-side,rgba(255,150,0,.26),transparent)}" +
    "nav:not(.oaOpen){border-color:transparent!important;box-shadow:none!important}" +
    "@keyframes lxBreathe{from{opacity:.65;scale:.96}to{opacity:1;scale:1.05}}" +
    /* results and certificates sit on a pool of light and melt into the edges */
    "#oaRes,#oaCert{position:relative;isolation:isolate}#oaRes::before,#oaCert::before{content:'';position:absolute;z-index:-1;inset:-30px 0;pointer-events:none;background:radial-gradient(closest-side,rgba(255,106,0,.24),transparent) 50% 20%/100% 70% no-repeat,radial-gradient(closest-side,rgba(224,20,15,.2),transparent) 0 90%/75% 50% no-repeat}" +
    "#oaRes .tr,#oaCert .tr{-webkit-mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent);mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)}" +
    "#oaRes .rc{" + glass + "}" +
    "#oaFaq>div,#contact a.lx-card,.lx-glass,.ln-card,.fl-row,.vd-card,.fl-card{" + glass + "}" +
    /* new blocks */
    ".lx{box-sizing:border-box;max-width:520px;margin:30px auto 6px;text-align:center}.lx *{box-sizing:border-box}" +
    ".lx-stats{display:grid;grid-template-columns:1fr 1fr;gap:9px}" +
    ".lx-stat{border-radius:18px;padding:16px 6px 13px;" + glass + "}.lx-stat b{display:block;font-size:34px;line-height:1.15;font-weight:900;font-variant-numeric:tabular-nums;direction:ltr;background:linear-gradient(100deg," + RED + "," + ORANGE + " 50%," + AMBER + ");-webkit-background-clip:text;background-clip:text;color:transparent}.lx-stat span{display:block;margin-top:3px;font-size:12.5px;line-height:1.5;font-weight:700;color:#d9d5d0}" +
    ".lx-h{font-size:27px;font-weight:900;color:#fff;margin:0 0 20px;line-height:1.5}" +
    ".lx-way{padding:0 18px;margin-top:56px;margin-bottom:40px}" +
    ".lx-steps{position:relative;list-style:none;margin:0;padding:0;text-align:start}" +
    ".lx-steps::before{content:'';position:absolute;top:24px;bottom:24px;inset-inline-start:23px;width:2px;background:linear-gradient(" + RED + "," + AMBER + " 68%,transparent 92%);transform-origin:top;scale:1 0;transition:scale 1.6s cubic-bezier(.16,1,.3,1) .2s}.lx-steps.on::before{scale:1 1}" +
    ".lx-step{position:relative;display:grid;grid-template-columns:48px 1fr;gap:14px;align-items:start;margin-bottom:14px}" +
    ".lx-step i{position:relative;z-index:1;display:grid;place-items:center;width:48px;height:48px;border-radius:50%;font-style:normal;font-size:19px;font-weight:900;color:#fff;background:linear-gradient(140deg," + RED + "," + ORANGE + ");box-shadow:0 0 0 5px #0a0a0b,0 0 22px rgba(255,106,0,.55)}" +
    ".lx-step div{border-radius:18px;padding:13px 15px;" + glass + "}.lx-step h4{margin:0 0 4px;font-size:16.5px;font-weight:900;color:#fff;line-height:1.6}.lx-step p{margin:0;font-size:13.5px;line-height:1.9;color:#bdb8b2}" +
    ".lx-in{margin:26px auto 14px;border-radius:22px;padding:20px 16px 16px;" + glass + "}.lx-in h3{margin:0 0 4px;font-size:19px;font-weight:900;color:#fff}.lx-in>p{margin:0 0 14px;font-size:13.5px;line-height:1.8;color:#bdb8b2}" +
    ".lx-in ul{list-style:none;margin:0 0 14px;padding:0;text-align:start}.lx-in li{display:flex;gap:12px;align-items:center;padding:11px 0;border-top:1px solid rgba(255,255,255,.07);font-size:14px;font-weight:800;color:#efebe6}.lx-in li span{font-size:21px}.lx-in li em{margin-inline-start:auto;font-style:normal;opacity:.55}" +
    ".lx-in button{width:100%;border:0;border-radius:14px;padding:14px;font-family:inherit;font-size:15px;font-weight:900;color:#fff;cursor:pointer;background:linear-gradient(100deg," + RED + "," + ORANGE + " 60%," + AMBER + ")}" +
    (coaching ? ".ln-hero{position:relative;isolation:isolate}.ln-hero::before{content:'';position:absolute;z-index:-1;left:50%;top:-30px;width:320px;height:240px;margin-left:-160px;pointer-events:none;background:radial-gradient(closest-side,rgba(224,20,15,.4),transparent) 0 0/78% 90% no-repeat,radial-gradient(closest-side,rgba(255,176,0,.28),transparent) 100% 100%/78% 90% no-repeat;animation:lxBreathe 7s ease-in-out infinite alternate}" : "") +
    (calm ? ".ln-hero::before{animation:none!important}.lx-steps::before{scale:1 1}" : "");

  function el(tag, cls, html) { var e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; }

  function stats() {
    return el("div", "lx lx-stats", [["6", "+", "سنوات خبرة"], ["8", "", "شهادات معتمدة"]].map(function (s) {
      return '<div class="lx-stat"><b data-n="' + s[0] + '" data-s="' + s[1] + '">' + s[0] + s[1] + "</b><span>" + s[2] + "</span></div>";
    }).join(""));
  }
  function way() {
    var steps = [["نتعرف على بعض", "تكلمني على الواتس، أعرف هدفك ويومك ماشي إزاي."], ["خطتك على مقاسك", "برنامج تدريب وتغذية متفصل على ظروفك إنت، مش نسخة من حد تاني."], ["معاك خطوة بخطوة", "متابعة مستمرة، ورقمي معاك لحد ما توصل لهدفك."]];
    return el("section", "lx lx-way", '<h2 class="lx-h">الطريق معايا ٣ خطوات</h2><ol class="lx-steps">' + steps.map(function (s, i) {
      return '<li class="lx-step"><i>' + (i + 1) + "</i><div><h4>" + s[0] + "</h4><p>" + s[1] + "</p></div></li>";
    }).join("") + "</ol>");
  }
  function inside() {
    var box = el("div", "lx lx-in", "<h3>جوه حسابك مستنيك إيه؟</h3><p>كل حاجة تخص رحلتك في مكان واحد على موبايلك.</p><ul>" +
      [["🏋️", "برنامج تمرينك بالفيديوهات"], ["🥗", "نظامك الغذائي وبدايله"], ["📈", "متابعة تقدمك أول بأول"]].map(function (r) { return "<li><span>" + r[0] + "</span><b>" + r[1] + "</b><em>🔒</em></li>"; }).join("") +
      '</ul><button type="button">سجّل دخولك</button>');
    box.querySelector("button").onclick = function () { var l = document.getElementById("lnLogin"); if (l) l.click(); };
    return box;
  }

  var seen = window.IntersectionObserver ? new IntersectionObserver(function (list) {
    list.forEach(function (x) {
      if (!x.isIntersecting) return; seen.unobserve(x.target);
      if (x.target.classList.contains("lx-steps")) { x.target.classList.add("on"); return; }
      if (calm) return;
      [].forEach.call(x.target.querySelectorAll("b[data-n]"), function (b) {
        var n = +b.getAttribute("data-n"), s = b.getAttribute("data-s"), t0 = null;
        requestAnimationFrame(function step(t) {
          if (t0 === null) t0 = t; var p = Math.min(1, (t - t0) / 1500);
          b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + s;
          if (p < 1) requestAnimationFrame(step);
        });
      });
    });
  }, { threshold: 0.4 }) : null;
  function watch(e) { if (seen) seen.observe(e); else e.classList.add("on"); }

  function halo(box, img) {
    if (box.__halo) return;
    var h = box.__halo = el("div", "lx-halo", ""), up = box.parentElement;
    if (getComputedStyle(up).position === "static") up.style.position = "relative";
    up.style.isolation = "isolate";
    box.style.setProperty("margin-bottom", "58px", "important");
    up.insertBefore(h, box);
    /* the photo's own backdrop carries on to the screen edges: yellow, then orange and the shirt's red */
    function fit() {
      var vw = document.documentElement.clientWidth, H = box.offsetHeight, w = Math.min(vw, Math.round(box.offsetWidth * 1.9));
      var left = 0, n = box; while (n) { left += n.offsetLeft; n = n.offsetParent; }
      var x = w < vw ? (w - box.offsetWidth) / 2 : left;
      h.style.left = (box.offsetLeft - x) + "px"; h.style.top = (box.offsetTop - 30) + "px";
      h.style.width = w + "px"; h.style.height = (H + 130) + "px";
      var Y = "rgba(253,176,0,", at = function (n) { return Math.round(n) + "px"; };
      h.style.background = "linear-gradient(180deg,rgba(190,40,8,0) 0,rgba(196,48,6,.4) 20px,rgba(232,92,0,.82) 40px,#fa9200 60px," + Y + "1) 92px," + Y + "1) " + at(H * .72) +
        ",#fc9a00 " + at(H * .86) + ",#f67205 " + at(H * .96) + ",rgba(234,70,8,.85) " + at(H + 40) + ",rgba(214,34,14,.55) " + at(H + 68) + ",rgba(190,20,14,.22) " + at(H + 100) + ",rgba(180,16,14,0) 100%)";
      var side = w < vw ? "linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent)" : "none";
      h.style.webkitMaskImage = side; h.style.maskImage = side;
    }
    img.addEventListener("load", fit); addEventListener("resize", fit);
    if (window.ResizeObserver) { var ro = new ResizeObserver(fit); ro.observe(box); ro.observe(up); }
    fit();
  }

  function mount() {
    if (coaching) {
      var wrap = document.querySelector("#p-home .ln-wrap");
      if (wrap && !wrap.querySelector(".lx-in")) wrap.appendChild(inside());
      return;
    }
    [].forEach.call(document.querySelectorAll("#contact a h3"), function (h) { h.closest("a").classList.add("lx-card"); });
    /* home photo: drop its frame and decorations so it melts into the page */
    var pic = home && document.querySelector("#about img");
    if (pic) {
      pic.classList.add("lx-melt");
      var n = pic;
      while (n.parentElement && n.parentElement.id !== "about" && !n.parentElement.textContent.trim() && n.parentElement.querySelectorAll("img").length === 1) {
        [].forEach.call(n.parentElement.children, function (c) { if (c !== n) c.classList.add("lx-off"); });
        n = n.parentElement; n.classList.add("lx-bare");
      }
      n.classList.add("lx-photo"); halo(n, pic);
    }
    var hero = vsl && document.querySelector('img[src*="omar-hero"]');
    if (hero) { hero.classList.add("lx-melt"); halo(hero, hero); }
    var h1 = home && document.querySelector("h1"), logo = h1 && h1.parentElement.querySelector("img");
    if (logo) { logo.classList.add("lx-logo"); h1.parentElement.classList.add("lx-top"); }
    /* stats close the "about" text */
    var h2 = document.querySelector("#about h2,.about h2"), box = h2 && h2.parentElement;
    /* on /vsl the heading sits outside .about: take the first block around the photo that holds it */
    if (!box && vsl) { box = document.querySelector('img[src*="omar-hero"]'); while (box && !box.querySelector("h2")) box = box.parentElement; }
    if (box && !document.querySelector(".lx-stats")) { var s = stats(); box.appendChild(s); watch(s); }
    var contact = home && document.getElementById("contact");
    if (contact && !document.querySelector(".lx-way")) { var w = way(); contact.parentNode.insertBefore(w, contact); watch(w.querySelector("ol")); }
    if (vsl) [].forEach.call(document.querySelectorAll("h3"), function (h) { var p = h.parentElement; if (p.querySelector("ul") && !p.closest("#oaRes")) p.classList.add("lx-glass"); });
  }

  function start() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    mount();
    var queued = 0;
    new MutationObserver(function () { if (queued) return; queued = 1; setTimeout(function () { queued = 0; mount(); }, 120); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();

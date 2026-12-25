/* motion and finish layer for the three public pages. Decorative only: every element is fully visible without it. */
(function () {
  if (window.__oaFx || window !== window.top) return; window.__oaFx = 1;
  if ((window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) || !window.IntersectionObserver || !Element.prototype.animate) return;

  var BTN = "a.btn,.ln-go,.ln-login,.oa-btn,nav a.oaTry";
  var SOC = '[href*="instagram.com"],[href*="facebook.com"],[href*="tiktok.com"],[href*="youtube.com/@"]';
  var SKIP = "nav:not(.ln-nav),.oaM,.ln-modal,#oaEnd,#oaRes .rc,#oaCert .cc,iframe";
  var OUT = "cubic-bezier(.16,1,.3,1)", POP = "cubic-bezier(.34,1.56,.64,1)";
  var rtl = function () { return document.documentElement.dir !== "ltr"; };

  /* each kind of thing arrives its own way; first match wins */
  var KINDS = [
    { k: "head", s: "h1,h2,.ln-h", d: 900, e: OUT, f: function () { return [{ clipPath: rtl() ? "inset(-20% 0 -20% 100%)" : "inset(-20% 100% -20% 0)", translate: "0 14px", opacity: .2 }, { clipPath: "inset(-20% 0 -20% 0)", translate: "0 0", opacity: 1 }]; } },
    { k: "photo", s: ".oaFrame,.ln-hero img", d: 1100, e: OUT, f: function () { return [{ clipPath: "inset(18% 10% 18% 10% round 28px)", scale: "1.08", opacity: 0 }, { clipPath: "inset(-8% -8% -8% -8% round 0px)", scale: "1", opacity: 1 }]; } },
    { k: "icon", s: SOC.split(",").map(function (x) { return "a" + x; }).join(",") + ",.ln-tab,.ln-nav button,.fl-ic", d: 650, e: POP, f: function () { return [{ scale: ".3", translate: "0 18px", opacity: 0 }, { scale: "1", translate: "0 0", opacity: 1 }]; } },
    { k: "card", s: ".plan,.offer,.cta-box,#oaFaq>div,.ln-card,.ln-cover,.lx-stat,.lx-step,.lx-in,.fl-card,.fl-row,.vd-card,.ln-ex,.ln-fd,.ln-story,a[href^='tel:'],#contact a[href*='wa.me'],h3~div[dir=ltr]", d: 800, e: OUT, f: function () { return [{ translate: "0 44px", scale: ".94", opacity: 0 }, { translate: "0 0", scale: "1", opacity: 1 }]; } },
    { k: "side", s: "#oaRes,#oaCert .tr", d: 1000, e: OUT, f: function () { return [{ translate: (rtl() ? "-70px" : "70px") + " 0", opacity: 0 }, { translate: "0 0", opacity: 1 }]; } },
    { k: "text", s: "p,li,label,.ln-l", d: 800, e: OUT, f: function () { return [{ translate: "0 22px", filter: "blur(7px)", opacity: 0 }, { translate: "0 0", filter: "blur(0px)", opacity: 1 }]; } }
  ];

  var st = document.createElement("style");
  st.textContent =
    "#oaGlow{position:fixed;inset:-20%;pointer-events:none;z-index:2147481000;background:radial-gradient(38% 26% at 18% 22%,rgba(236,45,19,.07),transparent 70%),radial-gradient(40% 28% at 84% 74%,rgba(255,168,10,.055),transparent 70%);animation:oaDrift 14s ease-in-out infinite alternate}" +
    "@keyframes oaDrift{from{transform:translate3d(-4%,-3%,0)}to{transform:translate3d(5%,4%,0)}}" +
    "#oaBar{position:fixed;top:0;left:0;height:2px;width:100%;transform-origin:left;transform:scaleX(0);background:linear-gradient(90deg,#ec2d13,#ffb30f);box-shadow:0 0 8px rgba(255,140,10,.6);z-index:2147482000;pointer-events:none}" +
    "html{scroll-behavior:smooth}::selection{background:#e8330f;color:#fff}h1,h2,h3{text-wrap:balance}:focus-visible{outline:2px solid #ffb30f;outline-offset:3px}" +
    /* a short brand line that draws itself under each section title */
    ".oaRule::after{content:'';display:block;width:64px;height:3px;border-radius:9px;margin:10px auto 0;background:linear-gradient(90deg,#ec2d13,#ffb30f);box-shadow:0 0 12px rgba(255,130,10,.55);scale:0 1;transition:scale .8s " + OUT + " .35s}.oaRule.oaDrawn::after{scale:1 1}" +
    BTN.split(",").map(function (s) { return s + "{background-clip:padding-box;animation:oaPulse 3s ease-in-out infinite}"; }).join("") +
    "@keyframes oaPulse{0%,100%{box-shadow:0 6px 18px rgba(236,45,19,.22)}50%{box-shadow:0 6px 28px rgba(255,130,10,.48)}}" +
    ".oaShine{position:absolute;top:0;bottom:0;width:38%;left:-60%;pointer-events:none;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);animation:oaSweep 4.5s ease-in-out infinite}" +
    "@keyframes oaSweep{0%,60%{left:-60%}90%,100%{left:130%}}" +
    ".oaLit{box-shadow:0 0 0 1px rgba(255,150,20,.55),0 0 26px rgba(255,120,10,.28)!important}.oaPress{scale:.975}" +
    ".oaTap{position:fixed;width:90px;height:90px;margin:-45px 0 0 -45px;border-radius:50%;pointer-events:none;z-index:2147483000;background:radial-gradient(circle,rgba(255,190,70,.45),rgba(236,45,19,.18) 45%,transparent 70%)}";

  function start() {
    document.head.appendChild(st);
    var glow = document.createElement("div"); glow.id = "oaGlow";
    var bar = document.createElement("div"); bar.id = "oaBar";
    document.body.appendChild(glow); document.body.appendChild(bar);

    /* everything fades in when it enters the screen and fades back out when it leaves, in both scroll directions */
    var waiting = new WeakSet(), done = new WeakSet(), items = [], queuedCheck = 0;
    function pinned(el) { for (var e = el; e && e !== document.body; e = e.parentElement) { var p = getComputedStyle(e).position; if (p === "fixed" || p === "sticky") return true; } return false; }
    function scroller(el) { return el.closest(".ln-body") || document.scrollingElement || document.documentElement; }
    function show(it, delay) {
      var el = it.el, was = it.a; it.on = true;
      var a = el.animate(it.K.f(), { duration: it.K.d, delay: delay, easing: it.K.e, fill: "backwards" });
      if (was) was.cancel(); it.a = a; a.onfinish = function () { a.cancel(); };
      if (el.classList.contains("oaRule")) el.classList.add("oaDrawn");
    }
    function hide(it) {
      var was = it.a; it.on = false;
      it.a = it.el.animate(it.K.f().reverse(), { duration: 550, easing: "ease", fill: "forwards" });
      if (was) was.cancel();
      it.el.classList.remove("oaDrawn");
    }
    function check() {
      queuedCheck = 0;
      var H = window.innerHeight, lo = H * .9, hi = H * .08, coming = [], going = [];
      items = items.filter(function (it) { return it.el.isConnected || it.on === false; });
      items.forEach(function (it) {
        var el = it.el; if (!el.isConnected || !el.offsetWidth || !el.offsetHeight) return;
        var r = el.getBoundingClientRect(), sc = scroller(el), atTop = sc.scrollTop < 4, atEnd = sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4;
        if (it.on === true) {
          if (!it.once && ((r.top > lo && !atEnd) || (r.bottom < hi && !atTop))) going.push(it);
        } else if ((r.top < (atEnd ? H : lo)) && (r.bottom > (atTop ? 0 : hi + 60))) coming.push({ it: it, r: r });
        else if (it.on === null) { it.on = false; it.a = el.animate(it.K.f(), { duration: it.K.d, fill: "both" }); it.a.pause(); it.a.currentTime = 0; }
      });
      going.forEach(hide);
      coming.sort(function (a, b) { return a.r.top - b.r.top || (rtl() ? -1 : 1) * (a.r.left - b.r.left); })
        .forEach(function (x, i) { show(x.it, Math.min(i * 70, 490)); });
    }
    function later() { if (!queuedCheck) queuedCheck = requestAnimationFrame(check); }
    document.addEventListener("scroll", later, { capture: true, passive: true });
    window.addEventListener("resize", later);
    setInterval(later, 400);
    function prep(el, K) {
      if (done.has(el)) return; if (el.closest(SKIP)) return;
      if (!el.offsetWidth || !el.offsetHeight) return;
      done.add(el);
      /* one movement per block: nothing inside an arriving card moves on its own, except list lines */
      if (K.k === "text" && el.tagName !== "LI" && el.parentElement.closest(".lx-stat,.lx-step,.lx-in,.ln-card,.ln-cover,.fl-card,.fl-row,.vd-card,.ln-ex,.ln-fd,.ln-story,#contact a,a[href^='tel:']")) return;
      if (K.k === "head" && el.tagName === "H2" && !el.closest("a,.ln-card") && getComputedStyle(el).textAlign === "center") el.classList.add("oaRule");
      /* fixed bars and form labels arrive once and stay */
      items.push({ el: el, K: K, on: null, a: null, once: el.tagName === "LABEL" || !!el.closest(".ln-nav,.ln-top") || pinned(el) });
      waiting.add(el); later();
    }
    var late = performance.now() > 5000; /* slow connection: never re-hide what is already being read */
    var first = true;
    function scan() {
      KINDS.forEach(function (K) {
        [].forEach.call(document.querySelectorAll(K.s), function (el) {
          if (first && late && el.getBoundingClientRect().top < window.innerHeight) { done.add(el); return; }
          prep(el, K);
        });
      });
      /* prices and contact blocks are cards too: the box around each small title */
      [].forEach.call(document.querySelectorAll("h3"), function (h) {
        var p = h.parentElement; if (!p || p.closest("#oaRes") || p.offsetHeight > window.innerHeight) return;
        if (first && late) return;
        prep(p, KINDS[3]);
      });
      [].forEach.call(document.querySelectorAll(BTN), function (b) {
        if (b.querySelector(".oaShine") || !b.offsetWidth) return;
        if (getComputedStyle(b).position === "static") b.style.position = "relative";
        b.style.overflow = "hidden";
        var s = document.createElement("span"); s.className = "oaShine"; s.setAttribute("aria-hidden", "true"); b.appendChild(s);
      });
      [].forEach.call(document.querySelectorAll("#oaRes .wt .nw b,.ln-story .wt .nw b"), function (b) { if (!b.__c) { b.__c = 1; count.observe(b); } });
      first = false;
    }

    /* the signature moment: a client's weight counts from where they started to where they are now */
    var count = new IntersectionObserver(function (list) {
      list.forEach(function (x) {
        if (!x.isIntersecting) return; var b = x.target; count.unobserve(b);
        var end = parseFloat(b.textContent), wt = b.closest(".wt"), sb = wt && wt.querySelector("b"), from = sb && parseFloat(sb.textContent);
        if (!isFinite(end) || !isFinite(from) || from === end) return;
        var txt = b.textContent, t0 = null, D = 1600;
        b.textContent = String(from);
        setTimeout(function () {
          requestAnimationFrame(function step(t) {
            if (t0 === null) t0 = t; var p = Math.min(1, (t - t0) / D), q = 1 - Math.pow(1 - p, 3);
            b.textContent = p < 1 ? String(Math.round(from + (end - from) * q)) : txt;
            if (p < 1) requestAnimationFrame(step);
            else b.animate([{ scale: "1" }, { scale: "1.35" }, { scale: "1" }], { duration: 450, easing: "ease-out" });
          });
        }, 350);
      });
    }, { threshold: 1 });

    scan();
    var queued = 0;
    new MutationObserver(function () { if (queued) return; queued = 1; setTimeout(function () { queued = 0; scan(); }, 60); })
      .observe(document.body, { childList: true, subtree: true });

    /* coaching app: each tab arrives again when it is opened */
    document.addEventListener("click", function (e) {
      if (!(e.target.closest && e.target.closest(".ln-tab,.ln-nav button"))) return;
      setTimeout(function () {
        var n = 0;
        [].forEach.call(document.querySelectorAll(".ln-card,.ln-cover,.ln-h,.fl-card,.fl-row,.vd-card,.ln-ex,.ln-fd,.ln-ov"), function (el) {
          var r = el.getBoundingClientRect(); if (!r.height || r.top > window.innerHeight || r.bottom < 0 || !done.has(el)) return;
          el.animate([{ translate: "0 32px", scale: ".96", opacity: 0 }, { translate: "0 0", scale: "1", opacity: 1 }], { duration: 600, delay: Math.min(n++ * 70, 500), easing: OUT, fill: "backwards" });
        });
      }, 30);
    }, true);

    /* progress line and a slow drift of the main photo; the coaching page scrolls inside .ln-body */
    var tick = 0;
    document.addEventListener("scroll", function (e) {
      var el = e.target === document ? document.documentElement : e.target;
      if (el !== document.documentElement && !(el.classList && el.classList.contains("ln-body"))) return;
      if (tick) return; tick = 1;
      requestAnimationFrame(function () {
        tick = 0;
        var max = el.scrollHeight - el.clientHeight;
        bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, el.scrollTop / max) : 0) + ")";
        var im = document.querySelector(".oaFrame .oaPh img");
        if (im) { var r = im.parentElement.getBoundingClientRect(), c = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight; im.style.translate = "0 " + (Math.max(-1, Math.min(1, c)) * 14).toFixed(1) + "px"; im.style.scale = "1.08"; }
      });
    }, true);

    /* every touch answers: a soft glow under the finger, the card or button presses and lights up */
    var x0, y0, held, PRESS = BTN + ",.plan,.offer,.cta-box,.fl-card,.fl-row,.vd-card,.ln-story,#contact a,#oaRes .rc,#oaCert .cc";
    function release() { if (held) { held.classList.remove("oaPress"); var h = held; setTimeout(function () { h.classList.remove("oaLit"); }, 450); held = null; } }
    document.addEventListener("pointerdown", function (e) {
      x0 = e.clientX; y0 = e.clientY;
      held = e.target.closest && e.target.closest(PRESS);
      if (held) held.classList.add("oaLit", "oaPress");
    }, { passive: true });
    document.addEventListener("pointerup", function (e) {
      release();
      if (Math.abs(e.clientX - x0) > 10 || Math.abs(e.clientY - y0) > 10) return;
      var d = document.createElement("div"); d.className = "oaTap"; d.style.left = e.clientX + "px"; d.style.top = e.clientY + "px";
      document.body.appendChild(d);
      d.animate([{ transform: "scale(.2)", opacity: 1 }, { transform: "scale(1.5)", opacity: 0 }], { duration: 550, easing: "ease-out" });
      setTimeout(function () { d.remove(); }, 560);
    }, { passive: true });
    document.addEventListener("pointercancel", release, { passive: true });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();

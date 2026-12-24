/* light motion and glow layer for the three public pages. Purely decorative: the page works without it. */
(function () {
  if (window.__oaFx || window !== window.top) return; window.__oaFx = 1;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var BTN = "a.btn,.ln-go,.ln-login,.oa-btn,nav a.oaTry";
  var CARD = ".plan,.offer,.cta-box,.about>div:last-child,.fl-card,.fl-row,.vd-card,.ln-story,#contact a";
  var UP = "h2,.plan,.offer,.cta-box,.oaFrame,.about p,#about p,#about img,.fl-card,.fl-row,.vd-card,#contact p,#contact h3,.ln-story";
  var st = document.createElement("style");
  st.textContent =
    "#oaGlow{position:fixed;inset:-20%;pointer-events:none;z-index:2147481000;background:radial-gradient(38% 26% at 18% 22%,rgba(236,45,19,.07),transparent 70%),radial-gradient(40% 28% at 84% 74%,rgba(255,168,10,.06),transparent 70%);animation:oaDrift 14s ease-in-out infinite alternate}" +
    "@keyframes oaDrift{from{transform:translate3d(-4%,-3%,0)}to{transform:translate3d(5%,4%,0)}}" +
    "#oaBar{position:fixed;top:0;left:0;height:2px;width:100%;transform-origin:left;transform:scaleX(0);background:linear-gradient(90deg,#ec2d13,#ffb30f);box-shadow:0 0 8px rgba(255,140,10,.6);z-index:2147482000;pointer-events:none}" +
    ".oaUp{opacity:0;translate:0 22px}.oaIn{opacity:1;translate:0 0;transition:opacity .7s ease,translate .7s cubic-bezier(.2,.7,.2,1)}" +
    BTN.split(",").map(function (s) { return s + "{background-clip:padding-box;animation:oaPulse 3s ease-in-out infinite}"; }).join("") +
    "@keyframes oaPulse{0%,100%{box-shadow:0 6px 18px rgba(236,45,19,.22)}50%{box-shadow:0 6px 28px rgba(255,130,10,.48)}}" +
    ".oaShine{position:absolute;top:0;bottom:0;width:38%;left:-60%;pointer-events:none;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);animation:oaSweep 4.5s ease-in-out infinite}" +
    "@keyframes oaSweep{0%,60%{left:-60%}90%,100%{left:130%}}" +
    CARD.split(",").map(function (s) { return s + "{transition:box-shadow .35s ease,border-color .35s ease,scale .15s ease,opacity .7s ease,translate .7s ease}"; }).join("") +
    ".oaLit{box-shadow:0 0 0 1px rgba(255,150,20,.55),0 0 26px rgba(255,120,10,.28)!important}.oaPress{scale:.975}" +
    ".oaTap{position:fixed;width:90px;height:90px;margin:-45px 0 0 -45px;border-radius:50%;pointer-events:none;z-index:2147483000;background:radial-gradient(circle,rgba(255,190,70,.45),rgba(236,45,19,.18) 45%,transparent 70%)}";
  function start() {
    document.head.appendChild(st);
    var glow = document.createElement("div"); glow.id = "oaGlow";
    var bar = document.createElement("div"); bar.id = "oaBar";
    document.body.appendChild(glow); document.body.appendChild(bar);
    /* progress line: the coaching page scrolls inside .ln-body, the others scroll the window */
    document.addEventListener("scroll", function (e) {
      var el = e.target === document ? document.documentElement : e.target;
      if (el !== document.documentElement && !(el.classList && el.classList.contains("ln-body"))) return;
      var max = el.scrollHeight - el.clientHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, el.scrollTop / max) : 0) + ")";
    }, true);
    var io = window.IntersectionObserver && new IntersectionObserver(function (list) {
      list.forEach(function (x) {
        if (!x.isIntersecting) return; io.unobserve(x.target);
        var el = x.target; el.classList.add("oaIn");
        setTimeout(function () { el.classList.remove("oaUp", "oaIn"); }, 800);
      });
    }, { threshold: 0.08 });
    var done = new WeakSet();
    function scan() {
      if (io) [].forEach.call(document.querySelectorAll(UP), function (el) {
        if (done.has(el)) return;
        var r = el.getBoundingClientRect(); if (!r.height) return;
        done.add(el);
        if (r.top < window.innerHeight * 0.92 || el.closest("#oaRes,#oaCert .tr,nav")) return;
        el.classList.add("oaUp"); io.observe(el);
      });
      [].forEach.call(document.querySelectorAll(BTN), function (b) {
        if (b.querySelector(".oaShine") || !b.offsetWidth) return;
        var cs = getComputedStyle(b);
        if (cs.position === "static") b.style.position = "relative";
        b.style.overflow = "hidden";
        var s = document.createElement("span"); s.className = "oaShine"; s.setAttribute("aria-hidden", "true"); b.appendChild(s);
      });
    }
    scan(); setInterval(scan, 1200);
    /* every touch answers: a soft glow under the finger, the card or button presses and lights up */
    var x0, y0, held;
    function release() { if (held) { held.classList.remove("oaPress"); var h = held; setTimeout(function () { h.classList.remove("oaLit"); }, 450); held = null; } }
    document.addEventListener("pointerdown", function (e) {
      x0 = e.clientX; y0 = e.clientY;
      held = e.target.closest && e.target.closest(CARD + "," + BTN + ",.rc,.cc,#oaEnd");
      if (held) held.classList.add("oaLit", "oaPress");
    }, { passive: true });
    document.addEventListener("pointerup", function (e) {
      release();
      if (Math.abs(e.clientX - x0) > 10 || Math.abs(e.clientY - y0) > 10) return;
      var d = document.createElement("div"); d.className = "oaTap"; d.style.left = e.clientX + "px"; d.style.top = e.clientY + "px";
      document.body.appendChild(d);
      if (d.animate) d.animate([{ transform: "scale(.2)", opacity: 1 }, { transform: "scale(1.5)", opacity: 0 }], { duration: 550, easing: "ease-out" });
      setTimeout(function () { d.remove(); }, 560);
    }, { passive: true });
    document.addEventListener("pointercancel", release, { passive: true });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();

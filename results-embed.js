/* Injected into omaratlam.com and /vsl by the omar-landing plugin: replaces the old results carousel with story cards */
(function () {
  try{document.documentElement.setAttribute("data-oa","1");document.title="[1] "+document.title;var b=document.createElement("div");b.id="oaDbg";b.style.cssText="position:fixed;top:0;left:0;z-index:99999;background:#0a0;color:#fff;font:12px monospace;padding:2px 6px";b.textContent="OA-JS-1";document.body.appendChild(b);}catch(e){}
  var BASE = ((document.currentScript && document.currentScript.src) || "").replace(/[^\/]*$/, "") || "https://omaratlam.github.io/oa-coaching/";
  var DATA = null, tries = 0, obs = null;
  var CSS = "#oaRes{direction:rtl;max-width:560px;margin:8px auto 4px;font-family:inherit}" +
    "#oaRes .tr{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding:6px 7% 14px;scrollbar-width:none}#oaRes .tr::-webkit-scrollbar{display:none}" +
    "#oaRes .rc{flex:0 0 86%;scroll-snap-align:center;display:flex;flex-direction:column;background:linear-gradient(160deg,#171a24,#0e1017);border:1px solid #262a38;border-top:3px solid #dc1010;border-radius:20px;overflow:hidden;box-shadow:0 0 14px rgba(220,16,16,.18),0 12px 30px rgba(0,0,0,.5);color:#fff}" +
    "#oaRes .rc img{display:block;width:100%;aspect-ratio:1/1;object-fit:contain;background:#fff;border:0;border-radius:0;margin:0;max-width:none}" +
    "#oaRes .rb{padding:12px 14px 14px;text-align:right}#oaRes .nm{font-size:16px;font-weight:900;color:#fff;margin:0 0 1px;line-height:1.5}#oaRes .sb{color:#94a3b8;font-size:11.5px;margin:0 0 9px;line-height:1.5}" +
    "#oaRes .wt{display:flex;align-items:center;justify-content:center;gap:10px;background:#0b0d12;border:1px solid #222634;border-radius:12px;padding:8px;margin:0 0 9px;direction:ltr}#oaRes .wt div{text-align:center}#oaRes .wt b{display:block;font-size:20px;font-weight:900;color:#fff;line-height:1.1}#oaRes .wt span{font-size:10px;color:#94a3b8}#oaRes .wt .ar{color:#facc15;font-size:18px}#oaRes .wt .nw b{color:#22c55e}" +
    "#oaRes .ch{display:flex;flex-wrap:nowrap;gap:4px;margin:0 0 9px}#oaRes .ch i{font-style:normal;flex:0 1 auto;white-space:nowrap;background:rgba(250,204,21,.12);color:#facc15;border:1px solid rgba(250,204,21,.3);border-radius:99px;padding:3px 6px;font-size:clamp(8.5px,2.5vw,11px);font-weight:800}#oaRes .ch i.rd{background:rgba(220,16,16,.14);color:#ff6b6b;border-color:rgba(220,16,16,.4)}#oaRes .ch i.gn{background:rgba(34,197,94,.14);color:#4ade80;border-color:rgba(34,197,94,.45)}" +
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
  function mount() {
    if (!DATA || document.getElementById("oaRes")) return true;
    var h = [].find.call(document.querySelectorAll("h2"), function (e) { return /نتايج عملاء/.test(e.textContent); });
    var im = document.querySelector('img[alt^="نتيجة عميل قبل وبعد"]');
    if (!h || !im) return false;
    var blk = im; while (blk.parentElement && !blk.parentElement.contains(h)) blk = blk.parentElement;
    if (!blk.parentElement || blk === h) return false;
    blk.style.setProperty("display", "none", "important");
    blk.parentElement.insertBefore(build(), blk);
    return true;
  }
  function start() {
    var t = setInterval(function () { tries++; if (mount() || tries > 60) clearInterval(t); }, 250);
    if (window.MutationObserver) { var busy = 0; obs = new MutationObserver(function () { if (busy || document.getElementById("oaRes")) return; busy = 1; setTimeout(function () { busy = 0; mount(); }, 200); }); obs.observe(document.body, { childList: true, subtree: true }); }
  }
  var s = document.createElement("script"); s.src = BASE + "results-data.js?v=" + Date.now(); s.onload = function () { DATA = window.OA_RESULTS; try{document.title="[2] "+document.title;var q=document.getElementById("oaDbg");if(q)q.textContent="OA-JS-2";}catch(e){} if (DATA && DATA.length) start(); }; document.head.appendChild(s);
})();

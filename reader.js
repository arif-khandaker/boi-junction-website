/* বই জংশন — "একটু পড়ে দেখুন" (রকমারি-ধাঁচ): বইয়ের মাপের সাদা পাতা পরপর স্ক্রল, জুম করা যায়।
   তথ্য আসে sample-data.js (window.BJ_SAMPLES) থেকে। */
(function () {
  "use strict";
  var S = window.BJ_SAMPLES || {};
  var bn = function (n) { return String(n).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var SERIF = "'AK Serif','Noto Serif Bengali','Noto Sans Bengali',serif";

  var css = ""
    /* প্রচ্ছদের পাশে লাল ঊর্ধ্বমুখী লেখা */
    + ".bj-has{cursor:pointer}"
    + ".bj-tab{position:absolute;left:2px;top:7%;z-index:5;width:34px;padding:34px 0 0;display:flex;flex-direction:column;align-items:center;pointer-events:none}"
    + ".bj-tab b{writing-mode:vertical-rl;transform:rotate(180deg);font:700 17px/1 'Noto Sans Bengali','AK Sans',sans-serif;letter-spacing:.02em;white-space:nowrap;color:var(--bj-tab,#d92d2d)}"
    + ".bj-tab i{position:absolute;top:0;left:0;right:0;text-align:center;font-style:normal;font-weight:700;font-size:30px;line-height:1;color:#1fa84f;animation:bjnudge 1.6s ease-in-out infinite}"
    + "@keyframes bjnudge{0%,100%{transform:translate(0,0)}50%{transform:translate(3px,-3px)}}"
    + "@media (prefers-reduced-motion:reduce){.bj-tab i{animation:none}}"
    + ".bj-wrap,.bj-mcover{position:relative;display:block;box-sizing:border-box;padding-left:40px}.bj-wrap{width:280px;max-width:100%}@media (max-width:640px){.bj-wrap{width:260px;margin:0 auto}}.bj-mcover{width:250px;max-width:84%;margin:0 auto 18px}.bj-mcover img,.bj-wrap img{display:block;width:100%;height:auto;border-radius:4px;box-shadow:0 18px 40px -16px rgba(0,0,0,.8)}"
    /* পাঠক */
    + ".bj-rd{position:fixed;inset:0;z-index:100000;background:#a9a9a9;display:flex;flex-direction:column;font-family:'Noto Sans Bengali','AK Sans',sans-serif}"
    + ".bj-rd-sc{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y pinch-zoom;padding:12px 12px 24px}"
    + ".bj-rd-in{margin:0 auto;width:min(100%,820px);transition:width .15s}"
    + ".bj-pg{position:relative;background:#fff;color:#111;aspect-ratio:1098/1417;margin:0 0 22px;container-type:inline-size;overflow:hidden;font-family:" + SERIF + "}"
    + ".bj-pg .tx{position:absolute;left:21.3%;right:21.2%;top:10.4%;bottom:9.6%;overflow:hidden;font-size:2.2cqw;line-height:2.72cqw;text-align:justify;text-justify:inter-word}"
    + ".bj-pg .tx p{margin:0}.bj-pg .tx p+p{text-indent:2.6em}"
    + ".bj-pg .tx h3{margin:0 0 1.1em;text-align:center;font-size:2.6cqw;line-height:3cqw}"
    + ".bj-pg .tx .sig{margin-top:2.2em;text-indent:0;text-align:left;font-weight:700}.bj-pg .tx .sig span{font-weight:400;display:block}"
    + ".bj-pg .no{position:absolute;left:0;right:0;bottom:6.2%;text-align:center;font-size:2.1cqw;line-height:1}"
    + ".bj-pg .wm{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none;user-select:none;opacity:.13;z-index:3;white-space:nowrap}"
    + ".bj-pg .wm b{display:block;font:800 8.4cqw/1.1 'Noto Sans Bengali','AK Sans',sans-serif}"
    + ".bj-pg .wm small{display:block;font:600 1.9cqw/1.6 'Noto Sans Bengali',sans-serif;letter-spacing:.3em;color:#444}"
    + ".bj-pg.half .tx{top:12.5%;text-align:center;font-size:3.1cqw;font-weight:700}"
    + ".bj-pg.title .tx{top:15%;text-align:left;left:25%;right:25%}"
    + ".bj-pg.title small{display:block;font-size:2.2cqw;margin-bottom:.4em}"
    + ".bj-pg.title h2{margin:0;font-size:7.4cqw;line-height:1.15;font-weight:500}"
    + ".bj-pg.title h2.c{text-align:center;font-size:6.6cqw;line-height:1.3;margin:0 0 .6em;padding:0 8%}"
    + ".bj-pg.title .tx:has(h2.c){text-align:center}"
    + ".bj-pg.title .by{font-size:4.2cqw;text-align:center;margin:.6em 0 .6em}"
    + ".bj-pg .art{display:block;background-size:cover;background-position:center;background-repeat:no-repeat;background-color:#000}"
    + ".bj-pg.title .art{width:100%;aspect-ratio:577/527;margin:0 auto}"
    + ".bj-pg.title .pub{text-align:center;margin-top:5%;font-size:3cqw}"
    + ".bj-pg.credits .tx{display:flex;flex-direction:column;justify-content:center;text-align:center;font-size:1.62cqw;line-height:1.95cqw;top:22%;bottom:22%}"
    + ".bj-pg.credits p{text-indent:0!important}.bj-pg.credits .en{font-family:'Times New Roman',Georgia,serif}.bj-pg.credits .gap{height:.55em}"
    + ".bj-pg.ded .tx{top:31%;text-align:right;bottom:30%}.bj-pg.ded p{text-indent:0!important}.bj-pg.ded h3{text-align:right;font-weight:500;font-size:2.3cqw;margin-bottom:1.3em}"
    + ".bj-pg.ded p+p{margin-top:1.3em}"
    + ".bj-pg .thumb{width:14.2%;aspect-ratio:577/527;margin:0 0 5.2% 0}"
    + ".bj-pg{color:#262626;-webkit-text-stroke:.07cqw #262626}.bj-pg.v2{-webkit-text-stroke:.045cqw #262626}.bj-pg .wm{-webkit-text-stroke:0}"
    + ".bj-pg.v2{aspect-ratio:1098/1763}.bj-pg.v2 .tx{left:14.4%;right:14%;top:9.7%;bottom:9.4%;font-size:2.7cqw;line-height:3.64cqw}"
    + ".bj-pg.v2 .no{bottom:9.1%;font-size:2.6cqw}.bj-pg.v2 .tx p.i{text-indent:2.6em}.bj-pg.v2 .tx p.sp{height:2.6cqw}"
    + ".bj-pg.v2 .thumb{width:24.9%;aspect-ratio:195/199;margin:0 0 2cqw 0;border:.25cqw solid #000;background-color:#fff}"
    + ".bj-pg.v2.t1 .thumb{margin-top:5.8cqw}.bj-pg.v2.t2 .thumb{margin-top:10cqw}"
    + ".bj-pg.v2.intro .tx{left:16.4%;right:16.5%;top:13.5%;font-size:2.8cqw;line-height:3.82cqw}"
    + ".bj-pg.v2.intro .tx h3{font-size:3cqw;line-height:3.82cqw;margin:0 0 3.9cqw}.bj-pg.v2.intro .tx p+p{text-indent:0;margin-top:.7cqw}.bj-pg.v2.intro .tx p.sg{margin-top:4cqw;font-weight:700}.bj-pg.v2.intro .tx p.sg2{margin-top:0;font-weight:400}"
    + ".bj-pg.v2.ded2 .tx{left:30%;right:13%;top:16.3%;font-size:2.5cqw;line-height:3.82cqw;text-align:right}.bj-pg.v2.ded2 .tx p+p{text-indent:0}.bj-pg.v2.ded2 .tx p.sp{height:3.82cqw}.bj-pg.v2.ded2 .tx p.b{font-weight:700}"
    + ".bj-pg.v2.title .ab{position:absolute;left:0;right:0;text-align:center;margin:0}"
    + ".bj-pg.v2.title .g{left:auto;right:15.8%;top:10.2%;font-size:3.6cqw;line-height:1.2}"
    + ".bj-pg.v2.title .tt{top:13.2%;font-size:15cqw;line-height:1.3;font-weight:900;white-space:nowrap;color:#000;-webkit-text-stroke:.35cqw #000}"
    + ".bj-pg.v2.title .au{top:25.4%;font-size:5.7cqw;line-height:1.3;font-weight:700}"
    + ".bj-pg.v2.title .ar{position:absolute;left:14.8%;width:70.4%;top:32%;aspect-ratio:773/838;background-size:cover;background-position:center}"
    + ".bj-pg.v2.title .pu{top:85.6%;font-size:3.4cqw;line-height:1.3}"
    + ".bj-pg.v3{aspect-ratio:1098/1645}.bj-pg.v3 .tx{left:14.4%;right:14%;top:7.1%;bottom:9.4%;font-size:2.7cqw;line-height:3.85cqw}.bj-pg.v3 .tx p+p{text-indent:0;margin-top:1.4cqw}"
    + ".bj-pg.v3 .tx h3{text-align:left;font-size:3.1cqw;line-height:3.85cqw;margin:0 0 3.4cqw}.bj-pg.v3 .no{bottom:7%;font-size:2.4cqw}"
    + ".bj-pg.v3 .tx p.sp{height:3.85cqw;margin:0}.bj-pg.v3 .tx p.k{margin-top:0}"
    + ".bj-pg.v3.hf .tx{text-align:center;left:0;right:0;top:25.6%;font-size:3.9cqw;line-height:5.4cqw}"
    + ".bj-pg.v3.ttl .tx{text-align:center;left:0;right:0;top:10%}.bj-pg.v3.ttl .tx p{margin:0}.bj-pg.v3.ttl p.t{font-size:6.8cqw;line-height:8.6cqw;-webkit-text-stroke:.3cqw #000}.bj-pg.v3.ttl p.a{font-size:3.9cqw;line-height:5.4cqw;margin-top:31cqw}.bj-pg.v3.ttl p.pb{font-size:4cqw;line-height:5cqw;font-weight:700;margin-top:57.5cqw}"
    + ".bj-pg.v3.dd .tx{text-align:center;left:0;right:0;top:28%;line-height:3.5cqw}.bj-pg.v3.dd .tx p+p{margin-top:0}.bj-pg.v3.dd p.b{font-weight:700;letter-spacing:.35em;font-size:2.5cqw}.bj-pg.v3.dd p{font-size:2.35cqw}.bj-pg.v3.dd p.dl{height:0;line-height:0;font-size:0;border-top:.2cqw dashed #777;width:27%;margin:1.7cqw auto}"
    + ".bj-pg.v3 .toc{display:grid;grid-template-columns:46% 54%;text-align:left}.bj-pg.v3 .toc .c2{border-left:.2cqw solid #000;padding-left:3.8%}.bj-pg.v3 .toc .r{display:flex;justify-content:space-between;font-size:2.35cqw;line-height:3.3cqw}.bj-pg.v3 .toc .r i{font-style:normal;padding-left:1.5cqw}.bj-pg.v3 .toc .c1{padding-right:3.8%}"
    + ".bj-pg.v5{aspect-ratio:1098/1620}.bj-pg.v5 .tx{left:7.7%;right:9.1%;top:8.8%;bottom:2%;font-size:3cqw;line-height:4.49cqw}.bj-pg.v5 .tx p+p{text-indent:0}.bj-pg.v5 .tx p.i{text-indent:6cqw}.bj-pg.v5 .tx p.sp{height:4.49cqw}.bj-pg.v5 .tx h3{text-align:center;font-size:3.1cqw;line-height:4.49cqw;margin:0 0 2.2cqw}.bj-pg.v5 .tx p.g{margin-top:1.3cqw}.bj-pg.v5 .tx p.sg{margin-top:4.5cqw;font-weight:700;text-align:left}.bj-pg.v5 .tx p.sg2{text-align:left}"
    + ".bj-pg.v5 .no{bottom:auto;font-size:2.6cqw}.bj-pg.v5 .ab{position:absolute;margin:0;white-space:nowrap}.bj-pg.v5 .gb{position:absolute;background:#dde1dd}.bj-pg.v5 .gb p{margin:0;text-align:justify;text-justify:inter-word}.bj-pg.v5 .gb .bx{position:absolute}.bj-pg.v5 .gb .im{position:absolute;background:#fff center/cover no-repeat;box-sizing:border-box}"
    + ".bj-x{position:fixed;left:14px;top:12px;z-index:100002;width:44px;height:44px;border-radius:50%;border:0;background:#c9433f;color:#fff;font:400 26px/1 sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.4);cursor:pointer}"
    + ".bj-z{position:fixed;right:12px;top:12px;z-index:100002;display:flex;gap:8px}"
    + ".bj-z button{width:40px;height:40px;border-radius:50%;border:0;background:rgba(40,40,40,.78);color:#fff;font:600 22px/1 sans-serif;cursor:pointer}"
    + ".bj-end{max-width:820px;margin:0 auto;text-align:center;color:#111;font-size:16px;padding:6px 0 10px}"
    + ".bj-bar{display:flex;gap:10px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#fff;box-shadow:0 -4px 14px rgba(0,0,0,.2)}"
    + ".bj-bar .btn{flex:1;text-align:center;border:0;border-radius:8px;padding:14px 8px;font:700 17px/1 'Noto Sans Bengali','AK Sans',sans-serif;text-decoration:none;cursor:pointer;color:#fff}"
    + ".bj-bar .cart{background:#2f5fad}.bj-bar .back{background:#e08a2e}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var WM = '<span style="color:#7a1f2b">ব</span><span style="color:#f28c1e">ই</span> <span style="color:#d92d2d">জং</span><span style="color:#111">শ</span><span style="color:#7a1f2b">ন</span>';
  var wm = '<div class="wm" aria-hidden="true"><b>' + WM + "</b><small>BOIJUNCTION.COM</small></div>";

  function pageHtml(d, p) {
    var h = "", cls = "bj-pg " + p.k + (d.v2 ? " v2" : "") + (d.v3 ? " v3" : "") + (d.v5 ? " v5" : "") + (d.v2 && p.art && !d.th ? (p.n === 7 ? " t1" : " t2") : "") + (p.cls ? " " + p.cls : ""), art = 'style="background-image:url(' + esc(d.art || d.cover) + ')"';
    if (p.k === "half") h = "<p>" + esc(p.t) + "</p>";
    else if (p.k === "title" && p.abs) return '<div class="' + cls + '" data-n="' + p.n + '"><p class="ab g" style="' + ((p.sty || {}).g || "") + '">' + esc(p.genre) + '</p><h2 class="ab tt" style="' + ((p.sty || {}).tt || "") + '">' + esc(p.t) + '</h2><p class="ab au" style="' + ((p.sty || {}).au || "") + '">' + esc(p.by) + '</p><div class="ar" style="' + ((p.sty || {}).ar || "") + ";background-image:url(" + esc(d.art || d.cover) + ')"></div><p class="ab pu" style="' + ((p.sty || {}).pu || "") + '">' + esc(p.pub) + "</p>" + wm + '<div class="no">' + bn(p.n) + "</div></div>";
    else if (p.k === "title" && p.byFirst) h = '<p class="by">' + esc(p.by) + "</p><h2 class=\"c\">" + esc(p.tt || p.t).replace(/\n/g, "<br>") + '</h2><div class="art" ' + art + '></div><p class="pub">' + esc(p.pub) + "</p>";
    else if (p.k === "title") h = "<small>" + esc(p.genre) + "</small><h2>" + esc(p.t) + '</h2><p class="by">' + esc(p.by) + '</p><div class="art" ' + art + '></div><p class="pub">' + esc(p.pub) + "</p>";
    else if (p.k === "credits") h = p.lines.map(function (l) { return (l === "" || l === "---") ? '<div class="gap"></div>' : '<p class="' + (/^[A-Za-z0-9]/.test(l) ? "en" : "") + '">' + esc(l) + "</p>"; }).join("");
    else if (p.k === "img") return '<div class="' + cls + '" data-n="' + p.n + '" style="background:#fff url(' + esc(p.src) + ') center/cover no-repeat">' + wm + "</div>";
    else if (p.k === "toc") { var col = function (a) { return a.map(function (r) { return '<div class="r"><span>' + esc(r[0]) + "</span><i>" + esc(r[1]) + "</i></div>"; }).join(""); }; h = "<h3>" + esc(p.h) + '</h3><div class="toc"><div class="c1">' + col(p.c1) + '</div><div class="c2">' + col(p.c2) + "</div></div>"; }
    else if (p.k === "raw") return '<div class="' + cls + '" data-n="' + p.n + '"' + (p.pgs ? ' style="' + p.pgs + '"' : "") + ">" + p.html + wm + (p.nonum ? "" : '<div class="no" style="' + (p.nos || "") + '">' + bn(p.n) + "</div>") + "</div>";
    else if (p.k === "blank") h = "";
    else {
      if (p.art) h += '<div class="art thumb" ' + (d.th ? 'style="background-image:url(' + esc(d.art || d.cover) + ");" + d.th + '"' : art) + "></div>";
      if (p.h) h += "<h3>" + esc(p.h) + "</h3>";
      h += (p.p || []).map(function (t, i) { return t === "" ? '<p class="sp"></p>' : "<p" + (p.pc && p.pc[i] ? ' class="' + p.pc[i] + '"' : (i === 0 && p.ind ? ' class="i"' : "")) + ">" + esc(t).replace(/\n/g, "<br>") + "</p>"; }).join("");
      if (p.sig) h += '<p class="sig">' + esc(p.sig[0]) + "<span>" + esc(p.sig[1] || "") + "</span></p>";
    }
    return '<div class="' + cls + '" data-n="' + p.n + '"' + (p.pgs ? ' style="' + p.pgs + '"' : "") + '><div class="tx"' + (p.txs ? ' style="' + p.txs + '"' : "") + ">" + h + "</div>" + wm + (p.nonum ? "" : '<div class="no"' + (p.nos ? ' style="' + p.nos + '"' : "") + '>' + (p.no ? esc(p.no) : bn(p.n)) + "</div>") + "</div>";
  }

  var host = null, keyH = null;
  function close() { if (host) { host.remove(); host = null; document.documentElement.style.overflow = ""; document.removeEventListener("keydown", keyH); } }

  function open(slug) {
    var d = S[slug]; if (!d) return false;
    close();
    var onBookPage = typeof BOOKS === "undefined";
    host = document.createElement("div"); host.className = "bj-rd"; host.setAttribute("role", "dialog"); host.setAttribute("aria-label", d.title + " — একটু পড়ে দেখুন");
    var cta = onBookPage ? '<a class="btn cart" href="/#book-' + esc(slug) + '">কার্টে যোগ করুন</a>' : '<button type="button" class="btn cart" data-cart-add="' + esc(slug) + '" data-x>কার্টে যোগ করুন</button>';
    host.innerHTML = '<button type="button" class="bj-x" data-x aria-label="বন্ধ করুন">×</button>'
      + '<div class="bj-z"><button type="button" data-z="-1" aria-label="ছোট">−</button><button type="button" data-z="1" aria-label="বড়">+</button></div>'
      + '<div class="bj-rd-sc"><div class="bj-rd-in">' + d.pages.map(function (p) { return pageHtml(d, p); }).join("")
      + '<div class="bj-end">নমুনা এখানেই শেষ। পুরোটা পড়তে বইটি সংগ্রহ করুন।</div></div></div>'
      + '<div class="bj-bar">' + cta + '<button type="button" class="btn back" data-x>বইয়ে ফিরুন</button></div>';
    document.body.appendChild(host); document.documentElement.style.overflow = "hidden";
    var zoom = 1, inner = host.querySelector(".bj-rd-in");
    host.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target : e.target.parentNode;
      var z = t.closest("[data-z]");
      if (z) { zoom = Math.max(1, Math.min(3, zoom + (+z.dataset.z) * 0.5)); inner.style.width = "min(" + (zoom * 100) + "%," + (820 * zoom) + "px)"; if (zoom === 1) inner.style.width = ""; return; }
      if (t.closest("[data-x]")) close();
    });
    keyH = function (e) { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", keyH);
    return true;
  }
  window.bjReader = { open: open, close: close, has: function (s) { return !!S[s]; } };

  function tab() { var t = document.createElement("span"); t.className = "bj-tab"; t.innerHTML = "<i>↗</i><b>একটু পড়ে দেখুন</b>"; return t; }
  function hit(e) {
    var t = e.target.closest && e.target.closest("[data-bj-read]");
    if (!t) return;
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault(); e.stopPropagation(); open(t.dataset.bjRead);
  }
  document.addEventListener("click", hit, true);
  document.addEventListener("keydown", hit, true);

  function mark(el, slug) { try { var m = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g); if (m && (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) < 90) el.style.setProperty("--bj-tab", "#ff6b6b"); } catch (e) {} el.dataset.bjRead = slug; el.classList.add("bj-has"); el.appendChild(tab()); }
  function decorate() {
    var books = (typeof BOOKS !== "undefined") ? BOOKS : null;
    if (books) {
      return; // হোম পেজের কার্ডে নয়; বিস্তারিত খুললে প্রচ্ছদের ভেতরে ট্যাব আসে
    } else {
      var slug = (location.pathname.match(/\/b\/([^/]+)/) || [])[1];
      var pic = document.querySelector(".book picture, .book > img");
      if (slug && S[slug] && pic && !pic.parentNode.classList.contains("bj-wrap")) {
        var w = document.createElement("div"); w.className = "bj-wrap"; pic.parentNode.insertBefore(w, pic); w.appendChild(pic); mark(w, slug);
        
      }
    }
  }
  decorate();
  if (window.MutationObserver) new MutationObserver(decorate).observe(document.body, { childList: true, subtree: true });
})();

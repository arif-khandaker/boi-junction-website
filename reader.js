/* বই জংশন — "একটু পড়ে দেখুন" পাতা-পড়ুয়া (Rokomari-ধাঁচের নমুনা পাঠ)।
   তথ্য আসে sample-data.js থেকে (window.BJ_SAMPLES)। */
(function () {
  "use strict";
  var S = window.BJ_SAMPLES || {};
  var bn = function (n) { return String(n).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  var css = ""
    + ".bj-tab{position:absolute;left:0;bottom:14px;z-index:5;background:#d92d2d;color:#fff;font:700 13px/1 'Noto Sans Bengali','AK Sans',sans-serif;padding:10px 14px 10px 12px;border-radius:0 22px 22px 0;box-shadow:0 6px 16px rgba(0,0,0,.45);cursor:pointer;border:0;display:inline-flex;align-items:center;gap:6px;animation:bjtab 2.6s ease-in-out infinite}"
    + ".bj-tab:hover{background:#b91f1f}"
    + "@keyframes bjtab{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}"
    + "@media (prefers-reduced-motion:reduce){.bj-tab{animation:none}}"
    + ".bj-wrap{position:relative;display:block}"
    + ".bj-rd{position:fixed;inset:0;z-index:100000;background:#0c0a07;display:flex;flex-direction:column;font-family:'Noto Sans Bengali','AK Sans',sans-serif}"
    + ".bj-rd-top{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#17120d;color:#f1e6cf;border-bottom:1px solid rgba(201,164,92,.3)}"
    + ".bj-rd-top b{flex:1;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
    + ".bj-rd-top button{background:none;border:1px solid rgba(201,164,92,.45);color:#f1e6cf;border-radius:8px;padding:6px 12px;font:inherit;font-size:14px;cursor:pointer}"
    + ".bj-rd-body{flex:1;overflow:auto;padding:14px 10px;-webkit-overflow-scrolling:touch}"
    + ".bj-pg{position:relative;max-width:560px;margin:0 auto;background:#fbf6ea;color:#2a2118;border-radius:3px;box-shadow:0 10px 30px rgba(0,0,0,.5);padding:34px 26px 54px;min-height:70vh;overflow:hidden;line-height:1.85;font-size:17px;font-family:'AK Serif','Noto Serif Bengali','Noto Sans Bengali',serif}"
    + ".bj-pg p{margin:0 0 .9em;text-align:justify}"
    + ".bj-pg h3{text-align:center;margin:0 0 1em;font-size:22px}"
    + ".bj-pg .sig{text-align:right;margin-top:1.4em;line-height:1.5}"
    + ".bj-pg .no{position:absolute;left:0;right:0;bottom:16px;text-align:center;font-size:14px;color:#6b5a40}"
    + ".bj-pg.half,.bj-pg.title{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}"
    + ".bj-pg.half h2{font-size:30px;margin:0}"
    + ".bj-pg.title h2{font-size:38px;margin:.3em 0}"
    + ".bj-pg.title small{letter-spacing:.2em;color:#7a1f2b}"
    + ".bj-pg.credits{font-size:13.5px;line-height:1.55;text-align:center}"
    + ".bj-pg.credits p{margin:0;text-align:center}"
    + ".bj-pg.credits .gap{height:.7em}"
    + ".bj-pg.credits .en{font-family:Georgia,serif;font-size:12.5px}"
    + ".bj-pg.ded{display:flex;flex-direction:column;justify-content:center;font-style:italic;text-align:center}"
    + ".bj-pg.ded p{text-align:center}"
    + ".bj-pg.blank .no{color:#a89b82}"
    + ".bj-pg .art{display:block;width:70px;margin:0 auto 18px;border-radius:2px;box-shadow:0 4px 10px rgba(0,0,0,.25)}"
    + ".bj-wm{position:absolute;inset:-20%;pointer-events:none;display:grid;grid-template-columns:repeat(3,1fr);align-content:space-around;justify-items:center;transform:rotate(-24deg);opacity:.085;user-select:none;z-index:2}"
    + ".bj-wm span{font:800 34px/1 'Noto Sans Bengali','AK Sans',sans-serif;white-space:nowrap;padding:34px 0}"
    + ".bj-rd-nav{display:flex;align-items:center;justify-content:center;gap:12px;padding:10px;background:#17120d;border-top:1px solid rgba(201,164,92,.3);color:#f1e6cf}"
    + ".bj-rd-nav button{background:#2a2118;border:1px solid rgba(201,164,92,.45);color:#f1e6cf;border-radius:8px;padding:9px 16px;font:inherit;font-size:15px;cursor:pointer}"
    + ".bj-rd-nav button:disabled{opacity:.35}"
    + ".bj-rd-nav .cta{background:#d92d2d;border-color:#d92d2d;color:#fff;font-weight:700;text-decoration:none;padding:9px 16px;border-radius:8px;font-size:15px}"
    + ".bj-end{max-width:560px;margin:14px auto 0;text-align:center;color:#f1e6cf;font-size:15px}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var WM = '<span style="color:#7a1f2b">ব</span><span style="color:#f28c1e">ই</span> <span style="color:#d92d2d">জং</span><span style="color:#111">শ</span><span style="color:#7a1f2b">ন</span>';
  function wm() { var h = ""; for (var i = 0; i < 18; i++) h += "<span>" + WM + "</span>"; return '<div class="bj-wm" aria-hidden="true">' + h + "</div>"; }

  function pageHtml(d, p) {
    var h = "", cls = "bj-pg " + p.k;
    if (p.k === "half") h = "<h2>" + esc(p.t) + "</h2>";
    else if (p.k === "title") h = "<small>" + esc(p.genre) + "</small><h2>" + esc(p.t) + "</h2><p style='text-align:center'>" + esc(p.by) + "</p><p style='text-align:center;color:#6b5a40'>" + esc(p.pub) + "</p>";
    else if (p.k === "credits") h = p.lines.map(function (l) { return l === "" ? '<div class="gap"></div>' : l === "---" ? '<div class="gap"></div>' : '<p class="' + (/^[A-Za-z0-9 ]/.test(l) ? "en" : "") + '">' + esc(l) + "</p>"; }).join("");
    else if (p.k === "blank") h = "";
    else {
      if (p.art) h += '<img class="art" src="' + esc(d.cover) + '" alt="">';
      if (p.h) h += "<h3>" + esc(p.h) + "</h3>";
      h += (p.p || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
      if (p.sig) h += '<p class="sig">' + p.sig.map(esc).join("<br>") + "</p>";
    }
    return '<div class="' + cls + '">' + h + wm() + '<div class="no">' + bn(p.n) + "</div></div>";
  }

  var host = null, keyH = null;
  function close() { if (host) { host.remove(); host = null; document.documentElement.style.overflow = ""; document.removeEventListener("keydown", keyH); } }

  function open(slug, onPage) {
    var d = S[slug]; if (!d) return false;
    close();
    var i = 0, total = d.pages.length;
    var onBookPage = typeof BOOKS === "undefined";
    host = document.createElement("div"); host.className = "bj-rd"; host.setAttribute("role", "dialog"); host.setAttribute("aria-label", d.title + " — একটু পড়ে দেখুন");
    host.innerHTML = '<div class="bj-rd-top"><b>' + esc(d.title) + " — একটু পড়ে দেখুন</b><button type='button' data-x>✕ বন্ধ</button></div>"
      + '<div class="bj-rd-body"></div>'
      + '<div class="bj-rd-nav"><button type="button" data-prev>← আগের</button><span data-pos></span><button type="button" data-next>পরের →</button></div>';
    document.body.appendChild(host); document.documentElement.style.overflow = "hidden";
    var body = host.querySelector(".bj-rd-body"), pos = host.querySelector("[data-pos]"), prev = host.querySelector("[data-prev]"), next = host.querySelector("[data-next]"), nav = host.querySelector(".bj-rd-nav");
    function ctaHtml() {
      return onBookPage ? '<a class="cta" href="/#book-' + esc(slug) + '">কার্টে যোগ করুন</a>' : '<button type="button" class="cta" data-cart-add="' + esc(slug) + '" data-x>কার্টে যোগ করুন</button>';
    }
    function show(n) {
      i = Math.max(0, Math.min(total - 1, n));
      var h = pageHtml(d, d.pages[i]);
      if (i === total - 1) h += '<div class="bj-end">… পুরোটা পড়তে বইটি সংগ্রহ করুন।<br><br>' + ctaHtml() + "</div>";
      body.innerHTML = h; body.scrollTop = 0;
      pos.textContent = "পৃষ্ঠা " + bn(d.pages[i].n) + " / " + bn(d.pages[total - 1].n) + " (নমুনা)";
      prev.disabled = i === 0; next.disabled = i === total - 1;
    }
    host.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest && t.closest("[data-x]")) { close(); }
      else if (t.closest && t.closest("[data-prev]")) show(i - 1);
      else if (t.closest && t.closest("[data-next]")) show(i + 1);
    });
    keyH = function (e) { if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") show(i - 1); else if (e.key === "ArrowRight") show(i + 1); };
    document.addEventListener("keydown", keyH);
    var sx = null;
    body.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    body.addEventListener("touchend", function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60) show(i + (dx < 0 ? 1 : -1)); sx = null; }, { passive: true });
    show(onPage || 0);
    return true;
  }
  window.bjReader = { open: open, close: close, has: function (s) { return !!S[s]; } };

  function tab(slug) {
    var t = document.createElement("span");
    t.className = "bj-tab"; t.setAttribute("role", "button"); t.setAttribute("tabindex", "0"); t.dataset.bjRead = slug;
    t.innerHTML = "📖 একটু পড়ে দেখুন";
    return t;
  }
  // কভারের ওপর ক্লিক ধরার জন্য capture, যাতে বইয়ের বিস্তারিত না খুলে রিডার খোলে
  function hit(e) {
    var t = e.target.closest && e.target.closest("[data-bj-read]");
    if (!t) return;
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault(); e.stopPropagation(); open(t.dataset.bjRead);
  }
  document.addEventListener("click", hit, true);
  document.addEventListener("keydown", hit, true);

  function decorate() {
    var books = (typeof BOOKS !== "undefined") ? BOOKS : null;
    if (books) {
      document.querySelectorAll('.book-cover[data-open="book"]').forEach(function (c) {
        if (c.querySelector(".bj-tab")) return;
        var b = books[+c.dataset.index]; if (b && S[b.slug]) c.appendChild(tab(b.slug));
      });
    } else {
      var slug = (location.pathname.match(/\/b\/([^/]+)/) || [])[1];
      var pic = document.querySelector(".book picture, .book > img");
      if (slug && S[slug] && pic && !pic.parentNode.classList.contains("bj-wrap")) {
        var w = document.createElement("div"); w.className = "bj-wrap"; pic.parentNode.insertBefore(w, pic); w.appendChild(pic); w.appendChild(tab(slug));
      }
    }
  }
  decorate();
  if (window.MutationObserver) new MutationObserver(function () { decorate(); }).observe(document.body, { childList: true, subtree: true });
})();

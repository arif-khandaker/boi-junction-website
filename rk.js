/* রকমারি-স্টাইল তথ্য-ট্যাব: সারসংক্ষেপ · স্পেসিফিকেশন · লেখক */
(function () {
  "use strict";
  var AU = "আরিফ খন্দকার";
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var CSS = ""
    + ".rk{flex:0 0 100%;width:100%;margin-top:22px;text-align:left;font-family:inherit;--rk-ac:#2f5db0;--rk-line:rgba(127,127,127,.28);--rk-soft:rgba(127,127,127,.09)}"
        + ".rk *{box-sizing:border-box}"
    + ".rk-price{display:flex;align-items:baseline;flex-wrap:wrap;gap:10px;margin:0 0 14px}.rk-price b{font-size:34px;line-height:1.1;font-weight:700;letter-spacing:-.01em}.rk-price span{font-size:13px;color:#1d7a3c;background:rgba(29,122,60,.12);padding:3px 10px;border-radius:999px}"
    + ".rk-ship{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-radius:14px;background:var(--rk-soft);margin:0 0 22px;font-size:14.5px;line-height:1.65}.rk-ship svg{flex:0 0 26px;width:26px;height:26px;color:var(--rk-ac);margin-top:2px}.rk-ship b{display:block;color:var(--rk-ac);font-size:15px;margin-bottom:2px}.rk-ship em{display:block;font-style:normal;color:#1d7a3c;margin-top:8px;padding-top:8px;border-top:1px dashed var(--rk-line);font-size:14px}"
    + ".rk-tabs{display:flex;gap:26px;overflow-x:auto;border-bottom:1.5px solid var(--rk-line);scrollbar-width:none;-webkit-overflow-scrolling:touch}.rk-tabs::-webkit-scrollbar{display:none}"
    + ".rk-tabs button{appearance:none;background:none;border:0;border-bottom:3px solid transparent;margin:0 0 -1.5px;padding:10px 2px 11px;font:inherit;font-size:17px;font-weight:500;color:inherit;opacity:.72;white-space:nowrap;cursor:pointer;border-radius:0;min-height:0;width:auto;box-shadow:none}"
    + ".rk-tabs button.on{color:var(--rk-ac);opacity:1;border-bottom-color:var(--rk-ac);font-weight:600}"
    + ".rk-pane{display:none;padding:18px 0 4px;font-size:16.5px;line-height:1.95}.rk-pane.on{display:block}"
    + ".rk-pane p{margin:0 0 .9em;text-align:justify;text-justify:inter-word}"
    + ".rk-clamp{position:relative;max-height:11.2em;overflow:hidden;-webkit-mask-image:linear-gradient(#000 62%,transparent);mask-image:linear-gradient(#000 62%,transparent)}.rk-clamp.open{max-height:none;-webkit-mask-image:none;mask-image:none}"
    + ".rk .rk-more{appearance:none;background:none;border:0;padding:4px 0;margin:2px 0 6px;font:inherit;font-size:16px;font-weight:600;color:var(--rk-ac);cursor:pointer;min-height:0;width:auto;box-shadow:none}"
    + ".rk-spec{width:100%;border-collapse:collapse;font-size:16px}.rk-spec th,.rk-spec td{padding:11px 4px;text-align:left;vertical-align:top;border-bottom:1px solid var(--rk-line);font-weight:400}.rk-spec th{width:42%;opacity:.7}.rk-spec td a{color:var(--rk-ac);text-decoration:none}.rk-spec tr:last-child th,.rk-spec tr:last-child td{border-bottom:0}"
    + ".rk-au{text-decoration:none;color:inherit;display:flex;gap:16px;align-items:center;margin-bottom:14px}.rk-au img{width:84px;height:84px;border-radius:50%;object-fit:cover;flex:0 0 84px;background:var(--rk-soft)}.rk-au b{display:block;font-size:19px}.rk-au small{display:block;opacity:.7;font-size:14px;margin-top:2px}"
    + ".rk-au-link{display:inline-block;margin-top:2px;color:var(--rk-ac);font-weight:600;text-decoration:none;font-size:16px}"
    + "@media (max-width:420px){.rk-tabs{gap:20px}.rk-tabs button{font-size:16px}.rk-price b{font-size:30px}}";
  function css() {
    if (document.getElementById("rk-css")) return;
    var s = document.createElement("style"); s.id = "rk-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  var TRUCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>';
  var SHIP = '<div class="rk-ship">' + TRUCK + '<div><b>সম্ভাব্য ডেলিভারি</b>ঢাকার ভেতরে ২৪ ঘণ্টায়, ঢাকার বাইরে ৪৮–৭২ ঘণ্টায়। ডেলিভারি চার্জ সারা দেশে ৭৫ টাকা।<em>পেমেন্ট: বিকাশ, নগদ বা রকেটে</em></div></div>';
  function html(b, o) {
    o = o || {}; css();
    var syn = (b.synopsis || []).filter(function (t) { return t && String(t).trim(); });
    var rows = [["নাম", b.title], ["ধরন", b.genre], ["লেখক", '<a href="' + authorUrl() + '">' + AU + "</a>", 1], ["প্রকাশনী", b.publisher], ["প্রকাশকাল", b.year], ["পৃষ্ঠা", b.pages ? b.pages : ""], ["ভাষা", "বাংলা"], ["দেশ", "বাংলাদেশ"], ["মূল্য", b.price]];
    var spec = rows.filter(function (r) { return r[1] && String(r[1]).trim(); }).map(function (r) { return "<tr><th>" + r[0] + "</th><td>" + (r[2] ? r[1] : esc(r[1])) + "</td></tr>"; }).join("");
    var tabs = [];
    if (syn.length) tabs.push(["syn", "সারসংক্ষেপ", '<div class="rk-clamp">' + syn.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + '</div><button type="button" class="rk-more" data-rk-more>আরও পড়ুন</button>']);
    tabs.push(["spec", "স্পেসিফিকেশন", '<table class="rk-spec">' + spec + "</table>"]);
    tabs.push(["au", "লেখক", '<a class="rk-au" href="' + authorUrl() + '"><img src="/author.jpg" alt="' + AU + '" loading="lazy"><div><b>' + AU + '</b><small>কথাসাহিত্যিক</small></div></a><p>আরিফ খন্দকার জন্মেছেন ২৩ আগস্ট, নরসিংদী শহরে।<br>কিন্তু তাঁর আসল বাসস্থান গল্পের ভেতর।</p><p>তিনি বিশ্বাস করেন, মানুষ বাঁচে গল্পের জন্য। গল্প শোনে বলেই মানুষ মানুষ থাকে। তাঁর লেখালেখির ভেতর তাই কোনো নির্দিষ্ট ঘরানা নেই—আছে কেবল গল্প বলার তাগিদ। গল্প, কবিতা, সায়েন্স ফিকশন, থ্রিলার, উপন্যাস—সবখানেই তিনি মূলত খুঁজে ফেরেন মানুষের ভেতরের নীরবতা, ভয়, প্রেম আর অনুচ্চারিত সত্য।</p><p>আরিফ খন্দকারের লেখায় সুখ আছে, তবে তা সহজ নয়। দুঃখ আছে, তবে তা একমাত্রিক নয়। তাঁর চরিত্ররা হাসে, কাঁদে, ভুল করে আবার নীরবে ভেঙেও পড়ে—একেবারে আমাদের মতোই। তিনি মনে করেন, গল্প ফুরিয়ে গেলে মানুষও ফুরিয়ে যায়। কিন্তু মানুষ ফুরিয়ে গেলেও গল্প থেকে যায়। এই সামান্য ব্যবধানটাই মানুষ আর গল্পের মধ্যে একমাত্র তফাৎ।</p><p>এ পর্যন্ত তাঁর প্রকাশিত বইয়ের সংখ্যা ৬১</p><p>কিন্তু সংখ্যার চেয়েও গুরুত্বপূর্ণ হলো—প্রতিটি বই একেকটি বলা গল্প। আরিফ খন্দকার এখনো সেই গল্প বলেই যেতে চান। কারণ তাঁর বিশ্বাস, যতদিন গল্প আছে, ততদিন মানুষও পুরোপুরি হারিয়ে যায় না।</p>'+'<a class="rk-au-link" href="' + booksUrl() + '">লেখকের সব বই ›</a>']);
    var PRE = (!o.noHead && b.preorder) ? '<div class="rk-pre"><i></i><span>প্রি অর্ডার চলছে — এখনই বুক করুন, লেখকের অটোগ্রাফসহ বই পাবেন</span></div>' : "";
    var pr = o.noHead ? "" : (PRE + (b.price ? '<div class="rk-price"><b>' + esc(b.price) + "</b>" + '<span>✎ লেখকের অটোগ্রাফসহ</span></div>' : "") + SHIP);
    return '<div class="rk" data-rk>' + pr + '<div class="rk-tabs" role="tablist">' + tabs.map(function (t, i) { return '<button type="button" role="tab" data-rk-tab="' + t[0] + '"' + (i ? "" : ' class="on"') + ">" + t[1] + "</button>"; }).join("") + "</div>" + tabs.map(function (t, i) { return '<div class="rk-pane' + (i ? "" : " on") + '" data-rk-pane="' + t[0] + '">' + t[2] + "</div>"; }).join("") + "</div>";
  }
  function booksUrl() { return /arifkhandaker\.com$/.test(location.hostname) ? "https://boijunction.com/#books" : "/#books"; }
  function authorUrl() { return /arifkhandaker\.com$/.test(location.hostname) ? "/#books" : "https://arifkhandaker.com/"; }
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-rk-tab]");
    if (t) {
      var root = t.closest("[data-rk]"); if (!root) return;
      root.querySelectorAll("[data-rk-tab]").forEach(function (x) { x.classList.toggle("on", x === t); });
      root.querySelectorAll("[data-rk-pane]").forEach(function (p) { p.classList.toggle("on", p.getAttribute("data-rk-pane") === t.getAttribute("data-rk-tab")); });
      return;
    }
    var m = e.target.closest && e.target.closest("[data-rk-more]");
    if (m) {
      var c = m.parentNode.querySelector(".rk-clamp"); var o = c.classList.toggle("open");
      m.textContent = o ? "কম পড়ুন" : "আরও পড়ুন";
    }
  });
  /* বইয়ের নিজস্ব পাতায়: পুরনো "সারসংক্ষেপ" অংশ ট্যাবে বদলে দেয় */
  function enhance() {
    var h2 = Array.prototype.filter.call(document.querySelectorAll("main h2"), function (x) { return x.textContent.trim() === "সারসংক্ষেপ"; })[0];
    var syn = document.querySelector("main .syn");
    var h1 = document.querySelector("main h1");
    if (!h2 || !syn || !h1) return;
    var meta = {}; document.querySelectorAll("main dl dt").forEach(function (dt) { meta[dt.textContent.trim()] = dt.nextElementSibling ? dt.nextElementSibling.textContent.trim() : ""; });
    var b = { title: h1.textContent.trim(), genre: meta["ধরন"], publisher: meta["প্রকাশনী"], price: meta["মূল্য"], year: meta["প্রকাশকাল"], pages: meta["পৃষ্ঠা"], synopsis: Array.prototype.map.call(syn.querySelectorAll("p"), function (p) { return p.textContent; }) };
    document.body.classList.add("rk-page");
    var w = document.createElement("div"); w.innerHTML = html(b, { noHead: true });
    h2.parentNode.insertBefore(w.firstChild, h2); h2.remove(); syn.remove(); scan();
  }
  /* রঙ: আশপাশের বোতামের রঙ বা গাঢ় পটভূমি দেখে ট্যাবের রঙ ঠিক করে */
  function lum(c) { var m = String(c).match(/[\d.]+/g); if (!m || m.length < 3) return 1; return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) / 255; }
  function bgLum(el) { while (el) { var c = getComputedStyle(el).backgroundColor, m = c.match(/[\d.]+/g); if (m && m.length >= 3 && (m.length < 4 || +m[3] > 0.5)) return lum(c); el = el.parentElement; } return 1; }
  function theme(r) {
    if (r.getAttribute("data-rk-t")) return; r.setAttribute("data-rk-t", "1");
    if (bgLum(r) < 0.35) { r.style.setProperty("--rk-ac", "#e2c98f"); return; }
    var btn = r.parentNode && r.parentNode.querySelector(".btn-outline-gold,.btn");
    var m = btn ? getComputedStyle(btn).color.match(/[\d.]+/g) : null;
    if (m && +m[0] > +m[2] + 40) r.style.setProperty("--rk-ac", "#7a5a1c");
  }
  function scan() { document.querySelectorAll("[data-rk]:not([data-rk-t])").forEach(theme); }
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  window.rkTabs = { html: html };
  if (document.querySelector("main .book")) { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enhance); else enhance(); }
})();

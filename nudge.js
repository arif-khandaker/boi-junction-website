/* কার্ট মনে করানো ও রিভিউ চাওয়া (হোম পেজে)।
   ১) কার্টে বই রেখে চলে গেলে, ফিরে এলে বা কিছুক্ষণ পর নিচে ছোট কার্ডে মনে করায় — "অর্ডার সম্পূর্ণ করুন" ও "WhatsApp-এ সাহায্য নিন"।
   ২) অর্ডারের ৪ দিন পর ফিরে এলে "বইটা পেয়েছেন? রিভিউ দিন" বলে বইয়ের রিভিউ অংশে নিয়ে যায়।
   সব তথ্য শুধু পাঠকের নিজের ব্রাউজারে থাকে; কিছু পাঠানো হয় না। */
(function () {
  if (!document.body || /\/b\//.test(location.pathname)) return;
  var CART = "ak-cart-v1", RV = "ak-review-ask-v1", DIS = "ak-nudge-dis-v1";
  var BN = "০১২৩৪৫৬৭৮৯", bn = function (n) { return String(n).replace(/\d/g, function (d) { return BN[d]; }); };
  var J = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? d : v; } catch (e) { return d; } };
  var S = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var books = function () { try { return BOOKS; } catch (e) { return []; } };
  var titleOf = function (slug) { var b = books().filter(function (x) { return x.slug === slug; })[0]; return b ? b.title : ""; };
  var css = ".nj{position:fixed;left:12px;right:12px;bottom:84px;z-index:90;max-width:460px;margin:0 auto;background:#fff;color:#1b1f2a;border-radius:16px;box-shadow:0 14px 40px -8px rgba(0,0,0,.55);border-top:3px solid #2f5db0;padding:16px 16px 14px;font-family:inherit;transform:translateY(30px);opacity:0;transition:.4s}"
    + ".nj.on{transform:none;opacity:1}.nj h4{margin:0 30px 4px 0;font-size:17px;line-height:1.4;color:#1b1f2a;font-family:inherit;font-weight:700}.nj p{margin:0 0 10px;font-size:14.5px;line-height:1.6;color:#4a5160}"
    + ".nj ul{margin:0 0 12px;padding:0;list-style:none;font-size:14.5px;color:#1b1f2a}.nj li{padding:3px 0}.nj li:before{content:'📖 '}"
    + ".nj .b{display:flex;gap:8px;flex-wrap:wrap}.nj .b a,.nj .b button{flex:1 1 auto;text-align:center;border-radius:999px;padding:10px 14px;font-family:inherit;font-weight:600;font-size:14.5px;line-height:1.2;text-decoration:none;cursor:pointer;border:1.5px solid #2f5db0;background:#fff;color:#2f5db0}"
    + ".nj .b .p{background:#2f5db0;color:#fff}.nj .x{position:absolute;top:8px;right:10px;width:30px;height:30px;border:0;background:none;font-size:22px;line-height:1;color:#7a8190;cursor:pointer}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var cur = null;
  function hide(remember) { if (!cur) return; var c = cur; cur = null; c.classList.remove("on"); setTimeout(function () { c.remove(); }, 400); if (remember) { var d = J(DIS, {}); d[remember] = Date.now(); S(DIS, d); } }
  function show(html, key, wire) {
    if (cur || document.body.classList.contains("no-scroll")) return false;
    var c = document.createElement("div"); c.className = "nj"; c.setAttribute("role", "dialog");
    c.innerHTML = '<button class="x" aria-label="বন্ধ করুন">×</button>' + html; document.body.appendChild(c); cur = c;
    c.querySelector(".x").addEventListener("click", function () { hide(key); });
    if (wire) wire(c);
    requestAnimationFrame(function () { c.classList.add("on"); });
    if (window.akTrack) try { akTrack("nudge_shown", { kind: key }); } catch (e) {}
    return true;
  }
  var recent = function (key, h) { var t = J(DIS, {})[key] || 0; return Date.now() - t < h * 36e5; };
  var wa = function () { try { return String(waNumber); } catch (e) { return ""; } };

  /* ২) অর্ডারের পর রিভিউ চাওয়া — অর্ডার পাঠানোর সময় (akSaveOrder/bjSaveOrder) বইগুলো মনে রাখি */
  ["akSaveOrder", "bjSaveOrder"].forEach(function (nm) {
    var orig = window[nm]; if (typeof orig !== "function" || orig.__nj) return;
    var w = function (snap) { try { if (snap && snap.items && snap.items.length) S(RV, { ts: Date.now(), slugs: snap.items.map(function (i) { return i.slug; }).filter(Boolean), done: false, n: 0 }); } catch (e) {} return orig.apply(this, arguments); };
    w.__nj = 1; window[nm] = w;
  });
  function reviewAsk() {
    var r = J(RV, null); if (!r || r.done || !r.slugs || !r.slugs.length || r.n >= 2) return false;
    if (Date.now() - r.ts < 4 * 864e5 || recent("review", 48)) return false;
    var ls = r.slugs.filter(function (s) { return titleOf(s); }).slice(0, 2); if (!ls.length) return false;
    var btn = ls.map(function (s, i) { return '<a class="' + (i ? "" : "p") + '" href="/b/' + esc(s) + '/#reviews" data-rv>⭐ ‘' + esc(titleOf(s)) + '’-এ রিভিউ দিন</a>'; }).join("");
    return show('<h4>বইটা কি হাতে পেয়েছেন? 📦</h4><p>আপনার ছোট একটা রিভিউ অন্য পাঠকদের বই বাছাইয়ে অনেক সাহায্য করে।</p><div class="b">' + btn + '</div>', "review", function (c) {
      r.n = (r.n || 0) + 1; S(RV, r);
      [].forEach.call(c.querySelectorAll("[data-rv]"), function (a) { a.addEventListener("click", function () { r.done = true; S(RV, r); }); });
    });
  }

  /* ১) কার্টে রেখে চলে গেলে মনে করানো */
  function cartAsk(returning) {
    var cart = J(CART, []).filter(function (x) { return x && x.qty > 0 && titleOf(x.slug); }); if (!cart.length || recent("cart", 12)) return false;
    var names = cart.map(function (x) { return titleOf(x.slug); });
    var n = cart.reduce(function (a, x) { return a + x.qty; }, 0);
    var msg = "আসসালামু আলাইকুম। আমি কার্টে " + names.map(function (t) { return "\"" + t + "\""; }).join(", ") + " রেখেছি। অর্ডার করতে একটু সাহায্য চাই।";
    var wlink = wa() ? '<a href="https://wa.me/' + wa() + "?text=" + encodeURIComponent(msg) + '" target="_blank" rel="noopener">WhatsApp-এ সাহায্য নিন</a>' : "";
    return show('<h4>' + (returning ? "আবার স্বাগতম! " : "") + 'আপনার কার্টে ' + bn(n) + 'টি বই অপেক্ষা করছে 🛒</h4><ul>' + names.slice(0, 3).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + (names.length > 3 ? "<li>আরও " + bn(names.length - 3) + "টি…</li>" : "") + '</ul><div class="b"><button class="p" type="button" data-go>অর্ডার সম্পূর্ণ করুন</button>' + wlink + '</div>', "cart", function (c) {
      c.querySelector("[data-go]").addEventListener("click", function () { hide("cart"); var f = document.querySelector("[data-cart-open]"); if (f) f.click(); });
    });
  }

  var t0 = setTimeout(function () { if (!reviewAsk()) cartAsk(true); }, 4500);
  var t1 = setTimeout(function () { if (!cur) cartAsk(false); }, 45000);
  window.addEventListener("pagehide", function () { clearTimeout(t0); clearTimeout(t1); });
})();

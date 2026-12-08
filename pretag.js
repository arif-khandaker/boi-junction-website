/* ঢাকা মেট্রো গ (প্রি অর্ডার চলছে) — কভারের ওপরের বাম কোণে লাল লেবেল, সব জায়গায়।
   অন্য বই প্রি অর্ডারে গেলে নিচের তালিকায় তার slug যোগ করুন। */
(function () {
  "use strict";
  var PRE = ["dhaka-metro-ga"];
  var st = document.createElement("style");
  st.textContent = ".pt-w{position:relative;display:block}.pt-w.pt-ib{display:inline-block}.pt-tag{position:absolute;left:0;z-index:4;background:#d41f2b;color:#fff;font-weight:600;line-height:1.1;white-space:nowrap;pointer-events:none;border-radius:0 999px 999px 0;box-shadow:0 2px 8px rgba(0,0,0,.45);font-family:inherit}";
  document.head.appendChild(st);
  function size(tag, w) {
    var fs = Math.max(8, Math.min(14, w * 0.058));
    tag.style.fontSize = fs + "px"; tag.style.top = Math.max(2, w * 0.02) + "px";
    tag.style.padding = ".4em .9em .4em .8em";
    var txt = w < 120 ? "প্রি অর্ডার" : "প্রি অর্ডার চলছে"; if (tag.textContent !== txt) tag.textContent = txt;
  }
  function isPre(img) {
    var s = (img.getAttribute("src") || "") + " " + (img.currentSrc || "");
    var pic = img.closest("picture"); if (pic) [].forEach.call(pic.querySelectorAll("source"), function (x) { s += " " + (x.getAttribute("srcset") || ""); });
    return PRE.some(function (k) { return s.indexOf("/" + k + ".") > -1 || s.indexOf(k + ".jpg") > -1 || s.indexOf(k + ".webp") > -1; });
  }
  function place(tag) {
    var i = tag._img.getBoundingClientRect(), b = tag._box.getBoundingClientRect();
    if (!i.width) return;
    var w = i.width; size(tag, w);
    tag.style.left = Math.max(0, i.left - b.left) + "px"; tag.style.top = Math.max(2, i.top - b.top + w * 0.02) + "px";
  }
  function run() {
    [].forEach.call(document.querySelectorAll(".pt-tag"), function (t) { if (t._img) place(t); });
    /* আগে থেকে থাকা লাল ক্যাপসুল: কভারের মাপ অনুযায়ী ছোট-বড় করে, যেন নাম ঢেকে না যায় */
    [].forEach.call(document.querySelectorAll(".cover-badge.cover-pre"), function (t) {
      var host = t.parentElement, w = host ? host.getBoundingClientRect().width : 0;
      if (w > 40) { size(t, w); t.style.right = "auto"; t.style.fontWeight = "600"; t.style.letterSpacing = "0"; }
    });
    [].forEach.call(document.querySelectorAll("img"), function (img) {
      if (img.dataset.pt || !isPre(img)) return;
      var w = img.getBoundingClientRect().width; if (w < 70) return;
      var target = img.closest("picture") || img, host = target.parentElement; if (!host) return;
      for (var n = host, k = 0; n && k < 3; n = n.parentElement, k++) { if (n.querySelector(":scope > .pre-tag, :scope > .cover-pre, :scope > .pt-tag")) { img.dataset.pt = "1"; return; } }
      img.dataset.pt = "1";
      var hr = host.getBoundingClientRect(), tr = target.getBoundingClientRect(), cs = getComputedStyle(host);
      var same = Math.abs(hr.width - tr.width) < 3 && Math.abs(hr.height - tr.height) < 3;
      var box = host;
      if (same) { if (cs.position === "static") host.style.position = "relative"; }
      else { box = document.createElement("span"); box.className = "pt-w" + (getComputedStyle(img).display === "inline" ? " pt-ib" : ""); host.insertBefore(box, target); box.appendChild(target); }
      var tag = document.createElement("span"); tag.className = "pt-tag pre-tag"; size(tag, w); tag._img = target; tag._box = box; box.appendChild(tag); place(tag);
    });
  }
  var t; function soon() { clearTimeout(t); t = setTimeout(run, 150); }
  run(); window.addEventListener("load", run); window.addEventListener("resize", soon);
  new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true });
})();

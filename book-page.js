/* বই জংশন — বইয়ের পাতার স্ক্রিপ্ট: কার্ট, মেনু, সার্চ, ডেলিভারির তারিখ, ট্যাব */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var KEY = "ak-cart-v1";
  var bn = function (n) { return String(n).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }); };
  function readCart() { try { var c = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(c) ? c : []; } catch (e) { return []; } }
  function writeCart(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }
  function count() { return readCart().reduce(function (n, x) { return n + (x && x.qty > 0 ? x.qty : 0); }, 0); }
  function paint() { var el = $("#bp-cnt"); if (!el) return; var n = count(); el.textContent = bn(n); el.hidden = n === 0; }
  paint();
  var tt;
  function toast(t) { var el = $("#bp-toast"); if (!el) return; el.textContent = t; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove("on"); }, 2200); }
  function add(slug, inc) {
    var c = readCart(), r = c.filter(function (x) { return x && x.slug === slug; })[0];
    if (r) { if (inc) r.qty = Math.min(10, (r.qty || 0) + 1); } else c.push({ slug: slug, qty: 1 });
    writeCart(c); paint();
  }
  var addBtn = $("#bp-add"), buyBtn = $("#bp-buy");
  if (addBtn) addBtn.addEventListener("click", function () { add(addBtn.dataset.slug, true); toast("“" + addBtn.dataset.title + "” কার্টে যোগ হয়েছে"); });
  if (buyBtn) buyBtn.addEventListener("click", function () { add(buyBtn.dataset.slug, false); location.href = "/?cart=1"; });
  /* রকমারির মতো গিফট অর্ডার লাইন */
  var bar = $(".bp-bar");
  if (bar && buyBtn) {
    var g = document.createElement("div"); g.className = "bp-gift";
    g.innerHTML = '<i>🎁</i><span>প্রিয়জনকে উপহার দিতে গিফট অর্ডার ক্লিক করুন</span><button type="button">গিফট অর্ডার</button>';
    bar.insertBefore(g, bar.firstChild);
    g.querySelector("button").addEventListener("click", function () { add(buyBtn.dataset.slug, false); location.href = "/?cart=1&gift=1"; });
  }

  /* মেনু */
  var dr = $("#bp-drawer");
  function dopen(o) { dr.classList.toggle("open", o); document.body.style.overflow = o ? "hidden" : ""; }
  if (dr) {
    $("#bp-menu").addEventListener("click", function () { dopen(true); });
    $(".bg", dr).addEventListener("click", function () { dopen(false); });
    $$("a", dr).forEach(function (a) { a.addEventListener("click", function () { dopen(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { dopen(false); sh(false); } });
  }

  /* সার্চ */
  var sb = $("#bp-search"), q = $("#bp-q"), res = $("#bp-res"), data = [];
  try { data = JSON.parse($("#bp-data").textContent); } catch (e) {}
  function sh(o) { if (!sb) return; sb.hidden = !o; if (o) { q.focus(); } }
  var sbtn = $("#bp-sbtn");
  if (sbtn) sbtn.addEventListener("click", function () { sh(sb.hidden); });
  if (q) q.addEventListener("input", function () {
    var t = q.value.trim().toLowerCase(); res.innerHTML = "";
    if (!t) return;
    data.filter(function (b) { return (b.t + " " + b.g).toLowerCase().indexOf(t) > -1; }).slice(0, 8).forEach(function (b) {
      var li = document.createElement("li");
      li.innerHTML = '<a href="/b/' + b.s + '/"><img src="/' + b.c + '" alt=""><span><b>' + b.t + '</b><small>' + b.g + '</small></span></a>';
      res.appendChild(li);
    });
    if (!res.children.length) res.innerHTML = '<li style="padding:12px 6px;color:#667085">কোনো বই পাওয়া যায়নি</li>';
  });

  /* সম্ভাব্য ডেলিভারির তারিখ (ঢাকার সময়ে) */
  var dl = $("#bp-dates");
  if (dl) {
    try {
      var p = {}; new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Dhaka", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
      var M = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
      var W = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
      var f = function (n) { var d = new Date(Date.UTC(p.year, p.month - 1, p.day + n)); return bn(d.getUTCDate()) + " " + M[d.getUTCMonth()] + ", " + W[d.getUTCDay()]; };
      dl.innerHTML = "ঢাকার ভেতরে: <b>আগামীকাল " + f(1) + "</b> এবং ঢাকার বাইরে: <b>" + f(3) + "</b>-এর মধ্যে পৌঁছাবে, ইনশাআল্লাহ।";
    } catch (e) {}
  }

  /* ট্যাব ও আরও পড়ুন */
  $$(".bp-tabs .tb button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".bp-tabs .tb button").forEach(function (x) { x.classList.toggle("on", x === b); });
      $$(".bp-pane").forEach(function (p) { p.classList.toggle("on", p.id === "pane-" + b.dataset.t); });
    });
  });
  var more = $("#bp-more");
  if (more) more.addEventListener("click", function () { var c = $("#bp-clamp"), o = c.classList.toggle("open"); more.textContent = o ? "কম পড়ুন" : "আরও পড়ুন"; });

  /* একসাথে কিনুন: ফ্রি ডেলিভারির হিসাব */
  var box = $("#bd-box"), fr = $("#bp-free");
  if (box && fr) {
    var rows = $$("input[data-slug]", box);
    var upd = function () {
      var t = rows.reduce(function (n, r) { return n + (r.checked ? +r.dataset.price || 0 : 0); }, 0);
      if (!t) { fr.textContent = ""; return; }
      if (t >= 3000) { fr.className = "bp-free"; fr.textContent = "🚚 এই অর্ডারে ডেলিভারি ফ্রি"; }
      else { fr.className = "bp-free no"; fr.textContent = "ফ্রি ডেলিভারির জন্য আরও " + bn((3000 - t).toLocaleString("en-US")) + " টাকার বই লাগবে"; }
    };
    rows.forEach(function (r) { r.addEventListener("change", upd); });
    upd();
  }
})();

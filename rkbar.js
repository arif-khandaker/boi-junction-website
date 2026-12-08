/* রকমারির মতো বই-তালিকার বার: All · Book · E-book এবং Filter · Sort · Best Seller · New Released
   বেস্টসেলার/নিউ রিলিজডের বই বদলাতে নিচের BEST ও NEW তালিকায় slug বদলান। */
(function () {
  "use strict";
  var BEST = ["rojonigandha-resort", "ekhane-tabij-bikri-hoy", "akulpathar", "bedona-ronger-bari"];
  var NEW = ["dhaka-metro-ga"];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function init() {
    var box = $("#book-tools"), grid = $("#book-grid"), chips = $("#book-chips"), price = $("#price-chips"), sel = $("#rk-sort");
    if (!box || !grid || !grid.children.length || !chips || $("#rkb")) return false;
    var shelf = $("#ebook-shelf"), rails = $("#rk-rails"), head = $("#rk-allhead"), featured = $("#featured-book");
    var bar = document.createElement("div"); bar.id = "rkb"; bar.className = "rkb";
    bar.innerHTML =
      '<div class="rkb-tabs" role="tablist"><button type="button" data-tab="all" class="on">All</button><button type="button" data-tab="book">Book</button><button type="button" data-tab="ebook">E-book</button></div>' +
      '<div class="rkb-row"><button type="button" data-act="filter"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg>Filter</button>' +
      '<button type="button" data-act="sort"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h10M4 12h7M4 17h4M17 6v12M17 18l-3-3M17 18l3-3"/></svg>Sort</button>' +
      '<button type="button" data-act="best">Best Seller</button><button type="button" data-act="new">New Released</button></div>';
    box.insertBefore(bar, box.firstChild);
    box.classList.add("rkb-on");
    var st = { tab: "all", special: "" };
    function nodeFor(slug) { return $("#book-" + slug, grid); }
    function apply() {
      var list = st.special === "best" ? BEST : st.special === "new" ? NEW : null;
      $$(".book", grid).forEach(function (n) { n.classList.remove("rkb-off"); n.style.order = ""; });
      if (list) {
        $$(".book", grid).forEach(function (n) { var s = n.id.replace(/^book-/, ""); var i = list.indexOf(s); if (i < 0) n.classList.add("rkb-off"); else n.style.order = i; });
      }
      var books = st.tab !== "ebook", eb = st.tab !== "book" && !list;
      grid.classList.toggle("rkb-off", !books);
      if (featured) featured.classList.toggle("rkb-off", !books || !!list || false);
      if (shelf) shelf.classList.toggle("rkb-off", !eb);
      if (rails) rails.classList.toggle("rkb-off", !!list || st.tab !== "all");
      if (head) head.classList.toggle("rkb-off", !!list || st.tab !== "all");
      $$("[data-tab]", bar).forEach(function (b) { b.classList.toggle("on", b.dataset.tab === st.tab); });
      $$("[data-act=best],[data-act=new]", bar).forEach(function (b) { b.classList.toggle("on", b.dataset.act === st.special); });
      /* E-book ট্যাবে ইবুক সারিতে যাই */
      var ebChip = $$(".chip", chips).filter(function (c) { return /ইবুক/.test(c.textContent); })[0];
      if (st.tab === "ebook" && ebChip && !ebChip.classList.contains("is-on")) ebChip.click();
      if (st.tab !== "ebook" && ebChip && ebChip.classList.contains("is-on")) { var all = $$(".chip", chips)[0]; if (all) all.click(); }
    }
    /* নিচের শিট: Filter ও Sort */
    var sheet = document.createElement("div"); sheet.className = "rkb-sheet"; sheet.hidden = true;
    sheet.innerHTML = '<div class="rkb-bg"></div><div class="rkb-pan" role="dialog" aria-modal="true"><div class="rkb-ph"><b></b><button type="button" class="rkb-x" aria-label="Close">×</button></div><div class="rkb-pb"></div></div>';
    document.body.appendChild(sheet);
    var pb = $(".rkb-pb", sheet), pt = $(".rkb-ph b", sheet);
    function mirror(src, title) {
      var h = '<h4>' + title + '</h4><div class="rkb-opts">';
      $$("button", src).forEach(function (b, i) { var on = b.classList.contains("is-on") || b.getAttribute("aria-pressed") === "true"; h += '<button type="button" class="' + (on ? "on" : "") + '" data-i="' + i + '">' + b.innerHTML + "</button>"; });
      return h + "</div>";
    }
    function openFilter() {
      pt.textContent = "Filter";
      pb.innerHTML = mirror(chips, "Category") + (price ? mirror(price, "Price") : "") + '<button type="button" class="rkb-go">Show books</button>';
      pb.dataset.kind = "filter"; sheet.hidden = false;
    }
    function openSort() {
      pt.textContent = "Sort";
      var cur = sel ? sel.value : "";
      var o = [["", "Default"], ["asc", "Price: Low to High"], ["desc", "Price: High to Low"]];
      pb.innerHTML = '<div class="rkb-opts col">' + o.map(function (x) { return '<button type="button" class="' + (cur === x[0] ? "on" : "") + '" data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>";
      pb.dataset.kind = "sort"; sheet.hidden = false;
    }
    sheet.addEventListener("click", function (e) {
      if (e.target.closest(".rkb-bg,.rkb-x,.rkb-go")) { sheet.hidden = true; return; }
      var b = e.target.closest("button"); if (!b) return;
      if (pb.dataset.kind === "sort") {
        if (sel) { sel.value = b.dataset.v; sel.dispatchEvent(new Event("change")); }
        sheet.hidden = true; return;
      }
      var grp = b.closest(".rkb-opts"), blocks = $$(".rkb-opts", pb), src = blocks.indexOf(grp) === 0 ? chips : price;
      var real = src && $$("button", src)[+b.dataset.i]; if (real) real.click();
      setTimeout(function () { pb.innerHTML = mirror(chips, "Category") + (price ? mirror(price, "Price") : "") + '<button type="button" class="rkb-go">Show books</button>'; }, 0);
    });
    bar.addEventListener("click", function (e) {
      var t = e.target.closest("[data-tab]"), a = e.target.closest("[data-act]");
      if (t) { st.tab = t.dataset.tab; if (st.tab !== "all") { } apply(); return; }
      if (!a) return;
      if (a.dataset.act === "filter") openFilter();
      else if (a.dataset.act === "sort") openSort();
      else { st.special = st.special === a.dataset.act ? "" : a.dataset.act; if (st.special) st.tab = st.tab === "ebook" ? "all" : st.tab; apply(); }
    });
    return true;
  }
  function boot() { if (init()) return; var n = 0, t = setInterval(function () { if (init() || ++n > 40) clearInterval(t); }, 250); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

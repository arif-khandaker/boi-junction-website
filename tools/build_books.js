/* বইয়ের আলাদা পাতা বানানোর স্ক্রিপ্ট।
   script.js-এর BOOKS ও EBOOKS থেকে প্রতিটি বইয়ের জন্য b/<slug>/index.html বানায় (গুগলে খুঁজে পাওয়ার মতো আসল পাতা)
   এবং sitemap.xml হালনাগাদ করে (হোমপেজ + লেখার পাতা + বইয়ের পাতা)।
   চালাতে: node tools/build_books.js
   নতুন বই যোগ করলে BOOKS/EBOOKS-এ slug দিয়ে তারপর এটি চালান। */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(root, "script.js"), "utf8");
function grab(name) {
  const a = src.indexOf(`const ${name} = [`);
  const b = src.indexOf("\n];", a) + 3;
  return new Function(src.slice(a, b).replace(`const ${name} =`, "return"))();
}
const BOOKS = grab("BOOKS");
const EBOOKS = grab("EBOOKS");
const SETS = grab("SETS");
const AUTHOR = "আরিফ খন্দকার";
const SITE = "https://boijunction.com";
const AUTHOR_SITE = "https://arifkhandaker.com";
const pic = (c, attrs) => /\.jpg$/i.test(c) ? `<picture><source srcset="/${esc(c.replace(/\.jpg$/i, ".webp"))}" type="image/webp"><img src="/${esc(c)}" ${attrs}></picture>` : `<img src="/${esc(c)}" ${attrs}>`;
const V = "20261126m";
const V2 = "20261209g"; /* book-page.css/js বদলালে এটা বদলান */
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const en = (t) => String(t || "").replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d));
const num = (t) => { const n = parseInt(en(t).replace(/[^0-9]/g, ""), 10); return Number.isFinite(n) ? n : 0; };
const yearOf = (t) => { const m = en(t).match(/(19|20)\d\d/); return m ? m[0] : ""; };
const filled = (t) => typeof t === "string" && t.trim().length > 0;

const all = [
  ...BOOKS.filter((b) => b.slug).map((b) => ({ ...b, ebook: false })),
  ...EBOOKS.filter((b) => b.slug && b.link).map((b) => ({ ...b, ebook: true })),
];

function desc(b) {
  const syn = (b.synopsis || []).find(filled);
  if (syn) {
    const t = syn.replace(/\s+/g, " ").trim();
    return `${b.genre} · ` + (t.length > 120 ? t.slice(0, 117).replace(/\s+\S*$/, "") + "…" : t);
  }
  return `${AUTHOR}-এর ${b.genre}${b.publisher ? " · " + b.publisher : ""}${b.price ? " · মূল্য " + b.price : ""}। ${b.ebook ? "ইবুক কিনুন।" : "লেখকের অটোগ্রাফসহ, সরাসরি অর্ডার করুন।"}`;
}

function related(b) {
  const pool = all.filter((x) => x.slug !== b.slug && x.cover);
  const same = pool.filter((x) => x.genre === b.genre);
  const rest = pool.filter((x) => x.genre !== b.genre);
  const idx = all.findIndex((x) => x.slug === b.slug);
  const rot = (arr) => arr.slice(idx % Math.max(arr.length, 1)).concat(arr.slice(0, idx % Math.max(arr.length, 1)));
  return [...rot(same), ...rot(rest)].slice(0, 8);
}

const bnum = (t) => String(t).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
const taka = (n) => bnum(Number(n).toLocaleString("en-US")) + " টাকা";
const WA = "8801823818887";
const buyable = (x) => x && x.slug && !x.out && num(x.price) > 0;
const physical = BOOKS.filter(buyable);
const bySlug = (sl) => physical.find((x) => x.slug === sl);

/* রিভিউর পাশের "একসাথে কিনুন" বাক্স: এই বই + একই ধরনের আরও ২টি (ছাড় ছাড়া, যোগফল) এবং বিশেষ সেট (SETS থেকে) */
/* "একসাথে কিনুন": বাছাই করা তিন বইয়ের দল। দলের যেকোনো বইয়ের পাতায় পুরো দলটা দেখায়। */
/* শুধু ২০২৫ ও ২০২৬ সালের দামি বই */
const BUNDLES = {
  "dhaka-metro-ga": ["rojonigandha-resort", "choukath"],
  "akulpathar": ["ekhane-tabij-bikri-hoy", "dhaka-metro-ga"],
  "ekhane-tabij-bikri-hoy": ["akulpathar", "dhaka-metro-ga"],
  "boro-bhai": ["chandramallika", "ajmeri"],
  "rojonigandha-resort": ["bedona-ronger-bari", "asman-jominer-upakhyan"],
  "asman-jominer-upakhyan": ["rojonigandha-resort", "bedona-ronger-bari"],
  "bedona-ronger-bari": ["rojonigandha-resort", "asman-jominer-upakhyan"],
  "ajmeri": ["chandramallika", "bedona-ronger-bari"],
  "chandramallika": ["ajmeri", "ajat"],
  "ajat": ["choukath", "falguni-lane"],
  "choukath": ["ajat", "falguni-lane"],
  "falguni-lane": ["ajat", "choukath"],
  "dafon": ["choukath", "ajat"],
  "unamanush": ["ajat", "choukath"],
  "gulshan": ["ajmeri", "chandramallika"],
  "nira": ["ajmeri", "chandramallika"],
};
function bundleOf(b) {
  const g = BUNDLES[b.slug];
  if (g) {
    const bs = [b.slug, ...g].map(bySlug).filter(Boolean);
    if (bs.length >= 2) return bs;
  }
  /* বাকি সব বইয়ের (ছোট ও পুরোনো) সঙ্গে দামি বই */
  const PREM = ["dhaka-metro-ga","akulpathar","ekhane-tabij-bikri-hoy","boro-bhai","rojonigandha-resort","asman-jominer-upakhyan","chandramallika","ajmeri","bedona-ronger-bari","ajat","choukath","falguni-lane"].map(bySlug).filter((x) => x && x.slug !== b.slug);
  const idx = Math.max(physical.findIndex((x) => x.slug === b.slug), 0);
  const k = (idx * 2) % PREM.length;
  const pick = [PREM[k], PREM[(k + 1) % PREM.length]];
  return [b, ...pick];
}
function bundleBox(b) {
  if (b.ebook || !buyable(b)) return "";
  const trio = bundleOf(b);
  const sum = trio.reduce((n, x) => n + num(x.price), 0);
  return `<section class="bp-bundle"><h2>একসাথে কিনুন, বেশি সেভ করুন</h2><div class="bd" id="bd-box">${trio.map((x) => `<label class="bd-row"><input type="checkbox" checked data-slug="${esc(x.slug)}" data-price="${num(x.price)}">${pic(x.cover, `alt="${esc(x.title)}" loading="lazy"`)}<span class="bd-t">${esc(x.title)}<small>${taka(num(x.price))}</small></span></label>`).join("")}<div class="bd-total"><span>মোট</span><b id="bd-sum">${taka(sum)}</b></div><p class="bp-free" id="bp-free"></p><button type="button" class="btn" id="bd-add">এই ${bnum(trio.length)}টি বই কার্টে নিন</button><small class="bd-note">কার্টে গিয়ে সামান্য অগ্রিম (ডেলিভারি চার্জ, ফ্রি ডেলিভারিতে ১০০ টাকা বুকিং) পাঠিয়ে অর্ডার নিশ্চিত করুন; বাকি টাকা বই হাতে পেয়ে।</small></div></section>`;
}
function setBoxes(b) {
  let out = "";
  SETS.filter((st) => st.slugs.includes(b.slug)).forEach((st) => {
    const bs = st.slugs.map(bySlug).filter(Boolean);
    if (bs.length !== st.slugs.length) return;
    const sum = bs.reduce((n, x) => n + num(x.price), 0);
    out += `<div class="bd set"><p class="bd-eye">✦ বিশেষ সেট</p><h3>${esc(st.title)}</h3><div class="bd-covers">${bs.map((x) => `${pic(x.cover, `alt="${esc(x.title)}" loading="lazy"`)}`).join("")}</div><p class="bd-names">${bs.map((x) => esc(x.title)).join(" · ")}</p><div class="bd-price"><s>${taka(sum)}</s><strong>${taka(st.price)}</strong></div><span class="bd-save">🎉 ছাড় ${taka(sum - st.price)}</span><ul>${st.perks.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><button type="button" class="btn" data-set-add="${st.slugs.join(",")}">সেটটি কার্টে নিন</button><small class="bd-note">কার্টে গিয়ে ১০০ টাকা বুকিং চার্জ পাঠিয়ে অর্ডার নিশ্চিত করুন; বাকি টাকা বই হাতে পেয়ে।</small></div>`;
  });
  return out ? `<div class="bp-sets">${out}</div>` : "";
}

function reviewSection(b) {
  return `<section class="bp-sec rv" id="reviews"><h2>রেটিং ও রিভিউ</h2><div class="rv-grid"><div class="rv-main"><div id="rv-app" data-slug="${esc(b.slug)}" data-title="${esc(b.title)}"><p style="color:#a59c8b">রিভিউ আনা হচ্ছে…</p></div></div></div></section>`;
}

const ICON = {
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="10" r="3.2"/><path d="M5.8 18.6c1.4-2.6 3.6-3.8 6.2-3.8s4.8 1.2 6.2 3.8"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.1L20 8H6.3"/><circle cx="9.5" cy="19.2" r="1.3"/><circle cx="16.5" cy="19.2" r="1.3"/></svg>',
  truck: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h16v13H3zM19 13h5l4 4v5h-9"/><circle cx="9" cy="24" r="2.4"/><circle cx="23" cy="24" r="2.4"/><path d="M1 13h5M2 17h4"/></svg>',
};
const LOGO = `<span style="color:#7a1f2b">ব</span><span style="color:#f28c1e">ই</span> <span style="color:#d92d2d">জং</span><span style="color:#111">শ</span><span style="color:#7a1f2b">ন</span>`;
const SEARCH_DATA = JSON.stringify(all.filter((x) => x.cover).map((x) => ({ t: x.title, s: x.slug, g: x.genre || "", c: x.cover }))).replace(/</g, "\\u003c");

function page(b) {
  const url = `${SITE}/b/${b.slug}/`;
  const d = desc(b);
  const image = fs.existsSync(path.join(root, "og", b.slug + ".jpg")) ? `${SITE}/og/${b.slug}.jpg` : b.cover ? `${SITE}/${b.cover}` : `${SITE}/author.jpg`;
  const priceN = num(b.price);
  const ld = {
    "@context": "https://schema.org", "@type": "Book", name: b.title, inLanguage: "bn", url, genre: b.genre, image,
    description: d, bookFormat: b.ebook ? "https://schema.org/EBook" : "https://schema.org/Paperback",
    author: { "@type": "Person", name: AUTHOR, alternateName: "Arif Khandaker", url: AUTHOR_SITE + "/" },
  };
  if (b.publisher) ld.publisher = { "@type": "Organization", name: b.publisher };
  if (num(b.pages)) ld.numberOfPages = num(b.pages);
  if (yearOf(b.year)) ld.datePublished = yearOf(b.year);
  if (priceN > 0) ld.offers = { "@type": "Offer", price: priceN, priceCurrency: "BDT", availability: b.out ? "https://schema.org/OutOfStock" : "https://schema.org/InStock", url: b.ebook ? b.link : url };
  const canBuy = !b.ebook && !b.out && priceN > 0;
  const waMsg = b.out ? `আসসালামু আলাইকুম। "${b.title}" বইটি আবার কবে পাওয়া যাবে?` : `আসসালামু আলাইকুম। "${b.title}" বইটি ${priceN > 0 ? "(" + taka(priceN) + ") " : ""}অর্ডার করতে চাই।`;
  const waHref = `https://wa.me/${WA}?text=${encodeURIComponent(waMsg)}`;
  const rel = related(b);
  const syn = (b.synopsis || []).filter(filled);
  const rows = [
    ["নাম", b.title], ["ধরন", b.genre + (b.ebook ? " · ইবুক" : "")], ["লেখক", `<a href="${AUTHOR_SITE}/" rel="noopener">${AUTHOR}</a>`, 1],
    b.publisher && ["প্রকাশনী", b.publisher], b.year && ["প্রকাশকাল", b.year], b.pages && ["পৃষ্ঠা", b.pages], b.price && ["মূল্য", b.price],
  ].filter(Boolean);
  const pill = b.ebook ? `<span class="bp-pill eb">ইবুক</span>` : b.out ? `<span class="bp-pill out">স্টকে নেই</span>` : b.preorder ? `<span class="bp-pill pre">প্রি অর্ডার চলছে</span>` : `<span class="bp-pill in">স্টকে আছে</span>`;
  const hurry = canBuy && !b.preorder ? `<p class="bp-hurry">* স্টক আউট হওয়ার আগেই অর্ডার করুন</p>` : b.out ? `<p class="bp-hurry">এই বইটি এখন স্টকে নেই। নতুন কপি এলে জানতে WhatsApp-এ লিখুন।</p>` : b.preorder ? `<p class="bp-hurry">* এখনই প্রি অর্ডার করে লেখকের অটোগ্রাফসহ কপি নিশ্চিত করুন</p>` : "";
  const ship = canBuy ? `<div class="bp-ship"><h3>${ICON.truck} সম্ভাব্য ডেলিভারি</h3>${b.preorder ? "<p>প্রি অর্ডার করা বই হাতে এলেই আপনার ঠিকানায় পাঠানো হবে।</p>" : `<p id="bp-dates">ঢাকার ভেতরে ২৪ ঘণ্টায় এবং ঢাকার বাইরে ৪৮–৭২ ঘণ্টার মধ্যে পৌঁছাবে, ইনশাআল্লাহ।</p>`}<hr><p class="g">ডেলিভারি চার্জ: ঢাকার ভেতরে ৫০ টাকা, ঢাকার বাইরে ৯০ টাকা</p><p class="g2">পেমেন্ট: ডেলিভারি চার্জ আগে (বিকাশ, নগদ বা রকেটে), বইয়ের দাম হাতে পেয়ে · ৩,০০০ টাকার বই কিনলে ডেলিভারি ফ্রি</p></div>` : "";
  const tabs = [];
  if (syn.length) tabs.push(["syn", "সারসংক্ষেপ", `<div class="bp-clamp" id="bp-clamp">${syn.map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("")}</div><button type="button" class="bp-more" id="bp-more">আরও পড়ুন</button>`]);
  tabs.push(["spec", "স্পেসিফিকেশন", `<table class="bp-spec">${rows.map((r) => `<tr><th>${r[0]}</th><td>${r[2] ? r[1] : esc(r[1])}</td></tr>`).join("")}</table>`]);
  tabs.push(["au", "লেখক", `<a class="bp-au" href="${AUTHOR_SITE}/" rel="noopener"><img src="/author.jpg" alt="${AUTHOR}" loading="lazy" width="84" height="84"><div><b>${AUTHOR}</b><small>কথাসাহিত্যিক ও কবি</small></div></a><p>${AUTHOR}-এর সব বই এক জায়গায় পেতে বই জংশনে চোখ রাখুন। লেখকের নিজস্ব সাইটে তাঁর পরিচিতি ও আরও লেখা পাবেন।</p><a href="${AUTHOR_SITE}/" rel="noopener"><b>লেখকের সাইটে যান →</b></a>`]);
  const bar = canBuy
    ? `<div class="bp-bar"><div class="bp-wrap"><button type="button" id="bp-buy" data-slug="${esc(b.slug)}">এখনই কিনুন</button><button type="button" class="add" id="bp-add" data-slug="${esc(b.slug)}" data-title="${esc(b.title)}">${ICON.cart} কার্টে যোগ করুন</button></div></div>`
    : b.ebook ? `<div class="bp-bar"><div class="bp-wrap"><a class="add" href="${esc(b.link)}" target="_blank" rel="noopener">ইবুক কিনুন ↗</a></div></div>`
    : `<div class="bp-bar"><div class="bp-wrap"><a class="wa" href="${waHref}" target="_blank" rel="noopener">${b.out ? "WhatsApp-এ জিজ্ঞাসা করুন" : "WhatsApp-এ অর্ডার করুন"}</a></div></div>`;
  return `<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' https://www.googletagmanager.com https://www.gstatic.com https://apis.google.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https://*.googleapis.com https://www.gstatic.com https://api.web3forms.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.firebaseapp.com; frame-src https://accounts.google.com https://*.firebaseapp.com; object-src 'none'; base-uri 'self'; form-action 'self' https://api.web3forms.com; worker-src 'self'; manifest-src 'self'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(b.title)} — ${esc(b.genre)} | ${AUTHOR} · বই জংশন</title>
<meta name="description" content="${esc(d)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="book">
<meta property="og:site_name" content="বই জংশন">
<meta property="og:locale" content="bn_BD">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(b.title)} — ${AUTHOR} · বই জংশন">
<meta property="og:description" content="${esc(d)}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico?v=4" sizes="any">
<link rel="manifest" href="/manifest.webmanifest">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-H027R58T1E"></script>
<script src="/gtag-init.js?v=${V}"></script>
<link rel="stylesheet" href="/reviews.css?v=${V}">
<link rel="stylesheet" href="/book-page.css?v=${V2}">
</head>
<body class="bp">
<header class="bp-head"><div class="bp-wrap">
<button type="button" class="bp-ic" id="bp-menu" aria-label="মেনু খুলুন">${ICON.menu}</button>
<a class="bp-logo" href="/" aria-label="বই জংশন — হোম"><span>${LOGO}</span></a>
<button type="button" class="bp-ic" id="bp-sbtn" aria-label="বই খুঁজুন">${ICON.search}</button>
<a class="bp-ic bp-login" href="#reviews" aria-label="লগইন">${ICON.user}<span>লগইন</span></a>
<a class="bp-ic" href="/?cart=1" aria-label="কার্ট দেখুন">${ICON.cart}<b class="bp-cnt" id="bp-cnt" hidden>0</b></a>
</div></header>
<div class="bp-search" id="bp-search" hidden><div class="bp-wrap"><input id="bp-q" type="search" placeholder="বইয়ের নাম বা ধরন লিখে খুঁজুন…" autocomplete="off" enterkeyhint="search"><ul class="bp-res" id="bp-res"></ul></div></div>
<div class="bp-drawer" id="bp-drawer"><div class="bg"></div><nav aria-label="প্রধান মেনু"><div class="bp-dh"><a class="bp-logo" href="/" style="padding:0"><span>${LOGO}</span></a></div>
<a href="/">হোম</a><a href="/#books">বইসমূহ</a><a href="/#gift">উপহার</a><a href="/#how-to-order">কীভাবে অর্ডার করবেন</a><a href="/#dakpiyon">অর্ডার ট্র্যাক</a><a href="/#author">লেখক</a><a href="/#contact">যোগাযোগ</a></nav></div>
<main class="bp-wrap">
<p class="bp-crumb"><a href="/">হোম</a> › <a href="/#books">বইসমূহ</a> › ${esc(b.title)}</p>
<div class="bp-top">
<div class="bp-covercol"><div class="bp-cover book">${b.cover ? pic(b.cover, `alt="${esc(b.title)} — প্রচ্ছদ" width="300" height="450"`) : ""}</div></div>
<div class="bp-card">
<h1>${esc(b.title)}</h1>
<p class="bp-by">লেখক: <a href="${AUTHOR_SITE}/" rel="noopener">${AUTHOR}</a>${b.publisher ? " | " + esc(b.publisher) : ""}</p>
<span class="bp-chip">${esc(b.genre)}${b.ebook ? " · ইবুক" : ""}</span>
${priceN > 0 ? `<div class="bp-price"><b>${taka(priceN)}</b>${canBuy ? '<span class="bp-signed">✎ লেখকের অটোগ্রাফসহ</span>' : ""}</div>` : '<div class="bp-price"></div>'}
<div class="bp-stock">${pill}</div>
${hurry}
${ship}
</div>
</div>
<div class="bp-tabs"><div class="tb" role="tablist">${tabs.map((t, i) => `<button type="button" role="tab" data-t="${t[0]}"${i ? "" : ' class="on"'}>${t[1]}</button>`).join("")}</div>${tabs.map((t, i) => `<div class="bp-pane${i ? "" : " on"}" id="pane-${t[0]}">${t[2]}</div>`).join("")}</div>
${bundleBox(b)}
${setBoxes(b)}
${reviewSection(b)}
<section class="bp-sec"><h2>${AUTHOR}-এর আরও বই</h2>
<div class="bp-rel">${rel.map((x) => `<a href="/b/${x.slug}/">${pic(x.cover, `alt="${esc(x.title)}" loading="lazy"`)}<b>${esc(x.title)}</b><small>${esc(x.genre)}${buyable(x) ? " · " + taka(num(x.price)) : ""}</small></a>`).join("")}</div></section>
</main>
<footer class="bp-foot">© বই জংশন (Boi Junction)। সর্বস্বত্ব সংরক্ষিত। · লেখক: <a href="${AUTHOR_SITE}/" rel="noopener">${AUTHOR}</a> · <a href="/#books">সব বই</a></footer>
${bar}
<div class="bp-toast" id="bp-toast" role="status" aria-live="polite"></div>
<script type="application/json" id="bp-data">${SEARCH_DATA}</script>
<script src="/firebase-config.js?v=${V}"></script>
<script src="/reviews.js?v=${V}"></script>
<script src="/book-page.js?v=${V2}"></script><script src="/pretag.js?v=${V2}"></script>
<script src="/sample-data.js?v=${V}"></script>
<script src="/reader.js?v=${V}"></script>
</body>
</html>
`;
}

all.forEach((b) => {
  const dir = path.join(root, "b", b.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), page(b));
});
console.log("বইয়ের পাতা তৈরি:", all.length);


const BASE_STYLE = fs.readFileSync(path.join(__dirname, "legacy-style.html"), "utf8");
/* ---- "আরিফ খন্দকারের বই" পরিচিতি/ল্যান্ডিং পাতা ---- */
(function () {
  const dir = path.join(root, "arif-khandaker-books");
  fs.mkdirSync(dir, { recursive: true });
  const url = SITE + "/arif-khandaker-books/";
  const printed = BOOKS.filter((b) => b.slug);
  const groups = [...new Set(printed.map((b) => b.genre))];
  const ld = [
    { "@context": "https://schema.org", "@type": "Person", name: AUTHOR, alternateName: "Arif Khandaker", url: AUTHOR_SITE, jobTitle: "লেখক ও রেডিও জকি", sameAs: [AUTHOR_SITE] },
    { "@context": "https://schema.org", "@type": "ItemList", name: AUTHOR + "-এর সব বই", itemListElement: printed.map((b, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/b/${b.slug}/`, name: b.title })) },
  ];
  const card = (b) => `<a class="lb" href="/b/${b.slug}/">${pic(b.cover, `alt="${esc(b.title)} — ${AUTHOR}" loading="lazy" width="150" height="225"`)}<b>${esc(b.title)}</b><small>${b.out ? "স্টকে নেই" : esc(b.price || "")}</small></a>`;
  const html = `<!doctype html>
<html lang="bn"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${AUTHOR}-এর বই — সব উপন্যাস ও কাব্যগ্রন্থ কিনুন | বই জংশন</title>
<meta name="description" content="${AUTHOR}-এর সব বই এক জায়গায়: থ্রিলার, রোমান্টিক উপন্যাস, কাব্যগ্রন্থ ও আরও। লেখকের অটোগ্রাফসহ সরাসরি অর্ডার, সারা বাংলাদেশে ডেলিভারি।">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#7a1f2b">
<meta property="og:type" content="website"><meta property="og:site_name" content="বই জংশন"><meta property="og:locale" content="bn_BD">
<meta property="og:url" content="${url}"><meta property="og:title" content="${AUTHOR}-এর বই — বই জংশন">
<meta property="og:description" content="${AUTHOR}-এর সব বই, লেখকের অটোগ্রাফসহ সরাসরি অর্ডার।"><meta property="og:image" content="${SITE}/boi-junction-logo.png?v=4">
<link rel="icon" href="/favicon.ico?v=4" sizes="any"><link rel="manifest" href="/manifest.webmanifest">
${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join("\n")}
${BASE_STYLE}
<link rel="stylesheet" href="/shop-book.css?v=${V}">
<style>.lead{max-width:640px;margin:8px auto 24px;color:#475467;line-height:1.8}.lg{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:16px;margin:14px 0 30px}.lb{display:block;text-decoration:none;color:#1f2430;text-align:center}.lb img{width:100%;height:auto;aspect-ratio:2/3;object-fit:cover;border-radius:6px;box-shadow:0 6px 16px -8px rgba(16,24,40,.4)}.lb b{display:block;margin-top:8px;font-size:15px}.lb small{color:#667085}h1{text-align:center}</style>
</head><body>
<header class="top"><a class="brand" href="/"><span style="color:#7a1f2b">ব</span><span style="color:#f28c1e">ই</span> <span style="color:#d92d2d">জং</span><span style="color:#111">শ</span><span style="color:#7a1f2b">ন</span><small>BOIJUNCTION.COM</small></a><a class="back" href="/#books">← দোকানে যান</a></header>
<main>
<h1>${AUTHOR}-এর বই</h1>
<p class="lead">${AUTHOR} বাংলাদেশের একজন লেখক ও রেডিও জকি। থ্রিলার, রোমান্টিক উপন্যাস, ঐতিহাসিক কাহিনি ও কবিতা মিলিয়ে তাঁর বই এখানে এক জায়গায়। প্রতিটি বই লেখকের অটোগ্রাফসহ সরাসরি আপনার ঠিকানায় পৌঁছে যায়। ৩,০০০ টাকার বই কিনলে ডেলিভারি ফ্রি।</p>
${groups.map((g) => `<h2>${esc(g)}</h2><div class="lg">${printed.filter((b) => b.genre === g).map(card).join("")}</div>`).join("\n")}
<p style="text-align:center"><a class="btn gold" href="/#books">কার্টে নিয়ে অর্ডার করুন</a> <a class="btn" href="${AUTHOR_SITE}/" rel="noopener">লেখকের নিজস্ব সাইট</a></p>
</main>
<footer>© বই জংশন (Boi Junction)। সর্বস্বত্ব সংরক্ষিত। · লেখক: <a href="${AUTHOR_SITE}/" rel="noopener">${AUTHOR}</a> · <a href="/#books">সব বই</a></footer>
</body></html>`;
  fs.writeFileSync(path.join(dir, "index.html"), html);
})();


/* sitemap.xml: হোমপেজ + লেখার পাতা + বইয়ের পাতা */
const dirs = (d) => (fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d)).filter((n) => fs.existsSync(path.join(root, d, n, "index.html"))).sort() : []);
const urls = [SITE + "/", SITE + "/arif-khandaker-books/", ...all.map((b) => `${SITE}/b/${b.slug}/`)];
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${new Date().toISOString().slice(0,10)}</lastmod></url>`).join("\n")}\n</urlset>\n`);
console.log("sitemap.xml হালনাগাদ:", urls.length, "টি ঠিকানা");

/* হোমপেজে সব বইয়ের সাধারণ লিংক-তালিকা + ItemList (গুগল সহজে সব বইয়ের পাতা খুঁজে পায়) */
{
  const ip = path.join(root, "index.html");
  let h = fs.readFileSync(ip, "utf8");
  const items = all.map((b) => `<li><a href="/b/${b.slug}/">${esc(b.title)}</a>${b.genre ? " <small>" + esc(b.genre) + "</small>" : ""}${b.ebook ? " <em class=\"bj-eb\">ইবুক</em>" : ""}</li>`).join("");
  const ld = { "@context": "https://schema.org", "@type": "ItemList", name: "বই জংশন — আরিফ খন্দকারের সব বই", itemListElement: all.map((b, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/b/${b.slug}/`, name: b.title })) };
  const block = `<!--BJ-LIST-START-->\n    <section class="section section-dark bj-all" id="all-books"><div class="container"><h2>আরিফ খন্দকারের সব বই — বই জংশন</h2><p>বই জংশনে পাবেন আরিফ খন্দকারের উপন্যাস, থ্রিলার, গল্প ও কবিতার বই। যেকোনো বইয়ের নামে চাপ দিয়ে বিস্তারিত দেখুন।</p><ul class="bj-all-list">${items}</ul></div></section>\n    <script type="application/ld+json">${JSON.stringify(ld)}</script>\n    <!--BJ-LIST-END-->`;
  h = h.replace(/<!--BJ-LIST-START-->[\s\S]*?<!--BJ-LIST-END-->/, () => block);
  fs.writeFileSync(ip, h);
}

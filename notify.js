/* অ্যাডমিনের জন্য নতুন অর্ডারের বিজ্ঞপ্তি।
   সাধারণ দর্শকের ফোনে কিছুই লোড হয় না: শুধু যে ব্রাউজারে /admin/ দিয়ে একবার ঢোকা হয়েছে, সেখানেই চলে। */
(function () {
  var on = false;
  try { on = localStorage.getItem("bj_admin") === "1"; } catch (e) {}
  if (!on || !window.AK_FIREBASE) return;
  var BN = "০১২৩৪৫৬৭৮৯", bn = function (s) { return String(s).replace(/\d/g, function (d) { return BN[d]; }); };
  (async function () {
    try {
      var B = "https://www.gstatic.com/firebasejs/10.12.2/";
      var m = await Promise.all([import(B + "firebase-app.js"), import(B + "firebase-auth.js"), import(B + "firebase-firestore.js")]);
      var app = m[0].initializeApp(window.AK_FIREBASE), au = m[1].getAuth(app), db = m[2].getFirestore(app), fs = m[2];
      var bar = null, last = -1, unsub = null;
      function show(n, newest) {
        if (!bar) {
          if (!document.getElementById("bj-alert-css")) { var st = document.createElement("style"); st.id = "bj-alert-css"; st.textContent = ".bj-alert{position:fixed;left:12px;right:12px;top:10px;z-index:9999;display:block;padding:13px 16px;border-radius:12px;background:#c9a45c;color:#1a1508;font-weight:600;font-size:15.5px;line-height:1.5;text-align:center;text-decoration:none;box-shadow:0 8px 28px rgba(0,0,0,.5)}.bj-alert[hidden]{display:none}"; document.head.appendChild(st); }
          bar = document.createElement("a");
          bar.className = "bj-alert"; bar.href = "/admin/";
          bar.setAttribute("role", "status");
          document.body.appendChild(bar);
        }
        bar.hidden = n === 0;
        if (!n) return;
        var who = newest && newest.name ? " · সর্বশেষ: " + String(newest.name).slice(0, 24) : "";
        bar.textContent = "🔔 " + bn(n) + "টি নতুন অর্ডার এসেছে" + who + " — দেখুন →";
        if (last >= 0 && n > last) {
          try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {}
          try { if ("Notification" in window && Notification.permission === "granted") new Notification("🔔 বই জংশন: নতুন অর্ডার", { body: bn(n) + "টি অর্ডার অপেক্ষায়" + who, icon: "/icon-192.png" }); } catch (e) {}
          try { var ac = new (window.AudioContext || window.webkitAudioContext)(), o = ac.createOscillator(), g = ac.createGain(); o.connect(g); g.connect(ac.destination); o.frequency.value = 880; g.gain.value = 0.15; o.start(); o.stop(ac.currentTime + 0.35); } catch (e) {}
        }
        last = n;
        document.title = "(" + bn(n) + ") " + document.title.replace(/^\([^)]*\)\s*/, "");
      }
      m[1].onAuthStateChanged(au, async function (u) {
        if (unsub) { unsub(); unsub = null; }
        if (!u) return;
        var ok = false;
        try { ok = (await fs.getDoc(fs.doc(db, "admins", u.uid))).exists(); } catch (e) {}
        if (!ok) return;
        unsub = fs.onSnapshot(
          fs.query(fs.collection(db, "orders"), fs.where("status", "==", "new"), fs.limit(100)),
          function (snap) {
            var newest = null, t = -1;
            snap.docs.forEach(function (d) { var x = d.data(), ms = x.createdAt && x.createdAt.toMillis ? x.createdAt.toMillis() : 0; if (ms >= t) { t = ms; newest = x; } });
            show(snap.size, newest);
          },
          function () {}
        );
      });
    } catch (e) {}
  })();
})();

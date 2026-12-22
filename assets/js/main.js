(function () {
  var S = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var playIcon = '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>';

  // ticker (two copies so the loop is seamless)
  var tk = $("[data-ticker]");
  if (tk && S.ticker) {
    var words = S.ticker.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("");
    tk.innerHTML = words + words;
  }

  // stats
  var st = $("[data-stats]");
  if (st) st.innerHTML = (S.stats || []).map(function (s) {
    return '<li class="reveal"><strong>' + esc(s.value) + "</strong><span>" + esc(s.label) + "</span></li>";
  }).join("");

  // tabs + video groups
  var tabsEl = $("[data-tabs]"), panelsEl = $("[data-panels]");
  var videos = S.videos || [];
  function logoSrc(brand) {
    var f = (S.logoFiles || {})[brand]; if (f) return { src: f, remote: "" };
    var h = (S.logos || {})[brand];
    return h ? { src: "assets/logos/" + h + ".jpg", remote: "https://unavatar.io/x/" + h } : null;
  }
  function logoDot(brand) {
    var l = logoSrc(brand);
    return '<span class="logo-dot' + (l ? " has-img" : "") + '" aria-hidden="true">' + esc(brand) +
      (l ? '<img src="' + esc(l.src) + '"' + (l.remote ? ' data-remote="' + esc(l.remote) + '"' : "") + ' alt="" loading="lazy">' : "") + "</span>";
  }
  function phoneCard(v, i) {
    var media = (v.poster || v.tiktok)
      ? '<span class="fallback" aria-hidden="true">' + esc(v.brand) + '</span><img src="assets/posters/' + esc(v.id) + '.jpg" data-remote="' + esc(v.poster || "") + '" alt="" loading="lazy" referrerpolicy="no-referrer">'
      : v.src ? '<video src="' + esc(v.src) + '#t=0.5" muted playsinline preload="metadata" aria-hidden="true"></video>' : "";
    return '<li class="phone reveal">' +
      logoDot(v.brand) +
      '<div class="phone-frame"><button class="phone-btn" type="button" data-play="' + i + '" aria-label="Play ' + esc(v.brand + ": " + v.title) + '">' + media + playIcon + "</button>" +
      (v.duration ? '<span class="dur" aria-hidden="true">' + esc(v.duration) + "</span>" : "") + "</div>" +
      '<div class="phone-meta"><b>' + esc(v.title) + "</b>" + (v.note ? "<small>" + esc(v.note) + "</small>" : "") + "</div></li>";
  }
  function emptyCard() {
    return '<li class="phone empty reveal"><div class="phone-frame"><div class="empty-label"><b>Coming soon</b><span>New video landing here</span></div></div></li>';
  }
  // videos, grouped by format (tabs only if `tabs` is set in the data)
  function groupHtml(g, inTab) {
    var list = [];
    videos.forEach(function (v, idx) { if (v.group === g.key && (!inTab || v.tab === inTab)) list.push(phoneCard(v, idx)); });
    if (!list.length) for (var k = 0; k < (g.slots || 0); k++) list.push(emptyCard());
    if (!list.length) return "";
    return '<div class="group"><h3 class="pill-title">' + esc(g.label) + '</h3><ul class="phones">' + list.join("") + "</ul></div>";
  }
  if (panelsEl && !(S.tabs && S.tabs.length > 1)) {
    if (tabsEl) tabsEl.remove();
    panelsEl.innerHTML = (S.groups || []).map(function (g) { return groupHtml(g); }).join("");
  } else if (tabsEl && panelsEl) {
    tabsEl.innerHTML = S.tabs.map(function (t, i) {
      return '<button class="tab" role="tab" id="tab-' + t.key + '" aria-controls="panel-' + t.key + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(t.label) + "</button>";
    }).join("");
    panelsEl.innerHTML = S.tabs.map(function (t, i) {
      var html = (S.groups || []).filter(function (g) { return g.tab === t.key; }).map(function (g) { return groupHtml(g, t.key); }).join("");
      return '<div class="panel" role="tabpanel" id="panel-' + t.key + '" aria-labelledby="tab-' + t.key + '"' + (i ? " hidden" : "") + ">" + html + "</div>";
    }).join("");
    var tabs = [].slice.call(tabsEl.querySelectorAll(".tab"));
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        $("#" + t.getAttribute("aria-controls")).hidden = !on;
      });
      revealNow(panelsEl);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!n) return;
        var next = tabs[(i + n + tabs.length) % tabs.length];
        next.focus(); select(next);
      });
    });
  }

  // brands
  var br = $("[data-brands]");
  if (br) br.innerHTML = (S.brands || []).map(function (b) {
    var l = logoSrc(b);
    return "<li>" + (l ? '<img src="' + esc(l.src) + '"' + (l.remote ? ' data-remote="' + esc(l.remote) + '"' : "") + ' alt="" width="28" height="28" loading="lazy">' : "") + esc(b) + "</li>";
  }).join("");

  // images (thumbnails, logos): own copy first, then X's copy, then the brand tile
  [].forEach.call(document.querySelectorAll("img[data-remote]"), function (img) {
    img.addEventListener("error", function () {
      var r = img.getAttribute("data-remote");
      if (r && img.src.indexOf(r) === -1) { img.src = r; return; }
      var p = img.parentNode; img.remove(); if (p && p.classList) p.classList.remove("has-img");
    });
  });

  // results
  var rs = $("[data-results]");
  if (rs) {
    var shots = S.results || [];
    rs.innerHTML = shots.length
      ? shots.map(function (r) { return '<figure class="shot reveal"><img src="' + esc(r.img) + '" alt="' + esc(r.caption || "Analytics screenshot") + '" loading="lazy">' + (r.caption ? "<figcaption>" + esc(r.caption) + "</figcaption>" : "") + "</figure>"; }).join("")
      : [1, 2, 3, 4].map(function () { return '<div class="shot-empty reveal"><p><b>Analytics</b>Screenshot coming soon</p></div>'; }).join("");
  }

  // brand quotes
  var qs = $("[data-quotes]");
  if (qs) qs.innerHTML = (S.quotes || []).map(function (q) {
    return '<li class="quote reveal"><p class="q">“' + esc(q.text) + '”</p><p class="by"><a href="' + esc(q.url) + '" target="_blank" rel="noopener">' + esc(q.by) + "</a> " + esc(q.about) + "</p></li>";
  }).join("");

  // niche line and package add-ons
  var ni = $("[data-niches]");
  if (ni && S.niches) ni.innerHTML = S.niches.map(function (n) { return "<span>" + esc(n) + "</span>"; }).join("");
  var ad = $("[data-addons]"); if (ad) ad.textContent = S.addons || "";

  // packages
  var pk = $("[data-packages]");
  if (pk) pk.innerHTML = (S.packages || []).map(function (p) {
    return '<li class="reveal"><h3>' + esc(p.title) + "</h3><p>" + esc(p.line) + "</p></li>";
  }).join("");

  // tools
  var tl = $("[data-tools]");
  if (tl && S.tools) tl.innerHTML = "<b>Tools</b> " + S.tools.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");

  // process
  var pr = $("[data-process]");
  if (pr) pr.innerHTML = (S.process || []).map(function (p) { return '<li class="reveal"><h3>' + esc(p.title) + "</h3><p>" + esc(p.line) + "</p></li>"; }).join("");

  // about
  var ab = $("[data-about]");
  if (ab) ab.innerHTML = (S.about || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  var af = $("[data-aff]");
  if (af && S.affiliate) af.textContent = "Affiliate for " + S.affiliate.now + " · Previously " + S.affiliate.before;

  // contact
  [].forEach.call(document.querySelectorAll("[data-mail]"), function (a) { a.href = "mailto:" + S.email; });
  [].forEach.call(document.querySelectorAll("[data-mailtext]"), function (el) { el.textContent = S.email; });
  var ICONS = {"X":"M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z","TikTok":"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z","Instagram":"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"};
  var socialHtml = (S.socials || []).map(function (s) {
    var p = ICONS[s.label];
    return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="Dolapo on ' + esc(s.label) + '">' +
      (p ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>' : esc(s.label)) + "</a></li>";
  }).join("");
  [].forEach.call(document.querySelectorAll("[data-socials]"), function (ul) { ul.innerHTML = socialHtml; });
  var toast = $("[data-toast]"), tt;
  function say(m) { toast.textContent = m; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove("show"); }, 2200); }
  var cp = $("[data-copy]");
  if (cp) cp.addEventListener("click", function () {
    var done = function () { say("Email copied"); };
    if (navigator.clipboard) navigator.clipboard.writeText(S.email).then(done, function () { say(S.email); });
    else say(S.email);
  });
  var yr = $("[data-year]"); if (yr) yr.textContent = new Date().getFullYear();

  // video player
  var player = $("[data-player]"), box = $("[data-box]"), plink = $("[data-plink]"), lastBtn = null;
  function tweetId(u) { var m = /status\/(\d+)/.exec(u || ""); return m ? m[1] : ""; }
  function openPlayer(i, btn) {
    var v = videos[i]; if (!v) return;
    lastBtn = btn;
    function showX() {
      if (v.tiktok) {
        box.className = "player-box is-x is-tiktok";
        box.innerHTML = '<iframe src="https://www.tiktok.com/embed/v2/' + esc(v.tiktok) + '" title="' + esc(v.brand + ": " + v.title) + '" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
        return true;
      }
      if (!tweetId(v.url)) return false;
      box.className = "player-box is-x";
      box.innerHTML = '<iframe src="https://platform.twitter.com/embed/Tweet.html?id=' + tweetId(v.url) + '&dnt=true" title="' + esc(v.brand + ": " + v.title) + '" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
      return true;
    }
    if (v.src) {
      box.className = "player-box is-video";
      box.innerHTML = '<video src="' + esc(v.src) + '" poster="assets/posters/' + esc(v.id) + '.jpg" controls autoplay playsinline></video>';
      box.firstChild.addEventListener("error", function () { if (!showX()) box.innerHTML = ""; });
    } else if (!showX()) return;
    plink.hidden = !v.url; if (v.url) { plink.href = v.url; plink.textContent = v.tiktok ? "Open on TikTok ↗" : "Open on X ↗"; }
    player.hidden = false; document.body.style.overflow = "hidden";
    $("[data-close]").focus();
  }
  function closePlayer() {
    box.innerHTML = "";
    player.hidden = true; document.body.style.overflow = "";
    if (lastBtn) lastBtn.focus();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-play]");
    if (b) openPlayer(+b.getAttribute("data-play"), b);
    if (e.target.closest("[data-close]") || e.target === player) closePlayer();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !player.hidden) closePlayer(); });

  // scroll reveal (content stays visible if this never runs)
  function revealNow(root) { [].forEach.call(root.querySelectorAll(".reveal"), function (el) { el.classList.add("in"); }); }
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var sibs = [].slice.call(en.target.parentNode.children);
        en.target.style.transitionDelay = Math.min(sibs.indexOf(en.target), 6) * 60 + "ms";
        en.target.classList.add("in"); io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    [].forEach.call(document.querySelectorAll(".reveal"), function (el) { io.observe(el); });
  }
})();

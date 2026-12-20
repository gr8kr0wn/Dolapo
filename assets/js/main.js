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
    var media = v.poster
      ? '<span class="fallback" aria-hidden="true">' + esc(v.brand) + '</span><img src="assets/posters/' + esc(v.id) + '.jpg" data-remote="' + esc(v.poster) + '" alt="" loading="lazy" referrerpolicy="no-referrer">'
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
  if (tabsEl && panelsEl) {
    tabsEl.innerHTML = (S.tabs || []).map(function (t, i) {
      return '<button class="tab" role="tab" id="tab-' + t.key + '" aria-controls="panel-' + t.key + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(t.label) + "</button>";
    }).join("");
    panelsEl.innerHTML = (S.tabs || []).map(function (t, i) {
      var groups = (S.groups || []).filter(function (g) { return g.tab === t.key; });
      var html = groups.map(function (g) {
        var list = [];
        videos.forEach(function (v, idx) { if (v.tab === t.key && v.group === g.key) list.push(phoneCard(v, idx)); });
        if (!list.length) for (var k = 0; k < (g.slots || 3); k++) list.push(emptyCard());
        return '<div class="group"><h3 class="pill-title">' + esc(g.label) + '</h3><ul class="phones">' + list.join("") + "</ul></div>";
      }).join("");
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
  var mail = $("[data-mail]");
  if (mail) mail.href = "mailto:" + S.email;
  var mt = $("[data-mailtext]"); if (mt) mt.textContent = S.email;
  var so = $("[data-socials]");
  if (so) so.innerHTML = (S.socials || []).map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a></li>"; }).join("");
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
    plink.hidden = !v.url; if (v.url) plink.href = v.url;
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

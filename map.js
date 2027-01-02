/* Heading: the map of a working title.
   Drawn fresh each time from the student's choices, so no two are the same and none is kept.
   Needs words.js and gallery.js loaded first. */
(function () {
  var W = window.WHERE, G = window.GALLERY || { pictures: [] };
  var SW = 1400, SH = 1040, CX = 700, CY = 480;
  var STOP = ' about after again also because before being between could every first from have into just like make more most much only other over same should some still such than that their them then there these they thing things this those through very what when where which while with would your yours photograph photographs photography ';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function shuffle(a, R) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function stems(text) {
    return (' ' + String(text).toLowerCase().replace(/[^a-z\u00c0-\u024f\s-]/g, ' ') + ' ').split(/[\s-]+/)
      .filter(function (w) { return w.length >= 4 && STOP.indexOf(' ' + w + ' ') < 0; })
      .map(function (w) { return w.replace(/(ies)$/, 'y').replace(/(es|s|ing|ed)$/, '').slice(0, 7); });
  }
  function shares(a, b) { var sa = stems(a), sb = stems(b); return sa.some(function (x) { return x.length >= 4 && sb.indexOf(x) >= 0; }); }
  function find(key, id) { return (W[key] || []).filter(function (e) { return e.id === id; })[0]; }
  function credits() { return (W.tray && W.tray.credits) || {}; }

  /* ---------- What goes on the map ---------- */
  function build(mine, kept, R) {
    var ctx = mine.ctx; if (!ctx) return null;
    var used = [mine.myTitle, mine.mySub, mine.q1, mine.q2, mine.q3, mine.intr && mine.intr.q, mine.intr && mine.intr.answer, mine.tryit && mine.tryit.yes ? mine.tryit.t : '']
      .concat((kept || []).map(function (k) { return k.t + ' ' + (k.s || ''); })).join(' ').toLowerCase();
    var isUsed = function (w) { var l = String(w).toLowerCase(); return used.indexOf(l) >= 0 || stems(l).some(function (s) { return s.length >= 5 && used.indexOf(s) >= 0; }); };
    var N = [], byId = {}, X = [], C = [], LA = window.HEADING_LOOKAT || {}, met = (mine.met || []).filter(function (w) { return LA[w]; });
    var add = function (n) { N.push(n); byId[n.id] = n; return n; };
    var pick = function (list, k) {
      list = (list || []).filter(Boolean);
      var u = list.filter(isUsed).slice(0, Math.min(3, k));
      /* then words whose notes were opened, so the names have somewhere to hang */
      u = u.concat(list.filter(function (x) { return u.indexOf(x) < 0 && met.indexOf(x) >= 0; }).slice(-2)).slice(0, k);
      var rest = shuffle(list.filter(function (x) { return u.indexOf(x) < 0; }), R);
      return u.concat(rest).slice(0, k);
    };
    var cr = credits()[(mine.myTitle || '').trim()];
    add({ id: 'title', kind: 'title', used: true, html: '<h1>' + esc(mine.myTitle || 'Untitled, for now') + '</h1>' + (mine.mySub ? '<p>' + esc(mine.mySub) + '</p>' : '') + (cr ? '<div class="cr">Title after ' + esc(cr) + '</div>' : '') });
    if (cr) { add({ id: 'k0', kind: 'cred', html: '<i>' + esc(mine.myTitle) + '</i><span>After ' + esc(cr) + '</span>' }); C.push(['k0', 'title']); }

    /* the photographs: where the student began, and any of their own */
    var pics = (ctx.pics || []).map(function (f) { return G.pictures.filter(function (p) { return p.file === f; })[0]; }).filter(Boolean);
    pics.forEach(function (p, i) {
      add({ id: 'p' + i, kind: 'photo', used: true, pic: p, parent: 'title',
        html: '<img alt="" src="' + esc(p.file.replace('gallery/', 'gallery/t/')) + '">Begun from ' + esc(p.name) + ', ' + p.year });
    });
    own.forEach(function (o, i) {
      add({ id: 'o' + i, kind: 'photo', own: true, used: true, oi: i, parent: o.chip ? null : 'title',
        html: '<button type="button" class="ox" data-ox="' + i + '" aria-label="Remove this photograph">×</button><img alt="" src="' + o.url + '">' +
          '<span class="cap" contenteditable="true" data-cap="' + i + '" data-ph="Add a caption, or who made it">' + esc(o.caption) + '</span>' +
          '<button type="button" class="olink" data-olink="' + i + '">' + (o.chip ? 'Linked to ' + esc(o.chipLabel || 'a chip') + ' (change)' : 'Link to a chip') + '</button>' });
    });

    /* the chosen chips and what they open up */
    var chips = [];
    var chipFor = {};
    [['subjects', 'What you photograph'], ['methods', 'How you work'], ['ideas', 'What it’s about']].forEach(function (col) {
      (ctx[col[0]] || []).forEach(function (id) { var e = find(col[0], id); if (e) chips.push({ e: e, key: col[0], label: col[1] }); });
    });
    chips = chips.slice(0, 5);
    chips.forEach(function (c, b) {
      var cid = 'c' + b;
      chipFor[c.e.id] = cid;
      add({ id: cid, kind: 'chip', chipId: c.e.id, chipLabel: c.e.label, b: b, L: 1, parent: 'title', used: true, html: '<small>' + c.label + '</small>' + esc(c.e.label) });
      var l2 = pick(c.key === 'ideas' ? [c.e.noun].concat(c.e.ways || []) : c.e.s, chips.length > 3 ? 4 : 5);
      var l2ids = l2.map(function (w, i) { var id = cid + 'a' + i; add({ id: id, text: w, b: b, L: 2, parent: cid, used: isUsed(w) }); return id; });
      var l3 = pick(c.key === 'ideas' ? c.e.titles : c.e.think, chips.length > 3 ? 3 : 4);
      var l3ids = l3.map(function (w, i) { var id = cid + 'b' + i; add({ id: id, kind: 'think', text: w, b: b, L: 3, parent: l2ids[Math.floor(R() * l2ids.length)], used: isUsed(w) }); return id; });
      if (c.e.history) {
        var sents = c.e.history.split(/(?<=\.)\s+/).filter(function (s) { return s.length < 150; });
        shuffle(sents, R).slice(0, 2).forEach(function (s, i) { add({ id: cid + 'h' + i, kind: 'hist', text: s, b: b, L: 4, parent: l3ids[Math.floor(R() * l3ids.length)] || l2ids[0] }); });
      }
    });

    /* names they've met: one from each of the last few notes they opened, hung on its word, or on the title if the word isn't here */
    var named = [];
    met.slice(-5).forEach(function (w, i) {
      var nm = shuffle(LA[w].split(', '), R).filter(function (x) { return named.indexOf(x) < 0; })[0]; if (!nm) return;
      named.push(nm);
      var on = N.filter(function (n) { return n.L >= 2 && n.L <= 3 && n.text === w; })[0];
      add({ id: 'l' + i, kind: 'look', parent: on ? on.id : 'title', html: '<small>' + (on ? 'Look at' : esc(w) + ': look at') + '</small>' + esc(nm) });
    });

    /* the student's own words */
    var notes = [];
    if (mine.intr && mine.intr.q) notes.push({ id: 'n0', h: 'Interrupted by', t: mine.intr.q + ((mine.intr.answer || '').trim() ? '\n“' + mine.intr.answer.trim() + '”' : '') });
    if ((mine.q1 || '').trim()) notes.push({ id: 'n1', h: 'Next', t: mine.q1.trim() });
    /* an experiment from Something to try, only if they said they'd try it */
    var tr = mine.tryit && mine.tryit.yes ? mine.tryit : null;
    if (tr) notes.push({ id: 'n4', h: 'Going to try', t: tr.t + (tr.wi ? ' ' + tr.wi : ''), by: tr.a || '' });
    if ((mine.q2 || '').trim()) notes.push({ id: 'n2', h: 'A question', t: mine.q2.trim() });
    if ((mine.q3 || '').trim()) notes.push({ id: 'n3', h: 'Support', t: mine.q3.trim() });
    notes.forEach(function (n) { add({ id: n.id, kind: 'note', used: true, parent: 'title', note: n.t, html: '<b>' + n.h + '</b>' + esc(n.t).replace(/\n/g, '<br>') + (n.by ? '<br>(after ' + esc(n.by) + ')' : '') }); });

    /* threads between shared ideas: across branches, from notes, and from photographs */
    var words = N.filter(function (n) { return n.L >= 2 && n.L <= 3; });
    var cand = [];
    for (var i = 0; i < words.length; i++) for (var j = i + 1; j < words.length; j++) {
      var a = words[i], c2 = words[j];
      if (a.b !== c2.b && shares(a.text, c2.text)) cand.push([a.id, c2.id, (a.used ? 2 : 0) + (c2.used ? 2 : 0) + R()]);
    }
    notes.forEach(function (n) { words.forEach(function (w) { if (shares(n.t, w.text)) cand.push([n.id, w.id, 3 + R()]); }); });
    own.forEach(function (o, i) { if (o.chip && chipFor[o.chip]) byId['o' + i].parent = chipFor[o.chip]; else byId['o' + i].parent = 'title'; });
    N.filter(function (n) { return n.kind === 'photo' && n.pic; }).forEach(function (p) {
      var rd = (p.pic.s || []).concat(p.pic.ideas || [], p.pic.more || []);
      words.forEach(function (w) { if (rd.some(function (r) { return r.toLowerCase() === w.text.toLowerCase() || shares(r, w.text); })) cand.push([p.id, w.id, 2.5 + R()]); });
    });
    cand.sort(function (a, b) { return b[2] - a[2]; });
    var per = {};
    cand.forEach(function (e) { if (X.length >= 14) return; if ((per[e[0]] || 0) >= 3 || (per[e[1]] || 0) >= 3) return; X.push([e[0], e[1]]); per[e[0]] = (per[e[0]] || 0) + 1; per[e[1]] = (per[e[1]] || 0) + 1; });

    /* where some of the words come from: credited statements and terms that share a word */
    var crs = credits(), k = 1, takenC = {};
    shuffle(Object.keys(crs), R).forEach(function (phrase) {
      if (k > 3 || phrase === (mine.myTitle || '').trim()) return;
      var hit = shuffle(words.concat(N.filter(function (n) { return n.kind === 'note'; })), R).filter(function (w) { return !takenC[w.id] && shares(phrase, w.text || w.note); })[0];
      if (!hit) return;
      takenC[hit.id] = 1; var id = 'k' + k++;
      add({ id: id, kind: 'cred', html: '<i>' + esc(phrase) + '</i><span>After ' + esc(crs[phrase]) + '</span>' });
      C.push([id, hit.id]);
    });
    return { N: N, byId: byId, X: X, C: C, branches: chips.length };
  }

  /* ---------- Drawing ---------- */
  var M = null, stage = null, svg = null, timers = [], seed = 7, own = [], last = null, linking = -1;
  var ANG = { 1: [-90], 2: [-155, -25], 3: [-150, -30, 92], 4: [-150, -30, 40, 140], 5: [-155, -90, -25, 45, 135] };

  function place(R) {
    var N = M.N, byId = M.byId, j = function (a) { return (R() - .5) * a; };
    var base = ANG[Math.max(1, Math.min(5, M.branches))] || ANG[3], radius = { 1: 205, 2: 330, 3: 450, 4: 560 }, count = {}, seen = {};
    N.forEach(function (n) { if (n.L) { var key = n.b + ':' + n.L; count[key] = (count[key] || 0) + 1; } });
    var notePos = [[-330, 200], [310, 180], [-90, 340], [200, 330], [-340, -210]], credPos = [[0, -440], [-610, -40], [600, -220], [540, 380]], ni = 0, ki = 0, pi = 0, li = 0;
    N.forEach(function (n) {
      if (n.id === 'title') { n.x = CX - n.w / 2; n.y = CY - n.h / 2; n.r = j(2); return; }
      if (n.kind === 'photo') {
        if (!n.own) { n.x = CX - n.w / 2 + (pi ? 170 : 0) + j(20); n.y = CY + 72 + j(10); pi++; }
        else { n.x = CX - n.w / 2 + (n.oi ? 95 : -95) + j(30); n.y = CY - 340 + j(30); }
        n.r = j(5); return;
      }
      if (n.L) {
        var key = n.b + ':' + n.L, i = (seen[key] = (seen[key] || 0) + 1) - 1, m = count[key];
        var span = n.L === 1 ? 0 : (n.L === 2 ? 62 : n.L === 3 ? 56 : 44);
        if (M.branches > 3) span *= .8;
        var a = (base[n.b] + (m > 1 ? (i / (m - 1) - .5) * span : 0) + j(10)) * Math.PI / 180, r = radius[n.L] + j(60);
        n.x = CX + Math.cos(a) * r * 1.28 - n.w / 2; n.y = CY + Math.sin(a) * r * .86 - n.h / 2; n.r = j(n.kind === 'chip' ? 4 : 7); return;
      }
      if (n.kind === 'note') { var p = notePos[ni++ % 5]; n.x = CX + p[0] + j(60) - n.w / 2; n.y = CY + p[1] + j(40); n.r = j(6); return; }
      if (n.kind === 'look') {
        var P0 = byId[n.parent], px = P0.x + P0.w / 2 - CX, py = P0.y + P0.h / 2 - CY, far = n.parent === 'title';
        if (far) { var la = (-60 + 130 * li++) * Math.PI / 180; px = Math.cos(la) * 330; py = Math.sin(la) * 230; }
        n.x = CX + px + (far ? 0 : (px < 0 ? -95 : 95)) + j(30) - n.w / 2; n.y = CY + py + (far ? 0 : (py < 0 ? -48 : 48)) + j(20) - n.h / 2; n.r = j(5); return;
      }
      if (n.kind === 'cred') { var q = credPos[ki++ % 4]; n.x = CX + q[0] + j(50) - n.w / 2; n.y = CY + q[1] + j(40); n.r = j(3); }
    });
    var clamp = function (n) { n.x = Math.max(10, Math.min(SW - 10 - n.w, n.x)); n.y = Math.max(10, Math.min(SH - 10 - n.h, n.y)); };
    for (var it = 0; it < 700; it++) {
      var moved = false;
      for (var a1 = 0; a1 < N.length; a1++) for (var b1 = a1 + 1; b1 < N.length; b1++) {
        var P = N[a1], Q = N[b1], pad = 14;
        var ox = Math.min(P.x + P.w, Q.x + Q.w) - Math.max(P.x, Q.x) + pad, oy = Math.min(P.y + P.h, Q.y + Q.h) - Math.max(P.y, Q.y) + pad;
        if (ox > 0 && oy > 0) { moved = true;
          var dx = (Q.x + Q.w / 2) - (P.x + P.w / 2), dy = (Q.y + Q.h / 2) - (P.y + P.h / 2);
          var pf = P.id === 'title' ? 0 : 1, qf = Q.id === 'title' ? 0 : 1, s = pf + qf || 1;
          if (ox < oy) { var mx = ox / s * (dx < 0 ? -1 : 1); P.x -= mx * pf; Q.x += mx * qf; }
          else { var my = oy / s * (dy < 0 ? -1 : 1); P.y -= my * pf; Q.y += my * qf; }
        }
      }
      N.forEach(function (n) { if (n.id !== 'title') clamp(n); });
      if (!moved) break;
    }
    var bx0 = Math.min.apply(null, N.map(function (n) { return n.x; })), bx1 = Math.max.apply(null, N.map(function (n) { return n.x + n.w; }));
    var by0 = Math.min.apply(null, N.map(function (n) { return n.y; })), by1 = Math.max.apply(null, N.map(function (n) { return n.y + n.h; }));
    var sx = SW / 2 - (bx0 + bx1) / 2, sy = SH / 2 - (by0 + by1) / 2;
    N.forEach(function (n) { n.x += sx; n.y += sy; clamp(n); });
    N.forEach(function (n) {
      n.el.style.left = n.x + 'px'; n.el.style.top = n.y + 'px'; n.el.style.transform = 'rotate(' + n.r.toFixed(1) + 'deg)';
    });
    var mid = function (n) { return [n.x + n.w / 2, n.y + 4]; }, ctr = function (n) { return [n.x + n.w / 2, n.y + n.h / 2]; };
    var slack = function (a, b, sag) {
      var mx2 = (a[0] + b[0]) / 2, my2 = (a[1] + b[1]) / 2, len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return 'M' + a[0].toFixed(1) + ',' + a[1].toFixed(1) + ' Q' + (mx2 + (R() - .5) * len * .15).toFixed(1) + ',' + (my2 + len * sag).toFixed(1) + ' ' + b[0].toFixed(1) + ',' + b[1].toFixed(1);
    };
    var out = '';
    N.forEach(function (n) { if (!n.parent) return; var p = byId[n.parent];
      out += '<path class="t' + (n.used && p.used ? ' used' : '') + '" data-a="' + n.id + '" data-b="' + p.id + '" d="' + slack(ctr(p), mid(n), .08) + '"/>'; });
    M.X.forEach(function (e) { out += '<path class="x" data-a="' + e[0] + '" data-b="' + e[1] + '" d="' + slack(ctr(byId[e[0]]), ctr(byId[e[1]]), .12) + '"/>'; });
    M.C.forEach(function (e) { out += '<path class="c" data-a="' + e[0] + '" data-b="' + e[1] + '" d="' + slack(ctr(byId[e[0]]), ctr(byId[e[1]]), .1) + '"/>'; });
    svg.innerHTML = out;
  }

  function grow() {
    timers.forEach(clearTimeout); timers = [];
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var N = M.N, paths = [].slice.call(svg.querySelectorAll('path'));
    var order = N.filter(function (n) { return n.id === 'title'; })
      .concat(N.filter(function (n) { return n.kind === 'photo' && n.used; }), N.filter(function (n) { return n.L === 1; }));
    [2, 3, 4].forEach(function (L) {
      var by = [0, 1, 2, 3, 4].map(function (b) { return N.filter(function (n) { return n.L === L && n.b === b; }); }), more = true, k = 0;
      while (more) { more = false; by.forEach(function (list) { if (list[k]) { order.push(list[k]); more = true; } }); k++; }
    });
    order = order.concat(N.filter(function (n) { return n.kind === 'photo' && !n.used; }), N.filter(function (n) { return n.kind === 'look'; }), N.filter(function (n) { return n.kind === 'note'; }), N.filter(function (n) { return n.kind === 'cred'; }));
    N.forEach(function (n) { n.el.style.transition = 'none'; n.el.style.opacity = 0; n.el.style.transform = 'rotate(' + n.r.toFixed(1) + 'deg) translateY(-8px) scale(.94)'; });
    paths.forEach(function (p) { p.style.transition = 'none'; if (p.classList.contains('t')) { var len = p.getTotalLength(); p.style.strokeDasharray = len; p.style.strokeDashoffset = len; } else p.style.opacity = 0; });
    var t = 200;
    order.forEach(function (n) {
      t += n.id === 'title' ? 0 : (n.L === 1 || n.kind === 'photo') ? 520 : (n.kind === 'note' || n.kind === 'cred') ? 420 : 230;
      var p = paths.filter(function (q) { return q.classList.contains('t') && q.dataset.a === n.id; })[0];
      if (p) timers.push(setTimeout(function () { p.style.transition = 'stroke-dashoffset .6s ease-out'; p.style.strokeDashoffset = 0; }, Math.max(0, t - 420)));
      if (n.kind === 'cred' || n.kind === 'photo') paths.forEach(function (q) { if (q.classList.contains('c') && q.dataset.a === n.id) timers.push(setTimeout(function () { q.style.transition = 'opacity .8s'; q.style.opacity = ''; }, t + 200)); });
      timers.push(setTimeout(function () { n.el.style.transition = 'opacity .5s, transform .5s'; n.el.style.opacity = 1; n.el.style.transform = 'rotate(' + n.r.toFixed(1) + 'deg)'; }, t));
    });
    var xs = paths.filter(function (q) { return q.classList.contains('x'); });
    xs.forEach(function (q, i) { timers.push(setTimeout(function () { q.style.transition = 'opacity .9s'; q.style.opacity = ''; }, t + 500 + i * 260)); });
    timers.push(setTimeout(function () { paths.forEach(function (q) { q.style.strokeDasharray = ''; q.style.strokeDashoffset = ''; q.style.opacity = ''; q.style.transition = ''; }); N.forEach(function (n) { n.el.style.transition = ''; }); }, t + 500 + xs.length * 260 + 1200));
  }

  function fit() { if (!stage) return; var w = stage.parentNode.clientWidth, s = Math.min(1, w / SW); stage.style.transform = 'scale(' + s + ')'; stage.parentNode.style.height = (SH * s + 10) + 'px'; }

  function render(mine, kept, newSeed, still) {
    last = [mine, kept]; linking = -1;
    if (newSeed) seed = Math.floor(Math.random() * 1e6) + 1;
    var R = rnd(seed);
    M = build(mine, kept, R);
    stage = document.getElementById('mapStage');
    stage.innerHTML = '<svg class="threads" id="mapSvg"></svg>'; svg = document.getElementById('mapSvg');
    if (!M) { stage.innerHTML = '<p class="mapnone">The map is drawn from the words Heading dealt you. Go back to Find, choose from the columns or begin with a photograph, then take a heading on to Decide.</p>'; stage.style.transform = ''; stage.parentNode.style.height = 'auto'; return false; }
    M.N.forEach(function (n) {
      var d = document.createElement('div');
      d.className = 'n ' + (n.kind || '') + (n.used ? ' used' : '') + (n.ref ? ' ref' : '');
      d.innerHTML = n.html || esc(n.text); stage.appendChild(d); n.el = d;
      d.addEventListener('mouseenter', function () {
        stage.classList.add('focus'); d.classList.add('on');
        [].forEach.call(svg.querySelectorAll('path'), function (p) { if (p.dataset.a === n.id || p.dataset.b === n.id) { p.classList.add('on'); M.byId[p.dataset.a].el.classList.add('on'); M.byId[p.dataset.b].el.classList.add('on'); } });
      });
      d.addEventListener('mouseleave', function () { stage.classList.remove('focus'); [].forEach.call(stage.querySelectorAll('.on'), function (e) { e.classList.remove('on'); }); });
    });
    var imgs = [].slice.call(stage.querySelectorAll('img'));
    var go = function () { M.N.forEach(function (n) { n.w = n.el.offsetWidth; n.h = n.el.offsetHeight; }); place(rnd(seed + 1)); fit(); if (!still) grow(); };
    Promise.all(imgs.map(function (im) { return im.complete ? 1 : new Promise(function (r) { im.onload = im.onerror = r; }); })).then(go);
    return true;
  }

  function redraw() { if (last) render(last[0], last[1], false, true); }
  function addFiles(files, say) {
    files = [].slice.call(files || []);
    var bad = files.filter(function (f) { return !/^image\//i.test(f.type) && !/\.(jpe?g|png|webp|gif|avif|heic|heif)$/i.test(f.name); });
    if (bad.length) { say('That isn’t a photograph Heading can use. Please choose an image, such as a JPEG.'); return; }
    var room = 2 - own.length;
    if (room <= 0) { say('There’s room for two photographs. Remove one to add another.'); return; }
    if (files.length > room) say('Only ' + (room === 1 ? 'one more fits' : 'two fit') + ', so the first ' + (room === 1 ? 'one was' : 'two were') + ' added.'); else say('');
    var todo = files.slice(0, room).map(function (f) {
      return new Promise(function (res) {
        var url = URL.createObjectURL(f), im = new Image();
        im.onload = function () {
          var k = Math.min(1, 520 / Math.max(im.naturalWidth, im.naturalHeight)), cv = document.createElement('canvas');
          cv.width = Math.round(im.naturalWidth * k); cv.height = Math.round(im.naturalHeight * k);
          var g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
          res({ url: cv.toDataURL('image/jpeg', .85), caption: '', chip: null });
        };
        im.onerror = function () { URL.revokeObjectURL(url); res(null); };
        im.src = url;
      });
    });
    Promise.all(todo).then(function (r) { var n = r.length; r = r.filter(Boolean); if (r.length < n) say((n > 1 && r.length ? 'One of those' : 'That') + ' couldn’t be opened. Convert it to a JPEG and try again.'); if (!r.length) return; own = own.concat(r); redraw(); });
  }
  document.addEventListener('click', function (e) {
    var st = document.getElementById('mapStage'); if (!st || !st.contains(e.target)) return;
    var x = e.target.closest('[data-ox]'), l = e.target.closest('[data-olink]'), ch = e.target.closest('.n.chip');
    if (x) { own.splice(+x.dataset.ox, 1); redraw(); return; }
    if (l) {
      var i = +l.dataset.olink;
      if (linking === i) { linking = -1; st.classList.remove('linking'); l.textContent = own[i].chip ? 'Linked to ' + (own[i].chipLabel || 'a chip') + ' (change)' : 'Link to a chip'; return; }
      linking = i; st.classList.add('linking'); l.textContent = 'Now tap a chip (or tap here to unlink)'; own[i].chip = null; return;
    }
    if (ch && linking >= 0) {
      var n = M.N.filter(function (q) { return q.el === ch; })[0];
      own[linking].chip = n.chipId; own[linking].chipLabel = n.chipLabel; linking = -1; st.classList.remove('linking'); redraw();
    }
  });
  document.addEventListener('input', function (e) { var c = e.target.closest && e.target.closest('[data-cap]'); if (c) own[+c.dataset.cap].caption = c.textContent.slice(0, 80); });
  document.addEventListener('keydown', function (e) { var c = e.target.closest && e.target.closest('[data-cap]'); if (c && e.key === 'Enter') { e.preventDefault(); c.blur(); } });

  window.HeadingMap = { addFiles: addFiles, ownCount: function () { return own.length; }, render: render, grow: function () { if (M) grow(); }, fit: fit, stop: function () { timers.forEach(clearTimeout); timers = []; } };
  window.addEventListener('resize', fit);
})();

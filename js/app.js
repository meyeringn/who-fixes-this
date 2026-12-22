/* Who Fixes This? — DOM wiring only. Facts come from data.js, logic from core.js, words from i18n.js. */
(function () {
  "use strict";
  var D = window.WFT_DATA, C = window.WFT_CORE, I = window.WFT_I18N;
  var $ = function (s) { return document.querySelector(s); };
  var state = { lang: "en", route: null };

  var ICONS = {
    ramp: '<path d="M3 18h18M3 18l12-7h6v7" /><circle cx="7" cy="8" r="2"/>',
    sidewalk: '<path d="M3 20h18M5 20l3-12h8l3 12M10 8V5h4v3"/><path d="M8 14h8"/>',
    elevator: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M12 3v18M8.5 9l1.5-2 1.5 2M12.5 15l1.5 2 1.5-2"/>',
    bus: '<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M8 21v-3M16 21v-3"/><circle cx="8" cy="15" r=".8"/><circle cx="16" cy="15" r=".8"/>',
    van: '<path d="M2 16V7h12l4 4h4v5H2Z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    hall: '<path d="M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M3 10l9-6 9 6Z"/>',
    screen: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/><path d="m9 9 2 2 4-4"/>',
    court: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-2 6h4L5 7Zm14 0-2 6h4l-2-6Z"/>',
    store: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6Z"/><path d="M10 20v-5h4v5"/>',
    home: '<path d="M3 11 12 4l9 7M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    work: '<rect x="3" y="7" width="18" height="13" rx="1"/><path d="M9 7V5h6v2M3 12h18"/>',
    vote: '<path d="M4 20h16M6 20V10h12v10M9 6l3 3 4-5"/>',
    climate: '<circle cx="12" cy="9" r="3.5"/><path d="M12 2v1.5M5 9H3.5M20.5 9H19M7 4l1 1M17 4l-1 1M3 17c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0M3 21c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0"/>'
  };
  function icon(key, size) {
    var s = size || 32;
    return '<svg class="icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[key] || "") + "</svg>";
  }

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else if (k === "className") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function t() { return I.T[state.lang]; }
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function say(msg) { var s = $("#status"); s.textContent = ""; setTimeout(function () { s.textContent = msg; }, 60); }
  function extLink(href, text) { return el("a", { href: href, text: text }); }

  /* ---------- Language ---------- */
  function applyLang() {
    var L = t();
    document.documentElement.lang = state.lang;
    document.title = L.docTitle;
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      if (typeof L[k] === "string") n.textContent = L[k];
    });
    var b = $("#langBtn");
    b.textContent = L.langBtn;
    b.setAttribute("lang", L.langBtnLang);
    $("#verified").textContent = C.formatDate(D.VERIFIED, state.lang);
    renderTiles();
    if (state.route) renderRoute(false);
  }

  /* ---------- Barrier tiles ---------- */
  function renderTiles() {
    var ul = $("#tiles");
    ul.textContent = "";
    D.ROUTES.forEach(function (r) {
      var b = el("button", { type: "button", className: "tile", "aria-pressed": String(state.route === r.id), "data-route": r.id });
      b.innerHTML = icon(r.icon);
      b.appendChild(el("span", { className: "tile__title", text: r.title[state.lang] }));
      b.appendChild(el("span", { className: "tile__hint", text: r.hint[state.lang] }));
      ul.appendChild(el("li", {}, [b]));
    });
    var v = $("#voting");
    v.textContent = "";
    [[D.VOTING, "vote"], [D.CLIMATE, "climate"]].forEach(function (pair) {
      var V = pair[0], p = el("p", {});
      p.innerHTML = icon(pair[1], 24);
      p.appendChild(el("strong", { text: V.title[state.lang] + ". " }));
      p.appendChild(document.createTextNode(V.body[state.lang] + " "));
      V.links.forEach(function (l, i) {
        if (i) p.appendChild(document.createTextNode(" · "));
        /* Pages in this tool open in place and keep the language; other sites use extLink. */
        if (/^https:/.test(l.url)) p.appendChild(extLink(l.url, l.label));
        else p.appendChild(el("a", { href: l.url + "?lang=" + state.lang, text: l.label[state.lang] }));
      });
      v.appendChild(p);
    });
  }

  /* ---------- Route ---------- */
  function contactCard(id) {
    var c = D.CONTACTS[id], L = t(), lang = state.lang;
    var card = el("div", { className: "contact" });
    card.appendChild(el("p", { className: "contact__name", text: c.name[lang] }));
    var dl = el("ul", { className: "contact__ways" });
    if (c.phone) {
      var li = el("li", {}, [el("span", { className: "way", text: L.call + ": " }), el("a", { href: C.telHref(c.phone), text: c.phone })]);
      if (c.phoneNote) li.appendChild(document.createTextNode(" (" + c.phoneNote[lang] + ")"));
      dl.appendChild(li);
    }
    if (c.phone2) {
      var li2 = el("li", {}, [el("span", { className: "way", text: L.call + ": " }), el("a", { href: C.telHref(c.phone2), text: c.phone2 })]);
      if (c.phone2Note) li2.appendChild(document.createTextNode(" (" + c.phone2Note[lang] + ")"));
      dl.appendChild(li2);
    }
    if (c.tty) dl.appendChild(el("li", {}, [el("span", { className: "way", text: L.tty + ": " }), el("a", { href: C.telHref(c.tty), text: c.tty })]));
    if (c.email) dl.appendChild(el("li", {}, [el("span", { className: "way", text: L.email + ": " }), el("a", { href: "mailto:" + c.email, text: c.email })]));
    if (c.url) dl.appendChild(el("li", {}, [el("span", { className: "way", text: L.website + ": " }), extLink(c.url, c.urlLabel ? c.urlLabel[lang] : c.name[lang])]));
    if (c.url2) dl.appendChild(el("li", {}, [el("span", { className: "way", text: L.website + ": " }), extLink(c.url2, c.url2Label[lang])]));
    if (c.address) dl.appendChild(el("li", {}, [el("span", { className: "way", text: L.address + ": " }), c.address]));
    if (c.hours) dl.appendChild(el("li", {}, [el("span", { className: "way", text: L.hours + ": " }), c.hours[lang]]));
    card.appendChild(dl);
    card.appendChild(el("p", { className: "src" }, [L.source + ": ", extLink(c.source, hostOf(c.source))]));
    return card;
  }
  function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return u; } }

  function deadlineLines(step) {
    var L = t(), incident = $("#incident").value;
    return C.stepDeadlines(D.DEADLINES, step, incident, today()).map(function (d) {
      var name = L.deadlineName[d.key] + ": ";
      var msg;
      if (!d.lastDay) msg = I.fmt(L.deadlineNoDate, { days: d.days });
      else if (d.passed) msg = I.fmt(L.deadlinePassed, { date: C.formatDate(d.lastDay, state.lang) });
      else if (d.daysLeft === 0) msg = I.fmt(L.deadlineToday, { date: C.formatDate(d.lastDay, state.lang) });
      else msg = I.fmt(L.deadlineOpen, { date: C.formatDate(d.lastDay, state.lang), n: d.daysLeft });
      var cls = "deadline" + (d.passed ? " deadline--passed" : (d.lastDay && d.daysLeft <= 14 ? " deadline--soon" : ""));
      return el("p", { className: cls }, [
        el("span", { className: "deadline__flag", "aria-hidden": "true", html: d.passed ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17v.5"/></svg>' : '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>' }),
        el("strong", { text: name }), msg + " ",
        el("a", { href: d.source, className: "src-inline", text: "(" + L.source.toLowerCase() + ")" })
      ]);
    });
  }

  function renderLadder() {
    var r = C.findRoute(D.ROUTES, state.route), L = t(), lang = state.lang;
    var ol = $("#ladder");
    ol.textContent = "";
    r.steps.forEach(function (s, i) {
      var li = el("li", { className: "rung rung--" + s.kind });
      var blade = el("div", { className: "rung__blade" }, [
        el("span", { className: "rung__n", text: I.fmt(L.stepN, { n: i + 1 }) + " · " + L.kind[s.kind] }),
        el("h4", { className: "rung__title", text: s.title[lang] })
      ]);
      li.appendChild(blade);
      li.appendChild(el("p", { text: s.body[lang] }));
      if (s.wait) li.appendChild(el("p", { className: "wait" }, [el("strong", { text: L.wait }), s.wait[lang]]));
      deadlineLines(s).forEach(function (n) { li.appendChild(n); });
      if (s.contacts && s.contacts.length) s.contacts.forEach(function (cid) { li.appendChild(contactCard(cid)); });
      else li.appendChild(el("p", { className: "contact contact--none", text: L.noContact }));
      ol.appendChild(li);
    });
  }

  function renderRoute(moveFocus) {
    var r = C.findRoute(D.ROUTES, state.route), L = t(), lang = state.lang;
    if (!r) return;
    $("#result").hidden = false;
    $("#routeTitle").innerHTML = icon(r.icon, 36);
    $("#routeTitle").appendChild(document.createTextNode(r.title[lang]));
    $("#owner").textContent = r.owner[lang];
    var note = $("#note");
    note.textContent = "";
    if (r.note) {
      var p = el("p", { className: "note" }, [r.note[lang] + " "]);
      (r.noteSources || []).forEach(function (u, i) {
        p.appendChild(el("a", { href: u, className: "src-inline", text: "(" + L.source.toLowerCase() + " " + (i + 1) + ")" }));
        p.appendChild(document.createTextNode(" "));
      });
      note.appendChild(p);
    }
    var rel = $("#related");
    rel.textContent = "";
    (r.related || []).forEach(function (x) { rel.appendChild(el("li", {}, [extLink(x.url, x.label[lang])])); });
    renderLadder();
    var sel = $("#f-step"), keep = sel.value;
    sel.textContent = "";
    r.steps.forEach(function (s, i) { sel.appendChild(el("option", { value: String(i), text: I.fmt(L.stepN, { n: i + 1 }) + ": " + s.title[lang] })); });
    if (keep && Number(keep) < r.steps.length && !moveFocus) sel.value = keep;
    updateLetter();
    if (moveFocus) {
      $("#routeTitle").focus();
      say(I.fmt(L.announceRoute, { title: r.title[lang], n: r.steps.length }));
    }
  }

  function chooseRoute(id) {
    state.route = id;
    document.querySelectorAll(".tile").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.route === id)); });
    history.replaceState(null, "", C.encodeState(state) || location.pathname);
    renderRoute(true);
  }

  /* ---------- Letter ---------- */
  function fields() {
    return {
      where: $("#f-where").value, when: $("#f-when").value, what: $("#f-what").value,
      fix: $("#f-fix").value, name: $("#f-name").value, contact: $("#f-contact").value, caseNo: $("#f-case").value
    };
  }
  function currentStep() {
    var r = C.findRoute(D.ROUTES, state.route);
    return r ? r.steps[Number($("#f-step").value) || 0] : null;
  }
  function updateLetter() {
    var r = C.findRoute(D.ROUTES, state.route), s = currentStep(), L = t();
    if (!r || !s) return;
    var letter = C.buildLetter(r, s, fields(), state.lang);
    $("#letter").value = letter.body;
    $("#letter").dataset.subject = letter.subject;
    var email = C.stepEmail(D.CONTACTS, s);
    $("#mailBtn").href = C.mailtoHref(email, letter.subject, letter.body);
    $("#mailHelp").textContent = email ? I.fmt(L.mailTo, { email: email }) : L.mailNone;
  }

  function wire() {
    $("#tiles").addEventListener("click", function (e) {
      var b = e.target.closest(".tile");
      if (b) chooseRoute(b.dataset.route);
    });
    $("#changeBtn").addEventListener("click", function () {
      var cur = document.querySelector('.tile[data-route="' + state.route + '"]');
      $("#pickTitle").scrollIntoView({ block: "start" });
      (cur || document.querySelector(".tile")).focus();
    });
    $("#langBtn").addEventListener("click", function () {
      state.lang = state.lang === "en" ? "es" : "en";
      history.replaceState(null, "", C.encodeState(state) || location.pathname);
      applyLang();
      say(t().announceLang);
    });
    $("#incident").addEventListener("change", function () {
      if (!$("#f-when").value) $("#f-when").value = $("#incident").value;
      renderLadder();
      updateLetter();
    });
    ["#f-step", "#f-where", "#f-when", "#f-what", "#f-fix", "#f-name", "#f-contact", "#f-case"].forEach(function (id) {
      $(id).addEventListener("input", updateLetter);
      $(id).addEventListener("change", updateLetter);
    });
    $("#mailBtn").addEventListener("click", function () {
      // Keep the person's own edits in the email.
      var email = C.stepEmail(D.CONTACTS, currentStep());
      this.href = C.mailtoHref(email, $("#letter").dataset.subject, $("#letter").value);
    });
    $("#copyBtn").addEventListener("click", function () {
      var text = $("#letter").value;
      var done = function () { say(t().copied); };
      var fail = function () { $("#letter").select(); say(t().copyFail); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fail);
      else fail();
    });
    $("#saveBtn").addEventListener("click", function () {
      var blob = new Blob([$("#letter").dataset.subject + "\n\n" + $("#letter").value + "\n"], { type: "text/plain;charset=utf-8" });
      var a = el("a", { href: URL.createObjectURL(blob), download: t().fileName });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      say(t().saved);
    });
    $("#printBtn").addEventListener("click", function () { window.print(); });
  }

  function init() {
    var st = C.decodeState(location.hash);
    if (st.lang) state.lang = st.lang;
    else if ((navigator.language || "").toLowerCase().indexOf("es") === 0) state.lang = "es";
    if (st.route && C.findRoute(D.ROUTES, st.route)) state.route = st.route;
    $("#incident").max = today();
    $("#f-when").max = today();
    wire();
    applyLang();
    if (state.route) renderRoute(false);
  }
  init();
})();

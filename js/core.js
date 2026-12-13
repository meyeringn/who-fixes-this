/* Who Fixes This? — pure logic, no DOM. Tested with node --test.
   Browser: window.WFT_CORE. Node: require("./core.js"). */
(function (root) {
  "use strict";

  var DAY = 86400000;

  /* Parse "YYYY-MM-DD" as a calendar date (UTC noon avoids time zone edge cases). */
  function parseDate(s) {
    if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
    var p = s.split("-").map(Number);
    var d = new Date(Date.UTC(p[0], p[1] - 1, p[2], 12));
    if (d.getUTCFullYear() !== p[0] || d.getUTCMonth() !== p[1] - 1 || d.getUTCDate() !== p[2]) return null;
    return d;
  }
  function iso(d) { return d.toISOString().slice(0, 10); }
  function addDays(s, n) {
    var d = parseDate(s);
    if (!d) return null;
    return iso(new Date(d.getTime() + n * DAY));
  }
  function daysBetween(a, b) {
    var da = parseDate(a), db = parseDate(b);
    if (!da || !db) return null;
    return Math.round((db - da) / DAY);
  }

  function deadlineKeys(step) {
    if (!step || !step.deadline) return [];
    return Array.isArray(step.deadline) ? step.deadline.slice() : [step.deadline];
  }

  /* Last day to file, counted from the day it happened, and how many days are left today. */
  function deadlineInfo(DEADLINES, key, incident, today) {
    var rule = DEADLINES[key];
    if (!rule) return null;
    var out = { key: key, days: rule.days, source: rule.source, lastDay: null, daysLeft: null, passed: false };
    if (!parseDate(incident)) return out;
    out.lastDay = addDays(incident, rule.days);
    if (parseDate(today)) {
      out.daysLeft = daysBetween(today, out.lastDay);
      out.passed = out.daysLeft < 0;
    }
    return out;
  }

  function stepDeadlines(DEADLINES, step, incident, today) {
    return deadlineKeys(step).map(function (k) { return deadlineInfo(DEADLINES, k, incident, today); }).filter(Boolean);
  }

  function findRoute(ROUTES, id) {
    for (var i = 0; i < ROUTES.length; i++) if (ROUTES[i].id === id) return ROUTES[i];
    return null;
  }

  /* The first email address among a step's contacts, for a mailto link. */
  function stepEmail(CONTACTS, step) {
    var ids = (step && step.contacts) || [];
    for (var i = 0; i < ids.length; i++) {
      var c = CONTACTS[ids[i]];
      if (c && c.email) return c.email;
    }
    return "";
  }

  function telHref(phone) {
    var digits = String(phone).replace(/[^0-9]/g, "");
    return digits ? "tel:" + digits : "";
  }

  function mailtoHref(email, subject, body) {
    return "mailto:" + (email || "") + "?subject=" + encodeURIComponent(subject || "") + "&body=" + encodeURIComponent(body || "");
  }

  function clean(v) { return String(v == null ? "" : v).replace(/\s+/g, " ").trim(); }

  function formatDate(s, lang) {
    var d = parseDate(s);
    if (!d) return "";
    try {
      return new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(d);
    } catch (e) { return s; }
  }

  /* Plain-language letter. Fields: where, when (YYYY-MM-DD), what, fix, name, contact, caseNo. */
  var TEMPLATES = {
    en: {
      subject: { request: "Accessibility request: ", grievance: "Formal ADA grievance: ", complaint: "Disability discrimination complaint: " },
      hello: "Hello,",
      open: {
        request: "I am writing to ask you to fix an accessibility barrier.",
        grievance: "I am filing a formal grievance under the Americans with Disabilities Act (ADA).",
        complaint: "I want to file a complaint about disability discrimination."
      },
      issue: "The problem: ",
      where: "Where: ",
      when: "When it happened: ",
      what: "What happened: ",
      fix: "The fix I am asking for: ",
      caseNo: "Earlier case or reference number: ",
      ask: {
        request: "Please confirm that you received this, give me a case number, and tell me when it will be fixed.",
        grievance: "Please confirm that you received this grievance and tell me the next steps and timeline.",
        complaint: "I attached or can provide records of my earlier reports. Please tell me what else you need from me."
      },
      thanks: "Thank you,",
      contactLabel: "Contact: ",
      blank: "[add this]"
    },
    es: {
      subject: { request: "Solicitud de accesibilidad: ", grievance: "Queja formal de la ADA: ", complaint: "Queja por discriminación por discapacidad: " },
      hello: "Hola:",
      open: {
        request: "Le escribo para pedirle que arregle una barrera de accesibilidad.",
        grievance: "Presento una queja formal bajo la Ley para Estadounidenses con Discapacidades (ADA).",
        complaint: "Quiero presentar una queja por discriminación por discapacidad."
      },
      issue: "El problema: ",
      where: "Dónde: ",
      when: "Cuándo pasó: ",
      what: "Qué pasó: ",
      fix: "El arreglo que pido: ",
      caseNo: "Número de caso o referencia anterior: ",
      ask: {
        request: "Por favor confirme que recibió este mensaje, deme un número de caso y dígame cuándo lo arreglarán.",
        grievance: "Por favor confirme que recibió esta queja y dígame los próximos pasos y plazos.",
        complaint: "Adjunto o puedo enviar registros de mis reportes anteriores. Por favor dígame qué más necesita de mí."
      },
      thanks: "Gracias,",
      contactLabel: "Contacto: ",
      blank: "[complete esto]"
    }
  };

  function buildLetter(route, step, fields, lang) {
    lang = lang === "es" ? "es" : "en";
    var T = TEMPLATES[lang];
    var kind = (step && TEMPLATES.en.open[step.letter]) ? step.letter : "request";
    var f = fields || {};
    var title = route ? route.title[lang] : "";
    var where = clean(f.where), what = clean(f.what), fix = clean(f.fix), name = clean(f.name), contact = clean(f.contact), caseNo = clean(f.caseNo);
    var when = parseDate(f.when) ? formatDate(f.when, lang) : "";
    var lines = [
      T.hello, "",
      T.open[kind], "",
      T.issue + title,
      T.where + (where || T.blank),
      T.when + (when || T.blank),
      T.what + (what || T.blank),
      T.fix + (fix || T.blank)
    ];
    if (caseNo) lines.push(T.caseNo + caseNo);
    lines.push("", T.ask[kind], "", T.thanks, name || T.blank);
    if (contact) lines.push(T.contactLabel + contact);
    var subject = T.subject[kind] + title + (where ? " (" + where + ")" : "");
    return { subject: subject, body: lines.join("\n") };
  }

  /* Data rules, run by the tests so a bad edit can't ship. */
  function validate(DATA) {
    var errors = [];
    var C = DATA.CONTACTS, D = DATA.DEADLINES, ids = {};
    function bi(obj, where) {
      if (!obj || typeof obj.en !== "string" || typeof obj.es !== "string" || !obj.en || !obj.es) errors.push(where + ": needs English and Spanish text");
      else if (/—/.test(obj.en + obj.es)) errors.push(where + ": no em dashes in interface copy");
    }
    function https(u, where) { if (!/^https:\/\//.test(u || "")) errors.push(where + ": needs an https URL"); }
    Object.keys(C).forEach(function (k) {
      var c = C[k];
      bi(c.name, "contact " + k + " name");
      https(c.source, "contact " + k + " source");
      if (!parseDate(c.verified)) errors.push("contact " + k + ": needs a verified date");
      if (c.url) https(c.url, "contact " + k + " url");
      if (!c.phone && !c.email && !c.url) errors.push("contact " + k + ": needs a phone, email or URL");
      if (c.phone && !telHref(c.phone)) errors.push("contact " + k + ": bad phone");
      ["hours", "phoneNote", "phone2Note", "urlLabel", "url2Label"].forEach(function (f) { if (c[f]) bi(c[f], "contact " + k + " " + f); });
    });
    Object.keys(D).forEach(function (k) {
      if (!(D[k].days > 0)) errors.push("deadline " + k + ": needs days");
      https(D[k].source, "deadline " + k + " source");
      if (!parseDate(D[k].verified)) errors.push("deadline " + k + ": needs a verified date");
    });
    DATA.ROUTES.forEach(function (r) {
      if (ids[r.id]) errors.push("route " + r.id + ": duplicate id");
      ids[r.id] = true;
      if (!/^[a-z0-9-]+$/.test(r.id)) errors.push("route " + r.id + ": id must be kebab-case");
      bi(r.title, r.id + " title"); bi(r.hint, r.id + " hint"); bi(r.owner, r.id + " owner");
      if (r.note) { bi(r.note, r.id + " note"); if (!r.noteSources || !r.noteSources.length) errors.push(r.id + ": a note needs a source"); }
      (r.noteSources || []).forEach(function (u, i) { https(u, r.id + " noteSources[" + i + "]"); });
      (r.related || []).forEach(function (x, i) { bi(x.label, r.id + " related[" + i + "]"); https(x.url, r.id + " related[" + i + "]"); });
      if (!r.steps || r.steps.length < 2) errors.push(r.id + ": needs at least two steps");
      (r.steps || []).forEach(function (s, i) {
        var w = r.id + " step " + (i + 1);
        bi(s.title, w + " title"); bi(s.body, w + " body");
        if (s.wait) bi(s.wait, w + " wait");
        if (["report", "formal", "outside", "elected"].indexOf(s.kind) < 0) errors.push(w + ": bad kind");
        if (["request", "grievance", "complaint"].indexOf(s.letter) < 0) errors.push(w + ": bad letter type");
        (s.contacts || []).forEach(function (cid) { if (!C[cid]) errors.push(w + ": unknown contact " + cid); });
        deadlineKeys(s).forEach(function (dk) { if (!D[dk]) errors.push(w + ": unknown deadline " + dk); });
      });
    });
    return errors;
  }

  /* URL hash state: #barrier=curb-ramp&lang=es. Nothing here is ever sent anywhere. */
  function encodeState(state) {
    var parts = [];
    if (state.route) parts.push("barrier=" + encodeURIComponent(state.route));
    if (state.lang === "es") parts.push("lang=es");
    return parts.length ? "#" + parts.join("&") : "";
  }
  function decodeState(hash) {
    var out = { route: null, lang: null };
    String(hash || "").replace(/^#/, "").split("&").forEach(function (kv) {
      var p = kv.split("=");
      if (p[0] === "barrier" && p[1]) out.route = decodeURIComponent(p[1]);
      if (p[0] === "lang" && (p[1] === "es" || p[1] === "en")) out.lang = p[1];
    });
    return out;
  }

  var CORE = {
    parseDate: parseDate, addDays: addDays, daysBetween: daysBetween, deadlineInfo: deadlineInfo,
    stepDeadlines: stepDeadlines, deadlineKeys: deadlineKeys, findRoute: findRoute, stepEmail: stepEmail,
    telHref: telHref, mailtoHref: mailtoHref, formatDate: formatDate, buildLetter: buildLetter,
    validate: validate, encodeState: encodeState, decodeState: decodeState
  };
  root.WFT_CORE = CORE;
  if (typeof module !== "undefined" && module.exports) module.exports = CORE;
})(typeof globalThis !== "undefined" ? globalThis : this);

/*
 * Climate Civic Action Advisor engine.
 * Pure functions: match a resident's words to a "line," then build a route of
 * stops from the verified data in data/resources.js. No network, no AI.
 * Loaded by index.html in the browser and by tests/engine.test.js in Node.
 */
(function (root) {
  "use strict";

  var DATA = root.CCA_DATA || (typeof require === "function" ? require("./data/resources.js") : null);

  function lineById(id) {
    for (var i = 0; i < DATA.LINES.length; i++) if (DATA.LINES[i].id === id) return DATA.LINES[i];
    return null;
  }

  function normalize(text) {
    return " " + String(text || "").toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9ñ\s]/g, " ").replace(/\s+/g, " ") + " ";
  }

  /*
   * Score each line by how many of its keywords appear in the text.
   * Multi-word keywords count double: "no heat" says more than "heat".
   * Returns lines sorted best first, only those with a score above zero.
   */
  function routeFromText(text) {
    var t = normalize(text);
    var scored = DATA.LINES.map(function (line) {
      var score = 0;
      line.keywords.forEach(function (k) {
        var key = normalize(k);
        if (t.indexOf(key) !== -1) score += key.trim().indexOf(" ") !== -1 ? 2 : 1;
      });
      return { id: line.id, score: score };
    });
    // "No heat," "fix the heat," or "heater" mean a cold home, not a heat wave.
    var coldHome = / (no heat|without heat|heater|furnace|boiler|radiator|sin calefaccion|calefaccion) /.test(t) ||
      (/ heat /.test(t) && / (fix|fixed|broken|off|turn on|turned off|working|landlord|cold|freezing|winter) /.test(t));
    if (coldHome) {
      scored.forEach(function (s) {
        if (s.id === "heat") s.score = Math.max(0, s.score - 2);
        if (s.id === "power") s.score += 3;
      });
    }
    return scored.filter(function (s) { return s.score > 0; })
      .sort(function (a, b) { return b.score - a.score; });
  }

  /* ---------- Seasons, computed from today's date ---------- */

  function ymd(d) { return d.toISOString().slice(0, 10); }

  function seasonStatus(key, date) {
    var d = date || new Date();
    var m = d.getMonth() + 1;
    if (key === "heatSeason") {
      // Philadelphia rentals must provide heat October 1 to April 30.
      return { active: m >= 10 || m <= 4 };
    }
    if (key === "trees") {
      // TreePhilly yard tree giveaways: spring (March to May) and fall (September to December).
      var spring = m >= 3 && m <= 5;
      var fall = m >= 9 && m <= 12;
      return { active: spring || fall, label: spring ? "spring" : fall ? "fall" : "off" };
    }
    if (key === "liheap") {
      var s = DATA.RESOURCES.liheap.season;
      var today = ymd(d);
      if (today < s.open) return { active: false, upcoming: true, open: s.open, close: s.close };
      if (today > s.close) return { active: false, upcoming: false, open: s.open, close: s.close };
      return { active: true, open: s.open, close: s.close };
    }
    return { active: true };
  }

  /* ---------- Conditions ---------- */

  /*
   * answers = { now: bool, tenure: "rent" | "own" | "", lens: { medical, disabled, older, paratransit } }
   * A stop with no "if" always shows. A stop with "if" shows only when every condition matches.
 * If rent/own is unanswered, both renter and owner stops show.
   */
  function passes(stop, answers) {
    var c = stop.if;
    if (!c) return true;
    var a = answers || {};
    if (c.now && !a.now) return false;
    // "Not sure" shows both renter and owner steps.
    if (c.tenure && a.tenure && a.tenure !== c.tenure) return false;
    if (c.lens && !(a.lens && a.lens[c.lens])) return false;
    return true;
  }

  var ORDER = { now: 0, week: 1, connect: 2 };

  /*
   * Build the route for one line: filtered stops, sorted now -> week -> connect,
   * with resources resolved and season notes attached. Seasonal stops that are
   * out of season are kept but marked, so people can plan ahead.
   */
  function buildRoute(lineId, answers, date) {
    var line = lineById(lineId);
    if (!line) return null;
    var a = answers || {};
    var stops = line.stops.filter(function (s) { return passes(s, a); }).map(function (s) {
      return Object.assign({}, s, { lineId: line.id });
    });
    // Disabled-resident lens stops are added once, if the line doesn't already cover them.
    Object.keys(DATA.LENS_STOPS).forEach(function (lens) {
      if (!(a.lens && a.lens[lens])) return;
      var extra = DATA.LENS_STOPS[lens];
      var covered = stops.some(function (s) {
        return s.resources.some(function (r) { return extra.resources.indexOf(r) !== -1; });
      });
      if (!covered) stops.push(Object.assign({}, extra, { lineId: line.id, lens: lens }));
    });
    stops.forEach(function (s) {
      s.resolved = (s.resources || []).map(function (id) {
        var r = DATA.RESOURCES[id];
        if (!r) throw new Error("Unknown resource: " + id);
        return Object.assign({ id: id }, r);
      });
      s.toolList = (s.tools || []).map(function (id) { return Object.assign({ id: id }, DATA.TOOLS[id]); });
      if (s.season) s.seasonInfo = seasonStatus(s.season, date);
    });
    stops.sort(function (x, y) { return ORDER[x.when] - ORDER[y.when]; });
    return { line: line, stops: stops, transfers: line.transfers.map(lineById) };
  }

  /* tel: link digits. "311" stays "311"; "(215) 685-6300" becomes "+12156856300". */
  function telHref(num) {
    var digits = String(num).replace(/\D/g, "");
    if (digits.length === 10) return "tel:+1" + digits;
    if (digits.length === 11 && digits[0] === "1") return "tel:+" + digits;
    return "tel:" + digits;
  }

  var api = {
    DATA: DATA,
    lineById: lineById,
    routeFromText: routeFromText,
    seasonStatus: seasonStatus,
    passes: passes,
    buildRoute: buildRoute,
    telHref: telHref
  };
  root.CCAEngine = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);

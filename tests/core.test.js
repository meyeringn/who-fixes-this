const test = require("node:test");
const assert = require("node:assert/strict");
const DATA = require("../js/data.js");
const C = require("../js/core.js");

test("data passes every rule (sources, dates, both languages, known contacts)", () => {
  assert.deepEqual(C.validate(DATA), []);
});

test("every route ends in an outside agency or a formal complaint", () => {
  for (const r of DATA.ROUTES) {
    const last = r.steps[r.steps.length - 1];
    assert.ok(["outside", "formal"].includes(last.kind), r.id);
  }
});

test("filing deadlines match their official sources", () => {
  assert.equal(DATA.DEADLINES.cityGrievance.days, 14);
  assert.equal(DATA.DEADLINES.phrc.days, 180);
  assert.equal(DATA.DEADLINES.fta.days, 180);
  assert.equal(DATA.DEADLINES.pchr.days, 300);
  assert.equal(DATA.DEADLINES.eeoc.days, 300);
  assert.equal(DATA.DEADLINES.hud.days, 365);
});

test("dates: parse, add days across months and leap years, reject bad input", () => {
  assert.equal(C.addDays("2026-12-20", 14), "2027-01-03");
  assert.equal(C.addDays("2028-02-20", 10), "2028-03-01");
  assert.equal(C.parseDate("2026-02-30"), null);
  assert.equal(C.parseDate("12/20/2026"), null);
  assert.equal(C.daysBetween("2026-12-01", "2026-12-15"), 14);
});

test("deadline info counts days left and flags a passed deadline", () => {
  const ok = C.deadlineInfo(DATA.DEADLINES, "cityGrievance", "2026-12-10", "2026-12-12");
  assert.equal(ok.lastDay, "2026-12-24");
  assert.equal(ok.daysLeft, 12);
  assert.equal(ok.passed, false);
  const late = C.deadlineInfo(DATA.DEADLINES, "cityGrievance", "2026-11-01", "2026-12-12");
  assert.equal(late.passed, true);
  const noDate = C.deadlineInfo(DATA.DEADLINES, "fta", "", "2026-12-12");
  assert.equal(noDate.lastDay, null);
  assert.equal(noDate.days, 180);
});

test("a step with two deadlines returns both", () => {
  const housing = C.findRoute(DATA.ROUTES, "housing");
  const step = housing.steps[1];
  const d = C.stepDeadlines(DATA.DEADLINES, step, "2026-12-01", "2026-12-12");
  assert.deepEqual(d.map(x => x.key), ["pchr", "phrc"]);
});

test("letters fill in what the person typed and mark what's missing", () => {
  const r = C.findRoute(DATA.ROUTES, "curb-ramp");
  const l = C.buildLetter(r, r.steps[0], { where: "NW corner of 7th and South", when: "2026-12-10", what: "No ramp.", name: "Alex" }, "en");
  assert.match(l.subject, /^Accessibility request: Missing or broken curb ramp \(NW corner of 7th and South\)$/);
  assert.match(l.body, /Where: NW corner of 7th and South/);
  assert.match(l.body, /When it happened: December 10, 2026/);
  assert.match(l.body, /The fix I am asking for: \[add this\]/);
  const g = C.buildLetter(r, r.steps[1], {}, "es");
  assert.match(g.subject, /^Queja formal de la ADA/);
  assert.match(g.body, /\[complete esto\]/);
});

test("phone and email links are well formed", () => {
  assert.equal(C.telHref("215-580-7800"), "tel:2155807800");
  assert.equal(C.telHref("311"), "tel:311");
  const m = C.mailtoHref("ADA.Request@phila.gov", "Hi & bye", "Line 1\nLine 2");
  assert.equal(m, "mailto:ADA.Request@phila.gov?subject=Hi%20%26%20bye&body=Line%201%0ALine%202");
  const city = C.findRoute(DATA.ROUTES, "city-service");
  assert.equal(C.stepEmail(DATA.CONTACTS, city.steps[0]), "ADA.Request@phila.gov");
});

test("URL hash state round-trips and ignores junk", () => {
  assert.equal(C.encodeState({ route: "septa-elevator", lang: "es" }), "#barrier=septa-elevator&lang=es");
  assert.deepEqual(C.decodeState("#barrier=septa-elevator&lang=es"), { route: "septa-elevator", lang: "es" });
  assert.deepEqual(C.decodeState("#lang=fr&x=1"), { route: null, lang: null });
});

test("the voting and climate pointers are bilingual, and local pages exist", () => {
  const fs = require("node:fs"), path = require("node:path");
  for (const V of [DATA.VOTING, DATA.CLIMATE]) {
    for (const k of ["title", "body"]) assert.ok(V[k].en && V[k].es);
    for (const l of V.links) {
      if (/^https:/.test(l.url)) continue;
      assert.ok(l.label.en && l.label.es);
      assert.ok(fs.existsSync(path.join(__dirname, "..", l.url, "index.html")), l.url);
    }
  }
});

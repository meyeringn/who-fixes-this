// Run with: node --test tests/*.test.js   (no dependencies)
const test = require("node:test");
const assert = require("node:assert/strict");
const E = require("../engine.js");
const D = E.DATA;

test("every resource names a source and a verified date", () => {
  for (const [id, r] of Object.entries(D.RESOURCES)) {
    assert.match(r.source || "", /^https:\/\//, `${id} needs a https source`);
    assert.match(r.verified || "", /^\d{4}-\d{2}-\d{2}$/, `${id} needs a verified date`);
    assert.ok(r.name && r.name.en && r.name.es, `${id} needs an English and Spanish name`);
    assert.ok(r.note && r.note.en && r.note.es, `${id} needs an English and Spanish note`);
    if (r.url) assert.match(r.url, /^https:\/\//, `${id} url must be https`);
  }
});

test("every phone number is a real, dialable format", () => {
  for (const [id, r] of Object.entries(D.RESOURCES)) {
    (r.phones || []).forEach((p) => {
      assert.match(p.num, /^(911|311|211|888-777|\(\d{3}\) \d{3}-\d{4}|1-\d{3}-\d{3}-\d{4})$/, `${id}: ${p.num}`);
      assert.ok(p.label.en && p.label.es, `${id} phone needs labels`);
    });
  }
  assert.equal(E.telHref("(215) 685-6300"), "tel:+12156856300");
  assert.equal(E.telHref("1-800-841-4141"), "tel:+18008414141");
  assert.equal(E.telHref("311"), "tel:311");
});

test("every stop points at resources that exist and has both languages", () => {
  D.LINES.forEach((line) => {
    assert.ok(line.stops.length >= 4, `${line.id} needs at least 4 stops`);
    line.stops.forEach((s) => {
      assert.ok(s.title.en && s.title.es && s.body.en && s.body.es, `${line.id}: ${s.title.en}`);
      s.resources.forEach((r) => assert.ok(D.RESOURCES[r], `${line.id} unknown resource ${r}`));
      (s.tools || []).forEach((t) => assert.ok(D.TOOLS[t], `${line.id} unknown tool ${t}`));
      assert.ok(["now", "week", "connect"].includes(s.when));
    });
    line.transfers.forEach((t) => assert.ok(E.lineById(t), `${line.id} bad transfer ${t}`));
  });
});

test("every resource is used by at least one stop", () => {
  const used = new Set();
  D.LINES.forEach((l) => l.stops.forEach((s) => s.resources.forEach((r) => used.add(r))));
  Object.values(D.LENS_STOPS).forEach((s) => s.resources.forEach((r) => used.add(r)));
  Object.keys(D.RESOURCES).forEach((id) => assert.ok(used.has(id), `${id} is never shown`));
});

test("residents' own words find the right line", () => {
  const cases = [
    ["My block floods every time it rains hard", "water"],
    ["My neighborhood has barely any trees and it's unbearable in summer", ["heat", "green"]],
    ["The air quality near my home seems really bad", "air"],
    ["I want to get involved in climate action but don't know where to start", "civic"],
    ["Our landlord turned off the heat and the heater is broken", "power"],
    ["Mi sótano se inunda cuando llueve", "water"],
    ["Hace mucho calor en mi apartamento y no tengo aire acondicionado", "heat"],
    ["PECO is threatening a shutoff and my mom uses oxygen", "power"],
    ["My landlord won't fix the heat", "power"],
    ["It's unbearably hot in my apartment", "heat"],
    ["The air near my home smells bad", "air"],
    ["Mi casero no arregla la calefacción", "power"],
    ["El aire cerca de mi casa huele mal", "air"],
    ["Hace un calor insoportable en mi apartamento", "heat"],
    ["Quiero participar pero no sé por dónde empezar", "civic"]
  ];
  cases.forEach(([text, want]) => {
    const got = E.routeFromText(text);
    assert.ok(got.length, `no match for: ${text}`);
    const wants = [].concat(want);
    assert.ok(wants.includes(got[0].id), `"${text}" went to ${got[0].id}`);
    // Both lines of a two-line concern should show up as choices.
    wants.forEach((w) => assert.ok(got.slice(0, 3).some((g) => g.id === w), `"${text}" missing ${w}`));
  });
});

test("emergency stops only show when it's happening now", () => {
  const calm = E.buildRoute("water", { now: false });
  const urgent = E.buildRoute("water", { now: true });
  assert.ok(!calm.stops.some((s) => s.if && s.if.now));
  assert.equal(urgent.stops[0].resolved[0].id, "911");
});

test("renters and owners get different steps", () => {
  const rent = E.buildRoute("power", { tenure: "rent" }, new Date("2026-12-01T12:00:00"));
  const own = E.buildRoute("power", { tenure: "own" }, new Date("2026-12-01T12:00:00"));
  assert.ok(rent.stops.some((s) => s.resources.includes("noHeat")));
  assert.ok(!rent.stops.some((s) => s.resources.includes("bsrp")));
  assert.ok(own.stops.some((s) => s.resources.includes("bsrp")));
});

test("the medical lens adds the medical certificate and outage plan", () => {
  const r = E.buildRoute("power", { lens: { medical: true } });
  assert.ok(r.stops.some((s) => s.resources.includes("medicalCert")));
  const plain = E.buildRoute("power", {});
  assert.ok(!plain.stops.some((s) => s.resources.includes("medicalCert")));
});

test("the paratransit lens warns that paratransit stops when buses stop", () => {
  const r = E.buildRoute("water", { lens: { paratransit: true } });
  assert.ok(r.stops.some((s) => s.resources.includes("septaAccess")));
});

test("seasons follow the calendar", () => {
  assert.equal(E.seasonStatus("heatSeason", new Date("2026-11-29T12:00:00")).active, true);
  assert.equal(E.seasonStatus("heatSeason", new Date("2027-07-04T12:00:00")).active, false);
  assert.equal(E.seasonStatus("liheap", new Date("2026-11-29T12:00:00")).active, true);
  assert.equal(E.seasonStatus("liheap", new Date("2027-06-01T12:00:00")).active, false);
  assert.equal(E.seasonStatus("trees", new Date("2027-04-10T12:00:00")).label, "spring");
  assert.equal(E.seasonStatus("trees", new Date("2027-01-10T12:00:00")).active, false);
});

test("stops run in order: now, then this week, then connect", () => {
  D.LINES.forEach((line) => {
    const r = E.buildRoute(line.id, { now: true, tenure: "rent", lens: { medical: true, disabled: true, older: true, paratransit: true } });
    const order = r.stops.map((s) => ({ now: 0, week: 1, connect: 2 })[s.when]);
    assert.deepEqual(order, [...order].sort((a, b) => a - b), line.id);
  });
});

test("English text uses identity-first language", () => {
  const all = JSON.stringify(D);
  assert.ok(!/people with disabilities|persons with disabilities|disabled people/.test(all.replace(/Office for People with Disabilities|Commission on People with Disabilities/g, "")),
    "use 'Disabled people' (capital D), never 'people with disabilities'");
});

test("DATA_SOURCES.md matches the data file", () => {
  const fs = require("fs");
  const path = require("path");
  const { build } = require("../scripts/build-sources.js");
  const onDisk = fs.readFileSync(path.join(__dirname, "..", "DATA_SOURCES.md"), "utf8");
  assert.equal(onDisk, build(), "run: node scripts/build-sources.js");
});

test("the fridge card lists only real resources that have phone numbers", () => {
  assert.ok(Array.isArray(D.FRIDGE) && D.FRIDGE.length >= 3);
  const seen = new Set();
  D.FRIDGE.forEach((g) => {
    assert.ok(g.group.en && g.group.es, "fridge group needs both languages");
    g.ids.forEach((id) => {
      assert.ok(D.RESOURCES[id], `fridge: unknown resource ${id}`);
      assert.ok((D.RESOURCES[id].phones || []).length > 0, `fridge: ${id} has no phone`);
      assert.ok(!seen.has(id), `fridge: ${id} listed twice`); seen.add(id);
    });
  });
  assert.equal(D.FRIDGE[0].ids[0], "911", "911 comes first");
});

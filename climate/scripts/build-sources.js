// Regenerates DATA_SOURCES.md from data/resources.js.
// Run: node scripts/build-sources.js   (the tests check the file is up to date)
const fs = require("fs");
const path = require("path");
const D = require("../data/resources.js");

function build() {
  const lines = [];
  lines.push("# Data sources");
  lines.push("");
  lines.push("Every phone number, program, and link the Climate Civic Action Advisor shows, with the page it came from and the date a person last checked it.");
  lines.push("");
  lines.push("This file is generated from `data/resources.js` by `node scripts/build-sources.js`. Edit the data file, not this one.");
  lines.push("");
  lines.push(`**Data last verified:** ${D.VERIFIED}`);
  lines.push("");
  lines.push("| Resource | Contact | Used on | Source | Checked |");
  lines.push("|---|---|---|---|---|");
  const usedOn = {};
  D.LINES.forEach((l) => l.stops.forEach((s) => s.resources.forEach((r) => {
    (usedOn[r] = usedOn[r] || new Set()).add(l.name.en);
  })));
  Object.values(D.LENS_STOPS).forEach((s) => s.resources.forEach((r) => (usedOn[r] = usedOn[r] || new Set()).add("Disabled-resident lens")));
  Object.entries(D.RESOURCES).forEach(([id, r]) => {
    const contact = [
      ...(r.phones || []).map((p) => p.num),
      r.email || "",
      r.url ? `[website](${r.url})` : ""
    ].filter(Boolean).join("<br>");
    const used = usedOn[id] ? [...usedOn[id]].join(", ") : "";
    lines.push(`| ${r.name.en} | ${contact} | ${used} | [source](${r.source}) | ${r.verified} |`);
  });
  lines.push("");
  lines.push("## Companion tools");
  lines.push("");
  Object.values(D.TOOLS).forEach((t) => lines.push(`- [${t.name}](${t.url}): ${t.note.en}`));
  lines.push("");
  lines.push("## Found something wrong?");
  lines.push("");
  lines.push("Open an issue titled `[FIX] Resource name: what's wrong`, or email meyeringn@gmail.com. See [CONTRIBUTING.md](CONTRIBUTING.md).");
  lines.push("");
  return lines.join("\n");
}

if (require.main === module) {
  fs.writeFileSync(path.join(__dirname, "..", "DATA_SOURCES.md"), build());
  console.log("Wrote DATA_SOURCES.md");
}
module.exports = { build };

# AGENTS.md: ground rules for changing the Climate Civic Action Advisor

For anyone changing this repo, including AI coding assistants. Read it before you edit.

## What this is

A free, browser-only guided advisor that connects Philadelphia residents to hand-checked climate resources and next steps. It is built and maintained by a Disabled civic technologist. Disabled and chronically ill residents are primary users.

## Non-negotiables

1. **No AI, and nothing a resident types ever leaves the page.** Don't add an AI model, a data API, or analytics beyond GoatCounter (page path only). The only outside requests are Google Fonts and GoatCounter. An earlier version called an AI API from the browser. It never worked on GitHub Pages and could make up phone numbers.
2. **Every resource is sourced.** Each entry in `data/resources.js` needs a `source` URL and a `verified` date. Never add a phone number from memory. Check it against the organization's own page or a City page, then cite that page.
3. **Bilingual.** Every user-facing string exists in English and Spanish. The tests enforce this.
4. **Identity-first language.** In English, write "Disabled people," never "people with disabilities," except in official names like the Office for People with Disabilities. In Spanish, write "personas discapacitadas."
5. **Accessibility is the product.** Target WCAG 2.2 AA. Use native controls, visible labels, and focus styles. Never use color alone to carry meaning. Check contrast with a calculator.
6. **No build step, no dependencies.** It must run by opening `index.html`.

## Where things live

- `data/resources.js`: resources, lines, stops, lens stops, and station facts
- `engine.js`: matching, routing, and seasons
- `i18n.js`: interface text
- `index.html`: rendering and styles
- `scripts/build-sources.js`: regenerates `DATA_SOURCES.md`
- `tests/engine.test.js`: run `node --test tests/*.test.js`
- `scripts/check-links.mjs`: checks every outside link (runs weekly in `.github/workflows/links.yml`; needs network)

## Workflow

1. Work on a branch and open a pull request. Don't push to `main`.
2. After changing data, run `node scripts/build-sources.js`, then the tests.
3. Open the page and try it with the keyboard only, in high contrast, and in Spanish.
4. Update `methodology.md` if the logic changes, and update the "Data last verified" date when you re-check resources.

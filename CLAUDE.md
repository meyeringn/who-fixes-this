# Who Fixes This?: project spec and working rules

Read this before you change the repo. It applies to people and AI assistants alike.

## What this is

A static, bilingual (English and Spanish) web tool. A person picks an accessibility barrier in Philadelphia and gets who's responsible, an escalation route with official contacts and filing deadlines, and a plain-language letter built in the browser.

## Commands

```
npm test                    # tests/ and climate/tests/ (data rules + pure logic)
node climate/scripts/build-sources.js   # after changing climate/data/resources.js
python3 -m http.server 8080 # local preview
node .github/a11y/axe-check.mjs   # accessibility check (install steps are in the file header)
```

## Where things live

```
index.html        all markup; text nodes carry data-i18n keys
css/styles.css    design tokens, components, print styles
js/data.js        ALL facts: contacts, deadlines, routes, each with a source URL and verified date
js/core.js        pure functions (no DOM): dates, deadlines, letters, links, validate()
js/i18n.js        interface text in English and Spanish
js/app.js         DOM wiring only
js/gc.js          GoatCounter path-only setting (shared across the portfolio)
tests/            node --test
climate/          the Climate Civic Action Advisor: own data file, tests and rules (read climate/AGENTS.md)
```

## Rules

1. **No source, no fact.** Every phone number, email, URL and deadline lives in `js/data.js` with a `source` and a `verified` date. `validate()` fails the tests if one is missing. Update `VERIFIED` when you recheck.
2. **Both languages, always.** Every user-facing string has `en` and `es`. The tests enforce it for data.
3. **Identity-first language** ("Disabled people"). Official names stay verbatim. No em dashes in interface copy. Plain words, short sentences.
4. **Nonpartisan.** Elected officials appear only as offices that help with services, via official lookups. No names of officeholders.
5. **Not legal advice.** Show general deadlines from each agency's own pages and say exceptions exist.
6. **Privacy.** Nothing typed leaves the browser. GoatCounter counts the path only. The URL hash holds only the barrier and language.
7. **Accessibility.** WCAG 2.2 AA: skip link, one `h1`, visible focus, 4.5:1 text contrast, 24px targets (44px for main controls), `role="status"` messages, reduced motion respected, never color alone. Check contrast with a calculator before adding a color pairing; the legal pairings are listed at the top of `css/styles.css`.
8. **No build step, no frameworks, no CDNs beyond Google Fonts and GoatCounter.** Every outside host is in the CSP meta tag.

## Adding a barrier

1. Add a route to `ROUTES` in `js/data.js` with English and Spanish text, at least two steps, and contacts from `CONTACTS`.
2. Add any new contact or deadline with its source.
3. Add an icon key in `js/app.js` if needed.
4. Run `npm test` and the accessibility check, and add the route's URL to `.github/a11y/pages.json` if it's notable.

## Workflow

Work on a branch and open a pull request. A push to `main` goes live on GitHub Pages.

## Definition of done

- `npm test` passes and the accessibility check passes.
- Checked with a keyboard only, at 375px and 1280px, at 200% zoom, and in Spanish.
- No "Refused to load" CSP errors in the browser console.
- README "Data last verified" matches `VERIFIED` in `js/data.js`.

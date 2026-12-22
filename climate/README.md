# Climate Civic Action Advisor

> **This tool moved.** It lived at `meyeringn/climate-civic-advisor` until December 2026. It's now part of [Who Fixes This?](../README.md), with the same numbers, programs and sources.

[![Tests](https://github.com/meyeringn/who-fixes-this/actions/workflows/tests.yml/badge.svg)](https://github.com/meyeringn/who-fixes-this/actions/workflows/tests.yml)

**Tell us what's happening on your block. Get a route of real, hand-checked Philadelphia phone numbers, programs, and next steps for heat, flooding, air, trees, power, and getting involved.**

🔗 **Live tool:** https://meyeringn.github.io/who-fixes-this/climate/

![No AI](https://img.shields.io/badge/AI-none-111418)
![Privacy](https://img.shields.io/badge/data-stays%20in%20your%20browser-111418)
![Languages](https://img.shields.io/badge/languages-English%20%7C%20Espa%C3%B1ol-111418)

**Data last verified:** November 29, 2026 — a person re-checks phone numbers and programs by hand; every outside link is also checked automatically each week.

[![Links](https://github.com/meyeringn/who-fixes-this/actions/workflows/climate-links.yml/badge.svg)](https://github.com/meyeringn/who-fixes-this/actions/workflows/climate-links.yml)

-----

## What it does

Philadelphia residents face compounding climate burdens, such as extreme heat, stormwater flooding, poor air, tree canopy gaps, and energy shutoffs. These fall hardest on low-income neighborhoods and on Disabled and chronically ill residents. The City and community groups offer real help, but finding the right number at the right moment is hard.

The advisor works like a transit map:

1. **Describe what's happening** in your own words, in English or Spanish, or **pick a line**: Heat, Water, Air, Green, Power, or Civic.
2. **Answer optional transfer-point questions:** Is it happening now? Do you rent or own? Does someone at home use powered medical equipment, live with a disability, is 60 or older, or ride paratransit?
3. **Follow your route.** The stops are grouped as *Right now*, *This week*, and *Connect with people*. Each one has tap-to-call numbers, websites, and a note on where the information came from and when it was checked.
4. **Save stops to My Plan,** then print it or copy it with every number included.
5. **Print a fridge card:** a one-page, large-type list of the emergency numbers above, in English or Spanish, with blank lines to write in your own doctor, equipment supplier, pharmacy and a neighbor who checks on you. Every number on it comes from the same checked data as the routes.

It also checks the calendar. For example, it tells you LIHEAP heating help is open through April 23, 2027, or that TreePhilly giveaways come back in spring.

## Why this exists

1. **Climate equity is disability justice.** Heat, flooding, and outages hit Disabled and chronically ill residents first and hardest. So the advisor includes medical certificates that stop utility shutoffs, outage planning for powered medical equipment, and the fact that SEPTA paratransit stops when buses stop for weather.
2. **Civic participation needs on-ramps.** The barrier isn't apathy. It's opacity.
3. **Tools should point outward.** Every stop leads to a real local program or a group doing the work.

## Why no AI?

The first version asked an AI model to write each answer. It couldn't work on a public website, and AI can make up phone numbers. For someone whose basement is flooding, a wrong number is not a small mistake. This version uses a verified list instead. See [methodology.md](methodology.md).

## Files

| File | What it holds |
|---|---|
| `index.html` | The page: layout, styles, and rendering |
| `data/resources.js` | Every resource and route stop, in English and Spanish, each with a source and a verified date |
| `engine.js` | Keyword matching, route building, and season logic. No DOM, no network. |
| `i18n.js` | Interface text |
| `DATA_SOURCES.md` | Every resource and its source, generated from the data file |
| `tests/engine.test.js` | Data and logic tests |
| `AGENTS.md` | Ground rules for anyone, human or AI, changing this repo |

No frameworks, no build step, no dependencies. Hosted on GitHub Pages.

## Update a resource

1. Edit `data/resources.js`. Every entry needs a `source` link and a `verified` date.
2. Run `node scripts/build-sources.js` to refresh `DATA_SOURCES.md`.
3. Run `node --test tests/*.test.js`. The tests fail if a source is missing, a phone number is malformed, a stop points at a resource that doesn't exist, or the English text slips into person-first language.

The tests also run on every pull request.

## Run locally

Open `index.html` in any browser. That's it.

## Part of the Vibe Coding for Climate Justice series

| Project | Description |
|---|---|
| [CanopyWatch](https://meyeringn.github.io/canopy-watch/) | Tree canopy, heat, and disability equity mapper |
| [FloodRisk Philly](https://meyeringn.github.io/floodrisk-philly/) | FEMA flood risk for renters, with a Spanish toggle |
| [ClimateRefuge Philly](https://meyeringn.github.io/climate-refuge-philly/) | Find a place to cool off or warm up |
| [VitalGrid](https://meyeringn.github.io/vitalgrid/) | Powered medical equipment and outage vulnerability by ZIP |
| [Transit Carbon Calculator](https://meyeringn.github.io/transit-carbon-calculator) | Transit emissions across 11 Pennsylvania agencies |
| [PlainSpeak](https://meyeringn.github.io/plainspeak-policy-explainer/) | Plain-language policy explainer |

## Author

**Nico Meyering, MPA**

- Chairman, Philadelphia Mayor's Commission on People with Disabilities
- VP of Growth & Partnerships, Net Impact Philadelphia
- Steering Committee, Transit Forward Philadelphia
- Board President, Disability Pride Pennsylvania

[LinkedIn](https://linkedin.com/in/nicolasmeyering) · [GitHub](https://github.com/meyeringn)

## License

MIT. See [LICENSE](LICENSE). Built for community use. Fork it, adapt it, deploy it for your city.

# Who Fixes This?

[![Tests](https://github.com/meyeringn/who-fixes-this/actions/workflows/tests.yml/badge.svg)](https://github.com/meyeringn/who-fixes-this/actions/workflows/tests.yml) [![Accessibility check](https://github.com/meyeringn/who-fixes-this/actions/workflows/accessibility.yml/badge.svg)](https://github.com/meyeringn/who-fixes-this/actions/workflows/accessibility.yml) [![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/meyeringn/who-fixes-this/badge)](https://scorecard.dev/viewer/?uri=github.com/meyeringn/who-fixes-this) [![License](https://img.shields.io/github/license/meyeringn/who-fixes-this)](LICENSE)

[![Share card for Who Fixes This?: a street sign reading Who fixes this? beside an escalation route of four stops: Report it, Formal complaint, Councilmember, Outside agency.](og-image.png)](https://meyeringn.github.io/who-fixes-this/)

**Something's blocking your way. Who fixes it?** Pick an accessibility barrier in Philadelphia and get who's responsible, how to report it, when to push harder, the filing deadlines and a plain-language letter you can send. English and Spanish.

**Live tool:** https://meyeringn.github.io/who-fixes-this/

**Data last verified:** December 12, 2026

---

## Why it exists

When a curb ramp is missing, an elevator is out or a City meeting has no interpreter, the hardest part is often knowing who to tell, and what to do when nothing happens. The answers are spread across City, SEPTA, state and federal websites, each with its own form and its own clock. Some deadlines are short: the City's ADA grievance policy gives residents 14 days.

Who Fixes This? puts that path in one place. It's built for Disabled Philadelphians first, and for the neighbors, organizers and caseworkers who back them up.

## How it works

1. **Pick the barrier.** Eleven kinds, from curb ramps and SEPTA elevators to landlords and jobs. Voting barriers point to [Ballot Route PA](https://meyeringn.github.io/ballot-route-PA/) and [BallotGap PHL](https://meyeringn.github.io/ballotgap-phl/).
2. **See who's responsible** and any rules that set the clock, such as the timelines in the 2023 curb ramp settlement.
3. **Follow the route.** Each step has official contacts (phone, TTY, email, website), how long to wait, and its source.
4. **Add the date it happened** to see the last day to file with each agency that has a deadline.
5. **Write it up.** The letter builder drafts a request, grievance or complaint. Copy it, open it in your email app, save it as a text file or print it.

A route can be shared by link, for example `#barrier=septa-elevator&lang=es`. The link holds only the barrier and the language.

### Climate and utility problems

Heat, flooding, air, trees and power have their own section: the **[Climate Civic Action Advisor](https://meyeringn.github.io/who-fixes-this/climate/)** ([how it works](climate/README.md) · [sources](climate/DATA_SOURCES.md)). It was a separate repository until December 2026. It keeps its own data file and its own verified date, so a check of one section never counts as a check of the other.

## Data sources

Every contact and deadline lives in [`js/data.js`](js/data.js) with its official source URL and the date it was checked. Main sources:

- City of Philadelphia: [Philly311](https://www.phila.gov/services/streets-sidewalks-alleys/submit-a-service-request-with-311/), [curb ramp requests](https://www.phila.gov/services/diversity-inclusion-accessibility-immigration/accessibility-services/request-a-curb-ramp/), [ADA policy (2025)](https://phila.gov/media/20250317164913/ADA-policy.pdf), [ADA grievance and appeal policy](https://www.phila.gov/media/20190401102416/ADA_Grievance_and_Appeal_Policy.pdf), [Commission on Human Relations](https://www.phila.gov/services/crime-law-justice/discrimination/file-a-complaint-about-public-accommodations-discrimination/)
- [Curb ramp settlement, *Liberty Resources, Inc. v. City of Philadelphia*](https://www.phila.gov/media/20221107150546/Settlement-Agreement_Final_Fully_Executed_ACC.pdf)
- SEPTA: [Customer Service](https://www.septa.org/cs), [station accessibility](https://www.septa.org/accessibility/station-accessibility/), [civil rights and ADA notices](https://www.septa.org/civil-rights-notices), [SEPTA Access paratransit](https://www.septa.org/cct/ada-paratransit-service/)
- Philadelphia courts: [First Judicial District ADA grievance procedure](https://www.courts.phila.gov/pdf/forms/hr/ADA-grievance-form.pdf)
- Pennsylvania: [Human Relations Commission](https://www.pa.gov/agencies/phrc/programs-and-services/file-a-complaint)
- Federal: [ADA.gov](https://www.ada.gov/file-a-complaint), [Federal Transit Administration](https://www.transit.dot.gov/regulations-and-guidance/civil-rights-ada/file-complaint-fta), [HUD](https://hud.gov/i_want_to/file_a_fair_housing_discrimination_complaint), [EEOC Philadelphia](https://www.eeoc.gov/field-office/philadelphia/timeliness)
- Who represents you: [Philadelphia City Commissioners](https://vote.phila.gov/voting/current-elected-officials/elected-officials-in-philadelphia-county/) and City Council district maps (source: [Committee of Seventy](https://seventy.org/political-maps-of-philadelphia/city-council-districts))

Found a wrong number or a changed deadline? [Report it](https://github.com/meyeringn/who-fixes-this/issues/new?template=data-error.yml). Fixes to contact data come first.

## Privacy

There's no account, no cookies and no server. The date, the letter and everything you type stay in your browser. Page visits are counted anonymously with GoatCounter, using the page path only, never what you type or the link's barrier and language.

## Not legal advice

This is an independent, nonpartisan community tool. It isn't a government service, and it isn't legal advice. Deadlines shown are the general rules from each agency's own pages, and some agencies make exceptions. For legal help, contact a disability rights or legal aid organization.

## Run it yourself

No build step. Open `index.html`, or serve the folder:

```
python3 -m http.server 8080
npm test
```

## License

Code: [MIT](LICENSE). Please cite with [`CITATION.cff`](CITATION.cff).

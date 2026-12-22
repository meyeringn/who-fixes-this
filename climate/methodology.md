# Methodology

## Climate Civic Action Advisor: how it decides what to show you

Transparency in civic tools is not optional. It is how a community decides whether to trust a tool. This page explains exactly how the advisor works, where its information comes from, and what it can't do.

**Data last verified:** November 29, 2026

-----

## Why there is no AI in this version

The first version of this tool sent your words to an AI model and showed whatever it wrote back. That had two problems:

1. **It could not work on a public website.** The page called the AI service straight from your browser with no key, which only works inside the Claude.ai preview. On GitHub Pages it failed every time.
2. **AI can make up phone numbers.** The old methodology admitted the model "may occasionally hallucinate organization details or contact information." For someone whose basement is flooding or whose power is off, a wrong number is not a small mistake.

So this version is a **guided advisor**. Every phone number, program, and link comes from a list a person checked by hand. Each one shows the page it came from and the date it was checked. Nothing you type leaves your browser.

-----

## How it works

### 1. Lines (your concern)

Concerns are organized like transit lines, each with its own color and letter:

| Line | Covers |
|---|---|
| **H** Heat Line | Extreme heat, no air conditioning, hot apartments |
| **W** Water Line | Street flooding, basement backups, heavy rain |
| **A** Air Line | Smoke, odors, dust, idling trucks, asthma |
| **G** Green Line | Trees, shade, parks, greening your block |
| **P** Power Line | Outages, shutoffs, no heat, high energy bills |
| **C** Civic Line | Getting involved, organizing, changing policy |

### 2. Matching your words

When you describe what's happening, the advisor looks for keywords in English and Spanish (for example: *flood, basement, sewer, inundación, sótano*). Each match adds to a line's score. Two-word phrases count double. Phrases like *no heat*, *fix the heat*, or *heater* point to the Power Line, because they describe a cold home, not a heat wave. You always see the best match and up to two others, so you can choose.

This is simple keyword matching, not language understanding. If it can't find a match, it says so and asks you to pick a line.

### 3. Transfer points (optional questions)

Three questions change the route:

- **Is this happening right now?** Adds safety steps and emergency numbers first.
- **Do you rent or own?** Renters see landlord and tenant-rights steps (for example, the 68°F heat rule). Owners see repair and backwater valve programs. If you skip this question, you see both.
- **Does anyone in your home** use powered medical equipment, is Disabled or has a condition made worse by heat or cold, is 60 or older, or rides SEPTA Access (paratransit)? These add steps like a utility medical certificate, an outage plan, daily check-ins, and the warning that **paratransit stops when SEPTA suspends buses for weather**.

Answers are saved only on your device.

### 4. The route

Each route has stops in three groups, in this order: **Right now**, **This week**, and **Connect with people**. Every stop names the specific resources to use, with tap-to-call phone numbers, email, website, a plain-language note, and its source.

### 5. Seasons

Some programs depend on the calendar. The advisor checks today's date in your browser:

- **Heat season** (October 1 to April 30): rentals must be able to reach 68°F.
- **LIHEAP** heating help: open November 2, 2026 to April 23, 2027.
- **TreePhilly** yard tree giveaways: spring (March to May) and fall (September to December).

Out-of-season stops still show, marked with a dashed label, so you can plan ahead.

### 6. My plan

Select "Add to my plan" on any stop. Your plan is saved on your device and can be printed or copied as text with every phone number included.

-----

## How resources were chosen

| Criterion | Why |
|---|---|
| **Philadelphia-specific** | National hotlines are less useful than a local number that acts. |
| **Resident-facing** | There has to be a way for a regular person to call, apply, or show up. |
| **Equity-focused** | Priority to programs and groups centered on frontline communities. |
| **Accessible** | TTY lines, ASL alerts, free delivery and planting, and accommodation requests are listed where they exist. |
| **Verifiable** | Every entry links to the page its details came from. |

Every entry is in [DATA_SOURCES.md](DATA_SOURCES.md), generated from `data/resources.js`.

-----

## Station facts

Each route ends with one short, verifiable Philadelphia fact. Facts are hand-written, not generated, and chosen to build civic pride.

-----

## What this tool is not

**It is not a substitute for people.** The organizations listed are run by people doing real work. The tool's job is to get you to them faster.

**It is not legal, medical, or financial advice.** For your specific situation, call the program, a legal aid group like Community Legal Services, or your health care provider.

**It is not live.** It doesn't pull real-time flood, air quality, or heat alerts. It links to the official sources that do, like ReadyPhiladelphia and AirNow.

-----

## Limitations and known gaps

- The resource list reflects one person's research and network. Neighborhoods like the Far Northeast and the river wards may be underrepresented.
- Programs change, especially funding-dependent ones like Built to Last. Each entry shows when it was last checked.
- Keyword matching can miss unusual wording or slang.
- English and Spanish only for now. Chinese and Vietnamese are planned.
- Tested with automated checks and keyboard use, but not yet by Disabled testers using screen readers. See [ACCESSIBILITY.md](ACCESSIBILITY.md).

-----

## Future development

- [ ] Chinese and Vietnamese
- [ ] ZIP code lookups (nearest Neighborhood Energy Center, cooling center, Councilmember)
- [ ] Formal accessibility review with Disabled community testers
- [ ] A quarterly re-verification checklist for every resource

-----

*Nico Meyering, MPA. Part of the Vibe Coding for Climate Justice series. Built June 2026, rebuilt as a guided advisor November 2026.*

# Accessibility Statement: Climate Civic Action Advisor

I'm a Disabled civic technologist, and I build this tool with Disabled people as the primary users, not an afterthought. This page says what has been tested, what still needs work, and how to tell me about a barrier.

**Live tool:** https://meyeringn.github.io/who-fixes-this/climate/

## Target

**WCAG 2.2, Level AA.**

## What's built in

- **Atkinson Hyperlegible** typeface, designed by the Braille Institute for low-vision readers. The page falls back to system fonts if it can't load.
- **Text size** buttons and a **high contrast** mode.
- **English and Spanish**, chosen automatically from your device language. You can switch at any time.
- **Real controls:** every line, answer, and plan action is a native button, radio button, or checkbox with a visible label and focus outline. Everything works with a keyboard.
- **Screen reader announcements** when a route loads or your plan changes. Route stops say "Stop 2 of 6 · This week," so position doesn't depend on the drawn line.
- **Color is never the only signal.** Each line has a letter (H, W, A, G, P, C) as well as a color.
- **Contrast checked with a calculator.** Body text is at least 7.3:1. White text on each line color is at least 5:1. The yellow Power Line always uses black text.
- **Tap-to-call** phone numbers, plus TTY numbers where programs offer them.
- **Reduced motion** is respected. There is no animation beyond optional smooth scrolling.
- **Print-friendly plan** that leaves out the page chrome.

## How it's tested

- **Automated, on every change:** before a change goes live, axe-core checks each page against WCAG 2.2 A and AA rules at phone (375px) and desktop (1280px) widths. Any failure is flagged on the pull request. [See the latest results](https://github.com/meyeringn/who-fixes-this/actions/workflows/accessibility.yml).
- Automated checks: no unnamed buttons, no unlabeled inputs, no duplicate IDs, headings in order, and `lang` set correctly.
- Rendered at desktop and phone widths, in high contrast and in Spanish.
- **Manual review is not yet complete.** Planned next: keyboard-only use, NVDA and VoiceOver screen readers, and 200% zoom on a phone-width screen with Disabled community testers.

## Known issues

| Issue | Who it affects | Workaround | Status |
|---|---|---|---|
| Only English and Spanish | Chinese, Vietnamese, and other language speakers | Use your browser's translate feature. Phone numbers stay the same. | Planned |
| Keyword matching can miss unusual wording | Anyone describing a concern in their own words | Pick a line directly in step 2 | By design |
| The A− and A+ text-size buttons had spoken names that didn't include their visible text, so voice-control users couldn't say "click A plus" | Voice-control and some screen-reader users | Use the browser's own zoom | Fixed December 2026 |
| Linked City and partner pages have their own accessibility | Everyone | Call the phone number instead, or ask the Office for People with Disabilities for an accommodation | Outside this tool |

## Report a barrier

- [Open an issue](https://github.com/meyeringn/who-fixes-this/issues/new?title=%5BACCESS%5D%20) (requires a free GitHub account), or
- Email meyeringn@gmail.com with "Accessibility" in the subject line.

Tell me what you were trying to do, what happened, and what device, browser, or assistive technology you use. I aim to reply within 5 business days.

**Last updated:** December 2026

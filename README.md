# TIG Console

A reference app for TIG (GTAW) welding. Pick an alloy and a thickness and it gives you a complete starting setup: filler rod, tungsten, shielding gas, cup size, polarity and amperage range. It also has a pulse module with a live waveform, and AC balance and frequency controls for aluminum and magnesium.

**[Open the site](https://prbrutz.github.io/TIG-Welding-app/)** or go straight to **[the app](https://prbrutz.github.io/TIG-Welding-app/app.html)**.

Current version: **2.5** (December 2026)

## What it covers

- Filler rod and diameter, matched to alloy and thickness
- Tungsten type, diameter, polarity, grind and stickout
- Shielding gas, flow rate, cup size, gas lens and post-flow time
- Amperage range, with adjustments for joint type and thick sections
- Pulse mode: peak and background current, frequency and peak time, with the average current worked out as you go
- AC balance (EN/EP) and AC frequency for aluminum and magnesium
- A built-in guide to when pulsing helps and when it doesn't
- Your own saved setups, stored on your device

Twelve alloys: mild steel, 4130/4140 chromoly, 304/316 and 410/430 stainless, 6061/6063 and 5052/5083 aluminum, cast aluminum, magnesium AZ31, pure copper, silicon bronze, titanium, and Inconel 625/718.

## Using it

No account and nothing to install. After the first visit it also works with no signal.

**To keep it on your phone,** open [the app](https://prbrutz.github.io/TIG-Welding-app/app.html), then:

- **iPhone (Safari):** tap **Share**, then **Add to Home Screen**. If there is no Share button, tap **•••** first.
- **Android (Chrome):** tap the **⋮** menu, then **Install app**.

## A note on the numbers

These are starting points to get you in the right range. They don't replace your machine's own chart, a qualified WPS, or the material certs. Run a test coupon when it matters.

Checked in December 2026 against published tables:

- Steel, stainless and aluminum amps, tungsten limits, rod sizes and gas flow: [Rapid Welding, TIG introduction](https://www.spiderhand.rapidwelding.com/files/TIG_Welding_Intro.pdf)
- Aluminum: [Maxal TIG parameters, via NCCER](https://drpdev.nccer.org/wp-content/uploads/2024/07/Typical-TIG-Parameters-For-Fillet-Welds-In-Aluminum.pdf) and [Open Washington, Welding 1](https://openwa.pressbooks.pub/welding1/?p=1503)
- Chromoly: [Miller, TIG welding 4130](https://www.millerwelds.com/resources/article-library/best-practices-for-tig-welding-of-4130-chrome-moly-tubing-in-general-motorsports-and-aerospace-applications)
- Copper amps, gas and preheat: [Aufhauser copper procedures](https://www.brazing.com/Support/Procedures_and_techniques/CopperWeldingProcedures.aspx)
- Silicon bronze heat limits: [Ampco Sil-Trode data](https://www.ampcometal.com/documents/ampco_sil_trode.pdf)

Not yet checked against a published table: amps for titanium, Inconel and magnesium. Silicon bronze uses the steel amps and half-inch aluminum is carried on from the 3/8 in figure, because no published chart was found for either.

## Files

Keep all of these together in the top folder of the repository:

- `app.html` is the tool itself
- `index.html` is the landing page
- `sw.js` makes it work offline. Raise the version number inside it with every update
- `manifest.json` is for the Home Screen install

The icons are built into the pages, so there are no separate image files to manage. Plain JavaScript, no build step. The only outside request is for the fonts, and the app works without them.

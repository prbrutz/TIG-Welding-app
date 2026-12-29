# TIG Console — Welding Parameter Reference

> **Quick version:** TIG Console is a web app for TIG welders — pick your metal and thickness and it instantly gives you the full setup: filler rod, tungsten, shielding gas, cup, polarity, and amperage range, plus an interactive pulse module with a live waveform and AC settings for aluminum. It opens in any browser with nothing to install and no account: https://prbrutz.github.io/TIG-Welding-app/

A single-page app that gives you a complete TIG (GTAW) starting setup for a given metal and thickness: which filler rod and tungsten to use, what diameters, what shielding gas and cup, your polarity, and an amperage range. It also has an interactive pulse module with a live waveform, AC settings for aluminum and magnesium, and a way to save your favorite setups.

It runs entirely in your web browser. It's free, there's nothing to install and no account to create. After the first visit it also works with no signal.

## What it tells you

Pick an **alloy** and a **thickness** and the app instantly shows:

- **Filler rod / wire** — the right ER (or AZ) designation, with a note on when to pick one option over another
- **Filler rod diameter** — sized to your metal thickness
- **Tungsten electrode** — type and color code, plus polarity (AC vs. DCEN)
- **Electrode diameter** — appropriate for the thickness
- **Amperage range** — a starting window, shown on a visual meter
- **Shielding gas and flow rate** — gas type for the alloy (argon, Ar/He for thick copper, trailing shield + back-purge for titanium) plus flow in CFH and L/min
- **Cup / nozzle size** and whether a **gas lens** is worth using
- **Tungsten stickout** guidance
- **Post-flow time, tungsten grind, joint-type and thick-section pointers**
- **Technique notes** specific to that metal (preheat, purging, contamination warnings, fire safety, etc.)

## How to use it

1. **Open it in any modern browser** (Chrome, Safari, Edge, Firefox) on a phone, tablet, or computer. To keep it on your phone: on iPhone, tap **Share → Add to Home Screen** (if there's no Share button, tap **•••** first); on Android, tap the **⋮** menu → **Install app**.
2. **Choose your base metal** from the first dropdown (mild steel, 304/316 stainless, 6061 aluminum, titanium, and so on).
3. **Choose your material thickness** from the second dropdown — listed in inches, millimeters, and gauge.
4. The full recommended setup appears below. Read down through the cards: filler, tungsten, gas, cup, and amperage.
5. If you're welding **aluminum or magnesium**, an **AC Settings** panel shows up automatically with electrode-negative balance and AC frequency.
6. Open the **Pulse Mode** panel if you want to experiment with pulsed current (see below).
7. **Save the setup** if you like it, so you can pull it back up later.

## The panels, in order

**Recommended setup** is the core — your filler, tungsten, polarity, and amperage range for the job, plus a card of technique notes tailored to that metal.

**Gas & cup** covers your shielding gas and flow rate, the cup size to run for that tungsten, whether a gas lens helps, and how far you can stick the tungsten out (never farther than the inside diameter of the cup). A **Technique extras** row follows with post-flow time (about one second per ten amps, and never less than ten seconds), tungsten grind pointers, joint-type amperage adjustments, and multi-pass guidance for thick sections.

**AC settings** only appears for aluminum and magnesium. The **EN balance** slider trades off penetration (more electrode-negative) against oxide cleaning (more electrode-positive), shown on a live bar. The **AC frequency** slider controls how fast the polarity switches — higher for a tight, focused arc; lower for a wider, softer puddle. Note this is the polarity-switch rate, which is a different thing from pulse frequency.

**Pulse mode** lets you turn pulsing on and watch it on a live oscilloscope-style waveform. Four sliders drive it: peak amps (the hot phase that melts and penetrates), background amps (the cool phase that lets the puddle freeze), frequency in pulses per second, and peak time percentage. The app fills in sensible starting values from your chosen metal and thickness, and it calculates your **average current** in real time so you can see how much heat you're actually putting in.

## When should you pulse?

The app includes a full guide on this, but the short version:

Pulsing helps most on **thin sheet** (less chance of blowing through), for **controlling distortion and warp**, on **out-of-position** welds (the puddle freezes instead of sagging), for a **steady cadence and stacked-dime look**, for **bridging gaps**, and near **heat-sensitive parts**. It's generally not worth it on **thick plate that needs maximum sustained heat**, for **fast high-deposition fill passes**, on **flat welds you already have dialed in**, or **while you're still learning the fundamentals**.

There are really two different jobs pulse does. **Low frequency** (roughly 0.5–10 pulses per second) is thermal control you can follow by eye and hand. **High frequency** (100–500+ pulses per second) is arc control — it stiffens and focuses the arc for cleaner starts and grain refinement, and is mostly used in automated and precision work.

One useful clarification built into the app: in TIG you pulse the **amperage (current), not the voltage**. TIG is a constant-current process, so the voltage just follows your arc length — there's no voltage set-point to pulse. (Pulsed MIG is a different process, where the pulses fire droplets of wire across the arc.) That's why the whole pulse calculator works in amps.

## Saved setups

The **Saved setups** section lets you name and store a complete configuration — alloy, thickness, AC, and pulse settings — and reload it with one tap. Each saved entry shows a quick summary. To delete one, tap ✕ and then **Delete?** Saved setups stay on your own device.

## Important — read this part

These are **general starting-point numbers**, meant to get you in the ballpark quickly. They are not a substitute for:

- the parameter chart on your own welding machine,
- a qualified Welding Procedure Specification (WPS) if you're doing code or structural work, or
- the actual material certs for what you're welding.

Every machine, joint design, fit-up, and operator is a little different, so treat the app's output as a reasonable place to start and then fine-tune from there. When in doubt, run a test coupon before you weld the real part.

## Who it's for

Hobbyists, students, and shop welders who want a fast, clear reference without digging through a binder of charts — and anyone curious about what pulsing actually does and when it's worth using.

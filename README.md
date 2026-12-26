# CompostKit — Greens, Browns, Black Gold

A free, single-file web app that balances your compost pile: add greens and browns by weight, see the carbon-to-nitrogen ratio and moisture instantly, and get the exact fix in kilograms.

**Live:** https://abhiramunni.github.io/compostkit/

## What it does
- **Balance calculator** — 12 materials (vegetable scraps, fruit peels, coffee grounds, grass, tea leaves, cow dung, dry leaves, newspaper, cardboard, coir, straw, sawdust), each with a C:N ratio, moisture and loose density. Add/remove rows, 4 presets (Balcony pot, Family bin, Leaf-fall rescue, Coffee corner).
- **Verdict + exact fix** — too green / balanced / a little brown / far too brown, with the kilograms of dry leaves or vegetable scraps needed to reach 30:1.
- **Layer cake** — your pile drawn as strata, plus mass, moisture, loose volume, greens:browns and expected finished compost (~40% of input mass).
- **Bin planner** — household size, method (hot / cold / vermicompost) and fill period → greens and browns per day, bin size to buy, expected harvest, turning dates and harvest date.
- **Care checklist** — 8 habits with progress, remembered on device.
- **Troubleshooter** — 6 symptoms (ammonia smell, dry and inactive, fruit flies, slimy, ants, never heats) with causes and fixes.
- **Saved piles, quiz, guides** — save pile snapshots, a 6-question green-or-brown quiz with best score, 6 plain-language guides, copyable pile plan, two-tap erase.

## Hand-checked examples
- Default pile (vegetable scraps 2 kg, dry leaves 1 kg, coffee grounds 0.5 kg, shredded newspaper 0.5 kg): carbon 0.889 kg, nitrogen 0.0245 kg → **36:1**, moisture **51%**, loose volume **19 litres**, finished compost **1.6 kg**, fix: add about **1.7 kg vegetable scraps**.
- Bin planner (4 people, 45-day fill, hot pile): 0.8 kg greens + 0.4 kg browns per day, 54 kg total, **160-litre bin**, about **22 kg** finished compost, ready in about 6 weeks, turn every 3 days.

## How the maths works
Dry matter = weight × (1 − moisture). Carbon ≈ 45% of dry matter. Nitrogen = carbon ÷ material C:N. Pile C:N = total carbon ÷ total nitrogen. Fix quantities solve the same equation for 30:1. Ratios are standard composting estimates — real materials vary, so use the sponge test and your nose too.

## Tech
One self-contained `index.html`, no backend, no signup, `localStorage` only (`compostkit_v1`). Warm editorial design (ivory paper, espresso ink, terracotta/bronze/amber), cinematic intro with tap-to-skip, Ken Burns photography, layered-strata layout. QA: 47/47 headless jsdom assertions (`qa-test.js`), `node --check` clean.

## Safety
Keep meat, dairy, oils and pet waste out of a home pile. Wash hands after handling compost.

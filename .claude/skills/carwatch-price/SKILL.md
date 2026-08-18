---
name: carwatch-price
description: >-
  Look up the true private-party value of each car in cars.csv using Kelley Blue
  Book (or Edmunds) in the browser, and record how far under value each asking
  price is. Use when the user wants to price/value the cars they've found, check
  what a Marketplace car is really worth, or "run carwatch-price". Second of four
  carwatch skills; reads cars.csv from carwatch-find, feeds carwatch-message.
allowed-tools: Read, Write, Edit, Bash
---

# carwatch-price

Prices every car that `carwatch-find` discovered, by reading its **private
party** value from Kelley Blue Book, and writes the value and the discount back
into the shared `cars.csv`.

## Prerequisites

- The agent can drive a browser signed into the user's own accounts (e.g.
  Claude in Chrome, Codex desktop Browser plugin, OpenClaw browser tool,
  Hermes). If no browser tool is available, stop and tell the user to turn on
  their browser (see setup) — this skill cannot run without it.
- `carwatch/cars.csv` exists and has rows without a `kbb_private_party` value.
- The user's ZIP code is in `carwatch/watchlist.md` as `zip:`. If missing, ask.

## What to do every run

For every car in `cars.csv` that has **no value yet** (`kbb_private_party`
empty), use the browser, one car at a time:

1. Go to **kbb.com** and click **"What's my car worth"**.
2. Choose Make/Model, then enter the **year, make, model**, the **mileage from
   the listing**, and the user's **ZIP code**.
3. Work through the wizard: pick the trim, choose **"Price with standard
   equipment"**, pick a colour if asked, choose **"Selling my car"**, leave
   **"Trade-In & Private Party Values"** ticked, and pick the condition — use
   **Good** unless the listing clearly says otherwise.
4. If it asks for an email, click **"Not now, maybe later"**.
5. Read the **PRIVATE PARTY** number. **Not** trade-in, **not** dealer retail.
   Private party is what a normal person pays a normal person.
6. Write into `cars.csv` next to that car:
   - `kbb_private_party` = the private-party value
   - `pct_under` = how far under value the asking price is, as a percentage,
     i.e. `round((kbb_private_party - price) / kbb_private_party * 100)`.

Do the cars **one at a time**, and **show the user the first one before doing
the rest** so they can confirm you're reading the right number.

## Faster / alternative sources

- KBB is ~8 clicks per car and can't be shortcut through the wizard. If the user
  prefers one page load, use
  `edmunds.com/[make]/[model]/[year]/appraisal-value/` — same three numbers, but
  it assumes 12,000 miles/year, so treat it as a quick check rather than exact.
- If the user would rather not touch a website at all, Vehicle Databases or
  MarketCheck sell the same numbers through an API the agent can call (requires
  the user's own API key).

## Guardrails

- Record only the **private-party** figure. Never substitute trade-in or dealer
  retail because it was easier to read.
- Blue Book is personal-use only: price cars the user is actually interested in,
  not hundreds at a time for a stored database.
- If a value can't be found for a car, leave it blank and note why — never guess.

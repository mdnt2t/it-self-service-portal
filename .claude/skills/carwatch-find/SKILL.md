---
name: carwatch-find
description: >-
  Find new used-car listings on Facebook Marketplace that match a saved watch
  list, dedupe against cars already seen, and append genuinely new ones to
  cars.csv. Use when the user wants to scan/watch Marketplace for cars, refresh
  their car search, or "run carwatch-find". First of four carwatch skills; it
  feeds cars.csv to carwatch-price, carwatch-message and carwatch-followup.
allowed-tools: Read, Write, Edit, Bash
---

# carwatch-find

Finds every new car matching the watch list and records it in the shared
`cars.csv` handoff file. This is the **finder** — it never prices or messages;
it only discovers listings and writes them down.

## Prerequisites

- A Facebook Marketplace MCP connector is configured (e.g. Secondhand MCP,
  marketplace-mcp, facebook-marketplace-mcp, Apify, or Firecrawl). If no such
  connector/tool is available, stop and tell the user to connect one before
  this skill can run.
- The shared data file lives at `carwatch/cars.csv` (repo-relative). Create it
  from `carwatch/cars.csv.example` on first run if it does not exist.

## Watch list

Read the watch list and search area from `carwatch/watchlist.md`. If that file
does not exist, create it from the template below and ask the user to fill it
in before searching:

```
# Watch list
models: Tacoma TRD, 4Runner, Civic Si, Miata NB
city: <your city>
radius_miles: 25
price_min: <your min>
price_max: <your max>
```

## What to do every run

1. **Search.** Use the Facebook Marketplace connector to search for each entry
   in `models`, near `city` within `radius_miles`, priced `price_min` to
   `price_max`.

2. **Dedupe against what's already saved.** Load the existing `cars.csv`. Only
   count a listing as **new** if the combination of `year`, `model`, `mileage`
   and `price` is one not already present. Sellers routinely delete and repost
   the same car to jump the feed, so **a new listing link does NOT mean a new
   car** — match on the car's attributes, not the URL.

3. **Append new cars** to `carwatch/cars.csv` with these columns:
   `title, price, mileage, year, model, location, link, date_found`.
   Leave the pricing/messaging columns (see the schema in
   `carwatch/README.md`) blank — later skills fill those in. Use today's date
   for `date_found`.

4. **Report.** Tell the user how many genuinely new cars were found, and list
   their titles and prices.

## First run

Run it once now and show the user what it found so they can confirm it works
before scheduling. To run it on a schedule, the user tells their agent:
"run carwatch-find every hour." (Finding cars can run in the cloud; the pricing
and messaging skills need a browser and a machine that stays awake.)

## Guardrails

- Never invent listings. If the connector returns nothing or errors, say so —
  do not fabricate rows.
- Do not message anyone or look up prices here. This skill only finds and
  records.

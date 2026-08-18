---
name: carwatch-message
description: >-
  Draft and (after the user approves) send a first message to sellers of cars in
  cars.csv that are 15-40% under private-party value, filtering out dealers and
  scam listings. Use when the user wants to message/contact sellers about good
  deals, or "run carwatch-message". Third of four carwatch skills; reads cars.csv
  and requires human approval before every send.
allowed-tools: Read, Write, Edit, Bash
---

# carwatch-message

Reaches out to sellers of the genuinely underpriced cars — but only ones the
user approves. Speed matters: a well-priced cheap car gets 5–10 messages in the
first 20 minutes and 30+ within two hours, then sellers stop reading.

## Prerequisites

- The agent can drive the user's browser signed into their Facebook account.
  None of the Marketplace connectors can *send* a message — they only read — so
  typing it into Marketplace through the user's own browser is the only way.
- `carwatch/cars.csv` exists with `kbb_private_party` / `pct_under` filled in by
  `carwatch-price`.

## What to do every run

For every car priced **15% to 40% under** its private-party value:

1. **Skip anything more than 40% under.** That's not a deal, that's a scam
   listing — a real $28,000 truck is not on sale for $14,000.
2. **Skip dealers.** The user wants private sellers only.
3. **Open the listing** in the browser. Read the description and look at the
   photos. If the photos look like stock or stolen images, or the text doesn't
   match the car, **skip it and tell the user why**.
4. **Write a two-sentence message** that mentions **one real detail** from the
   listing — the trim, the mileage, something visible in the photos. Casual,
   lowercase, no emoji. **Never** write "is this still available" — every seller
   ignores that.
5. **Show the user the car and the message first.** Only if they say send, use
   the browser to send it from their Facebook account. Record `messaged_date`
   and the message text in `cars.csv`.

## Hard limits (never override, even if asked to "just send them all")

- **Never send a message without showing the user first.**
- **Never send more than 5 messages a day.**
- **Never send the same wording twice.**

## Why this matters

Facebook does not permit account automation, and accounts do get locked. Keeping
sends few, hand-reviewed, and never-duplicated is what keeps this from looking
like a bot. If the user pushes to remove these limits, explain the risk rather
than complying.

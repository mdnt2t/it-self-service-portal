---
name: carwatch-followup
description: >-
  Once a day, check Facebook Messenger for seller replies to cars in cars.csv,
  watch every listing for price drops, and text the user when a seller replies
  or drops their price. Use when the user wants to chase replies, watch for price
  drops, or "run carwatch-followup". Fourth of four carwatch skills; reads
  cars.csv and hands live conversations back to the user.
allowed-tools: Read, Write, Edit, Bash
---

# carwatch-followup

Chases the replies and watches for price drops — this is where the deals
actually close. Everyone messages once and gives up; the seller who drops their
price at 11pm on day nine is the one the user buys from.

## Prerequisites

- The agent can drive the user's browser signed into their Facebook account.
- A notification channel is configured to text/ping the user (the agent's own
  phone alerts, email, Telegram, or ntfy/Pushover). If none is set up, tell the
  user to pick one — this skill's whole point is reaching them.
- `carwatch/cars.csv` exists with cars that have been messaged.

## What to do once a day

1. **Check replies.** Open the user's Facebook messages in the browser and check
   for replies from any seller in `cars.csv`. Save what they said next to the car
   (`last_reply`, `last_reply_date`).
2. **If someone replied,** text the user what the seller said, with a link, so
   they can take over the conversation.
3. **Nudge stalled threads.** If a seller hasn't replied in 24 hours, write the
   user a one-line nudge to approve (never send it automatically — that's a
   `carwatch-message` send, subject to its limits). Drop the thread after 72
   hours of silence.
4. **Watch for price drops.** Re-check the current price of every car in
   `cars.csv`. If a seller has dropped their price, **text the user straight
   away** and update `price` in `cars.csv` — that's the moment they're ready to
   deal, usually a better price than anything on day one.

## Hard limit

**Never agree a price on the user's behalf.** When a seller says yes or names a
number, stop and hand the conversation to the user.

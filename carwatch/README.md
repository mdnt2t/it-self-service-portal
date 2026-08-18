# Carwatch — the "Carvana killer"

Four Claude Code skills that do on Facebook Marketplace what Carvana does for a
$7k markup: find underpriced used cars, price them honestly, reach out to
sellers, and chase the deal. Adapted from The Hub / Episode 11
(angussewell.com). No app to run — you invoke the skills from your agent.

## The four skills

| Skill | What it does | How |
| --- | --- | --- |
| `carwatch-find` | Finds new cars matching your list | Your Facebook Marketplace MCP connector |
| `carwatch-price` | Looks up what each one is really worth | Browses Kelley Blue Book (private-party value) |
| `carwatch-message` | Drafts + sends the first message to a seller | Browses Marketplace, after you approve |
| `carwatch-followup` | Chases replies, watches for price drops | Browser + texts you |

They're separate on purpose: finding should fire hourly; messaging should only
fire when you're there to read it. They hand work to each other through one
shared file — **`carwatch/cars.csv`**.

## Setup (about 20 minutes, once)

1. **Pick an agent** that can add an MCP *and* drive a browser (Claude, Codex
   desktop, OpenClaw, Hermes; n8n/Gumloop can do find + followup but not the
   browser skills).
2. **Connect Marketplace** — search "facebook marketplace MCP" and add one
   (Secondhand MCP is the easiest: paste `secondhandmcp.com/mcp`, sign in).
   These are hobby projects and break; if one goes quiet, try the next.
3. **Turn on the browser** for your agent (it drives *your* browser, signed into
   *your* accounts). It only runs while your computer is awake and the agent is
   open.
4. **Pick where it texts you** — your agent's phone app, email, Telegram, or
   ntfy/Pushover.

Then fill in `carwatch/watchlist.md` and run `carwatch-find` once to confirm it
works. To schedule: tell your agent "run carwatch-find every hour."

## Shared data: `cars.csv`

Copy `cars.csv.example` to `cars.csv` on first run. Columns:

| Column | Written by | Meaning |
| --- | --- | --- |
| `title, price, mileage, year, model, location, link, date_found` | find | the listing |
| `kbb_private_party, pct_under` | price | true private-party value + % under asking |
| `messaged_date, message_text` | message | your approved outreach |
| `last_reply, last_reply_date` | followup | what the seller said |

`cars.csv` is gitignored — it holds live listing data and is personal to you.

## Two things to know before you start

- **Facebook doesn't allow account automation.** People get locked out. The
  skills cap sends at 5/day, never duplicate wording, and never send without
  your approval — keep it that way. Read every message before it goes.
- **Kelley Blue Book is personal-use only.** Price cars you're actually
  interested in, not hundreds for a stored database.

The money isn't in the first message — it's in the follow-up. Everyone messages
once and gives up.

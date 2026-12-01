# Belmont House Airshow

New project, started 30 November 2026. Budget: **£70,000**. Draft costs:
**£63,545** (30 November 2026), leaving £6,455 headroom. See `BUDGET.md`.

This folder carries everything learned from the Headcorn International Airshow
(HIA26 and the HIA27 campaign) into the new show. Nothing here is shared with
the Headcorn files except the build tools, which are reused, not copied.

| File | What it is |
|---|---|
| `README.md` | Facts, open questions and project setup |
| `PLAYBOOK.md` | What Headcorn taught us, rewritten for Belmont |
| `budget.csv` | Every line of the 30 Nov draft, with flags |
| `BUDGET.md` | Summary, what to check, headroom plan, break-even |
| `TIMELINE.md` | Month-by-month plan, counted back from show day |

## Facts - fill these in before anything is published

Every `[CONFIRM]` stays out of public copy until it's filled.

- Name: Belmont Airshow 2027 (from the draft budget) [CONFIRM public name]
- Date: Saturday 28 August 2027 (agreed). Tickets on sale Monday 11 January 2027.
- Prices: adult £39 advance (£45 gate), children 5-15 £15, under 5s free,
  family (2+2) £95, premiere seating £59 (name TBC), VIP marquee £190 (lunch,
  drinks, reserved parking). Proposed to Belmont 1 Dec 2026.
- Target audience: 3,000, mixed family.
- Title: suggested "Belmont Turns Back Time Airshow".
- Sponsor: to be agreed. Example: Bremont.
- Venue: Belmont House [CONFIRM which Belmont House. If it's Belmont House and
  Gardens near Faversham, Kent (Throwley, ME13), Headcorn Aerodrome is roughly
  20 miles away and could be the operating base.]
- Organiser: A.M.P. Productions Limited.
- Budget: £70,000 total event budget. Draft costs £63,545.
- From the draft: WWI aircraft (flying and static), other flying displays, model and battle pyro,
  a firework display, a VIP marquee, camping, a fun fair,
  a bar, a simulator, trade stalls and vehicle entries. Gate sales as well as
  advance tickets.
- Capacity: target 3,000. Wristbands budgeted for 3,000.
- Ticketing: [CONFIRM - Ticketflex or Weeztix, as at Headcorn]
- Website and socials: [CONFIRM domain and handles. Register them now.]

## The big difference from Headcorn

Headcorn is an airfield. A country house almost certainly isn't. That changes
the show:

- Aircraft display over the house and park, then return to a base airfield.
  No arrivals day, no taxiing past the crowd, no Fighter Row on the flightline.
- The ground show, the house and the gardens carry the day between displays.
  Plan for a 3-4 hour flying window, not 6.
- Premium is the VIP marquee (£190), with premiere seating (£59, name TBC) between it and general admission. Mustang Lounge sold out at Headcorn - the
  same buyers will pay for this. The draft has no cost against it yet.
- Permissions: a flying display needs CAA permission under CAP 403, a Flying
  Display Director, and a display line agreed with the house. Start this first.
  It sets the date and the crowd line, and the crowd line sets capacity.

## Reusing the Headcorn kit

- **Emails:** the build system at the repo root (`src/`, `scripts/`) works for
  any show. Add `src/emails/belmont-*.js`, a Belmont config and a Belmont logo.
  Keep the pre-flight checks: no dashes, no banned words, UTMs on every link.
- **Contact cleaning:** `scripts/clean_contacts.py` works on any Ticketflex or
  Weeztix export.
- **Stamps and poster tools:** `scripts/stamps.js`, `scripts/poster.js` work
  for aircraft reveals here too.
- **Photos:** do NOT reuse Headcorn photos for Belmont. James Hill's permission
  covered HIA. Ask him separately, or shoot Belmont fresh (see `PLAYBOOK.md`).
- **Mailing list:** Headcorn buyers are not Belmont subscribers. Under PECR,
  soft opt-in only covers the same organiser's similar products. Check who the
  organiser is before emailing the Headcorn list about Belmont.

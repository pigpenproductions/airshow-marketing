# Belmont House Airshow

New project, started 30 November 2026. Budget: **£70,000**.

This folder carries everything learned from the Headcorn International Airshow
(HIA26 and the HIA27 campaign) into the new show. Nothing here is shared with
the Headcorn files except the build tools, which are reused, not copied.

| File | What it is |
|---|---|
| `README.md` | Facts, open questions and project setup |
| `PLAYBOOK.md` | What Headcorn taught us, rewritten for Belmont |
| `budget.csv` | The £70k, line by line, with status and notes |
| `BUDGET.md` | How the £70k is split, why, and the break-even maths |
| `TIMELINE.md` | Month-by-month plan, counted back from show day |

## Facts - fill these in before anything is published

Every `[CONFIRM]` stays out of public copy until it's filled.

- Name: Belmont House Airshow [CONFIRM final name and year]
- Dates: [CONFIRM]
- Venue: Belmont House [CONFIRM which Belmont House. If it's Belmont House and
  Gardens near Faversham, Kent (Throwley, ME13), Headcorn Aerodrome is roughly
  20 miles away and could be the operating base.]
- Organiser: [CONFIRM - AMP Productions Limited, a new company, or the house]
- Budget £70,000: [CONFIRM - total event budget, or marketing only. The budget
  files assume total event budget. If it's marketing only, see the note at the
  end of `BUDGET.md`.]
- Capacity: [CONFIRM - parking and site licence limit]
- Ticketing: [CONFIRM - Ticketflex or Weeztix, as at Headcorn]
- Website and socials: [CONFIRM domain and handles. Register them now.]

## The big difference from Headcorn

Headcorn is an airfield. A country house almost certainly isn't. That changes
the show:

- Aircraft display over the house and park, then return to a base airfield.
  No arrivals day, no taxiing past the crowd, no Fighter Row on the flightline.
- The ground show, the house and the gardens carry the day between displays.
  Plan for a 3-4 hour flying window, not 6.
- Premium is different. Sell the house: terrace hospitality, a garden picnic
  enclosure, a house tour. Mustang Lounge sold out at Headcorn - the same
  buyers will pay for this.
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

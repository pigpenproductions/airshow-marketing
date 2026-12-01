# Belmont House Airshow

New project, started 30 November 2026. Budget: **£70,000**. Draft costs:
**£63,285** (30 November 2026), leaving £6,715 headroom. See `BUDGET.md`.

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
| `CLAUDE.md`, `claude-project/` | Standing rules for Claude (also the `belmont-airshow` skill) |
| `config.js` | Show name, date line, links, stamp wording. Every unknown is a placeholder |
| `emails/` | Belmont emails, one file each. Built by the shared email build |
| `assets/` | Belmont logo (not yet), cleared photos (none yet), reveal stamps |
| `build/`, `dist/`, `screenshots/` | Build output. Regenerate, don't edit |

## Facts - fill these in before anything is published

Every `[CONFIRM]` stays out of public copy until it's filled.

- Name: Belmont Airshow 2027 (from the draft budget) [CONFIRM public name]
- Dates: [CONFIRM]
- Venue: Belmont House [CONFIRM which Belmont House. If it's Belmont House and
  Gardens near Faversham, Kent (Throwley, ME13), Headcorn Aerodrome is roughly
  20 miles away and could be the operating base.]
- Organiser: AMP Productions Limited (confirmed 1 December 2026)
- Budget: £70,000 total event budget. Draft costs £63,285.
- From the draft: two static WWI aircraft, Spitfires, model and battle pyro,
  a firework display, a Spitfire hospitality enclosure, camping, a fun fair,
  a bar, a simulator, trade stalls and vehicle entries. Gate sales as well as
  advance tickets.
- Capacity: [CONFIRM - the draft orders 2,000 wristbands]
- Ticketing: [CONFIRM - Ticketflex or Weeztix, as at Headcorn]
- Website and socials: [CONFIRM domain and handles. Register them now.]

## The big difference from Headcorn

Headcorn is an airfield. A country house almost certainly isn't. That changes
the show:

- Aircraft display over the house and park, then return to a base airfield.
  No arrivals day, no taxiing past the crowd, no Fighter Row on the flightline.
- The ground show, the house and the gardens carry the day between displays.
  Plan for a 3-4 hour flying window, not 6.
- Premium is the Spitfire enclosure. Mustang Lounge sold out at Headcorn - the
  same buyers will pay for this. The draft has no cost against it yet.
- Permissions: a flying display needs CAA permission under CAP 403, a Flying
  Display Director, and a display line agreed with the house. Start this first.
  It sets the date and the crowd line, and the crowd line sets capacity.

## Reusing the Headcorn kit

- **Emails:** the build system at the repo root (`src/`, `scripts/`) works for
  any show. Belmont's config and emails live here. See "Build the kit" below.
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

## Build the kit

The Headcorn scripts and templates at the repo root are shared. `SHOW=belmont-house`
points them at this folder. From the repo root:

```
npm install
npm run belmont:build     # images, HTML, plain text, pre-flight checks
npm run belmont:shots     # belmont-house/screenshots/ at 600px and 375px, light and dark
npm run belmont:package   # belmont-house/dist/<slug>-mailchimp.zip and plain text
npm run belmont:all       # all three
npm run belmont:stamps    # reveal stamps into belmont-house/assets/stamps/
```

The build lists every `[CONFIRM ...]` and every CAPITALISED placeholder
(`WEBSITE_URL`, `SITE_DOMAIN` and so on) still in an email. Don't send while
any are left. It fails on dashes, emoji, banned words, missing alt text and
links without UTMs.

### What's built

- **Email 1, welcome** (`emails/belmont-1-welcome.js`). The automatic email to
  each new website sign-up. Belmont has no list, so this is the first email
  anyone gets. Type-only hero, no aircraft named, no photo. It promises
  subscribers hear first about the date, each aircraft and premium places.
  Keep that promise.
- **Reveal stamps** (`assets/stamps/`). CLASSIFIED and DECLASSIFIED in three
  provisional colours, numbered 01-08 for each aircraft announcement, plus two
  example posts on a plain background. Use them once an operator confirms an
  aircraft (see `PLAYBOOK.md`, Lineup announcements).
- **Poster and artboard tools** (`scripts/poster.js`, `scripts/artboard.js`).
  Used through an email's `art` or `poster` list. They need a cleared photo of
  an aircraft against open sky for the cut-out effect. None yet.

### Fill these in, in `config.js`

- [ ] Public name (working name: Belmont Airshow).
- [ ] Date and place line.
- [ ] Domain and handles: tickets, website, Instagram, Facebook, TikTok.
- [ ] Logo: `assets/belmont-logo.png`, transparent PNG. Until then a stand-in is drawn.
- [ ] Brand colours. The stamps use a provisional red, cream and green.
      The email template keeps Headcorn's dark canvas and red accent for now.

### In the welcome email

- [ ] One true, verified fact about Belmont House. Ideally its wartime story.
- [ ] Ground show list (draft: pyrotechnics, fireworks, fun fair, camping).
- [ ] Premium enclosure name and price.
- [ ] Sender name. (Organiser: AMP Productions Limited, filled in.)

### Mailing list

- Belmont starts with no list. Put the sign-up form on the site the day the
  show is announced, and send this welcome email from it.
- **Do not plan any send to the Headcorn list yet.** Under PECR, soft opt-in
  only covers the same organiser's similar products. The organiser is now
  confirmed as AMP Productions Limited. Whether that covers Headcorn buyers
  for Belmont needs a decision from Alex before anyone plans a send.
- Clean any Belmont ticketing export with `scripts/clean_contacts.py`, with the
  output outside the repo.

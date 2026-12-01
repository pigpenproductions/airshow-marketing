# Belmont House Airshow - playbook

What Headcorn taught us, rewritten for a new show at a country house. Read
this before writing any copy, ad or plan for Belmont.

## Core truths (from Headcorn 2026)

1. **General admission is a last-minute, weather-led buy.** About 40% of adult
   tickets sold in the final six days. Capacity in the final fortnight (ads,
   gate, staff, wristbands) matters as much as early marketing.
2. **Premium buyers plan early.** Mustang Lounge sold out. Sell Belmont's
   premium product first and hardest.
3. **Each price step is a marketing event.** Give every tier deadline its own
   countdown.
4. **Reels and aircraft announcements sell tickets.** Generic "come along"
   posts don't.
5. **Meta works.** Roundel-style creative was the engine. Link ads and boosts
   without purchase tracking are waste. Set up the Meta pixel and purchase
   event before the first pound is spent.
6. **Meta's ROAS is a ceiling.** Run a holdout to get a real number.
7. **Concrete facts beat adjectives.** "A quarter of the world's flying
   Hurricanes, in one field in Kent" beat "iconic warbirds".
8. **Build the media team first.** Too little coverage was the 2026 lesson. One
   press lead, two photographers, one videographer, minimum.

## What's different at Belmont

- **No airfield.** No arrivals day, no flightline seats, no taxiing. Aircraft
  display and leave. Fill the gaps with the ground show and the house.
- **The house is the second headliner.** Lead with one true fact about the house
  and the aircraft together. Find the house's real history first, especially
  any wartime use [CONFIRM]. That is the Belmont equivalent of Lashenden and
  the 354th Fighter Group.
- **New audience.** Country-house and garden visitors, National Trust and
  English Heritage members, local families. Different from Headcorn's
  aviation crowd. Test both in ads from day one.
- **No list.** Start the email sign-up the day the show is announced.

## Voice

- British English. Short declarative sentences. Concrete facts.
- Hyphens only. Never em or en dashes.
- Never: "unforgettable", "iconic", "don't miss out", "world-class",
  "best in the UK", "biggest". No emoji in emails.
- Price language stays light. Urgency comes only from true things: tier
  deadlines, limited premium places, advance-only tickets.
- Name an aircraft only once it's confirmed by the operator.
- Verify every historical and aircraft claim before publishing.
- One recommendation first. Simplest version first.

## Lineup announcements

Each confirmed aircraft gets: one graphic, one Instagram post (short), one
Facebook post (more story), one Reel where footage exists, one newsletter line.
Lead with the most surprising true fact. Credit the operator on the graphic.
Hold total counts ("X aircraft") until the lineup is final. The declassified
stamp reveal (`scripts/stamps.js`) works here.

## Coverage

- **Aviation specialist:** FlyPast, Aeroplane, Key Aero, Pilot, aviation
  YouTubers and podcasts. They work 2-3 months ahead.
- **Regional:** Kent Online / KM, BBC South East, ITV Meridian, BBC Radio Kent,
  KMFM, Heart. [CONFIRM - if Belmont isn't in Kent, swap for local outlets.]
- **Lifestyle:** Kent family guides, What's On listings, Visit Kent, house and
  garden press.
- **Every press release:** one headline fact, one quote from the organiser,
  dates, ticket link, credited photo. Under 400 words.
- Give media something exclusive: a pilot interview, a flypast photo position
  on the house terrace.

## Partners

Every partner gets a ready-made pack: graphic brief, two captions, a link with
UTM, a posting date. Start with Headcorn's: display operators, Polar
Helicopters, Navy Wings, trade stand charities (RNLI, RAFA, Demelza, Army
Careers, veterans' groups), local pubs and businesses. Add the house's own
channels, friends scheme and wedding/events list.

## Website

Same rules as the Headcorn Astra prompt (`../website/astra-prompt.md`):
- One H1 per page. Title under 60 characters, description under 155.
- A plain-text facts page and FAQ so Google and AI assistants quote the right
  dates, place and prices.
- Show company number and registered office on the site and T&Cs.
- A ticket button in reach on every page.
- Alt text on every image. Descriptive link text.

## Photos

The photographer owns the copyright, wherever the photo was taken. Get
permission in writing (photographer, competition entry form licence, or an
operator's media pack) and credit every photo. Headcorn photos are not
cleared for Belmont. Until Belmont has its own shoot, use operator media
packs with credit. Don't use photos of identifiable children without consent.

## Email

- Reuse the repo's email build (`npm run build`). It blocks dashes, emoji,
  banned words, missing alt text and links without UTMs.
- PECR: only email people who signed up, or bought from the same organiser
  and didn't opt out. Never bought-in lists or partner contacts.
- Clean ticketing exports with `scripts/clean_contacts.py`. Keep the output
  out of git - it holds personal data.

## Campaign ideas

Before doing any idea, say what number it moves, what it costs and when it
runs. Drop ideas that can't answer all three.

## Rules carried over

- Complaints go private before any public remedy. Exhibitors get warmth.
- Never link Alex or AMP to BoB26 Woodchurch.

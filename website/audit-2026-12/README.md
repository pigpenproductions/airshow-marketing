# headcornairshow.com: site check and fix list, 3 December 2026

I crawled all 29 URLs in the sitemap, rendered each one on a 390px phone and a
1280px desktop, clicked through every outbound booking link, and read the
live Weeztix and Ticketflex shops. Screenshots are in this folder.

**Short version.** The Framer Agent version of these fixes is `website/framer-agent-fix-prompt.md`. The SEO groundwork from October is in and mostly right.
Titles, meta descriptions, one visible H1 on the main pages, event structured
data and alt text on the hero are done. What's wrong now is mostly **sales
plumbing and stale content**: a dead booking link, a broken shop, a price that
doesn't match checkout, and a first aircraft announcement that the site
half-shows with placeholder text. Fix the P0 list this week. It's about an
hour in Framer, plus three settings changes in Weeztix, Ticketflex and Shopify.

Everything below needs your Framer login. I can't edit the site from here.
You can paste this file into Claude in Chrome, one section at a time, and it
can make the changes while you watch.

---

## P0: losing sales or trust now (do this week)

### 1. The /arrivals BOOK button goes to an empty shop
- `/arrivals` > BOOK links to `weeztix.shop/c283t964`, which says "There are
  currently no tickets being sold in this shop".
- **Fix:** point it at the working Futures shop, the same one the tickets page
  uses: `https://shop.weeztix.com/a40d5a68-afc7-4a0a-bf80-5fcd3f65e04b/tickets?shop_code=eq4k7wr5`
- Better: `/arrivals` and `/futures` are the same event with the same title and
  meta description. Google sees two pages competing. Keep `/futures`, and in
  Framer set a redirect from `/arrivals` to `/futures` (Site Settings >
  Redirects). Don't delete the page until the redirect is in.

### 2. The Futures & Arrivals Day price doesn't match checkout
- Weeztix charges **£10.00 + £0.81 fee**.
- The site says **£7.50** in the `/futures` body copy, the meta description of
  `/futures` and `/arrivals`, and the event structured data. The tickets page
  and `/arrivals` say £10.
- Advertising a price you don't charge is a Trading Standards problem.
- **Confirmed: £10.** Change every £7.50 to £10:
  - `/futures` body: "tickets are available for just £7.50" > "tickets are £10".
  - `/futures` and `/arrivals` meta description: "£10, free for veterans."
  - Home page structured data, `subEvent` > `offers` > `"price": "10.00"`.

### 3. Booking fees aren't in the headline price
- Weeztix adds a booking fee to every ticket (adult day £30.00 **+ £1.53**).
  The site says "from £30".
- Since April 2025 the Digital Markets, Competition and Consumers Act bans
  "drip pricing": a fee every buyer has to pay must be in the headline price.
- **Fix, simplest first:** absorb the fee in Weeztix (Shop settings > fees
  paid by organiser), so £30 is the real price. Otherwise, show the full
  price everywhere ("£31.53 incl. booking fee"). Check Ticketflex the same way.
  Check this with whoever handles your legal side before you choose. I'm
  flagging the risk, not giving legal advice.

### 4. The first 2027 aircraft is half-announced
The P-47 Thunderbolt "Nellie B" is on `/confirmed-aircraft`, but:
- The card shows placeholder text **"XYZ XYZ"**, a blank white image box and a
  lilac background (screenshot `02`).
- The same page still says "AIRCRAFT FOR 2027 WILL BE ANNOUNCED SOON" and "The
  2026 lineup. Headline acts for 2027 will be announced in the new year."
- The home page lineup still shows six CLASSIFIED cards.
- The red banner on every page says "First aircraft announced Black Friday!"
  That was last week. It now reads like a promise you missed (screenshot `01`).

**Fix:**
- Card: replace "XYZ XYZ" with one true line from the operator (Biggin Hill
  Heritage Hangar), add their photo with credit, and use the white card
  background used elsewhere.
- Page intro: "The first 2027 aircraft is confirmed. More headline acts are
  announced through the new year." Delete "AIRCRAFT FOR 2027 WILL BE ANNOUNCED
  SOON".
- Home lineup: set the first card in the "Lineup 2027" collection to Revealed,
  with the photo and the one-line fact, linking to the P-47 page.
- Banner: "First 2027 aircraft confirmed: P-47 Thunderbolt 'Nellie B'. Every
  ticket is an e-ticket, so it makes a good Christmas present." Link it to
  `/confirmed-aircraft`.
- Give the P-47 its own CMS page, slug `p-47-thunderbolt-nellie-b-headcorn-airshow-2027`,
  so the announcement can rank and be shared.
- Hold any fact about the aircraft until the operator has confirmed it.

### 5. `/futures` shows the wrong year on desktop and phone
- Desktop: "Join us on **Friday 26 June 2025** for our annual Schools & Seniors Day".
- Phone, FAQ: "When is the Schools & Seniors Day? Friday, **26 June 2026**".
- The breakpoints have different text. Only one was updated.
- **Fix:** in Framer, select the text on the Desktop breakpoint and on the
  Phone breakpoint, and paste the same copy into both:

  > Join us on Friday 25 June 2027 for Futures & Arrivals Day, the day before
  > the Headcorn International Airshow. Watch the display aircraft fly in,
  > see the rehearsals, and meet the people behind the show. Schoolchildren and
  > veterans come free. Everyone else is £10.

  FAQ answer: "Friday 25 June 2027, the day before the airshow weekend."
- Rename "Schools & Seniors Day" to "Futures & Arrivals Day" everywhere. Remove
  "senior citizens" from the free list unless they are still free. Typos: "an
  memorable" > "a memorable", "activites" > "activities".

### 6. The merch shop is down
- `shop.headcornairshow.com` returns "This store is unavailable" (Shopify 404).
  It's linked from the SHOP card on `/tickets`, three weeks before Christmas.
- **Fix:** reopen the Shopify store (usually an unpaid plan or a paused store),
  or hide the SHOP card until it's back.

### 7. Jeep Rides "BOOK" goes to a page that doesn't sell jeep rides
- On `/tickets`, Jeep Rides > BOOK goes to `/general-admission`. That page
  sells day, weekend and camping tickets only.
- **Fix:** link it to the jeep ride product, or change the button to "Coming
  soon" until it's on sale.

### 8. Analytics runs with no cookie consent
- Google Analytics (G-3C7SWLBXK7) loads on every page. There is no cookie
  banner, and no privacy or cookie policy page.
- UK law (PECR) needs consent before analytics cookies are set. You also take
  emails, phone numbers and postal addresses, so UK GDPR needs a privacy
  notice.
- **Fix:**
  1. Add Framer's built-in **Cookie Banner** (Insert > Cookie Banner). Set it
     to block analytics until accepted, and turn on Google Consent Mode.
  2. Add a `/privacy` page: who you are (AMP Productions Limited), what you
     collect (sign-up email, phone, postal address, contact form), why,
     Mailchimp as processor, how long you keep it, and how to unsubscribe or
     ask for deletion. Link it in the footer and under every sign-up form.
  3. Add the **Meta Pixel** behind the same banner. Right now the site has no
     pixel, so you can't retarget site visitors. That's the cheapest ad
     audience you'll have from January to June.

### 9. Wrong or old facts on the ticket platforms
- **Ticketflex** (Fighter Row, Mustang Lounge) event page: "Premium tickets
  for the **inaugural** Headcorn International Airshow!" 2027 is the second
  show. Change it to "Premium tickets for the Headcorn International Airshow
  2027."
- **`/vehicle-displays`:** "Be part of history at the **very first** Headcorn
  International Airshow!" Change it to "Apply to display your vehicle at the
  Headcorn International Airshow 2027."
- **Weeztix:** the shop shows US dates and a US flag ("6/25/27, 10:00 AM").
  Set the shop language to English (UK). The event end time says 5:00 PM; the
  site says the show closes at 6pm. Make them match.

---

## P1: makes more people buy (next two weeks)

### 10. Show the family prices on /tickets
Families are the core General Admission buyer. The tickets page only says
"From £30". The live shop already sells these:

| Ticket | Day | Weekend |
|---|---|---|
| Adult | £30 | £48 |
| Child / carer | £15 | £25 |
| Family | £75 | £120 |
| Under 5s | Free | Free |
| Camping (incl. weekend entry) | 1 person £89, 2 people £149, 4 people £240 | |

Put this table on `/tickets` under the General Admission card, and on
`/general-admission` above the Weeztix widget. Add one line saying what a
Family ticket covers: 2 adults and 2 children. Add the booking fee
if you don't absorb it (item 3). The ticket finder can now show totals too.

### 11. Cut the home page sign-up form from 9 fields to 1
- The "JOIN THE FLIGHT LINE DISPATCH" form asks for first name, last name,
  email and a full postal address. On a phone it is the second thing you see,
  above the lineup.
- Every extra field loses sign-ups. You need the email for lineup reveals.
- **Fix:** install `website/framer/RadarSignup.tsx` (the boarding-pass
  sign-up, built in November and not yet on the site). It sends email and
  the SMS opt-in straight to the same Mailchimp list. Steps are in
  `website/framer/README.md`. If you'd rather keep the current form, hide
  every field except email.
- While you're there, install `ArrivalsBoard.tsx` and `WelcomeTicker.tsx` too.
  The arrivals board turns each 2027 reveal into a 30-second update.

### 12. Fix the wrong FAQ answers on phones
The phone version of `/faq` has answers pasted under the wrong questions:
- "What facilities are there for toilets & baby change?" > "Yes. There are
  food and trade stands on site."
- "Will I get to meet any pilots/aircraft up close?" > "Yes, as long as you
  wear the wristband you are given on entry."
- "What happens if the weather is bad?" appears twice.

**Fix:** delete the extra phone-only items, so the phone shows the same list
as desktop. If you keep the two questions, write real answers:
- Toilets: "Yes. There are toilets across the site, including accessible
  toilets and baby change." [CONFIRM]
- Pilots and aircraft: "Many aircraft are on static display between flights,
  and Fighter Row puts you on the flightline as they start up." [CONFIRM]

### 13. /parking has a placeholder and an old crowd figure
- "We recommend coming early (gates open at **[time]**)" is live. Change it to
  "car parks open at 9am, gates at 10am".
- "With around **20,000 visitors** expected over the weekend" doesn't match
  2026 (about 8,000 people). Use "With thousands of visitors each day" or the
  real 2027 forecast.
- The meta description promises "directions by car and train from London".
  The page has no train information. Add a short "By train" section: Headcorn
  station is on the Southeastern line from London. [CONFIRM: walking distance
  to the gate, any shuttle, and taxi rank.] Add it to the FAQ too, since
  "airshow near London" is a target search.

### 14. /contact has no contact details
- It's just a form. There's no email, phone or address, and no company details.
- **Fix:** under the form add the show email, the address (Headcorn Aerodrome,
  Shenley Road, Headcorn, Ashford, Kent TN27 9HX), and "Headcorn International
  Airshow is run by AMP Productions Limited, company number 03313412,
  registered office Glassenbury Hill Farm, Glassenbury Road, Cranbrook, Kent TN17 2QF". UK companies must show their number and
  registered office on their website. Put the same line in the footer and the
  Terms.

### 15. Empty pages in the main menu
- **NEWS** in the header goes to `/news-updates`. It's blank: no heading, no
  posts, and its title is "Aircraft Updates" (screenshot `04`).
- `/aircraft-updates` is also blank, and its meta description still says 2026.
- **Fix:** add the P-47 announcement as the first news post and show the news
  collection on `/news-updates`. Set its title to "News | Headcorn International
  Airshow 2027". Point `/aircraft-updates` at `/confirmed-aircraft` with a
  redirect. Until there's news, link NEWS to `/confirmed-aircraft`.

---

## P2: Google and AI search, tidy-up (before the January reveals)

16. **2026 aircraft pages are orphaned.** `/confirmed-aircraft` now only lists
    the P-47, so the 10 pages from 2026 (Spitfire N3200, Seafire, Sabre and the
    rest) are linked only from the sitemap and each other. Add a "THE 2026
    LINEUP" section under the 2027 cards, using the existing collection. These
    pages have links pointing at them, so keeping them linked keeps their rank.
17. **Two H1s on every aircraft page.** The CMS template has the title and the
    subtitle both as H1. Set the subtitle to H2. Also fix in those pages: em
    dashes (7 pages), "iconic" (Seafire, Sabre, Catalina), "unforgettable"
    (Cobra). They're archive pages, so the 2026 dates can stay.
18. **`/ground-show` copy:** "world-class", "iconic", "from around the worlds
    world" (typo), and "100+ static aircraft and vehicles" [CONFIRM the number,
    or cut it]. 13 images have no alt text.
19. **`/terms-conditions`** and **`/vehicle-displays`** still have the default
    title "Headcorn International Airshow" and the generic description.
    `/vehicle-displays` has no H1. The Terms have no H1 on phones.
    - Terms: "Terms & Conditions | Headcorn International Airshow 2027"
    - Vehicle displays: "Vehicle Displays 2027 | Headcorn International Airshow",
      H1 "VEHICLE DISPLAYS".
20. **Camping:** the shop sells a 1-person pitch at £89. The page lists only 2-
    and 4-person packages. Add it.
21. **Alt text missing:** ground show 13 images, tickets 8, confirmed aircraft
    7, futures 6, home 6. Use `web-images/manifest.csv` for the photo pack.
    Logos, decorative shapes and blurred backgrounds get empty alt.
22. **`/general-admission` social image** is the logo PNG. Set it to `og-share.jpg`.
23. **Weeztix cookie pop-up** sits on top of the ticket widget on
    `/general-admission`, so a buyer has to dismiss two things before they see
    prices. Ask Weeztix whether the embed can skip its own banner when the
    host page already has consent, or link to the shop instead of embedding.

---

## What's working (leave it alone)

- Titles and meta descriptions on the main pages are 2027, under 60/155
  characters, and on brand.
- One visible H1 on home, tickets and the main pages. The duplicate H1s in the
  HTML are Framer's hidden breakpoint copies, which is fine.
- Organisation, venue, event and breadcrumb structured data are in.
- No horizontal scrolling on any page at 390px.
- The mobile hero: date, price and ticket button above the fold, live
  countdown, sticky "Get tickets" bar.
- Pages load in about 1 to 1.5 seconds on a fast connection. The heaviest are
  `/aircraft-updates` (1.9 MB) and `/general-admission` (1.2 MB, mostly the
  Weeztix embed).
- robots.txt and sitemap are fine.

## After you publish

Run the same checks again. I can re-crawl and confirm each item in a few
minutes. Then:
- Google Search Console > URL Inspection > Request indexing for `/`,
  `/tickets`, `/confirmed-aircraft` and the new P-47 page.
- Rich Results Test on `/` to check the event block after the price change.

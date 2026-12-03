# Framer Agent prompt: December fixes for headcornairshow.com

Made from the site check on 3 December 2026 (`website/audit-2026-12/README.md`).

## Which model

- **Use GPT 6.1 Sol** (Framer's default) for all of it. Framer's own guide
  recommends Sol for page edits and CMS work, and this job is mostly both.
- **Reasoning: medium. Fast Mode: off.** Fast Mode costs more tokens and buys
  nothing here.
- **If you're short of credits,** switch to **Luna** for PART 3 and PART 5.
  They're plain text changes, which Framer says Luna handles well.
- **Don't use Astra.** It's built for code components and creative layouts,
  and it ran out of credits half-way through the last job.
- If your picker shows Claude Sonnet, that's a fine alternative to Sol.

## How to use it

1. Duplicate the site, or work on a branch, before you start.
2. Paste the CONTEXT block, then **one PART at a time**. Check each one before
   you paste the next. Agents drift on long lists.
3. Don't publish until PART 6 has passed.
4. The Agent can't change Weeztix, Ticketflex or Shopify. That list is at the
   end, for you.

---

## CONTEXT (paste at the top of every part)

You are editing headcornairshow.com, the official website of the Headcorn International Airshow, in Framer. Fix the items in this part only. Don't redesign anything, don't move sections and don't change anything I haven't asked for.

FACTS. Use these exactly. Never invent aircraft, prices, numbers, quotes or facts.
- Show: Saturday 26 and Sunday 27 June 2027, Headcorn Aerodrome, Shenley Road, Headcorn, Ashford, Kent TN27 9HX.
- Futures & Arrivals Day: Friday 25 June 2027. £10. Schoolchildren and veterans go free.
- Car parks open 9am. Gates and the ground show open 10am. Flying from about noon. The show closes 6pm.
- General Admission, one day: adult £30, child or carer £15, family £75 (2 adults and 2 children). Children 5 and under go free.
- General Admission, weekend: adult £48, child or carer £25, family £120.
- Camping, including weekend entry for everyone on the booking: 1 person £89, 2 people £149, 4 people £240.
- Fighter Row from £75. Mustang Lounge from £140.
- Carer tickets are at the child rate, one carer per disabled visitor.
- Every ticket is an e-ticket, issued instantly. Advance tickets only. No sales on the gate.
- First 2027 aircraft confirmed: P-47 Thunderbolt "Nellie B", from the Biggin Hill Heritage Hangar. Don't write any other fact about it.
- 2027 is the second Headcorn International Airshow. Never call it the first, inaugural or "very first".
- Organiser: AMP Productions Limited, company number 03313412, registered office Glassenbury Hill Farm, Glassenbury Road, Cranbrook, Kent TN17 2QF.

VOICE
- British English. Short sentences. Concrete facts.
- Hyphens only. Never use em dashes (—) or en dashes (–).
- Never use "unforgettable", "iconic", "world-class", "don't miss out", "best in the UK" or "biggest".

FRAMER RULES
- Many pages have separate Desktop, Tablet and Phone versions of the same text. When you change text, change it on **every breakpoint**, then check each breakpoint shows the same words.
- Never change a URL slug of an existing page or CMS item.
- Never change a booking link unless this part tells you to.
- Each page has exactly one visible H1.

When you finish the part, list every change you made, page by page and breakpoint by breakpoint.

---

## PART 1: Booking links and prices

1. **/arrivals:** the BOOK button links to `https://weeztix.shop/c283t964`, an empty shop. Change it to `https://shop.weeztix.com/a40d5a68-afc7-4a0a-bf80-5fcd3f65e04b/tickets?shop_code=eq4k7wr5`
2. **Futures & Arrivals Day is £10.** Find every "£7.50" on the site and change it to "£10". It's in at least these places:
   - /futures body text: "For everyone else, tickets are available for just £7.50, offering fantastic value for a memorable day out" becomes "Everyone else is £10."
   - /futures and /arrivals page SEO description: "Watch the display aircraft fly in the day before the airshow. £10, free for veterans and schoolchildren. Headcorn Aerodrome, Kent, Friday 25 June 2027."
   - The home page custom code (Page Settings > Custom Code), in the JSON-LD block: in `subEvent` > `offers`, change `"price": "7.50"` to `"price": "10.00"`. Change nothing else in that block.
3. **/tickets, Jeep Rides card:** the BOOK button goes to /general-admission, which doesn't sell jeep rides. Change the button text to "COMING SOON" and remove its link.
4. **/tickets, SHOP card:** hide it on every breakpoint. The shop is offline. Don't delete it.
5. **/tickets, prices table.** Directly under the General Admission card, add a simple table, using the site's existing text styles. This is real text, not an image:

   | General Admission | One day | Weekend |
   |---|---|---|
   | Adult | £30 | £48 |
   | Child or carer | £15 | £25 |
   | Family (2 adults, 2 children) | £75 | £120 |
   | 5 and under | Free | Free |

   Under it: "Camping includes weekend entry: 1 person £89, 2 people £149, 4 people £240." Add the same table on /general-admission, above the ticket widget.
6. **/camping:** add "£89 - 1 person" above the 2-person line. Write each package as "£149 - up to 2 people".

---

## PART 2: The P-47 announcement

1. **The banner** at the top of every page reads "Every ticket is an e-ticket. Buy now, give it on Christmas Day. First aircraft announced Black Friday!" Change it to:
   "First 2027 aircraft confirmed: P-47 Thunderbolt 'Nellie B'. Every ticket is an e-ticket, so it makes a good Christmas present."
   Link the banner to /confirmed-aircraft. Keep the Christmas schedule override on it.
2. **/confirmed-aircraft, the P-47 card:**
   - Replace the placeholder "XYZ XYZ" with "From the Biggin Hill Heritage Hangar."
   - Change the lilac background to the white card style used on /tickets.
   - The image box is empty. Leave a clearly named empty image slot ("P-47 photo") and tell me. I'll add the operator's photo myself.
3. **/confirmed-aircraft, intro:**
   - Change "The 2026 lineup. Headline acts for 2027 will be announced in the new year." to "The first 2027 aircraft is confirmed. More headline acts are announced through the new year."
   - Delete the line "AIRCRAFT FOR 2027 WILL BE ANNOUNCED SOON".
4. **/confirmed-aircraft, 2026 archive:** under the 2027 cards, add a section with the H2 "THE 2026 LINEUP" that lists every item in the existing aircraft CMS collection as cards linking to its page. Reuse the existing card style.
5. **Home page, "THE 2027 LINEUP":** in the "Lineup 2027" CMS collection, set the first item to:
   - status Revealed;
   - name "P-47 THUNDERBOLT 'NELLIE B'";
   - one-line fact "From the Biggin Hill Heritage Hangar.";
   - Aircraft page link /confirmed-aircraft.

   Leave the other five as Classified.

---

## PART 3: Wrong dates and stale copy

1. **/futures.** The Desktop version says "Friday 26 June 2025" and the FAQ says "26 June 2026". On every breakpoint, replace the intro with:

   > Join us on Friday 25 June 2027 for Futures & Arrivals Day, the day before the Headcorn International Airshow. Watch the display aircraft fly in, see the rehearsals, and meet the people behind the show. Schoolchildren and veterans come free. Everyone else is £10.

   Also:
   - FAQ question "When is the Schools & Seniors Day?" becomes "When is Futures & Arrivals Day?", answer "Friday 25 June 2027, the day before the airshow weekend."
   - Replace "Schools & Seniors Day" with "Futures & Arrivals Day" everywhere.
   - Remove "senior citizens" from the free list.
   - Fix the typos "an memorable" and "activites".
2. **/vehicle-displays:** "Be part of history at the very first Headcorn International Airshow! Applications are now open for displaying vehicles." becomes "Apply to display your vehicle at the Headcorn International Airshow 2027. Applications are open now."
3. **/parking:**
   - "We recommend coming early (gates open at [time])" becomes "We recommend coming early (car parks open at 9am, gates at 10am)".
   - "With around 20,000 visitors expected over the weekend" becomes "With thousands of visitors each day".
4. **/ground-show:**
   - Remove "world-class" and "iconic".
   - "from around the worlds world" becomes "from around the world".
   - Replace the em dashes with hyphens.
   - Change "100+ Static aircraft and vehicles on display" to "Static aircraft and vehicles on display". Keep the stat style, but drop the number.
5. **/faq, Phone breakpoint only.** Phones show answers under the wrong questions, and the weather question twice. Make the Phone FAQ list exactly the same as the Desktop list. Delete these phone-only items:
   - "What facilities are there for toilets & baby change?"
   - "Will I get to meet any pilots/ aircraft up close?"
   - the second "What happens if the weather is bad?"

---

## PART 4: Contact, legal and cookies

1. **Footer, on every page.** Add one small line under "Photography: James Hill":
   "Headcorn International Airshow is run by AMP Productions Limited. Registered in England and Wales, company number 03313412. Registered office: Glassenbury Hill Farm, Glassenbury Road, Cranbrook, Kent TN17 2QF."
   Add a "Privacy" link in the footer Info column, pointing to /privacy.
2. **/contact.** Under the form, add:
   - "Headcorn International Airshow, Headcorn Aerodrome, Shenley Road, Headcorn, Ashford, Kent TN27 9HX"
   - the organiser line from item 1.
3. **/terms-conditions.** At the top, add: "These terms are set by AMP Productions Limited (company number 03313412), Glassenbury Hill Farm, Glassenbury Road, Cranbrook, Kent TN17 2QF." Make sure the page title "TERMS & CONDITIONS" is a visible H1 on the Phone breakpoint too.
4. **New page /privacy.** Use the same layout as /terms-conditions, with the H1 "PRIVACY". Write a plain privacy notice using these sections:
   - Who we are (the organiser line above).
   - What we collect: email, name, phone number and postal address when you sign up for news; your name, email and message when you use the contact form; site analytics through Google Analytics, only if you accept cookies.
   - Why: to send show news you asked for, to answer your message, and to understand how the site is used.
   - Who processes it: Mailchimp (email), Google (analytics), Weeztix and Ticketflex (ticket sales, under their own privacy policies).
   - How long we keep it: until you unsubscribe or ask us to delete it.
   - Your rights: unsubscribe from any email, or ask us for a copy of your data or to delete it, using the contact page. You can complain to the Information Commissioner's Office (ico.org.uk).

   Mark the page `[DRAFT - CHECK BEFORE PUBLISHING]` at the top so I review it.
5. **Cookie banner.** Insert Framer's built-in Cookie Banner on every page. Set it to:
   - block analytics until the visitor accepts;
   - turn on Google Consent Mode;
   - offer "Accept" and "Reject" with equal weight;
   - link to /privacy.

   Style it in navy #0A1543 with a red #D40F0F accept button. It must not cover the mobile "Get tickets" bar.
6. **Sign-up forms.** Under every email sign-up form, add: "We'll only email you about the airshow. Unsubscribe any time. Privacy notice." Link "Privacy notice" to /privacy.

---

## PART 5: Page titles and empty pages

Set these in each page's SEO settings:

| Page | Title | Description |
|---|---|---|
| /terms-conditions | Terms & Conditions \| Headcorn International Airshow 2027 | Ticket, camping and site terms for the Headcorn International Airshow, 26-27 June 2027, Headcorn Aerodrome, Kent. |
| /vehicle-displays | Vehicle Displays 2027 \| Headcorn International Airshow | Apply to display your classic, military or international vehicle at the Headcorn International Airshow, Kent, 26-27 June 2027. |
| /news-updates | News \| Headcorn International Airshow 2027 | Aircraft announcements and show news from the Headcorn International Airshow, Kent, 26-27 June 2027. |
| /aircraft-updates | Aircraft Updates \| Headcorn International Airshow 2027 | Aircraft confirmed for the Headcorn International Airshow 2027, Kent, and the 2026 lineup. |
| /privacy | Privacy \| Headcorn International Airshow | How the Headcorn International Airshow uses your data. |

Also:
1. **/vehicle-displays:** set "VEHICLE DISPLAYS AT HIA27" as the page's H1.
2. **/news-updates:** add a visible H1, "NEWS". The page is blank. Show the news collection on it. If the collection is empty, add a short line, "First 2027 aircraft confirmed: P-47 Thunderbolt 'Nellie B'.", linking to /confirmed-aircraft.
3. **/aircraft-updates** is blank. Add the line "See every confirmed aircraft." with a button to /confirmed-aircraft.
4. **The aircraft CMS page template** shows two H1s (title and subtitle). Change the subtitle to H2.
5. **/general-admission:** set the page's Social Image to the same image as /tickets.
6. **Alt text.** Add descriptive alt text to every image that has none on /ground-show, /tickets, /confirmed-aircraft, /futures and the home page. Describe what's in the photo, with the aircraft type and "Headcorn" where true. Logos, textures and blurred images get empty alt.

---

## PART 6: Check before publishing

Check, and report back on each line:
1. Search every page and every breakpoint for these, and list any left: "£7.50", "2025", "Schools & Seniors", "XYZ", "[time]", "20,000", "Black Friday", "inaugural", "very first", "iconic", "world-class", "unforgettable", "—", "–".
2. At 390px, 768px and 1280px: no sideways scrolling, the hero ticket button is above the fold on a phone, and the cookie banner doesn't cover the "Get tickets" bar.
3. Every page has exactly one visible H1.
4. Every BOOK button opens the right shop: General Admission, Fighter Row, Mustang Lounge, Futures, Camping, Helicopter flights.
5. Every placeholder or `[DRAFT]` marker you've left in.

Don't publish. Tell me when it's ready to review.

---

## Not for the Agent: you do these

1. **Weeztix:**
   - Shop language: English (UK).
   - Event end time: 6pm, not 5pm.
   - Decide on the booking fees. The adult day ticket is £30 + £1.53. Since April 2025, UK law (the DMCC Act) says fees every buyer must pay have to be in the advertised price. Either absorb them (organiser pays) or advertise the full price. Check this with your adviser.
   - Ask Weeztix whether the embedded widget can skip its own cookie pop-up.
2. **Ticketflex:** change "Premium tickets for the inaugural Headcorn International Airshow!" to "Premium tickets for the Headcorn International Airshow 2027." Check its fees in the same way.
3. **Shopify:** reopen shop.headcornairshow.com, then un-hide the SHOP card on /tickets.
4. **Framer redirects** (Site Settings > Redirects), once PART 1 is published: /arrivals to /futures. Only do this if you're happy for /arrivals to stop being its own page.
5. **Meta Pixel:** add it under Site Settings > Custom Code, set to load only after cookie consent, so you can retarget site visitors from January.
6. **The P-47 photo and fact line:** get both from the Biggin Hill Heritage Hangar, with the photo credit.
7. **After publishing:**
   - In Google Search Console, request indexing for /, /tickets and /confirmed-aircraft.
   - Run Google's Rich Results Test on the home page.
   - Then ask me to re-check the site.

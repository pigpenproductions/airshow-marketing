// Email 4: Christmas gift push. Send early to mid December 2026, last chance by 20 Dec.
// Bold template. Gifting is the one way to pull GA buyers forward, so the whole
// email sells a ticket as a present. Urgency comes from Christmas only:
// no price deadlines or price rises in this email.
// [CONFIRM] before sending: e-ticket confirmations can be forwarded or printed as a present.
// [CONFIRM] Ticket prices (as Email 1).
// Photography: James Hill, HIA 2026.

const path = require('path');
const photo = (f) => path.join(__dirname, '..', '..', 'assets', 'photos', f);

module.exports = {
  slug: 'email-4-christmas',
  template: 'bold',
  subject: 'Put June under the tree.',
  // A/B subject: 'The present they open in June.'
  campaign: 'hia27_christmas',
  preheader: 'Gift something to look forward to. Headcorn 2027 e-tickets, from £30.',
  credits: 'Photography: James Hill, Headcorn International Airshow 2026.',

  art: [
    {
      key: 'art_xmas',
      photo: photo('spitfire-flypast.jpg'),
      width: 600,
      height: 660,
      cutout: { mode: 'blue' },
      sky: 'linear-gradient(170deg,#6FA8DC 0%,#80B3E3 45%,#8AAED6 100%)',
      planeStyle: 'width:660px;left:-36px;top:104px;transform:rotate(-4deg)',
      layers: `<div style="position:absolute;left:0;right:0;top:30px;text-align:center"><div class="d fit" data-w="556">Put June</div></div>
        <div style="position:absolute;left:0;right:0;bottom:30px;text-align:center"><div class="d fit" data-w="556" style="color:#D40F0F">under the tree.</div></div>`,
      alt: 'Put June under the tree. A Spitfire in flight at Headcorn.',
    },
    {
      key: 'art_xmas_wrap',
      photo: photo('mustang-qi-close.jpg'),
      width: 600,
      height: 600,
      position: '50% 50%',
      shade: 'linear-gradient(180deg,rgba(5,7,15,.82) 0%,rgba(5,7,15,0) 34%,rgba(5,7,15,0) 50%,rgba(5,7,15,.94) 84%,rgba(5,7,15,.96) 100%)',
      layers: `<div style="position:absolute;left:22px;top:26px">
          <div class="d fit" data-w="556">No wrapping.</div>
        </div>
        <div style="position:absolute;left:22px;bottom:28px">
          <div class="d fit" data-w="556">No posting.</div>
        </div>`,
      alt: 'No wrapping. No posting. A P-51 Mustang up close at Headcorn.',
    },
    {
      key: 'gal_hurricane',
      photo: photo('hurricane-gz-close.jpg'),
      width: 282,
      height: 188,
      position: '50% 50%',
      alt: 'A Hawker Hurricane on the grass at Headcorn, pilot in the cockpit.',
    },
    {
      key: 'gal_catalina',
      photo: photo('catalina-jeeps.jpg'),
      width: 282,
      height: 188,
      position: '50% 50%',
      alt: 'A Catalina flying boat behind a line of wartime jeeps at Headcorn.',
    },
    {
      key: 'gal_mustang',
      photo: photo('mustang-flypast.jpg'),
      width: 282,
      height: 188,
      position: '50% 50%',
      alt: 'A P-51 Mustang banking past at Headcorn.',
    },
    {
      key: 'gal_aero',
      photo: photo('aerobatic-smoke.jpg'),
      width: 282,
      height: 188,
      position: '50% 50%',
      alt: 'An aerobatic aircraft trailing smoke over Headcorn.',
    },
    {
      key: 'gal_spitfire',
      photo: photo('spitfire-taxi-low.jpg'),
      width: 282,
      height: 188,
      position: '50% 50%',
      alt: 'A Spitfire taxiing towards the crowd at Headcorn.',
    },
    {
      key: 'gal_cub',
      photo: photo('cub-jd.jpg'),
      width: 282,
      height: 188,
      position: '50% 50%',
      alt: 'A Piper Cub in wartime markings on the grass at Headcorn.',
    },
  ],

  blocks: [
    { type: 'art', key: 'art_xmas', link: 'tickets', utmContent: 'hero' },
    {
      type: 'copy',
      key: 'intro',
      eyebrow: 'The gift of June',
      title: 'Gift something to look forward to.',
      paragraphs: [
        "A summer experience like no other. The world's most intimate airshow, on the grass at Headcorn Aerodrome, Saturday 26 and Sunday 27 June 2027.",
        'Spitfires, Hurricanes and Mustangs close enough to feel. Every ticket is an <span style="white-space:nowrap;">e-ticket</span>: print it, pop it in a card, and leave it under the tree.',
      ],
      cta: { label: 'Get tickets', link: 'tickets', utmContent: 'intro_cta' },
    },
    {
      type: 'prices',
      eyebrow: 'Stocking fillers',
      now: { label: 'Adult day', price: '£30' },
      steps: null,
      fallback: 'One ticket. Six months of looking forward to it.',
      listTitle: 'One for everyone on the list',
      rows: [
        { label: 'Adult weekend', price: '£48' },
        { label: 'Family day', note: '(2 adults, 2 children)', price: '£75' },
        { label: 'Family weekend', price: '£120' },
        { label: 'Child or carer', price: '£15, £25 weekend' },
      ],
    },
    { type: 'art', key: 'art_xmas_wrap', link: 'tickets', utmContent: 'wrap' },
    {
      type: 'typewall',
      eyebrow: 'Our first show. Last June.',
      lines: [{ text: '4 Hurricanes.' }, { text: 'One field in Kent.', red: true }],
      after: 'That was year one. Our inaugural show brought 30+ aircraft from 18 operators across four countries, 20+ WWII veterans and an RAF Chinook. Now we have support from all over the world, and 2027 goes bigger.',
    },
    {
      type: 'band',
      eyebrow: 'Christmas at Headcorn',
      title: 'Jingle bells. Merlin engines.',
      paragraphs: ["Dashing through the sky this June. Give someone a day on the crowd line, and a summer they'll talk about all year."],
      label: 'Get tickets',
      link: 'tickets',
      utmContent: 'band',
    },
    { type: 'signoff', lines: ['Merry Christmas from all of us at Headcorn.', 'See you in June.'] },
    {
      type: 'gallery',
      key: 'gallery',
      eyebrow: 'Headcorn 2026',
      title: 'Photos by James Hill',
      intro: 'A few favourites from last June.',
      keys: ['gal_hurricane', 'gal_catalina', 'gal_mustang', 'gal_aero', 'gal_spitfire', 'gal_cub'],
      link: 'tickets',
      utmContent: 'gallery',
    },
  ],
};

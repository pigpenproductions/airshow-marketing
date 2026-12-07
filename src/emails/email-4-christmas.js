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
      key: 'art_lights',
      photo: null,
      width: 600,
      height: 64,
      sky: '#07090F',
      layers: `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="64" viewBox="0 0 600 64"><defs><radialGradient id="g0"><stop offset="0" stop-color="#FF3B30" stop-opacity=".55"/><stop offset="1" stop-color="#FF3B30" stop-opacity="0"/></radialGradient><radialGradient id="g1"><stop offset="0" stop-color="#FFC23D" stop-opacity=".55"/><stop offset="1" stop-color="#FFC23D" stop-opacity="0"/></radialGradient><radialGradient id="g2"><stop offset="0" stop-color="#2FBF5B" stop-opacity=".55"/><stop offset="1" stop-color="#2FBF5B" stop-opacity="0"/></radialGradient><radialGradient id="g3"><stop offset="0" stop-color="#FFF1C4" stop-opacity=".55"/><stop offset="1" stop-color="#FFF1C4" stop-opacity="0"/></radialGradient><radialGradient id="g4"><stop offset="0" stop-color="#4DA3FF" stop-opacity=".55"/><stop offset="1" stop-color="#4DA3FF" stop-opacity="0"/></radialGradient></defs><circle cx="10" cy="36.0" r="15" fill="url(#g0)"/><circle cx="40" cy="40.0" r="15" fill="url(#g1)"/><circle cx="70" cy="36.0" r="15" fill="url(#g2)"/><circle cx="100" cy="24.0" r="15" fill="url(#g3)"/><circle cx="130" cy="36.0" r="15" fill="url(#g4)"/><circle cx="160" cy="40.0" r="15" fill="url(#g0)"/><circle cx="190" cy="36.0" r="15" fill="url(#g1)"/><circle cx="220" cy="24.0" r="15" fill="url(#g2)"/><circle cx="250" cy="36.0" r="15" fill="url(#g3)"/><circle cx="280" cy="40.0" r="15" fill="url(#g4)"/><circle cx="310" cy="36.0" r="15" fill="url(#g0)"/><circle cx="340" cy="24.0" r="15" fill="url(#g1)"/><circle cx="370" cy="36.0" r="15" fill="url(#g2)"/><circle cx="400" cy="40.0" r="15" fill="url(#g3)"/><circle cx="430" cy="36.0" r="15" fill="url(#g4)"/><circle cx="460" cy="24.0" r="15" fill="url(#g0)"/><circle cx="490" cy="36.0" r="15" fill="url(#g1)"/><circle cx="520" cy="40.0" r="15" fill="url(#g2)"/><circle cx="550" cy="36.0" r="15" fill="url(#g3)"/><circle cx="580" cy="24.0" r="15" fill="url(#g4)"/><path d="M-20,10.0 L-16,12.1 L-12,14.0 L-8,15.8 L-4,17.4 L0,18.9 L4,20.2 L8,21.4 L12,22.5 L16,23.4 L20,24.2 L24,24.9 L28,25.4 L32,25.7 L36,25.9 L40,26.0 L44,25.9 L48,25.7 L52,25.4 L56,24.9 L60,24.2 L64,23.4 L68,22.5 L72,21.4 L76,20.2 L80,18.9 L84,17.4 L88,15.8 L92,14.0 L96,12.1 L100,10.0 L104,12.1 L108,14.0 L112,15.8 L116,17.4 L120,18.9 L124,20.2 L128,21.4 L132,22.5 L136,23.4 L140,24.2 L144,24.9 L148,25.4 L152,25.7 L156,25.9 L160,26.0 L164,25.9 L168,25.7 L172,25.4 L176,24.9 L180,24.2 L184,23.4 L188,22.5 L192,21.4 L196,20.2 L200,18.9 L204,17.4 L208,15.8 L212,14.0 L216,12.1 L220,10.0 L224,12.1 L228,14.0 L232,15.8 L236,17.4 L240,18.9 L244,20.2 L248,21.4 L252,22.5 L256,23.4 L260,24.2 L264,24.9 L268,25.4 L272,25.7 L276,25.9 L280,26.0 L284,25.9 L288,25.7 L292,25.4 L296,24.9 L300,24.2 L304,23.4 L308,22.5 L312,21.4 L316,20.2 L320,18.9 L324,17.4 L328,15.8 L332,14.0 L336,12.1 L340,10.0 L344,12.1 L348,14.0 L352,15.8 L356,17.4 L360,18.9 L364,20.2 L368,21.4 L372,22.5 L376,23.4 L380,24.2 L384,24.9 L388,25.4 L392,25.7 L396,25.9 L400,26.0 L404,25.9 L408,25.7 L412,25.4 L416,24.9 L420,24.2 L424,23.4 L428,22.5 L432,21.4 L436,20.2 L440,18.9 L444,17.4 L448,15.8 L452,14.0 L456,12.1 L460,10.0 L464,12.1 L468,14.0 L472,15.8 L476,17.4 L480,18.9 L484,20.2 L488,21.4 L492,22.5 L496,23.4 L500,24.2 L504,24.9 L508,25.4 L512,25.7 L516,25.9 L520,26.0 L524,25.9 L528,25.7 L532,25.4 L536,24.9 L540,24.2 L544,23.4 L548,22.5 L552,21.4 L556,20.2 L560,18.9 L564,17.4 L568,15.8 L572,14.0 L576,12.1 L580,10.0 L584,12.1 L588,14.0 L592,15.8 L596,17.4 L600,18.9 L604,20.2 L608,21.4 L612,22.5 L616,23.4 L620,24.2" fill="none" stroke="#3A4152" stroke-width="1.6"/><g transform="rotate(11.9 10 22.0)"><rect x="7" y="22.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="10" cy="34.0" rx="5.2" ry="8" fill="#FF3B30"/><ellipse cx="8.4" cy="31.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(0.0 40 26.0)"><rect x="37" y="26.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="40" cy="38.0" rx="5.2" ry="8" fill="#FFC23D"/><ellipse cx="38.4" cy="35.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(-11.9 70 22.0)"><rect x="67" y="22.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="70" cy="34.0" rx="5.2" ry="8" fill="#2FBF5B"/><ellipse cx="68.4" cy="31.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(0.0 100 10.0)"><rect x="97" y="10.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="100" cy="22.0" rx="5.2" ry="8" fill="#FFF1C4"/><ellipse cx="98.4" cy="19.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(11.9 130 22.0)"><rect x="127" y="22.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="130" cy="34.0" rx="5.2" ry="8" fill="#4DA3FF"/><ellipse cx="128.4" cy="31.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(0.0 160 26.0)"><rect x="157" y="26.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="160" cy="38.0" rx="5.2" ry="8" fill="#FF3B30"/><ellipse cx="158.4" cy="35.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(-11.9 190 22.0)"><rect x="187" y="22.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="190" cy="34.0" rx="5.2" ry="8" fill="#FFC23D"/><ellipse cx="188.4" cy="31.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(0.0 220 10.0)"><rect x="217" y="10.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="220" cy="22.0" rx="5.2" ry="8" fill="#2FBF5B"/><ellipse cx="218.4" cy="19.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(11.9 250 22.0)"><rect x="247" y="22.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="250" cy="34.0" rx="5.2" ry="8" fill="#FFF1C4"/><ellipse cx="248.4" cy="31.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(0.0 280 26.0)"><rect x="277" y="26.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="280" cy="38.0" rx="5.2" ry="8" fill="#4DA3FF"/><ellipse cx="278.4" cy="35.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(-11.9 310 22.0)"><rect x="307" y="22.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="310" cy="34.0" rx="5.2" ry="8" fill="#FF3B30"/><ellipse cx="308.4" cy="31.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(0.0 340 10.0)"><rect x="337" y="10.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="340" cy="22.0" rx="5.2" ry="8" fill="#FFC23D"/><ellipse cx="338.4" cy="19.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(11.9 370 22.0)"><rect x="367" y="22.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="370" cy="34.0" rx="5.2" ry="8" fill="#2FBF5B"/><ellipse cx="368.4" cy="31.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(0.0 400 26.0)"><rect x="397" y="26.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="400" cy="38.0" rx="5.2" ry="8" fill="#FFF1C4"/><ellipse cx="398.4" cy="35.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(-11.9 430 22.0)"><rect x="427" y="22.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="430" cy="34.0" rx="5.2" ry="8" fill="#4DA3FF"/><ellipse cx="428.4" cy="31.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(0.0 460 10.0)"><rect x="457" y="10.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="460" cy="22.0" rx="5.2" ry="8" fill="#FF3B30"/><ellipse cx="458.4" cy="19.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(11.9 490 22.0)"><rect x="487" y="22.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="490" cy="34.0" rx="5.2" ry="8" fill="#FFC23D"/><ellipse cx="488.4" cy="31.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(0.0 520 26.0)"><rect x="517" y="26.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="520" cy="38.0" rx="5.2" ry="8" fill="#2FBF5B"/><ellipse cx="518.4" cy="35.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(-11.9 550 22.0)"><rect x="547" y="22.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="550" cy="34.0" rx="5.2" ry="8" fill="#FFF1C4"/><ellipse cx="548.4" cy="31.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g><g transform="rotate(0.0 580 10.0)"><rect x="577" y="10.0" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="580" cy="22.0" rx="5.2" ry="8" fill="#4DA3FF"/><ellipse cx="578.4" cy="19.0" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g></svg>`,
      alt: 'A string of Christmas lights.',
    },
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
    { type: 'art', key: 'art_lights', edit: 'lights_top' },
    { type: 'art', key: 'art_xmas', link: 'tickets', utmContent: 'hero' },
    {
      type: 'copy',
      key: 'intro',
      eyebrow: 'The gift of June',
      title: 'Gift something to look forward to.',
      paragraphs: [
        "A summer experience like no other. The UK's most intimate airshow, on the grass at Headcorn Aerodrome, Saturday 26 and Sunday 27 June 2027.",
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
    { type: 'art', key: 'art_lights', edit: 'lights_band', gap: 40 },
    {
      type: 'band',
      eyebrow: 'Christmas',
      title: 'Buy now. Give it on Christmas Day.',
      paragraphs: ['From £30 for an adult day. Every ticket is an <span style="white-space:nowrap;">e-ticket</span>.'],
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

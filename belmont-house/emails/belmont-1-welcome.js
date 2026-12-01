// Belmont 1: welcome email. Sent automatically to each new sign-up from the
// website form (Mailchimp: Automations > Welcome new subscribers). Bold template.
//
// Belmont has no list yet. Everyone who gets this signed up for Belmont
// themselves, so it meets PECR. It is NOT for the Headcorn list. The organiser
// is AMP Productions Limited (confirmed 1 Dec 2026). Whether Headcorn buyers
// can hear about Belmont under soft opt-in is a separate decision for Alex.
//
// No aircraft are named: none is confirmed by an operator yet. No photo: none
// is cleared for Belmont. Swap the painted sky for an operator media-pack
// photo (with credit) once one is cleared.

const { show } = require('../config');

module.exports = {
  slug: 'belmont-1-welcome',
  template: 'bold',
  subject: "You're on the Belmont list.",
  campaign: 'belmont27_welcome',
  preheader: 'The date, each aircraft and the first tickets. You hear first.',
  credits: null,

  art: [
    {
      key: 'art_bw_hero',
      photo: null,
      width: 600,
      height: 640,
      // Type on a painted evening sky. No aircraft until one is confirmed and cleared.
      sky: 'linear-gradient(180deg,#1B2B45 0%,#3D5A7A 46%,#C9A27A 86%,#E2C49B 100%)',
      layers: `<div class="s" style="position:absolute;left:24px;top:22px">${show.name}</div>
        <div class="s" style="position:absolute;right:24px;top:22px">2027</div>
        <div style="position:absolute;left:22px;bottom:34px">
          <div class="d fit" data-w="556">You're on</div><br>
          <div class="d fit" data-w="556" style="color:#B3262B;margin-top:6px">the list.</div>
        </div>`,
      alt: "You're on the list. Belmont Airshow 2027.",
    },
  ],

  blocks: [
    { type: 'art', key: 'art_bw_hero', link: 'website', utmContent: 'hero' },
    {
      type: 'copy',
      key: 'intro',
      eyebrow: 'Belmont Airshow 2027',
      title: 'A flying display at a country house.',
      greeting: true,
      paragraphs: [
        'Thanks for signing up. Belmont Airshow is a new show in the grounds of Belmont House, [CONFIRM place]. The first one is on [CONFIRM date].',
        // The house is the second headliner. One true, verified fact goes here,
        // ideally any wartime use. See PLAYBOOK.md, "What's different at Belmont".
        '[CONFIRM one true fact about Belmont House, verified, ideally its wartime story.]',
        'Aircraft display over the house and park. On the ground: [CONFIRM ground show, from the draft: battle and model pyrotechnics, a firework display, a fun fair, camping].',
      ],
    },
    {
      type: 'typewall',
      eyebrow: 'You hear first',
      lines: [{ text: 'The date.' }, { text: 'Each aircraft.' }, { text: 'First tickets.', red: true }],
      // Promise: subscribers get premium places before the public. Keep it.
      after: 'Each aircraft is announced once its operator confirms it. Premium enclosure places go to this list before anyone else. [CONFIRM premium enclosure name and price]',
    },
    {
      type: 'band',
      eyebrow: 'Follow along',
      title: 'Lineup news lands here first.',
      paragraphs: ['Between emails, the build-up is on Instagram and Facebook.'],
      label: 'Visit the website',
      link: 'website',
      utmContent: 'band',
      secondary: { label: 'Follow on Instagram', link: 'instagram', utmContent: 'band_instagram' },
    },
    { type: 'signoff', lines: ['See you at Belmont.'], name: '[CONFIRM sender name]', title: 'AMP Productions Limited' },
  ],
};

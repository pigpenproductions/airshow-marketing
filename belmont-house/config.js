// Belmont Airshow 2027: links, wording and hosted image URLs.
// Edit here, then run `npm run belmont:build` from the repo root.
//
// Nothing here is confirmed unless it says so. CAPITALISED placeholders and
// [CONFIRM ...] text are listed by the build as warnings. Don't send while
// any are left.

module.exports = {
  show: {
    name: 'Belmont Airshow', // working name from the draft budget [CONFIRM public name]
    textHeader: 'BELMONT AIRSHOW 2027\n[CONFIRM date]. Belmont House, [CONFIRM place]',
    dateLine: '[CONFIRM date]',
    placeLine: 'Belmont House, [CONFIRM place]',
    domain: 'SITE_DOMAIN', // footer link text, e.g. belmontairshow.co.uk [CONFIRM and register]
    logo: 'belmont-logo.png', // in belmont-house/assets/. Until it exists, the build draws a stand-in.
    assetPrefix: 'belmont',
    standinWordmark: ['BELMONT', 'AIRSHOW', '2027'],
    // Screenshots only. Mailchimp fills *|LIST:ADDRESSLINE|* from the audience settings.
    previewAddress: 'AMP Productions Limited, [list address line]', // organiser confirmed 1 Dec 2026
    stamps: {
      top: 'BELMONT AIRSHOW',
      code: 'BELMONT 27',
      // Provisional country-house palette until there is a brand [CONFIRM].
      // `red` is the accent the example posts use.
      colours: { red: '#B3262B', cream: '#F3EEDF', green: '#1F3A2E' },
      examplePhoto: null, // no Belmont photo is cleared yet. Headcorn photos are not cleared for Belmont.
      exampleTop: 'BELMONT AIRSHOW · <b>2027</b>',
      exampleFoot: ['Date to be announced · Belmont House', 'Sign up for first news'],
    },
  },

  links: {
    tickets: 'https://TICKET_URL',
    website: 'https://WEBSITE_URL/',
    instagram: 'https://INSTAGRAM_URL',
    facebook: 'https://FACEBOOK_URL',
    tiktok: 'https://TIKTOK_URL',
  },

  // Mailchimp needs absolute image URLs. Upload each file to Content Studio,
  // copy its URL here, and rebuild. Left empty, the build uses local paths,
  // which work for the zip import, previews and screenshots.
  imageUrls: {
    logo: '',
    badge: '',
    art_bw_hero: '',
  },
};

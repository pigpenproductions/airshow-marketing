// Links and hosted image URLs. Edit here, then run `npm run build`.
// Anything still set to a CAPITALISED placeholder is listed by the build as a warning.

module.exports = {
  // Who the emails and graphics speak for. Other shows set the same fields
  // in their own config.js (see belmont-house/config.js).
  show: {
    name: 'Headcorn International Airshow', // logo alt text
    textHeader: 'HEADCORN INTERNATIONAL AIRSHOW\n26-27 June 2027. Headcorn Aerodrome, Kent',
    dateLine: '26-27 June 2027',
    placeLine: 'Headcorn Aerodrome, Kent',
    domain: 'headcornairshow.com', // footer link text
    logo: 'hia-logo.png', // in assets/
    assetPrefix: 'hia', // build/assets/<prefix>-logo-plate.png, <prefix>-badge.png
    standinWordmark: ['HEADCORN', 'INTERNATIONAL', 'AIRSHOW'],
    previewAddress: 'AMP Productions Limited, [list address line]',
    stamps: {
      top: 'HEADCORN INTERNATIONAL AIRSHOW',
      code: 'HIA27',
      colours: { red: '#D40F0F', white: '#F4F5F8', navy: '#0A1543' },
      examplePhoto: 'photos/spitfire-flypast.jpg', // in assets/, or null for a plain background
      exampleTop: 'HEADCORN INTERNATIONAL AIRSHOW · <b>HIA27</b>',
      exampleFoot: ['26-27 June 2027 · Kent', 'Tickets on sale now'],
    },
  },

  links: {
    tickets: 'https://headcornairshow.com/tickets',
    website: 'https://headcornairshow.com/',
    instagram: 'https://www.instagram.com/headcornairshow/',
    facebook: 'https://www.facebook.com/headcornairshow',
    tiktok: 'https://www.tiktok.com/@headcornairshow',
  },

  // Mailchimp needs absolute image URLs. Upload each file to Content Studio,
  // copy its URL here, and rebuild. Left empty, the build uses local
  // assets/ paths, which only work for previews and screenshots.
  imageUrls: {
    logo: '',
    'hero-tier1': '',
    'hero-premium': '',
    'poster-reintro': '',
    badge: '',
    art_hero: '',
    art_theme: '',
    art_xmas: '',
    art_xmas_wrap: '',
    gal_hurricane: '',
    gal_catalina: '',
    gal_mustang: '',
    gal_aero: '',
    gal_spitfire: '',
    gal_cub: '',
    art_flying: '',
    art_t1_hero: '',
    art_t1_taxi: '',
  },
};

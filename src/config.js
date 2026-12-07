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
    badge: 'https://mcusercontent.com/9594729bee0ee991ebd485166/images/2ff0e7c7-5384-4345-0482-d6421529ca54.png',
    art_hero: '',
    art_theme: '',
    art_xmas: 'https://mcusercontent.com/9594729bee0ee991ebd485166/images/67fc4d7a-d076-0f3a-e41c-62e78cce1a09.jpg',
    art_lights: 'https://mcusercontent.com/9594729bee0ee991ebd485166/images/8a9339cf-f8a4-f617-6b84-264d532d0738.jpg',
    art_xmas_wrap: 'https://mcusercontent.com/9594729bee0ee991ebd485166/images/c4bf4f10-9355-7067-7d05-ce5ec19d06bb.jpg',
    gal_hurricane: 'https://mcusercontent.com/9594729bee0ee991ebd485166/images/d9830436-de56-ff8c-b55d-50e4a4197c64.jpg',
    gal_catalina: 'https://mcusercontent.com/9594729bee0ee991ebd485166/images/8bd8bbdc-2a4b-d5a5-6bbc-16b35a44df77.jpg',
    gal_mustang: 'https://mcusercontent.com/9594729bee0ee991ebd485166/images/bbcf117e-3963-23e9-a6f5-5b303f099dc9.jpg',
    gal_aero: 'https://mcusercontent.com/9594729bee0ee991ebd485166/images/b96549a1-8fa2-342f-0169-e55a7fec95a8.jpg',
    gal_spitfire: 'https://mcusercontent.com/9594729bee0ee991ebd485166/images/c596df49-4a8c-37c3-8aab-842f9a291a19.jpg',
    gal_cub: 'https://mcusercontent.com/9594729bee0ee991ebd485166/images/f75df1cd-653a-3893-fa0c-4f50eb03eb06.jpg',
    art_flying: '',
    art_t1_hero: '',
    art_t1_taxi: '',
  },
};

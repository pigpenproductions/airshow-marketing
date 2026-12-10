// Christmas gift social set for HIA27: a 4-slide 4:5 carousel and a 9:16 Story.
// Companion to Email 4. Slide 1 and the Story use the Catalina at dusk (photographer to confirm). Output: social/christmas/*.jpg
// at 1080 wide. Photography: James Hill, HIA 2026.
//   node scripts/social-xmas.js

const path = require('path');
const fs = require('fs');
const { launch } = require('./browser');
const { renderArt } = require('./artboard');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'social', 'christmas');
const photo = (f) => path.join(ROOT, 'assets', 'photos', f);
const RED = '#D40F0F';

// A string of Christmas lights as inline SVG, `w` wide.
function lights(w, { top = 0, sag = 16, step = 28 } = {}) {
  const cols = ['#FF3B30', '#FFC23D', '#2FBF5B', '#FFF1C4', '#4DA3FF'];
  const span = 120;
  const anchors = [];
  for (let x = -20; x <= w + span; x += span) anchors.push(x);
  const y = (x) => {
    for (let i = 0; i < anchors.length - 1; i++) {
      const [a, b] = [anchors[i], anchors[i + 1]];
      if (x >= a && x <= b) { const t = (x - a) / (b - a); return 10 + sag * 4 * t * (1 - t); }
    }
    return 10;
  };
  let wire = '';
  for (let x = -20; x <= w + 20; x += 4) wire += `${x === -20 ? 'M' : 'L'}${x},${y(x).toFixed(1)} `;
  let glows = '', bulbs = '', n = 0;
  for (let x = 10; x < w; x += step) {
    const yy = y(x), c = cols[n++ % cols.length];
    const ang = ((Math.atan2(y(x + 1) - y(x - 1), 2) * 180) / Math.PI) * 0.8;
    glows += `<circle cx="${x}" cy="${yy + 14}" r="15" fill="url(#g${cols.indexOf(c)})"/>`;
    bulbs += `<g transform="rotate(${ang.toFixed(1)} ${x} ${yy})"><rect x="${x - 3}" y="${yy}" width="6" height="5" rx="1" fill="#2A2F3A"/><ellipse cx="${x}" cy="${yy + 12}" rx="5.2" ry="8" fill="${c}"/><ellipse cx="${x - 1.6}" cy="${yy + 9}" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g>`;
  }
  const grads = cols.map((c, i) => `<radialGradient id="g${i}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('');
  return `<svg style="position:absolute;left:0;top:${top}px;z-index:5" width="${w}" height="64" viewBox="0 0 ${w} 64"><defs>${grads}</defs>${glows}<path d="${wire}" fill="none" stroke="#3A4152" stroke-width="1.6"/>${bulbs}</svg>`;
}

const tag = (text, style = '') => `<div class="s" style="font-size:12px;${style}">${text}</div>`;
const foot = (left, right, color = '#fff') => `<div style="position:absolute;left:22px;right:22px;bottom:18px;display:flex;justify-content:space-between;color:${color}">${tag(left)}${tag(right)}</div>`;

const W = 540;
const specs = [
  {
    // The Catalina at dusk, Headcorn 2026: the most unusual shot we have.
    file: 'xmas-carousel-1.jpg',
    photo: photo('catalina-dusk.jpg'),
    width: W, height: 675,
    sky: 'linear-gradient(180deg,#07090F 0%,#07090F 11%,#123A63 16%,#3F7FAE 26%,#4E93C0 30%,#4E93C0 34%,#151912 72%,#0F120D 100%)',
    photoStyle: 'left:-70px;top:150px;width:680px;-webkit-mask-image:linear-gradient(180deg,transparent 0%,#000 14%,#000 86%,transparent 100%)',
    shade: 'linear-gradient(180deg,rgba(5,7,15,0) 0%,rgba(5,7,15,.25) 14%,rgba(5,7,15,0) 34%,rgba(5,7,15,0) 70%,rgba(5,7,15,.55) 100%)',
    layers: `<div style="position:absolute;left:0;right:0;top:90px;text-align:center"><div class="d fit" data-w="500">Put an airshow</div></div>
      <div style="position:absolute;left:0;right:0;bottom:50px;text-align:center"><div class="d fit" data-w="500" style="color:#E3141B">under the tree.</div></div>
      ${foot('Headcorn International Airshow', 'Swipe &rarr;')}`,
    front: lights(W, { top: 4 }),
  },
  {
    file: 'xmas-carousel-2.jpg',
    photo: photo('mustang-qi-close.jpg'),
    width: W, height: 675,
    position: '50% 50%',
    shade: 'linear-gradient(180deg,rgba(5,7,15,.86) 0%,rgba(5,7,15,0) 30%,rgba(5,7,15,0) 48%,rgba(5,7,15,.95) 78%,rgba(5,7,15,.97) 100%)',
    layers: `<div style="position:absolute;left:20px;top:26px"><div class="d fit" data-w="500">No wrapping.</div></div>
      <div style="position:absolute;left:20px;bottom:96px"><div class="d fit" data-w="500">No posting.</div></div>
      <div style="position:absolute;left:22px;right:22px;bottom:30px;font-family:Geist;font-size:19px;line-height:26px;color:#F4F5F8">Every ticket is an e-ticket. Print it, pop it in a card, done.</div>`,
  },
  {
    file: 'xmas-carousel-3.jpg',
    photo: photo('hurricane-gz-close.jpg'),
    width: W, height: 675,
    position: '30% 50%',
    shade: 'linear-gradient(180deg,rgba(5,7,15,0) 0%,rgba(5,7,15,.15) 30%,rgba(5,7,15,.92) 54%,rgba(5,7,15,.98) 100%)',
    layers: `<div style="position:absolute;left:22px;right:22px;bottom:30px">
        ${tag('Our first show. Last June.', `color:${RED};margin-bottom:12px`)}
        <div class="d fit" data-w="496">4 Hurricanes.</div><br>
        <div class="d fit" data-w="496" style="color:${RED};margin-top:4px">One field in Kent.</div>
        <div style="font-family:Geist;font-size:18px;line-height:25px;color:#C9CEDC;margin-top:16px">30+ aircraft from 18 operators across four countries. 20+ WWII veterans. Now with support from all over the world, and 2027 goes bigger.</div>
      </div>`,
  },
  {
    file: 'xmas-carousel-4.jpg',
    photo: photo('spitfire-taxi-low.jpg'),
    width: W, height: 675,
    position: '50% 60%',
    shade: 'linear-gradient(180deg,rgba(5,7,15,.95) 0%,rgba(5,7,15,.88) 44%,rgba(5,7,15,.2) 74%,rgba(5,7,15,.55) 100%)',
    layers: `<div style="position:absolute;left:22px;right:22px;top:96px">
        <div class="d fit" data-w="496">Gift something</div><br>
        <div class="d fit" data-w="496" style="color:${RED};margin-top:4px">to look forward to.</div>
        <div style="font-family:Geist;font-size:18px;line-height:26px;color:#F4F5F8;margin-top:20px">The UK's most intimate airshow.<br>26-27 June 2027, Headcorn Aerodrome, Kent.</div>
        <div style="display:inline-block;margin-top:22px;background:${RED};color:#fff;border-radius:999px;padding:12px 22px;font-family:Geist;font-weight:600;font-size:18px">E-tickets from £30 &rarr; link in bio</div>
      </div>
      ${foot('headcornairshow.com', 'Photo: James Hill')}`,
    front: lights(W, { top: 8 }),
  },
  {
    // Story: the Catalina at dusk. Keep the lower-middle clear for the link sticker.
    file: 'xmas-story.jpg',
    photo: photo('catalina-dusk.jpg'),
    width: W, height: 960,
    sky: 'linear-gradient(180deg,#07090F 0%,#07090F 12%,#123A63 17%,#3F7FAE 26%,#4E93C0 31%,#4E93C0 36%,#151912 62%,#0F120D 100%)',
    photoStyle: 'left:-120px;top:262px;width:740px;-webkit-mask-image:linear-gradient(180deg,transparent 0%,#000 14%,#000 86%,transparent 100%)',
    layers: `<div style="position:absolute;left:0;right:0;top:150px;text-align:center"><div class="d fit" data-w="490">Put an airshow</div></div>
      <div style="position:absolute;left:0;right:0;top:700px;text-align:center"><div class="d fit" data-w="490" style="color:#E3141B">under the tree.</div></div>
      <div style="position:absolute;left:30px;right:30px;bottom:56px;text-align:center;font-family:Geist;font-size:21px;line-height:29px;color:#F4F5F8;font-weight:600">Headcorn 2027 e-tickets, from £30.<br>Print it. Pop it in a card.</div>`,
    front: lights(W, { top: 48 }),
  },
];

// Poster style: the Catalina cut out on a twilight gradient, logo at the top,
// the gift line at the bottom. Cutout: assets/photos/catalina-dusk-cutout.png.
const CUT = 'file://' + photo('catalina-dusk-cutout.png');
const LOGO_W = 'file://' + path.join(ROOT, 'assets', 'hia-logo-white.png');
const TWILIGHT =
  'linear-gradient(180deg,#060B1C 0%,#0B1838 16%,#1C3566 29%,#56669A 37%,#C99099 43%,#EFAA8B 48%,#D4928F 52%,#8A6A8E 58%,#3A3866 66%,#151632 76%,#08091A 100%)';
const posterSpec = (file, H, { planeTop, planeW, textTop }) => ({
  file,
  photo: null,
  width: W, height: H,
  sky: TWILIGHT,
  layers: `<img src="${LOGO_W}" style="position:absolute;left:50%;top:${Math.round(H * 0.06)}px;width:96px;margin-left:-48px;opacity:.96">
    <img src="${CUT}" style="position:absolute;left:50%;top:${planeTop}px;width:${planeW}px;margin-left:-${planeW / 2}px;filter:brightness(1.22) contrast(1.05) drop-shadow(0 18px 24px rgba(8,6,20,.45))">
    <div style="position:absolute;left:0;right:0;top:${textTop}px;text-align:center">
      <div class="d fit" data-w="420">Put an airshow</div><br>
      <div class="d fit" data-w="420" style="color:#FF4B4B;margin-top:4px">under the tree.</div>
      <div class="s" style="margin-top:22px;font-size:11px;color:#E8DCEB">26-27 June 2027 &middot; Headcorn Aerodrome, Kent</div>
      <div class="s" style="margin-top:8px;font-size:11px;color:#E8DCEB">E-tickets from £30 &middot; headcornairshow.com</div>
    </div>`,
});
specs.push(posterSpec('xmas-poster.jpg', 675, { planeTop: 236, planeW: 500, textTop: 452 }));
specs.push(posterSpec('xmas-poster-story.jpg', 960, { planeTop: 362, planeW: 480, textTop: 640 }));

// Poster, top-down: the Catalina from the drone shot of the flight line (HIA 2026),
// cut out on a flat colour. Two colourways.
const TOP = 'file://' + photo('catalina-topdown-cutout.png');
const flatPoster = (file, H, bg, { planeTop, planeW, glow }) => ({
  file,
  photo: null,
  width: W, height: H,
  sky: bg,
  layers: `<img src="${LOGO_W}" style="position:absolute;left:50%;top:${Math.round(H * 0.07)}px;width:92px;margin-left:-46px">
    <img src="${TOP}" style="position:absolute;left:50%;top:${planeTop}px;width:${planeW}px;margin-left:-${planeW / 2}px;filter:drop-shadow(0 22px 26px ${glow})">
    <div style="position:absolute;left:0;right:0;bottom:${Math.round(H * 0.075)}px;text-align:center;color:#fff">
      <div class="d" style="font-size:44px;line-height:.9">Put an airshow</div>
      <div class="d" style="font-size:44px;line-height:.9;margin-top:4px">under the tree.</div>
      <div class="s" style="margin-top:16px;font-size:10.5px;letter-spacing:.22em;opacity:.9">26-27 June 2027 &middot; Headcorn, Kent &middot; E-tickets from £30</div>
    </div>`,
});
const XRED = 'radial-gradient(120% 80% at 50% 45%,#B0101F 0%,#9A0B1B 55%,#7E0815 100%)';
const XNAVY = 'radial-gradient(120% 80% at 50% 45%,#1D3566 0%,#10204A 55%,#080F2A 100%)';
specs.push(flatPoster('xmas-topdown-red.jpg', 675, XRED, { planeTop: 230, planeW: 480, glow: 'rgba(40,0,6,.45)' }));
specs.push(flatPoster('xmas-topdown-navy.jpg', 675, XNAVY, { planeTop: 230, planeW: 480, glow: 'rgba(0,0,10,.5)' }));
specs.push(flatPoster('xmas-topdown-red-story.jpg', 960, XRED, { planeTop: 370, planeW: 480, glow: 'rgba(40,0,6,.45)' }));

// Alex's layout: the full Catalina-at-dusk photo, white logo top, gift line on the grass.
// The photo is wider than 4:5, so the sky is extended upwards (mirrored clouds, darkened)
// to keep the whole aircraft in frame: assets/photos/catalina-dusk-feed.jpg and -story.jpg.
const LOGO_C = 'file://' + path.join(ROOT, 'assets', 'hia-logo.png');
const duskPoster = (file, H, src) => ({
  file,
  photo: photo(src),
  width: W, height: H,
  shade: 'linear-gradient(180deg,rgba(5,8,18,.15) 0%,rgba(5,8,18,0) 18%,rgba(5,8,18,0) 58%,rgba(5,8,10,.5) 78%,rgba(5,8,10,.8) 100%)',
  layers: `${lights(W, { top: 0 })}
    <img src="${LOGO_W}" style="position:absolute;left:50%;top:${Math.round(H * 0.075)}px;width:${H > 700 ? 116 : 104}px;margin-left:-${H > 700 ? 58 : 52}px;filter:drop-shadow(0 2px 10px rgba(0,0,0,.35))">
    <div style="position:absolute;left:0;right:0;bottom:${Math.round(H * 0.11)}px;text-align:center;color:#fff">
      <div class="d" style="font-size:56px;line-height:1.02;letter-spacing:.03em">Put an airshow</div>
      <div class="d" style="font-size:56px;line-height:1.02;letter-spacing:.03em;margin-top:6px">under the tree</div>
      <div class="s" style="margin-top:18px;font-size:13px;letter-spacing:.08em;font-weight:700;display:flex;justify-content:center;gap:24px"><span>26-27 June 2027</span><span>Headcorn, Kent</span><span>E-tickets from £30</span></div>
    </div>
    <div style="position:absolute;left:0;bottom:4px;transform:scaleY(-1)">${lights(W, { top: 0 }).replace('position:absolute;left:0;top:0px;', 'position:relative;')}</div>`,
});
specs.push(duskPoster('xmas-dusk.jpg', 675, 'catalina-dusk-feed.jpg'));
specs.push(duskPoster('xmas-dusk-story.jpg', 960, 'catalina-dusk-story.jpg'));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await launch();
  const page = await browser.newPage({ deviceScaleFactor: 2 });
  for (const s of specs) {
    await renderArt(page, { ...s, quality: 92 }, path.join(OUT, s.file));
    console.log(`  social/christmas/${s.file}`);
  }
  await browser.close();
})();

// Renders every email in src/emails to build/<slug>.html and build/<slug>.txt,
// inlines CSS with juice, then runs pre-flight checks.

const fs = require('fs');
const path = require('path');
const juice = require('juice');
const SHOW = require('../src/show');
const { config, emails, show } = SHOW;
const { render } = require('../src/template');
const { render: renderBold } = require('../src/template-bold');
const { renderText } = require('../src/text');

const OUT = SHOW.build;
const GMAIL_CLIP = 102 * 1024; // Gmail clips at ~102KB

const { manifest, warnings: assetWarnings } = JSON.parse(fs.readFileSync(path.join(OUT, 'assets', 'manifest.json'), 'utf8'));

const img = (key) => {
  const m = manifest[key];
  if (!m) throw new Error(`No asset "${key}" in manifest. Run npm run assets.`);
  return { ...m, src: config.imageUrls[key] || `assets/${m.file}`, hosted: Boolean(config.imageUrls[key]) };
};

const BANNED = [/iconic/i, /unforgettable/i, /don.t miss out/i, /\belevate/i, /\bseamless/i, /\bunleash/i, /world.class/i, /best in the uk/i, /\bbiggest\b/i];

function check(email, html, text) {
  const errors = [];
  const warns = [];
  const bytes = Buffer.byteLength(html);
  if (bytes > GMAIL_CLIP * 0.9) (bytes > GMAIL_CLIP ? errors : warns).push(`HTML is ${(bytes / 1024).toFixed(1)}KB, near Gmail's clip limit`);

  const visible = text;
  if (/[–—]/.test(html + text)) errors.push('Contains an en or em dash. Use hyphens.');
  if (/\p{Extended_Pictographic}/u.test(visible.replace(/[£©®]/g, ''))) errors.push('Contains an emoji.');
  BANNED.forEach((re) => re.test(visible) && errors.push(`Banned word: ${re}`));

  for (const tag of html.match(/<img\b[^>]*>/g) || []) {
    for (const a of ['width=', 'height=', 'alt="']) if (!tag.includes(a)) errors.push(`<img> missing ${a}: ${tag.slice(0, 80)}`);
  }
  const edits = [...html.matchAll(/mc:edit="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(edits).size !== edits.length) errors.push(`Duplicate mc:edit names: ${edits}`);

  for (const m of html.matchAll(/<(?:a|v:roundrect)\b[^>]*href="([^"]+)"/g)) {
    const href = m[1];
    if (href.startsWith('*|')) continue;
    if (!href.includes('utm_source=mailchimp')) errors.push(`Link without UTMs: ${href}`);
  }
  for (const ph of ['TICKET_URL', 'GIFT_URL', 'WEBSITE_URL', 'SITE_DOMAIN', 'INSTAGRAM_URL', 'FACEBOOK_URL', 'TIKTOK_URL', 'PHOTO_CREDIT']) {
    if (html.includes(ph)) warns.push(`Placeholder still in email: ${ph}`);
  }
  // [CONFIRM ...] facts, in the copy or baked into an artboard image.
  const confirms = new Set([...(html + text + JSON.stringify(email.art || [])).matchAll(/\[CONFIRM[^\]]*\]/g)].map((m) => m[0]));
  confirms.forEach((c) => warns.push(`Unconfirmed fact still in email: ${c}`));
  for (const m of html.matchAll(/src="([^"]+)"/g)) {
    if (!/^https:\/\//.test(m[1])) {
      warns.push(`Images use local paths: import dist/<slug>-mailchimp.zip, or set imageUrls in ${SHOW.id === 'headcorn' ? 'src' : SHOW.id}/config.js to paste HTML.`);
      break;
    }
  }
  return { errors, warns, bytes, edits };
}

function main() {
  let failed = false;
  for (const email of emails) {
    const ctx = { show, links: config.links, logo: img('logo'), hero: email.hero ? { ...img(email.hero.key), alt: email.hero.alt, credit: email.hero.credit } : null,
      poster: email.poster ? { ...img(email.poster.key), alt: email.poster.alt, credit: email.poster.credit } : null,
      badge: email.template === 'bold' ? img('badge') : null,
      art: Object.fromEntries((email.art || []).map((a) => [a.key, { ...img(a.key), alt: a.alt, credit: a.credit }])),
      credits: email.credits,
    };

    const raw = (email.template === 'bold' ? renderBold : render)(email, ctx);
    const html = juice(raw, { preserveMediaQueries: true, preserveFontFaces: true, applyWidthAttributes: false, applyHeightAttributes: false, removeStyleTags: true });
    const text = renderText(email, ctx);

    fs.writeFileSync(path.join(OUT, `${email.slug}.html`), html);
    fs.writeFileSync(path.join(OUT, `${email.slug}.txt`), text);

    const { errors, warns, bytes, edits } = check(email, html, text);
    console.log(`\n${SHOW.id}/${email.slug}  ${(bytes / 1024).toFixed(1)}KB  subject: "${email.subject}"`);
    console.log(`  mc:edit regions: ${edits.join(', ')}`);
    [...assetWarnings.filter((w) => w.includes(email.slug) || !w.includes('email-')), ...warns].forEach((w) => console.log(`  ! ${w}`));
    errors.forEach((e) => console.log(`  x ${e}`));
    if (errors.length) failed = true;
  }
  if (failed) {
    console.error('\nBuild failed pre-flight checks.');
    process.exit(1);
  }
  console.log('\nBuild OK.');
}

main();

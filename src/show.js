// Which show the build runs for. Headcorn is the default and lives at the
// repo root. Any other show lives in its own folder with its own config,
// emails, assets and output, and reuses these scripts and templates:
//
//   SHOW=belmont-house npm run build
//
// A show folder holds config.js, emails/index.js and assets/. Output goes to
// <folder>/build, <folder>/dist and <folder>/screenshots.

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const id = process.env.SHOW || '';
const base = id ? path.join(ROOT, id) : ROOT;

if (id && !fs.existsSync(path.join(base, 'config.js'))) {
  throw new Error(`SHOW=${id}: no ${path.join(id, 'config.js')}. Show folders need config.js and emails/index.js.`);
}

const config = require(id ? path.join(base, 'config.js') : './config');

module.exports = {
  id: id || 'headcorn',
  root: ROOT,
  base,
  config,
  show: config.show,
  emails: require(id ? path.join(base, 'emails') : './emails'),
  assets: path.join(base, 'assets'),
  build: path.join(base, 'build'),
  dist: path.join(base, 'dist'),
  screenshots: path.join(base, 'screenshots'),
};

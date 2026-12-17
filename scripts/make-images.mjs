import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const speaker = [
  ['Bob Goff/27FE01_OB-1256.jpg', 'bob-bench', 1600],
  ['Bob Goff/portrait_xl_70_Bob_headshot_23.jpg', 'bob-portrait', 900],
  ['Bob Goff/DSC_9090-4 (1).JPG', 'bob-close', 1600],
];
const sponsors = [
  'yireh-church.png', 'steve-elie.png', 'nfi.png', 'epoch-times.png', 'kbrite.png',
  'productive-it.png', 'maleskey.jpg', 'levasis.jpg', 'lockman.jpg', 'boys-republic.jpg', 'chamber.png',
];
mkdirSync('public/images/speaker', { recursive: true });
mkdirSync('public/images/sponsors', { recursive: true });

for (const [src, name, w] of speaker) {
  const out = `public/images/speaker/${name}.webp`;
  const i = await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
  console.log(out, i.width + 'x' + i.height, Math.round(i.size / 1024) + ' KB');
}
for (const f of sponsors) {
  const name = f.replace(/\.\w+$/, '');
  const out = `public/images/sponsors/${name}.webp`;
  const i = await sharp(`design-previews/img/sponsors/${f}`).resize({ width: 600, withoutEnlargement: true }).webp({ quality: 85 }).toFile(out);
  console.log(out, i.width + 'x' + i.height, Math.round(i.size / 1024) + ' KB');
}

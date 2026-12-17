import sharp from 'sharp';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
const map = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const manifest = {};
sharp.concurrency(3);
for (const [year, list] of Object.entries(map)) {
  mkdirSync(`public/images/photos/${year}/t`, { recursive: true });
  manifest[year] = [];
  const seen = new Set();
  const jobs = list.filter((p) => !seen.has(p.name) && seen.add(p.name));
  let idx = 0;
  const worker = async () => {
    while (idx < jobs.length) {
      const p = jobs[idx++];
      const out = `public/images/photos/${year}/${p.name}.webp`;
      const th = `public/images/photos/${year}/t/${p.name}.webp`;
      try {
        const info = await sharp(p.src, { failOn: 'none' }).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 72 }).toFile(out);
        await sharp(out).resize({ width: 480 }).webp({ quality: 68 }).toFile(th);
        manifest[year].push({ n: p.name, w: info.width, h: info.height, o: p.order });
      } catch (e) { console.error('FAIL', year, p.src, e.message); }
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  manifest[year].sort((a, b) => a.o - b.o);
  console.log(year, manifest[year].length, 'done');
}
writeFileSync('src/data/galleries.json', JSON.stringify(manifest));

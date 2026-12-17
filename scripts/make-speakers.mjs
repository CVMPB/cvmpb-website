import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
const U = 'wordpress-export/unpacked/wp-content/uploads';
mkdirSync('public/images/speakers', { recursive: true });
const save = async (img, name, w) => {
  const i = await img.resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/images/speakers/${name}.webp`);
  console.log(name, i.width + 'x' + i.height, Math.round(i.size / 1024) + ' KB');
};
await save(sharp(`${U}/2023/02/darryl1.jpg`).rotate(), '2023', 800);
{ // 2024: promo graphic, keep only the portrait on the left
  const src = `${U}/2023/09/Michael-Franzese.jpg`; const m = await sharp(src).metadata();
  await save(sharp(src).extract({ left: 0, top: 0, width: Math.round(m.width * 0.38), height: m.height }), '2024', 800);
}
{ // 2025: cut-out, keep head and shoulders
  const src = `${U}/2024/08/RileyGaines.webp`; const m = await sharp(src).metadata();
  await save(sharp(src).extract({ left: 0, top: 0, width: m.width, height: Math.round(m.height * 0.5) }), '2025', 800);
}
await save(sharp(`${U}/2025/09/438891214_733027352034644_3095865007141344542_n.jpg`).rotate(), '2026', 800);

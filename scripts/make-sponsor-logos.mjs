import sharp from 'sharp';
const U = 'wordpress-export/unpacked/wp-content/uploads/';
const L = { 'kake-kreations': '2023/02/Kake-Kreations.png', lillestrand: '2023/02/Lillestrand_leadership_logo.jpg', accu: '2023/02/ACCU-logo.png',
  salem: '2024/10/Salem_FullLogo_Blue.png', farmers: '2024/03/Peter-Pirritano-Farmers-Insurance.png', majestic: '2026/02/Majestic-Realty.png',
  'los-serranos': '2025/11/Los-Serranos-Country-Club.png', 'rivers-edge': '2026/01/The-Rivers-Edge-Ranch-2.png',
  'fire-district': '2023/02/Chino-Valley-Fire-District.png', 'good-shephard': '2023/02/Good-Shephard-Presbyterian-Church-logo.png' };
for (const [n, f] of Object.entries(L)) {
  const i = await sharp(U + f).resize({ width: 600, withoutEnlargement: true }).webp({ quality: 85 }).toFile(`public/images/sponsors/${n}.webp`);
  console.log(n, i.width + 'x' + i.height, Math.round(i.size / 1024) + ' KB');
}

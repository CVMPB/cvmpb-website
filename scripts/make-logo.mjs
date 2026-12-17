import sharp from 'sharp';
const src = 'design-previews/img/logo-source.webp';
const m = await sharp(src).metadata(); console.log('source', m.width + 'x' + m.height, 'alpha:', m.hasAlpha);
await sharp(src).resize({ width: 600 }).webp({ quality: 90 }).toFile('public/images/logo.webp');
await sharp(src).resize({ width: 180, height: 180, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile('public/apple-touch-icon.png');
await sharp(src).resize({ width: 64, height: 64, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile('public/favicon.png');

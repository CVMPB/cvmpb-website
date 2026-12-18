import sharp from 'sharp';
await sharp('design-previews/img/logo-source.webp').resize({ width: 360 }).png({ compressionLevel: 9 }).toFile('public/images/email/logo.png');
await sharp('public/images/speaker/bob-bench.webp').resize({ width: 1200 }).jpeg({ quality: 80, mozjpeg: true }).toFile('public/images/email/bob-goff.jpg');

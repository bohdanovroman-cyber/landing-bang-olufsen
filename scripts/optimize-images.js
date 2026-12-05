import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const inputDir = path.resolve('src/assets');
const outputDir = path.resolve('public/images');

const images = [
  { name: 'card1', widths: [370, 740] },
  { name: 'card2', widths: [370, 740] },
  { name: 'card3', widths: [370, 740] },
  { name: 'pug1', widths: [575, 1150] },
  { name: 'pug2', widths: [575, 1150] },
];

await fs.mkdir(outputDir, { recursive: true });

for (const image of images) {
  const input = path.join(inputDir, `${image.name}.png`);

  for (const width of image.widths) {
    const base = sharp(input).resize({
      width,
      withoutEnlargement: true,
    });

    await base
      .clone()
      .avif({ quality: 65 })
      .toFile(path.join(outputDir, `${image.name}-${width}.avif`));

    await base
      .clone()
      .webp({ quality: 80 })
      .toFile(path.join(outputDir, `${image.name}-${width}.webp`));
  }

  console.log(`Optimized: ${image.name}`);
}

console.log('All images optimized successfully!');

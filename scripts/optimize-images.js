import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const inputDir = path.resolve('src/assets');
const outputDir = path.resolve('public/images');
const iconsDir = path.resolve('src/icons');

const images = [
  { name: 'hero', widths: [480, 960, 1440] },
  { name: 'banner', widths: [480, 960, 1440] },
  { name: 'product-1', widths: [360, 720] },
  { name: 'product-2', widths: [360, 720] },
  { name: 'product-3', widths: [360, 720] },
  { name: 'category-1', widths: [360, 720, 1000] },
  { name: 'category-2', widths: [360, 720, 1000] },
  { name: 'category-3', widths: [360, 720, 1000] },
  { name: 'category-4', widths: [360, 720, 1000] },
  { name: 'category-5', widths: [360, 720, 1000] },
  { name: 'category-6', widths: [360, 720, 1000] },
];

const icons = [
  'Logo.png',
  'Icon-Phone-call.png',
  'Icon-Burger-menu.png',
  'Icon-Burger-menu-hover.png',
  'Icon-Close.png',
];

await fs.mkdir(outputDir, { recursive: true });

for (const image of images) {
  const input = path.join(inputDir, `${image.name}.png`);
  const fallback = path.join(outputDir, `${image.name}.png`);

  await fs.copyFile(input, fallback);

  for (const width of image.widths) {
    const resized = sharp(input).resize({
      width,
      withoutEnlargement: true,
    });

    await resized
      .clone()
      .avif({ quality: 65 })
      .toFile(path.join(outputDir, `${image.name}-${width}.avif`));

    await resized
      .clone()
      .webp({ quality: 80 })
      .toFile(path.join(outputDir, `${image.name}-${width}.webp`));
  }

  console.log(`Optimized: ${image.name}`);
}

for (const icon of icons) {
  await fs.copyFile(path.join(iconsDir, icon), path.join(outputDir, icon));
}

console.log('All images and icons are ready!');

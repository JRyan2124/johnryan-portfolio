// Recolors the green rim light in the source portrait to the site's crimson accent
// and exports an optimized transparent WebP for the hero.
// Usage: node scripts/recolor-portrait.mjs <input.png> <output.webp>
import sharp from "sharp";

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error("Usage: node scripts/recolor-portrait.mjs <input.png> <output.webp>");
  process.exit(1);
}

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

let changed = 0;
for (let i = 0; i < data.length; i += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
  if (a === 0) continue;
  // Green-dominant pixels are the rim light; skin and fabric are red- or neutral-dominant.
  // Work in hue space: skin sits around 10–35°, the rim light and its yellow spill sit 40–170°.
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (d < 12) continue; // near-grey pixels (fabric, shadows) stay as they are
  let h;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  if (h < 38 || h > 170) continue;

  // Blend in gradually from 38° to 55° so skin edges don't get a hard seam.
  const w = Math.min(1, (h - 38) / 17);
  // Target: same brightness and chroma, hue ~356° (crimson).
  const tr = max, tg = min, tb = min + d * 0.08;
  data[i] = Math.round(r + (tr - r) * w);
  data[i + 1] = Math.round(g + (tg - g) * w);
  data[i + 2] = Math.round(b + (tb - b) * w);
  changed++;
}

await sharp(data, { raw: info })
  .resize({ width: 1000, withoutEnlargement: true })
  .webp({ quality: 86, alphaQuality: 90 })
  .toFile(output);

console.log(`size ${info.width}x${info.height}, channels ${info.channels}, recolored ${changed} px -> ${output}`);

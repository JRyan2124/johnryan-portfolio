// Shifts the robot artwork's red glowing lights (eyes, seams, suit LEDs) to the site's emerald
// accent, keeping each pixel's brightness and saturation so the glow still looks like a glow.
// Usage: node scripts/recolor-robot-lights.mjs <in.png> <out.png> [targetHueDegrees=163]
import sharp from "sharp";

const [input, output, hueArg = "163"] = process.argv.slice(2);
const target = Number(hueArg) / 360;

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [h / 6, s, l];
}
function hslToRgb(h, s, l) {
  if (s === 0) return [l, l, l].map((v) => Math.round(v * 255));
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const f = (t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map((v) => Math.round(v * 255));
}

let changed = 0;
for (let i = 0; i < data.length; i += 4) {
  const [h, s, l] = rgbToHsl(data[i], data[i + 1], data[i + 2]);
  const hd = h * 360;
  const isRed = hd < 25 || hd > 335;
  if (!isRed || s < 0.28 || l < 0.08) continue;
  // Blend in by saturation so faint reddish tints on metal shift gently, strong LEDs fully.
  const w = Math.min(1, (s - 0.28) / 0.25);
  const [r2, g2, b2] = hslToRgb(target, Math.min(1, s * 0.95), l);
  data[i] = Math.round(data[i] + (r2 - data[i]) * w);
  data[i + 1] = Math.round(data[i + 1] + (g2 - data[i + 1]) * w);
  data[i + 2] = Math.round(data[i + 2] + (b2 - data[i + 2]) * w);
  changed++;
}

await sharp(data, { raw: info }).png().toFile(output);
console.log(`recolored ${changed} px -> ${output}`);

// Builds the "robot" layer for the hero scratch-reveal: aligns the robot artwork to the real
// portrait, removes its white background, and crops it with the exact same box as
// public/portrait-front.webp so the two images line up pixel for pixel.
// Usage: node scripts/robot-layer.mjs <front-source.jpg> <robot.png> <out.webp> [scale] [dx] [dy]
//   scale/dx/dy fine-tune the alignment (robot size relative to the photo, offsets as a fraction of width/height).
import sharp from "sharp";
import { removeWhiteBackground } from "./lib/cutout.mjs";

const [frontPath, robotPath, outPath, s = "0.91", ox = "0.045", oy = "0.016"] = process.argv.slice(2);
const scale = Number(s), offX = Number(ox), offY = Number(oy);

const front = await sharp(frontPath).metadata();
const W = front.width, H = front.height;

// 1. Robot resized and placed on a canvas the size of the photo. Edges are extended by copying
//    the border pixels (white sides get removed later; the suit continues down to the bottom).
const size = Math.round(W * scale);
const left = Math.round(W * offX), top = Math.round(H * offY);
// (sharp runs extract before extend inside one pipeline, so these are two separate passes)
const extended = await sharp(robotPath)
  .resize(size, size)
  .extend({
    left,
    top,
    right: Math.max(0, W - size - left),
    bottom: Math.max(0, H - size - top),
    extendWith: "copy",
  })
  .png()
  .toBuffer();
const robotOnCanvas = await sharp(extended)
  .extract({ left: 0, top: 0, width: W, height: H })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
removeWhiteBackground(robotOnCanvas.data, robotOnCanvas.info);

// 2. Same crop box as the real portrait: cut the photo out and read where trim() lands.
const frontRaw = await sharp(frontPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
removeWhiteBackground(frontRaw.data, frontRaw.info);
const frontPng = await sharp(frontRaw.data, { raw: frontRaw.info }).png().toBuffer();
const { info: trimInfo } = await sharp(frontPng).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
const box = {
  left: -(trimInfo.trimOffsetLeft ?? 0),
  top: -(trimInfo.trimOffsetTop ?? 0),
  width: trimInfo.width,
  height: trimInfo.height,
};

const result = await sharp(robotOnCanvas.data, { raw: robotOnCanvas.info })
  .extract(box)
  .resize({ width: 1000, withoutEnlargement: true })
  .webp({ quality: 88, alphaQuality: 92 })
  .toFile(outPath);

console.log(`crop ${JSON.stringify(box)} -> ${result.width}x${result.height} ${outPath}`);

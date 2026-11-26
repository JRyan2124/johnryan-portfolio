// Finds the scale/offset that best lines the robot artwork up with the real photo, by matching
// edge maps of the face region (grid search). Prints the args to pass to robot-layer.mjs.
// Usage: node scripts/align-robot.mjs <front-source.jpg> <robot.png>
import sharp from "sharp";

const [frontPath, robotPath] = process.argv.slice(2);
const N = 320; // working resolution

async function edges(path) {
  const { data } = await sharp(path).resize(N, N, { fit: "fill" }).greyscale().raw().toBuffer({ resolveWithObject: true });
  const e = new Float32Array(N * N);
  for (let y = 1; y < N - 1; y++)
    for (let x = 1; x < N - 1; x++) {
      const i = y * N + x;
      const gx = data[i + 1] - data[i - 1];
      const gy = data[i + N] - data[i - N];
      e[i] = Math.hypot(gx, gy);
    }
  return e;
}

const A = await edges(frontPath); // photo
const B = await edges(robotPath); // robot

// Face region of the photo (normalized), where alignment matters most.
const x0 = Math.round(N * 0.3), x1 = Math.round(N * 0.7), y0 = Math.round(N * 0.06), y1 = Math.round(N * 0.48);

const sample = (u, v) => {
  const x = u * N, y = v * N;
  const xi = x | 0, yi = y | 0;
  if (xi < 0 || yi < 0 || xi >= N - 1 || yi >= N - 1) return 0;
  return B[yi * N + xi];
};

function score(scale, offX, offY) {
  let sab = 0, saa = 0, sbb = 0;
  for (let y = y0; y < y1; y += 1)
    for (let x = x0; x < x1; x += 1) {
      const a = A[y * N + x];
      const b = sample((x / N - offX) / scale, (y / N - offY) / scale);
      sab += a * b; saa += a * a; sbb += b * b;
    }
  return sab / Math.sqrt(saa * sbb + 1e-9);
}

let best = { s: 0, ox: 0, oy: 0, v: -1 };
// Coarse then fine search.
for (const [sr, step] of [[[0.8, 1.0], 0.01], [[-1, -1], 0.0025]]) {
  const sLo = sr[0] > 0 ? sr[0] : best.s - 0.015, sHi = sr[0] > 0 ? sr[1] : best.s + 0.015;
  const oRange = sr[0] > 0 ? [-0.02, 0.12, 0.005] : [null, null, 0.0015];
  for (let s = sLo; s <= sHi + 1e-9; s += step) {
    const oxLo = oRange[0] ?? best.ox - 0.01, oxHi = oRange[1] ?? best.ox + 0.01;
    const oyLo = oRange[0] ?? best.oy - 0.01, oyHi = oRange[1] ?? best.oy + 0.01;
    for (let ox = oxLo; ox <= oxHi + 1e-9; ox += oRange[2])
      for (let oy = oyLo; oy <= oyHi + 1e-9; oy += oRange[2]) {
        const v = score(s, ox, oy);
        if (v > best.v) best = { s, ox, oy, v };
      }
  }
}
console.log(JSON.stringify({ scale: +best.s.toFixed(4), offX: +best.ox.toFixed(4), offY: +best.oy.toFixed(4), match: +best.v.toFixed(4) }));

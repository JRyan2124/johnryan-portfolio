// Shared white-background removal used by the portrait scripts.
// Flood-fills near-white pixels from the top, left and right edges (not the bottom, so a white
// shirt that reaches the bottom edge is kept), then softens the edge so hair doesn't look cut out.

/** @param {Buffer} data raw RGBA @param {{width:number,height:number}} info */
export function removeWhiteBackground(data, info) {
  const { width: W, height: H } = info;

  const isBg = (i) => {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const min = Math.min(r, g, b), max = Math.max(r, g, b);
    return min >= 218 && max - min <= 22;
  };

  const bg = new Uint8Array(W * H);
  const stack = [];
  const seed = (x, y) => {
    const k = y * W + x;
    if (!bg[k] && isBg(k * 4)) { bg[k] = 1; stack.push(k); }
  };
  for (let x = 0; x < W; x++) seed(x, 0);
  for (let y = 0; y < H; y++) { seed(0, y); seed(W - 1, y); }
  while (stack.length) {
    const k = stack.pop();
    const x = k % W, y = (k / W) | 0;
    if (x > 0) seed(x - 1, y);
    if (x < W - 1) seed(x + 1, y);
    if (y > 0) seed(x, y - 1);
    if (y < H - 1) seed(x, y + 1);
  }

  const R = 3;
  let removed = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const k = y * W + x, i = k * 4;
      if (bg[k]) { data[i + 3] = 0; removed++; continue; }
      let near = R + 1;
      for (let dy = -R; dy <= R && near > 1; dy++) {
        for (let dx = -R; dx <= R; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          if (bg[ny * W + nx]) near = Math.min(near, Math.max(Math.abs(dx), Math.abs(dy)));
        }
      }
      if (near <= R) {
        const min = Math.min(data[i], data[i + 1], data[i + 2]);
        const whiteness = Math.max(0, (min - 150) / 105);
        const a = Math.min(1, 1 - whiteness + (near / (R + 1)) * 0.5);
        data[i + 3] = Math.round(255 * Math.max(0, a));
        const k2 = 1 - whiteness * 0.6;
        data[i] *= k2; data[i + 1] *= k2; data[i + 2] *= k2;
      }
    }
  }
  return removed;
}

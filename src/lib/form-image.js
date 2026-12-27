// Pixel geometry and bounded JPEG quality search shared by form-image tools.
export function fitRect(sw, sh, dw, dh, mode, x = 0.5, y = 0.5) {
  const scale = mode === 'crop' ? Math.max(dw / sw, dh / sh) : Math.min(dw / sw, dh / sh);
  const w = sw * scale, h = sh * scale;
  return { x: (dw - w) * x || 0, y: (dh - h) * y || 0, w, h };
}
export async function bestJpeg(encode, limit) {
  // Keep dimensions fixed. Report failure instead of claiming an impossible size.
  const high = await encode(0.98);
  if (high.size <= limit) return high;
  let lowQuality = 0.05, highQuality = 0.98;
  let best = await encode(lowQuality);
  if (best.size > limit) return null;
  for (let i = 0; i < 11; i++) {
    const mid = (lowQuality + highQuality) / 2;
    const candidate = await encode(mid);
    if (candidate.size <= limit) { best = candidate; lowQuality = mid; }
    else highQuality = mid;
  }
  return best;
}

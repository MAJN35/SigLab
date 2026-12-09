import { getColormapLUT, type ColormapName } from '../theme/palette';

export type SpectrogramColormap = ColormapName | 'turbo';

const TURBO = [
  '#30123b', '#4662d7', '#36aaf9', '#1ae4b6', '#72fe5e', '#c7ef34',
  '#fabb2c', '#f56918', '#c92903', '#7a0403',
];

let turboLut: Uint8ClampedArray | null = null;

/** 256 x RGB LUT (length 768) for magma / inferno / viridis / turbo. */
export function getLUT(name: SpectrogramColormap): Uint8ClampedArray {
  if (name !== 'turbo') return getColormapLUT(name);
  if (turboLut) return turboLut;
  const stops = TURBO.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const lut = new Uint8ClampedArray(768);
  const segs = stops.length - 1;
  for (let i = 0; i < 256; i++) {
    const t = (i / 255) * segs;
    const k = Math.min(segs - 1, Math.floor(t));
    const f = t - k;
    for (let c = 0; c < 3; c++) lut[i * 3 + c] = Math.round(stops[k][c] + (stops[k + 1][c] - stops[k][c]) * f);
  }
  turboLut = lut;
  return lut;
}

/** Default spectrogram colormap per app theme. */
export const defaultSpectrogramMap = (dark: boolean): SpectrogramColormap => (dark ? 'magma' : 'viridis');

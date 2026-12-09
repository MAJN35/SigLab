/**
 * Shared canvas plot theme for SigLab 2-D plots (line plots, waveform,
 * spectrum, spectrogram). The plot surface is always dark ("oscilloscope"),
 * in both app themes, so these values are theme independent.
 */
import { PLOT_SURFACE_BG } from '../../theme/palette';

export const PLOT_THEME = {
  bg: PLOT_SURFACE_BG,
  fontMono: '"IBM Plex Mono", ui-monospace, monospace',
  fontSans: '"Inter", system-ui, sans-serif',
  tick: '10px "IBM Plex Mono", ui-monospace, monospace',
  tickSmall: '9px "IBM Plex Mono", ui-monospace, monospace',
  title: '500 10.5px "Inter", system-ui, sans-serif',
  tickText: '#94a3b8',
  titleText: '#b6c2d4',
  gridMajor: 'rgba(148, 197, 235, 0.13)',
  gridMinor: 'rgba(148, 197, 235, 0.055)',
  axisLine: 'rgba(148, 197, 235, 0.28)',
  zeroLine: 'rgba(125, 211, 252, 0.42)',
  primary: '#22d3ee',
  secondary: '#38bdf8',
  playhead: '#fbbf24',
  rms: 'rgba(34, 211, 238, 0.16)',
  tooltipBg: 'rgba(8, 14, 28, 0.92)',
  tooltipBorder: 'rgba(125, 211, 252, 0.35)',
  tooltipText: '#e2e8f0',
} as const;

/** '#rrggbb' -> 'rgba(r,g,b,a)'; other colour strings are returned unchanged. */
export function withAlpha(color: string, a: number): string {
  if (/^#[0-9a-f]{6}$/i.test(color)) {
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${a})`;
  }
  return color;
}

/** Size a canvas for devicePixelRatio and return a ctx whose units are CSS px. */
export function setupCanvas(
  canvas: HTMLCanvasElement,
  cssW: number,
  cssH: number
): CanvasRenderingContext2D | null {
  const dpr = window.devicePixelRatio || 1;
  const bw = Math.round(cssW * dpr);
  const bh = Math.round(cssH * dpr);
  if (canvas.width !== bw || canvas.height !== bh) {
    canvas.width = bw;
    canvas.height = bh;
  }
  canvas.style.width = `${cssW}px`;
  canvas.style.height = `${cssH}px`;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

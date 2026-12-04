import * as THREE from 'three';
import type { Theme } from '../../data/portfolio';

/* Canvas-texture factory for the 3D hero scene. Every texture is drawn with
   sharp corners to match the 0px editorial system. */

export const MONO_FAMILY = '"JetBrains Mono"';
const MONO = `${MONO_FAMILY}, ui-monospace, monospace`;

export interface ScenePalette {
  ink: string;
  cream: string;
  accent: string;
  plinth: string;
  plinthSide: string;
  plinthLine: string;
  top: string;
  topLine: string;
  sides: string[];
  bot: string;
  edge: number;
  edgeOpacity: number;
  ground: number;
  hemi: number;
  sun: number;
  floorShadow: number;
}

export const PALETTES: Record<Theme, ScenePalette> = {
  light: {
    ink: '#1d1612',
    cream: '#fbf7ef',
    accent: '#b03a20',
    plinth: '#f4ede1',
    plinthSide: '#e7ddcd',
    plinthLine: '#d3c4b1',
    top: '#fbf6ec',
    topLine: '#eadcc9',
    sides: ['#ecc9a6', '#e5b087', '#dc9564', '#d07a47', '#bf5d2e'],
    bot: '#4b6fd6',
    edge: 0x2a1d15,
    edgeOpacity: 0.42,
    ground: 0xd9ccb9,
    hemi: 1.25,
    sun: 1.55,
    floorShadow: 0.12,
  },
  dark: {
    ink: '#120f0d',
    cream: '#f3e9dc',
    accent: '#e05a36',
    plinth: '#221d19',
    plinthSide: '#1a1613',
    plinthLine: '#3b332b',
    top: '#2c2620',
    topLine: '#3e352c',
    sides: ['#7d5238', '#8f5734', '#a3592f', '#b8592a', '#cc5624'],
    bot: '#5b80e8',
    edge: 0xf2dcc8,
    edgeOpacity: 0.2,
    ground: 0x15120f,
    hemi: 0.85,
    sun: 1.25,
    floorShadow: 0.35,
  },
};

export function shade(hex: string, factor: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * factor));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * factor));
  const b = Math.min(255, Math.round((n & 255) * factor));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

function createCanvas(w: number, h: number) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(2, Math.round(w));
  canvas.height = Math.max(2, Math.round(h));
  return { canvas, ctx: canvas.getContext('2d') };
}

function toTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function fitFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  weight: number,
  start: number,
  maxWidth: number,
  min = 12
): number {
  let size = start;
  ctx.font = `${weight} ${size}px ${MONO}`;
  while (size > min && ctx.measureText(text).width > maxWidth) {
    size -= 1;
    ctx.font = `${weight} ${size}px ${MONO}`;
  }
  return size;
}

function paintCourse(ctx: CanvasRenderingContext2D, W: number, H: number, side: string) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, shade(side, 1.06));
  g.addColorStop(1, shade(side, 0.92));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(0, 0, W, 3);
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(0, H - 7, W, 7);
}

/** Front face of a pyramid tier: number block + label plaque. */
export function makeTierFace(
  num: string,
  text: string,
  w: number,
  h: number,
  side: string,
  pal: ScenePalette,
  highlighted = false
): THREE.CanvasTexture {
  const PPU = 256;
  const { canvas, ctx } = createCanvas(w * PPU, h * PPU);
  if (!ctx) return toTexture(canvas);
  const W = canvas.width;
  const H = canvas.height;
  paintCourse(ctx, W, H, highlighted ? pal.accent : side);

  if (highlighted) {
    ctx.strokeStyle = pal.cream;
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, W - 6, H - 6);
  }

  const pH = Math.round(H * 0.6);
  const pY = Math.round((H - pH) / 2);
  const pX = Math.round(H * 0.34);

  ctx.fillStyle = highlighted ? pal.cream : pal.ink;
  ctx.fillRect(pX, pY, pH, pH);
  ctx.fillStyle = highlighted ? pal.accent : pal.cream;
  ctx.font = `800 ${Math.round(pH * 0.48)}px ${MONO}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(num, pX + pH / 2, pY + pH / 2 + 1);

  const plX = pX + pH;
  const maxText = W - plX - pX - 30;
  fitFont(ctx, text, highlighted ? 800 : 700, Math.round(pH * 0.45), maxText, 14);
  const plW = ctx.measureText(text).width + 32;
  ctx.fillStyle = highlighted ? pal.ink : pal.cream;
  ctx.fillRect(plX, pY, plW, pH);
  ctx.strokeStyle = highlighted ? pal.cream : pal.ink;
  ctx.lineWidth = highlighted ? 4 : 3;
  ctx.strokeRect(plX + 1.5, pY + 1.5, plW - 3, pH - 3);
  ctx.fillStyle = highlighted ? pal.cream : pal.ink;
  ctx.textAlign = 'left';
  ctx.fillText(text, plX + 16, pY + pH / 2 + 1);

  return toTexture(canvas);
}

/** Plain side face with the same course shading as the labelled front. */
export function makeSideFace(w: number, h: number, side: string): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(w * 128, h * 128);
  if (ctx) paintCourse(ctx, canvas.width, canvas.height, side);
  return toTexture(canvas);
}

/** Top face: fine architectural grid or dot matrix with an inset border. */
export function makeTopFace(
  w: number,
  d: number,
  base: string,
  line: string,
  mode: 'grid' | 'dots'
): THREE.CanvasTexture {
  const PPU = 128;
  const { canvas, ctx } = createCanvas(w * PPU, d * PPU);
  if (!ctx) return toTexture(canvas);
  const W = canvas.width;
  const H = canvas.height;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);

  if (mode === 'grid') {
    const step = PPU * 0.25;
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.5;
    for (let x = step; x < W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = step; y < H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  } else {
    const step = PPU * 0.4;
    ctx.fillStyle = line;
    for (let x = step; x < W; x += step) {
      for (let y = step; y < H; y += step) ctx.fillRect(x - 2, y - 2, 4, 4);
    }
  }

  ctx.strokeStyle = line;
  ctx.lineWidth = 4;
  ctx.strokeRect(12, 12, W - 24, H - 24);
  return toTexture(canvas);
}

/** Tech-stack cube face: cream tile, ink frame, coloured badge. */
export function makeCubeFace(
  label: string,
  bg: string,
  fg: string,
  pal: ScenePalette
): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(192, 192);
  if (!ctx) return toTexture(canvas);
  ctx.fillStyle = pal.cream;
  ctx.fillRect(0, 0, 192, 192);
  ctx.strokeStyle = pal.ink;
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 184, 184);
  ctx.fillStyle = bg;
  ctx.fillRect(26, 26, 140, 140);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  fitFont(ctx, label, 800, 44, 118, 18);
  ctx.fillText(label, 96, 98);
  return toTexture(canvas);
}

/** Terminal visor for the AI bot. */
export function makeVisor(text: string): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(256, 160);
  if (!ctx) return toTexture(canvas);
  ctx.fillStyle = '#0c111c';
  ctx.fillRect(0, 0, 256, 160);
  ctx.fillStyle = 'rgba(124,196,255,0.07)';
  for (let y = 0; y < 160; y += 6) ctx.fillRect(0, y, 256, 2);
  ctx.shadowColor = '#4aa8ff';
  ctx.shadowBlur = 18;
  ctx.fillStyle = '#8fd0ff';
  ctx.font = `700 80px ${MONO}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 46, 84);
  return toTexture(canvas);
}

/** Back of the coder's laptop lid. */
export function makeLaptopLogo(pal: ScenePalette): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas(320, 210);
  if (!ctx) return toTexture(canvas);
  ctx.fillStyle = '#c8ced6';
  ctx.fillRect(0, 0, 320, 210);
  ctx.fillStyle = pal.ink;
  ctx.font = `800 82px ${MONO}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('</>', 160, 98);
  ctx.fillStyle = pal.accent;
  ctx.fillRect(130, 152, 60, 8);
  return toTexture(canvas);
}

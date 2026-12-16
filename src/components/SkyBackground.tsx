import { ChevronUp, LocateFixed, RotateCcw, SunMoon, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  computeCelestialSnapshot,
  equatorialToEnuVector,
  type CelestialSnapshot,
  type MoonSnapshot,
} from '../astronomyEngine';
import {
  createDeepSpaceStars,
  createGalaxies3D,
  drawAuroraRibbons,
  drawDeepSpaceStarfield,
  drawGalaxies3D,
  drawPlanetaryLimbGlow,
} from '../cosmicAscent';
import { skyData } from '../data.js';
import rawCatalog from '../skyCatalog.json';
import { altitudeDeg, localSiderealDeg, makeProjector } from '../sky';
import { projectToHorizonCanvas } from '../solar';
import { type LiveWeather, type WeatherCondition } from '../weather';
import { useSkyObserver } from './SkyContext';

interface Catalog {
  stars: [number, number, number][]; // [ra°, dec°, magnitude]
  lines: { n: string; p: [number, number][][] }[];
}

interface StarNode {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  isConstellationNode: boolean;
}

interface ProjectedSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  c: number;
}

interface ConstellationLabel {
  name: string;
  x: number;
  y: number;
}

interface CloudCluster {
  xRatio: number;
  yRatio: number;
  rx: number;
  ry: number;
  speed: number;
  alpha: number;
  puffs: { dx: number; dy: number; rScale: number }[];
}

interface RainParticle {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
  width: number;
}

type RGB = [number, number, number];
type SkyPreviewMode =
  | 'live'
  | 'clear_day'
  | 'rainy_day'
  | 'starry_night'
  | 'cloudy_night'
  | 'rainy_night';

interface PreviewPreset {
  shortLabel: string;
  condition: WeatherCondition;
  weatherLabel: string;
  emoji: string;
  sunElev: number;
  sunAz: number;
  cloudCover: number;
  temperatureC: number;
  apparentTemperatureC: number;
  humidityPct: number;
  windSpeedKmh: number;
}

const PREVIEW_CYCLE: SkyPreviewMode[] = [
  'live',
  'clear_day',
  'rainy_day',
  'starry_night',
  'cloudy_night',
  'rainy_night',
];

const PREVIEW_PRESETS: Record<Exclude<SkyPreviewMode, 'live'>, PreviewPreset> = {
  clear_day: {
    shortLabel: 'Clear Day',
    condition: 'clear',
    weatherLabel: 'Clear',
    emoji: '☀️',
    sunElev: 44,
    sunAz: 192,
    cloudCover: 14,
    temperatureC: 24,
    apparentTemperatureC: 23,
    humidityPct: 46,
    windSpeedKmh: 11,
  },
  rainy_day: {
    shortLabel: 'Rainy Day',
    condition: 'rain',
    weatherLabel: 'Rain',
    emoji: '🌧️',
    sunElev: 26,
    sunAz: 210,
    cloudCover: 94,
    temperatureC: 18,
    apparentTemperatureC: 17,
    humidityPct: 88,
    windSpeedKmh: 22,
  },
  starry_night: {
    shortLabel: 'Starry Night',
    condition: 'clear',
    weatherLabel: 'Clear',
    emoji: '🌙',
    sunElev: -28,
    sunAz: 350,
    cloudCover: 6,
    temperatureC: 13,
    apparentTemperatureC: 12,
    humidityPct: 52,
    windSpeedKmh: 6,
  },
  cloudy_night: {
    shortLabel: 'Cloudy Night',
    condition: 'partly_cloudy',
    weatherLabel: 'Partly Cloudy',
    emoji: '☁️',
    sunElev: -22,
    sunAz: 330,
    cloudCover: 68,
    temperatureC: 15,
    apparentTemperatureC: 14,
    humidityPct: 74,
    windSpeedKmh: 14,
  },
  rainy_night: {
    shortLabel: 'Rainy Night',
    condition: 'rain',
    weatherLabel: 'Rain',
    emoji: '🌧️',
    sunElev: -25,
    sunAz: 340,
    cloudCover: 98,
    temperatureC: 14,
    apparentTemperatureC: 12,
    humidityPct: 93,
    windSpeedKmh: 24,
  },
};

interface SkyPalette {
  top: RGB;
  mid: RGB;
  bottom: RGB;
  horizonGlowAlpha: number;
  horizonGlowColor: RGB;
  horizonMistAlpha: number;
  horizonMistColor: RGB;
  mountainBack: string;
  mountainFront: string;
}

const CATALOG = rawCatalog as unknown as Catalog;

const MAJOR_CONSTELLATIONS = new Set([
  'Orion',
  'Ursa Major',
  'Cassiopeia',
  'Leo',
  'Scorpius',
  'Cygnus',
  'Gemini',
  'Taurus',
]);

const NEAR_RADIUS = 135;
const LINE_RADIUS = 180;
const MAX_RAIN_PARTICLES = 75;

// Exact Day & Night Weather Sky Palettes
const PALETTE_CLEAR_DAY = {
  top: [13, 59, 110] as RGB, // #0D3B6E
  mid: [27, 82, 141] as RGB,
  bottom: [42, 105, 172] as RGB, // #2A69AC
};

const PALETTE_OVERCAST_DAY = {
  top: [42, 52, 68] as RGB, // #2A3444
  mid: [57, 68, 87] as RGB,
  bottom: [72, 85, 106] as RGB, // #48556A
};

const PALETTE_STORM_DAY = {
  top: [29, 37, 51] as RGB, // #1D2533
  mid: [40, 49, 65] as RGB,
  bottom: [51, 62, 80] as RGB, // #333E50
};

const PALETTE_TWILIGHT = {
  top: [19, 24, 54] as RGB, // #131836
  mid: [53, 35, 84] as RGB, // #352354
  bottom: [199, 106, 59] as RGB, // #C76A3B
};

const PALETTE_CLEAR_NIGHT = {
  top: [6, 9, 19] as RGB, // #060913
  mid: [11, 16, 32] as RGB, // #0B1020
  bottom: [16, 23, 43] as RGB, // #10172B
};

const PALETTE_CLOUDY_NIGHT = {
  top: [9, 13, 24] as RGB, // #090D18
  mid: [16, 22, 37] as RGB,
  bottom: [24, 32, 51] as RGB, // #182033
};

const PALETTE_STORM_NIGHT = {
  top: [5, 8, 15] as RGB, // #05080F
  mid: [11, 15, 25] as RGB,
  bottom: [17, 23, 36] as RGB, // #111724
};

const PALETTE_STRATOSPHERE = {
  top: [9, 27, 69] as RGB, // #091B45
  mid: [12, 36, 88] as RGB,
  bottom: [15, 45, 107] as RGB, // #0F2D6B
};

const PALETTE_MESOSPHERE_SPACE = {
  top: [6, 9, 22] as RGB, // #060916
  mid: [8, 13, 31] as RGB,
  bottom: [10, 16, 38] as RGB, // #0A1026
};

const PALETTE_DEEP_SPACE = {
  top: [4, 6, 13] as RGB, // #04060D
  mid: [4, 6, 13] as RGB,
  bottom: [4, 6, 13] as RGB,
};

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function clamp01(v: number): number {
  return clamp(v, 0, 1);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerpRgb(a: RGB, b: RGB, t: number): RGB {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ];
}

function rgbCss(c: RGB, alpha = 1): string {
  return alpha >= 1
    ? `rgb(${c[0]}, ${c[1]}, ${c[2]})`
    : `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha})`;
}

function formatTimeHHMM(date: Date): string {
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function formatCoords(lat: number, lon: number): string {
  const latStr = `${Math.abs(lat).toFixed(1)}°${lat >= 0 ? 'N' : 'S'}`;
  const lonStr = `${Math.abs(lon).toFixed(1)}°${lon >= 0 ? 'E' : 'W'}`;
  return `${latStr}, ${lonStr}`;
}

function distToSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len2));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function createCloudClusters(): CloudCluster[] {
  const presets = [
    { xRatio: 0.08, yRatio: 0.14, rx: 195, ry: 44, speed: 6.5, alpha: 0.92 },
    { xRatio: 0.34, yRatio: 0.2, rx: 230, ry: 50, speed: 5.0, alpha: 0.86 },
    { xRatio: 0.62, yRatio: 0.13, rx: 210, ry: 46, speed: 7.2, alpha: 0.95 },
    { xRatio: 0.86, yRatio: 0.24, rx: 190, ry: 42, speed: 5.6, alpha: 0.82 },
    { xRatio: 0.21, yRatio: 0.33, rx: 245, ry: 54, speed: 4.4, alpha: 0.78 },
    { xRatio: 0.53, yRatio: 0.29, rx: 220, ry: 48, speed: 6.1, alpha: 0.88 },
    { xRatio: 0.76, yRatio: 0.16, rx: 250, ry: 56, speed: 4.8, alpha: 0.85 },
    { xRatio: 0.03, yRatio: 0.26, rx: 215, ry: 46, speed: 5.3, alpha: 0.8 },
    { xRatio: 0.44, yRatio: 0.1, rx: 265, ry: 58, speed: 4.1, alpha: 0.94 },
  ];

  return presets.map((c, idx) => ({
    ...c,
    puffs: [
      { dx: -0.45, dy: 0.1, rScale: 0.65 },
      { dx: -0.18, dy: -0.16, rScale: 0.86 },
      { dx: 0.14, dy: -0.1, rScale: 0.9 },
      { dx: 0.44, dy: 0.12, rScale: 0.64 },
      { dx: 0, dy: 0.06 + (idx % 2) * 0.04, rScale: 0.96 },
    ],
  }));
}

function createRainParticles(width: number, height: number): RainParticle[] {
  const list: RainParticle[] = [];
  for (let i = 0; i < MAX_RAIN_PARTICLES; i++) {
    const seed = Math.abs(Math.sin((i + 1) * 91.7));
    list.push({
      x: (i * 73.13 + seed * 190) % Math.max(width, 320),
      y: (i * 117.7 + seed * 340) % Math.max(height, 480),
      len: 15 + (i % 5) * 4,
      speed: 500 + (i % 7) * 58,
      alpha: 0.18 + (i % 5) * 0.03, // capped <= 0.30
      width: i % 3 === 0 ? 1.2 : 0.9,
    });
  }
  return list;
}

function getAtmospherePalette(
  sunElev: number,
  condition: WeatherCondition,
  cloudCover: number,
  dark: boolean,
  scrollProgress: number
): SkyPalette {
  const weatherFade = 1 - smoothstep(0.15, 0.36, scrollProgress);

  if (!dark) {
    const tTwil = smoothstep(-8, 0, sunElev) * (1 - smoothstep(0, 6, sunElev));
    const isOvercast = condition === 'overcast' || cloudCover >= 75;
    const isStorm = condition === 'rain' || condition === 'thunderstorm';
    let baseTop: RGB = isStorm ? [184, 196, 214] : isOvercast ? [203, 213, 228] : [224, 234, 250];
    let baseMid: RGB = isStorm ? [198, 209, 224] : isOvercast ? [216, 224, 236] : [236, 242, 252];
    let baseBot: RGB = isStorm
      ? [214, 222, 234]
      : isOvercast
        ? [229, 235, 244]
        : lerpRgb([245, 247, 253], [251, 226, 206], tTwil * 0.55);

    const lightAscent = smoothstep(0.25, 0.85, scrollProgress);
    baseTop = lerpRgb(baseTop, [198, 206, 238], lightAscent);
    baseMid = lerpRgb(baseMid, [213, 219, 245], lightAscent);
    baseBot = lerpRgb(baseBot, [229, 233, 250], lightAscent);

    return {
      top: baseTop,
      mid: baseMid,
      bottom: baseBot,
      horizonGlowAlpha: (isOvercast || isStorm ? 0 : tTwil * 0.18) * weatherFade,
      horizonGlowColor: [245, 158, 11],
      horizonMistAlpha: (isStorm ? 0.14 : 0) * weatherFade,
      horizonMistColor: [220, 228, 240],
      mountainBack: 'rgba(182, 196, 220, 0.45)',
      mountainFront: 'rgba(160, 176, 204, 0.52)',
    };
  }

  const dayWeight = smoothstep(-4, 6, sunElev);
  const toTwil = smoothstep(-7, 0, sunElev);
  const toDay = smoothstep(0, 6, sunElev);
  const twilPeak = toTwil * (1 - toDay);

  // 1. Clear baseline gradient (Clear Night -> Twilight -> Clear Day)
  let top = lerpRgb(PALETTE_CLEAR_NIGHT.top, PALETTE_TWILIGHT.top, toTwil);
  let mid = lerpRgb(PALETTE_CLEAR_NIGHT.mid, PALETTE_TWILIGHT.mid, toTwil);
  let bottom = lerpRgb(PALETTE_CLEAR_NIGHT.bottom, PALETTE_TWILIGHT.bottom, toTwil);

  top = lerpRgb(top, PALETTE_CLEAR_DAY.top, toDay);
  mid = lerpRgb(mid, PALETTE_CLEAR_DAY.mid, toDay);
  bottom = lerpRgb(bottom, PALETTE_CLEAR_DAY.bottom, toDay);

  // 2. Apply Night / Day Cloud & Storm Palettes from weather_code + cloud_cover
  if (condition === 'rain' || condition === 'thunderstorm') {
    const stTop = lerpRgb(PALETTE_STORM_NIGHT.top, PALETTE_STORM_DAY.top, dayWeight);
    const stMid = lerpRgb(PALETTE_STORM_NIGHT.mid, PALETTE_STORM_DAY.mid, dayWeight);
    const stBot = lerpRgb(PALETTE_STORM_NIGHT.bottom, PALETTE_STORM_DAY.bottom, dayWeight);
    top = lerpRgb(top, stTop, 0.96);
    mid = lerpRgb(mid, stMid, 0.96);
    bottom = lerpRgb(bottom, stBot, 0.96);
  } else if (condition === 'overcast' || cloudCover >= 75) {
    const ocTop = lerpRgb(PALETTE_CLOUDY_NIGHT.top, PALETTE_OVERCAST_DAY.top, dayWeight);
    const ocMid = lerpRgb(PALETTE_CLOUDY_NIGHT.mid, PALETTE_OVERCAST_DAY.mid, dayWeight);
    const ocBot = lerpRgb(PALETTE_CLOUDY_NIGHT.bottom, PALETTE_OVERCAST_DAY.bottom, dayWeight);
    top = lerpRgb(top, ocTop, 0.94);
    mid = lerpRgb(mid, ocMid, 0.94);
    bottom = lerpRgb(bottom, ocBot, 0.94);
  } else if (condition === 'partly_cloudy' || (sunElev <= 0 && cloudCover >= 30)) {
    const nightCloudBlend = sunElev <= 0 ? clamp01(0.45 + (cloudCover / 100) * 0.5) : 0.24;
    const ocTop = lerpRgb(PALETTE_CLOUDY_NIGHT.top, PALETTE_OVERCAST_DAY.top, dayWeight);
    const ocMid = lerpRgb(PALETTE_CLOUDY_NIGHT.mid, PALETTE_OVERCAST_DAY.mid, dayWeight);
    const ocBot = lerpRgb(PALETTE_CLOUDY_NIGHT.bottom, PALETTE_OVERCAST_DAY.bottom, dayWeight);
    top = lerpRgb(top, ocTop, nightCloudBlend);
    mid = lerpRgb(mid, ocMid, nightCloudBlend);
    bottom = lerpRgb(bottom, ocBot, nightCloudBlend);
  }

  // 3. Scroll-driven atmospheric ascent: Troposphere -> Stratosphere -> Mesosphere/Orbit -> Deep Space
  const stratWeight = smoothstep(0.14, 0.36, scrollProgress);
  const spaceWeight = smoothstep(0.32, 0.56, scrollProgress);
  const deepWeight = smoothstep(0.68, 0.88, scrollProgress);

  top = lerpRgb(top, PALETTE_STRATOSPHERE.top, stratWeight);
  mid = lerpRgb(mid, PALETTE_STRATOSPHERE.mid, stratWeight);
  bottom = lerpRgb(bottom, PALETTE_STRATOSPHERE.bottom, stratWeight);

  top = lerpRgb(top, PALETTE_MESOSPHERE_SPACE.top, spaceWeight);
  mid = lerpRgb(mid, PALETTE_MESOSPHERE_SPACE.mid, spaceWeight);
  bottom = lerpRgb(bottom, PALETTE_MESOSPHERE_SPACE.bottom, spaceWeight);

  top = lerpRgb(top, PALETTE_DEEP_SPACE.top, deepWeight);
  mid = lerpRgb(mid, PALETTE_DEEP_SPACE.mid, deepWeight);
  bottom = lerpRgb(bottom, PALETTE_DEEP_SPACE.bottom, deepWeight);

  const clearFactor =
    condition === 'clear' ? 1 : condition === 'partly_cloudy' ? 0.55 : 0.1;

  const isStorm = condition === 'rain' || condition === 'thunderstorm';

  return {
    top,
    mid,
    bottom,
    horizonGlowAlpha: twilPeak * 0.42 * clearFactor * weatherFade,
    horizonGlowColor: [242, 132, 68],
    horizonMistAlpha:
      (isStorm ? lerp(0.1, 0.22, dayWeight) : condition === 'overcast' ? 0.08 : 0) * weatherFade,
    horizonMistColor: lerpRgb([110, 130, 165], [185, 200, 222], dayWeight),
    mountainBack:
      dayWeight > 0.45 ? 'rgba(10, 17, 32, 0.74)' : 'rgba(8, 12, 22, 0.82)',
    mountainFront:
      dayWeight > 0.45 ? 'rgba(6, 10, 20, 0.90)' : 'rgba(4, 6, 13, 0.94)',
  };
}

function drawSkyAndHorizon(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  palette: SkyPalette,
  sunHorizonX: number,
  sunElev: number,
  dark: boolean,
  scrollProgress: number
) {
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, rgbCss(palette.top));
  bgGrad.addColorStop(0.54, rgbCss(palette.mid));
  bgGrad.addColorStop(1, rgbCss(palette.bottom));
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle zenith indigo aura during clear night / high orbit (fades into pure void in Deep Space)
  const voidFade = 1 - smoothstep(0.65, 0.85, scrollProgress);
  const spaceGlowBoost = smoothstep(0.32, 0.55, scrollProgress);
  if (dark && voidFade > 0.01 && (sunElev < -2 || spaceGlowBoost > 0.05)) {
    const nightWeight = Math.max(smoothstep(-2, -10, sunElev), spaceGlowBoost * 0.75) * voidFade;
    const zenithGlow = ctx.createRadialGradient(
      width * 0.5,
      height * 0.16,
      12,
      width * 0.5,
      height * 0.16,
      Math.max(width, height) * 0.72
    );
    zenithGlow.addColorStop(0, `rgba(96, 60, 186, ${0.09 * nightWeight})`);
    zenithGlow.addColorStop(0.55, `rgba(108, 99, 255, ${0.035 * nightWeight})`);
    zenithGlow.addColorStop(1, 'rgba(108, 99, 255, 0)');
    ctx.fillStyle = zenithGlow;
    ctx.fillRect(0, 0, width, height);
  }

  // Golden hour / twilight directional horizon warmth
  if (palette.horizonGlowAlpha > 0.01) {
    const glowR = Math.max(width, height) * 0.55;
    const horizGrad = ctx.createRadialGradient(
      sunHorizonX,
      height * 0.9,
      10,
      sunHorizonX,
      height * 0.9,
      glowR
    );
    horizGrad.addColorStop(0, rgbCss(palette.horizonGlowColor, palette.horizonGlowAlpha));
    horizGrad.addColorStop(
      0.45,
      rgbCss(palette.horizonGlowColor, palette.horizonGlowAlpha * 0.35)
    );
    horizGrad.addColorStop(1, rgbCss(palette.horizonGlowColor, 0));
    ctx.fillStyle = horizGrad;
    ctx.fillRect(0, 0, width, height);
  }

  // Subtle ground-horizon mist during rainy/stormy or thick overcast conditions
  if (palette.horizonMistAlpha > 0.01) {
    const mistGrad = ctx.createLinearGradient(0, height * 0.68, 0, height);
    mistGrad.addColorStop(0, rgbCss(palette.horizonMistColor, 0));
    mistGrad.addColorStop(0.65, rgbCss(palette.horizonMistColor, palette.horizonMistAlpha));
    mistGrad.addColorStop(1, rgbCss(palette.horizonMistColor, palette.horizonMistAlpha * 0.5));
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, height * 0.68, width, height * 0.32);
  }

  // Subtle layered horizon mountain silhouette anchored at viewport bottom; pans off-screen past 15% scroll
  const horizonPanY = smoothstep(0.12, 0.36, scrollProgress) * height * 0.28;
  const horizonOpacity = 1 - smoothstep(0.28, 0.44, scrollProgress);
  if (horizonOpacity > 0.01) {
    const baseBack = height * 0.91;
    const baseFront = height * 0.945;

    ctx.save();
    ctx.globalAlpha = horizonOpacity;
    ctx.translate(0, horizonPanY);

    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, baseBack + height * 0.02);
    ctx.lineTo(width * 0.14, baseBack - height * 0.015);
    ctx.lineTo(width * 0.28, baseBack + height * 0.018);
    ctx.lineTo(width * 0.44, baseBack - height * 0.022);
    ctx.lineTo(width * 0.61, baseBack + height * 0.014);
    ctx.lineTo(width * 0.77, baseBack - height * 0.025);
    ctx.lineTo(width * 0.91, baseBack + height * 0.008);
    ctx.lineTo(width, baseBack - height * 0.01);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = palette.mountainBack;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, baseFront + height * 0.014);
    ctx.lineTo(width * 0.1, baseFront - height * 0.008);
    ctx.lineTo(width * 0.22, baseFront + height * 0.016);
    ctx.lineTo(width * 0.36, baseFront - height * 0.014);
    ctx.lineTo(width * 0.52, baseFront + height * 0.012);
    ctx.lineTo(width * 0.68, baseFront - height * 0.018);
    ctx.lineTo(width * 0.84, baseFront + height * 0.006);
    ctx.lineTo(width, baseFront - height * 0.012);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = palette.mountainFront;
    ctx.fill();

    ctx.restore();
  }
}

function drawSunArcLayer(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  sunElev: number,
  visibility: number,
  isMobile: boolean
) {
  if (visibility <= 0.02) return;

  const radius = isMobile ? 16 : 22;
  const clampedY = Math.max(radius * 2.2, y);
  const lowSun = 1 - smoothstep(0, 14, sunElev);

  const coreColor: RGB = lerpRgb([255, 251, 235], [255, 214, 150], lowSun);
  const rimColor: RGB = lerpRgb([253, 224, 71], [249, 115, 22], lowSun);

  const haloR = radius * (isMobile ? 6.2 : 7.5);
  const halo = ctx.createRadialGradient(x, clampedY, radius * 0.4, x, clampedY, haloR);
  halo.addColorStop(0, rgbCss(coreColor, 0.54 * visibility));
  halo.addColorStop(0.28, rgbCss(rimColor, 0.25 * visibility));
  halo.addColorStop(0.65, rgbCss(rimColor, 0.07 * visibility));
  halo.addColorStop(1, rgbCss(rimColor, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, clampedY, haloR, 0, Math.PI * 2);
  ctx.fill();

  const discGrad = ctx.createRadialGradient(
    x - radius * 0.15,
    clampedY - radius * 0.15,
    radius * 0.1,
    x,
    clampedY,
    radius
  );
  discGrad.addColorStop(0, `rgba(255, 255, 255, ${0.98 * visibility})`);
  discGrad.addColorStop(0.7, rgbCss(coreColor, 0.94 * visibility));
  discGrad.addColorStop(1, rgbCss(rimColor, 0.85 * visibility));
  ctx.fillStyle = discGrad;
  ctx.beginPath();
  ctx.arc(x, clampedY, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawMoonLayer(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  moon: MoonSnapshot,
  moonAlpha: number,
  diffusedBehindStorm: boolean,
  showSubHorizonLabel: boolean,
  dark: boolean,
  isMobile: boolean
) {
  if (moonAlpha <= 0.02) return;
  const radius = isMobile ? 16 : 21;

  let cx: number;
  let cy: number;
  if (moon.isAboveHorizon && moon.altitudeDeg > 6) {
    const azNorm = Math.sin((moon.azimuthDeg * Math.PI) / 180) * 0.5 + 0.5;
    const altNorm = clamp01((moon.altitudeDeg - 6) / 70);
    cx = lerp(width * 0.68, width * 0.88, azNorm);
    cy = lerp(height * 0.28, height * 0.13, altNorm);
  } else {
    cx = width * (isMobile ? 0.82 : 0.84);
    cy = height * (isMobile ? 0.16 : 0.18);
  }

  const visScale = (moon.isAboveHorizon ? 1.0 : 0.82) * moonAlpha;

  // Faint diffused lunar glow behind thick storm clouds
  const glowR = radius * (diffusedBehindStorm ? 5.6 : 4.2);
  const glow = ctx.createRadialGradient(cx, cy, radius * 0.25, cx, cy, glowR);
  glow.addColorStop(
    0,
    `rgba(205, 222, 255, ${(diffusedBehindStorm ? 0.18 : dark ? 0.25 : 0.15) * visScale})`
  );
  glow.addColorStop(0.45, `rgba(145, 172, 248, ${(dark ? 0.085 : 0.05) * visScale})`);
  glow.addColorStop(1, 'rgba(145, 172, 248, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, glowR, 0, Math.PI * 2);
  ctx.fill();

  if (diffusedBehindStorm) return;

  const phase = ((moon.phaseAngleDeg % 360) + 360) % 360;
  const rad = (phase * Math.PI) / 180;
  const cosPhase = Math.cos(rad);
  const terminatorRx = Math.abs(cosPhase) * radius;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.18);

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = dark
    ? `rgba(14, 20, 36, ${0.9 * visScale})`
    : `rgba(148, 163, 184, ${0.32 * visScale})`;
  ctx.fill();
  ctx.strokeStyle = dark
    ? `rgba(186, 204, 248, ${0.22 * visScale})`
    : `rgba(96, 60, 186, ${0.24 * visScale})`;
  ctx.lineWidth = 0.9;
  ctx.stroke();

  if (phase > 1 && phase < 359) {
    ctx.beginPath();
    if (phase < 180) {
      ctx.arc(0, 0, radius, -Math.PI / 2, Math.PI / 2, false);
      ctx.ellipse(0, 0, terminatorRx, radius, 0, Math.PI / 2, -Math.PI / 2, cosPhase >= 0);
    } else {
      ctx.arc(0, 0, radius, Math.PI / 2, -Math.PI / 2, false);
      ctx.ellipse(0, 0, terminatorRx, radius, 0, -Math.PI / 2, Math.PI / 2, cosPhase >= 0);
    }
    ctx.closePath();

    const moonGrad = ctx.createRadialGradient(-radius * 0.2, -radius * 0.25, radius * 0.1, 0, 0, radius);
    if (dark) {
      moonGrad.addColorStop(0, `rgba(248, 251, 255, ${0.92 * visScale})`);
      moonGrad.addColorStop(0.75, `rgba(222, 234, 255, ${0.84 * visScale})`);
      moonGrad.addColorStop(1, `rgba(186, 204, 244, ${0.74 * visScale})`);
    } else {
      moonGrad.addColorStop(0, `rgba(255, 255, 255, ${0.88 * visScale})`);
      moonGrad.addColorStop(1, `rgba(196, 206, 236, ${0.72 * visScale})`);
    }
    ctx.fillStyle = moonGrad;
    ctx.fill();
  }

  ctx.restore();

  if (!moon.isAboveHorizon && showSubHorizonLabel) {
    const labelText = moon.nextRiseLabel
      ? `Below horizon • Next rise ${moon.nextRiseLabel}`
      : 'Below horizon';
    ctx.font = '500 10px "IBM Plex Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = dark
      ? `rgba(180, 200, 255, ${0.45 * moonAlpha})`
      : `rgba(71, 85, 105, ${0.6 * moonAlpha})`;
    ctx.fillText(labelText, cx, cy + radius + 15);
    ctx.textAlign = 'left';
  }
}

function drawWeatherCloudLayer(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  clusters: CloudCluster[],
  condition: WeatherCondition,
  cloudCover: number,
  sunElev: number,
  tSec: number,
  dark: boolean,
  isMobile: boolean,
  altitudeFade: number
) {
  if (altitudeFade <= 0.01) return;

  const isStorm = condition === 'rain' || condition === 'thunderstorm';
  const effectiveCover = isStorm
    ? Math.max(cloudCover, 85)
    : condition === 'overcast'
      ? Math.max(cloudCover, 75)
      : condition === 'partly_cloudy'
        ? Math.max(cloudCover, 35)
        : cloudCover;

  // Skip clouds only when sky is genuinely clear (< 8% cover)
  if (effectiveCover < 8) return;

  const coverNorm = clamp01(effectiveCover / 100);
  const dayWeight = smoothstep(-3, 5, sunElev);
  const maxClusters = isMobile ? 6 : clusters.length;
  const count = Math.max(2, Math.round(lerp(2, maxClusters, coverNorm)));

  // Scale cloud opacity proportionally with cloud_cover%, thinning cleanly as viewer ascends past Troposphere
  const baseOpacity =
    (isStorm
      ? lerp(0.44, 0.62, coverNorm)
      : condition === 'overcast' || effectiveCover >= 75
        ? lerp(0.36, 0.52, coverNorm)
        : lerp(0.14, 0.34, coverNorm)) * altitudeFade;

  const cloudRgb: RGB = !dark
    ? isStorm
      ? [140, 152, 172]
      : [248, 250, 255]
    : isStorm
      ? lerpRgb([34, 42, 58], [68, 80, 102], dayWeight)
      : condition === 'overcast' || effectiveCover >= 75
        ? lerpRgb([72, 84, 108], [138, 154, 178], dayWeight)
        : lerpRgb([112, 126, 156], [228, 238, 252], dayWeight); // dark-silver night clouds -> crisp daytime clouds

  // Soft overhead volumetric cloud veil for overcast/rain/cloudy night
  if (effectiveCover >= 60 || isStorm) {
    const veilAlpha = (isStorm ? 0.24 : lerp(0.06, 0.18, coverNorm)) * altitudeFade;
    const mist = ctx.createLinearGradient(0, 0, 0, height * 0.68);
    mist.addColorStop(0, rgbCss(cloudRgb, veilAlpha));
    mist.addColorStop(1, rgbCss(cloudRgb, 0));
    ctx.fillStyle = mist;
    ctx.fillRect(0, 0, width, height * 0.68);
  }

  const sizeScale = isMobile ? 0.74 : 1;
  const cloudDriftY = (1 - altitudeFade) * height * 0.18;
  for (let i = 0; i < count; i++) {
    const c = clusters[i % clusters.length];
    const spanW = width + c.rx * 2.6;
    const rawX = c.xRatio * width + tSec * c.speed;
    const cx = (((rawX % spanW) + spanW) % spanW) - c.rx * 1.3;
    const cy = c.yRatio * height + cloudDriftY;
    const clusterAlpha = baseOpacity * c.alpha;

    for (const p of c.puffs) {
      const px = cx + p.dx * c.rx * sizeScale;
      const py = cy + p.dy * c.ry * sizeScale;
      const pr = c.rx * 0.44 * p.rScale * sizeScale;

      const grad = ctx.createRadialGradient(px, py - pr * 0.15, pr * 0.1, px, py, pr);
      grad.addColorStop(0, rgbCss(cloudRgb, clusterAlpha));
      grad.addColorStop(0.58, rgbCss(cloudRgb, clusterAlpha * 0.46));
      grad.addColorStop(1, rgbCss(cloudRgb, 0));
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(px, py, pr * 1.38, pr * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawRainAndLightning(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  particles: RainParticle[],
  condition: WeatherCondition,
  sunElev: number,
  dtSec: number,
  tSec: number,
  reduceMotion: boolean,
  dark: boolean,
  altitudeFade: number
) {
  if ((condition !== 'rain' && condition !== 'thunderstorm') || altitudeFade <= 0.01) return;

  // Occasional soft distant cloud lightning flash for thunder codes (95-99)
  if (condition === 'thunderstorm' && !reduceMotion) {
    const cycle = tSec % 9.2;
    let flash = 0;
    if (cycle < 0.12) {
      flash = Math.sin((cycle / 0.12) * Math.PI) * 0.15 * altitudeFade;
    } else if (cycle > 0.2 && cycle < 0.38) {
      flash = Math.sin(((cycle - 0.2) / 0.18) * Math.PI) * 0.11 * altitudeFade;
    }
    if (flash > 0.005) {
      const flashGrad = ctx.createRadialGradient(
        width * 0.72,
        height * 0.14,
        20,
        width * 0.72,
        height * 0.14,
        Math.max(width, height) * 0.65
      );
      flashGrad.addColorStop(0, `rgba(210, 224, 255, ${flash})`);
      flashGrad.addColorStop(0.5, `rgba(170, 195, 245, ${flash * 0.45})`);
      flashGrad.addColorStop(1, 'rgba(170, 195, 245, 0)');
      ctx.fillStyle = flashGrad;
      ctx.fillRect(0, 0, width, height);
    }
  }

  // Max 75 particles: opacity 0.30 day / 0.28 silver-blue night
  const isDay = sunElev > 0;
  const maxAlpha = (isDay ? 0.3 : 0.28) * altitudeFade;
  const streakBase = !dark ? '90, 110, 145' : isDay ? '210, 224, 245' : '182, 206, 242';
  ctx.lineCap = 'round';
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    if (!reduceMotion) {
      p.y += p.speed * dtSec;
      p.x -= p.speed * 0.18 * dtSec;
      if (p.y > height + 24) {
        p.y = -24;
        p.x = (p.x + width + 80) % (width + 60);
      }
      if (p.x < -30) {
        p.x += width + 50;
      }
    }

    const alpha = Math.min(maxAlpha, p.alpha * (maxAlpha / 0.3));
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x - p.len * 0.18, p.y + p.len);
    ctx.strokeStyle = `rgba(${streakBase}, ${alpha})`;
    ctx.lineWidth = p.width;
    ctx.stroke();
  }
}

/**
 * Full-page fixed Astronomical & Live Weather Sky Engine rendered inside `document.body`
 * (`z-index: 1`) behind all transparent portfolio sections (`z-index: 10`).
 */
export default function SkyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const [skyOn, setSkyOn] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [previewMode, setPreviewMode] = useState<SkyPreviewMode>('live');
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(() =>
    typeof document !== 'undefined' ? document.body : null
  );

  const {
    coords,
    locationName,
    locationSource,
    locationStatus,
    locationFeedback,
    now,
    celestial,
    weather,
    requestLocation,
  } = useSkyObserver();

  const coordsRef = useRef(coords);
  coordsRef.current = coords;

  const weatherRef = useRef<LiveWeather>(weather);
  weatherRef.current = weather;

  const previewModeRef = useRef<SkyPreviewMode>(previewMode);
  previewModeRef.current = previewMode;

  const rebuildSkyRef = useRef<(() => void) | null>(null);
  const renderOnceRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!portalTarget && typeof document !== 'undefined') {
      setPortalTarget(document.body);
    }
  }, [portalTarget]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('sky-off', !skyOn);
    renderOnceRef.current?.();
    return () => root.classList.remove('sky-off');
  }, [skyOn]);

  // Close expanded telemetry card on Escape or outside click
  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [expanded]);

  useEffect(() => {
    rebuildSkyRef.current?.();
    renderOnceRef.current?.();
  }, [
    coords?.lat,
    coords?.lon,
    weather.condition,
    weather.weatherCode,
    weather.cloudCover,
    celestial.sun.elevationDeg,
    previewMode,
  ]);

  useEffect(() => {
    if (!skyData.enabled || !portalTarget) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;

    let disposed = false;
    let width = 0;
    let height = 0;
    let lastInnerWidth = 0;
    let isMobile = window.innerWidth < 640;

    let starNodes: StarNode[] = [];
    let projectedSegments: ProjectedSegment[] = [];
    let constellationLabels: ConstellationLabel[] = [];
    let constellationNames: string[] = [];
    const cloudClusters = createCloudClusters();
    let rainParticles = createRainParticles(window.innerWidth, window.innerHeight);
    const deepStars = createDeepSpaceStars(180);
    const galaxies3D = createGalaxies3D();

    let cachedSnapshot: CelestialSnapshot = computeCelestialSnapshot(
      new Date(),
      coordsRef.current?.lat ?? 0,
      coordsRef.current?.lon ?? 0
    );

    let projector = makeProjector(skyData.viewAzimuth, skyData.viewAltitude, 400, 0, 0);
    let raf = 0;
    let lastFrame = 0;
    let prevRenderMs = performance.now();
    let resizeDebounceTimer = 0;

    const pointer = { x: -9999, y: -9999, nx: 0.5, ny: 0.5, active: false };
    const smooth = { x: 0.5, y: 0.5 };
    const hoverLabel = { text: '', alpha: 0 };

    const readScrollProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      return docHeight > 0 ? clamp01(window.scrollY / docHeight) : 0;
    };
    let targetScroll = readScrollProgress();
    let smoothScroll = targetScroll;

    const buildSky = () => {
      const lat = coordsRef.current?.lat ?? 0;
      const lon = coordsRef.current?.lon ?? 0;
      const currentDate = new Date();
      const lst = localSiderealDeg(currentDate, lon);
      cachedSnapshot = computeCelestialSnapshot(currentDate, lat, lon);

      projectedSegments = [];
      constellationNames = CATALOG.lines.map((c) => c.n);
      const accum = new Map<number, { sx: number; sy: number; count: number }>();
      const vertexSet = new Set<string>();
      const nodes: StarNode[] = [];

      CATALOG.lines.forEach((c, ci) => {
        for (const path of c.p) {
          for (let i = 0; i < path.length; i++) {
            const [ra, dec] = path[i];
            const v = equatorialToEnuVector(ra, dec, lat, lst);
            const alt = altitudeDeg(v);
            const p = alt >= -12 ? projector.project(v) : null;

            if (p && p.x >= -20 && p.x <= width + 20 && p.y >= -20 && p.y <= height + 20) {
              const vKey = `${Math.round(p.x * 2)}:${Math.round(p.y * 2)}`;
              if (!vertexSet.has(vKey)) {
                vertexSet.add(vKey);
                const seed = Math.abs(Math.sin(ra * 12.9898 + dec * 78.233));
                nodes.push({
                  x: p.x,
                  y: p.y,
                  r: MAJOR_CONSTELLATIONS.has(c.n) ? 2.15 : 1.75,
                  baseAlpha: MAJOR_CONSTELLATIONS.has(c.n) ? 0.78 : 0.64,
                  phase: seed * 6.283,
                  speed: 1.0 + (seed % 0.8),
                  isConstellationNode: true,
                });
              }
            }

            if (i < path.length - 1) {
              const [ra2, dec2] = path[i + 1];
              const v2 = equatorialToEnuVector(ra2, dec2, lat, lst);
              if (alt < -12 || altitudeDeg(v2) < -12) continue;
              const p2 = projector.project(v2);
              if (!p || !p2) continue;
              if (
                (p.x < -40 && p2.x < -40) ||
                (p.x > width + 40 && p2.x > width + 40) ||
                (p.y < -40 && p2.y < -40) ||
                (p.y > height + 40 && p2.y > height + 40)
              ) {
                continue;
              }
              projectedSegments.push({ x1: p.x, y1: p.y, x2: p2.x, y2: p2.y, c: ci });
              const entry = accum.get(ci) ?? { sx: 0, sy: 0, count: 0 };
              entry.sx += (p.x + p2.x) * 0.5;
              entry.sy += (p.y + p2.y) * 0.5;
              entry.count += 1;
              accum.set(ci, entry);
            }
          }
        }
      });

      const bgCandidates: Array<{ x: number; y: number; mag: number; seed: number }> = [];
      for (const [ra, dec, mag] of CATALOG.stars) {
        const v = equatorialToEnuVector(ra, dec, lat, lst);
        if (altitudeDeg(v) < -6) continue;
        const p = projector.project(v);
        if (!p || p.x < -20 || p.x > width + 20 || p.y < -20 || p.y > height + 20) continue;
        const vKey = `${Math.round(p.x * 2)}:${Math.round(p.y * 2)}`;
        if (vertexSet.has(vKey)) continue;
        bgCandidates.push({
          x: p.x,
          y: p.y,
          mag,
          seed: Math.abs(Math.sin(ra * 19.13 + dec * 47.71)),
        });
      }
      bgCandidates.sort((a, b) => a.mag - b.mag);
      const bgCount = isMobile ? 95 : 130;
      for (const s of bgCandidates.slice(0, bgCount)) {
        nodes.push({
          x: s.x,
          y: s.y,
          r: clamp(0.65 + (5.2 - s.mag) * 0.28, 0.65, 1.9),
          baseAlpha: clamp(0.35 + ((5.5 - s.mag) / 5.5) * 0.35, 0.35, 0.7),
          phase: s.seed * 6.283,
          speed: 1.1 + (s.seed % 0.9),
          isConstellationNode: false,
        });
      }

      starNodes = nodes;

      const labelCands: Array<{ name: string; x: number; y: number; major: boolean }> = [];
      accum.forEach((v, ci) => {
        if (v.count < 2) return;
        const cx = v.sx / v.count;
        const cy = v.sy / v.count;
        if (cx < 55 || cx > width - 85 || cy < 70 || cy > height * 0.84) return;
        const name = constellationNames[ci];
        if (!name) return;
        labelCands.push({ name, x: cx, y: cy, major: MAJOR_CONSTELLATIONS.has(name) });
      });

      labelCands.sort((a, b) => Number(b.major) - Number(a.major));
      constellationLabels = [];
      const minSpacing = isMobile ? 130 : 165;
      for (const cand of labelCands) {
        const overlaps = constellationLabels.some(
          (placed) => Math.hypot(placed.x - cand.x, placed.y - cand.y) < minSpacing
        );
        if (!overlaps) {
          constellationLabels.push({ name: cand.name, x: cand.x, y: cand.y });
          if (constellationLabels.length >= (isMobile ? 5 : 8)) break;
        }
      }
    };

    const applyCanvasDimensions = () => {
      const rect = canvas.getBoundingClientRect();
      width = window.innerWidth;
      height = Math.max(window.innerHeight, Math.round(rect.height) || window.innerHeight);
      lastInnerWidth = width;
      isMobile = width < 640;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      projector = makeProjector(
        skyData.viewAzimuth,
        skyData.viewAltitude,
        Math.max(width, height) / 2.2,
        width / 2,
        height / 2
      );
      rainParticles = createRainParticles(width, height);
      buildSky();
    };

    const render = (nowMs: number) => {
      const dtSec = clamp((nowMs - prevRenderMs) / 1000, 0, 0.05);
      prevRenderMs = nowMs;

      ctx.clearRect(0, 0, width, height);
      if (root.classList.contains('sky-off')) return;

      if (reduceMotion) {
        smoothScroll = targetScroll;
      } else {
        smoothScroll += (targetScroll - smoothScroll) * 0.12;
      }
      const s = smoothScroll;

      const dark = root.classList.contains('dark');
      const liveWeather = weatherRef.current;
      const activePreview = previewModeRef.current;
      const preset = activePreview === 'live' ? null : PREVIEW_PRESETS[activePreview];

      const condition = preset ? preset.condition : liveWeather.condition;
      const cloudCover = preset ? preset.cloudCover : liveWeather.cloudCover;
      const sunElev = preset ? preset.sunElev : cachedSnapshot.sun.elevationDeg;
      const sunAz = preset ? preset.sunAz : cachedSnapshot.sun.azimuthDeg;

      const sunProj = projectToHorizonCanvas(
        sunAz,
        Math.max(sunElev, 0),
        coordsRef.current?.lat ?? 0,
        width,
        height
      );

      // Scroll-driven ascent weights (Troposphere -> Stratosphere -> Mesosphere/Thermosphere -> Exosphere -> Deep Space)
      const weatherAtmosFade = 1 - smoothstep(0.15, 0.36, s);
      const sunSpaceFade = 1 - smoothstep(0.28, 0.5, s);
      const highSpaceWeight = smoothstep(0.32, 0.56, s);
      const limbGlowIntensity = smoothstep(0.3, 0.46, s) * (1 - smoothstep(0.76, 0.9, s));
      const auroraIntensity = smoothstep(0.46, 0.58, s) * (1 - smoothstep(0.72, 0.84, s));
      const deepStarAlpha = smoothstep(0.42, 0.78, s);
      const galaxyAlpha = smoothstep(0.66, 0.86, s);

      // Layer A: Scroll-Reactive Atmospheric Sky Gradient + Horizon Mist + Silhouettes
      const palette = getAtmospherePalette(sunElev, condition, cloudCover, dark, s);
      drawSkyAndHorizon(ctx, width, height, palette, sunProj.x, sunElev, dark, s);

      const interactive = !reduceMotion;
      if (interactive && !isMobile) {
        smooth.x += (pointer.nx - smooth.x) * 0.07;
        smooth.y += (pointer.ny - smooth.y) * 0.07;
      }

      const offX = interactive && !isMobile ? (smooth.x - 0.5) * 2 * 18 : 0;
      const offY = interactive && !isMobile ? (smooth.y - 0.5) * 2 * 12 : 0;
      const t = reduceMotion ? 0 : nowMs / 1000;
      const mx = interactive && !isMobile && pointer.active ? pointer.x : -9999;
      const my = interactive && !isMobile && pointer.active ? pointer.y : -9999;

      // Subtle curved planetary limb glow (Mesosphere -> Exosphere)
      drawPlanetaryLimbGlow(ctx, width, height, limbGlowIntensity, dark);

      // Multi-layered deep-space background starfield (Exosphere -> Deep Space)
      drawDeepSpaceStarfield(ctx, width, height, deepStars, deepStarAlpha, s, t, interactive, dark);

      // Flowing green/violet Aurora Borealis ribbons peaking in Thermosphere (54%–72%)
      drawAuroraRibbons(ctx, width, height, auroraIntensity, t, dark);

      // 5 tilted 3D perspective-projected spiral & elliptical galaxies (70%–100% Deep Space)
      drawGalaxies3D(
        ctx,
        width,
        height,
        galaxies3D,
        galaxyAlpha,
        s,
        t,
        offX,
        offY,
        isMobile,
        dark
      );

      const isStorm = condition === 'rain' || condition === 'thunderstorm';
      const weatherCelestialFactor = isStorm
        ? 0.06
        : condition === 'overcast' || cloudCover >= 75
          ? 0.14
          : clamp(1 - (cloudCover / 100) * 0.72, 0.28, 1);

      const weatherSunFactor = isStorm
        ? 0.1
        : condition === 'overcast' || cloudCover >= 75
          ? 0.25
          : clamp(1 - (cloudCover / 100) * 0.45, 0.55, 1);

      // Strictly zero stars on ground when Sun > 0°; climb above 35% reveals crisp high-altitude constellations
      const solarNightReveal = sunElev > 0 ? 0 : smoothstep(0, -6, sunElev);
      const deepSpaceConstelFade = 1 - smoothstep(0.84, 1.0, s) * 0.35;
      const celestialAlpha = Math.max(
        solarNightReveal * weatherCelestialFactor,
        highSpaceWeight * 0.94 * deepSpaceConstelFade
      );
      const constelScrollY = -s * height * 0.14;

      // Layer B1: Daytime & Golden Hour glowing Sun arc (hidden below -2° or above Stratosphere)
      if (sunElev > -2 && dark && sunSpaceFade > 0.01) {
        const sunVis = smoothstep(-2, 4, sunElev) * weatherSunFactor * sunSpaceFade;
        drawSunArcLayer(ctx, sunProj.x, sunProj.y, sunElev, sunVis, isMobile);
      }

      // Layer B2: Real equatorial-to-horizontal constellations & stars (with scroll parallax depth)
      if (celestialAlpha > 0.005) {
        const lineVisibility = smoothstep(0.16, 0.68, celestialAlpha);

        if (lineVisibility > 0.01) {
          const glowing: { x1: number; y1: number; x2: number; y2: number; boost: number }[] = [];
          let nearestC = -1;
          let nearestD = 120;

          ctx.beginPath();
          for (const seg of projectedSegments) {
            const x1 = seg.x1 + offX;
            const y1 = seg.y1 + offY + constelScrollY;
            const x2 = seg.x2 + offX;
            const y2 = seg.y2 + offY + constelScrollY;
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            if (mx > -9000) {
              const d = distToSegment(mx, my, x1, y1, x2, y2);
              if (d < LINE_RADIUS) glowing.push({ x1, y1, x2, y2, boost: 1 - d / LINE_RADIUS });
              if (d < nearestD) {
                nearestD = d;
                nearestC = seg.c;
              }
            }
          }
          ctx.strokeStyle = dark
            ? `rgba(165, 190, 255, ${0.25 * lineVisibility})`
            : `rgba(96, 60, 186, ${0.16 * lineVisibility})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          for (const g of glowing) {
            ctx.beginPath();
            ctx.moveTo(g.x1, g.y1);
            ctx.lineTo(g.x2, g.y2);
            ctx.strokeStyle = dark
              ? `rgba(185, 208, 255, ${(0.25 + g.boost * 0.28) * lineVisibility})`
              : `rgba(96, 60, 186, ${(0.18 + g.boost * 0.22) * lineVisibility})`;
            ctx.lineWidth = 1 + g.boost * 0.5;
            ctx.stroke();
          }

          if (constellationLabels.length > 0) {
            ctx.font = '500 10px "IBM Plex Mono", ui-monospace, monospace';
            ctx.fillStyle = dark
              ? `rgba(180, 200, 255, ${0.3 * lineVisibility})`
              : `rgba(79, 70, 229, ${0.28 * lineVisibility})`;
            for (const item of constellationLabels) {
              ctx.fillText(item.name, item.x + offX + 6, item.y + offY + constelScrollY - 6);
            }
          }

          if (nearestC >= 0) hoverLabel.text = constellationNames[nearestC];
          hoverLabel.alpha += ((nearestC >= 0 ? 1 : 0) - hoverLabel.alpha) * 0.15;
          if (hoverLabel.alpha > 0.03 && hoverLabel.text) {
            ctx.font = '600 11px "IBM Plex Mono", ui-monospace, monospace';
            ctx.fillStyle = dark
              ? `rgba(220, 235, 255, ${hoverLabel.alpha * 0.65 * lineVisibility})`
              : `rgba(67, 56, 202, ${hoverLabel.alpha * 0.65 * lineVisibility})`;
            ctx.fillText(hoverLabel.text, mx + 14, my - 12);
          }
        }

        const near: { x: number; y: number; d: number }[] = [];
        for (const sNode of starNodes) {
          const twilightFactor =
            sNode.isConstellationNode || sNode.baseAlpha > 0.54
              ? celestialAlpha
              : Math.pow(celestialAlpha, 1.65);
          if (twilightFactor <= 0.01) continue;

          const x = sNode.x + offX;
          const y = sNode.y + offY + constelScrollY;
          let r = sNode.r;
          let a = sNode.baseAlpha * twilightFactor;
          if (interactive) {
            a *= 0.78 + 0.22 * Math.sin(t * sNode.speed + sNode.phase);
          }
          if (mx > -9000) {
            const d = Math.hypot(x - mx, y - my);
            if (d < NEAR_RADIUS) {
              const k = 1 - d / NEAR_RADIUS;
              a = Math.min(0.95, a + k * 0.22 * lineVisibility);
              r += k * 0.85 * lineVisibility;
              near.push({ x, y, d });
            }
          }

          if (sNode.isConstellationNode || r > 1.7) {
            ctx.beginPath();
            ctx.arc(x, y, r * 2.4, 0, Math.PI * 2);
            ctx.fillStyle = dark
              ? `rgba(220, 235, 255, ${a * 0.18})`
              : `rgba(96, 60, 186, ${a * 0.14})`;
            ctx.fill();
          }
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = dark
            ? `rgba(220, 235, 255, ${a})`
            : `rgba(96, 60, 186, ${a * 0.85})`;
          ctx.fill();
        }

        if (near.length > 0 && lineVisibility > 0.2) {
          near.sort((p, q) => p.d - q.d);
          for (const n of near.slice(0, 4)) {
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(n.x, n.y);
            ctx.strokeStyle = dark
              ? `rgba(165, 190, 255, ${(1 - n.d / NEAR_RADIUS) * 0.24 * lineVisibility})`
              : `rgba(96, 60, 186, ${(1 - n.d / NEAR_RADIUS) * 0.2 * lineVisibility})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      // Layer C: Real-time illuminated Moon phase (or diffused glow behind storm clouds)
      const isNightPreview =
        activePreview === 'starry_night' ||
        activePreview === 'cloudy_night' ||
        activePreview === 'rainy_night';
      const moonForLayer: MoonSnapshot =
        isNightPreview &&
        (!cachedSnapshot.moon.isAboveHorizon || cachedSnapshot.moon.altitudeDeg < 14)
          ? {
              ...cachedSnapshot.moon,
              isAboveHorizon: true,
              altitudeDeg: 34,
              azimuthDeg: 145,
            }
          : cachedSnapshot.moon;

      const moonOrbitFade = 1 - smoothstep(0.7, 0.88, s);
      const moonBaseAlpha =
        smoothstep(3, -4, sunElev) *
        (isStorm ? 0.55 : clamp(1 - (cloudCover / 100) * 0.35, 0.5, 1));
      const moonAlpha =
        Math.max(moonBaseAlpha, highSpaceWeight * (moonForLayer.isAboveHorizon ? 0.85 : 0)) *
        moonOrbitFade;

      drawMoonLayer(
        ctx,
        width,
        height,
        moonForLayer,
        clamp01(moonAlpha),
        isStorm && weatherAtmosFade > 0.35,
        sunElev <= 0 && weatherAtmosFade > 0.5,
        dark,
        isMobile
      );

      // Layer D: Proportional Cloud Cover + Rain/Lightning (thins below viewer past 15% scroll)
      drawWeatherCloudLayer(
        ctx,
        width,
        height,
        cloudClusters,
        condition,
        cloudCover,
        sunElev,
        t,
        dark,
        isMobile,
        weatherAtmosFade
      );
      drawRainAndLightning(
        ctx,
        width,
        height,
        rainParticles,
        condition,
        sunElev,
        dtSec,
        t,
        reduceMotion,
        dark,
        weatherAtmosFade
      );
    };

    rebuildSkyRef.current = buildSky;
    renderOnceRef.current = () => render(performance.now());

    const loop = (nowMs: number) => {
      raf = requestAnimationFrame(loop);
      const minInterval = isMobile ? 24 : 16;
      if (document.hidden || root.classList.contains('sky-off')) return;
      if (nowMs - lastFrame < minInterval) return;
      lastFrame = nowMs;
      render(nowMs);
    };

    const onScroll = () => {
      targetScroll = readScrollProgress();
      if (reduceMotion) {
        smoothScroll = targetScroll;
        render(performance.now());
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.nx = e.clientX / Math.max(width, 1);
      pointer.ny = e.clientY / Math.max(height, 1);
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const onResize = () => {
      if (window.innerWidth === lastInnerWidth) return;
      window.clearTimeout(resizeDebounceTimer);
      resizeDebounceTimer = window.setTimeout(() => {
        if (disposed) return;
        applyCanvasDimensions();
        targetScroll = readScrollProgress();
        render(performance.now());
      }, 250);
    };

    const classObserver = new MutationObserver(() => {
      if (reduceMotion) render(performance.now());
    });
    classObserver.observe(root, { attributes: true, attributeFilter: ['class'] });

    applyCanvasDimensions();
    targetScroll = readScrollProgress();
    smoothScroll = targetScroll;
    render(performance.now());
    if (!reduceMotion) {
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    if (!reduceMotion) {
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointercancel', onLeave, { passive: true });
      document.addEventListener('pointerleave', onLeave);
    }

    const astronomyInterval = window.setInterval(() => {
      buildSky();
      if (reduceMotion) render(performance.now());
    }, 60000);

    return () => {
      disposed = true;
      rebuildSkyRef.current = null;
      renderOnceRef.current = null;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeDebounceTimer);
      window.clearInterval(astronomyInterval);
      classObserver.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointercancel', onLeave);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [portalTarget]);

  if (!skyData.enabled) return null;

  const isPreview = previewMode !== 'live';
  const preset = isPreview ? PREVIEW_PRESETS[previewMode] : null;
  const timeLabel = formatTimeHHMM(now);
  const coordsLabel = coords ? formatCoords(coords.lat, coords.lon) : null;
  const hasResolvedName = Boolean(locationName && locationName !== 'Detecting location...');
  const locationLine = !coords
    ? locationStatus === 'denied'
      ? 'Location unavailable (enable GPS)'
      : 'Detecting location...'
    : hasResolvedName
      ? `${locationName} • ${coordsLabel}`
      : coordsLabel ?? 'Detecting location...';

  const tempC = Math.round(preset ? preset.temperatureC : weather.temperatureC);
  const feelsC = Math.round(
    preset ? preset.apparentTemperatureC : weather.apparentTemperatureC
  );
  const cloudPct = Math.round(preset ? preset.cloudCover : weather.cloudCover);
  const humidityPct = Math.round(preset ? preset.humidityPct : weather.humidityPct);
  const windKmh = Math.round(preset ? preset.windSpeedKmh : weather.windSpeedKmh);
  const condLabel = preset ? preset.weatherLabel : weather.label;
  const condEmoji = preset ? preset.emoji : weather.emoji;

  const activeSunElev = preset ? preset.sunElev : celestial.sun.elevationDeg;
  const isDaytimeNow = activeSunElev > 0;
  const dayNightLabel = isDaytimeNow ? 'Day' : 'Night';
  const moonAltRounded = Math.round(celestial.moon.altitudeDeg);
  const celestialElevText = isDaytimeNow
    ? `Sun ${activeSunElev >= 0 ? '+' : ''}${Math.round(activeSunElev)}°`
    : `Moon ${moonAltRounded >= 0 ? '+' : ''}${moonAltRounded}° • ${celestial.moon.phaseName}`;

  const nextPreview =
    PREVIEW_CYCLE[(PREVIEW_CYCLE.indexOf(previewMode) + 1) % PREVIEW_CYCLE.length];
  const cyclePreviewMode = () => setPreviewMode(nextPreview);

  const canvasElement = (
    <canvas
      id="night-sky-canvas"
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100lvh',
        zIndex: 1,
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  );

  const controlsElement = (
    <>
      {/* Bottom-left compact Sky visibility toggle */}
      <div className="fixed bottom-4 left-3 z-20 sm:left-4">
        <button
          type="button"
          onClick={() => setSkyOn((v) => !v)}
          aria-pressed={skyOn}
          aria-label={skyOn ? 'Hide live sky background' : 'Show live sky background'}
          className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center gap-1.5 rounded-full border border-white/[0.12] bg-[#0a0e18]/82 px-3 text-[11px] leading-none font-medium text-slate-200 shadow-sm backdrop-blur-[10px] transition-colors hover:border-[#8e88ff] hover:text-[#b4afff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap sm:min-h-[36px] sm:min-w-0 sm:px-3.5"
        >
          <span aria-hidden="true">✦</span>
          <span className="hidden sm:inline">{skyOn ? 'Hide Sky' : 'Show Sky'}</span>
        </button>
      </div>

      {/* Bottom-right Collapsible Weather & Astronomy Widget (z-index: 20) */}
      <div
        ref={widgetRef}
        className="fixed right-3 bottom-4 z-20 flex max-w-[calc(100vw-4.5rem)] flex-col items-end sm:right-4 sm:max-w-none"
      >
        {/* Default State: Collapsed Pill */}
        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-expanded={expanded}
          aria-controls="sky-weather-telemetry-card"
          aria-label="Open live sky and weather telemetry details"
          style={{
            backgroundColor: 'rgba(10, 14, 24, 0.82)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '9999px',
            padding: '8px 14px',
            transition: 'opacity 220ms ease, transform 220ms ease, visibility 220ms ease',
          }}
          className={`inline-flex max-w-full items-center gap-2 text-[11px] leading-none font-medium text-slate-100 shadow-lg hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap ${
            expanded
              ? 'pointer-events-none invisible translate-y-1 scale-95 opacity-0'
              : 'visible translate-y-0 scale-100 opacity-100'
          }`}
        >
          {isPreview ? (
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-amber-400" />
          ) : weather.isLive ? (
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
          ) : (
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-amber-400/80" />
          )}

          <span className="inline-flex items-center gap-1 font-mono tabular-nums">
            <span aria-hidden="true">{condEmoji}</span>
            <span>{tempC}°C</span>
          </span>

          <span aria-hidden="true" className="text-white/25">
            •
          </span>

          <span className="font-mono text-slate-300 tabular-nums">{timeLabel}</span>

          <span className="hidden text-[10.5px] text-slate-400 sm:inline">
            Sky &amp; Weather
          </span>
          <span className="text-[10.5px] text-slate-400 sm:hidden">Sky</span>

          <ChevronUp className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden="true" />
        </button>

        {/* Expanded State: Detailed Telemetry Card (expands upward from bottom-right) */}
        <aside
          id="sky-weather-telemetry-card"
          aria-label="Detailed live weather and astronomical telemetry"
          aria-hidden={!expanded}
          style={{
            width: '310px',
            maxWidth: 'calc(100vw - 32px)',
            backgroundColor: 'rgba(10, 14, 24, 0.88)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '16px',
            padding: expanded ? '16px' : '0px 16px',
            transition:
              'max-height 220ms ease, opacity 220ms ease, transform 220ms ease, padding 220ms ease, visibility 220ms ease',
          }}
          className={`absolute right-0 bottom-0 origin-bottom-right overflow-hidden text-[11px] text-slate-200 shadow-2xl ${
            expanded
              ? 'visible max-h-[420px] translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none invisible max-h-0 translate-y-2 scale-95 opacity-0'
          }`}
        >
          {/* Header Row */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-wide whitespace-nowrap">
              {isPreview ? (
                <>
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="text-amber-300">PREVIEW • {preset?.shortLabel}</span>
                </>
              ) : weather.isLive ? (
                <>
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-emerald-300">LIVE • Open-Meteo</span>
                </>
              ) : (
                <>
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-amber-400/80" />
                  <span className="text-amber-200/90">OFFLINE • Fallback</span>
                </>
              )}
            </span>

            <button
              type="button"
              onClick={() => setExpanded(false)}
              tabIndex={expanded ? 0 : -1}
              aria-label="Collapse weather and sky telemetry"
              title="Collapse (Esc)"
              className="inline-flex min-h-[32px] min-w-[32px] items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.05] text-slate-300 transition-colors hover:border-white/25 hover:bg-white/[0.12] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Location & Time Row */}
          <div className="mt-2 border-b border-white/[0.08] pb-2.5 text-[10.5px] text-slate-300">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
              <span className="truncate font-medium text-slate-200">{locationLine}</span>
              <span className="font-mono text-slate-400 tabular-nums whitespace-nowrap">
                {dayNightLabel} • {timeLabel}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-1.5 font-mono text-[9.5px]">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  locationSource === 'gps'
                    ? 'bg-emerald-400'
                    : locationStatus === 'denied'
                      ? 'bg-amber-400'
                      : locationStatus === 'requesting'
                        ? 'animate-pulse bg-[#8e88ff]'
                        : 'bg-sky-400'
                }`}
              />
              <span
                className={
                  locationSource === 'gps'
                    ? 'text-emerald-300/95'
                    : locationStatus === 'denied'
                      ? 'text-amber-300/95'
                      : 'text-slate-400'
                }
              >
                {locationFeedback}
              </span>
            </div>
          </div>

          {/* Primary Weather & Celestial Elevation Display */}
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold tracking-tight text-white tabular-nums">
                {tempC}°C
              </span>
              <span className="text-xs font-semibold text-slate-200">
                {condLabel} <span aria-hidden="true">{condEmoji}</span>
              </span>
            </div>
            <span className="text-right font-mono text-[10px] leading-tight text-[#c4bfff] tabular-nums">
              {celestialElevText}
            </span>
          </div>

          {/* 2x2 Telemetry Grid */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5">
              <div className="text-[9.5px] uppercase tracking-wider text-slate-400">
                Feels Like
              </div>
              <div className="mt-0.5 font-mono text-xs font-semibold text-white tabular-nums">
                {feelsC}°C
              </div>
            </div>
            <div className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5">
              <div className="text-[9.5px] uppercase tracking-wider text-slate-400">
                Cloud Cover
              </div>
              <div className="mt-0.5 font-mono text-xs font-semibold text-white tabular-nums">
                {cloudPct}%
              </div>
            </div>
            <div className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5">
              <div className="text-[9.5px] uppercase tracking-wider text-slate-400">
                Humidity
              </div>
              <div className="mt-0.5 font-mono text-xs font-semibold text-white tabular-nums">
                {humidityPct}%
              </div>
            </div>
            <div className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5">
              <div className="text-[9.5px] uppercase tracking-wider text-slate-400">
                Wind Speed
              </div>
              <div className="mt-0.5 font-mono text-xs font-semibold text-white tabular-nums">
                {windKmh} km/h
              </div>
            </div>
          </div>

          {/* Action Controls Row */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 border-t border-white/[0.08] pt-2.5">
            <button
              type="button"
              onClick={requestLocation}
              tabIndex={expanded ? 0 : -1}
              disabled={locationStatus === 'requesting'}
              title="Use or refresh device GPS coordinates for exact local sky & weather"
              className="inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-[#8e88ff]/40 bg-[#6c63ff]/20 px-2.5 py-1 text-[10.5px] font-semibold text-[#d4d0ff] transition-colors hover:bg-[#6c63ff]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] disabled:opacity-60 whitespace-nowrap"
            >
              <LocateFixed className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>
                {locationStatus === 'requesting'
                  ? 'Locating…'
                  : locationSource === 'gps'
                    ? 'Refresh Location'
                    : 'Use GPS'}
              </span>
            </button>

            <div className="flex items-center gap-1">
              {isPreview && (
                <button
                  type="button"
                  onClick={() => setPreviewMode('live')}
                  tabIndex={expanded ? 0 : -1}
                  title="Return to live Open-Meteo telemetry"
                  className="inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2 py-1 text-[10.5px] font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 whitespace-nowrap"
                >
                  <RotateCcw className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                  <span>Live</span>
                </button>
              )}

              <button
                type="button"
                onClick={cyclePreviewMode}
                tabIndex={expanded ? 0 : -1}
                title={`Cycle sky test modes (Next: ${
                  nextPreview === 'live' ? 'Live' : PREVIEW_PRESETS[nextPreview].shortLabel
                })`}
                className={`inline-flex min-h-[30px] items-center gap-1 rounded-lg border px-2.5 py-1 text-[10.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap ${
                  isPreview
                    ? 'border-amber-400/45 bg-amber-400/15 text-amber-200 hover:bg-amber-400/25'
                    : 'border-white/[0.16] bg-white/[0.08] text-slate-200 hover:border-[#8e88ff]/50 hover:text-white'
                }`}
              >
                <SunMoon className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>
                  {isPreview
                    ? `Next: ${nextPreview === 'live' ? 'Live' : PREVIEW_PRESETS[nextPreview].shortLabel}`
                    : 'Preview Sky'}
                </span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );

  return (
    <>
      {portalTarget ? createPortal(canvasElement, portalTarget) : canvasElement}
      {portalTarget ? createPortal(controlsElement, portalTarget) : controlsElement}
    </>
  );
}

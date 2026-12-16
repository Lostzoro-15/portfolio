import { LocateFixed, MapPin } from 'lucide-react';
import { useEffect, useMemo, useRef } from 'react';
import {
  computeSolarPosition,
  formatCompassDirection,
  projectToHorizonCanvas,
} from '../solar';
import { useSkyObserver } from './SkyContext';

interface HeroVisualProps {
  alt: string;
}

type VisualPhase = 'Night' | 'Morning' | 'Day' | 'Sunset';

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface SkyPalette {
  top: RGB;
  mid: RGB;
  horizon: RGB;
  ridgeFar: RGB;
  ridgeMid: RGB;
  ridgeNear: RGB;
  sunCore: RGB;
  sunGlow: RGB;
}

const PALETTES: Record<VisualPhase, SkyPalette> = {
  Night: {
    top: { r: 10, g: 14, b: 28 },
    mid: { r: 20, g: 25, b: 46 },
    horizon: { r: 34, g: 32, b: 68 },
    ridgeFar: { r: 22, g: 24, b: 48 },
    ridgeMid: { r: 17, g: 20, b: 36 },
    ridgeNear: { r: 12, g: 15, b: 26 },
    sunCore: { r: 255, g: 186, b: 120 },
    sunGlow: { r: 108, g: 99, b: 255 },
  },
  Morning: {
    top: { r: 44, g: 64, b: 118 },
    mid: { r: 112, g: 118, b: 172 },
    horizon: { r: 244, g: 184, b: 140 },
    ridgeFar: { r: 58, g: 56, b: 98 },
    ridgeMid: { r: 38, g: 38, b: 68 },
    ridgeNear: { r: 23, g: 26, b: 42 },
    sunCore: { r: 255, g: 232, b: 178 },
    sunGlow: { r: 251, g: 191, b: 120 },
  },
  Day: {
    top: { r: 29, g: 68, b: 132 },
    mid: { r: 72, g: 126, b: 196 },
    horizon: { r: 162, g: 198, b: 234 },
    ridgeFar: { r: 66, g: 92, b: 136 },
    ridgeMid: { r: 42, g: 58, b: 92 },
    ridgeNear: { r: 25, g: 34, b: 54 },
    sunCore: { r: 255, g: 247, b: 214 },
    sunGlow: { r: 253, g: 224, b: 138 },
  },
  Sunset: {
    top: { r: 34, g: 27, b: 72 },
    mid: { r: 126, g: 62, b: 128 },
    horizon: { r: 246, g: 126, b: 112 },
    ridgeFar: { r: 54, g: 36, b: 82 },
    ridgeMid: { r: 35, g: 26, b: 58 },
    ridgeNear: { r: 21, g: 20, b: 36 },
    sunCore: { r: 255, g: 204, b: 142 },
    sunGlow: { r: 244, g: 114, b: 182 },
  },
};

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function mixRGB(a: RGB, b: RGB, t: number): RGB {
  return {
    r: Math.round(lerp(a.r, b.r, t)),
    g: Math.round(lerp(a.g, b.g, t)),
    b: Math.round(lerp(a.b, b.b, t)),
  };
}

function rgbStr(c: RGB, alpha = 1): string {
  return alpha >= 1 ? `rgb(${c.r},${c.g},${c.b})` : `rgba(${c.r},${c.g},${c.b},${alpha})`;
}

/**
 * Smoothly blends Night -> Morning/Sunset -> Day palettes
 * directly from continuous solar elevation and hour angle.
 */
function interpolateSkyState(elevationDeg: number, hourAngleDeg: number) {
  const twilightPalette = hourAngleDeg < 0 ? PALETTES.Morning : PALETTES.Sunset;

  // Weight transitions across continuous elevation intervals
  const nightToTwilight = smoothstep(-14, 2, elevationDeg);
  const twilightToDay = smoothstep(4, 24, elevationDeg);

  const blend = (key: keyof SkyPalette): RGB => {
    const base = mixRGB(PALETTES.Night[key], twilightPalette[key], nightToTwilight);
    return mixRGB(base, PALETTES.Day[key], twilightToDay);
  };

  const starAlpha = clamp01(1 - smoothstep(-12, 2, elevationDeg));
  const moonAlpha = clamp01(1 - smoothstep(-8, 5, elevationDeg));
  const cloudAlpha = clamp01(smoothstep(-4, 14, elevationDeg) * 0.55 + 0.08);

  return {
    top: blend('top'),
    mid: blend('mid'),
    horizon: blend('horizon'),
    ridgeFar: blend('ridgeFar'),
    ridgeMid: blend('ridgeMid'),
    ridgeNear: blend('ridgeNear'),
    sunCore: blend('sunCore'),
    sunGlow: blend('sunGlow'),
    starAlpha,
    moonAlpha,
    cloudAlpha,
  };
}

interface AmbientStar {
  nx: number;
  ny: number;
  r: number;
  phase: number;
}

interface CloudSeed {
  xFrac: number;
  yFrac: number;
  wFrac: number;
  hPx: number;
  speed: number;
}

interface Mote {
  nx: number;
  ny: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

function createStars(count: number): AmbientStar[] {
  const stars: AmbientStar[] = [];
  for (let i = 0; i < count; i += 1) {
    // Deterministic pseudo-random distribution to avoid hydration flicker
    const s1 = Math.abs(Math.sin(i * 12.9898 + 4.1414) * 43758.5453) % 1;
    const s2 = Math.abs(Math.sin(i * 78.233 + 1.732) * 24634.6345) % 1;
    const s3 = Math.abs(Math.sin(i * 39.425 + 9.21) * 19384.21) % 1;
    stars.push({
      nx: s1,
      ny: s2 * 0.66,
      r: 0.55 + s3 * 1.15,
      phase: s3 * Math.PI * 2,
    });
  }
  return stars;
}

function createClouds(count: number): CloudSeed[] {
  const presets: CloudSeed[] = [
    { xFrac: 0.14, yFrac: 0.24, wFrac: 0.26, hPx: 22, speed: 0.0045 },
    { xFrac: 0.62, yFrac: 0.19, wFrac: 0.22, hPx: 18, speed: 0.0032 },
    { xFrac: 0.38, yFrac: 0.36, wFrac: 0.3, hPx: 20, speed: 0.0026 },
    { xFrac: 0.82, yFrac: 0.31, wFrac: 0.2, hPx: 16, speed: 0.0038 },
  ];
  return presets.slice(0, count);
}

function createMotes(count: number): Mote[] {
  const motes: Mote[] = [];
  for (let i = 0; i < count; i += 1) {
    const s1 = Math.abs(Math.sin(i * 45.12 + 2.3) * 18345.2) % 1;
    const s2 = Math.abs(Math.sin(i * 91.77 + 5.1) * 27193.8) % 1;
    motes.push({
      nx: s1,
      ny: 0.15 + s2 * 0.65,
      vx: (s1 - 0.5) * 0.006,
      vy: -0.0025 - s2 * 0.004,
      r: 0.8 + s1 * 1.1,
      phase: s2 * Math.PI * 2,
    });
  }
  return motes;
}

export function HeroVisual({ alt }: HeroVisualProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const {
    coords,
    locationName,
    locationSource,
    locationStatus,
    locationFeedback,
    now,
    solar,
    requestLocation: handleRequestLocation,
  } = useSkyObserver();

  const observerLat = coords?.lat ?? 0;
  const observerLon = coords?.lon ?? 0;

  // Canvas animation loop with IntersectionObserver visibility pause & mobile scaling
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!container || !canvas || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let isMobile = window.innerWidth < 640;
    let isVisible = true;
    let raf = 0;
    let lastDraw = 0;

    let stars = createStars(isMobile ? 22 : 48);
    let clouds = createClouds(isMobile ? 2 : 4);
    let motes = createMotes(isMobile ? 6 : 14);
    let arcPoints: Array<{ x: number; y: number } | null> = [];
    let arcDayKey = '';

    const pointer = { nx: 0.5, ny: 0.5 };
    const smoothPointer = { nx: 0.5, ny: 0.5 };

    const rebuildArc = () => {
      if (width === 0 || height === 0) return;
      const nowDate = new Date();
      const dayKey = `${nowDate.getUTCFullYear()}-${nowDate.getUTCMonth()}-${nowDate.getUTCDate()}-${width}-${height}`;
      arcDayKey = dayKey;
      const midnightUtc = Date.UTC(
        nowDate.getUTCFullYear(),
        nowDate.getUTCMonth(),
        nowDate.getUTCDate(),
        0,
        0,
        0
      );
      const nextArc: Array<{ x: number; y: number } | null> = [];
      for (let h = 0; h <= 24; h += 0.5) {
        const sample = computeSolarPosition(
          new Date(midnightUtc + h * 3600000),
          observerLat,
          observerLon
        );
        if (sample.elevationDeg >= -1) {
          const p = projectToHorizonCanvas(
            sample.azimuthDeg,
            sample.elevationDeg,
            observerLat,
            width,
            height
          );
          nextArc.push({ x: p.x, y: p.y });
        } else {
          nextArc.push(null);
        }
      }
      arcPoints = nextArc;
    };

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(240, Math.round(rect.width));
      height = Math.max(220, Math.round(rect.height));
      const nextMobile = window.innerWidth < 640;
      if (nextMobile !== isMobile) {
        isMobile = nextMobile;
        stars = createStars(isMobile ? 22 : 48);
        clouds = createClouds(isMobile ? 2 : 4);
        motes = createMotes(isMobile ? 6 : 14);
      }
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildArc();
    };

    const drawScene = (timeMs: number) => {
      if (width === 0 || height === 0) return;

      const nowDate = new Date();
      const dayKey = `${nowDate.getUTCFullYear()}-${nowDate.getUTCMonth()}-${nowDate.getUTCDate()}-${width}-${height}`;
      if (dayKey !== arcDayKey) {
        rebuildArc();
      }

      const currentSolar = computeSolarPosition(nowDate, observerLat, observerLon);
      const sky = interpolateSkyState(currentSolar.elevationDeg, currentSolar.hourAngleDeg);
      const t = timeMs / 1000;

      if (!reduceMotion && !isMobile) {
        smoothPointer.nx += (pointer.nx - smoothPointer.nx) * 0.06;
        smoothPointer.ny += (pointer.ny - smoothPointer.ny) * 0.06;
      }
      const parallaxX = reduceMotion || isMobile ? 0 : (smoothPointer.nx - 0.5) * 14;
      const parallaxY = reduceMotion || isMobile ? 0 : (smoothPointer.ny - 0.5) * 8;

      const horizonY = height * 0.74;

      // 1. Atmospheric sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY + 24);
      skyGrad.addColorStop(0, rgbStr(sky.top));
      skyGrad.addColorStop(0.55, rgbStr(sky.mid));
      skyGrad.addColorStop(1, rgbStr(sky.horizon));
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Subtle atmospheric stars during twilight & night
      if (sky.starAlpha > 0.02) {
        for (const s of stars) {
          const twinkle = reduceMotion
            ? 1
            : 0.72 + 0.28 * Math.sin(t * 1.4 + s.phase);
          const alpha = sky.starAlpha * twinkle * 0.85;
          const sx = s.nx * width + parallaxX * 0.25;
          const sy = s.ny * height + parallaxY * 0.2;
          ctx.beginPath();
          ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(232,238,255,${alpha})`;
          ctx.fill();
        }
      }

      // 3. Cached diurnal ecliptic arc (East -> Noon -> West for viewer's latitude & date)
      ctx.save();
      ctx.beginPath();
      let started = false;
      for (const pt of arcPoints) {
        if (pt) {
          const px = pt.x + parallaxX * 0.3;
          const py = pt.y + parallaxY * 0.3;
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        } else {
          started = false;
        }
      }
      ctx.strokeStyle =
        sky.starAlpha > 0.45
          ? 'rgba(180,175,255,0.12)'
          : 'rgba(255,255,255,0.2)';
      ctx.setLineDash([3, 5]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // 4. Moon during nighttime and dusk/dawn
      if (sky.moonAlpha > 0.02) {
        const moonHa = ((currentSolar.hourAngleDeg + 180 + 540) % 360) - 180;
        const moonProgress = clamp01((moonHa + 115) / 230);
        const moonX = lerp(width * 0.16, width * 0.84, moonProgress) + parallaxX * 0.35;
        const moonArc = Math.sin(moonProgress * Math.PI);
        const moonY = lerp(horizonY - 28, height * 0.19, moonArc) + parallaxY * 0.3;
        const moonR = isMobile ? 12 : 15;

        const moonHalo = ctx.createRadialGradient(
          moonX,
          moonY,
          moonR * 0.4,
          moonX,
          moonY,
          moonR * 4.5
        );
        moonHalo.addColorStop(0, `rgba(210,220,255,${0.26 * sky.moonAlpha})`);
        moonHalo.addColorStop(0.5, `rgba(140,150,255,${0.09 * sky.moonAlpha})`);
        moonHalo.addColorStop(1, 'rgba(140,150,255,0)');
        ctx.fillStyle = moonHalo;
        ctx.beginPath();
        ctx.arc(moonX, moonY, moonR * 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.beginPath();
        ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(236,242,255,${0.92 * sky.moonAlpha})`;
        ctx.fill();
        ctx.globalCompositeOperation = 'source-atop';
        ctx.beginPath();
        ctx.arc(moonX - moonR * 0.38, moonY - moonR * 0.14, moonR * 0.92, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(24,30,54,${0.58 * sky.moonAlpha})`;
        ctx.fill();
        ctx.restore();
      }

      // 5. Real Sun position & atmospheric glow
      const sunPos = projectToHorizonCanvas(
        currentSolar.azimuthDeg,
        currentSolar.elevationDeg,
        observerLat,
        width,
        height
      );
      const sx = sunPos.x + parallaxX * 0.45;
      const sy = sunPos.y + parallaxY * 0.45;

      if (currentSolar.elevationDeg > -14 && currentSolar.elevationDeg < 22) {
        const glowIntensity =
          1 - smoothstep(0, 18, Math.abs(currentSolar.elevationDeg - 2));
        const glowR = width * 0.55;
        const horizonGlow = ctx.createRadialGradient(
          sx,
          Math.min(horizonY + 12, Math.max(sy, horizonY - 24)),
          8,
          sx,
          horizonY,
          glowR
        );
        horizonGlow.addColorStop(0, rgbStr(sky.sunGlow, 0.34 * glowIntensity));
        horizonGlow.addColorStop(0.5, rgbStr(sky.horizon, 0.16 * glowIntensity));
        horizonGlow.addColorStop(1, rgbStr(sky.horizon, 0));
        ctx.fillStyle = horizonGlow;
        ctx.fillRect(0, 0, width, horizonY + 20);
      }

      if (currentSolar.elevationDeg > -8) {
        const sunVisibility = smoothstep(-6, 4, currentSolar.elevationDeg);
        const sunR = isMobile ? 14 : 18;
        const pulse = reduceMotion ? 1 : 1 + 0.03 * Math.sin(t * 1.1);

        const outerGlow = ctx.createRadialGradient(
          sx,
          sy,
          sunR * 0.3,
          sx,
          sy,
          sunR * 5.4 * pulse
        );
        outerGlow.addColorStop(0, rgbStr(sky.sunCore, 0.85 * sunVisibility));
        outerGlow.addColorStop(0.28, rgbStr(sky.sunGlow, 0.35 * sunVisibility));
        outerGlow.addColorStop(1, rgbStr(sky.sunGlow, 0));

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, width, horizonY + 4);
        ctx.clip();

        ctx.fillStyle = outerGlow;
        ctx.beginPath();
        ctx.arc(sx, sy, sunR * 5.4 * pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(sx, sy, sunR, 0, Math.PI * 2);
        ctx.fillStyle = rgbStr(sky.sunCore, sunVisibility);
        ctx.fill();
        ctx.restore();
      }

      // 6. Subtle animated clouds (daytime, dawn, sunset)
      if (sky.cloudAlpha > 0.05) {
        for (const c of clouds) {
          const drift = reduceMotion ? 0 : (t * c.speed) % 1.4;
          const cx = (((c.xFrac + drift) % 1.4) - 0.2) * width + parallaxX * 0.6;
          const cy = c.yFrac * height + parallaxY * 0.4;
          const cw = c.wFrac * width;
          const ch = c.hPx;

          const cGrad = ctx.createLinearGradient(cx, cy - ch, cx, cy + ch);
          cGrad.addColorStop(0, `rgba(255,255,255,${sky.cloudAlpha * 0.28})`);
          cGrad.addColorStop(1, `rgba(255,255,255,${sky.cloudAlpha * 0.04})`);

          ctx.fillStyle = cGrad;
          ctx.beginPath();
          ctx.ellipse(cx, cy, cw * 0.5, ch * 0.52, 0, 0, Math.PI * 2);
          ctx.ellipse(cx - cw * 0.22, cy + ch * 0.12, cw * 0.3, ch * 0.42, 0, 0, Math.PI * 2);
          ctx.ellipse(cx + cw * 0.24, cy + ch * 0.1, cw * 0.28, ch * 0.38, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 7. Minimal floating atmospheric motes
      if (!reduceMotion) {
        for (const m of motes) {
          const mx = (((m.nx + t * m.vx) % 1) + 1) % 1 * width;
          const my = (((m.ny + t * m.vy) % 0.72) + 0.72) % 0.72 * height;
          const alpha = (0.14 + 0.1 * Math.sin(t * 1.5 + m.phase)) * (sky.starAlpha * 0.6 + 0.4);
          ctx.beginPath();
          ctx.arc(mx, my, m.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(220,225,255,${alpha})`;
          ctx.fill();
        }
      }

      // 8. Minimal layered mountain/horizon silhouettes
      const drawRidge = (
        baseY: number,
        amp1: number,
        amp2: number,
        phase: number,
        color: RGB,
        parallaxScale: number
      ) => {
        ctx.beginPath();
        ctx.moveTo(0, height);
        const step = isMobile ? 16 : 10;
        for (let x = 0; x <= width + step; x += step) {
          const nx = (x - parallaxX * parallaxScale) / width;
          const y =
            baseY -
            Math.sin(nx * Math.PI * 2.1 + phase) * amp1 -
            Math.cos(nx * Math.PI * 4.6 + phase * 1.4) * amp2;
          ctx.lineTo(x, y + parallaxY * parallaxScale * 0.3);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = rgbStr(color);
        ctx.fill();
      };

      drawRidge(horizonY + 2, 18, 8, 0.7, sky.ridgeFar, 0.55);
      drawRidge(horizonY + 18, 14, 7, 2.2, sky.ridgeMid, 0.8);
      drawRidge(horizonY + 34, 10, 5, 4.1, sky.ridgeNear, 1.05);

      // Subtle horizon compass markers over the dark foreground ridge
      const markerY = Math.min(horizonY + 46, height - 56);
      ctx.font = '600 10px "IBM Plex Mono", ui-monospace, monospace';
      ctx.fillStyle = 'rgba(203,213,225,0.65)';
      ctx.fillText('E', 14, markerY);
      ctx.fillText('W', width - 22, markerY);
    };

    const loop = (timeMs: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || !isVisible || timeMs - lastDraw < (isMobile ? 45 : 33)) {
        return;
      }
      lastDraw = timeMs;
      drawScene(timeMs);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.nx = clamp01((e.clientX - rect.left) / Math.max(rect.width, 1));
      pointer.ny = clamp01((e.clientY - rect.top) / Math.max(rect.height, 1));
    };

    const onPointerLeave = () => {
      pointer.nx = 0.5;
      pointer.ny = 0.5;
    };

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      if (reduceMotion) drawScene(0);
    });
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    updateSize();
    if (!reduceMotion && !isMobile) {
      container.addEventListener('pointermove', onPointerMove, { passive: true });
      container.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    if (reduceMotion) {
      drawScene(0);
    } else {
      drawScene(0);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [observerLat, observerLon]);

  const formattedTime = useMemo(
    () =>
      now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    [now]
  );

  const elevationRounded = Math.round(solar.elevationDeg);
  const azimuthRounded = Math.round(solar.azimuthDeg);
  const compassDir = formatCompassDirection(solar.azimuthDeg);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={alt}
      className="relative w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#0d1222] shadow-[0_24px_48px_-18px_rgba(96,60,186,0.28)] aspect-[5/4] sm:aspect-[4/3] dark:border-slate-700/80 dark:shadow-[0_24px_48px_-18px_rgba(0,0,0,0.65)]"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none block h-full w-full"
      />

      {/* Top subtle solar badge readout */}
      <div className="pointer-events-none absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-200/85">
        <span className="tabular-nums">
          {solar.phase} · {formattedTime}
        </span>
        <span className="tabular-nums text-slate-300/80">
          {elevationRounded >= 0
            ? `Sun ${elevationRounded}° · ${azimuthRounded}° ${compassDir}`
            : `Sun ${elevationRounded}° below horizon`}
        </span>
      </div>

      {/* Bottom unobtrusive geolocation & telemetry strip */}
      <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-slate-950/60 px-4 py-2.5 text-[11px] text-slate-200 backdrop-blur-md">
        <span className="font-mono text-slate-300 tabular-nums">
          {coords
            ? `${locationName || locationFeedback} (${coords.lat.toFixed(1)}°, ${coords.lon.toFixed(1)}°)`
            : 'Detecting location...'}
        </span>

        <button
          type="button"
          onClick={handleRequestLocation}
          disabled={locationStatus === 'requesting'}
          title={locationFeedback}
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:border-[#8e88ff] hover:bg-[#6c63ff]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8e88ff] disabled:opacity-60 whitespace-nowrap"
        >
          {locationSource === 'gps' ? (
            <LocateFixed className="h-3 w-3 text-emerald-300" aria-hidden="true" />
          ) : (
            <MapPin className="h-3 w-3 text-[#b4afff]" aria-hidden="true" />
          )}
          <span>
            {locationStatus === 'requesting'
              ? 'Locating…'
              : locationSource === 'gps'
                ? 'Refresh Location'
                : 'Use GPS'}
          </span>
        </button>
      </div>
    </div>
  );
}

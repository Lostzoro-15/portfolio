export type RGB = [number, number, number];

export interface DeepStar {
  xFrac: number;
  yFrac: number;
  depth: number; // 0.25 .. 1.0 for scroll parallax & size
  r: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  tint: RGB;
}

interface GalaxyParticle {
  lx: number;
  ly: number;
  lz: number;
  size: number;
  alpha: number;
  color: RGB;
}

export interface Galaxy3D {
  xFrac: number;
  yFrac: number;
  zBase: number; // camera distance
  scale: number;
  pitch: number; // X tilt (rad)
  yaw: number; // Z roll (rad)
  spinSpeed: number; // rad / sec
  spinOffset: number;
  coreColor: RGB;
  haloColor: RGB;
  particles: GalaxyParticle[];
}

const STAR_TINTS: RGB[] = [
  [226, 236, 255],
  [186, 230, 253], // soft cyan
  [221, 214, 254], // soft violet
  [254, 240, 199], // warm gold
];

const GALAXY_COLORS: RGB[] = [
  [56, 189, 248], // cyan (#38BDF8)
  [167, 139, 250], // soft violet (#A78BFA)
  [251, 191, 36], // warm amber (#FBBF24)
  [248, 250, 252], // starlight white
];

function seeded(i: number, salt: number): number {
  const v = Math.sin((i + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return v - Math.floor(v);
}

/**
 * Generates ~180 multi-layered cosmic background stars revealed as the viewer ascends
 * above the lower atmosphere into deep space.
 */
export function createDeepSpaceStars(count = 180): DeepStar[] {
  const stars: DeepStar[] = [];
  for (let i = 0; i < count; i++) {
    const depth = 0.25 + seeded(i, 1.3) * 0.75;
    stars.push({
      xFrac: seeded(i, 2.7),
      yFrac: seeded(i, 4.1),
      depth,
      r: 0.45 + depth * 1.15,
      baseAlpha: 0.28 + depth * 0.56,
      phase: seeded(i, 6.9) * Math.PI * 2,
      speed: 0.8 + seeded(i, 8.2) * 1.1,
      tint: STAR_TINTS[i % STAR_TINTS.length],
    });
  }
  return stars;
}

/**
 * Generates 5 tilted 3D spiral & elliptical galaxies totaling 880 particles (< 900 cap)
 * for smooth 60fps 2D-canvas perspective projection.
 */
export function createGalaxies3D(): Galaxy3D[] {
  const specs = [
    {
      xFrac: 0.22,
      yFrac: 0.34,
      zBase: 2.35,
      scale: 215,
      pitch: 0.96,
      yaw: -0.34,
      spinSpeed: 0.055,
      spinOffset: 0.2,
      arms: 2,
      count: 220,
      elliptical: false,
      coreColor: [255, 247, 214] as RGB,
      haloColor: [139, 92, 246] as RGB,
    },
    {
      xFrac: 0.78,
      yFrac: 0.29,
      zBase: 2.55,
      scale: 195,
      pitch: -0.88,
      yaw: 0.42,
      spinSpeed: -0.048,
      spinOffset: 1.4,
      arms: 2,
      count: 200,
      elliptical: false,
      coreColor: [255, 241, 200] as RGB,
      haloColor: [56, 189, 248] as RGB,
    },
    {
      xFrac: 0.68,
      yFrac: 0.72,
      zBase: 2.45,
      scale: 185,
      pitch: 1.18,
      yaw: 0.26,
      spinSpeed: 0.062,
      spinOffset: 2.7,
      arms: 3,
      count: 180,
      elliptical: false,
      coreColor: [254, 243, 199] as RGB,
      haloColor: [99, 102, 241] as RGB,
    },
    {
      xFrac: 0.16,
      yFrac: 0.76,
      zBase: 2.85,
      scale: 160,
      pitch: -1.04,
      yaw: -0.52,
      spinSpeed: 0.072,
      spinOffset: 4.1,
      arms: 2,
      count: 160,
      elliptical: false,
      coreColor: [255, 250, 224] as RGB,
      haloColor: [56, 189, 248] as RGB,
    },
    {
      xFrac: 0.48,
      yFrac: 0.5,
      zBase: 3.1,
      scale: 135,
      pitch: 0.62,
      yaw: -0.22,
      spinSpeed: 0.032,
      spinOffset: 0.9,
      arms: 0,
      count: 120,
      elliptical: true,
      coreColor: [255, 246, 218] as RGB,
      haloColor: [245, 158, 11] as RGB,
    },
  ];

  return specs.map((spec, gIdx) => {
    const particles: GalaxyParticle[] = [];
    for (let i = 0; i < spec.count; i++) {
      const u1 = seeded(i + gIdx * 317, 11.3);
      const u2 = seeded(i + gIdx * 317, 17.9);
      const u3 = seeded(i + gIdx * 317, 23.1);
      const u4 = seeded(i + gIdx * 317, 29.7);

      if (spec.elliptical) {
        const r = Math.pow(u1, 1.35) * 0.92;
        const theta = u2 * Math.PI * 2;
        const phi = (u3 - 0.5) * Math.PI * 0.55;
        particles.push({
          lx: Math.cos(theta) * Math.cos(phi) * r,
          ly: Math.sin(phi) * r * 0.55,
          lz: Math.sin(theta) * Math.cos(phi) * r * 0.75,
          size: 0.7 + (1 - r) * 0.9,
          alpha: 0.35 + (1 - r) * 0.55,
          color: i % 3 === 0 ? spec.coreColor : GALAXY_COLORS[2 + (i % 2)],
        });
      } else {
        const armIndex = i % spec.arms;
        const r = 0.06 + Math.pow(u1, 0.85) * 0.94;
        const armAngle = (armIndex * Math.PI * 2) / spec.arms;
        const twist = r * 4.4; // logarithmic-style spiral wind
        const spread = (u2 - 0.5) * (0.28 + r * 0.36);
        const angle = armAngle + twist + spread;
        const thickness = (u3 - 0.5) * (0.09 * (1.2 - r * 0.7));

        let color: RGB;
        if (r < 0.24) {
          color = spec.coreColor;
        } else if (u4 < 0.42) {
          color = GALAXY_COLORS[0]; // cyan
        } else if (u4 < 0.78) {
          color = GALAXY_COLORS[1]; // violet
        } else {
          color = GALAXY_COLORS[2]; // amber
        }

        particles.push({
          lx: Math.cos(angle) * r,
          ly: thickness,
          lz: Math.sin(angle) * r,
          size: r < 0.22 ? 1.15 : 0.65 + u3 * 0.95,
          alpha: (0.28 + (1 - r) * 0.6) * (0.7 + u2 * 0.3),
          color,
        });
      }
    }

    return {
      xFrac: spec.xFrac,
      yFrac: spec.yFrac,
      zBase: spec.zBase,
      scale: spec.scale,
      pitch: spec.pitch,
      yaw: spec.yaw,
      spinSpeed: spec.spinSpeed,
      spinOffset: spec.spinOffset,
      coreColor: spec.coreColor,
      haloColor: spec.haloColor,
      particles,
    };
  });
}

/**
 * Draws curved atmospheric limb glow at the bottom edge during Mesosphere -> Exosphere ascent.
 */
export function drawPlanetaryLimbGlow(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  intensity: number,
  dark: boolean
) {
  if (intensity <= 0.01) return;

  const arcRadius = Math.max(width * 1.45, 900);
  const centerY = height + arcRadius - height * 0.11;
  const cx = width * 0.5;

  const limbGrad = ctx.createRadialGradient(
    cx,
    centerY,
    arcRadius - 32,
    cx,
    centerY,
    arcRadius + 85
  );

  if (dark) {
    limbGrad.addColorStop(0, `rgba(56, 189, 248, 0)`);
    limbGrad.addColorStop(0.32, `rgba(56, 189, 248, ${0.22 * intensity})`);
    limbGrad.addColorStop(0.55, `rgba(99, 102, 241, ${0.14 * intensity})`);
    limbGrad.addColorStop(1, 'rgba(99, 102, 241, 0)');
  } else {
    limbGrad.addColorStop(0, 'rgba(99, 102, 241, 0)');
    limbGrad.addColorStop(0.45, `rgba(99, 102, 241, ${0.12 * intensity})`);
    limbGrad.addColorStop(1, 'rgba(99, 102, 241, 0)');
  }

  ctx.fillStyle = limbGrad;
  ctx.fillRect(0, height * 0.62, width, height * 0.38);
}

/**
 * Draws flowing green/violet Aurora Borealis ribbons in the Thermosphere (54%–72%).
 */
export function drawAuroraRibbons(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  intensity: number,
  tSec: number,
  dark: boolean
) {
  if (intensity <= 0.01) return;

  const bands = [
    {
      yBase: height * 0.34,
      amp: 26,
      freq: 0.0042,
      speed: 0.35,
      thickness: height * 0.22,
      cTop: dark ? 'rgba(52, 211, 153, 0)' : 'rgba(16, 185, 129, 0)',
      cMid: dark
        ? `rgba(52, 211, 153, ${0.16 * intensity})`
        : `rgba(16, 185, 129, ${0.09 * intensity})`,
      cLow: dark
        ? `rgba(167, 139, 250, ${0.11 * intensity})`
        : `rgba(124, 58, 237, ${0.07 * intensity})`,
    },
    {
      yBase: height * 0.44,
      amp: 22,
      freq: 0.0056,
      speed: -0.28,
      thickness: height * 0.18,
      cTop: dark ? 'rgba(45, 212, 191, 0)' : 'rgba(20, 184, 166, 0)',
      cMid: dark
        ? `rgba(167, 139, 250, ${0.14 * intensity})`
        : `rgba(139, 92, 246, ${0.08 * intensity})`,
      cLow: dark
        ? `rgba(45, 212, 191, ${0.09 * intensity})`
        : `rgba(20, 184, 166, ${0.05 * intensity})`,
    },
  ];

  const step = Math.max(24, Math.round(width / 28));
  for (const b of bands) {
    const grad = ctx.createLinearGradient(0, b.yBase - b.thickness * 0.6, 0, b.yBase + b.thickness);
    grad.addColorStop(0, b.cTop);
    grad.addColorStop(0.42, b.cMid);
    grad.addColorStop(0.78, b.cLow);
    grad.addColorStop(1, b.cTop);

    ctx.beginPath();
    ctx.moveTo(0, b.yBase + b.thickness);
    for (let x = 0; x <= width + step; x += step) {
      const wave =
        Math.sin(x * b.freq + tSec * b.speed) * b.amp +
        Math.cos(x * b.freq * 1.7 - tSec * b.speed * 0.7) * (b.amp * 0.45);
      ctx.lineTo(x, b.yBase + wave);
    }
    ctx.lineTo(width, b.yBase + b.thickness);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
  }
}

/**
 * Draws the deep-space multi-layered starfield revealed in Exosphere -> Deep Space.
 */
export function drawDeepSpaceStarfield(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  stars: DeepStar[],
  alpha: number,
  scrollProgress: number,
  tSec: number,
  interactive: boolean,
  dark: boolean
) {
  if (alpha <= 0.01) return;

  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    const parallaxY = ((s.yFrac - scrollProgress * 0.22 * s.depth) % 1 + 1) % 1;
    const x = s.xFrac * width;
    const y = parallaxY * height;
    const twinkle = interactive ? 0.75 + 0.25 * Math.sin(tSec * s.speed + s.phase) : 1;
    const a = s.baseAlpha * twinkle * alpha;

    ctx.fillStyle = dark
      ? `rgba(${s.tint[0]}, ${s.tint[1]}, ${s.tint[2]}, ${a})`
      : `rgba(79, 70, 229, ${a * 0.55})`;
    ctx.beginPath();
    ctx.arc(x, y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * Renders 5 tilted 3D spiral & elliptical galaxies using lightweight 3D perspective projection
 * (`x' = x / (z + d)`, `y' = y / (z + d)`) on the existing 2D canvas.
 */
export function drawGalaxies3D(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  galaxies: Galaxy3D[],
  alpha: number,
  scrollProgress: number,
  tSec: number,
  offX: number,
  offY: number,
  isMobile: boolean,
  dark: boolean
) {
  if (alpha <= 0.01) return;

  const zoomFactor = 1 + Math.max(0, scrollProgress - 0.7) * 0.85; // subtle scroll-linked zoom
  const camD = 2.0;
  const sizeMult = isMobile ? 0.68 : 1;

  for (let g = 0; g < galaxies.length; g++) {
    const gal = galaxies[g];
    const driftY = (scrollProgress - 0.85) * -height * (0.09 + g * 0.025);
    const gx = gal.xFrac * width + offX * (0.55 + g * 0.12);
    const gy = gal.yFrac * height + driftY + offY * (0.55 + g * 0.12);

    const cosPitch = Math.cos(gal.pitch);
    const sinPitch = Math.sin(gal.pitch);
    const cosYaw = Math.cos(gal.yaw);
    const sinYaw = Math.sin(gal.yaw);

    const spin = tSec * gal.spinSpeed + gal.spinOffset;
    const cosSpin = Math.cos(spin);
    const sinSpin = Math.sin(spin);

    const projectedScale = (gal.scale * sizeMult * zoomFactor) / (gal.zBase + camD * 0.25);

    // Galactic dust halo & glowing golden-white core
    const coreR = projectedScale * 0.34;
    const dustR = projectedScale * 1.15;

    const dustGrad = ctx.createRadialGradient(gx, gy, coreR * 0.1, gx, gy, dustR);
    if (dark) {
      dustGrad.addColorStop(
        0,
        `rgba(${gal.coreColor[0]}, ${gal.coreColor[1]}, ${gal.coreColor[2]}, ${0.52 * alpha})`
      );
      dustGrad.addColorStop(
        0.24,
        `rgba(${gal.haloColor[0]}, ${gal.haloColor[1]}, ${gal.haloColor[2]}, ${0.22 * alpha})`
      );
      dustGrad.addColorStop(
        0.65,
        `rgba(${gal.haloColor[0]}, ${gal.haloColor[1]}, ${gal.haloColor[2]}, ${0.06 * alpha})`
      );
      dustGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else {
      dustGrad.addColorStop(0, `rgba(99, 102, 241, ${0.18 * alpha})`);
      dustGrad.addColorStop(0.5, `rgba(124, 58, 237, ${0.07 * alpha})`);
      dustGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    }
    ctx.fillStyle = dustGrad;
    ctx.beginPath();
    ctx.arc(gx, gy, dustR, 0, Math.PI * 2);
    ctx.fill();

    // 3D particle projection loop (zero per-particle gradient allocations)
    const pts = gal.particles;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];

      // 1. Spin around galaxy Y axis
      const sx = p.lx * cosSpin - p.lz * sinSpin;
      const sy = p.ly;
      const sz = p.lx * sinSpin + p.lz * cosSpin;

      // 2. Pitch around X axis
      const px = sx;
      const py = sy * cosPitch - sz * sinPitch;
      const pz = sy * sinPitch + sz * cosPitch;

      // 3. Yaw around Z axis
      const rx = px * cosYaw - py * sinYaw;
      const ry = px * sinYaw + py * cosYaw;
      const rz = pz;

      // 4. Perspective divide: x' = x / (z + d)
      const denom = Math.max(0.55, rz + gal.zBase + camD);
      const proj = (gal.scale * sizeMult * zoomFactor * 1.45) / denom;
      const screenX = gx + rx * proj;
      const screenY = gy + ry * proj;

      if (screenX < -10 || screenX > width + 10 || screenY < -10 || screenY > height + 10) {
        continue;
      }

      const depthBoost = Math.max(0.45, Math.min(1.35, (gal.zBase + camD) / denom));
      const pAlpha = Math.min(0.95, p.alpha * alpha * depthBoost);
      const pSize = p.size * depthBoost;

      ctx.fillStyle = dark
        ? `rgba(${p.color[0]}, ${p.color[1]}, ${p.color[2]}, ${pAlpha})`
        : `rgba(79, 70, 229, ${pAlpha * 0.48})`;

      if (pSize > 1.35) {
        ctx.beginPath();
        ctx.arc(screenX, screenY, pSize * 0.72, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(screenX - pSize * 0.5, screenY - pSize * 0.5, pSize, pSize);
      }
    }
  }
}

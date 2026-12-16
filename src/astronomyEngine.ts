import { azAltToVector, localSiderealDeg, skyVector, type Vec3 } from './sky';
import { computeSolarPosition } from './solar';

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

export interface MoonSnapshot {
  azimuthDeg: number;
  altitudeDeg: number;
  phaseAngleDeg: number; // 0=New, 90=First Quarter, 180=Full, 270=Last Quarter
  phaseFraction: number; // 0..1 illuminated fraction
  phaseName: string;
  isAboveHorizon: boolean;
  nextRiseLabel: string | null;
}

export interface CelestialSnapshot {
  sun: {
    azimuthDeg: number;
    elevationDeg: number;
  };
  moon: MoonSnapshot;
}

export function toJulianDate(date: Date): number {
  return date.getTime() / 86400000 + 2440587.5;
}

export function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

export function describeMoonPhase(phaseAngleDeg: number): string {
  const p = normalizeDeg(phaseAngleDeg);
  if (p < 22.5 || p >= 337.5) return 'New Moon';
  if (p < 67.5) return 'Waxing Crescent';
  if (p < 112.5) return 'First Quarter';
  if (p < 157.5) return 'Waxing Gibbous';
  if (p < 202.5) return 'Full Moon';
  if (p < 247.5) return 'Waning Gibbous';
  if (p < 292.5) return 'Last Quarter';
  return 'Waning Crescent';
}

/**
 * Converts Equatorial J2000 / of-date coordinates (RA°, Dec°) to Horizontal (Azimuth°, Altitude°).
 */
export function equatorialToHorizontal(
  raDeg: number,
  decDeg: number,
  latDeg: number,
  lstDeg: number
): { azimuthDeg: number; altitudeDeg: number } {
  const ha = (lstDeg - raDeg) * DEG;
  const dec = decDeg * DEG;
  const lat = latDeg * DEG;

  const sinAlt = Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(ha);
  const alt = Math.asin(Math.max(-1, Math.min(1, sinAlt)));

  const y = -Math.sin(ha) * Math.cos(dec);
  const x = Math.cos(lat) * Math.sin(dec) - Math.sin(lat) * Math.cos(dec) * Math.cos(ha);
  const az = normalizeDeg(Math.atan2(y, x) * RAD);

  return {
    azimuthDeg: az,
    altitudeDeg: alt * RAD,
  };
}

/**
 * Self-contained geocentric lunar RA/Dec, phase angle, and horizontal Alt/Az calculation
 * based on Meeus / Schlyter low-precision orbital elements (accurate to ~1°).
 */
function computeMoonState(date: Date, latDeg: number, lonDeg: number) {
  const d = toJulianDate(date) - 2451543.5; // Days since 1999 Dec 31.0 UT
  const lstDeg = localSiderealDeg(date, lonDeg);

  // Orbital elements of the Moon
  const N = normalizeDeg(125.1228 - 0.0529538083 * d) * DEG; // Long of ascending node
  const i = 5.1454 * DEG; // Inclination
  const w = normalizeDeg(318.0634 + 0.1643573223 * d) * DEG; // Argument of perigee
  const a = 60.2666; // Mean distance (Earth radii)
  const e = 0.0549; // Eccentricity
  const M = normalizeDeg(115.3654 + 13.0649929509 * d) * DEG; // Mean anomaly

  // Eccentric anomaly (2 Newton-Raphson iterations)
  let E = M + e * Math.sin(M) * (1 + e * Math.cos(M));
  E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));

  // Rectangular coordinates in orbital plane
  const xv = a * (Math.cos(E) - e);
  const yv = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const v = Math.atan2(yv, xv);
  const r = Math.hypot(xv, yv);

  // Ecliptic geocentric coordinates
  const xh = r * (Math.cos(N) * Math.cos(v + w) - Math.sin(N) * Math.sin(v + w) * Math.cos(i));
  const yh = r * (Math.sin(N) * Math.cos(v + w) + Math.cos(N) * Math.sin(v + w) * Math.cos(i));
  const zh = r * Math.sin(v + w) * Math.sin(i);

  let lonEcl = normalizeDeg(Math.atan2(yh, xh) * RAD);
  let latEcl = Math.atan2(zh, Math.hypot(xh, yh)) * RAD;

  // Solar mean longitude & anomaly for perturbations & phase elongation
  const ws = normalizeDeg(282.9404 + 4.70935e-5 * d);
  const Ms = normalizeDeg(356.047 + 0.9856002585 * d);
  const Ls = normalizeDeg(ws + Ms);
  const sunLon = normalizeDeg(
    Ls + 1.915 * Math.sin(Ms * DEG) + 0.02 * Math.sin(2 * Ms * DEG)
  );

  // Major lunar perturbations (evection, variation, annual equation)
  const Lm = normalizeDeg(N * RAD + w * RAD + M * RAD);
  const D = normalizeDeg(Lm - Ls);
  const F = normalizeDeg(Lm - N * RAD);

  lonEcl +=
    -1.274 * Math.sin((M * RAD - 2 * D) * DEG) +
    0.658 * Math.sin(2 * D * DEG) -
    0.186 * Math.sin(Ms * DEG) -
    0.059 * Math.sin((2 * M * RAD - 2 * D) * DEG) -
    0.057 * Math.sin((M * RAD - 2 * D + Ms) * DEG) +
    0.053 * Math.sin((M * RAD + 2 * D) * DEG);
  latEcl +=
    -0.173 * Math.sin((F - 2 * D) * DEG) -
    0.055 * Math.sin((M * RAD - F - 2 * D) * DEG) -
    0.046 * Math.sin((M * RAD + F - 2 * D) * DEG);

  // Convert ecliptic -> equatorial RA/Dec
  const obl = (23.4393 - 3.563e-7 * d) * DEG;
  const lRad = normalizeDeg(lonEcl) * DEG;
  const bRad = latEcl * DEG;

  const xe = Math.cos(bRad) * Math.cos(lRad);
  const ye = Math.cos(bRad) * Math.sin(lRad);
  const ze = Math.sin(bRad);

  const xeq = xe;
  const yeq = ye * Math.cos(obl) - ze * Math.sin(obl);
  const zeq = ye * Math.sin(obl) + ze * Math.cos(obl);

  const raDeg = normalizeDeg(Math.atan2(yeq, xeq) * RAD);
  const decDeg = Math.atan2(zeq, Math.hypot(xeq, yeq)) * RAD;

  const hor = equatorialToHorizontal(raDeg, decDeg, latDeg, lstDeg);
  // Topocentric parallax correction (~0.95° * cos(alt))
  const altDeg = hor.altitudeDeg - 0.95 * Math.cos(hor.altitudeDeg * DEG);

  // Ecliptic phase angle: 0 = New Moon, 90 = First Quarter, 180 = Full, 270 = Last Quarter
  const phaseAngleDeg = normalizeDeg(lonEcl - sunLon);
  const phaseFraction = (1 - Math.cos(phaseAngleDeg * DEG)) / 2;

  return {
    azimuthDeg: hor.azimuthDeg,
    altitudeDeg: altDeg,
    phaseAngleDeg,
    phaseFraction,
    phaseName: describeMoonPhase(phaseAngleDeg),
    isAboveHorizon: altDeg > 0,
  };
}

/**
 * Finds the approximate local time (`HH:MM`) of the next Moonrise over the upcoming 24 hours.
 */
function findNextMoonrise(date: Date, latDeg: number, lonDeg: number): string | null {
  const stepMs = 15 * 60000;
  let prevAlt = computeMoonState(date, latDeg, lonDeg).altitudeDeg;
  for (let i = 1; i <= 96; i++) {
    const sample = new Date(date.getTime() + i * stepMs);
    const alt = computeMoonState(sample, latDeg, lonDeg).altitudeDeg;
    if (prevAlt <= 0 && alt > 0) {
      const hh = String(sample.getHours()).padStart(2, '0');
      const mm = String(sample.getMinutes()).padStart(2, '0');
      return `${hh}:${mm}`;
    }
    prevAlt = alt;
  }
  return null;
}

/**
 * Self-contained Sun + Moon astronomical snapshot (zero network or CDN dependency).
 */
export function computeCelestialSnapshot(
  date: Date,
  latDeg: number,
  lonDeg: number
): CelestialSnapshot {
  const sun = computeSolarPosition(date, latDeg, lonDeg);
  const moonBase = computeMoonState(date, latDeg, lonDeg);
  const nextRiseLabel = moonBase.isAboveHorizon ? null : findNextMoonrise(date, latDeg, lonDeg);

  return {
    sun: {
      azimuthDeg: sun.azimuthDeg,
      elevationDeg: sun.elevationDeg,
    },
    moon: {
      ...moonBase,
      nextRiseLabel,
    },
  };
}

/**
 * Converts J2000 equatorial (RA°, Dec°) to East-North-Up unit vector for horizon sky projection.
 */
export function equatorialToEnuVector(
  raDeg: number,
  decDeg: number,
  latDeg: number,
  lstDeg: number
): Vec3 {
  const hor = equatorialToHorizontal(raDeg, decDeg, latDeg, lstDeg);
  if (Number.isFinite(hor.azimuthDeg) && Number.isFinite(hor.altitudeDeg)) {
    return azAltToVector(hor.azimuthDeg, hor.altitudeDeg);
  }
  return skyVector(raDeg, decDeg, latDeg, lstDeg);
}

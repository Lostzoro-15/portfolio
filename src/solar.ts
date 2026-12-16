export type SkyPhase = 'Day' | 'Twilight' | 'Night';

export interface SolarPosition {
  /** Solar elevation above the horizon in degrees (-90 to +90). */
  elevationDeg: number;
  /** Solar azimuth clockwise from true North in degrees (0 to 360). */
  azimuthDeg: number;
  /** Solar hour angle in degrees (-180 to +180; negative = morning, positive = afternoon). */
  hourAngleDeg: number;
  /** Solar declination in degrees (-23.44 to +23.44). */
  declinationDeg: number;
  /** Qualitative phase derived from elevation and hour angle. */
  phase: SkyPhase;
}

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

/**
 * Computes approximate solar elevation and azimuth for a given UTC Date
 * and observer coordinates (latitude, longitude in decimal degrees)
 * using the NOAA / Meeus low-precision solar coordinates equations.
 */
export function computeSolarPosition(
  date: Date,
  latDeg: number,
  lonDeg: number
): SolarPosition {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const t = (jd - 2451545.0) / 36525;

  // Geometric mean longitude and anomaly of the Sun (degrees)
  const l0 = normalizeDeg(280.46646 + t * (36000.76983 + 0.0003032 * t));
  const mDeg = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const mRad = mDeg * DEG2RAD;

  // Eccentricity of Earth's orbit
  const eccent = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);

  // Sun's equation of center
  const eqCenter =
    Math.sin(mRad) * (1.914602 - t * (0.004817 + 0.000014 * t)) +
    Math.sin(2 * mRad) * (0.019993 - 0.000101 * t) +
    Math.sin(3 * mRad) * 0.000289;

  const trueLong = l0 + eqCenter;
  const omega = (125.04 - 1934.136 * t) * DEG2RAD;
  const appLongRad = (trueLong - 0.00569 - 0.00478 * Math.sin(omega)) * DEG2RAD;

  // Obliquity of the ecliptic
  const meanObliq =
    23 +
    (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60;
  const obliqCorrRad = (meanObliq + 0.00256 * Math.cos(omega)) * DEG2RAD;

  // Solar declination
  const sinDecl = Math.sin(obliqCorrRad) * Math.sin(appLongRad);
  const declRad = Math.asin(Math.max(-1, Math.min(1, sinDecl)));
  const declinationDeg = declRad * RAD2DEG;

  // Equation of time (minutes)
  const y = Math.tan(obliqCorrRad / 2) ** 2;
  const l0Rad = l0 * DEG2RAD;
  const eqTimeMin =
    4 *
    RAD2DEG *
    (y * Math.sin(2 * l0Rad) -
      2 * eccent * Math.sin(mRad) +
      4 * eccent * y * Math.sin(mRad) * Math.cos(2 * l0Rad) -
      0.5 * y * y * Math.sin(4 * l0Rad) -
      1.25 * eccent * eccent * Math.sin(2 * mRad));

  // True solar time computed from UTC + longitude (timezone-independent)
  const utcMinutes =
    date.getUTCHours() * 60 +
    date.getUTCMinutes() +
    date.getUTCSeconds() / 60;
  const trueSolarTimeMin =
    (((utcMinutes + eqTimeMin + 4 * lonDeg) % 1440) + 1440) % 1440;

  let hourAngleDeg = trueSolarTimeMin / 4 - 180;
  if (hourAngleDeg < -180) hourAngleDeg += 360;
  if (hourAngleDeg > 180) hourAngleDeg -= 360;

  const haRad = hourAngleDeg * DEG2RAD;
  const latRad = Math.max(-89.9, Math.min(89.9, latDeg)) * DEG2RAD;

  const sinLat = Math.sin(latRad);
  const cosLat = Math.cos(latRad);
  const cosDecl = Math.cos(declRad);
  const cosHa = Math.cos(haRad);
  const sinHa = Math.sin(haRad);

  const sinElev = sinLat * sinDecl + cosLat * cosDecl * cosHa;
  const rawElevDeg = Math.asin(Math.max(-1, Math.min(1, sinElev))) * RAD2DEG;

  // Subtle atmospheric refraction correction near the horizon
  let refractionDeg = 0;
  if (rawElevDeg > -0.85 && rawElevDeg < 85) {
    const tanVal = Math.tan((rawElevDeg + 10.3 / (rawElevDeg + 5.11)) * DEG2RAD);
    if (Math.abs(tanVal) > 1e-4) {
      refractionDeg = 1.02 / (60 * tanVal);
    }
  }
  const elevationDeg = rawElevDeg + refractionDeg;

  // Azimuth clockwise from North [0, 360)
  const azRad = Math.atan2(
    -cosDecl * sinHa,
    sinDecl * cosLat - cosDecl * cosHa * sinLat
  );
  const azimuthDeg = normalizeDeg(azRad * RAD2DEG);

  const phase = getSkyPhase(elevationDeg, hourAngleDeg);

  return {
    elevationDeg,
    azimuthDeg,
    hourAngleDeg,
    declinationDeg,
    phase,
  };
}

export function getSkyPhase(elevationDeg: number, _hourAngleDeg = 0): SkyPhase {
  if (elevationDeg > 6) return 'Day';
  if (elevationDeg >= -6) return 'Twilight';
  return 'Night';
}

export function formatCompassDirection(azimuthDeg: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round(normalizeDeg(azimuthDeg) / 45) % 8;
  return dirs[idx];
}

/**
 * Projects a celestial (azimuthDeg, elevationDeg) coordinate onto a panoramic
 * horizon scene facing South in the Northern Hemisphere (or North in the Southern Hemisphere),
 * so East is always on the left and West is always on the right.
 */
export function projectToHorizonCanvas(
  azimuthDeg: number,
  elevationDeg: number,
  latDeg: number,
  width: number,
  height: number
): { x: number; y: number; horizonY: number; signedAzOffset: number } {
  const horizonY = height * 0.74;
  const skyTopY = height * 0.1;

  // Center azimuth: South (180) in Northern Hemisphere, North (0) in Southern Hemisphere
  let signedOffset = 0;
  if (latDeg >= 0) {
    signedOffset = ((azimuthDeg - 180 + 540) % 360) - 180; // -90 East (left), 0 South, +90 West (right)
  } else {
    signedOffset = ((0 - azimuthDeg + 540) % 360) - 180; // -90 East (left), 0 North, +90 West (right)
  }

  // Clamp/compress across +/-125° horizon span inside padding
  const maxSpan = 120;
  const normX = Math.max(-1.08, Math.min(1.08, signedOffset / maxSpan));
  const x = width * 0.5 + normX * (width * 0.42);

  // Map elevation: 0° -> horizonY, 90° -> skyTopY
  const normY = elevationDeg / 90;
  const y = horizonY - normY * (horizonY - skyTopY);

  return { x, y, horizonY, signedAzOffset: signedOffset };
}

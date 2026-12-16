export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

/**
 * Computes Local Sidereal Time in degrees [0, 360) for a given UTC Date
 * and observer east longitude in degrees.
 */
export function localSiderealDeg(date: Date, lonDeg: number): number {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const d = jd - 2451545.0;
  const gmst = 280.46061837 + 360.98564736629 * d;
  return (((gmst + lonDeg) % 360) + 360) % 360;
}

/**
 * Converts equatorial coordinates (RA, Dec in degrees) to a unit vector
 * in local horizontal East-North-Up (x=East, y=North, z=Up) coordinates.
 */
export function skyVector(
  raDeg: number,
  decDeg: number,
  latDeg: number,
  lstDeg: number
): Vec3 {
  const ha = (lstDeg - raDeg) * DEG2RAD;
  const dec = decDeg * DEG2RAD;
  const lat = latDeg * DEG2RAD;

  const sinDec = Math.sin(dec);
  const cosDec = Math.cos(dec);
  const sinLat = Math.sin(lat);
  const cosLat = Math.cos(lat);
  const sinHa = Math.sin(ha);
  const cosHa = Math.cos(ha);

  return {
    x: -cosDec * sinHa,
    y: sinDec * cosLat - cosDec * cosHa * sinLat,
    z: sinDec * sinLat + cosDec * cosHa * cosLat,
  };
}

/**
 * Converts horizontal coordinates (azimuth clockwise from North, elevation above horizon)
 * in degrees into a unit vector in local horizontal East-North-Up (x=East, y=North, z=Up).
 */
export function azAltToVector(azimuthDeg: number, elevationDeg: number): Vec3 {
  const az = azimuthDeg * DEG2RAD;
  const alt = elevationDeg * DEG2RAD;
  const cosAlt = Math.cos(alt);
  return {
    x: cosAlt * Math.sin(az),
    y: cosAlt * Math.cos(az),
    z: Math.sin(alt),
  };
}

/**
 * Returns the altitude above the horizon in degrees [-90, 90].
 */
export function altitudeDeg(v: Vec3): number {
  return Math.asin(Math.max(-1, Math.min(1, v.z))) * RAD2DEG;
}

export interface SkyProjector {
  project: (v: Vec3) => { x: number; y: number } | null;
  projectDirection: (v: Vec3) => { dx: number; dy: number; vz: number };
}

/**
 * Creates a stereographic sky projector centered on (viewAzimuthDeg, viewAltitudeDeg).
 * Azimuth is measured clockwise from North (0=N, 90=E, 180=S, 270=W).
 */
export function makeProjector(
  viewAzimuthDeg: number,
  viewAltitudeDeg: number,
  scale: number,
  cx: number,
  cy: number
): SkyProjector {
  const az = viewAzimuthDeg * DEG2RAD;
  const alt = viewAltitudeDeg * DEG2RAD;

  const cosAlt = Math.cos(alt);
  const sinAlt = Math.sin(alt);
  const cosAz = Math.cos(az);
  const sinAz = Math.sin(az);

  // Forward unit vector in ENU
  const fx = cosAlt * sinAz;
  const fy = cosAlt * cosAz;
  const fz = sinAlt;

  // Screen right = normalize(forward x Up) = (cosAz, -sinAz, 0)
  const rx = cosAz;
  const ry = -sinAz;
  const rz = 0;

  // Screen up = right x forward
  const ux = ry * fz - rz * fy;
  const uy = rz * fx - rx * fz;
  const uz = rx * fy - ry * fx;

  return {
    project(v: Vec3) {
      const vz = v.x * fx + v.y * fy + v.z * fz;
      if (vz <= 0.05) return null;

      const vx = v.x * rx + v.y * ry + v.z * rz;
      const vy = v.x * ux + v.y * uy + v.z * uz;

      const k = 1.35 / (1 + vz);
      return {
        x: cx + vx * k * scale,
        y: cy - vy * k * scale,
      };
    },
    projectDirection(v: Vec3) {
      const vz = v.x * fx + v.y * fy + v.z * fz;
      const vx = v.x * rx + v.y * ry + v.z * rz;
      const vy = v.x * ux + v.y * uy + v.z * uz;
      const len = Math.hypot(vx, vy) || 1;
      return {
        dx: vx / len,
        dy: -vy / len,
        vz,
      };
    },
  };
}

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { computeCelestialSnapshot, type CelestialSnapshot } from '../astronomyEngine';
import { computeSolarPosition, getSkyPhase, type SolarPosition } from '../solar';
import {
  classifyWeather,
  fallbackClearWeather,
  fetchLiveWeather,
  readCachedWeather,
  type LiveWeather,
} from '../weather';

export type LocationSource = 'detecting' | 'ip' | 'gps';
export type LocationStatus = 'detecting' | 'requesting' | 'granted' | 'denied' | 'ip';

export interface ObserverCoords {
  lat: number;
  lon: number;
}

interface ResolvedLocation {
  lat: number;
  lon: number;
  name: string;
}

interface SkyContextValue {
  coords: ObserverCoords | null;
  locationName: string;
  locationSource: LocationSource;
  locationStatus: LocationStatus;
  locationFeedback: string;
  now: Date;
  solar: SolarPosition;
  celestial: CelestialSnapshot;
  weather: LiveWeather;
  requestLocation: () => void;
}

const SkyContext = createContext<SkyContextValue | null>(null);

function isValidLat(lat: unknown): lat is number {
  return typeof lat === 'number' && Number.isFinite(lat) && lat >= -90 && lat <= 90;
}

function isValidLon(lon: unknown): lon is number {
  return typeof lon === 'number' && Number.isFinite(lon) && lon >= -180 && lon <= 180;
}

function cleanText(val: unknown): string {
  return typeof val === 'string' ? val.trim() : '';
}

function formatLocalityName(
  city?: unknown,
  locality?: unknown,
  region?: unknown,
  country?: unknown
): string {
  const primary = cleanText(city) || cleanText(locality);
  const secondary = cleanText(region) || cleanText(country);
  if (primary && secondary && primary.toLowerCase() !== secondary.toLowerCase()) {
    return `${primary}, ${secondary}`;
  }
  return primary || secondary || '';
}

async function fetchWithTimeout(url: string, timeoutMs = 5500, parentSignal?: AbortSignal) {
  const controller = new AbortController();
  const onParentAbort = () => controller.abort();
  if (parentSignal) {
    if (parentSignal.aborted) {
      controller.abort();
    } else {
      parentSignal.addEventListener('abort', onParentAbort, { once: true });
    }
  }
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
    parentSignal?.removeEventListener('abort', onParentAbort);
  }
}

async function fetchIpLocation(signal?: AbortSignal): Promise<ResolvedLocation | null> {
  // Primary: ipapi.co instant IP geolocation
  try {
    const res = await fetchWithTimeout('https://ipapi.co/json/', 5000, signal);
    if (res.ok) {
      const data = (await res.json()) as {
        latitude?: unknown;
        longitude?: unknown;
        city?: unknown;
        region?: unknown;
        country_name?: unknown;
      };
      if (isValidLat(data.latitude) && isValidLon(data.longitude)) {
        return {
          lat: data.latitude,
          lon: data.longitude,
          name: formatLocalityName(data.city, '', data.region, data.country_name),
        };
      }
    }
  } catch {
    if (signal?.aborted) return null;
  }

  // Backup fallback: BigDataCloud client IP + locality lookup
  try {
    const res = await fetchWithTimeout(
      'https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=en',
      5500,
      signal
    );
    if (res.ok) {
      const data = (await res.json()) as {
        latitude?: unknown;
        longitude?: unknown;
        city?: unknown;
        locality?: unknown;
        principalSubdivision?: unknown;
        countryName?: unknown;
      };
      if (isValidLat(data.latitude) && isValidLon(data.longitude)) {
        return {
          lat: data.latitude,
          lon: data.longitude,
          name: formatLocalityName(
            data.city,
            data.locality,
            data.principalSubdivision,
            data.countryName
          ),
        };
      }
    }
  } catch {
    // Ignore network/abort failure
  }

  return null;
}

async function reverseGeocodeCoords(
  lat: number,
  lon: number,
  signal?: AbortSignal
): Promise<string> {
  try {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
      lat.toFixed(5)
    )}&longitude=${encodeURIComponent(lon.toFixed(5))}&localityLanguage=en`;
    const res = await fetchWithTimeout(url, 5500, signal);
    if (!res.ok) return '';
    const data = (await res.json()) as {
      city?: unknown;
      locality?: unknown;
      principalSubdivision?: unknown;
      countryName?: unknown;
    };
    return formatLocalityName(
      data.city,
      data.locality,
      data.principalSubdivision,
      data.countryName
    );
  } catch {
    return '';
  }
}

export function SkyProvider({ children }: { children: ReactNode }) {
  const [coords, setCoords] = useState<ObserverCoords | null>(null);
  const [locationName, setLocationName] = useState<string>('Detecting location...');
  const [locationSource, setLocationSource] = useState<LocationSource>('detecting');
  const [locationStatus, setLocationStatus] = useState<LocationStatus>('detecting');
  const [now, setNow] = useState<Date>(() => new Date());
  const [rawWeather, setRawWeather] = useState<LiveWeather>(() => {
    const roughIsDay = new Date().getHours() >= 6 && new Date().getHours() < 18;
    return fallbackClearWeather(roughIsDay);
  });

  const locationSourceRef = useRef<LocationSource>('detecting');
  const gpsSeqRef = useRef<number>(0);

  const applyGpsCoordinates = useCallback(
    (lat: number, lon: number, signal?: AbortSignal) => {
      const seq = ++gpsSeqRef.current;
      locationSourceRef.current = 'gps';
      setLocationSource('gps');
      setLocationStatus('granted');
      setCoords({ lat, lon });

      reverseGeocodeCoords(lat, lon, signal).then((resolvedName) => {
        if (seq !== gpsSeqRef.current || signal?.aborted) return;
        if (resolvedName) {
          setLocationName(resolvedName);
        }
      });
    },
    []
  );

  // Automatic 3-tier location detection on mount:
  // Tier 1: Instant IP geolocation (`ipapi.co` -> `bigdatacloud`)
  // Tier 2: Automatic high-accuracy GPS upgrade (`navigator.geolocation`)
  useEffect(() => {
    let active = true;
    const abortController = new AbortController();

    // Tier 1: Immediate IP Geolocation
    fetchIpLocation(abortController.signal).then((ipLoc) => {
      if (!active || !ipLoc) return;
      // Never let slower IP lookup overwrite a faster GPS fix
      if (locationSourceRef.current === 'gps') return;

      locationSourceRef.current = 'ip';
      setLocationSource('ip');
      setCoords({ lat: ipLoc.lat, lon: ipLoc.lon });
      if (ipLoc.name) {
        setLocationName(ipLoc.name);
      }
      setLocationStatus((prev) => (prev === 'denied' ? 'denied' : 'ip'));
    });

    // Tier 2: Automatic Precision GPS Upgrade
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (!active) return;
          applyGpsCoordinates(pos.coords.latitude, pos.coords.longitude, abortController.signal);
        },
        (err) => {
          if (!active || locationSourceRef.current === 'gps') return;
          if (err.code === err.PERMISSION_DENIED) {
            setLocationStatus('denied');
          } else if (locationSourceRef.current === 'ip') {
            setLocationStatus('ip');
          }
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
      );
    }

    return () => {
      active = false;
      abortController.abort();
    };
  }, [applyGpsCoordinates]);

  // Tier 3: Manual "Use GPS" / "Refresh Location" trigger inside telemetry widget
  const requestLocation = useCallback(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationStatus('denied');
      return;
    }

    setLocationStatus('requesting');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        applyGpsCoordinates(pos.coords.latitude, pos.coords.longitude);
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setLocationStatus('denied');
          if (locationSourceRef.current === 'gps') {
            locationSourceRef.current = 'ip';
            setLocationSource('ip');
          }
        } else {
          setLocationStatus(locationSourceRef.current === 'gps' ? 'granted' : 'ip');
        }

        // If no IP coordinates were cached earlier (e.g. transient startup network drop), fetch IP now
        if (locationSourceRef.current === 'detecting') {
          fetchIpLocation().then((ipLoc) => {
            if (!ipLoc || locationSourceRef.current === 'gps') return;
            locationSourceRef.current = 'ip';
            setLocationSource('ip');
            setCoords({ lat: ipLoc.lat, lon: ipLoc.lon });
            if (ipLoc.name) setLocationName(ipLoc.name);
          });
        }
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
    );
  }, [applyGpsCoordinates]);

  // Update clock every 60000ms (1 minute) and when tab returns to foreground
  useEffect(() => {
    const tick = () => setNow(new Date());
    const timer = window.setInterval(tick, 60000);
    const onVisibility = () => {
      if (!document.hidden) tick();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const calcLat = coords?.lat ?? 0;
  const calcLon = coords?.lon ?? 0;

  const celestial = useMemo(
    () => computeCelestialSnapshot(now, calcLat, calcLon),
    [now, calcLat, calcLon]
  );

  const solar = useMemo(() => {
    const base = computeSolarPosition(now, calcLat, calcLon);
    return {
      ...base,
      elevationDeg: celestial.sun.elevationDeg,
      azimuthDeg: celestial.sun.azimuthDeg,
      phase: getSkyPhase(celestial.sun.elevationDeg, base.hourAngleDeg),
    };
  }, [now, calcLat, calcLon, celestial.sun.elevationDeg, celestial.sun.azimuthDeg]);

  // Fetch live Open-Meteo weather immediately whenever resolved coordinates change (IP or GPS) and every 10 min
  useEffect(() => {
    if (!coords) return;
    let active = true;

    const cached = readCachedWeather(coords.lat, coords.lon);
    if (cached) {
      setRawWeather(cached);
    }

    const loadWeather = (forceRefresh = false) => {
      const currentSolar = computeSolarPosition(new Date(), coords.lat, coords.lon);
      const isDayNow = currentSolar.elevationDeg > 0;
      fetchLiveWeather(coords.lat, coords.lon, isDayNow, forceRefresh).then((res) => {
        if (active) setRawWeather(res);
      });
    };

    // Always force a fresh Open-Meteo request on GPS upgrade; use session cache if same IP coords
    loadWeather(locationSource === 'gps');
    const timer = window.setInterval(() => loadWeather(true), 10 * 60 * 1000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [coords?.lat, coords?.lon, locationSource]);

  // Keep weather condition & day/night icon aligned with solar elevation and cloudCover
  const weather = useMemo(() => {
    const isDayNow = solar.elevationDeg > 0;
    const cls = classifyWeather(rawWeather.weatherCode, rawWeather.cloudCover, isDayNow);
    return {
      ...rawWeather,
      isDay: isDayNow,
      condition: cls.condition,
      label: cls.label,
      emoji: cls.emoji,
    };
  }, [rawWeather, solar.elevationDeg]);

  const locationFeedback = useMemo(() => {
    if (locationStatus === 'requesting') return 'Locating GPS…';
    if (locationSource === 'gps') return 'GPS Active';
    if (locationStatus === 'denied') {
      return coords ? 'Permission Denied — Using IP Location' : 'Permission Denied';
    }
    if (locationSource === 'ip') return 'IP Location';
    return 'Detecting location...';
  }, [locationStatus, locationSource, coords]);

  const value = useMemo(
    () => ({
      coords,
      locationName,
      locationSource,
      locationStatus,
      locationFeedback,
      now,
      solar,
      celestial,
      weather,
      requestLocation,
    }),
    [
      coords,
      locationName,
      locationSource,
      locationStatus,
      locationFeedback,
      now,
      solar,
      celestial,
      weather,
      requestLocation,
    ]
  );

  return <SkyContext.Provider value={value}>{children}</SkyContext.Provider>;
}

export function useSkyObserver(): SkyContextValue {
  const ctx = useContext(SkyContext);
  if (ctx) return ctx;
  const fallbackNow = new Date();
  const solar = computeSolarPosition(fallbackNow, 0, 0);
  return {
    coords: null,
    locationName: 'Detecting location...',
    locationSource: 'detecting',
    locationStatus: 'detecting',
    locationFeedback: 'Detecting location...',
    now: fallbackNow,
    solar,
    celestial: computeCelestialSnapshot(fallbackNow, 0, 0),
    weather: fallbackClearWeather(solar.elevationDeg > 0),
    requestLocation: () => {},
  };
}

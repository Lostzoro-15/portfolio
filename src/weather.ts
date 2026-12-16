export type WeatherCondition = 'clear' | 'partly_cloudy' | 'overcast' | 'rain' | 'thunderstorm';

export interface LiveWeather {
  weatherCode: number;
  temperatureC: number;
  apparentTemperatureC: number;
  humidityPct: number;
  windSpeedKmh: number;
  precipitationMm: number;
  rainMm: number;
  showersMm: number;
  cloudCover: number; // 0..100
  isDay: boolean;
  condition: WeatherCondition;
  label: string;
  emoji: string;
  isLive: boolean; // true when fresh Open-Meteo response is active, false on offline fallback
  fetchedAt: number;
}

interface CachedWeatherEntry {
  key: string;
  data: LiveWeather;
}

const CACHE_KEY = 'soham_sky_weather_cache_v2';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export function classifyWeather(
  code: number,
  cloudCover: number,
  isDay: boolean
): { condition: WeatherCondition; label: string; emoji: string } {
  if (code >= 95 && code <= 99) {
    return {
      condition: 'thunderstorm',
      label: 'Thunderstorm',
      emoji: '⛈️',
    };
  }

  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || (code >= 71 && code <= 86)) {
    return {
      condition: 'rain',
      label: 'Rain',
      emoji: '🌧️',
    };
  }

  if (code === 3 || code === 45 || code === 48 || cloudCover >= 75) {
    return {
      condition: 'overcast',
      label: 'Overcast',
      emoji: '☁️',
    };
  }

  if (code === 2 || cloudCover >= 30) {
    return {
      condition: 'partly_cloudy',
      label: 'Partly Cloudy',
      emoji: isDay ? '⛅' : '☁️',
    };
  }

  return {
    condition: 'clear',
    label: 'Clear',
    emoji: isDay ? '☀️' : '🌙',
  };
}

export function fallbackClearWeather(isDay: boolean): LiveWeather {
  const cls = classifyWeather(0, 10, isDay);
  return {
    weatherCode: 0,
    temperatureC: isDay ? 22 : 14,
    apparentTemperatureC: isDay ? 21 : 13,
    humidityPct: 50,
    windSpeedKmh: 8,
    precipitationMm: 0,
    rainMm: 0,
    showersMm: 0,
    cloudCover: 10,
    isDay,
    ...cls,
    isLive: false,
    fetchedAt: Date.now(),
  };
}

function makeCoordKey(lat: number, lon: number): string {
  return `${lat.toFixed(3)},${lon.toFixed(3)}`;
}

export function readCachedWeather(lat: number, lon: number): LiveWeather | null {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedWeatherEntry;
    if (!parsed || parsed.key !== makeCoordKey(lat, lon) || !parsed.data) return null;
    if (typeof parsed.data.temperatureC !== 'number') return null;
    if (Date.now() - parsed.data.fetchedAt > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCachedWeather(lat: number, lon: number, data: LiveWeather) {
  try {
    const payload: CachedWeatherEntry = { key: makeCoordKey(lat, lon), data };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota/security errors
  }
}

/**
 * Fetches live weather metrics from Open-Meteo (free, no API key) with 10-minute sessionStorage caching
 * and graceful fallback when offline.
 */
export async function fetchLiveWeather(
  lat: number,
  lon: number,
  fallbackIsDay: boolean,
  forceRefresh = false
): Promise<LiveWeather> {
  if (!forceRefresh) {
    const cached = readCachedWeather(lat, lon);
    if (cached) return cached;
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller ? window.setTimeout(() => controller.abort(), 6000) : 0;

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
      lat.toFixed(4)
    )}&longitude=${encodeURIComponent(
      lon.toFixed(4)
    )}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,weather_code,cloud_cover,wind_speed_10m&timezone=auto`;

    const res = await fetch(url, { signal: controller?.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const json = (await res.json()) as {
      current?: {
        temperature_2m?: number;
        relative_humidity_2m?: number;
        apparent_temperature?: number;
        is_day?: number;
        precipitation?: number;
        rain?: number;
        showers?: number;
        weather_code?: number;
        cloud_cover?: number;
        wind_speed_10m?: number;
      };
    };

    const current = json?.current;
    if (!current || typeof current.weather_code !== 'number') {
      throw new Error('Malformed Open-Meteo payload');
    }

    const isDay =
      typeof current.is_day === 'number' ? current.is_day === 1 : fallbackIsDay;
    const cloudCover =
      typeof current.cloud_cover === 'number'
        ? Math.max(0, Math.min(100, current.cloud_cover))
        : 0;
    const temperatureC =
      typeof current.temperature_2m === 'number' ? current.temperature_2m : isDay ? 22 : 14;
    const apparentTemperatureC =
      typeof current.apparent_temperature === 'number'
        ? current.apparent_temperature
        : temperatureC;
    const humidityPct =
      typeof current.relative_humidity_2m === 'number'
        ? Math.round(current.relative_humidity_2m)
        : 50;
    const windSpeedKmh =
      typeof current.wind_speed_10m === 'number' ? Math.round(current.wind_speed_10m) : 0;
    const precipitationMm =
      typeof current.precipitation === 'number' ? current.precipitation : 0;
    const rainMm = typeof current.rain === 'number' ? current.rain : 0;
    const showersMm = typeof current.showers === 'number' ? current.showers : 0;

    const cls = classifyWeather(current.weather_code, cloudCover, isDay);

    const weather: LiveWeather = {
      weatherCode: current.weather_code,
      temperatureC,
      apparentTemperatureC,
      humidityPct,
      windSpeedKmh,
      precipitationMm,
      rainMm,
      showersMm,
      cloudCover,
      isDay,
      ...cls,
      isLive: true,
      fetchedAt: Date.now(),
    };
    writeCachedWeather(lat, lon, weather);
    return weather;
  } catch {
    return fallbackClearWeather(fallbackIsDay);
  } finally {
    if (timeoutId) window.clearTimeout(timeoutId);
  }
}

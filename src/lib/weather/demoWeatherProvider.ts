import type {
  CurrentWeather,
  DailyForecast,
  HourlyForecastPoint,
  WeatherReport,
} from "@/types";
import type { WeatherProvider, WeatherQuery } from "./types";
import { WeatherProviderError } from "./types";

const CARDINALS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] as const;

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

function toCardinal(deg: number): string {
  const index = Math.round((((deg % 360) + 360) % 360) / 45) % 8;
  return CARDINALS[index];
}

function deterministicSeed(lat: number, lon: number): number {
  const raw = Math.abs(Math.sin(lat * 12.9898 + lon * 78.233) * 43758.5453);
  return raw - Math.floor(raw);
}

function chooseCondition(
  rainMm: number,
  cloudSeed: number
): { icon: CurrentWeather["icon"]; label: string } {
  if (rainMm >= 2.0) return { icon: "rain", label: "Passing showers" };
  if (cloudSeed > 0.68) return { icon: "cloud", label: "Mostly cloudy" };
  if (cloudSeed > 0.35) return { icon: "cloudSun", label: "Partly cloudy" };
  return { icon: "sun", label: "Clear sky" };
}

export class DemoWeatherProvider implements WeatherProvider {
  readonly name = "DemoWeatherProvider" as const;

  async getForecast(query: WeatherQuery): Promise<WeatherReport> {
    if (
      !Number.isFinite(query.latitude) ||
      !Number.isFinite(query.longitude) ||
      query.latitude < -90 ||
      query.latitude > 90 ||
      query.longitude < -180 ||
      query.longitude > 180
    ) {
      throw new WeatherProviderError(
        "Coordinates must be valid latitude (-90 to 90) and longitude (-180 to 180).",
        "INVALID_COORDS"
      );
    }

    const seed = deterministicSeed(query.latitude, query.longitude);
    const latTempBase = 29 - Math.abs(query.latitude) * 0.32;
    const baseTemp = Math.round((latTempBase + (seed - 0.5) * 6) * 10) / 10;
    const humidity = Math.round(45 + seed * 38);
    const windSpeed = Math.round((7 + seed * 14) * 10) / 10;
    const windDeg = Math.round(seed * 359);
    const rainNow = seed > 0.72 ? Math.round((seed - 0.65) * 8 * 10) / 10 : 0;
    const cond = chooseCondition(rainNow, seed);

    // Deterministic anchor date so SSR/client hydration remains consistent
    const anchorUtc = Date.UTC(2026, 10, 26, 12, 0, 0);

    const daily: DailyForecast[] = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(anchorUtc + i * 86_400_000);
      const wave = Math.sin(i * 0.9 + seed * 6.28);
      const maxC = Math.round((baseTemp + 3.5 + wave * 2.5) * 10) / 10;
      const minC = Math.round((baseTemp - 5.5 + wave * 1.8) * 10) / 10;
      const rainProb = Math.min(
        90,
        Math.max(10, Math.round(20 + ((wave + 1) / 2) * 55))
      );
      const dayCond = chooseCondition(rainProb > 55 ? 2.5 : 0, (seed + i * 0.17) % 1);

      return {
        date: date.toISOString().slice(0, 10),
        dayLabel: i === 0 ? "Today" : DAY_NAMES[date.getUTCDay()],
        tempMaxC: maxC,
        tempMinC: minC,
        rainProbabilityPercent: rainProb,
        icon: dayCond.icon,
        condition: dayCond.label,
      };
    });

    const hourly48h: HourlyForecastPoint[] = Array.from({ length: 48 }, (_, h) => {
      const pointDate = new Date(anchorUtc + h * 3_600_000);
      const diurnal = Math.sin(((h - 6) / 24) * Math.PI * 2);
      const tempC = Math.round((baseTemp + diurnal * 4.5) * 10) / 10;
      const rainWave = Math.sin(h * 0.35 + seed * 5);
      const rainfallMm =
        rainWave > 0.68 ? Math.round((rainWave - 0.65) * 7 * 10) / 10 : 0;

      const hourNum = pointDate.getUTCHours().toString().padStart(2, "0");
      const dayTag = h < 24 ? "D1" : "D2";

      return {
        timeLabel: `${dayTag} ${hourNum}:00`,
        isoTime: pointDate.toISOString(),
        temperatureC: tempC,
        rainfallMm,
      };
    });

    return {
      locationName:
        query.locationName ??
        `${query.latitude.toFixed(2)}°, ${query.longitude.toFixed(2)}°`,
      latitude: query.latitude,
      longitude: query.longitude,
      providerName: this.name,
      isDemo: true,
      dataLabel: "Demo data — deterministic regional weather sample",
      current: {
        temperatureC: baseTemp,
        humidityPercent: humidity,
        rainfallMm: rainNow,
        windSpeedKmh: windSpeed,
        windDirectionDeg: windDeg,
        windDirectionCardinal: toCardinal(windDeg),
        condition: cond.label,
        icon: cond.icon,
        observedAt: "Sample snapshot",
      },
      daily,
      hourly48h,
    };
  }
}

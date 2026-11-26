import type {
  CurrentWeather,
  DailyForecast,
  HourlyForecastPoint,
  WeatherReport,
} from "@/types";
import type { WeatherProvider, WeatherQuery } from "./types";
import { WeatherProviderError } from "./types";

interface OpenMeteoResponse {
  current?: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    rain: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    weather_code: number;
  };
  hourly?: {
    time: string[];
    temperature_2m: number[];
    rain: number[];
  };
  daily?: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
  };
}

const CARDINALS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] as const;
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

function toCardinal(deg: number): string {
  const index = Math.round((((deg % 360) + 360) % 360) / 45) % 8;
  return CARDINALS[index];
}

function mapWmoCode(code: number): {
  icon: CurrentWeather["icon"];
  label: string;
} {
  if (code === 0) return { icon: "sun", label: "Clear sky" };
  if (code <= 2) return { icon: "cloudSun", label: "Partly cloudy" };
  if (code === 3 || code === 45 || code === 48) {
    return { icon: "cloud", label: "Overcast" };
  }
  if (code >= 51) return { icon: "rain", label: "Rain / showers" };
  return { icon: "cloudSun", label: "Variable" };
}

export class OpenMeteoProvider implements WeatherProvider {
  readonly name = "OpenMeteoProvider" as const;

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

    const params = new URLSearchParams({
      latitude: query.latitude.toString(),
      longitude: query.longitude.toString(),
      current:
        "temperature_2m,relative_humidity_2m,rain,wind_speed_10m,wind_direction_10m,weather_code",
      hourly: "temperature_2m,rain",
      daily:
        "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
      forecast_days: "7",
      timezone: "auto",
    });

    const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;

    let response: Response;
    try {
      response = await fetch(url, { next: { revalidate: 900 } });
    } catch {
      throw new WeatherProviderError(
        "Unable to reach Open-Meteo weather service. Check network connectivity.",
        "NETWORK_ERROR"
      );
    }

    if (!response.ok) {
      throw new WeatherProviderError(
        `Open-Meteo returned HTTP ${response.status}.`,
        "UPSTREAM_ERROR"
      );
    }

    const payload = (await response.json()) as OpenMeteoResponse;

    if (!payload.current || !payload.daily || !payload.hourly) {
      throw new WeatherProviderError(
        "Open-Meteo response was missing required forecast fields.",
        "UPSTREAM_ERROR"
      );
    }

    const currentCondition = mapWmoCode(payload.current.weather_code);
    const windDeg = payload.current.wind_direction_10m;

    const daily: DailyForecast[] = payload.daily.time
      .slice(0, 7)
      .map((dateStr, index) => {
        const parsed = new Date(`${dateStr}T12:00:00Z`);
        const mapped = mapWmoCode(payload.daily!.weather_code[index] ?? 0);
        return {
          date: dateStr,
          dayLabel: index === 0 ? "Today" : DAY_NAMES[parsed.getUTCDay()],
          tempMaxC: payload.daily!.temperature_2m_max[index] ?? 0,
          tempMinC: payload.daily!.temperature_2m_min[index] ?? 0,
          rainProbabilityPercent:
            payload.daily!.precipitation_probability_max[index] ?? 0,
          icon: mapped.icon,
          condition: mapped.label,
        };
      });

    const hourly48h: HourlyForecastPoint[] = payload.hourly.time
      .slice(0, 48)
      .map((isoTime, index) => {
        const hourLabel = isoTime.slice(11, 16);
        const dayPrefix = index < 24 ? "D1" : "D2";
        return {
          timeLabel: `${dayPrefix} ${hourLabel}`,
          isoTime,
          temperatureC: payload.hourly!.temperature_2m[index] ?? 0,
          rainfallMm: payload.hourly!.rain[index] ?? 0,
        };
      });

    return {
      locationName:
        query.locationName ??
        `${query.latitude.toFixed(2)}°, ${query.longitude.toFixed(2)}°`,
      latitude: query.latitude,
      longitude: query.longitude,
      providerName: this.name,
      isDemo: false,
      dataLabel: "Live forecast via Open-Meteo API",
      current: {
        temperatureC: payload.current.temperature_2m,
        humidityPercent: payload.current.relative_humidity_2m,
        rainfallMm: payload.current.rain,
        windSpeedKmh: payload.current.wind_speed_10m,
        windDirectionDeg: windDeg,
        windDirectionCardinal: toCardinal(windDeg),
        condition: currentCondition.label,
        icon: currentCondition.icon,
        observedAt: payload.current.time.replace("T", " "),
      },
      daily,
      hourly48h,
    };
  }
}

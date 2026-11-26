import type { WeatherReport } from "@/types";

export interface WeatherQuery {
  latitude: number;
  longitude: number;
  locationName?: string;
}

export interface WeatherProvider {
  readonly name: "DemoWeatherProvider" | "OpenMeteoProvider";
  getForecast(query: WeatherQuery): Promise<WeatherReport>;
}

export class WeatherProviderError extends Error {
  readonly code: "INVALID_COORDS" | "UPSTREAM_ERROR" | "NETWORK_ERROR";

  constructor(
    message: string,
    code: "INVALID_COORDS" | "UPSTREAM_ERROR" | "NETWORK_ERROR"
  ) {
    super(message);
    this.name = "WeatherProviderError";
    this.code = code;
  }
}

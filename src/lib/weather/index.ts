import { DemoWeatherProvider } from "./demoWeatherProvider";
import { OpenMeteoProvider } from "./openMeteoProvider";
import type { WeatherProvider } from "./types";

export function getWeatherProvider(): WeatherProvider {
  const configured = process.env.WEATHER_PROVIDER?.trim().toLowerCase();
  if (configured === "open-meteo" || configured === "openmeteo") {
    return new OpenMeteoProvider();
  }
  return new DemoWeatherProvider();
}

export { DemoWeatherProvider } from "./demoWeatherProvider";
export { OpenMeteoProvider } from "./openMeteoProvider";
export type { WeatherProvider, WeatherQuery } from "./types";
export { WeatherProviderError } from "./types";

import type { Metadata } from "next";
import { WeatherView } from "@/components/weather/WeatherView";

export const metadata: Metadata = {
  title: "Weather Intelligence",
  description:
    "Agricultural weather forecast with 7-day outlook, 48-hour temperature and rainfall charts, and preset or custom coordinates.",
};

export default function WeatherPage() {
  return <WeatherView />;
}

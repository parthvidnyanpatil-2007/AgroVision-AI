"use client";

import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Cloud,
  CloudRain,
  CloudSun,
  Compass,
  Droplets,
  MapPin,
  Sun,
  Thermometer,
  Wind,
} from "lucide-react";
import { PRESET_WEATHER_REGIONS } from "@/lib/data/weather-regions";
import type { CurrentWeather, WeatherReport } from "@/types";
import { Container } from "@/components/layout";
import { Reveal } from "@/components/motion";
import {
  Badge,
  Button,
  DemoBadge,
  ErrorState,
  FormField,
  GlassCard,
  Skeleton,
} from "@/components/ui";

const coordsSchema = z.object({
  latitude: z
    .number({ message: "Latitude is required" })
    .min(-90, "Latitude must be between -90 and 90")
    .max(90, "Latitude must be between -90 and 90"),
  longitude: z
    .number({ message: "Longitude is required" })
    .min(-180, "Longitude must be between -180 and 180")
    .max(180, "Longitude must be between -180 and 180"),
});

type CoordsFormValues = z.infer<typeof coordsSchema>;

function WeatherIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: CurrentWeather["icon"];
  className?: string;
}) {
  switch (icon) {
    case "sun":
      return <Sun className={`${className} text-amber-500`} aria-hidden="true" />;
    case "rain":
      return <CloudRain className={`${className} text-sky-600`} aria-hidden="true" />;
    case "cloud":
      return <Cloud className={`${className} text-slate-500`} aria-hidden="true" />;
    case "wind":
      return <Wind className={`${className} text-emerald`} aria-hidden="true" />;
    case "cloudSun":
    default:
      return <CloudSun className={`${className} text-emerald`} aria-hidden="true" />;
  }
}

export function WeatherView() {
  const defaultRegion = PRESET_WEATHER_REGIONS[0];
  const [selectedRegionId, setSelectedRegionId] = useState<string>(
    defaultRegion.id
  );
  const [activeQuery, setActiveQuery] = useState({
    latitude: defaultRegion.latitude,
    longitude: defaultRegion.longitude,
    name: `${defaultRegion.name}, ${defaultRegion.country}`,
  });
  const [report, setReport] = useState<WeatherReport | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CoordsFormValues>({
    resolver: zodResolver(coordsSchema),
    mode: "onBlur",
    defaultValues: {
      latitude: defaultRegion.latitude,
      longitude: defaultRegion.longitude,
    },
  });

  const fetchForecast = useCallback(
    async (lat: number, lon: number, name: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams({
          lat: lat.toString(),
          lon: lon.toString(),
          name,
        });
        const res = await fetch(`/api/weather?${params.toString()}`);
        const data = (await res.json()) as WeatherReport & { error?: string };
        if (!res.ok) {
          throw new Error(data.error ?? "Failed to fetch weather forecast.");
        }
        setReport(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load weather intelligence."
        );
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({
      lat: activeQuery.latitude.toString(),
      lon: activeQuery.longitude.toString(),
      name: activeQuery.name,
    });

    fetch(`/api/weather?${params.toString()}`)
      .then(async (res) => {
        const data = (await res.json()) as WeatherReport & { error?: string };
        if (!res.ok) {
          throw new Error(data.error ?? "Failed to fetch weather forecast.");
        }
        return data;
      })
      .then((data) => {
        if (!active) return;
        setReport(data);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load weather intelligence."
        );
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [activeQuery]);

  const handlePresetClick = (region: (typeof PRESET_WEATHER_REGIONS)[number]) => {
    setSelectedRegionId(region.id);
    setValue("latitude", region.latitude, { shouldValidate: true });
    setValue("longitude", region.longitude, { shouldValidate: true });
    setIsLoading(true);
    setError(null);
    setActiveQuery({
      latitude: region.latitude,
      longitude: region.longitude,
      name: `${region.name}, ${region.country}`,
    });
  };

  const onSubmitCoords = (values: CoordsFormValues) => {
    setSelectedRegionId("custom");
    setIsLoading(true);
    setError(null);
    setActiveQuery({
      latitude: values.latitude,
      longitude: values.longitude,
      name: `Custom (${values.latitude.toFixed(2)}°, ${values.longitude.toFixed(2)}°)`,
    });
  };

  return (
    <Container className="py-10 sm:py-14">
      <Reveal>
        <div className="max-w-3xl">
          <DemoBadge
            status={report && !report.isDemo ? "Real" : "Demo"}
            explanation={
              report
                ? report.dataLabel
                : "Defaults to Demo data; set WEATHER_PROVIDER=open-meteo for live Open-Meteo forecasts."
            }
          />
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">
            Weather Intelligence
          </h1>
          <p className="mt-3 text-base text-[#526158]">
            Choose a preset agricultural region or enter custom latitude and
            longitude coordinates to view current conditions, a 7-day outlook,
            and a 48-hour temperature and rainfall chart.
          </p>
        </div>
      </Reveal>

      {/* Location selector & custom coordinates */}
      <GlassCard className="mt-8 p-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#526158]">
              Preset Agricultural Regions
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {PRESET_WEATHER_REGIONS.map((region) => {
                const isSelected = selectedRegionId === region.id;
                return (
                  <Button
                    key={region.id}
                    variant={isSelected ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => handlePresetClick(region)}
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {region.name}
                  </Button>
                );
              })}
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmitCoords)}
            noValidate
            className="grid gap-3 border-t border-[#dce4da] pt-4 sm:grid-cols-3 sm:items-end lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6"
          >
            <FormField
              id="latitude"
              label="Latitude"
              error={errors.latitude?.message}
            >
              <input
                id="latitude"
                type="number"
                step="0.01"
                aria-invalid={Boolean(errors.latitude)}
                aria-describedby={
                  errors.latitude ? "latitude-error" : undefined
                }
                {...register("latitude", { valueAsNumber: true })}
                className="w-full rounded-xl border border-[#dce4da] bg-white px-3 py-2 text-sm"
              />
            </FormField>

            <FormField
              id="longitude"
              label="Longitude"
              error={errors.longitude?.message}
            >
              <input
                id="longitude"
                type="number"
                step="0.01"
                aria-invalid={Boolean(errors.longitude)}
                aria-describedby={
                  errors.longitude ? "longitude-error" : undefined
                }
                {...register("longitude", { valueAsNumber: true })}
                className="w-full rounded-xl border border-[#dce4da] bg-white px-3 py-2 text-sm"
              />
            </FormField>

            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting || isLoading}
              className="h-[38px]"
            >
              Load Coordinates
            </Button>
          </form>
        </div>
      </GlassCard>

      {/* Main content */}
      <div className="mt-6 space-y-6">
        {isLoading ? (
          <div className="space-y-6" aria-busy="true">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Skeleton className="h-28 rounded-2xl" />
              <Skeleton className="h-28 rounded-2xl" />
              <Skeleton className="h-28 rounded-2xl" />
              <Skeleton className="h-28 rounded-2xl" />
            </div>
            <Skeleton className="h-36 rounded-2xl" />
            <Skeleton className="h-80 rounded-2xl" />
          </div>
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={() =>
              void fetchForecast(
                activeQuery.latitude,
                activeQuery.longitude,
                activeQuery.name
              )
            }
          />
        ) : report ? (
          <>
            {/* Current conditions */}
            <GlassCard className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dce4da] pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald/12">
                    <WeatherIcon icon={report.current.icon} className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-forest">
                      {report.locationName}
                    </h2>
                    <p className="text-xs text-[#526158]">
                      {report.current.condition} ·{" "}
                      {report.latitude.toFixed(2)}°,{" "}
                      {report.longitude.toFixed(2)}° · {report.current.observedAt}
                    </p>
                  </div>
                </div>
                <Badge tone={report.isDemo ? "lime" : "emerald"}>
                  {report.isDemo ? "Demo data" : "Open-Meteo Live"}
                </Badge>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-[#dce4da] bg-offwhite/70 p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#526158]">
                    <Thermometer className="h-4 w-4 text-emerald" aria-hidden="true" />
                    Temperature
                  </div>
                  <p className="mt-2 text-2xl font-extrabold text-forest">
                    {report.current.temperatureC}°C
                  </p>
                </div>

                <div className="rounded-2xl border border-[#dce4da] bg-offwhite/70 p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#526158]">
                    <Droplets className="h-4 w-4 text-emerald" aria-hidden="true" />
                    Humidity
                  </div>
                  <p className="mt-2 text-2xl font-extrabold text-forest">
                    {report.current.humidityPercent}%
                  </p>
                </div>

                <div className="rounded-2xl border border-[#dce4da] bg-offwhite/70 p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#526158]">
                    <CloudRain className="h-4 w-4 text-emerald" aria-hidden="true" />
                    Rainfall
                  </div>
                  <p className="mt-2 text-2xl font-extrabold text-forest">
                    {report.current.rainfallMm} mm
                  </p>
                </div>

                <div className="rounded-2xl border border-[#dce4da] bg-offwhite/70 p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#526158]">
                    <Compass className="h-4 w-4 text-emerald" aria-hidden="true" />
                    Wind
                  </div>
                  <p className="mt-2 text-2xl font-extrabold text-forest">
                    {report.current.windSpeedKmh} km/h
                  </p>
                  <p className="text-xs text-[#526158]">
                    Direction {report.current.windDirectionCardinal} (
                    {report.current.windDirectionDeg}°)
                  </p>
                </div>
              </div>
            </GlassCard>

            {/* 7-day forecast strip */}
            <GlassCard className="p-6">
              <h2 className="text-lg font-bold text-forest">7-Day Outlook</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                {report.daily.map((day) => (
                  <div
                    key={day.date}
                    className="flex flex-col items-center rounded-2xl border border-[#dce4da] bg-offwhite/70 p-3.5 text-center"
                  >
                    <span className="text-xs font-bold text-forest">
                      {day.dayLabel}
                    </span>
                    <span className="text-[11px] text-[#526158]">
                      {day.date.slice(5)}
                    </span>
                    <div className="my-2.5">
                      <WeatherIcon icon={day.icon} className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-bold text-charcoal">
                      {Math.round(day.tempMaxC)}°{" "}
                      <span className="font-normal text-[#526158]">
                        / {Math.round(day.tempMinC)}°
                      </span>
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-emerald">
                      {day.rainProbabilityPercent}% rain
                    </p>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* 48-hour combined chart */}
            <GlassCard className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-forest">
                    48-Hour Temperature &amp; Rainfall
                  </h2>
                  <p className="text-xs text-[#526158]">
                    Hourly temperature (°C) plotted alongside precipitation (mm)
                  </p>
                </div>
                <Badge tone="neutral">48-hour window</Badge>
              </div>

              <div className="mt-5 h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    data={report.hourly48h}
                    margin={{ top: 10, right: 16, left: -12, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#dce4da" />
                    <XAxis
                      dataKey="timeLabel"
                      interval={5}
                      tick={{ fill: "#526158", fontSize: 11 }}
                    />
                    <YAxis
                      yAxisId="temp"
                      tick={{ fill: "#1F2622", fontSize: 12 }}
                      unit="°C"
                    />
                    <YAxis
                      yAxisId="rain"
                      orientation="right"
                      tick={{ fill: "#059669", fontSize: 12 }}
                      unit="mm"
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#ffffff",
                        borderColor: "#dce4da",
                        borderRadius: "12px",
                        fontSize: "12px",
                      }}
                    />
                    <Bar
                      yAxisId="rain"
                      dataKey="rainfallMm"
                      name="Rainfall (mm)"
                      fill="#A3E635"
                      radius={[4, 4, 0, 0]}
                      animationDuration={800}
                    />
                    <Line
                      yAxisId="temp"
                      type="monotone"
                      dataKey="temperatureC"
                      name="Temperature (°C)"
                      stroke="#0E3B2E"
                      strokeWidth={2.5}
                      dot={false}
                      animationDuration={800}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </>
        ) : null}
      </div>
    </Container>
  );
}

import { NextRequest, NextResponse } from "next/server";
import { getWeatherProvider, WeatherProviderError } from "@/lib/weather";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const latRaw = searchParams.get("lat");
  const lonRaw = searchParams.get("lon");
  const name = searchParams.get("name") ?? undefined;

  const latitude = Number(latRaw);
  const longitude = Number(lonRaw);

  if (
    latRaw === null ||
    lonRaw === null ||
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude)
  ) {
    return NextResponse.json(
      { error: "Valid numeric lat and lon query parameters are required." },
      { status: 400 }
    );
  }

  try {
    const provider = getWeatherProvider();
    const report = await provider.getForecast({
      latitude,
      longitude,
      locationName: name,
    });
    return NextResponse.json(report);
  } catch (err) {
    if (err instanceof WeatherProviderError) {
      const status = err.code === "INVALID_COORDS" ? 400 : 502;
      return NextResponse.json({ error: err.message }, { status });
    }
    return NextResponse.json(
      { error: "Unexpected error retrieving weather forecast." },
      { status: 500 }
    );
  }
}

import { apiFetch } from "./api.ts";
import { Cache } from "./cache.ts";
import type { WeatherResult, WeatherData } from "./types.ts";

const cache = new Cache<WeatherData>(1);

export async function getWeather(
  lat: number,
  lon: number,
): Promise<WeatherData> {
  const key = `${lat},${lon}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,wind_speed_10m,relative_humidity_2m,weather_code`;
  const data = await apiFetch<WeatherResult>(url);

  const weather: WeatherData = {
    temperature: data.current.temperature_2m,
    apparentTemperature: data.current.apparent_temperature,
    windSpeed: data.current.wind_speed_10m,
    humidity: data.current.relative_humidity_2m,
    weatherCode: data.current.weather_code,
  };

  cache.set(key, weather);
  return weather;
}

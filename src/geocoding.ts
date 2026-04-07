import { apiFetch } from "./api.ts";
import { Cache } from "./cache.ts";
import type { GeoResult, Coordinates } from "./types.ts";

const cache = new Cache<Coordinates>(60);

export async function getCoordinates(city: string): Promise<Coordinates> {
  const cached = cache.get(city);
  if (cached) return cached;

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
  const data = await apiFetch<GeoResult>(url);

  if (!data.results?.length) throw new Error(`Città non trovata: ${city}`);

  const result = data.results[0];
  if (!result) throw new Error(`Città non trovata: ${city}`);

  const { latitude, longitude, name } = result;
  const coords: Coordinates = { lat: latitude, lon: longitude, name };
  cache.set(city, coords);
  return coords;
}

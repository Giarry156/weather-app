import { describe, it, expect } from "vitest";
import { formatWeather } from "../src/formatter.ts";
import type { WeatherData } from "../src/types.ts";

const coords = { lat: 41.12, lon: 16.86, name: "Bari" };

const baseWeather: WeatherData = {
  temperature: 22.5,
  apparentTemperature: 21.0,
  windSpeed: 15.3,
  humidity: 60,
  weatherCode: 2,
};

describe("formatWeather", () => {
  it("formatta correttamente tutti i dati meteo", () => {
    const result = formatWeather(coords, baseWeather);

    expect(result).toContain("📍 Bari");
    expect(result).toContain("22.5°C");
    expect(result).toContain("21°C");
    expect(result).toContain("60%");
    expect(result).toContain("15.3 km/h");
    expect(result).toContain("⛅  Parzialmente nuvoloso");
  });

  it("gestisce un weather_code sconosciuto", () => {
    const result = formatWeather(coords, { ...baseWeather, weatherCode: 999 });
    expect(result).toContain("Condizioni sconosciute");
  });

  it("gestisce temperature negative", () => {
    const result = formatWeather(coords, {
      ...baseWeather,
      temperature: -5,
      apparentTemperature: -8,
    });
    expect(result).toContain("-5°C");
    expect(result).toContain("-8°C");
  });

  it("gestisce weather_code per temporale", () => {
    const result = formatWeather(coords, { ...baseWeather, weatherCode: 95 });
    expect(result).toContain("⛈️  Temporale");
  });
});

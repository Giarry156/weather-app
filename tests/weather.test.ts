import { describe, it, expect, vi, beforeEach } from "vitest";
import { getWeather } from "../src/weather.ts";

const mockFetch = vi.fn();
vi.stubGlobal("fetch", mockFetch);

beforeEach(() => {
  mockFetch.mockReset();
});

function mockResponse(data: unknown, status = 200) {
  return Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    statusText: status === 200 ? "OK" : "Error",
    json: () => Promise.resolve(data),
  });
}

const mockWeatherResponse = {
  current: {
    temperature_2m: 22.5,
    apparent_temperature: 21.0,
    wind_speed_10m: 15.3,
    relative_humidity_2m: 60,
    weather_code: 2,
  },
};

describe("getWeather", () => {
  it("restituisce tutti i dati meteo per coordinate valide", async () => {
    mockFetch.mockReturnValueOnce(mockResponse(mockWeatherResponse));

    const result = await getWeather(41.12, 16.86);
    expect(result).toEqual({
      temperature: 22.5,
      apparentTemperature: 21.0,
      windSpeed: 15.3,
      humidity: 60,
      weatherCode: 2,
    });
  });

  it("lancia un errore HTTP se l'API risponde con 500", async () => {
    mockFetch.mockReturnValueOnce(mockResponse({}, 500));
    await expect(getWeather(99.99, 99.99)).rejects.toThrow("Errore HTTP 500");
  });

  it("lancia un errore di rete se fetch fallisce", async () => {
    mockFetch.mockRejectedValueOnce(new Error("fetch failed"));
    await expect(getWeather(11.11, 11.11)).rejects.toThrow("fetch failed");
  });
});

import { describe, it, expect, vi, beforeEach } from "vitest";
import { getCoordinates } from "../src/geocoding.ts";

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

describe("getCoordinates", () => {
  it("restituisce lat/lon/name per una città valida", async () => {
    mockFetch.mockReturnValueOnce(
      mockResponse({
        results: [{ latitude: 41.12, longitude: 16.86, name: "Bari" }],
      }),
    );

    const result = await getCoordinates("Bari");
    expect(result).toEqual({ lat: 41.12, lon: 16.86, name: "Bari" });
  });

  it("lancia un errore se la città non esiste", async () => {
    mockFetch.mockReturnValueOnce(mockResponse({ results: [] }));

    await expect(getCoordinates("CittàInesistente123")).rejects.toThrow(
      "Città non trovata",
    );
  });

  it("lancia un errore se results è undefined", async () => {
    mockFetch.mockReturnValueOnce(mockResponse({}));

    await expect(getCoordinates("")).rejects.toThrow("Città non trovata");
  });

  it("lancia un errore HTTP se l'API risponde con 502", async () => {
    mockFetch.mockReturnValueOnce(mockResponse({}, 502));
    await expect(getCoordinates("BariErrore502")).rejects.toThrow(
      "Errore HTTP 502",
    );
  });

  it("lancia un errore di rete se fetch fallisce", async () => {
    mockFetch.mockRejectedValueOnce(new Error("Network error"));
    await expect(getCoordinates("BariErroreRete")).rejects.toThrow(
      "Network error",
    );
  });
});

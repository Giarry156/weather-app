import { describe, it, expect, vi, beforeEach } from "vitest";
import { Cache } from "../src/cache.ts";

beforeEach(() => {
  vi.useRealTimers();
});

describe("Cache", () => {
  it("restituisce null se la chiave non esiste", () => {
    const cache = new Cache<string>(1);
    expect(cache.get("inesistente")).toBeNull();
  });

  it("restituisce il dato se presente e non scaduto", () => {
    const cache = new Cache<string>(1);
    cache.set("chiave", "valore");
    expect(cache.get("chiave")).toBe("valore");
  });

  it("restituisce null se il dato è scaduto", () => {
    vi.useFakeTimers();
    const cache = new Cache<string>(1); // 1 minuto

    cache.set("chiave", "valore");

    // Avanza il tempo di 61 minuti
    vi.advanceTimersByTime(61 * 60 * 1000);

    expect(cache.get("chiave")).toBeNull();
  });

  it("rimuove il dato scaduto dallo store", () => {
    vi.useFakeTimers();
    const cache = new Cache<string>(1);

    cache.set("chiave", "valore");
    vi.advanceTimersByTime(61 * 60 * 1000);
    cache.get("chiave"); // trigger della rimozione

    // dopo la scadenza, un nuovo set deve funzionare correttamente
    cache.set("chiave", "nuovo valore");
    expect(cache.get("chiave")).toBe("nuovo valore");
  });

  it("sovrascrive un dato esistente con set", () => {
    const cache = new Cache<string>(1);
    cache.set("chiave", "primo");
    cache.set("chiave", "secondo");
    expect(cache.get("chiave")).toBe("secondo");
  });

  it("gestisce tipi complessi", () => {
    const cache = new Cache<{ lat: number; lon: number }>(1);
    cache.set("bari", { lat: 41.12, lon: 16.86 });
    expect(cache.get("bari")).toEqual({ lat: 41.12, lon: 16.86 });
  });
});

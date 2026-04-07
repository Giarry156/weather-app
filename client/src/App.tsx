import { useState } from "react";
import type { WeatherResponse } from "./types";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

export default function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState<WeatherResponse[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    if (!city.trim()) return;

    const alreadyPresent = data.some(
      (d) => d.coords.name.toLowerCase() === city.trim().toLowerCase(),
    );

    if (alreadyPresent) {
      setError(`"${city}" è già presente.`);
      setTimeout(() => setError(null), 3000);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `http://localhost:3000/api/weather?city=${encodeURIComponent(city)}`,
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setData((prev) => [...prev, json]);
      setCity("");
    } catch (err) {
      setError((err as Error).message);
      setTimeout(() => setError(null), 3000);
    } finally {
      setLoading(false);
    }
  }

  function handleRemove(name: string) {
    setData((prev) => prev.filter((d) => d.coords.name !== name));
  }

  return (
    <div
      style={{
        maxWidth: 1200,
        margin: "60px auto",
        fontFamily: "sans-serif",
        padding: "0 16px",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: 32 }}>🌤️ Meteo App</h1>
      <div style={{ maxWidth: 520, margin: "0 auto 32px" }}>
        <SearchBar
          city={city}
          loading={loading}
          onChange={setCity}
          onSearch={handleSearch}
        />
        {error && <p style={{ color: "red" }}>❌ {error}</p>}
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 16,
          justifyContent: "center",
        }}
      >
        {data.map((d) => (
          <WeatherCard key={d.coords.name} data={d} onRemove={handleRemove} />
        ))}
      </div>
    </div>
  );
}

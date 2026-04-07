import { useState } from "react";
import type { WeatherResponse } from "../types";
import { weatherDescriptions } from "../types";
import WeatherTable from "./WeatherTable";
import ForecastPanel from "./ForecastPanel";

interface WeatherCardProps {
  data: WeatherResponse;
  onRemove: (name: string) => void;
}

export default function WeatherCard({ data, onRemove }: WeatherCardProps) {
  const [showForecast, setShowForecast] = useState(false);
  const description =
    weatherDescriptions[data.weather.weatherCode] ??
    "🌡️ Condizioni sconosciute";

  return (
    <div
      style={{
        background: "#f0f4ff",
        borderRadius: 12,
        padding: 24,
        position: "relative",
        width: 280,
      }}
    >
      <button
        onClick={() => onRemove(data.coords.name)}
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          background: "none",
          border: "none",
          fontSize: 18,
          cursor: "pointer",
          color: "#999",
          lineHeight: 1,
        }}
      >
        ✕
      </button>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 12,
        }}
      >
        <span>📍</span>
        <h2 style={{ margin: 0, color: "#1a1a1a" }}>{data.coords.name}</h2>
      </div>
      <p style={{ fontSize: 16, margin: "0 0 12px" }}>{description}</p>
      <WeatherTable weather={data.weather} />
      <button
        onClick={() => setShowForecast((prev) => !prev)}
        style={{
          marginTop: 16,
          width: "100%",
          padding: "8px 0",
          borderRadius: 8,
          border: "1px solid #c0c8e8",
          background: showForecast ? "#dde4f8" : "transparent",
          cursor: "pointer",
          fontSize: 13,
          color: "#445",
          transition: "background 0.2s ease",
        }}
      >
        {showForecast ? "▲ Nascondi previsioni" : "▼ Previsioni 5 giorni"}
      </button>
      <ForecastPanel cityName={data.coords.name} visible={showForecast} />
    </div>
  );
}

/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import type { ForecastDay } from "../types";
import { weatherDescriptions } from "../types";

interface ForecastPanelProps {
  cityName: string;
  visible: boolean;
}

export default function ForecastPanel({
  cityName,
  visible,
}: ForecastPanelProps) {
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!visible || forecast.length > 0) return;

    async function loadForecast() {
      setLoading(true);
      try {
        const res = await fetch(
          `http://localhost:3000/api/forecast?city=${encodeURIComponent(cityName)}`,
        );
        const data = await res.json();
        console.log("forecast:", data);
        setForecast(data.forecast);
      } finally {
        setLoading(false);
      }
    }

    loadForecast();
  }, [visible, cityName]);

  return (
    <div
      style={{
        overflow: "hidden",
        maxHeight: visible ? 400 : 0,
        opacity: visible ? 1 : 0,
        transition: "max-height 0.4s ease, opacity 0.3s ease",
      }}
    >
      <hr style={{ margin: "12px 0", borderColor: "#dde" }} />
      {loading && (
        <p style={{ color: "#888", fontSize: 14 }}>Caricamento previsioni...</p>
      )}
      {forecast.map((day) => (
        <div
          key={day.date}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "6px 0",
            fontSize: 14,
            color: "#1a1a1a",
            gap: 8,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ flex: 1 }}>
            {new Date(day.date).toLocaleDateString("it-IT", {
              weekday: "short",
              day: "numeric",
              month: "short",
            })}
          </span>
          <span style={{ fontSize: 20 }}>
            {weatherDescriptions[day.weatherCode ?? 0]?.split(" ")[0] ?? "🌡️"}
          </span>
          <span style={{ flex: 1, textAlign: "right" }}>
            <strong>{day.max}°</strong>
            <span style={{ color: "#888", marginLeft: 4 }}>{day.min}°</span>
          </span>
        </div>
      ))}
    </div>
  );
}

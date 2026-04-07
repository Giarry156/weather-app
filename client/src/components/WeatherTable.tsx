import type { WeatherData } from "../types";

interface WeatherTableProps {
  weather: WeatherData;
}

export default function WeatherTable({ weather }: WeatherTableProps) {
  const rows = [
    ["🌡️ Temperatura", `${weather.temperature}°C`],
    ["🌡️ Sensazione termica", `${weather.apparentTemperature}°C`],
    ["💧 Umidità", `${weather.humidity}%`],
    ["🌬️ Vento", `${weather.windSpeed} km/h`],
  ];

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <td style={{ padding: "6px 0", color: "#555", textAlign: "left" }}>
              {label}
            </td>{" "}
            <td
              style={{
                padding: "6px 0",
                textAlign: "right",
                fontWeight: "bold",
              }}
            >
              {value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

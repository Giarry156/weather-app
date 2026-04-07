import type { Coordinates, WeatherData } from "./types.ts";

const weatherDescriptions: Record<number, string> = {
  0: "☀️  Cielo sereno",
  1: "🌤️  Prevalentemente sereno",
  2: "⛅  Parzialmente nuvoloso",
  3: "☁️  Coperto",
  45: "🌫️  Nebbia",
  48: "🌫️  Nebbia con brina",
  51: "🌦️  Pioggerella leggera",
  53: "🌦️  Pioggerella moderata",
  55: "🌧️  Pioggerella intensa",
  61: "🌧️  Pioggia leggera",
  63: "🌧️  Pioggia moderata",
  65: "🌧️  Pioggia intensa",
  71: "🌨️  Neve leggera",
  73: "🌨️  Neve moderata",
  75: "❄️  Neve intensa",
  80: "🌦️  Rovesci leggeri",
  81: "🌧️  Rovesci moderati",
  82: "⛈️  Rovesci intensi",
  95: "⛈️  Temporale",
  96: "⛈️  Temporale con grandine",
  99: "⛈️  Temporale con grandine intensa",
};

export function formatWeather(
  coords: Coordinates,
  weather: WeatherData,
): string {
  const description =
    weatherDescriptions[weather.weatherCode] ?? "🌡️  Condizioni sconosciute";
  return `
📍 ${coords.name}
${description}
🌡️  Temperatura:       ${weather.temperature}°C
🌡️  Sensazione termica: ${weather.apparentTemperature}°C
💧 Umidità:            ${weather.humidity}%
🌬️  Vento:             ${weather.windSpeed} km/h
  `.trim();
}

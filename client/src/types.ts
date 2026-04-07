export interface WeatherData {
  temperature: number;
  apparentTemperature: number;
  windSpeed: number;
  humidity: number;
  weatherCode: number;
}

export interface Coords {
  lat: number;
  lon: number;
  name: string;
}

export interface WeatherResponse {
  coords: Coords;
  weather: WeatherData;
}

export const weatherDescriptions: Record<number, string> = {
  0: "☀️ Cielo sereno",
  1: "🌤️ Prevalentemente sereno",
  2: "⛅ Parzialmente nuvoloso",
  3: "☁️ Coperto",
  45: "🌫️ Nebbia",
  48: "🌫️ Nebbia con brina",
  51: "🌦️ Pioggerella leggera",
  61: "🌧️ Pioggia leggera",
  63: "🌧️ Pioggia moderata",
  65: "🌧️ Pioggia intensa",
  71: "🌨️ Neve leggera",
  80: "🌦️ Rovesci leggeri",
  95: "⛈️ Temporale",
};

export interface ForecastDay {
  date: string;
  max: number;
  min: number;
  weatherCode: number;
}

export interface ForecastResponse {
  coords: Coords;
  forecast: ForecastDay[];
}

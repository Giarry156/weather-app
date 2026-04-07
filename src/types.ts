export interface GeoResult {
  results?: Array<{
    latitude: number;
    longitude: number;
    name: string;
  }>;
}

export interface WeatherResult {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    wind_speed_10m: number;
    relative_humidity_2m: number;
    weather_code: number;
  };
}

export interface Coordinates {
  lat: number;
  lon: number;
  name: string;
}

export interface WeatherData {
  temperature: number;
  apparentTemperature: number;
  windSpeed: number;
  humidity: number;
  weatherCode: number;
}

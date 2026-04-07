import express from "express";
import cors from "cors";
import { getCoordinates } from "./geocoding.ts";
import { getWeather } from "./weather.ts";
import { apiFetch } from "./api.ts";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/api/weather", async (req, res) => {
  const city = req.query.city as string;

  if (!city) {
    res.status(400).json({ error: "Parametro città mancante" });
    return;
  }

  try {
    const coords = await getCoordinates(city);
    const weather = await getWeather(coords.lat, coords.lon);
    res.json({ coords, weather });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.get("/api/forecast", async (req, res) => {
  const city = req.query.city as string;

  if (!city) {
    res.status(400).json({ error: "Parametro città mancante" });
    return;
  }

  try {
    const coords = await getCoordinates(city);
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=5&timezone=auto`;
    const data = await apiFetch<{
      daily: {
        time: string[];
        temperature_2m_max: number[];
        temperature_2m_min: number[];
        weather_code: number[];
      };
    }>(url);

    const forecast = data.daily.time.map((date, i) => ({
      date,
      max: data.daily.temperature_2m_max[i],
      min: data.daily.temperature_2m_min[i],
      weatherCode: data.daily.weather_code[i],
    }));

    res.json({ coords, forecast });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.listen(PORT, () => {
  console.log(`Server in ascolto su http://localhost:${PORT}`);
});

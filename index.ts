import * as readline from "readline-sync";
import { getCoordinates } from "./src/geocoding.ts";
import { getWeather } from "./src/weather.ts";
import { formatWeather } from "./src/formatter.ts";
import { sleep } from "./src/utils.ts";

async function fetchCity(city: string): Promise<string> {
  const coords = await getCoordinates(city.trim());
  const weather = await getWeather(coords.lat, coords.lon);
  return formatWeather(coords, weather);
}

async function main() {
  const input = readline.question("Inserisci le città (separate da virgola): ");
  const cities = input
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);

  if (!cities.length) {
    console.error("Errore: nessuna città inserita.");
    return;
  }

  console.log();
  for (const city of cities) {
    try {
      const result = await fetchCity(city);
      console.log(result + "\n");
    } catch (err) {
      console.error(`❌ ${city}: ${(err as Error).message}\n`);
    }
    await sleep(500);
  }
}

main();

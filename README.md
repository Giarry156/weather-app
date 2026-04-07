# 🌤️ Meteo App

A full-stack weather web app built with TypeScript, Express and React. Enter one or more cities and get real-time weather data including temperature, humidity, wind speed and a 5-day forecast. No API key required.

---

## App Features

- Search bar with Enter key support
- Real-time weather data for multiple cities simultaneously
- Individual cards per city with remove button
- 5-day forecast with smooth expand animation
- In-memory caching with differentiated TTL (60 min for coordinates, 1 min for weather data)
- Temporary error messages for duplicate or invalid cities
- Responsive grid layout
- Full error handling for HTTP errors, network failures and invalid city names

---

## How to Navigate & Run the Code

### 1. Clone this repository

```bash
git clone https://github.com/yourusername/meteo-app.git
cd meteo-app
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Install frontend dependencies

```bash
cd client
npm install
cd ..
```

### 4. Start the backend server

```bash
npm run server
```

The server will be available at `http://localhost:3000`.

### 5. Start the frontend (in a separate terminal)

```bash
cd client
npm run dev
```

The app will be available at `http://localhost:5173`.

### Run tests

```bash
npm test
```

---

## Project Files

- `src/server.ts`: Express REST API server
- `src/geocoding.ts`: Converts city name to geographic coordinates
- `src/weather.ts`: Fetches weather data using coordinates
- `src/formatter.ts`: Formats output for CLI usage
- `src/api.ts`: Generic typed fetch wrapper
- `src/cache.ts`: In-memory cache with TTL support
- `src/types.ts`: Shared TypeScript interfaces
- `src/index.ts`: CLI entry point
- `client/src/App.tsx`: Main React component
- `client/src/components/SearchBar.tsx`: Search input and button
- `client/src/components/WeatherCard.tsx`: City weather card
- `client/src/components/WeatherTable.tsx`: Weather data table
- `client/src/components/ForecastPanel.tsx`: 5-day forecast panel
- `tests/`: Vitest unit tests for geocoding, weather, formatter and cache

---

## API Endpoints

| Endpoint                  | Method | Description                |
| ------------------------- | ------ | -------------------------- |
| `/api/weather?city=Bari`  | GET    | Current weather for a city |
| `/api/forecast?city=Bari` | GET    | 5-day forecast for a city  |

---

## What I Learned

- How to build a full-stack TypeScript project from scratch
- How to work with REST APIs and chain asynchronous requests correctly
- How to write unit tests with Vitest using mocked fetch calls
- How to implement an in-memory caching strategy with TTL
- How to structure a React frontend with reusable components
- How to debug HTTP errors systematically using response logging

---

## Challenges

The most significant challenge was debugging a 502 error from the Open-Meteo API. It appeared to be a code issue at first, but by logging the full HTTP response we determined the server itself was down — not a problem with our implementation. Another challenge was the cache interfering with unit tests: since the cache persisted between test runs, some tests were returning cached results instead of hitting the mocked fetch. This was resolved by using unique coordinates and city names for each test case.

---

## Future Improvements

- **MVC pattern for the server** — separate controllers, services and routes for better maintainability
- **Input validation with Zod** — validate and parse API request parameters with a schema-first approach
- **Docker and Docker Compose** — containerize both backend and frontend for consistent deployments
- **Persistent city storage** — save searched cities between sessions using localStorage or a database
- **CSS Modules** — migrate from inline styles to CSS Modules for a more maintainable frontend
- **Weather icons** — replace emoji with proper SVG icons for weather conditions
- **Unit conversion** — toggle between Celsius and Fahrenheit

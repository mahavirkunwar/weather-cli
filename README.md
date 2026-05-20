# Simple Weather CLI ⛅

A simple, beginner-friendly Node.js command-line tool that fetches the current weather for any city in the world using the Open-Meteo API.

## Features
- Fetches real-time temperature and wind speed.
- Uses 100% free APIs (no API keys required!).
- Written in clean, readable JavaScript without complex syntax.
- Zero dependencies (uses Node's built-in `fetch`).

## How to use

1. Make sure you have [Node.js](https://nodejs.org/) installed.
2. Clone this repository to your computer.
3. Open your terminal in the project folder and run:

```bash
node weather.js "New York"
```
*(You can replace "New York" with any city name).*

## Example Output

```text
Looking up coordinates for London...
Found city: London, United Kingdom
Getting current weather...

----------------------------
Weather for London, United Kingdom
Temperature: 15.5 C
Wind Speed: 12.3 km/h
----------------------------
```

## Built With
- JavaScript (Node.js)
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Open-Meteo Weather API](https://open-meteo.com/en/docs)

# Week 3 Assignment 1 — Weather App

A clean card-UI weather application built with HTML, CSS, and vanilla JavaScript using the **Fetch API** and the **OpenWeatherMap API**.

## Features
- Search weather by city name
- Displays current **temperature** (`°C` / `°F` toggle), **humidity**, **weather condition**, feels-like temperature, and wind speed
- Parses JSON responses with `fetch()` and `async/await`
- Graceful error handling (empty input, city not found, invalid API key, network errors)
- Adaptive background theme based on the weather condition
- Saves your API key and last searched city in `localStorage`

## How to Run
1. Get a free API key from [openweathermap.org/api](https://openweathermap.org/api).
2. Open `index.html` in your browser.
3. Paste your API key into the **API Key** panel (or set `DEFAULT_API_KEY` at the top of `script.js`).
4. Enter a city name (e.g., `London`, `Tokyo`, `Mumbai`) and click **Search**.

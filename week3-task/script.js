// Replace with your own OpenWeatherMap API key from https://openweathermap.org/api
// Alternatively, click "API Key" inside the app to save it in localStorage.
const DEFAULT_API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";

const STORAGE_KEYS = {
  apiKey: "week3_weather_api_key",
  lastCity: "week3_weather_last_city",
};

const API_BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// DOM references
const weatherForm = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const statusMessage = document.getElementById("statusMessage");
const loadingState = document.getElementById("loadingState");
const weatherResult = document.getElementById("weatherResult");
const emptyState = document.getElementById("emptyState");

const settingsToggle = document.getElementById("settingsToggle");
const apiKeyPanel = document.getElementById("apiKeyPanel");
const apiKeyInput = document.getElementById("apiKeyInput");
const saveKeyBtn = document.getElementById("saveKeyBtn");

const cityNameEl = document.getElementById("cityName");
const weatherDescriptionEl = document.getElementById("weatherDescription");
const weatherIconEl = document.getElementById("weatherIcon");
const temperatureEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const feelsLikeEl = document.getElementById("feelsLike");
const windSpeedEl = document.getElementById("windSpeed");
const lastUpdatedEl = document.getElementById("lastUpdated");

const unitCBtn = document.getElementById("unitC");
const unitFBtn = document.getElementById("unitF");

// App state
let currentUnit = "C";
let lastWeatherData = null;

function getApiKey() {
  const savedKey = localStorage.getItem(STORAGE_KEYS.apiKey);
  if (savedKey && savedKey.trim()) return savedKey.trim();
  if (DEFAULT_API_KEY && DEFAULT_API_KEY !== "YOUR_OPENWEATHERMAP_API_KEY") {
    return DEFAULT_API_KEY.trim();
  }
  return "";
}

function showStatus(message, type = "info") {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`;
}

function clearStatus() {
  statusMessage.textContent = "";
  statusMessage.className = "status-message";
}

function setLoading(isLoading) {
  loadingState.classList.toggle("hidden", !isLoading);
  loadingState.setAttribute("aria-hidden", String(!isLoading));
  searchBtn.disabled = isLoading;
  searchBtn.textContent = isLoading ? "Loading..." : "Search";
}

function celsiusToFahrenheit(tempC) {
  return (tempC * 9) / 5 + 32;
}

function formatTemp(tempC) {
  const value = currentUnit === "C" ? tempC : celsiusToFahrenheit(tempC);
  return `${Math.round(value)}°${currentUnit}`;
}

function applyWeatherTheme(conditionMain) {
  document.body.className = "theme-default";
  const key = conditionMain.toLowerCase();

  if (key.includes("clear")) {
    document.body.classList.add("theme-clear");
  } else if (key.includes("cloud") || key.includes("mist") || key.includes("haze") || key.includes("fog")) {
    document.body.classList.add("theme-clouds");
  } else if (key.includes("rain") || key.includes("drizzle")) {
    document.body.classList.add("theme-rain");
  } else if (key.includes("snow")) {
    document.body.classList.add("theme-snow");
  } else if (key.includes("thunder")) {
    document.body.classList.add("theme-thunderstorm");
  }
}

function renderWeather(data) {
  // Extract fields from parsed OpenWeatherMap JSON response
  const city = data.name;
  const country = data.sys?.country || "";
  const tempC = data.main.temp;
  const feelsLikeC = data.main.feels_like;
  const humidity = data.main.humidity;
  const conditionMain = data.weather?.[0]?.main || "Unknown";
  const description = data.weather?.[0]?.description || conditionMain;
  const iconCode = data.weather?.[0]?.icon || "01d";
  const windMs = data.wind?.speed ?? 0;

  cityNameEl.textContent = country ? `${city}, ${country}` : city;
  weatherDescriptionEl.textContent = description;
  weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  weatherIconEl.alt = description;

  temperatureEl.textContent = formatTemp(tempC);
  conditionEl.textContent = conditionMain;
  humidityEl.textContent = `${humidity}%`;
  feelsLikeEl.textContent = formatTemp(feelsLikeC);
  windSpeedEl.textContent = `${(windMs * 3.6).toFixed(1)} km/h`;

  const updatedTime = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  lastUpdatedEl.textContent = `Updated ${updatedTime}`;

  applyWeatherTheme(conditionMain);

  emptyState.classList.add("hidden");
  weatherResult.classList.remove("hidden");
}

async function fetchWeather(city) {
  const apiKey = getApiKey();

  if (!apiKey) {
    apiKeyPanel.classList.remove("hidden");
    settingsToggle.setAttribute("aria-expanded", "true");
    showStatus(
      "Please add your OpenWeatherMap API key above (or update DEFAULT_API_KEY in script.js) to fetch live weather.",
      "info"
    );
    apiKeyInput.focus();
    return;
  }

  clearStatus();
  setLoading(true);
  weatherResult.classList.add("hidden");

  try {
    const url = `${API_BASE_URL}?q=${encodeURIComponent(city)}&appid=${encodeURIComponent(
      apiKey
    )}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`City "${city}" was not found. Please check the spelling and try again.`);
      }
      if (response.status === 401) {
        throw new Error(
          "Invalid or inactive API key. Double-check your OpenWeatherMap key (new keys can take a few minutes to activate)."
        );
      }
      throw new Error(data.message || "Unable to fetch weather data right now.");
    }

    lastWeatherData = data;
    localStorage.setItem(STORAGE_KEYS.lastCity, city);
    renderWeather(data);
  } catch (error) {
    weatherResult.classList.add("hidden");
    emptyState.classList.remove("hidden");
    showStatus(error.message || "Network error. Please check your internet connection.", "error");
  } finally {
    setLoading(false);
  }
}

function setUnit(unit) {
  if (currentUnit === unit) return;
  currentUnit = unit;

  const isC = unit === "C";
  unitCBtn.classList.toggle("active", isC);
  unitFBtn.classList.toggle("active", !isC);
  unitCBtn.setAttribute("aria-pressed", String(isC));
  unitFBtn.setAttribute("aria-pressed", String(!isC));

  if (lastWeatherData) {
    temperatureEl.textContent = formatTemp(lastWeatherData.main.temp);
    feelsLikeEl.textContent = formatTemp(lastWeatherData.main.feels_like);
  }
}

// Event listeners
weatherForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();

  if (!city) {
    showStatus("Please enter a city name.", "error");
    cityInput.focus();
    return;
  }

  fetchWeather(city);
});

settingsToggle.addEventListener("click", () => {
  const isHidden = apiKeyPanel.classList.toggle("hidden");
  settingsToggle.setAttribute("aria-expanded", String(!isHidden));
  if (!isHidden) {
    apiKeyInput.focus();
  }
});

saveKeyBtn.addEventListener("click", () => {
  const key = apiKeyInput.value.trim();
  if (!key) {
    localStorage.removeItem(STORAGE_KEYS.apiKey);
    showStatus("API key cleared.", "info");
    return;
  }

  localStorage.setItem(STORAGE_KEYS.apiKey, key);
  apiKeyPanel.classList.add("hidden");
  settingsToggle.setAttribute("aria-expanded", "false");
  showStatus("API key saved locally. Enter a city name to fetch live weather!", "info");
});

unitCBtn.addEventListener("click", () => setUnit("C"));
unitFBtn.addEventListener("click", () => setUnit("F"));

// Initial setup on load
(function init() {
  const savedKey = localStorage.getItem(STORAGE_KEYS.apiKey) || "";
  apiKeyInput.value = savedKey;

  const lastCity = localStorage.getItem(STORAGE_KEYS.lastCity);
  if (lastCity) {
    cityInput.value = lastCity;
  }

  if (!getApiKey()) {
    apiKeyPanel.classList.remove("hidden");
    settingsToggle.setAttribute("aria-expanded", "true");
    showStatus(
      "Add your free OpenWeatherMap API key above to start fetching live weather data.",
      "info"
    );
  }
})();

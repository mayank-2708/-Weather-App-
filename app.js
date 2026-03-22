const API_KEY = "7d46f70c565614d75ce2bc573dc75061";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");

const cityNameEl = document.getElementById("city-name");
const weatherDescEl = document.getElementById("weather-desc");
const temperatureEl = document.getElementById("temperature");
const humidityEl = document.getElementById("humidity");
const feelsLikeEl = document.getElementById("feels-like");
const windEl = document.getElementById("wind");

const setStatus = (message, isError = false) => {
  statusEl.textContent = message;
  statusEl.style.color = isError ? "#fca5a5" : "#38bdf8";
};

const showResult = (data) => {
  cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
  weatherDescEl.textContent = data.weather[0].description;
  temperatureEl.textContent = Math.round(data.main.temp);
  humidityEl.textContent = data.main.humidity;
  feelsLikeEl.textContent = Math.round(data.main.feels_like);
  windEl.textContent = data.wind.speed.toFixed(1);

  resultEl.classList.remove("hidden");
};

const fetchWeather = async (city) => {
  if (!API_KEY || API_KEY === "YOUR_OPENWEATHER_API_KEY") {
    setStatus("Add your OpenWeather API key in app.js to begin.", true);
    return;
  }

  const params = new URLSearchParams({
    q: city,
    units: "metric",
    appid: API_KEY,
  });

  setStatus("Fetching latest weather...");
  resultEl.classList.add("hidden");

  try {
    const response = await fetch(`${API_URL}?${params.toString()}`);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const message = errorData.message || "Unable to fetch weather right now.";
      throw new Error(message);
    }

    const data = await response.json();
    showResult(data);
    setStatus("Updated just now.");
  } catch (error) {
    setStatus(`Error: ${error.message}`, true);
  }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) {
    setStatus("Please enter a city name.", true);
    return;
  }
  fetchWeather(city);
});

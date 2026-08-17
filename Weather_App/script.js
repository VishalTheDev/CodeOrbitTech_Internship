const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const loading = document.getElementById("loading");
const error = document.getElementById("error");

const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const countryName = document.getElementById("countryName");

const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");

const wind = document.getElementById("wind");
const humidity = document.getElementById("humidity");
const feelsLike = document.getElementById("feelsLike");

const weatherIcon = document.getElementById("weatherIcon");

// Search button
searchBtn.addEventListener("click", getWeather);

// Enter key
cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    getWeather();
  }
});

// Main function
async function getWeather() {
  const city = cityInput.value.trim();

  // Check empty input
  if (city === "") {
    showError("Please enter a city name.");

    return;
  }

  // Show loading
  loading.style.display = "block";

  error.textContent = "";

  weatherCard.style.display = "none";

  try {
    // -----------------------------
    // STEP 1: Find city coordinates
    // -----------------------------

    const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const geoResponse = await fetch(geoURL);

    if (!geoResponse.ok) {
      throw new Error("Unable to find city.");
    }

    const geoData = await geoResponse.json();

    // City not found
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Please enter a valid city name.");
    }

    const location = geoData.results[0];

    const latitude = location.latitude;
    const longitude = location.longitude;

    // -----------------------------
    // STEP 2: Get weather
    // -----------------------------

    const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

    const weatherResponse = await fetch(weatherURL);

    if (!weatherResponse.ok) {
      throw new Error("Unable to fetch weather data.");
    }

    const weatherData = await weatherResponse.json();

    const current = weatherData.current;

    // -----------------------------
    // STEP 3: Display data
    // -----------------------------

    cityName.textContent = location.name;

    countryName.textContent = `${location.country || ""}`;

    temperature.textContent = Math.round(current.temperature_2m);

    feelsLike.textContent = `${Math.round(current.apparent_temperature)}°C`;

    wind.textContent = `${current.wind_speed_10m} km/h`;

    humidity.textContent = `${current.relative_humidity_2m}%`;

    // Weather condition
    const weatherInfo = getWeatherCondition(current.weather_code);

    condition.textContent = weatherInfo.text;

    weatherIcon.textContent = weatherInfo.icon;

    // Show card
    weatherCard.style.display = "block";
  } catch (err) {
    showError(err.message);
  } finally {
    loading.style.display = "none";
  }
}

// Error function
function showError(message) {
  error.textContent = message;

  weatherCard.style.display = "none";
}

// Weather code function
function getWeatherCondition(code) {
  if (code === 0) {
    return {
      text: "Clear Sky",
      icon: "☀️",
    };
  }

  if (code === 1 || code === 2 || code === 3) {
    return {
      text: "Partly Cloudy",
      icon: "⛅",
    };
  }

  if (code === 45 || code === 48) {
    return {
      text: "Foggy",
      icon: "🌫️",
    };
  }

  if (code === 51 || code === 53 || code === 55) {
    return {
      text: "Drizzle",
      icon: "🌦️",
    };
  }

  if (code === 61 || code === 63 || code === 65) {
    return {
      text: "Rain",
      icon: "🌧️",
    };
  }

  if (code === 71 || code === 73 || code === 75) {
    return {
      text: "Snow",
      icon: "❄️",
    };
  }

  if (code === 80 || code === 81 || code === 82) {
    return {
      text: "Rain Showers",
      icon: "🌦️",
    };
  }

  if (code === 95 || code === 96 || code === 99) {
    return {
      text: "Thunderstorm",
      icon: "⛈️",
    };
  }

  return {
    text: "Unknown Weather",
    icon: "🌤️",
  };
}

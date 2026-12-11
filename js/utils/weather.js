const API_KEY = '8c0d985a10a542ac89f124305261012';
const DEFAULT_CITY = 'Granada';


async function fetchWeatherData(city) {
    try {
        const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&aqi=no`
        );

        if (!response.ok) {
            throw new Error(`ERROR HTTP: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al obtener datos meteorológicos:", error.message);
        return null;
    }
}

function renderizarCurrentWeather(data) {
    document.getElementById("weather-city").textContent = data.location.name;
    document.getElementById("weather-country").textContent = data.location.country;

    document.getElementById("weather-icon").src = `https:${data.current.condition.icon}`;
    document.getElementById("weather-condition").textContent = data.current.condition.text;
    document.getElementById("weather-temp").textContent = `${Math.round(data.current.temp_c)}°C`;

    document.getElementById("weather-precip").textContent = `${data.current.precip_mm} mm`;
    document.getElementById("weather-humidity").textContent = `${data.current.humidity}%`;
    document.getElementById("weather-wind").textContent = `${data.current.wind_kph} km/h`;
}

function renderizarHourlyForecast(data) {
    const container = document.getElementById("hourly-forecast-container");
    if (!container) return;

    container.innerHTML = "";

    const hoursArray = data.forecast.forecastday[0].hour;

    hoursArray.forEach((hourData) => {
        const timeFormat = hourData.time.split(" ")[1];
        const hourCard = document.createElement("div");
        hourCard.className = "hourly-card";

        hourCard.innerHTML = `
        <span class="hourly-time">${timeFormat}</span>
        <img src="https:${hourData.condition.icon}" alt="${hourData.condition.text}" class="hourly-icon" />
        <span class="hourly-temp">${Math.round(hourData.temp_c)}°C</span>
        `;

        container.appendChild(hourCard);
    });
}
// console.log(renderizarCurrentWeather)

export async function initWeather() {
    const cityEl = document.getElementById("weather-city");
    if (!cityEl) return;

    const weatherData = await fetchWeatherData(DEFAULT_CITY);

    if (weatherData) {
        renderizarCurrentWeather(weatherData);
        renderizarHourlyForecast(weatherData);
    }
}
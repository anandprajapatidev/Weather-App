const apiKey = "f00c38e0279b7bc85480c3fe775d518c";


const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const city = document.getElementById("city");
const temp = document.getElementById("temp");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");
const weatherIcon = document.querySelector(".weather-icon");

async function getWeather(cityName) {
    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
            alert("City not found");
            return;
        }

        city.innerText = data.name;

        temp.innerText =
            `${Math.round(data.main.temp)}°C`;

        condition.innerText =
            data.weather[0].main;

        humidity.innerText =
            `${data.main.humidity}%`;

        wind.innerText =
            `${data.wind.speed} km/h`;

        const weatherMain =
            data.weather[0].main;
        
        feelsLike.innerText = `Feels like: ${Math.round(data.main.feels_like)}°C`;

        if (weatherMain === "Clouds") {
            weatherIcon.innerHTML = "☁️";
        }

        else if (weatherMain === "Rain") {
            weatherIcon.innerHTML = "🌧️";
        }

        else if (weatherMain === "Clear") {
            weatherIcon.innerHTML = "☀️";
        }

        else if (weatherMain === "Snow") {
            weatherIcon.innerHTML = "❄️";
        }

        else if (weatherMain === "Thunderstorm") {
            weatherIcon.innerHTML = "⛈️";
        }

        else {
            weatherIcon.innerHTML = "🌤️";
        }
    }

    catch (error) {
        console.log(error);
        alert("Failed to fetch weather data");
    }
}

searchBtn.addEventListener("click", () => {
    if (cityInput.value.trim() !== "") {
        getWeather(cityInput.value);
    }
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather(cityInput.value);
    }
});

getWeather("Lucknow");
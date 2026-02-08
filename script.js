const apiKey = "8278619f792dc25973262061a1bb1625";

function getWeather() {
    const city = document.getElementById("cityInput").value;
    const currentDiv = document.getElementById("currentWeather");
    const forecastDiv = document.getElementById("forecast");

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    currentDiv.innerHTML = `<p class="loading">Fetching weather data...</p>`;
    forecastDiv.innerHTML = "";

    const currentURL =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const forecastURL =
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

    fetch(currentURL)
        .then(res => res.json())
        .then(data => showCurrentWeather(data))
        .catch(() => {
            currentDiv.innerHTML = `<p>Unable to fetch weather</p>`;
        });

    fetch(forecastURL)
        .then(res => res.json())
        .then(data => showForecast(data))
        .catch(() => {
            forecastDiv.innerHTML = `<p>Error loading forecast</p>`;
        });
}

function showCurrentWeather(data) {
    const div = document.getElementById("currentWeather");
    const icon = data.weather[0].icon;

    div.innerHTML = `
        <h3>${data.name}</h3>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
        <div class="temp">${Math.round(data.main.temp)}°C</div>
        <div class="desc">${data.weather[0].description}</div>
        <p>Humidity: ${data.main.humidity}%</p>
    `;
}

function showForecast(data) {
    const forecastDiv = document.getElementById("forecast");

    for (let i = 0; i < data.list.length; i += 8) {
        const day = data.list[i];
        const icon = day.weather[0].icon;
        const date = day.dt_txt.split(" ")[0];

        const div = document.createElement("div");
        div.innerHTML = `
            <p>${date}</p>
            <img src="https://openweathermap.org/img/wn/${icon}.png">
            <p><strong>${Math.round(day.main.temp)}°C</strong></p>
            <p>${day.weather[0].main}</p>
        `;

        forecastDiv.appendChild(div);
    }
}
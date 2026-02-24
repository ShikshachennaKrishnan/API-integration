const apiKey = "048942e67738c1fe3cb827b65f9349ca";

function getWeather() {

    const city = document.getElementById("city").value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => {

            if (data.cod !== 200) {
                alert("City not found!");
                return;
            }

            document.getElementById("weatherCard").style.display = "block";

            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temperature").innerText = data.main.temp + " °C";
            document.getElementById("description").innerText = data.weather[0].description;
            document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";

            const iconCode = data.weather[0].icon;
            document.getElementById("weatherIcon").src =
                `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

            changeBackground(data.weather[0].main);
        })
        .catch(() => {
            alert("Error fetching weather data!");
        });
}


// 🌈 Dynamic Background Change
function changeBackground(weatherType) {

    if (weatherType.includes("Cloud")) {
        document.body.style.background = "linear-gradient(135deg, #757f9a, #d7dde8)";
    }
    else if (weatherType.includes("Rain")) {
        document.body.style.background = "linear-gradient(135deg, #314755, #26a0da)";
    }
    else if (weatherType.includes("Clear")) {
        document.body.style.background = "linear-gradient(135deg, #f7971e, #ffd200)";
    }
    else {
        document.body.style.background = "linear-gradient(135deg, #4facfe, #00f2fe)";
    }
}

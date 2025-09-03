const apiKey = "d10211f50586ce16f772eed2a362834c"; // apna OpenWeather API key dalna
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();

    document.getElementById("city-name").textContent = data.name;
    document.getElementById("temperature").textContent =
      Math.round(data.main.temp) + "°C";
    document.getElementById("condition").textContent =
      data.weather[0].description;
    document.getElementById("humidity").textContent =
      "Humidity: " + data.main.humidity + "%";
    document.getElementById("wind").textContent =
      "Wind Speed: " + data.wind.speed + " km/h";

    const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    document.getElementById("weather-icon").src = icon;

    document.getElementById("error").textContent = "";

    // 🔥 Dynamic Background according to weather
    setBackground(data.weather[0].main.toLowerCase());
  } catch (error) {
    document.getElementById("error").textContent = error.message;
  }
}

function setBackground(condition) {
  let imageUrl = "";

  if (condition.includes("cloud")) {
    imageUrl = "https://media.istockphoto.com/id/912014918/photo/blue-sky-with-cloud-background.jpg?s=612x612&w=0&k=20&c=BOrf4OSY6LFUIv4eAmMbmch28f-nCCUAlnGMdF9ichQ=";
  } else if (condition.includes("rain")) {
    imageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4nSa41OzrZ8S6JsApFoOVqEsFVzsN1wAASQ&s";
  } else if (condition.includes("clear")) {
    imageUrl = "https://www.shutterstock.com/image-vector/sun-blue-sky-bright-warm-600nw-2472495899.jpg";
  } else if (condition.includes("snow")) {
    imageUrl = "https://st2.depositphotos.com/1363168/9872/i/950/depositphotos_98723840-stock-photo-winter-background-with-snowy-weather.jpg";
  } else if (condition.includes("night")) {
    imageUrl = "https://plus.unsplash.com/premium_photo-1711255562040-ce0f983065d9?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGFyayUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
  }else {
    imageUrl = "https://images.unsplash.com/photo-1502082553048-f009c37129b9";
  }

  document.body.style.backgroundImage = `url(${imageUrl})`;
}

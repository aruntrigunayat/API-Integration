async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "5c7d14666616717f8ea4aff500f3efc3"; // Get from openweathermap.org
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === 200) {
      document.getElementById("weatherResult").innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>🌡️ Temperature: ${data.main.temp}°C</p>
        <p>☁️ Weather: ${data.weather[0].main}</p>
        <p>💨 Wind: ${data.wind.speed} m/s</p>
      `;
    } else {
      document.getElementById("weatherResult").innerText = "City not found.";
    }
  } catch (error) {
    document.getElementById("weatherResult").innerText = "Error fetching data.";
  }
}

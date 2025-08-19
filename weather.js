async function getWeather() {
  const city = document.getElementById('cityInput').value;
  if (!city) return;
  const apiKey = 'your_api_key_here'; // Replace with OpenWeather API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const response = await fetch(url);
  const data = await response.json();
  if (data.cod === 200) {
    document.getElementById('result').innerHTML = 
      `${data.name}: ${data.main.temp}°C, ${data.weather[0].description}`;
  } else {
    document.getElementById('result').innerHTML = "City not found.";
  }
}

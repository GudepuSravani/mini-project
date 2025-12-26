document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("search-btn").addEventListener("click", function () {
    const city = document.getElementById("city-input").value;

    if (city.trim() === "") {
      alert("Please enter a city name.");
      return;
    }

    // Dummy weather info for now
    document.getElementById("city-name").textContent = city;
    document.getElementById("temperature").textContent = "26°C";
    document.getElementById("description").textContent = "Partly Cloudy";
    document.getElementById("humidity").textContent = "Humidity: 60%";
    document.getElementById("wind-speed").textContent = "Wind: 12 km/h";

    // Optional theme change
    document.body.className = "cloudy";
  });
});
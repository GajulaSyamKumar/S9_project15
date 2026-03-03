import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const [weather, setWeather] = useState(null);
  const navigate = useNavigate();

  const [cityInput, setCityInput] = useState("");
  const [cityName, setCityName] = useState("India"); // Default
  const [loading, setLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");
  const [countries, setCountries] = useState([]);

  const fetchWeatherByCity = async (city) => {
    setLoading(true);
    setWeatherError("");
    try {
      // 1. Geocode the city name to get lat/lon
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setWeatherError("City not found.");
        setWeather(null);
        setLoading(false);
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];
      setCityName(`${name}, ${country}`);

      // 2. Fetch the weather for the coordinates
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();
      setWeather(weatherData.current_weather);
    } catch (err) {
      setWeatherError("Failed to fetch weather data.");
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name")
      .then(res => res.json())
      .then(data => {
        const sorted = data.map(c => c.name.common).sort();
        setCountries(sorted);
      })
      .catch(err => console.error("Error fetching countries:", err));

    fetchWeatherByCity("India");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (cityInput.trim()) {
      fetchWeatherByCity(cityInput);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <>
      <nav className="navbar navbar-dark bg-primary px-3">
        <span className="navbar-brand">User Dashboard</span>
        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>
      </nav>

      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "80vh" }}
      >
        <div className="card p-4 shadow-lg text-center" style={{ width: "400px" }}>
          <h3>Weather Report</h3>

          <form onSubmit={handleSearch} className="d-flex gap-2 mb-4">
            <input
              type="text"
              list="countriesList"
              className="form-control"
              placeholder="Search or select a country..."
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
            />
            <datalist id="countriesList">
              {countries.map((country, idx) => (
                <option key={idx} value={country} />
              ))}
            </datalist>
            <button type="submit" className="btn btn-primary">Search</button>
          </form>

          {loading ? (
            <p>Loading...</p>
          ) : weatherError ? (
            <p className="text-danger">{weatherError}</p>
          ) : weather ? (
            <>
              <h4 className="mb-3 text-info">{cityName}</h4>
              <h5>Temperature: {weather.temperature}°C</h5>
              <p>Wind Speed: {weather.windspeed} km/h</p>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}

export default UserDashboard;
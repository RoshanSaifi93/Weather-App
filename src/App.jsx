import { useState } from "react";
import Search from "./components/Search";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

const App = () => {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const fetchWeather = (city) => {
    setError("");
    setWeather(null);
    setLoading(true);

    setTimeout(() => {
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${
          import.meta.env.VITE_WEATHER_API_KEY
        }`
      )
        .then((res) => {
          if (!res.ok) {
            throw new Error("City not found");
          }
          return res.json();
        })
        .then((data) => {
          setWeather(data);
          setLoading(false);
        })
        .catch(() => {
          setError("City not found");
          setLoading(false);
        });
    }, 1000);
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeatherByCoords(latitude, longitude);
      },
      () => {
        alert("Location access denied");
        setLoading(false);
      }
    );
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${
        import.meta.env.VITE_WEATHER_API_KEY
      }`
    );

    const data = await res.json();
    setWeather(data);
    setError("");
    setLoading(false);
  };

  return (
    <>
      <div className={`app ${darkMode ? "dark" : ""}`}>
          <div className="app-header">
        <h1>Weather App 🌤️</h1>

        <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>
        <Search onSearch={fetchWeather} />

        <div className="card">
          {loading && <div className="loader"></div>}

          {error && <p className="error">{error}</p>}
          {weather && !loading && <WeatherCard weather={weather} />}

          <div className="card-footer">
            <button onClick={getCurrentLocation}>
              📍 Use Current Location
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;

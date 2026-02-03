import React, { useState } from "react";


const Weather = () => {
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isDay, setIsDay] = useState(true);

  const api = {
    key: "e9449fd6a15cae751d3dd0334e43314b",
    base: "https://api.openweathermap.org/data/2.5/weather",
  };

  const getWeather = async () => {
    if (!search.trim()) {
      setError("Please enter a city name");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${api.base}?q=${search}&appid=${api.key}&units=metric`,
      );

      if (!response.ok) throw new Error("City not found");

      const data = await response.json();
      setWeather(data);

      // Auto day/night detection
      const now = data.dt;
      setIsDay(now >= data.sys.sunrise && now < data.sys.sunset);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleTheme = () => setIsDay(!isDay);

  return (
    <div className={`app ${isDay ? "day" : "night"}`}>
      <div className="weather-card">
        {/* 🌞🌙 Animated Theme Switch */}
        <div className="theme-switch" onClick={toggleTheme}>
          <div className={`switch ${isDay ? "day" : "night"}`}>
            <span className="icon sun">☀️</span>
            <span className="icon moon">🌙</span>
            <div className="knob"></div>
          </div>
        </div>

        <h2>Weather App</h2>

        <input
          type="text"
          placeholder="Enter city name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && getWeather()}
        />

        <button className="search-btn" onClick={getWeather} disabled={loading}>
          {loading ? "Loading..." : "Search"}
        </button>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="result">
            <h3>
              {weather.name}, {weather.sys.country}
            </h3>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather"
            />

            <p className="temp">{Math.round(weather.main.temp)}°C</p>
            <p className="desc">{weather.weather[0].description}</p>
            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>🌬 Wind: {weather.wind.speed} m/s</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;

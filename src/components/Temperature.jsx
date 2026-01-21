import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Temperature = () => {
  const [temp, setTemp] = useState(null);
  const [city, setCity] = useState("New York");
  const [inputCity, setInputCity] = useState("");
  const [weatherCode, setWeatherCode] = useState(null);

  const fetchWeather = (cityName) => {
    axios
      .get("https://geocoding-api.open-meteo.com/v1/search", {
        params: { name: cityName, count: 1 },
      })
      .then((res) => {
        const { latitude, longitude } = res.data.results[0];
        return axios.get("https://api.open-meteo.com/v1/forecast", {
          params: {
            latitude,
            longitude,
            current_weather: true,
          },
        });
      })
      .then((res) => {
        setTemp(res.data.current_weather.temperature);
        setCity(cityName);
        setWeatherCode(res.data.current_weather.weathercode); // weather condition
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  // Backgrounds based on weather code
  const getBackgroundImage = () => {
    if (weatherCode === null) {
      return "url('https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=1600&q=80')";
    }
    if (weatherCode === 0) {
      return "url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1600&q=80')"; // clear sky
    }
    if (weatherCode >= 1 && weatherCode <= 3) {
      return "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80')"; // cloudy
    }
    if (weatherCode >= 45 && weatherCode <= 67) {
      return "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80')"; // fog/rain
    }
    if (weatherCode >= 71 && weatherCode <= 77) {
      return "url('https://images.unsplash.com/photo-1606761568499-6b5f6a8f8d1a?auto=format&fit=crop&w=1600&q=80')"; // snow
    }
    return "url('https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=1600&q=80')";
  };

  // Weather icon
  const getWeatherIcon = () => {
    if (weatherCode === null) return "🌍";
    if (weatherCode === 0) return "☀️";
    if (weatherCode >= 1 && weatherCode <= 3) return "☁️";
    if (weatherCode >= 45 && weatherCode <= 67) return "🌧️";
    if (weatherCode >= 71 && weatherCode <= 77) return "❄️";
    return "🌡️";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: getBackgroundImage(),
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Poppins, sans-serif",
        color: "#fff",
        padding: "20px",
      }}
    >
      {/* Navigation */}
      <nav style={{ marginBottom: "20px" }}>
        <Link
          to="/"
          style={{
            marginRight: "15px",
            color: "#fff",
            textDecoration: "none",
            fontWeight: "600",
          }}
        >
          Main Page
        </Link>
        <Link
          to="/temperature"
          style={{
            color: "#fff",
            textDecoration: "none",
            fontWeight: "600",
          }}
        >
          Weather Page
        </Link>
      </nav>

      {/* Search Box */}
      <div style={{ marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="Enter city name"
          value={inputCity}
          onChange={(e) => setInputCity(e.target.value)}
          style={{
            width: "280px",
            height: "40px",
            fontSize: "16px",
            padding: "8px 12px",
            border: "2px solid #4CAF50",
            borderRadius: "6px",
            backgroundColor: "#f0f8ff",
            color: "#333",
            marginRight: "10px",
          }}
        />
        <button
          onClick={() => fetchWeather(inputCity)}
          style={{
            height: "40px",
            padding: "0 15px",
            fontSize: "16px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          Search
        </button>
      </div>

      {/* Weather Card */}
      <div
        style={{
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(12px)",
          padding: "40px",
          borderRadius: "15px",
          textAlign: "center",
          boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
          maxWidth: "500px",
          width: "100%",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>
          {getWeatherIcon()} {temp !== null ? `${temp} °C` : "Loading..."}
        </h1>
        <h2 style={{ margin: "0", fontWeight: "400" }}>Temperature in {city}</h2>
      </div>
    </div>
  );
};

export default Temperature;
import React, { useState, useEffect, useCallback } from 'react';
import WeatherService from './services/WeatherService';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import WeeklyForecast from './components/WeeklyForecast';
import WeatherChart from './components/WeatherChart';
import WeatherMap from './components/WeatherMap';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [location, setLocation] = useState({ lat: null, lon: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const fetchWeatherData = useCallback(async (lat, lon, cityName = null) => {
    try {
      setLoading(true);
      setError('');
      
      const [current, forecast] = await Promise.all([
        WeatherService.getCurrentWeather(lat, lon, cityName),
        WeatherService.getForecast(lat, lon, cityName)
      ]);
      
      setWeatherData(current);
      setForecastData(forecast);
      
      if (!location.lat && !location.lon) {
        setLocation({ lat: current.coord.lat, lon: current.coord.lon });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [location.lat, location.lon]);

  useEffect(() => {
    getUserLocation();
  }, []);

  useEffect(() => {
    if (location.lat && location.lon) {
      fetchWeatherData(location.lat, location.lon);
    }
  }, [location, fetchWeatherData]);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude
          });
        },
        (error) => {
          setError('Location access denied. Please search for a city.');
          setLoading(false);
        }
      );
    } else {
      setError('Geolocation not supported. Please search for a city.');
      setLoading(false);
    }
  };

  const handleCitySearch = (cityName) => {
    fetchWeatherData(null, null, cityName);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading weather data...</p>
      </div>
    );
  }

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <header className="header">
        <h1>Weather Dashboard</h1>
        <div className="header-controls">
          <SearchBar onSearch={handleCitySearch} />
          <button className="theme-toggle" onClick={toggleDarkMode}>
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {weatherData && (
        <main className="main-content">
          <div className="weather-grid">
            <CurrentWeather data={weatherData} />
            <WeatherMap lat={location.lat} lon={location.lon} />
          </div>
          
          <HourlyForecast data={forecastData} />
          <WeeklyForecast data={forecastData} />
          <WeatherChart data={forecastData} />
        </main>
      )}
    </div>
  );
}

export default App;

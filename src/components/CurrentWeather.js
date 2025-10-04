import React from 'react';
import WeatherService from '../services/WeatherService';
import LiveClock from './LiveClock';

const CurrentWeather = ({ data }) => {
  if (!data) return null;

  const {
    name,
    main: { temp, feels_like, humidity, pressure },
    weather: [{ description, icon }],
    wind: { speed },
    visibility,
    sys: { sunrise, sunset },
    timezone
  } = data;

  return (
    <div className="current-weather">
      <div className="weather-header">
        <h2>{name}</h2>
        <LiveClock timezone={timezone} cityName={name} />
        <div className="weather-main">
          <img 
            src={WeatherService.getWeatherIcon(icon)} 
            alt={description}
            className="weather-icon"
          />
          <div className="temperature">
            <span className="temp-value">{Math.round(temp)}°</span>
            <span className="temp-unit">C</span>
          </div>
        </div>
        <p className="weather-description">{description}</p>
        <p className="feels-like">Feels like {Math.round(feels_like)}°C</p>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="label">Humidity</span>
          <span className="value">{humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="label">Wind Speed</span>
          <span className="value">{speed} m/s</span>
        </div>
        <div className="detail-item">
          <span className="label">Pressure</span>
          <span className="value">{pressure} hPa</span>
        </div>
        <div className="detail-item">
          <span className="label">Visibility</span>
          <span className="value">{(visibility / 1000).toFixed(1)} km</span>
        </div>
        <div className="detail-item">
          <span className="label">Sunrise</span>
          <span className="value">{WeatherService.formatTime(sunrise)}</span>
        </div>
        <div className="detail-item">
          <span className="label">Sunset</span>
          <span className="value">{WeatherService.formatTime(sunset)}</span>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;

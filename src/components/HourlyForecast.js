import React from 'react';
import WeatherService from '../services/WeatherService';

const HourlyForecast = ({ data }) => {
  if (!data?.list) return null;

  const hourlyData = data.list.slice(0, 8);

  return (
    <div className="hourly-forecast">
      <h3>Hourly Forecast</h3>
      <div className="hourly-list">
        {hourlyData.map((item, index) => (
          <div key={index} className="hourly-item">
            <div className="hour">
              {index === 0 ? 'Now' : WeatherService.formatTime(item.dt)}
            </div>
            <img 
              src={WeatherService.getWeatherIcon(item.weather[0].icon)}
              alt={item.weather[0].description}
              className="hourly-icon"
            />
            <div className="hourly-temp">{Math.round(item.main.temp)}°</div>
            <div className="hourly-desc">{item.weather[0].main}</div>
            <div className="hourly-wind">{item.wind.speed} m/s</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;

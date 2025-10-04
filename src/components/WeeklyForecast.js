import React from 'react';
import WeatherService from '../services/WeatherService';

const WeeklyForecast = ({ data }) => {
  if (!data?.list) return null;

  // Group by day and get daily data
  const dailyData = data.list.reduce((acc, item) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!acc[date]) {
      acc[date] = {
        date: item.dt,
        temps: [],
        weather: item.weather[0],
        humidity: item.main.humidity,
        wind: item.wind.speed
      };
    }
    acc[date].temps.push(item.main.temp);
    return acc;
  }, {});

  const weeklyForecast = Object.values(dailyData).slice(0, 7).map(day => ({
    ...day,
    maxTemp: Math.max(...day.temps),
    minTemp: Math.min(...day.temps)
  }));

  return (
    <div className="weekly-forecast">
      <h3>7-Day Forecast</h3>
      <div className="weekly-list">
        {weeklyForecast.map((day, index) => (
          <div key={index} className="weekly-item">
            <div className="day-name">
              {index === 0 ? 'Today' : WeatherService.formatDate(day.date)}
            </div>
            <img 
              src={WeatherService.getWeatherIcon(day.weather.icon)}
              alt={day.weather.description}
              className="weekly-icon"
            />
            <div className="weekly-desc">{day.weather.main}</div>
            <div className="temp-range">
              <span className="max-temp">{Math.round(day.maxTemp)}°</span>
              <span className="min-temp">{Math.round(day.minTemp)}°</span>
            </div>
            <div className="weekly-details">
              <span>💧 {day.humidity}%</span>
              <span>💨 {day.wind.toFixed(1)} m/s</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyForecast;

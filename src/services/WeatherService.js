import axios from 'axios';

const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY || 'bd5e378503939ddaee76f12ad7a97608';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

class WeatherService {
  static async getCurrentWeather(lat, lon, city) {
    try {
      let url = `${BASE_URL}/weather?appid=${API_KEY}&units=metric`;
      
      if (city) {
        url += `&q=${encodeURIComponent(city)}`;
      } else {
        url += `&lat=${lat}&lon=${lon}`;
      }
      
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error('City not found. Please check the spelling.');
      }
      throw new Error('Failed to fetch weather data. Please try again.');
    }
  }

  static async getForecast(lat, lon, city) {
    try {
      let url = `${BASE_URL}/forecast?appid=${API_KEY}&units=metric`;
      
      if (city) {
        url += `&q=${encodeURIComponent(city)}`;
      } else {
        url += `&lat=${lat}&lon=${lon}`;
      }
      
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error('City not found. Please check the spelling.');
      }
      throw new Error('Failed to fetch forecast data. Please try again.');
    }
  }

  static getWeatherIcon(iconCode) {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }

  static formatTime(timestamp) {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  static formatDate(timestamp) {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  }
}

export default WeatherService;

# Weather Dashboard

A modern, responsive weather dashboard built with React that displays real-time weather data, forecasts, and interactive visualizations.

## Features

- **Real-time Weather Data**: Current weather conditions with temperature, humidity, wind speed, and more
- **Location-based**: Automatic geolocation detection with manual city search fallback
- **Forecasts**: Hourly (24-hour) and weekly (7-day) weather forecasts
- **Interactive Charts**: Temperature and humidity trends using Chart.js
- **Interactive Map**: Location display using Leaflet and OpenStreetMap
- **Weather Alerts**: Display weather warnings when available
- **Responsive Design**: Mobile-friendly interface
- **Dark/Light Mode**: Toggle between themes
- **Error Handling**: Graceful handling of API errors and invalid inputs

## Tech Stack

- React 18
- OpenWeather API
- Chart.js & react-chartjs-2
- Leaflet & react-leaflet
- Axios for API calls
- CSS3 with modern styling

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd weather-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get OpenWeather API Key**
   - Sign up at [OpenWeatherMap](https://openweathermap.org/api)
   - Get your free API key

4. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your API key:
   ```
   REACT_APP_OPENWEATHER_API_KEY=your_actual_api_key_here
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

1. **Location Access**: Allow location access for automatic weather detection
2. **Manual Search**: Use the search bar to find weather for any city
3. **Theme Toggle**: Click the sun/moon icon to switch between light and dark modes
4. **Interactive Elements**: 
   - Hover over chart points for detailed data
   - Click map marker for location details
   - Scroll through hourly forecasts

## API Integration

The app uses the OpenWeather API for:
- Current weather data (`/weather` endpoint)
- 5-day forecast data (`/forecast` endpoint)
- Weather icons and conditions

## Components Structure

```
src/
├── components/
│   ├── CurrentWeather.js    # Current weather display
│   ├── HourlyForecast.js    # 24-hour forecast
│   ├── WeeklyForecast.js    # 7-day forecast
│   ├── WeatherChart.js      # Chart.js visualizations
│   ├── WeatherMap.js        # Leaflet map component
│   └── SearchBar.js         # City search functionality
├── services/
│   └── WeatherService.js    # API calls and data formatting
├── App.js                   # Main application component
├── App.css                  # Styling
└── index.js                 # Entry point
```

## Features in Detail

### Geolocation
- Automatic detection of user's location
- Fallback to manual search if location access is denied

### Weather Data
- Temperature (current, feels like, min/max)
- Humidity, pressure, visibility
- Wind speed and direction
- Sunrise/sunset times
- Weather conditions and descriptions

### Visualizations
- Temperature trends over 24 hours
- Humidity levels chart
- Interactive tooltips and legends

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface
- Optimized for various screen sizes

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

MIT License

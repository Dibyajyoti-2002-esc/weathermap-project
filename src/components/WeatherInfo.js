import React from 'react';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Eye, 
  Gauge,
  Sunrise,
  Sunset
} from 'lucide-react';

const WeatherInfo = ({ weatherData, location }) => {
  if (!weatherData) return null;

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getWeatherIcon = (weatherId) => {
    if (weatherId >= 200 && weatherId < 300) return '⛈️'; // Thunderstorm
    if (weatherId >= 300 && weatherId < 400) return '🌧️'; // Drizzle
    if (weatherId >= 500 && weatherId < 600) return '🌧️'; // Rain
    if (weatherId >= 600 && weatherId < 700) return '❄️'; // Snow
    if (weatherId >= 700 && weatherId < 800) return '🌫️'; // Atmosphere
    if (weatherId === 800) return '☀️'; // Clear
    if (weatherId >= 801 && weatherId < 900) return '☁️'; // Clouds
    return '🌤️'; // Default
  };

  return (
    <div className="weather-info">
      <h3>
        {getWeatherIcon(weatherData.weather[0].id)} {weatherData.name}
      </h3>
      
      <div className="weather-details">
        <div className="weather-detail">
          <span>Temperature</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Thermometer size={16} />
            {Math.round(weatherData.main.temp)}°C
          </span>
        </div>
        
        <div className="weather-detail">
          <span>Feels Like</span>
          <span>{Math.round(weatherData.main.feels_like)}°C</span>
        </div>
        
        <div className="weather-detail">
          <span>Humidity</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Droplets size={16} />
            {weatherData.main.humidity}%
          </span>
        </div>
        
        <div className="weather-detail">
          <span>Wind Speed</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Wind size={16} />
            {Math.round(weatherData.wind.speed)} m/s
          </span>
        </div>
        
        <div className="weather-detail">
          <span>Pressure</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Gauge size={16} />
            {weatherData.main.pressure} hPa
          </span>
        </div>
        
        <div className="weather-detail">
          <span>Visibility</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Eye size={16} />
            {(weatherData.visibility / 1000).toFixed(1)} km
          </span>
        </div>
        
        {weatherData.sys && (
          <>
            <div className="weather-detail">
              <span>Sunrise</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sunrise size={16} />
                {formatTime(weatherData.sys.sunrise)}
              </span>
            </div>
            
            <div className="weather-detail">
              <span>Sunset</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sunset size={16} />
                {formatTime(weatherData.sys.sunset)}
              </span>
            </div>
          </>
        )}
        
        <div className="weather-detail">
          <span>Description</span>
          <span style={{ 
            textTransform: 'capitalize',
            color: '#667eea',
            fontWeight: '600'
          }}>
            {weatherData.weather[0].description}
          </span>
        </div>
      </div>
    </div>
  );
};

export default WeatherInfo;

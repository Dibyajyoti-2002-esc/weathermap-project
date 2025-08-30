import React, { useState, useEffect } from 'react';
import WeatherMap from './components/WeatherMap';
import SearchBar from './components/SearchBar';
import WeatherInfo from './components/WeatherInfo';
import { fetchWeatherData } from './services/weatherService';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = async (query) => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchWeatherData(query);
      setWeatherData(data);
      setSearchQuery(query);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Get user's current location on component mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const data = await fetchWeatherData(`${latitude},${longitude}`);
            setWeatherData(data);
          } catch (err) {
            console.error('Failed to get weather for current location:', err);
          }
        },
        (err) => {
          console.error('Geolocation error:', err);
        }
      );
    }
  }, []);

  return (
    <div className="weather-app">
      <header className="weather-header">
        <h1>🌤️ Weather Map</h1>
        <p>Explore weather conditions around the world</p>
      </header>
      
      <main className="weather-content">
        <SearchBar onSearch={handleSearch} />
        
        {error && <div className="error">{error}</div>}
        
        <div className="map-section">
          <WeatherMap 
            weatherData={weatherData}
            loading={loading}
          />
          
          {weatherData && (
            <WeatherInfo 
              weatherData={weatherData}
              location={searchQuery}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;

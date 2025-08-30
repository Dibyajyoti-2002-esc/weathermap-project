import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const WeatherMap = ({ weatherData, loading }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    // Initialize map if it doesn't exist
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView([0, 0], 2);
      
          // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: ''  // Removed attribution to clean up the map
    }).addTo(mapInstanceRef.current);
    }

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (weatherData && weatherData.coord && mapInstanceRef.current) {
      const { lat, lon } = weatherData.coord;
      
      // Remove existing marker
      if (markerRef.current) {
        mapInstanceRef.current.removeLayer(markerRef.current);
      }

      // Add new marker
      markerRef.current = L.marker([lat, lon])
        .addTo(mapInstanceRef.current)
        .bindPopup(`
          <div style="text-align: center;">
            <h3 style="margin: 0 0 10px 0; color: #333;">${weatherData.name}</h3>
            <p style="margin: 5px 0; font-size: 18px; font-weight: bold; color: #667eea;">
              ${Math.round(weatherData.main.temp)}°C
            </p>
            <p style="margin: 5px 0; color: #666;">
              ${weatherData.weather[0].description}
            </p>
          </div>
        `);

      // Center map on the location
      mapInstanceRef.current.setView([lat, lon], 10);
    }
  }, [weatherData]);

  if (loading) {
    return (
      <div className="map-container">
        <div className="loading">
          <div>Loading weather data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="map-container" ref={mapRef}></div>
  );
};

export default WeatherMap;

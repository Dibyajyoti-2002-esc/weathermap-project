// Open-Meteo integration (no API key required)
// Docs: https://open-meteo.com/

const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

const mapWeatherCodeToDescription = (code) => {
  // Based on: https://open-meteo.com/en/docs#latitude=52.52&longitude=13.41&hourly=weather_code
  const table = {
    0: 'clear sky',
    1: 'mainly clear',
    2: 'partly cloudy',
    3: 'overcast',
    45: 'fog',
    48: 'depositing rime fog',
    51: 'light drizzle',
    53: 'moderate drizzle',
    55: 'dense drizzle',
    56: 'light freezing drizzle',
    57: 'dense freezing drizzle',
    61: 'slight rain',
    63: 'moderate rain',
    65: 'heavy rain',
    66: 'light freezing rain',
    67: 'heavy freezing rain',
    71: 'slight snow',
    73: 'moderate snow',
    75: 'heavy snow',
    77: 'snow grains',
    80: 'slight rain showers',
    81: 'moderate rain showers',
    82: 'violent rain showers',
    85: 'slight snow showers',
    86: 'heavy snow showers',
    95: 'thunderstorm',
    96: 'thunderstorm with slight hail',
    99: 'thunderstorm with heavy hail'
  };
  return table[code] ?? 'unknown conditions';
};

const parseIsoToUnixSeconds = (isoString) => Math.floor(new Date(isoString).getTime() / 1000);

const normalizeToOpenWeatherShape = ({
  name,
  latitude,
  longitude,
  current,
  daily
}) => {
  const description = mapWeatherCodeToDescription(current.weather_code);

  return {
    name: name || 'Selected location',
    coord: { lat: latitude, lon: longitude },
    main: {
      temp: current.temperature_2m,
      feels_like: current.temperature_2m,
      humidity: current.relative_humidity_2m,
      pressure: current.pressure_msl
    },
    wind: {
      speed: current.wind_speed_10m
    },
    visibility: typeof current.visibility === 'number' ? current.visibility : undefined,
    weather: [
      {
        id: current.weather_code,
        description
      }
    ],
    sys: daily && daily.sunrise && daily.sunset ? {
      sunrise: parseIsoToUnixSeconds(daily.sunrise[0]),
      sunset: parseIsoToUnixSeconds(daily.sunset[0])
    } : undefined
  };
};

export const fetchWeatherData = async (query) => {
  try {
    const isCoordinates = query.includes(',') && !isNaN(query.split(',')[0]) && !isNaN(query.split(',')[1]);

    let latitude;
    let longitude;
    let resolvedName = '';

    if (isCoordinates) {
      const [latStr, lonStr] = query.split(',');
      latitude = parseFloat(latStr);
      longitude = parseFloat(lonStr);
      resolvedName = 'Selected location';
    } else {
      const geoUrl = `${GEOCODE_URL}?name=${encodeURIComponent(query)}&count=1`;
      const geoRes = await fetch(geoUrl);
      if (!geoRes.ok) {
        throw new Error('Geocoding service error');
      }
      const geo = await geoRes.json();
      if (!geo.results || geo.results.length === 0) {
        throw new Error('Location not found. Please check the city name or coordinates.');
      }
      const first = geo.results[0];
      latitude = first.latitude;
      longitude = first.longitude;
      resolvedName = [first.name, first.admin1, first.country].filter(Boolean).join(', ');
    }

    const currentParams = [
      'temperature_2m',
      'relative_humidity_2m',
      'pressure_msl',
      'wind_speed_10m',
      'visibility',
      'weather_code'
    ].join(',');

    const forecastUrl = `${FORECAST_URL}?latitude=${latitude}&longitude=${longitude}&current=${currentParams}&daily=sunrise,sunset&timezone=auto`;
    const weatherRes = await fetch(forecastUrl);
    if (!weatherRes.ok) {
      throw new Error('Weather service error');
    }
    const weatherJson = await weatherRes.json();

    const normalized = normalizeToOpenWeatherShape({
      name: resolvedName,
      latitude,
      longitude,
      current: weatherJson.current || {},
      daily: weatherJson.daily || {}
    });

    return normalized;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};

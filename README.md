# 🌤️ Weather Map React App

A beautiful and interactive weather map application built with React, featuring real-time weather data and an interactive map interface.

## ✨ Features

- **Interactive Map**: Built with Leaflet.js for smooth map navigation
- **Real-time Weather Data**: Fetches current weather information from OpenWeatherMap API
- **Location Search**: Search by city name or coordinates
- **Current Location**: Automatically detects and shows weather for your current location
- **Responsive Design**: Beautiful UI that works on all devices
- **Weather Details**: Comprehensive weather information including temperature, humidity, wind, pressure, and more
- **Modern UI**: Glassmorphism design with smooth animations

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd weather-map-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get your OpenWeatherMap API key**
   - Go to [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Get your API key from the dashboard

4. **Configure the API key**
   - Open `src/services/weatherService.js`
   - Replace `'YOUR_API_KEY'` with your actual API key
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Open your browser**
   - Navigate to `http://localhost:3000`
   - Enjoy your weather map! 🌍

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks
- **Leaflet.js** - Interactive maps
- **OpenWeatherMap API** - Weather data
- **Lucide React** - Beautiful icons
- **CSS3** - Modern styling with glassmorphism effects

## 📱 Usage

### Searching for Weather
1. Enter a city name (e.g., "London", "New York")
2. Or enter coordinates (e.g., "40.7128,-74.0060")
3. Click the search button or press Enter

### Map Navigation
- **Zoom**: Use mouse wheel or +/- buttons
- **Pan**: Click and drag to move around
- **Weather Marker**: Click on the map marker to see weather details

### Current Location
The app automatically detects your location and shows weather data when you first load it.

## 🎨 Customization

### Styling
- Modify `src/index.css` for global styles
- Edit `src/App.css` for component-specific styles
- The app uses CSS custom properties for easy theming

### Weather Icons
- Weather icons are automatically selected based on OpenWeatherMap weather codes
- Customize the `getWeatherIcon` function in `WeatherInfo.js`

### Map Configuration
- Modify map settings in `WeatherMap.js`
- Change default zoom levels, tile providers, or marker styles

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (not recommended)

## 📁 Project Structure

```
weather-map-react/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── SearchBar.js
│   │   ├── WeatherMap.js
│   │   └── WeatherInfo.js
│   ├── services/
│   │   └── weatherService.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🌐 API Information

This app uses the **OpenWeatherMap Current Weather Data API**:
- **Endpoint**: `https://api.openweathermap.org/data/2.5/weather`
- **Free Tier**: 1,000 calls per day
- **Data**: Current weather, temperature, humidity, wind, pressure, visibility, sunrise/sunset

## 🚨 Important Notes

- **API Key**: Never commit your API key to version control
- **Rate Limits**: Be mindful of API call limits
- **CORS**: The OpenWeatherMap API supports CORS for browser requests
- **HTTPS**: Production builds should use HTTPS for geolocation to work

## 🤝 Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Submitting pull requests
- Improving documentation

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for weather data
- [Leaflet](https://leafletjs.com/) for interactive maps
- [React](https://reactjs.org/) for the amazing framework
- [Lucide](https://lucide.dev/) for beautiful icons

---

**Happy Weather Mapping! 🌤️🗺️**

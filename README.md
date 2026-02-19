# Professional Weather Dashboard

A modern, professional weather application built with React that provides comprehensive weather information using the Weatherstack API. Features a beautiful glass morphic UI design and real-time weather data for locations worldwide.

## 🌟 Features

### Core Weather Features
- **Current Weather** - Real-time weather conditions with detailed metrics
- **Weather Forecasts** - Up to 14-day weather forecasts with hourly breakdowns
- **Historical Weather** - Access historical weather data from 2008 onwards
- **Location Autocomplete** - Smart location search with suggestions
- **Marine Weather** - Specialized marine conditions including tides and swell data

### Advanced Features
- **Air Quality Monitoring** - Real-time air quality index and health recommendations
- **UV Index Tracking** - UV radiation levels with safety guidelines
- **Astronomical Data** - Sunrise, sunset, moon phase, and illumination
- **Geolocation Support** - Automatic location detection
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices

### UI/UX Features
- **Glass Morphic Design** - Modern, elegant glass morphism UI theme
- **Real-time Updates** - Live weather data with smooth animations
- **Interactive Components** - Expandable hourly details and intuitive navigation
- **Error Handling** - Comprehensive error states and user feedback
- **Loading States** - Professional loading indicators and smooth transitions

## 🚀 Technologies Used

### Frontend
- **React 18** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework with custom glass morphic theme
- **Lucide React** - Beautiful, consistent icon library
- **Date-fns** - Modern JavaScript date utility library

### API & Data
- **Weatherstack API** - Comprehensive weather data provider
- **Axios** - HTTP client with error handling and interceptors

### Development Tools
- **ESLint** - Code quality and consistency
- **PostCSS** - CSS processing and optimization
- **Autoprefixer** - Cross-browser compatibility

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm
- Weatherstack API key (sign up at [weatherstack.com](https://weatherstack.com))

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd weather-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API Key**
   - Open `src/services/weatherService.js`
   - Replace the placeholder API key with your Weatherstack API key:
   ```javascript
   const API_KEY = 'your_weatherstack_api_key_here';
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
weather-app/
├── public/
├── src/
│   ├── components/           # React components
│   │   ├── CurrentWeather.jsx
│   │   ├── WeatherForecast.jsx
│   │   ├── HistoricalWeather.jsx
│   │   ├── MarineWeather.jsx
│   │   ├── LocationSearch.jsx
│   │   └── ErrorBoundary.jsx
│   ├── hooks/               # Custom React hooks
│   │   └── useWeather.js
│   ├── services/            # API services
│   │   └── weatherService.js
│   ├── styles/              # CSS and styling
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles and Tailwind
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🔧 Configuration

### API Configuration
The Weatherstack API key is configured in `src/services/weatherService.js`:

```javascript
const API_KEY = 'your_api_key_here';
const BASE_URL = 'https://api.weatherstack.com';
```

### Styling Configuration
Custom glass morphic theme is defined in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      'glass': {
        'bg': 'rgba(255, 255, 255, 0.1)',
        'border': 'rgba(255, 255, 255, 0.2)',
        'text': 'rgba(255, 255, 255, 0.9)',
        'text-secondary': 'rgba(255, 255, 255, 0.7)',
      }
    }
  }
}
```

## 📱 Usage Guide

### Searching for Locations
1. **Manual Search**: Type any city name, postal code, or coordinates
2. **Autocomplete**: Select from intelligent location suggestions
3. **Current Location**: Use the "Current" button for automatic geolocation

### Weather Features
1. **Current Weather**: View real-time conditions, air quality, and astronomical data
2. **Forecasts**: Click on forecast cards to expand hourly details
3. **Historical Data**: Select dates from the past 30 days to view historical weather
4. **Marine Conditions**: Access tide information, wave height, and swell data

### Navigation
- Use the tab navigation to switch between different weather features
- Click on weather cards to expand detailed hourly information
- All components are fully responsive and touch-friendly

## 🎨 Design System

### Glass Morphic Theme
- **Background**: Gradient blue-cyan background with fixed attachment
- **Cards**: Semi-transparent glass effect with backdrop blur
- **Typography**: Clean, modern typography with proper hierarchy
- **Animations**: Smooth transitions and micro-interactions

### Color Palette
- **Primary**: Blue-cyan gradient background
- **Glass**: Semi-transparent white overlays
- **Text**: High-contrast white with secondary opacity levels
- **Accent**: Cyan highlights for interactive elements

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔌 API Integration

### Weatherstack Endpoints Used
- **Current Weather**: `/current` - Real-time weather data
- **Historical Weather**: `/historical` - Historical weather data
- **Weather Forecast**: `/forecast` - Weather forecasts
- **Marine Weather**: `/marine` - Marine-specific conditions
- **Location Autocomplete**: `/autocomplete` - Location suggestions

### Data Processing
- Comprehensive error handling with user-friendly messages
- Data formatting and validation
- Weather code translation to human-readable descriptions
- Unit conversion support (Metric, Scientific, Fahrenheit)

## 🚀 Build & Deployment

### Development
```bash
npm run dev          # Start development server
npm run lint         # Run ESLint
```

### Production
```bash
npm run build        # Build for production
npm run preview      # Preview production build
```

### Deployment Options
- **Vercel**: Deploy with zero configuration
- **Netlify**: Drag-and-drop deployment
- **GitHub Pages**: Static site hosting
- **Custom Server**: Use any static hosting service

## 🛠️ Development Guidelines

### Code Standards
- Use functional components with React hooks
- Follow ESLint configuration for code consistency
- Implement proper error boundaries and loading states
- Use semantic HTML5 elements

### Component Architecture
- Single responsibility principle
- Reusable UI components
- Custom hooks for business logic
- Props drilling minimization

### Performance Optimization
- Lazy loading for heavy components
- Debounced search functionality
- Optimized re-renders with proper dependency arrays
- Efficient API calls with caching strategies

## 🐛 Troubleshooting

### Common Issues

1. **API Key Errors**
   - Ensure your Weatherstack API key is valid
   - Check if you've exceeded your API quota
   - Verify the API key is correctly configured in `weatherService.js`

2. **Location Search Issues**
   - Try more specific location names
   - Use coordinates for precise locations
   - Check internet connectivity

3. **Styling Issues**
   - Ensure Tailwind CSS is properly configured
   - Check for CSS conflicts
   - Verify responsive design in different viewports

4. **Performance Issues**
   - Check API response times
   - Monitor network requests in browser dev tools
   - Ensure proper cleanup in useEffect hooks

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the [Weatherstack API Documentation](https://weatherstack.com/documentation)
- Review the troubleshooting section above

## 🙏 Acknowledgments

- [Weatherstack](https://weatherstack.com) for providing comprehensive weather APIs
- [Tailwind CSS](https://tailwindcss.com) for the utility-first CSS framework
- [Lucide](https://lucide.dev) for the beautiful icon set
- [Vite](https://vitejs.dev) for the fast development experience

---

Built with ❤️ using modern web technologies

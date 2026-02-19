import React, { useState } from 'react';
import { Search, Cloud, Clock, MapPin, Waves, History, Calendar } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import CurrentWeather from './components/CurrentWeather';
import WeatherForecast from './components/WeatherForecast';
import HistoricalWeather from './components/HistoricalWeather';
import MarineWeather from './components/MarineWeather';
import LocationSearch from './components/LocationSearch';
import ErrorBoundary from './components/ErrorBoundary';
import { useWeather } from './hooks/useWeather';

const App = () => {
  const [activeTab, setActiveTab] = useState('current');
  const [selectedLocation, setSelectedLocation] = useState('New York');
  const { loading, error, data, clearError, fetchCurrentWeather, fetchHistoricalWeather, fetchWeatherForecast, fetchMarineWeather } = useWeather();

  const tabs = [
    { id: 'current', label: 'Current Weather', icon: Cloud },
    { id: 'forecast', label: 'Forecast', icon: Calendar },
    { id: 'historical', label: 'Historical', icon: History },
    { id: 'marine', label: 'Marine', icon: Waves },
  ];

  const handleLocationSelect = async (location) => {
    setSelectedLocation(location);
    clearError();
    
    try {
      switch (activeTab) {
        case 'current':
          await fetchCurrentWeather(location);
          break;
        case 'forecast':
          await fetchWeatherForecast(location);
          break;
        case 'historical':
          // For historical, we'll use a default date (7 days ago)
          const date = new Date();
          date.setDate(date.getDate() - 7);
          await fetchHistoricalWeather(location, date.toISOString().split('T')[0]);
          break;
        case 'marine':
          // For marine weather, we need coordinates
          if (data?.location?.lat && data?.location?.lon) {
            await fetchMarineWeather(data.location.lat, data.location.lon);
          }
          break;
        default:
          await fetchCurrentWeather(location);
      }
    } catch (err) {
      // Error is already handled by the hook
    }
  };

  const handleTabChange = async (tabId) => {
    setActiveTab(tabId);
    clearError();
    
    if (selectedLocation) {
      await handleLocationSelect(selectedLocation);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-float">
            Weather Dashboard
          </h1>
          <p className="text-glass-text-secondary text-lg">
            Professional weather information with real-time data
          </p>
        </header>

        {/* Search Section */}
        <div className="mb-8">
          <LocationSearch 
            onLocationSelect={handleLocationSelect}
            defaultLocation={selectedLocation}
            loading={loading}
          />
        </div>

        {/* Error Display */}
        {error && (
          <div className="glass-morphism-card mb-6 p-4 border-red-400 text-red-200">
            <p className="flex items-center gap-2">
              <span className="text-red-400">⚠️</span>
              {error}
            </p>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="glass-morphism mb-8 p-2">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-cyan-500/30 border border-cyan-400 text-white'
                      : 'glass-button'
                  }`}
                >
                  <Icon size={18} />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="min-h-[400px]">
          {loading && (
            <div className="flex items-center justify-center py-20">
              <div className="loading-spinner w-16 h-16"></div>
            </div>
          )}

          {!loading && (
            <ErrorBoundary>
              {activeTab === 'current' && (
                <CurrentWeather 
                  data={data} 
                  location={selectedLocation}
                />
              )}
              {activeTab === 'forecast' && (
                <WeatherForecast 
                  data={data} 
                  location={selectedLocation}
                />
              )}
              {activeTab === 'historical' && (
                <HistoricalWeather 
                  data={data} 
                  location={selectedLocation}
                />
              )}
              {activeTab === 'marine' && (
                <MarineWeather 
                  data={data} 
                  location={selectedLocation}
                />
              )}
            </ErrorBoundary>
          )}

          {!loading && !data && !error && (
            <div className="glass-morphism-card p-12 text-center">
              <MapPin className="w-16 h-16 mx-auto mb-4 text-glass-text-secondary" />
              <h3 className="text-2xl font-semibold text-white mb-2">
                No Weather Data
              </h3>
              <p className="text-glass-text-secondary">
                Search for a location to see weather information
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-glass-text-secondary text-sm">
          <p>
            Powered by Weatherstack API | Professional Weather Dashboard
          </p>
        </footer>
      </div>
      <Analytics />
    </div>
  );
};

export default App;

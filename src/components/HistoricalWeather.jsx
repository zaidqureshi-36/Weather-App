import React, { useState } from 'react';
import { History, Calendar, Clock, Wind, Droplets, Eye, Thermometer, TrendingDown } from 'lucide-react';
import { format, subDays } from 'date-fns';

const HistoricalWeather = ({ data, location }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [showHourly, setShowHourly] = useState(false);

  // Generate date options for the last 30 days
  const generateDateOptions = () => {
    const dates = [];
    for (let i = 1; i <= 30; i++) {
      const date = subDays(new Date(), i);
      dates.push({
        value: format(date, 'yyyy-MM-dd'),
        label: format(date, 'EEEE, MMMM d, yyyy'),
        daysAgo: i === 1 ? 'Yesterday' : `${i} days ago`
      });
    }
    return dates;
  };

  const dateOptions = generateDateOptions();

  if (!data || !data.historical) {
    return (
      <div className="space-y-6">
        <div className="glass-morphism p-6">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <History size={24} />
            Historical Weather
          </h2>
          <p className="text-glass-text-secondary mb-4">
            View weather data from past dates
          </p>
          
          {/* Date Selection */}
          <div className="glass-morphism-card p-4">
            <label className="block text-glass-text mb-2">Select Date:</label>
            <select 
              className="glass-input w-full"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            >
              <option value="">Choose a date...</option>
              {dateOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label} ({option.daysAgo})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="glass-morphism-card p-8 text-center">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-xl font-semibold text-white mb-2">
            No Historical Data
          </h3>
          <p className="text-glass-text-secondary">
            Select a date to view historical weather information
          </p>
        </div>
      </div>
    );
  }

  const historicalData = data.historical;
  const dates = Object.keys(historicalData).sort();

  const getWeatherIcon = (hourlyData) => {
    return hourlyData?.weatherIcons?.[0] || null;
  };

  const getWeatherDescription = (hourlyData) => {
    return hourlyData?.weatherDescriptions?.[0] || 'Unknown';
  };

  const formatHour = (time) => {
    const hour = parseInt(time);
    if (hour === 0) return '12 AM';
    if (hour === 1200) return '12 PM';
    if (hour < 1200) {
      const h = Math.floor(hour / 100);
      return `${h} AM`;
    } else {
      const h = Math.floor(hour / 100) - 12;
      return `${h} PM`;
    }
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return format(date, 'EEEE, MMMM d, yyyy');
    } catch {
      return dateString;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-morphism p-6">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <History size={24} />
          Historical Weather
        </h2>
        <div className="text-glass-text-secondary">
          {data.location?.name || location} - Historical weather data
        </div>
      </div>

      {/* Date Selection */}
      <div className="glass-morphism-card p-4">
        <label className="block text-glass-text mb-2">Select Date:</label>
        <select 
          className="glass-input w-full"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        >
          <option value="">Choose a date...</option>
          {dateOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label} ({option.daysAgo})
            </option>
          ))}
        </select>
      </div>

      {/* Historical Data Display */}
      <div className="space-y-4">
        {dates.map((date) => {
          const dateData = historicalData[date];
          
          return (
            <div key={date} className="glass-morphism-card overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {formatDate(date)}
                    </h3>
                    <div className="text-glass-text-secondary text-sm">
                      {dateData.astro?.sunrise && dateData.astro?.sunset && (
                        <span>
                          🌅 {dateData.astro.sunrise} - 🌇 {dateData.astro.sunset}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">
                        {dateData.maxtemp}° / {dateData.mintemp}°
                      </div>
                      <div className="text-sm text-glass-text-secondary">
                        High / Low
                      </div>
                    </div>
                    {getWeatherIcon(dateData.hourly?.[0]) && (
                      <img 
                        src={getWeatherIcon(dateData.hourly[0])} 
                        alt={getWeatherDescription(dateData.hourly[0])}
                        className="w-16 h-16"
                      />
                    )}
                  </div>
                </div>

                {/* Historical Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Thermometer size={16} className="text-glass-text-secondary" />
                    <div>
                      <div className="text-sm text-glass-text-secondary">Avg Temp</div>
                      <div className="text-white font-medium">{dateData.avgtemp}°</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind size={16} className="text-glass-text-secondary" />
                    <div>
                      <div className="text-sm text-glass-text-secondary">Wind</div>
                      <div className="text-white font-medium">
                        {dateData.hourly?.[0]?.windSpeed || 'N/A'} {dateData.hourly?.[0]?.windDir || ''}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplets size={16} className="text-glass-text-secondary" />
                    <div>
                      <div className="text-sm text-glass-text-secondary">Humidity</div>
                      <div className="text-white font-medium">
                        {dateData.hourly?.[0]?.humidity || 'N/A'}%
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye size={16} className="text-glass-text-secondary" />
                    <div>
                      <div className="text-sm text-glass-text-secondary">UV Index</div>
                      <div className="text-white font-medium">{dateData.uvIndex}</div>
                    </div>
                  </div>
                </div>

                {/* Additional Historical Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  {dateData.totalsnow !== undefined && (
                    <div className="glass-morphism-card p-3">
                      <div className="text-sm text-glass-text-secondary">Snowfall</div>
                      <div className="text-white font-medium">{dateData.totalsnow} cm</div>
                    </div>
                  )}
                  {dateData.sunhour !== undefined && (
                    <div className="glass-morphism-card p-3">
                      <div className="text-sm text-glass-text-secondary">Sun Hours</div>
                      <div className="text-white font-medium">{dateData.sunhour} hrs</div>
                    </div>
                  )}
                  {dateData.astro?.moonPhase && (
                    <div className="glass-morphism-card p-3">
                      <div className="text-sm text-glass-text-secondary">Moon Phase</div>
                      <div className="text-white font-medium">{dateData.astro.moonPhase}</div>
                    </div>
                  )}
                </div>

                {/* Hourly Toggle */}
                <button
                  onClick={() => setShowHourly(!showHourly)}
                  className="flex items-center justify-center w-full gap-2 text-glass-text-secondary hover:text-white transition-colors duration-200"
                >
                  <TrendingDown size={16} className={`transform transition-transform duration-200 ${showHourly ? 'rotate-180' : ''}`} />
                  <span className="text-sm">
                    {showHourly ? 'Hide' : 'Show'} Hourly Details
                  </span>
                </button>
              </div>

              {/* Hourly Details */}
              {showHourly && dateData.hourly && (
                <div className="border-t border-glass-border p-6 bg-glass-bg/50">
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Clock size={18} />
                    Hourly Historical Data
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {dateData.hourly.map((hour, index) => (
                      <div key={`${hour.time}-${index}`} className="glass-morphism-card p-4">
                        <div className="text-center">
                          <div className="text-sm font-medium text-glass-text mb-2">
                            {formatHour(hour.time)}
                          </div>
                          {getWeatherIcon(hour) && (
                            <img 
                              src={getWeatherIcon(hour)} 
                              alt={getWeatherDescription(hour)}
                              className="w-12 h-12 mx-auto mb-2"
                            />
                          )}
                          <div className="text-lg font-bold text-white mb-1">
                            {hour.temperature}°
                          </div>
                          <div className="text-xs text-glass-text-secondary mb-2">
                            {getWeatherDescription(hour)}
                          </div>
                          <div className="space-y-1 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-glass-text-secondary">💧</span>
                              <span className="text-white">{hour.humidity}%</span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-glass-text-secondary">💨</span>
                              <span className="text-white">{hour.windSpeed} {hour.windDir}</span>
                            </div>
                            {hour.precip > 0 && (
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-glass-text-secondary">🌧️</span>
                                <span className="text-white">{hour.precip}mm</span>
                              </div>
                            )}
                            {hour.feelslike !== undefined && (
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-glass-text-secondary">🌡️</span>
                                <span className="text-white">Feels {hour.feelslike}°</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HistoricalWeather;

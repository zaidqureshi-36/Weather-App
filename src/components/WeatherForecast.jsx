import React, { useState } from 'react';
import { Calendar, Clock, Wind, Droplets, Eye, Thermometer, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

const WeatherForecast = ({ data, location }) => {
  const [selectedDay, setSelectedDay] = useState(null);

  if (!data || !data.forecast) {
    return (
      <div className="glass-morphism-card p-8 text-center">
        <div className="text-6xl mb-4">📅</div>
        <h3 className="text-xl font-semibold text-white mb-2">
          No Forecast Data
        </h3>
        <p className="text-glass-text-secondary">
          Search for a location to see weather forecast information
        </p>
      </div>
    );
  }

  const forecastData = data.forecast;
  const days = Object.keys(forecastData).sort();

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
      {/* Forecast Summary */}
      <div className="glass-morphism p-6">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Calendar size={24} />
          Weather Forecast
        </h2>
        <div className="text-glass-text-secondary">
          {data.location?.name || location} - {days.length} day forecast
        </div>
      </div>

      {/* Daily Forecast Cards */}
      <div className="grid gap-4">
        {days.map((day) => {
          const dayData = forecastData[day];
          const isSelected = selectedDay === day;
          
          return (
            <div key={day} className="glass-morphism-card overflow-hidden">
              <div 
                className="p-6 cursor-pointer hover:bg-glass-border/20 transition-colors duration-200"
                onClick={() => setSelectedDay(isSelected ? null : day)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {formatDate(day)}
                    </h3>
                    <div className="text-glass-text-secondary text-sm">
                      {dayData.astro?.sunrise && dayData.astro?.sunset && (
                        <span>
                          🌅 {dayData.astro.sunrise} - 🌇 {dayData.astro.sunset}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">
                        {dayData.maxtemp}° / {dayData.mintemp}°
                      </div>
                      <div className="text-sm text-glass-text-secondary">
                        High / Low
                      </div>
                    </div>
                    {getWeatherIcon(dayData.hourly?.[0]) && (
                      <img 
                        src={getWeatherIcon(dayData.hourly[0])} 
                        alt={getWeatherDescription(dayData.hourly[0])}
                        className="w-16 h-16"
                      />
                    )}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2">
                    <Thermometer size={16} className="text-glass-text-secondary" />
                    <div>
                      <div className="text-sm text-glass-text-secondary">Avg Temp</div>
                      <div className="text-white font-medium">{dayData.avgtemp}°</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind size={16} className="text-glass-text-secondary" />
                    <div>
                      <div className="text-sm text-glass-text-secondary">Wind</div>
                      <div className="text-white font-medium">
                        {dayData.hourly?.[0]?.windSpeed || 'N/A'} {dayData.hourly?.[0]?.windDir || ''}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplets size={16} className="text-glass-text-secondary" />
                    <div>
                      <div className="text-sm text-glass-text-secondary">Humidity</div>
                      <div className="text-white font-medium">
                        {dayData.hourly?.[0]?.humidity || 'N/A'}%
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye size={16} className="text-glass-text-secondary" />
                    <div>
                      <div className="text-sm text-glass-text-secondary">UV Index</div>
                      <div className="text-white font-medium">{dayData.uvIndex}</div>
                    </div>
                  </div>
                </div>

                {/* Expand/Collapse Indicator */}
                <div className="flex items-center justify-center mt-4 text-glass-text-secondary">
                  <TrendingUp size={16} className={`transform transition-transform duration-200 ${isSelected ? 'rotate-180' : ''}`} />
                  <span className="ml-2 text-sm">
                    {isSelected ? 'Hide' : 'Show'} Hourly Details
                  </span>
                </div>
              </div>

              {/* Hourly Details */}
              {isSelected && dayData.hourly && (
                <div className="border-t border-glass-border p-6 bg-glass-bg/50">
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Clock size={18} />
                    Hourly Forecast
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {dayData.hourly.map((hour, index) => (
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

export default WeatherForecast;

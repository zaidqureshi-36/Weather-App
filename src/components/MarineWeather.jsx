import React, { useState } from 'react';
import { Waves, Wind, Droplets, Eye, Anchor, Clock, TrendingUp, Compass } from 'lucide-react';
import { format } from 'date-fns';

const MarineWeather = ({ data, location }) => {
  const [selectedDay, setSelectedDay] = useState(null);

  if (!data || !data.forecast) {
    return (
      <div className="glass-morphism-card p-8 text-center">
        <div className="text-6xl mb-4">🌊</div>
        <h3 className="text-xl font-semibold text-white mb-2">
          No Marine Weather Data
        </h3>
        <p className="text-glass-text-secondary">
          Search for a location with coordinates to see marine weather information
        </p>
        <p className="text-glass-text-secondary text-sm mt-2">
          Marine weather requires latitude and longitude coordinates
        </p>
      </div>
    );
  }

  const forecastData = data.forecast;
  const days = Array.isArray(forecastData) ? forecastData : [forecastData];
  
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

  const getWindDirection = (degrees) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
  };

  const getSeaState = (waveHeight) => {
    if (waveHeight < 0.1) return 'Calm';
    if (waveHeight < 0.5) return 'Smooth';
    if (waveHeight < 1.25) return 'Slight';
    if (waveHeight < 2.5) return 'Moderate';
    if (waveHeight < 4) return 'Rough';
    if (waveHeight < 6) return 'Very Rough';
    if (waveHeight < 9) return 'High';
    if (waveHeight < 14) return 'Very High';
    return 'Phenomenal';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-morphism p-6">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Waves size={24} />
          Marine Weather
        </h2>
        <div className="text-glass-text-secondary">
          {data.request?.query || location} - Marine conditions and tides
        </div>
      </div>

      {/* Marine Forecast Cards */}
      <div className="grid gap-4">
        {days.map((dayData, dayIndex) => {
          const isSelected = selectedDay === dayIndex;
          const date = dayData.date || `Day ${dayIndex + 1}`;
          
          return (
            <div key={`${date}-${dayIndex}`} className="glass-morphism-card overflow-hidden">
              <div 
                className="p-6 cursor-pointer hover:bg-glass-border/20 transition-colors duration-200"
                onClick={() => setSelectedDay(isSelected ? null : dayIndex)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {formatDate(date)}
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
                        Air Temp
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

                {/* Marine Specific Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Waves size={16} className="text-blue-400" />
                    <div>
                      <div className="text-sm text-glass-text-secondary">Wave Height</div>
                      <div className="text-white font-medium">
                        {dayData.hourly?.[0]?.sig_height_m || 'N/A'}m
                      </div>
                      <div className="text-xs text-glass-text-secondary">
                        {dayData.hourly?.[0]?.sig_height_m && getSeaState(dayData.hourly[0].sig_height_m)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Anchor size={16} className="text-cyan-400" />
                    <div>
                      <div className="text-sm text-glass-text-secondary">Water Temp</div>
                      <div className="text-white font-medium">
                        {dayData.hourly?.[0]?.water_temp || 'N/A'}°
                      </div>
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
                </div>

                {/* Tide Information */}
                {dayData.tides && dayData.tides.length > 0 && (
                  <div className="glass-morphism-card p-4 mb-4">
                    <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                      <Waves size={14} />
                      Tides
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {dayData.tides.map((tide, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <span className="text-glass-text-secondary">{tide.tideTime}</span>
                          <span className={`font-medium ${tide.tide_type === 'HIGH' ? 'text-blue-400' : 'text-orange-400'}`}>
                            {tide.tide_type} {tide.tideHeight_mt}m
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Swell Information */}
                {dayData.hourly?.[0]?.swell_height && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="glass-morphism-card p-3">
                      <div className="text-sm text-glass-text-secondary">Swell Height</div>
                      <div className="text-white font-medium">
                        {dayData.hourly[0].swell_height}m
                      </div>
                    </div>
                    <div className="glass-morphism-card p-3">
                      <div className="text-sm text-glass-text-secondary">Swell Direction</div>
                      <div className="text-white font-medium flex items-center gap-1">
                        <Compass size={14} />
                        {dayData.hourly[0].swell_dir_16_point || getWindDirection(dayData.hourly[0].swell_dir)}
                      </div>
                    </div>
                    <div className="glass-morphism-card p-3">
                      <div className="text-sm text-glass-text-secondary">Swell Period</div>
                      <div className="text-white font-medium">
                        {dayData.hourly[0].swell_period_secs}s
                      </div>
                    </div>
                  </div>
                )}

                {/* Expand/Collapse Indicator */}
                <div className="flex items-center justify-center text-glass-text-secondary">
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
                    Hourly Marine Conditions
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                          
                          {/* Marine Specific Data */}
                          <div className="space-y-1 text-xs mb-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-glass-text-secondary">🌊</span>
                              <span className="text-white">{hour.sig_height_m}m</span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-glass-text-secondary">💧</span>
                              <span className="text-white">{hour.water_temp}°</span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-glass-text-secondary">💨</span>
                              <span className="text-white">{hour.windSpeed} {hour.windDir}</span>
                            </div>
                          </div>

                          {/* Swell Details */}
                          {hour.swell_height && (
                            <div className="border-t border-glass-border/50 pt-2 mt-2">
                              <div className="text-xs text-glass-text-secondary mb-1">Swell</div>
                              <div className="space-y-1 text-xs">
                                <div className="flex items-center justify-between gap-2">
                                  <span>Height</span>
                                  <span className="text-white">{hour.swell_height}m</span>
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                  <span>Dir</span>
                                  <span className="text-white">{hour.swell_dir_16_point}</span>
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                  <span>Period</span>
                                  <span className="text-white">{hour.swell_period_secs}s</span>
                                </div>
                              </div>
                            </div>
                          )}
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

export default MarineWeather;

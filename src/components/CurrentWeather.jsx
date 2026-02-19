import React from 'react';
import { 
  Thermometer, 
  Wind, 
  Droplets, 
  Eye, 
  Gauge, 
  Sun, 
  Sunrise, 
  Sunset,
  MapPin,
  Clock,
  Activity
} from 'lucide-react';

const CurrentWeather = ({ data, location }) => {
  if (!data || !data.current) {
    return (
      <div className="glass-morphism-card p-8 text-center">
        <div className="text-6xl mb-4">🌤️</div>
        <h3 className="text-xl font-semibold text-white mb-2">
          No Current Weather Data
        </h3>
        <p className="text-glass-text-secondary">
          Search for a location to see current weather information
        </p>
      </div>
    );
  }

  const { location: loc, current } = data;
  const weatherIcon = current.weatherIcons?.[0];
  const weatherDescription = current.weatherDescriptions?.[0] || 'Unknown';

  const getUVIndexLevel = (uvIndex) => {
    if (uvIndex <= 2) return { level: 'Low', color: 'text-green-400' };
    if (uvIndex <= 5) return { level: 'Moderate', color: 'text-yellow-400' };
    if (uvIndex <= 7) return { level: 'High', color: 'text-orange-400' };
    if (uvIndex <= 10) return { level: 'Very High', color: 'text-red-400' };
    return { level: 'Extreme', color: 'text-purple-400' };
  };

  const getAirQualityLevel = (index) => {
    if (index <= 1) return { level: 'Good', color: 'text-green-400' };
    if (index <= 2) return { level: 'Moderate', color: 'text-yellow-400' };
    if (index <= 3) return { level: 'Unhealthy for Sensitive', color: 'text-orange-400' };
    if (index <= 4) return { level: 'Unhealthy', color: 'text-red-400' };
    if (index <= 5) return { level: 'Very Unhealthy', color: 'text-purple-400' };
    return { level: 'Hazardous', color: 'text-red-600' };
  };

  const uvInfo = getUVIndexLevel(current.uvIndex);
  const airQualityInfo = current.airQuality ? getAirQualityLevel(current.airQuality['us-epa-index']) : null;

  return (
    <div className="space-y-6">
      {/* Main Weather Display */}
      <div className="glass-morphism p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 text-glass-text-secondary mb-2">
              <MapPin size={16} />
              <span>{loc?.name || location}</span>
              {loc?.region && <span>, {loc.region}</span>}
              {loc?.country && <span>, {loc.country}</span>}
            </div>
            <div className="flex items-center gap-2 text-glass-text-secondary text-sm">
              <Clock size={14} />
              <span>Local Time: {loc?.localtime || 'Unknown'}</span>
            </div>
          </div>
          {weatherIcon && (
            <img 
              src={weatherIcon} 
              alt={weatherDescription}
              className="w-20 h-20"
            />
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="text-6xl font-bold text-white mb-2">
              {current.temperature}°
            </div>
            <div className="text-xl text-glass-text mb-4">
              {weatherDescription}
            </div>
            <div className="text-glass-text-secondary">
              Feels like {current.feelsLike}°
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="glass-morphism-card p-4">
              <div className="flex items-center gap-2 text-glass-text-secondary mb-1">
                <Wind size={16} />
                <span className="text-sm">Wind</span>
              </div>
              <div className="text-xl font-semibold text-white">
                {current.windSpeed} {current.windDirection}
              </div>
              <div className="text-sm text-glass-text-secondary">
                {current.windDegree}°
              </div>
            </div>

            <div className="glass-morphism-card p-4">
              <div className="flex items-center gap-2 text-glass-text-secondary mb-1">
                <Droplets size={16} />
                <span className="text-sm">Humidity</span>
              </div>
              <div className="text-xl font-semibold text-white">
                {current.humidity}%
              </div>
            </div>

            <div className="glass-morphism-card p-4">
              <div className="flex items-center gap-2 text-glass-text-secondary mb-1">
                <Gauge size={16} />
                <span className="text-sm">Pressure</span>
              </div>
              <div className="text-xl font-semibold text-white">
                {current.pressure} mb
              </div>
            </div>

            <div className="glass-morphism-card p-4">
              <div className="flex items-center gap-2 text-glass-text-secondary mb-1">
                <Eye size={16} />
                <span className="text-sm">Visibility</span>
              </div>
              <div className="text-xl font-semibold text-white">
                {current.visibility} km
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* UV Index and Air Quality */}
        <div className="glass-morphism-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Activity size={20} />
            Health & Safety
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sun size={16} className="text-yellow-400" />
                <span className="text-glass-text">UV Index</span>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold text-white">
                  {current.uvIndex}
                </div>
                <div className={`text-sm ${uvInfo.color}`}>
                  {uvInfo.level}
                </div>
              </div>
            </div>

            {airQualityInfo && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity size={16} className="text-green-400" />
                  <span className="text-glass-text">Air Quality</span>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-white">
                    {current.airQuality['us-epa-index']}
                  </div>
                  <div className={`text-sm ${airQualityInfo.color}`}>
                    {airQualityInfo.level}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Astronomical Information */}
        {current.astro && (
          <div className="glass-morphism-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Sun size={20} />
              Sun & Moon
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sunrise size={16} className="text-orange-400" />
                  <span className="text-glass-text">Sunrise</span>
                </div>
                <span className="text-white font-medium">
                  {current.astro.sunrise}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sunset size={16} className="text-orange-600" />
                  <span className="text-glass-text">Sunset</span>
                </div>
                <span className="text-white font-medium">
                  {current.astro.sunset}
                </span>
              </div>
              {current.astro.moonPhase && (
                <div className="flex items-center justify-between">
                  <span className="text-glass-text">Moon Phase</span>
                  <span className="text-white font-medium">
                    {current.astro.moonPhase}
                  </span>
                </div>
              )}
              {current.astro.moonIllumination !== undefined && (
                <div className="flex items-center justify-between">
                  <span className="text-glass-text">Moon Illumination</span>
                  <span className="text-white font-medium">
                    {current.astro.moonIllumination}%
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CurrentWeather;

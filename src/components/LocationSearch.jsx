import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Clock, Loader2 } from 'lucide-react';
import { useWeather } from '../hooks/useWeather';

const LocationSearch = ({ onLocationSelect, defaultLocation = 'New York', loading = false }) => {
  const [query, setQuery] = useState(defaultLocation);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const { fetchLocationSuggestions } = useWeather();
  const searchRef = useRef(null);
  const debounceRef = useRef(null);

  // Handle search with debouncing
  const handleSearch = async (searchQuery) => {
    if (searchQuery.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    setSearchLoading(true);
    try {
      const results = await fetchLocationSuggestions(searchQuery);
      setSuggestions(results.slice(0, 5)); // Limit to 5 suggestions
      setShowSuggestions(true);
    } catch (error) {
      setSuggestions([]);
      setShowSuggestions(false);
    } finally {
      setSearchLoading(false);
    }
  };

  // Debounced search
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      handleSearch(query);
    }, 300);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [query]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleSuggestionClick = (suggestion) => {
    const locationString = `${suggestion.name}, ${suggestion.region ? suggestion.region + ', ' : ''}${suggestion.country}`;
    setQuery(locationString);
    setShowSuggestions(false);
    onLocationSelect(locationString);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      onLocationSelect(query.trim());
    }
  };

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          const locationString = `${latitude},${longitude}`;
          setQuery('Current Location');
          setShowSuggestions(false);
          onLocationSelect(locationString);
        },
        (error) => {
          console.error('Error getting location:', error);
          // Fallback to a default location
          setQuery('New York');
          onLocationSelect('New York');
        }
      );
    }
  };

  return (
    <div className="relative" ref={searchRef}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="glass-morphism p-2">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-glass-text-secondary w-5 h-5" />
              <input
                type="text"
                value={query}
                onChange={handleInputChange}
                placeholder="Search for a city or location..."
                className="glass-input w-full pl-12 pr-4"
                disabled={loading}
              />
              {searchLoading && (
                <Loader2 className="absolute right-4 top-1/2 transform -translate-y-1/2 text-cyan-400 w-4 h-4 animate-spin" />
              )}
            </div>
            <button
              type="submit"
              className="glass-button flex items-center gap-2 whitespace-nowrap"
              disabled={loading || !query.trim()}
            >
              <Search size={18} />
              <span className="hidden sm:inline">Search</span>
            </button>
            <button
              type="button"
              onClick={handleCurrentLocation}
              className="glass-button flex items-center gap-2 whitespace-nowrap"
              disabled={loading}
              title="Use current location"
            >
              <MapPin size={18} />
              <span className="hidden sm:inline">Current</span>
            </button>
          </div>
        </div>

        {/* Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 glass-morphism-card z-50 max-h-60 overflow-y-auto">
            {suggestions.map((suggestion, index) => (
              <button
                key={`${suggestion.lat}-${suggestion.lon}-${index}`}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full text-left px-4 py-3 hover:bg-glass-border transition-colors duration-200 flex items-start gap-3 border-b border-glass-border last:border-b-0"
              >
                <MapPin className="w-4 h-4 mt-1 text-glass-text-secondary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-glass-text font-medium">
                    {suggestion.name}
                  </div>
                  <div className="text-glass-text-secondary text-sm truncate">
                    {suggestion.region && `${suggestion.region}, `}{suggestion.country}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </form>

      {/* Recent Searches (optional feature) */}
      <div className="mt-4 flex items-center gap-2 text-glass-text-secondary text-sm">
        <Clock size={14} />
        <span>Popular: New York, London, Tokyo, Paris, Sydney</span>
      </div>
    </div>
  );
};

export default LocationSearch;

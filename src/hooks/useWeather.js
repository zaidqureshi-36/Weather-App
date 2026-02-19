import { useState, useCallback } from 'react';
import { 
  getCurrentWeather, 
  getHistoricalWeather, 
  getWeatherForecast, 
  getMarineWeather, 
  getLocationAutocomplete,
  formatWeatherData 
} from '../services/weatherService';

export const useWeather = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const fetchCurrentWeather = useCallback(async (query, units = 'm') => {
    setLoading(true);
    setError(null);
    try {
      const result = await getCurrentWeather(query, units);
      const formattedData = formatWeatherData(result);
      setData(formattedData);
      return formattedData;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchHistoricalWeather = useCallback(async (query, date, units = 'm') => {
    setLoading(true);
    setError(null);
    try {
      const result = await getHistoricalWeather(query, date, units);
      const formattedData = formatWeatherData(result);
      setData(formattedData);
      return formattedData;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchWeatherForecast = useCallback(async (query, days = 7, units = 'm') => {
    setLoading(true);
    setError(null);
    try {
      const result = await getWeatherForecast(query, days, units);
      const formattedData = formatWeatherData(result);
      setData(formattedData);
      return formattedData;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMarineWeather = useCallback(async (lat, lon, units = 'm') => {
    setLoading(true);
    setError(null);
    try {
      const result = await getMarineWeather(lat, lon, units);
      setData(result);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchLocationSuggestions = useCallback(async (query) => {
    try {
      const result = await getLocationAutocomplete(query);
      return result.results || [];
    } catch (err) {
      setError(err.message);
      return [];
    }
  }, []);

  return {
    loading,
    error,
    data,
    clearError,
    fetchCurrentWeather,
    fetchHistoricalWeather,
    fetchWeatherForecast,
    fetchMarineWeather,
    fetchLocationSuggestions,
  };
};

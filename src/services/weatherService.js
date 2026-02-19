import axios from 'axios';

// Replace with your actual Weatherstack API key
const API_KEY = 'b91fd1c1c4a2903c2cefe2dfac7760ab';
const BASE_URL = 'https://api.weatherstack.com';

const weatherApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Error handling wrapper
const handleApiError = (error) => {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    throw new Error(`API Error: ${error.response.data?.error?.info || 'Unknown error'}`);
  } else if (error.request) {
    // The request was made but no response was received
    throw new Error('Network error: Unable to connect to weather service');
  } else {
    // Something happened in setting up the request that triggered an Error
    throw new Error(`Request error: ${error.message}`);
  }
};

// Current Weather API
export const getCurrentWeather = async (query, units = 'm') => {
  try {
    const response = await weatherApi.get('/current', {
      params: {
        access_key: API_KEY,
        query,
        units,
      },
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

// Historical Weather API
export const getHistoricalWeather = async (query, historicalDate, units = 'm', hourly = 1, interval = 1) => {
  try {
    const response = await weatherApi.get('/historical', {
      params: {
        access_key: API_KEY,
        query,
        historical_date: historicalDate,
        units,
        hourly,
        interval,
      },
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

// Weather Forecast API
export const getWeatherForecast = async (query, forecastDays = 7, units = 'm', hourly = 1, interval = 1) => {
  try {
    const response = await weatherApi.get('/forecast', {
      params: {
        access_key: API_KEY,
        query,
        forecast_days: forecastDays,
        units,
        hourly,
        interval,
      },
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

// Marine Weather API
export const getMarineWeather = async (latitude, longitude, units = 'm', hourly = 1, tide = 'yes', interval = 1) => {
  try {
    const response = await weatherApi.get('/marine', {
      params: {
        access_key: API_KEY,
        latitude,
        longitude,
        units,
        hourly,
        tide,
        interval,
      },
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

// Location Autocomplete API
export const getLocationAutocomplete = async (query) => {
  try {
    const response = await weatherApi.get('/autocomplete', {
      params: {
        access_key: API_KEY,
        query,
      },
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

// Utility function to format weather data
export const formatWeatherData = (data) => {
  if (!data) return null;
  
  return {
    location: {
      name: data.location?.name || 'Unknown',
      country: data.location?.country || '',
      region: data.location?.region || '',
      lat: data.location?.lat || '',
      lon: data.location?.lon || '',
      timezone: data.location?.timezone_id || '',
      localtime: data.location?.localtime || '',
    },
    current: data.current ? {
      temperature: data.current.temperature || 0,
      weatherCode: data.current.weather_code || 0,
      weatherDescriptions: data.current.weather_descriptions || [],
      weatherIcons: data.current.weather_icons || [],
      windSpeed: data.current.wind_speed || 0,
      windDegree: data.current.wind_degree || 0,
      windDirection: data.current.wind_dir || '',
      pressure: data.current.pressure || 0,
      precip: data.current.precip || 0,
      humidity: data.current.humidity || 0,
      cloudcover: data.current.cloudcover || 0,
      feelsLike: data.current.feelslike || 0,
      uvIndex: data.current.uv_index || 0,
      visibility: data.current.visibility || 0,
      observationTime: data.current.observation_time || '',
      airQuality: data.current.air_quality || null,
      astro: data.current.astro || null,
    } : null,
    forecast: data.forecast || null,
    historical: data.historical || null,
  };
};

// Weather code to description mapping
export const getWeatherDescription = (weatherCode) => {
  const weatherCodes = {
    113: 'Clear/Sunny',
    116: 'Partly Cloudy',
    119: 'Cloudy',
    122: 'Overcast',
    143: 'Mist',
    176: 'Patchy Rain Possible',
    200: 'Thundery Outbreaks Possible',
    248: 'Fog',
    260: 'Freezing Fog',
    263: 'Patchy Light Drizzle',
    266: 'Light Drizzle',
    281: 'Freezing Drizzle',
    284: 'Heavy Freezing Drizzle',
    293: 'Patchy Light Rain',
    296: 'Light Rain',
    299: 'Moderate Rain at Times',
    302: 'Moderate Rain',
    305: 'Heavy Rain at Times',
    308: 'Heavy Rain',
    311: 'Light Freezing Rain',
    314: 'Moderate or Heavy Freezing Rain',
    317: 'Light Sleet',
    320: 'Moderate or Heavy Sleet',
    323: 'Patchy Light Snow',
    326: 'Light Snow',
    329: 'Patchy Moderate Snow',
    332: 'Moderate Snow',
    335: 'Patchy Heavy Snow',
    338: 'Heavy Snow',
    350: 'Ice Pellets',
    353: 'Light Rain Shower',
    356: 'Moderate or Heavy Rain Shower',
    359: 'Torrential Rain Shower',
    362: 'Light Sleet Showers',
    365: 'Moderate or Heavy Sleet Showers',
    368: 'Light Snow Showers',
    371: 'Moderate or Heavy Snow Showers',
    374: 'Light Showers of Ice Pellets',
    377: 'Moderate or Heavy Showers of Ice Pellets',
    386: 'Patchy Light Rain with Thunder',
    389: 'Moderate or Heavy Rain with Thunder',
    392: 'Patchy Light Snow with Thunder',
    395: 'Moderate or Heavy Snow with Thunder',
  };
  
  return weatherCodes[weatherCode] || 'Unknown';
};

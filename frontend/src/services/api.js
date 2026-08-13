import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8080';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * Search locations by name
 * GET /api/v1/location?name=Nashik&country_code=IN
 */
export const searchLocation = async (name, countryCode = 'IN') => {
  try {
    const response = await apiClient.get('/api/v1/location', {
      params: { name, country_code: countryCode }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching locations:', error);
    throw error;
  }
};

/**
 * Fetch real-time weather by latitude & longitude
 * GET /api/v1/weather?latitude=20.0&longitude=73.78
 */
export const getWeather = async (latitude, longitude, forecastDays = 7) => {
  try {
    const response = await apiClient.get('/api/v1/weather', {
      params: { latitude, longitude, forecast_days: forecastDays }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};

/**
 * Request ML crop recommendation
 * POST /api/v1/recommend
 * Body: { location, country_code, N, P, K, ph }
 */
export const getCropRecommendation = async (payload) => {
  try {
    const response = await apiClient.post('/api/v1/recommend', payload);
    return response.data;
  } catch (error) {
    console.error('Error fetching recommendation:', error);
    throw error;
  }
};

import React, { createContext, useContext, useState, useEffect } from 'react';
import { searchLocation, getCropRecommendation } from '../services/api';

const AgroMindContext = createContext(null);

const DEFAULT_HISTORY = [
  {
    id: 'det_1723485000001',
    timestamp: '2026-08-12 21:15',
    dateFormatted: '12 Aug 2026',
    location: 'Shimla, Himachal Pradesh',
    country_code: 'IN',
    N: 20,
    P: 130,
    K: 200,
    ph: 5.8,
    weather: { temperature: 17.26, humidity: 90.1, rainfall: 351.3 },
    topCrop: {
      crop: 'apple',
      confidence: 0.8,
      season: 'Winter',
      duration_days: '150-180',
      ideal_temp: '21-24',
      ideal_ph: '5.5-6.5',
      water_requirement: '100-125',
      soil_types: ['Loamy', 'Sandy'],
    },
    recommendations: [
      { crop: 'apple', confidence: 0.8, season: 'Winter', duration_days: '150-180', ideal_temp: '21-24', ideal_ph: '5.5-6.5', water_requirement: '100-125', soil_types: ['Loamy', 'Sandy'] },
      { crop: 'papaya', confidence: 0.09, season: 'All-season', duration_days: '270-360', ideal_temp: '23-44', ideal_ph: '6.5-7.0', water_requirement: '40-250', soil_types: ['Loamy', 'Sandy'] },
      { crop: 'grapes', confidence: 0.09, season: 'Rabi', duration_days: '120-150', ideal_temp: '9-42', ideal_ph: '5.5-6.5', water_requirement: '65-75', soil_types: ['Sandy', 'Loamy'] }
    ]
  },
  {
    id: 'det_1723485000002',
    timestamp: '2026-08-12 19:40',
    dateFormatted: '12 Aug 2026',
    location: 'Kerala, India',
    country_code: 'IN',
    N: 100,
    P: 75,
    K: 50,
    ph: 6.0,
    weather: { temperature: 29.1, humidity: 72.1, rainfall: 149.6 },
    topCrop: {
      crop: 'banana',
      confidence: 0.61,
      season: 'All-season',
      duration_days: '300-360',
      ideal_temp: '26-32',
      ideal_ph: '5.5-7.0',
      water_requirement: '1200-1800',
      soil_types: ['Loamy', 'Alluvial'],
    },
    recommendations: [
      { crop: 'banana', confidence: 0.61, season: 'All-season', duration_days: '300-360', ideal_temp: '26-32', ideal_ph: '5.5-7.0', water_requirement: '1200-1800', soil_types: ['Loamy', 'Alluvial'] },
      { crop: 'jute', confidence: 0.21, season: 'Kharif', duration_days: '120-150', ideal_temp: '24-35', ideal_ph: '6.0-7.5', water_requirement: '1500-2500', soil_types: ['Alluvial', 'Loamy'] },
      { crop: 'papaya', confidence: 0.08, season: 'All-season', duration_days: '270-360', ideal_temp: '23-44', ideal_ph: '6.5-7.0', water_requirement: '40-250', soil_types: ['Loamy', 'Sandy'] }
    ]
  },
  {
    id: 'det_1723485000003',
    timestamp: '2026-08-12 17:10',
    dateFormatted: '12 Aug 2026',
    location: 'Punjab, India',
    country_code: 'IN',
    N: 90,
    P: 42,
    K: 43,
    ph: 6.5,
    weather: { temperature: 28.65, humidity: 83.97, rainfall: 250.4 },
    topCrop: {
      crop: 'rice',
      confidence: 0.65,
      season: 'Kharif',
      duration_days: '120-150',
      ideal_temp: '20-35',
      ideal_ph: '5.5-7.0',
      water_requirement: '1200-1500',
      soil_types: ['Clayey', 'Loamy'],
    },
    recommendations: [
      { crop: 'rice', confidence: 0.65, season: 'Kharif', duration_days: '120-150', ideal_temp: '20-35', ideal_ph: '5.5-7.0', water_requirement: '1200-1500', soil_types: ['Clayey', 'Loamy'] },
      { crop: 'papaya', confidence: 0.1, season: 'All-season', duration_days: '270-360', ideal_temp: '23-44', ideal_ph: '6.5-7.0', water_requirement: '40-250', soil_types: ['Loamy', 'Sandy'] },
      { crop: 'banana', confidence: 0.09, season: 'All-season', duration_days: '300-360', ideal_temp: '26-32', ideal_ph: '5.5-7.0', water_requirement: '1200-1800', soil_types: ['Loamy', 'Alluvial'] }
    ]
  },
  {
    id: 'det_1723485000004',
    timestamp: '2026-08-12 14:05',
    dateFormatted: '12 Aug 2026',
    location: 'Nashik, Maharashtra',
    country_code: 'IN',
    N: 20,
    P: 20,
    K: 40,
    ph: 6.5,
    weather: { temperature: 23.63, humidity: 88.39, rainfall: 213.9 },
    topCrop: {
      crop: 'pomegranate',
      confidence: 0.5,
      season: 'All-season',
      duration_days: '120-150',
      ideal_temp: '18-25',
      ideal_ph: '5.6-7.2',
      water_requirement: '103-113',
      soil_types: ['Sandy', 'Loamy'],
    },
    recommendations: [
      { crop: 'pomegranate', confidence: 0.5, season: 'All-season', duration_days: '120-150', ideal_temp: '18-25', ideal_ph: '5.6-7.2', water_requirement: '103-113', soil_types: ['Sandy', 'Loamy'] },
      { crop: 'coconut', confidence: 0.33, season: 'All-season', duration_days: '365-400', ideal_temp: '25-35', ideal_ph: '5.5-8.0', water_requirement: '1200-2200', soil_types: ['Loamy', 'Sandy'] },
      { crop: 'papaya', confidence: 0.05, season: 'All-season', duration_days: '270-360', ideal_temp: '23-44', ideal_ph: '6.5-7.0', water_requirement: '40-250', soil_types: ['Loamy', 'Sandy'] }
    ]
  }
];

export const AgroMindProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState('recommend'); // 'recommend' | 'advisory' | 'analytics' | 'settings'
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState(null);

  // Form State
  const [formValues, setFormValues] = useState({
    location: 'Nashik, Maharashtra',
    country_code: 'IN',
    N: 20,
    P: 20,
    K: 40,
    ph: 6.5,
  });

  // Results State
  const [recommendationResult, setRecommendationResult] = useState(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  // History State
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('agromind_prediction_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to load history from localStorage', e);
    }
    return DEFAULT_HISTORY;
  });

  // Save history updates to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('agromind_prediction_history', JSON.stringify(history));
    } catch (e) {
      console.error('Failed to save history to localStorage', e);
    }
  }, [history]);

  // System Settings State
  const [settings, setSettings] = useState({
    tempUnit: 'C', // 'C' | 'F'
    precipUnit: 'mm', // 'mm' | 'in'
    countryCode: 'IN',
  });

  const updateFormField = (field, value) => {
    setFormValues(prev => ({ ...prev, [field]: value }));
  };

  const submitRecommendation = async (overridePayload = null) => {
    setIsLoading(true);
    setLoadingStep(0);
    setError(null);

    const payload = overridePayload || formValues;

    try {
      const stepInterval = setInterval(() => {
        setLoadingStep(prev => (prev < 3 ? prev + 1 : prev));
      }, 700);

      const data = await getCropRecommendation({
        location: payload.location,
        country_code: payload.country_code || 'IN',
        N: Number(payload.N),
        P: Number(payload.P),
        K: Number(payload.K),
        ph: Number(payload.ph),
      });

      clearInterval(stepInterval);
      setRecommendationResult(data);
      setHasSubmitted(true);

      // Record in history
      if (data && data.recommendations && data.recommendations.length > 0) {
        const now = new Date();
        const top = data.recommendations[0];
        const newRecord = {
          id: `det_${Date.now()}`,
          timestamp: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
          dateFormatted: now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          location: data.location || payload.location,
          country_code: payload.country_code || 'IN',
          N: Number(payload.N),
          P: Number(payload.P),
          K: Number(payload.K),
          ph: Number(payload.ph),
          weather: data.weather || { temperature: 25, humidity: 75, rainfall: 150 },
          topCrop: top,
          recommendations: data.recommendations,
        };

        setHistory(prev => [newRecord, ...prev]);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'Failed to fetch crop recommendation. Please check your backend connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteHistoryItem = (id) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const loadHistoryItem = (item) => {
    setFormValues({
      location: item.location,
      country_code: item.country_code || 'IN',
      N: item.N,
      P: item.P,
      K: item.K,
      ph: item.ph,
    });
    setRecommendationResult({
      location: item.location,
      weather: item.weather,
      recommendations: item.recommendations,
    });
    setHasSubmitted(true);
    setActiveTab('recommend');
  };

  const resetForm = () => {
    setHasSubmitted(false);
    setRecommendationResult(null);
    setError(null);
  };

  return (
    <AgroMindContext.Provider
      value={{
        activeTab,
        setActiveTab,
        isLoading,
        loadingStep,
        error,
        formValues,
        updateFormField,
        setFormValues,
        submitRecommendation,
        recommendationResult,
        hasSubmitted,
        resetForm,
        history,
        deleteHistoryItem,
        clearHistory,
        loadHistoryItem,
        settings,
        setSettings,
      }}
    >
      {children}
    </AgroMindContext.Provider>
  );
};

export const useAgroMind = () => {
  const context = useContext(AgroMindContext);
  if (!context) {
    throw new Error('useAgroMind must be used within an AgroMindProvider');
  }
  return context;
};

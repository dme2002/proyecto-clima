import { useState, useEffect, useCallback } from 'react';
import type { Coordinates, WeatherResponse } from '@/types/weather';
import { getCurrentPosition } from '@/services/geolocation';
import { fetchWeatherData, getMockWeatherData } from '@/services/weather';

interface UseWeatherReturn {
  weather: WeatherResponse | null;
  loading: boolean;
  error: string | null;
  coords: Coordinates | null;
  refresh: () => void;
  usingMockData: boolean;
}

export const useWeather = (): UseWeatherReturn => {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [coords, setCoords] = useState<Coordinates | null>(null);
  const [usingMockData, setUsingMockData] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    setUsingMockData(false);

    try {
      // Try to get user location
      let userCoords: Coordinates;
      try {
        userCoords = await getCurrentPosition();
        setCoords(userCoords);
      } catch (geoError) {
        console.warn('Geolocation error:', geoError);
        // Fallback to default coordinates (Madrid)
        userCoords = { lat: 40.4168, lon: -3.7038 };
        setCoords(userCoords);
        setError('Could not access your location. Using default location (Madrid).');
      }

      // Try to fetch real weather data
      try {
        // Check if API key is available
        if (!import.meta.env.VITE_OPENWEATHER_API_KEY || import.meta.env.VITE_OPENWEATHER_API_KEY === 'demo_key') {
          throw new Error('No API key configured');
        }
        
        const data = await fetchWeatherData(userCoords);
        setWeather(data);
      } catch (apiError) {
        console.warn('API error, using mock data:', apiError);
        // Use mock data as fallback
        const mockData = getMockWeatherData();
        setWeather(mockData);
        setUsingMockData(true);
        if (!error) {
          setError('Using demo data. Configure API key for real weather data.');
        }
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    weather,
    loading,
    error,
    coords,
    refresh: fetchData,
    usingMockData
  };
};

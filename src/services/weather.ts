import axios from 'axios';
import type { Coordinates, WeatherData, ForecastDay, WeatherResponse } from '@/types/weather';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'demo_key';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Weather condition codes mapping
const getWeatherCondition = (code: number): { condition: string; description: string } => {
  if (code >= 200 && code < 300) return { condition: 'Thunderstorm', description: 'Thunderstorm' };
  if (code >= 300 && code < 400) return { condition: 'Drizzle', description: 'Light rain' };
  if (code >= 500 && code < 600) return { condition: 'Rain', description: 'Rainy' };
  if (code >= 600 && code < 700) return { condition: 'Snow', description: 'Snowy' };
  if (code >= 700 && code < 800) return { condition: 'Atmosphere', description: 'Misty' };
  if (code === 800) return { condition: 'Clear', description: 'Clear skies' };
  if (code === 801) return { condition: 'Clouds', description: 'Few clouds' };
  if (code === 802) return { condition: 'Clouds', description: 'Partly cloudy' };
  if (code === 803 || code === 804) return { condition: 'Clouds', description: 'Cloudy' };
  return { condition: 'Unknown', description: 'Unknown' };
};

// Get weather icon based on condition code
const getWeatherIcon = (code: number): string => {
  if (code >= 200 && code < 300) return '⛈️';
  if (code >= 300 && code < 400) return '🌦️';
  if (code >= 500 && code < 600) return '🌧️';
  if (code >= 600 && code < 700) return '🌨️';
  if (code >= 700 && code < 800) return '🌫️';
  if (code === 800) return '☀️';
  if (code === 801) return '🌤️';
  if (code === 802) return '⛅';
  if (code === 803 || code === 804) return '☁️';
  return '🌡️';
};

// Get wind direction from degrees
const getWindDirection = (degrees: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

// Get air quality status
const getAirQualityStatus = (aqi: number): { status: string; description: string } => {
  switch (aqi) {
    case 1: return { status: 'Excellent', description: 'Air quality is satisfactory' };
    case 2: return { status: 'Good', description: 'Air quality is acceptable' };
    case 3: return { status: 'Moderate', description: 'Sensitive groups may experience effects' };
    case 4: return { status: 'Poor', description: 'Health effects possible for everyone' };
    case 5: return { status: 'Very Poor', description: 'Health alert: everyone may experience effects' };
    default: return { status: 'Unknown', description: 'Air quality data unavailable' };
  }
};

// Calculate dew point
const calculateDewPoint = (temp: number, humidity: number): number => {
  const a = 17.27;
  const b = 237.7;
  const alpha = ((a * temp) / (b + temp)) + Math.log(humidity / 100.0);
  return Math.round((b * alpha) / (a - alpha));
};

// Format date
const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' });
};

// Get day name
const getDayName = (timestamp: number, isToday: boolean = false): { full: string; short: string } => {
  if (isToday) return { full: 'Today', short: 'Today' };
  const date = new Date(timestamp * 1000);
  return {
    full: date.toLocaleDateString('en-US', { weekday: 'long' }),
    short: date.toLocaleDateString('en-US', { weekday: 'short' })
  };
};

export const fetchWeatherData = async (coords: Coordinates): Promise<WeatherResponse> => {
  try {
    // Fetch current weather, forecast, and air quality in parallel
    const [currentResponse, forecastResponse, airQualityResponse] = await Promise.all([
      axios.get(`${BASE_URL}/weather`, {
        params: {
          lat: coords.lat,
          lon: coords.lon,
          appid: API_KEY,
          units: 'metric'
        }
      }),
      axios.get(`${BASE_URL}/forecast`, {
        params: {
          lat: coords.lat,
          lon: coords.lon,
          appid: API_KEY,
          units: 'metric'
        }
      }),
      axios.get(`${BASE_URL}/air_pollution`, {
        params: {
          lat: coords.lat,
          lon: coords.lon,
          appid: API_KEY
        }
      })
    ]);

    const currentData = currentResponse.data;
    const forecastData = forecastResponse.data;
    const airQualityData = airQualityResponse.data;

    // Process current weather
    const weatherCondition = getWeatherCondition(currentData.weather[0].id);
    const airQuality = getAirQualityStatus(airQualityData.list[0]?.main.aqi || 1);

    const current: WeatherData = {
      location: currentData.name,
      country: currentData.sys.country,
      date: formatDate(currentData.dt),
      temperature: Math.round(currentData.main.temp),
      feelsLike: Math.round(currentData.main.feels_like),
      condition: weatherCondition.condition,
      description: weatherCondition.description,
      icon: getWeatherIcon(currentData.weather[0].id),
      humidity: currentData.main.humidity,
      windSpeed: Math.round(currentData.wind.speed * 3.6), // Convert m/s to km/h
      windDirection: getWindDirection(currentData.wind.deg || 0),
      uvIndex: Math.round(currentData.main.temp_max / 10),
      visibility: Math.round((currentData.visibility || 10000) / 1000),
      pressure: currentData.main.pressure,
      dewPoint: calculateDewPoint(currentData.main.temp, currentData.main.humidity),
      airQuality: {
        aqi: airQualityData.list[0]?.main.aqi || 1,
        status: airQuality.status,
        description: airQuality.description
      }
    };

    // Process forecast - get one forecast per day (at noon)
    const dailyForecasts: ForecastDay[] = [];
    const processedDays = new Set<string>();
    
    for (const item of forecastData.list) {
      const dayName = getDayName(item.dt);
      if (!processedDays.has(dayName.full) && dailyForecasts.length < 7) {
        processedDays.add(dayName.full);
        const condition = getWeatherCondition(item.weather[0].id);
        dailyForecasts.push({
          day: dayName.full,
          shortDay: dayName.short,
          high: Math.round(item.main.temp_max),
          low: Math.round(item.main.temp_min),
          condition: condition.condition,
          icon: getWeatherIcon(item.weather[0].id),
          isToday: dailyForecasts.length === 0
        });
      }
    }

    return { current, forecast: dailyForecasts };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw new Error('Failed to fetch weather data');
  }
};

// Fallback mock data for demo purposes
export const getMockWeatherData = (): WeatherResponse => {
  return {
    current: {
      location: 'Madrid',
      country: 'ES',
      date: new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }),
      temperature: 22,
      feelsLike: 24,
      condition: 'Clear',
      description: 'Clear skies all day',
      icon: '☀️',
      humidity: 45,
      windSpeed: 12,
      windDirection: 'NW',
      uvIndex: 2,
      visibility: 10,
      pressure: 1012,
      dewPoint: 12,
      airQuality: {
        aqi: 1,
        status: 'Excellent',
        description: 'AQI is 22, which is great for outdoor activities.'
      }
    },
    forecast: [
      { day: 'Today', shortDay: 'Today', high: 22, low: 14, condition: 'Sunny', icon: '☀️', isToday: true },
      { day: 'Monday', shortDay: 'Mon', high: 21, low: 13, condition: 'Partly Cloudy', icon: '⛅', isToday: false },
      { day: 'Tuesday', shortDay: 'Tue', high: 19, low: 11, condition: 'Cloudy', icon: '☁️', isToday: false },
      { day: 'Wednesday', shortDay: 'Wed', high: 16, low: 10, condition: 'Rain', icon: '🌧️', isToday: false },
      { day: 'Thursday', shortDay: 'Thu', high: 18, low: 11, condition: 'Partly Cloudy', icon: '🌤️', isToday: false },
      { day: 'Friday', shortDay: 'Fri', high: 20, low: 12, condition: 'Sunny', icon: '☀️', isToday: false },
      { day: 'Saturday', shortDay: 'Sat', high: 23, low: 14, condition: 'Sunny', icon: '☀️', isToday: false },
    ]
  };
};

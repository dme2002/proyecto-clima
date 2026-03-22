export interface Coordinates {
  lat: number;
  lon: number;
}

export interface WeatherData {
  location: string;
  country: string;
  date: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  uvIndex: number;
  visibility: number;
  pressure: number;
  dewPoint: number;
  airQuality: {
    aqi: number;
    status: string;
    description: string;
  };
}

export interface ForecastDay {
  day: string;
  shortDay: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
  isToday: boolean;
}

export interface WeatherResponse {
  current: WeatherData;
  forecast: ForecastDay[];
}

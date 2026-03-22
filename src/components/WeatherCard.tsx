import { MapPin } from 'lucide-react';
import type { WeatherData } from '@/types/weather';

interface WeatherCardProps {
  weather: WeatherData;
}

export const WeatherCard = ({ weather }: WeatherCardProps) => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 h-full">
      {/* Location and Date */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center space-x-2 text-gray-700 mb-1">
            <MapPin className="h-5 w-5 text-blue-600" />
            <span className="text-lg font-medium">{weather.location}, {weather.country}</span>
          </div>
          <p className="text-gray-500">{weather.date}</p>
        </div>
        <div className="text-6xl">{weather.icon}</div>
      </div>

      {/* Temperature */}
      <div className="flex items-end space-x-6">
        <div>
          <span className="text-8xl font-bold text-gray-900 tracking-tight">
            {weather.temperature}°
          </span>
        </div>
        <div className="pb-4">
          <p className="text-xl font-medium text-gray-700">{weather.condition}</p>
          <p className="text-gray-500">
            Feels like {weather.feelsLike}° • {weather.description}
          </p>
        </div>
      </div>
    </div>
  );
};

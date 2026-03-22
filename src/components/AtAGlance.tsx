import { Gauge, Thermometer } from 'lucide-react';
import type { WeatherData } from '@/types/weather';

interface AtAGlanceProps {
  weather: WeatherData;
}

export const AtAGlance = ({ weather }: AtAGlanceProps) => {
  const getAQIColor = (aqi: number): string => {
    switch (aqi) {
      case 1: return 'bg-green-500';
      case 2: return 'bg-yellow-500';
      case 3: return 'bg-orange-500';
      case 4: return 'bg-red-500';
      case 5: return 'bg-purple-500';
      default: return 'bg-green-500';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm h-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">At-a-Glance</h3>
      
      {/* Air Quality */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Air Quality</span>
          <span className="text-sm font-semibold text-green-600">{weather.airQuality.status}</span>
        </div>
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
          <div 
            className={`h-full ${getAQIColor(weather.airQuality.aqi)} transition-all duration-500`}
            style={{ width: `${(weather.airQuality.aqi / 5) * 100}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-500">{weather.airQuality.description}</p>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100 my-4"></div>

      {/* Pressure */}
      <div className="flex items-center justify-between py-3">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gray-50 rounded-lg">
            <Gauge className="h-5 w-5 text-gray-600" />
          </div>
          <span className="text-gray-700 font-medium">Pressure</span>
        </div>
        <span className="text-gray-900 font-semibold">{weather.pressure} hPa</span>
      </div>

      {/* Dew Point */}
      <div className="flex items-center justify-between py-3">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gray-50 rounded-lg">
            <Thermometer className="h-5 w-5 text-gray-600" />
          </div>
          <span className="text-gray-700 font-medium">Dew Point</span>
        </div>
        <span className="text-gray-900 font-semibold">{weather.dewPoint}°C</span>
      </div>
    </div>
  );
};

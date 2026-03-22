import { Droplets, Wind, Sun, Eye } from 'lucide-react';
import type { WeatherData } from '@/types/weather';

interface MetricsGridProps {
  weather: WeatherData;
}

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtext: string;
}

const MetricCard = ({ icon, label, value, subtext }: MetricCardProps) => (
  <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
    <div className="flex items-center justify-between mb-3">
      <div className="p-2 bg-blue-50 rounded-lg">
        {icon}
      </div>
      <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">{label}</span>
    </div>
    <div className="space-y-1">
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500">{subtext}</p>
    </div>
  </div>
);

export const MetricsGrid = ({ weather }: MetricsGridProps) => {
  const getUVLevel = (uvi: number): string => {
    if (uvi <= 2) return 'Low';
    if (uvi <= 5) return 'Moderate';
    if (uvi <= 7) return 'High';
    if (uvi <= 10) return 'Very High';
    return 'Extreme';
  };

  const metrics = [
    {
      icon: <Droplets className="h-5 w-5 text-blue-600" />,
      label: 'Humidity',
      value: `${weather.humidity}%`,
      subtext: 'Normal levels'
    },
    {
      icon: <Wind className="h-5 w-5 text-blue-600" />,
      label: 'Wind',
      value: `${weather.windSpeed} km/h`,
      subtext: `${weather.windDirection} direction`
    },
    {
      icon: <Sun className="h-5 w-5 text-blue-600" />,
      label: 'UV Index',
      value: getUVLevel(weather.uvIndex),
      subtext: `Level ${weather.uvIndex} of 11`
    },
    {
      icon: <Eye className="h-5 w-5 text-blue-600" />,
      label: 'Visibility',
      value: `${weather.visibility} km`,
      subtext: 'Clear visibility'
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
    </div>
  );
};

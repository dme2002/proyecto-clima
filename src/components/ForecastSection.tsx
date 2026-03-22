import type { ForecastDay } from '@/types/weather';

interface ForecastSectionProps {
  forecast: ForecastDay[];
}

export const ForecastSection = ({ forecast }: ForecastSectionProps) => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">7-Day Forecast</h3>
      
      <div className="grid grid-cols-7 gap-4">
        {forecast.map((day, index) => (
          <div 
            key={index}
            className={`flex flex-col items-center p-4 rounded-xl transition-all ${
              day.isToday 
                ? 'bg-blue-50 border-2 border-blue-200' 
                : 'hover:bg-gray-50'
            }`}
          >
            <span className={`text-sm font-medium mb-2 ${
              day.isToday ? 'text-blue-600' : 'text-gray-600'
            }`}>
              {day.shortDay}
            </span>
            
            <div className="text-3xl mb-3">{day.icon}</div>
            
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">{day.high}°</p>
              <p className="text-sm text-gray-500">{day.low}°</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

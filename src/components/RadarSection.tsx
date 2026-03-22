import { useEffect, useRef } from 'react';

interface RadarSectionProps {
  lat: number;
  lon: number;
}

export const RadarSection = ({ lat, lon }: RadarSectionProps) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load OpenStreetMap with precipitation overlay
    if (mapRef.current && typeof window !== 'undefined') {
      // For demo, we'll use a static map image with the location marked
      // In production, you'd integrate with a proper map library like Leaflet or Mapbox
      // OpenWeatherMap precipitation map layer URL:
      // `https://tile.openweathermap.org/map/precipitation_new/6/${Math.floor(lon)}/${Math.floor(lat)}.png?appid=${API_KEY}`
    }
  }, [lat, lon]);

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Precipitation Radar</h3>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          View Full Map
        </button>
      </div>
      
      <div 
        ref={mapRef}
        className="relative w-full h-64 rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200"
      >
        {/* Simulated radar view with location marker */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full h-full">
            {/* Cloud/Rain patterns */}
            <div className="absolute top-4 left-8 w-24 h-16 bg-gray-300/50 rounded-full blur-xl"></div>
            <div className="absolute top-12 right-12 w-32 h-20 bg-gray-400/40 rounded-full blur-xl"></div>
            <div className="absolute bottom-8 left-16 w-20 h-12 bg-gray-300/50 rounded-full blur-xl"></div>
            <div className="absolute bottom-16 right-20 w-28 h-16 bg-gray-400/30 rounded-full blur-xl"></div>
            
            {/* Location marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg"></div>
                <div className="absolute -inset-2 bg-blue-500/30 rounded-full animate-pulse"></div>
              </div>
            </div>
            
            {/* Grid lines */}
            <div className="absolute inset-0 opacity-10">
              <div className="h-full w-full" style={{
                backgroundImage: `
                  linear-gradient(to right, #000 1px, transparent 1px),
                  linear-gradient(to bottom, #000 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px'
              }}></div>
            </div>
          </div>
        </div>
        
        {/* Legend */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-blue-200 rounded"></div>
              <span className="text-xs text-gray-600">Light</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-blue-400 rounded"></div>
              <span className="text-xs text-gray-600">Moderate</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-blue-600 rounded"></div>
              <span className="text-xs text-gray-600">Heavy</span>
            </div>
          </div>
          <span className="text-xs text-gray-400">Live radar</span>
        </div>
      </div>
    </div>
  );
};

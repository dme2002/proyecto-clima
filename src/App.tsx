import { useState } from 'react';
import { Header } from '@/components/Header';
import { WeatherCard } from '@/components/WeatherCard';
import { MetricsGrid } from '@/components/MetricsGrid';
import { RadarSection } from '@/components/RadarSection';
import { AtAGlance } from '@/components/AtAGlance';
import { ForecastSection } from '@/components/ForecastSection';
import { Footer } from '@/components/Footer';
import { useWeather } from '@/hooks/useWeather';
import { Loader2, RefreshCw, MapPin, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';

function App() {
  const [activeTab, setActiveTab] = useState('weather');
  const { weather, loading, error, coords, refresh, usingMockData } = useWeather();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error/Info Alert */}
        {error && (
          <Alert className={`mb-6 ${usingMockData ? 'bg-amber-50 border-amber-200' : 'bg-blue-50 border-blue-200'}`}>
            <AlertCircle className={`h-4 w-4 ${usingMockData ? 'text-amber-600' : 'text-blue-600'}`} />
            <AlertDescription className={usingMockData ? 'text-amber-800' : 'text-blue-800'}>
              {error}
            </AlertDescription>
          </Alert>
        )}

        {/* GPS Status */}
        {coords && !loading && (
          <div className="flex items-center space-x-2 mb-6 text-sm text-gray-500">
            <MapPin className="h-4 w-4 text-green-500" />
            <span>
              Location: {coords.lat.toFixed(4)}, {coords.lon.toFixed(4)}
            </span>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={refresh}
              className="ml-2"
            >
              <RefreshCw className="h-4 w-4 mr-1" />
              Refresh
            </Button>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-12 w-12 text-blue-600 animate-spin mb-4" />
            <p className="text-gray-600">Getting your location and weather data...</p>
          </div>
        )}

        {/* Weather Content */}
        {!loading && weather && (
          <div className="space-y-6">
            {/* Main Weather Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Weather Card - Takes 2 columns */}
              <div className="lg:col-span-2">
                <WeatherCard weather={weather.current} />
              </div>
              
              {/* Metrics Grid - Takes 1 column */}
              <div>
                <MetricsGrid weather={weather.current} />
              </div>
            </div>

            {/* Radar and At-a-Glance Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Radar - Takes 2 columns */}
              <div className="lg:col-span-2">
                {coords && <RadarSection lat={coords.lat} lon={coords.lon} />}
              </div>
              
              {/* At-a-Glance - Takes 1 column */}
              <div>
                <AtAGlance weather={weather.current} />
              </div>
            </div>

            {/* 7-Day Forecast */}
            <ForecastSection forecast={weather.forecast} />
          </div>
        )}

        {/* No Data State */}
        {!loading && !weather && (
          <div className="text-center py-20">
            <p className="text-gray-600 mb-4">Unable to load weather data.</p>
            <Button onClick={refresh}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;

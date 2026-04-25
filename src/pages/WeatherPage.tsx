import { useEffect, useState } from 'react';
import { CloudRain, Sun, Wind, Droplets, AlertTriangle, ThermometerSun, Umbrella, Loader2 } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';
import { useFarmer } from '@/contexts/FarmerContext';
import { fetchCoordinates, fetchWeather, WeatherData } from '@/lib/weather';

const staticAlerts = [
  {
    id: '1',
    type: 'heat' as const,
    severity: 'high' as const,
    title: 'Heat Wave Warning',
    message: 'Temperature expected to exceed 38°C on Thursday. Take precautions.',
    recommendation: 'Increase irrigation frequency. Provide shade for sensitive crops. Water early morning or late evening.',
  },
  {
    id: '2',
    type: 'rain' as const,
    severity: 'medium' as const,
    title: 'Heavy Rainfall Expected',
    message: 'Heavy rain predicted for Thursday-Friday. 50-80mm expected.',
    recommendation: 'Ensure proper drainage. Postpone fertilizer application. Cover harvested crops.',
  },
];

const getWeatherIcon = (condition: string) => {
  switch (condition) {
    case 'sunny':
    case 'hot':
      return <Sun className="w-6 h-6 text-accent" />;
    case 'rainy':
      return <CloudRain className="w-6 h-6 text-water" />;
    case 'cloudy':
      return <Umbrella className="w-6 h-6 text-muted-foreground" />;
    default:
      return <Sun className="w-6 h-6 text-accent" />;
  }
};

export default function WeatherPage() {
  const { farmer } = useFarmer();
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWeather() {
      setLoading(true);
      const district = farmer?.district || 'Pune';
      const state = farmer?.state || 'Maharashtra';
      
      const coords = await fetchCoordinates(district, state);
      if (coords) {
        const data = await fetchWeather(coords.lat, coords.lon);
        if (data) {
          setWeatherData(data);
        }
      }
      setLoading(false);
    }
    
    loadWeather();
  }, [farmer]);

  if (loading || !weatherData) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Loading real-time weather...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Weather & Smart Alerts
          </h1>
          <p className="text-muted-foreground mt-1">
            Weather forecast for {farmer?.district}, {farmer?.state}
          </p>
        </div>

        {/* Current Weather */}
        <div className="card-farm" style={{ background: 'var(--gradient-sky)' }}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-primary-foreground">
            <div className="flex items-center gap-6">
              <Sun className="w-20 h-20 text-accent" />
              <div>
                <p className="text-5xl font-bold">{weatherData.current.temp}°C</p>
                <p className="text-xl opacity-90">{weatherData.current.condition}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <Droplets className="w-6 h-6 mx-auto mb-1 opacity-80" />
                <p className="text-2xl font-bold">{weatherData.current.humidity}%</p>
                <p className="text-sm opacity-80">Humidity</p>
              </div>
              <div className="text-center">
                <Wind className="w-6 h-6 mx-auto mb-1 opacity-80" />
                <p className="text-2xl font-bold">{weatherData.current.windSpeed}</p>
                <p className="text-sm opacity-80">km/h Wind</p>
              </div>
              <div className="text-center">
                <CloudRain className="w-6 h-6 mx-auto mb-1 opacity-80" />
                <p className="text-2xl font-bold">{weatherData.current.rainChance}%</p>
                <p className="text-sm opacity-80">Rain</p>
              </div>
            </div>
          </div>
        </div>

        {/* 7-Day Forecast */}
        <div className="card-elevated">
          <h3 className="text-lg font-semibold text-foreground mb-4">7-Day Forecast</h3>
          <div className="grid grid-cols-7 gap-2">
            {weatherData.forecast.map((day, index) => (
              <div 
                key={index} 
                className={`text-center p-3 rounded-lg ${
                  index === 0 ? 'bg-primary/10 border border-primary/30' : 'bg-muted/50'
                }`}
              >
                <p className="text-sm font-medium text-foreground">{day.day}</p>
                <div className="my-2">{getWeatherIcon(day.condition)}</div>
                <p className="text-lg font-bold text-foreground">{day.high}°</p>
                <p className="text-sm text-muted-foreground">{day.low}°</p>
                <div className="mt-2 flex items-center justify-center gap-1">
                  <Droplets className="w-3 h-3 text-water" />
                  <span className="text-xs text-muted-foreground">{day.rain}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weather Alerts */}
        <div className="card-elevated">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-warning" />
            <h3 className="text-lg font-semibold text-foreground">Weather Alerts & Recommendations</h3>
          </div>
          <div className="space-y-4">
            {staticAlerts.map(alert => (
              <div 
                key={alert.id} 
                className={`p-4 rounded-lg ${
                  alert.severity === 'high' ? 'alert-danger' : 'alert-warning'
                }`}
              >
                <div className="flex items-start gap-3">
                  {alert.type === 'heat' ? (
                    <ThermometerSun className="w-6 h-6 text-destructive shrink-0" />
                  ) : (
                    <CloudRain className="w-6 h-6 text-water shrink-0" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-foreground">{alert.title}</h4>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        alert.severity === 'high' 
                          ? 'bg-destructive text-destructive-foreground' 
                          : 'bg-warning text-warning-foreground'
                      }`}>
                        {alert.severity.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{alert.message}</p>
                    <div className="bg-background/50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-foreground mb-1">Recommended Actions:</p>
                      <p className="text-sm text-muted-foreground">{alert.recommendation}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Crop-Specific Recommendations */}
        <div className="card-elevated">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Weather-Based Crop Care Tips
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-border rounded-lg">
              <h4 className="font-medium text-foreground mb-2">🌡️ Hot Weather (32°C+)</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Water crops early morning or late evening</li>
                <li>• Apply mulch to retain soil moisture</li>
                <li>• Provide shade for young seedlings</li>
                <li>• Increase irrigation frequency by 20%</li>
              </ul>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <h4 className="font-medium text-foreground mb-2">🌧️ Rainy Weather</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Ensure proper field drainage</li>
                <li>• Delay fertilizer application</li>
                <li>• Monitor for pest/disease outbreaks</li>
                <li>• Cover stored grain and harvested crops</li>
              </ul>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <h4 className="font-medium text-foreground mb-2">💨 Windy Conditions</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Provide support to tall crops</li>
                <li>• Avoid spraying pesticides</li>
                <li>• Check for wind damage daily</li>
                <li>• Secure plastic mulches</li>
              </ul>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <h4 className="font-medium text-foreground mb-2">💧 High Humidity (70%+)</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Watch for fungal diseases</li>
                <li>• Improve air circulation between plants</li>
                <li>• Apply preventive fungicide spray</li>
                <li>• Avoid overhead irrigation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

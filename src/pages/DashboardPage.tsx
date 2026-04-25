import { 
  Droplets, 
  Thermometer, 
  Calendar, 
  TrendingUp, 
  Sprout,
  CloudRain,
  Sun,
  AlertTriangle,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useFarmer } from '@/contexts/FarmerContext';
import { CROP_TYPES, GROWTH_STAGES, getWaterRecommendation } from '@/data/cropData';
import MainLayout from '@/components/layout/MainLayout';
import { fetchCoordinates, fetchWeather, WeatherData } from '@/lib/weather';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const { farmer, cropDetails, checklist } = useFarmer();

  if (!cropDetails) {
    return (
      <MainLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Please complete crop setup first.</p>
        </div>
      </MainLayout>
    );
  }

  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  useEffect(() => {
    async function loadWeather() {
      const district = farmer?.district || 'Pune';
      const state = farmer?.state || 'Maharashtra';
      
      const coords = await fetchCoordinates(district, state);
      if (coords) {
        const data = await fetchWeather(coords.lat, coords.lon);
        if (data) {
          setWeatherData(data);
        }
      }
    }
    
    loadWeather();
  }, [farmer]);

  const crop = CROP_TYPES.find(c => c.value === cropDetails.cropType);
  const daysSinceSowing = Math.floor(
    (new Date().getTime() - new Date(cropDetails.sowingDate).getTime()) / (1000 * 60 * 60 * 24)
  );
  const currentStage = GROWTH_STAGES.find(
    stage => daysSinceSowing >= stage.daysRange[0] && daysSinceSowing <= stage.daysRange[1]
  ) || GROWTH_STAGES[0];
  
  const waterRec = getWaterRecommendation(cropDetails.cropType, cropDetails.soilType, cropDetails.fieldSize, cropDetails.fieldUnit);
  const completedTasks = checklist.filter(item => item.completed).length;
  const totalTasks = checklist.length;

  // Estimated harvest (assuming 120 days average crop cycle)
  const harvestDate = new Date(cropDetails.sowingDate);
  harvestDate.setDate(harvestDate.getDate() + 120);
  const daysToHarvest = Math.max(0, Math.floor(
    (harvestDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  ));

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Crop Health Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Welcome back, {farmer?.name}! Here's your crop overview.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="badge-success">
              <CheckCircle2 className="w-4 h-4 mr-1" />
              Healthy
            </span>
          </div>
        </div>

        {/* Crop Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="stat-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Crop</p>
                <p className="text-xl font-bold text-foreground mt-1">{crop?.label.split(' ')[0]}</p>
                <p className="text-sm text-primary mt-1">{cropDetails.fieldSize} {cropDetails.fieldUnit}</p>
              </div>
              <div className="icon-circle bg-primary/10">
                <Sprout className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Growth Stage</p>
                <p className="text-xl font-bold text-foreground mt-1">{currentStage.label}</p>
                <p className="text-sm text-secondary mt-1">Day {daysSinceSowing}</p>
              </div>
              <div className="icon-circle bg-secondary/10">
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Next Watering</p>
                <p className="text-xl font-bold text-foreground mt-1">{waterRec.dailyWater}L</p>
                <p className="text-sm text-water mt-1">Every {waterRec.irrigationInterval} days</p>
              </div>
              <div className="icon-circle bg-water/10">
                <Droplets className="w-6 h-6 text-water" />
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Harvest In</p>
                <p className="text-xl font-bold text-foreground mt-1">{daysToHarvest} days</p>
                <p className="text-sm text-accent mt-1">
                  {harvestDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                </p>
              </div>
              <div className="icon-circle bg-accent/20">
                <Calendar className="w-6 h-6 text-accent" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Crop Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Crop Progress */}
            <div className="card-farm">
              <h3 className="text-lg font-semibold text-foreground mb-4">Growth Progress</h3>
              <div className="relative">
                <div className="flex justify-between mb-2">
                  {GROWTH_STAGES.map((stage, index) => (
                    <div key={stage.stage} className="flex flex-col items-center flex-1">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                        daysSinceSowing >= stage.daysRange[0] 
                          ? 'gradient-primary text-primary-foreground' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {index + 1}
                      </div>
                      <p className={`text-xs mt-2 text-center ${
                        currentStage.stage === stage.stage ? 'text-primary font-medium' : 'text-muted-foreground'
                      }`}>
                        {stage.label}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="h-2 bg-muted rounded-full mt-4">
                  <div 
                    className="h-full gradient-primary rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (daysSinceSowing / 150) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Weather Widget */}
            <div className="card-farm">
              <h3 className="text-lg font-semibold text-foreground mb-4">Today's Weather</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-accent/10 rounded-lg">
                  <Sun className="w-8 h-8 mx-auto text-accent" />
                  <p className="text-2xl font-bold text-foreground mt-2">
                    {weatherData ? `${weatherData.current.temp}°C` : '--°C'}
                  </p>
                  <p className="text-sm text-muted-foreground">Temperature</p>
                </div>
                <div className="text-center p-4 bg-water/10 rounded-lg">
                  <CloudRain className="w-8 h-8 mx-auto text-water" />
                  <p className="text-2xl font-bold text-foreground mt-2">
                    {weatherData ? `${weatherData.current.humidity}%` : '--%'}
                  </p>
                  <p className="text-sm text-muted-foreground">Humidity</p>
                </div>
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <Droplets className="w-8 h-8 mx-auto text-primary" />
                  <p className="text-2xl font-bold text-foreground mt-2">
                    {weatherData ? `${weatherData.current.rainChance}%` : '--%'}
                  </p>
                  <p className="text-sm text-muted-foreground">Rain Chance</p>
                </div>
                <div className="text-center p-4 bg-secondary/10 rounded-lg">
                  <Thermometer className="w-8 h-8 mx-auto text-secondary" />
                  <p className="text-2xl font-bold text-foreground mt-2">Good</p>
                  <p className="text-sm text-muted-foreground">Soil Moisture</p>
                </div>
              </div>
            </div>

            {/* Quick Alerts */}
            <div className="card-farm">
              <h3 className="text-lg font-semibold text-foreground mb-4">Smart Alerts</h3>
              <div className="space-y-3">
                <div className="alert-warning flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">High Temperature Alert</p>
                    <p className="text-sm text-muted-foreground">
                      Temperature expected to rise above 35°C tomorrow. Consider additional irrigation.
                    </p>
                  </div>
                </div>
                <div className="alert-info flex items-start gap-3">
                  <Droplets className="w-5 h-5 text-water shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Irrigation Reminder</p>
                    <p className="text-sm text-muted-foreground">
                      Next watering scheduled for tomorrow morning. Best time: 6-8 AM.
                    </p>
                  </div>
                </div>
                <div className="alert-success flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Fertilizer Applied</p>
                    <p className="text-sm text-muted-foreground">
                      Last DAP application was 5 days ago. Next dose in 10 days.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Location & Tasks */}
          <div className="space-y-6">
            {/* Location Info */}
            <div className="card-farm">
              <h3 className="text-lg font-semibold text-foreground mb-4">Farm Location</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">State</span>
                  <span className="font-medium text-foreground">{farmer?.state}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">District</span>
                  <span className="font-medium text-foreground">{farmer?.district}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Pincode</span>
                  <span className="font-medium text-foreground">{farmer?.pincode}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Soil Type</span>
                  <span className="font-medium text-foreground capitalize">{cropDetails.soilType}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Irrigation</span>
                  <span className="font-medium text-foreground capitalize">{cropDetails.irrigationType}</span>
                </div>
              </div>
            </div>

            {/* Today's Tasks */}
            <div className="card-farm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Today's Tasks</h3>
                <span className="badge-primary">{completedTasks}/{totalTasks}</span>
              </div>
              <div className="space-y-2">
                {checklist.slice(0, 4).map(item => (
                  <div 
                    key={item.id} 
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      item.completed ? 'bg-success/10' : 'bg-muted/50'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      item.completed 
                        ? 'border-success bg-success' 
                        : 'border-muted-foreground'
                    }`}>
                      {item.completed && <CheckCircle2 className="w-3 h-3 text-success-foreground" />}
                    </div>
                    <span className={`text-sm flex-1 ${
                      item.completed ? 'text-muted-foreground line-through' : 'text-foreground'
                    }`}>
                      {item.task}
                    </span>
                  </div>
                ))}
              </div>
              <a href="/checklist" className="block text-center text-primary font-medium text-sm mt-4 hover:underline">
                View All Tasks →
              </a>
            </div>

            {/* Quick Actions */}
            <div className="card-farm gradient-hero text-primary-foreground">
              <h3 className="text-lg font-semibold mb-3">Need Help?</h3>
              <p className="text-sm opacity-90 mb-4">
                Upload a photo of your crop to diagnose problems instantly.
              </p>
              <a 
                href="/diagnosis" 
                className="btn-golden w-full text-center block"
              >
                Diagnose Crop Issue
              </a>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
